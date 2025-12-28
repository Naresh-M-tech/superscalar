// Superscalar Execution Engine Simulation Logic

export class Instruction {
  constructor(id, opcode, dest, src1, src2 = null) {
    this.id = id;
    this.opcode = opcode;
    this.dest = dest;
    this.src1 = src1;
    this.src2 = src2;
    this.stage = 'fetch';
    this.cycleIssued = null;
    this.cycleExecuteStart = null;
    this.cycleExecuteEnd = null;
    this.cycleCommitted = null;
    this.aluAssigned = null;
    this.result = null;
    this.robEntry = null;
    this.hazards = [];
  }
}

export class SimulationEngine {
  constructor(config = {}) {
    this.config = {
      issueWidth: config.issueWidth || 2,
      numALUs: config.numALUs || 3,
      robSize: config.robSize || 16,
      executionLatencies: config.executionLatencies || {
        'ADD': 1,
        'SUB': 1,
        'MUL': 3,
        'DIV': 5,
        'LOAD': 2,
        'STORE': 2,
        'AND': 1,
        'OR': 1,
        'XOR': 1,
      }
    };

    this.reset();
  }

  reset() {
    this.instructions = [];
    this.cycle = 0;
    this.scoreboard = {}; // Register -> {writing: bool, readingBy: Set, writingBy: instructionId}
    this.rob = []; // Reorder Buffer
    this.alus = Array(this.config.numALUs).fill(null).map(() => ({ busy: false, instruction: null, cyclesRemaining: 0 }));
    this.registerFile = {};
    this.commitPointer = 0;
    this.issuePointer = 0;
    this.metrics = {
      totalInstructions: 0,
      totalCycles: 0,
      instructionsCommitted: 0,
      stallCycles: 0,
      aluUtilization: Array(this.config.numALUs).fill(0),
    };
    this.history = []; // Cycle-by-cycle history
  }

  loadProgram(instructionStrings) {
    this.reset();
    this.instructions = instructionStrings.map((str, idx) => this.parseInstruction(idx, str));
    this.metrics.totalInstructions = this.instructions.length;
    
    // Initialize scoreboard
    const allRegs = new Set();
    this.instructions.forEach(inst => {
      if (inst.dest) allRegs.add(inst.dest);
      if (inst.src1) allRegs.add(inst.src1);
      if (inst.src2) allRegs.add(inst.src2);
    });
    
    allRegs.forEach(reg => {
      this.scoreboard[reg] = { writing: false, readingBy: new Set(), writingBy: null };
    });
  }

  parseInstruction(id, str) {
    // Format: "OPCODE DEST, SRC1, SRC2" or "OPCODE DEST, SRC1"
    const parts = str.trim().split(/[\s,]+/).filter(p => p);
    const opcode = parts[0];
    const dest = parts[1] || null;
    const src1 = parts[2] || null;
    const src2 = parts[3] || null;
    
    return new Instruction(id, opcode, dest, src1, src2);
  }

  // Hazard Detection
  detectHazards(instruction) {
    const hazards = [];
    
    // RAW (Read After Write) - True dependency
    if (instruction.src1 && this.scoreboard[instruction.src1]?.writing) {
      hazards.push({ type: 'RAW', register: instruction.src1, conflictWith: this.scoreboard[instruction.src1].writingBy });
    }
    if (instruction.src2 && this.scoreboard[instruction.src2]?.writing) {
      hazards.push({ type: 'RAW', register: instruction.src2, conflictWith: this.scoreboard[instruction.src2].writingBy });
    }
    
    // WAW (Write After Write) - Output dependency
    if (instruction.dest && this.scoreboard[instruction.dest]?.writing) {
      hazards.push({ type: 'WAW', register: instruction.dest, conflictWith: this.scoreboard[instruction.dest].writingBy });
    }
    
    // WAR (Write After Read) - Anti-dependency
    if (instruction.dest && this.scoreboard[instruction.dest]?.readingBy.size > 0) {
      hazards.push({ type: 'WAR', register: instruction.dest, conflictWith: Array.from(this.scoreboard[instruction.dest].readingBy) });
    }
    
    return hazards;
  }

  // Issue Stage - Multi-issue dispatch
  issueInstructions() {
    let issued = 0;
    const issuedThisCycle = [];
    
    while (issued < this.config.issueWidth && this.issuePointer < this.instructions.length) {
      const inst = this.instructions[this.issuePointer];
      
      if (inst.stage !== 'fetch') {
        this.issuePointer++;
        continue;
      }
      
      // Check for hazards
      const hazards = this.detectHazards(inst);
      inst.hazards = hazards;
      
      if (hazards.length > 0) {
        inst.stage = 'stalled';
        this.metrics.stallCycles++;
        break; // Stop issuing if hazard detected
      }
      
      // Check ROB space
      if (this.rob.length >= this.config.robSize) {
        inst.stage = 'stalled';
        break;
      }
      
      // Check ALU availability
      const availableALU = this.alus.findIndex(alu => !alu.busy);
      if (availableALU === -1) {
        inst.stage = 'stalled';
        break;
      }
      
      // Issue instruction
      inst.stage = 'issued';
      inst.cycleIssued = this.cycle;
      inst.aluAssigned = availableALU;
      
      // Update scoreboard
      if (inst.src1 && this.scoreboard[inst.src1]) {
        this.scoreboard[inst.src1].readingBy.add(inst.id);
      }
      if (inst.src2 && this.scoreboard[inst.src2]) {
        this.scoreboard[inst.src2].readingBy.add(inst.id);
      }
      if (inst.dest && this.scoreboard[inst.dest]) {
        this.scoreboard[inst.dest].writing = true;
        this.scoreboard[inst.dest].writingBy = inst.id;
      }
      
      // Add to ROB
      inst.robEntry = this.rob.length;
      this.rob.push(inst);
      
      // Assign to ALU
      const latency = this.config.executionLatencies[inst.opcode] || 1;
      this.alus[availableALU] = {
        busy: true,
        instruction: inst,
        cyclesRemaining: latency
      };
      
      inst.stage = 'executing';
      inst.cycleExecuteStart = this.cycle;
      
      issuedThisCycle.push(inst);
      issued++;
      this.issuePointer++;
    }
    
    return issuedThisCycle;
  }

  // Execute Stage - Parallel ALU execution
  executeInstructions() {
    const completed = [];
    
    this.alus.forEach((alu, idx) => {
      if (alu.busy) {
        this.metrics.aluUtilization[idx]++;
        alu.cyclesRemaining--;
        
        if (alu.cyclesRemaining === 0) {
          // Execution complete
          const inst = alu.instruction;
          inst.stage = 'completed';
          inst.cycleExecuteEnd = this.cycle;
          inst.result = this.computeResult(inst);
          
          // Clear ALU
          alu.busy = false;
          alu.instruction = null;
          
          completed.push(inst);
        }
      }
    });
    
    return completed;
  }

  computeResult(inst) {
    // Simplified computation
    const val1 = this.registerFile[inst.src1] || 0;
    const val2 = this.registerFile[inst.src2] || 0;
    
    switch (inst.opcode) {
      case 'ADD': return val1 + val2;
      case 'SUB': return val1 - val2;
      case 'MUL': return val1 * val2;
      case 'DIV': return val2 !== 0 ? Math.floor(val1 / val2) : 0;
      case 'AND': return val1 & val2;
      case 'OR': return val1 | val2;
      case 'XOR': return val1 ^ val2;
      default: return val1;
    }
  }

  // Commit Stage - In-order commit from ROB
  commitInstructions() {
    const committed = [];
    
    while (this.commitPointer < this.rob.length) {
      const inst = this.rob[this.commitPointer];
      
      if (inst.stage !== 'completed') {
        break; // Must commit in order
      }
      
      // Commit instruction
      inst.stage = 'committed';
      inst.cycleCommitted = this.cycle;
      
      // Write result to register file
      if (inst.dest) {
        this.registerFile[inst.dest] = inst.result;
      }
      
      // Update scoreboard
      if (inst.dest && this.scoreboard[inst.dest]) {
        this.scoreboard[inst.dest].writing = false;
        this.scoreboard[inst.dest].writingBy = null;
      }
      if (inst.src1 && this.scoreboard[inst.src1]) {
        this.scoreboard[inst.src1].readingBy.delete(inst.id);
      }
      if (inst.src2 && this.scoreboard[inst.src2]) {
        this.scoreboard[inst.src2].readingBy.delete(inst.id);
      }
      
      committed.push(inst);
      this.commitPointer++;
      this.metrics.instructionsCommitted++;
    }
    
    return committed;
  }

  // Run one cycle
  step() {
    this.cycle++;
    
    const issued = this.issueInstructions();
    const executed = this.executeInstructions();
    const committed = this.commitInstructions();
    
    // Save history
    this.history.push({
      cycle: this.cycle,
      issued: issued.map(i => i.id),
      executed: executed.map(i => i.id),
      committed: committed.map(i => i.id),
      aluState: this.alus.map(alu => ({ busy: alu.busy, instruction: alu.instruction?.id, remaining: alu.cyclesRemaining })),
      robState: [...this.rob],
      scoreboardState: JSON.parse(JSON.stringify(this.scoreboard))
    });
    
    return {
      cycle: this.cycle,
      issued,
      executed,
      committed,
      isComplete: this.isComplete()
    };
  }

  isComplete() {
    return this.commitPointer >= this.instructions.length;
  }

  runToCompletion() {
    while (!this.isComplete() && this.cycle < 1000) {
      this.step();
    }
    this.metrics.totalCycles = this.cycle;
    return this.getMetrics();
  }

  getMetrics() {
    const ipc = this.metrics.instructionsCommitted / this.cycle;
    const avgAluUtilization = this.metrics.aluUtilization.map(u => (u / this.cycle) * 100);
    
    return {
      ...this.metrics,
      ipc: ipc.toFixed(2),
      avgAluUtilization,
      efficiency: ((this.metrics.instructionsCommitted / this.metrics.totalInstructions) * 100).toFixed(1)
    };
  }

  getState() {
    return {
      cycle: this.cycle,
      instructions: this.instructions,
      rob: this.rob,
      alus: this.alus,
      scoreboard: this.scoreboard,
      registerFile: this.registerFile,
      metrics: this.getMetrics()
    };
  }
}

// Sample programs
export const samplePrograms = {
  simple: [
    'ADD R1, R2, R3',
    'SUB R4, R1, R5',
    'MUL R6, R4, R2',
    'ADD R7, R6, R3'
  ],
  hazards: [
    'ADD R1, R2, R3',
    'SUB R4, R1, R5',  // RAW on R1
    'ADD R1, R6, R7',  // WAW on R1
    'MUL R8, R4, R1'   // RAW on R4 and R1
  ],
  parallel: [
    'ADD R1, R2, R3',
    'MUL R4, R5, R6',  // Can execute in parallel
    'SUB R7, R8, R9',  // Can execute in parallel
    'ADD R10, R1, R4'  // RAW on R1 and R4
  ],
  complex: [
    'LOAD R1, R0, 100',
    'LOAD R2, R0, 200',
    'ADD R3, R1, R2',
    'MUL R4, R3, R1',
    'SUB R5, R4, R2',
    'DIV R6, R5, R3',
    'STORE R6, R0, 300'
  ]
};
