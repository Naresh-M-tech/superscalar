import { motion } from 'framer-motion';
import './Architecture.css';

const Architecture = () => {
    const components = [
        {
            name: 'Instruction Fetch Unit',
            description: 'Fetches instructions from memory in program order',
            icon: '📥',
            color: 'var(--stage-fetch)'
        },
        {
            name: 'Decode Unit',
            description: 'Decodes instructions and extracts operands',
            icon: '🔍',
            color: 'var(--stage-decode)'
        },
        {
            name: 'Multi-Issue Dispatch',
            description: 'Issues multiple instructions per cycle to available ALUs',
            icon: '📤',
            color: 'var(--stage-issue)'
        },
        {
            name: 'Hazard Detection (Scoreboarding)',
            description: 'Detects RAW, WAR, and WAW dependencies between instructions',
            icon: '⚠️',
            color: 'var(--error)'
        },
        {
            name: 'Parallel ALUs',
            description: 'Multiple ALUs execute instructions simultaneously',
            icon: '⚡',
            color: 'var(--stage-execute)'
        },
        {
            name: 'Reorder Buffer (ROB)',
            description: 'Ensures in-order commit despite out-of-order execution',
            icon: '📋',
            color: 'var(--stage-commit)'
        },
        {
            name: 'Register File',
            description: 'Stores register values and handles read/write operations',
            icon: '💾',
            color: 'var(--info)'
        }
    ];

    return (
        <div className="architecture-page">
            <div className="container">
                <motion.div
                    className="page-header"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="gradient-text">Superscalar Architecture</h1>
                    <p className="page-subtitle">
                        Block diagram and component overview of the execution engine
                    </p>
                </motion.div>

                {/* Architecture Diagram */}
                <motion.div
                    className="architecture-diagram glass-card"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    <h2>System Block Diagram</h2>
                    <div className="diagram-container">
                        <div className="diagram-flow">
                            <div className="diagram-stage">
                                <div className="stage-box" style={{ borderColor: 'var(--stage-fetch)' }}>
                                    <span className="stage-icon">📥</span>
                                    <span className="stage-label">Fetch</span>
                                </div>
                                <div className="flow-arrow">↓</div>
                            </div>

                            <div className="diagram-stage">
                                <div className="stage-box" style={{ borderColor: 'var(--stage-decode)' }}>
                                    <span className="stage-icon">🔍</span>
                                    <span className="stage-label">Decode</span>
                                </div>
                                <div className="flow-arrow">↓</div>
                            </div>

                            <div className="diagram-stage">
                                <div className="stage-box hazard-box" style={{ borderColor: 'var(--error)' }}>
                                    <span className="stage-icon">⚠️</span>
                                    <span className="stage-label">Hazard Detection</span>
                                </div>
                                <div className="flow-arrow">↓</div>
                            </div>

                            <div className="diagram-stage">
                                <div className="stage-box" style={{ borderColor: 'var(--stage-issue)' }}>
                                    <span className="stage-icon">📤</span>
                                    <span className="stage-label">Multi-Issue Dispatch</span>
                                </div>
                                <div className="flow-arrow">↓</div>
                            </div>

                            <div className="diagram-stage parallel-stage">
                                <div className="parallel-alus">
                                    <div className="alu-box">ALU 0</div>
                                    <div className="alu-box">ALU 1</div>
                                    <div className="alu-box">ALU 2</div>
                                </div>
                                <div className="flow-arrow">↓</div>
                            </div>

                            <div className="diagram-stage">
                                <div className="stage-box" style={{ borderColor: 'var(--stage-commit)' }}>
                                    <span className="stage-icon">📋</span>
                                    <span className="stage-label">Reorder Buffer</span>
                                </div>
                                <div className="flow-arrow">↓</div>
                            </div>

                            <div className="diagram-stage">
                                <div className="stage-box" style={{ borderColor: 'var(--success)' }}>
                                    <span className="stage-icon">✅</span>
                                    <span className="stage-label">Commit</span>
                                </div>
                            </div>
                        </div>

                        <div className="diagram-sidebar">
                            <div className="sidebar-component">
                                <span className="sidebar-icon">💾</span>
                                <span className="sidebar-label">Register File</span>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Components Grid */}
                <motion.div
                    className="components-section"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <h2>Component Details</h2>
                    <div className="components-grid">
                        {components.map((component, index) => (
                            <motion.div
                                key={component.name}
                                className="component-card glass-card"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 * index }}
                                whileHover={{ scale: 1.02 }}
                            >
                                <div className="component-icon" style={{ color: component.color }}>
                                    {component.icon}
                                </div>
                                <h3 className="component-name">{component.name}</h3>
                                <p className="component-description">{component.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Key Concepts */}
                <motion.div
                    className="concepts-section glass-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <h2>Key Concepts</h2>
                    <div className="concepts-list">
                        <div className="concept-item">
                            <h4>🚀 Instruction-Level Parallelism (ILP)</h4>
                            <p>
                                Superscalar processors exploit ILP by issuing and executing multiple independent
                                instructions simultaneously, increasing throughput beyond single-issue processors.
                            </p>
                        </div>
                        <div className="concept-item">
                            <h4>⚠️ Data Hazards</h4>
                            <p>
                                <strong>RAW (Read After Write):</strong> True dependency - instruction reads a register before previous write completes.<br />
                                <strong>WAR (Write After Read):</strong> Anti-dependency - instruction writes before previous read completes.<br />
                                <strong>WAW (Write After Write):</strong> Output dependency - two instructions write to same register.
                            </p>
                        </div>
                        <div className="concept-item">
                            <h4>📋 Reorder Buffer (ROB)</h4>
                            <p>
                                Allows out-of-order execution while maintaining precise exceptions and in-order commit.
                                Instructions complete execution out-of-order but commit results in program order.
                            </p>
                        </div>
                        <div className="concept-item">
                            <h4>🎯 Edge Computing Optimization</h4>
                            <p>
                                Superscalar execution is crucial for edge processors to maximize performance within
                                power and thermal constraints, enabling efficient real-time processing.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Architecture;
