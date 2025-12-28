import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SimulationEngine, samplePrograms } from '../engine/SimulationEngine';
import './Simulation.css';

const Simulation = () => {
    const [engine] = useState(() => new SimulationEngine());
    const [program, setProgram] = useState(samplePrograms.simple.join('\n'));
    const [isRunning, setIsRunning] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [state, setState] = useState(engine.getState());
    const [speed, setSpeed] = useState(1000);

    useEffect(() => {
        let interval;
        if (isRunning && !isPaused) {
            interval = setInterval(() => {
                if (!engine.isComplete()) {
                    engine.step();
                    setState(engine.getState());
                } else {
                    setIsRunning(false);
                }
            }, speed);
        }
        return () => clearInterval(interval);
    }, [isRunning, isPaused, speed, engine]);

    const handleLoadProgram = () => {
        const instructions = program.split('\n').filter(line => line.trim());
        engine.loadProgram(instructions);
        setState(engine.getState());
        setIsRunning(false);
        setIsPaused(false);
    };

    const handleStep = () => {
        if (!engine.isComplete()) {
            engine.step();
            setState(engine.getState());
        }
    };

    const handleRun = () => {
        if (state.instructions.length === 0) {
            handleLoadProgram();
        }
        setIsRunning(true);
        setIsPaused(false);
    };

    const handlePause = () => {
        setIsPaused(!isPaused);
    };

    const handleReset = () => {
        engine.reset();
        setState(engine.getState());
        setIsRunning(false);
        setIsPaused(false);
    };

    const loadSample = (sampleName) => {
        setProgram(samplePrograms[sampleName].join('\n'));
    };

    const getStageColor = (stage) => {
        const colors = {
            'fetch': 'var(--stage-fetch)',
            'issued': 'var(--stage-issue)',
            'executing': 'var(--stage-execute)',
            'completed': 'var(--stage-commit)',
            'committed': 'var(--success)',
            'stalled': 'var(--warning)'
        };
        return colors[stage] || 'var(--text-muted)';
    };

    const getHazardColor = (type) => {
        const colors = {
            'RAW': 'var(--hazard-raw)',
            'WAR': 'var(--hazard-war)',
            'WAW': 'var(--hazard-waw)'
        };
        return colors[type] || 'var(--error)';
    };

    return (
        <div className="simulation-page">
            <div className="container">
                <motion.div
                    className="simulation-header"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="gradient-text">Interactive Simulation</h1>
                    <p className="page-subtitle">
                        Watch superscalar execution in action with cycle-by-cycle visualization
                    </p>
                </motion.div>

                <div className="simulation-layout">
                    {/* Left Panel - Code Editor */}
                    <div className="editor-panel glass-card">
                        <div className="panel-header">
                            <h3>📝 Instruction Program</h3>
                            <div className="sample-buttons">
                                <button className="btn-sample" onClick={() => loadSample('simple')}>Simple</button>
                                <button className="btn-sample" onClick={() => loadSample('hazards')}>Hazards</button>
                                <button className="btn-sample" onClick={() => loadSample('parallel')}>Parallel</button>
                                <button className="btn-sample" onClick={() => loadSample('complex')}>Complex</button>
                            </div>
                        </div>
                        <textarea
                            className="code-editor"
                            value={program}
                            onChange={(e) => setProgram(e.target.value)}
                            placeholder="Enter assembly instructions (e.g., ADD R1, R2, R3)"
                            spellCheck={false}
                        />
                        <div className="editor-actions">
                            <button className="btn btn-primary" onClick={handleLoadProgram}>
                                📥 Load Program
                            </button>
                            <button className="btn btn-secondary" onClick={handleReset}>
                                🔄 Reset
                            </button>
                        </div>
                    </div>

                    {/* Right Panel - Controls & Metrics */}
                    <div className="control-panel glass-card">
                        <div className="panel-header">
                            <h3>🎮 Simulation Controls</h3>
                        </div>
                        <div className="controls">
                            <button
                                className="btn btn-success"
                                onClick={handleRun}
                                disabled={isRunning && !isPaused}
                            >
                                ▶️ {isRunning ? 'Running' : 'Run'}
                            </button>
                            <button
                                className="btn btn-warning"
                                onClick={handlePause}
                                disabled={!isRunning}
                            >
                                {isPaused ? '▶️ Resume' : '⏸️ Pause'}
                            </button>
                            <button className="btn btn-primary" onClick={handleStep}>
                                ⏭️ Step
                            </button>
                        </div>

                        <div className="speed-control">
                            <label>Speed: {speed}ms/cycle</label>
                            <input
                                type="range"
                                min="100"
                                max="2000"
                                step="100"
                                value={speed}
                                onChange={(e) => setSpeed(Number(e.target.value))}
                            />
                        </div>

                        <div className="metrics-display">
                            <div className="metric">
                                <span className="metric-label">Cycle:</span>
                                <span className="metric-value">{state.cycle}</span>
                            </div>
                            <div className="metric">
                                <span className="metric-label">IPC:</span>
                                <span className="metric-value">{state.metrics.ipc}</span>
                            </div>
                            <div className="metric">
                                <span className="metric-label">Committed:</span>
                                <span className="metric-value">
                                    {state.metrics.instructionsCommitted} / {state.metrics.totalInstructions}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Instruction Queue */}
                <motion.div
                    className="instruction-queue glass-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <h3>📋 Instruction Queue</h3>
                    <div className="queue-container">
                        <AnimatePresence>
                            {state.instructions.map((inst) => (
                                <motion.div
                                    key={inst.id}
                                    className="instruction-card"
                                    style={{ borderLeft: `4px solid ${getStageColor(inst.stage)}` }}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    layout
                                >
                                    <div className="inst-header">
                                        <span className="inst-id">#{inst.id}</span>
                                        <span className="inst-code">
                                            {inst.opcode} {inst.dest}, {inst.src1}{inst.src2 ? `, ${inst.src2}` : ''}
                                        </span>
                                        <span className="badge" style={{ background: getStageColor(inst.stage) }}>
                                            {inst.stage}
                                        </span>
                                    </div>
                                    {inst.hazards.length > 0 && (
                                        <div className="inst-hazards">
                                            {inst.hazards.map((h, idx) => (
                                                <span
                                                    key={idx}
                                                    className="hazard-badge"
                                                    style={{ background: getHazardColor(h.type) }}
                                                >
                                                    {h.type} on {h.register}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                    <div className="inst-details">
                                        {inst.cycleIssued !== null && <span>Issued: C{inst.cycleIssued}</span>}
                                        {inst.aluAssigned !== null && <span>ALU: {inst.aluAssigned}</span>}
                                        {inst.cycleCommitted !== null && <span>Committed: C{inst.cycleCommitted}</span>}
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </motion.div>

                {/* ALU Status */}
                <motion.div
                    className="alu-panel glass-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <h3>⚡ ALU Status</h3>
                    <div className="alu-grid">
                        {state.alus.map((alu, idx) => (
                            <div
                                key={idx}
                                className={`alu-unit ${alu.busy ? 'busy' : 'idle'}`}
                            >
                                <div className="alu-header">
                                    <span className="alu-name">ALU {idx}</span>
                                    <span className={`alu-status ${alu.busy ? 'busy' : 'idle'}`}>
                                        {alu.busy ? '🔴 Busy' : '🟢 Idle'}
                                    </span>
                                </div>
                                {alu.busy && alu.instruction && (
                                    <div className="alu-details">
                                        <div>Inst #{alu.instruction.id}</div>
                                        <div>Remaining: {alu.cyclesRemaining} cycles</div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* ROB Display */}
                <motion.div
                    className="rob-panel glass-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <h3>📦 Reorder Buffer (ROB)</h3>
                    <div className="rob-container">
                        {state.rob.length === 0 ? (
                            <p className="empty-message">ROB is empty</p>
                        ) : (
                            state.rob.map((inst, idx) => (
                                <div
                                    key={inst.id}
                                    className={`rob-entry ${inst.stage === 'completed' ? 'ready' : 'waiting'}`}
                                >
                                    <span className="rob-index">{idx}</span>
                                    <span className="rob-inst">
                                        {inst.opcode} {inst.dest}
                                    </span>
                                    <span className="rob-status">
                                        {inst.stage === 'completed' ? '✅ Ready' : '⏳ Waiting'}
                                    </span>
                                </div>
                            ))
                        )}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Simulation;
