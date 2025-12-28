import { motion } from 'framer-motion';
import './Modules.css';

const Modules = () => {
    return (
        <div className="modules-page">
            <div className="container">
                <motion.div
                    className="page-header"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="gradient-text">System Modules</h1>
                    <p className="page-subtitle">
                        Detailed breakdown of the two core modules
                    </p>
                </motion.div>

                {/* Module 1 */}
                <motion.div
                    className="module-section glass-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <div className="module-header">
                        <span className="module-number">Module 1</span>
                        <h2>Multi-Issue Dispatch & Hazard Detection</h2>
                    </div>

                    <div className="module-content">
                        <div className="module-description">
                            <h3>📋 Overview</h3>
                            <p>
                                This module handles instruction fetch, decode, dependency analysis, and multi-issue
                                dispatch. It implements sophisticated hazard detection using scoreboarding to identify
                                RAW, WAR, and WAW dependencies.
                            </p>
                        </div>

                        <div className="module-components">
                            <h3>🔧 Key Components</h3>
                            <div className="components-list">
                                <div className="component-item">
                                    <h4>Instruction Fetch & Decode</h4>
                                    <p>
                                        Fetches instructions from the program in order and decodes them to extract
                                        opcode, destination register, and source registers.
                                    </p>
                                </div>
                                <div className="component-item">
                                    <h4>Dependency Analysis</h4>
                                    <p>
                                        Analyzes register dependencies between instructions to detect potential hazards
                                        before dispatch.
                                    </p>
                                </div>
                                <div className="component-item">
                                    <h4>Scoreboarding Mechanism</h4>
                                    <p>
                                        Maintains a scoreboard table tracking register status (reading, writing) to
                                        prevent hazardous instruction dispatch.
                                    </p>
                                </div>
                                <div className="component-item">
                                    <h4>Multi-Issue Dispatch Unit</h4>
                                    <p>
                                        Issues up to N instructions per cycle (configurable issue width) to available
                                        ALUs, maximizing throughput.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="hazard-types">
                            <h3>⚠️ Hazard Detection</h3>
                            <div className="hazards-grid">
                                <div className="hazard-card" style={{ borderColor: 'var(--hazard-raw)' }}>
                                    <h4>RAW (Read After Write)</h4>
                                    <p className="hazard-type">True Dependency</p>
                                    <p className="hazard-description">
                                        Occurs when an instruction reads a register before a previous instruction's
                                        write completes. This is a true data dependency.
                                    </p>
                                    <div className="hazard-example">
                                        <code>ADD R1, R2, R3</code>
                                        <code>SUB R4, R1, R5  // RAW on R1</code>
                                    </div>
                                </div>

                                <div className="hazard-card" style={{ borderColor: 'var(--hazard-war)' }}>
                                    <h4>WAR (Write After Read)</h4>
                                    <p className="hazard-type">Anti-Dependency</p>
                                    <p className="hazard-description">
                                        Occurs when an instruction writes to a register before a previous instruction's
                                        read completes. Can be resolved with register renaming.
                                    </p>
                                    <div className="hazard-example">
                                        <code>ADD R1, R2, R3</code>
                                        <code>SUB R2, R4, R5  // WAR on R2</code>
                                    </div>
                                </div>

                                <div className="hazard-card" style={{ borderColor: 'var(--hazard-waw)' }}>
                                    <h4>WAW (Write After Write)</h4>
                                    <p className="hazard-type">Output Dependency</p>
                                    <p className="hazard-description">
                                        Occurs when two instructions write to the same register. The final value must
                                        be from the later instruction.
                                    </p>
                                    <div className="hazard-example">
                                        <code>ADD R1, R2, R3</code>
                                        <code>MUL R1, R4, R5  // WAW on R1</code>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Module 2 */}
                <motion.div
                    className="module-section glass-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <div className="module-header">
                        <span className="module-number">Module 2</span>
                        <h2>Parallel Execution & Ordered Commit</h2>
                    </div>

                    <div className="module-content">
                        <div className="module-description">
                            <h3>📋 Overview</h3>
                            <p>
                                This module manages parallel execution across multiple ALUs and ensures in-order
                                commit using a Reorder Buffer (ROB). It allows out-of-order execution while
                                maintaining program correctness.
                            </p>
                        </div>

                        <div className="module-components">
                            <h3>🔧 Key Components</h3>
                            <div className="components-list">
                                <div className="component-item">
                                    <h4>Multi-ALU Execution</h4>
                                    <p>
                                        Multiple ALUs execute instructions in parallel. Each ALU can handle different
                                        instruction types with varying latencies.
                                    </p>
                                </div>
                                <div className="component-item">
                                    <h4>Execution Latencies</h4>
                                    <p>
                                        Different operations have different execution times: ADD/SUB (1 cycle),
                                        MUL (3 cycles), DIV (5 cycles), LOAD/STORE (2 cycles).
                                    </p>
                                </div>
                                <div className="component-item">
                                    <h4>Out-of-Order Completion</h4>
                                    <p>
                                        Instructions complete execution in any order based on their latencies and ALU
                                        availability, maximizing throughput.
                                    </p>
                                </div>
                                <div className="component-item">
                                    <h4>Reorder Buffer (ROB)</h4>
                                    <p>
                                        Circular buffer storing instruction results. Ensures in-order commit despite
                                        out-of-order execution, maintaining precise exceptions.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="execution-flow">
                            <h3>🔄 Execution Flow</h3>
                            <div className="flow-steps">
                                <div className="flow-step">
                                    <span className="step-number">1</span>
                                    <div className="step-content">
                                        <h4>Dispatch to ALU</h4>
                                        <p>Instruction assigned to available ALU and added to ROB</p>
                                    </div>
                                </div>
                                <div className="flow-arrow">→</div>
                                <div className="flow-step">
                                    <span className="step-number">2</span>
                                    <div className="step-content">
                                        <h4>Parallel Execution</h4>
                                        <p>ALUs execute instructions simultaneously with different latencies</p>
                                    </div>
                                </div>
                                <div className="flow-arrow">→</div>
                                <div className="flow-step">
                                    <span className="step-number">3</span>
                                    <div className="step-content">
                                        <h4>Completion</h4>
                                        <p>Results written to ROB entry when execution completes</p>
                                    </div>
                                </div>
                                <div className="flow-arrow">→</div>
                                <div className="flow-step">
                                    <span className="step-number">4</span>
                                    <div className="step-content">
                                        <h4>In-Order Commit</h4>
                                        <p>ROB head commits results to register file in program order</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Modules;
