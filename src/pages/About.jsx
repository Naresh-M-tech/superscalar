import { motion } from 'framer-motion';
import './About.css';

const About = () => {
    return (
        <div className="about-page">
            <div className="container">
                <motion.div
                    className="page-header"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="gradient-text">About This Project</h1>
                    <p className="page-subtitle">
                        Computer Architecture Capstone Project
                    </p>
                </motion.div>

                <motion.div
                    className="project-info glass-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <h2>🎯 Project Title</h2>
                    <p className="project-title">
                        Design and Simulation of a Superscalar Execution Engine for Edge Computing Processors
                    </p>
                </motion.div>

                <motion.div
                    className="objectives-section glass-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <h2>🎓 Aim & Objectives</h2>
                    <div className="objectives-content">
                        <div className="aim">
                            <h3>Aim</h3>
                            <p>
                                To design and implement an interactive educational simulator demonstrating superscalar
                                execution principles for modern edge computing processors, with focus on instruction-level
                                parallelism, hazard detection, and performance optimization.
                            </p>
                        </div>
                        <div className="objectives-list">
                            <h3>Objectives</h3>
                            <ul>
                                <li>Implement multi-issue instruction dispatch mechanism</li>
                                <li>Develop comprehensive hazard detection (RAW, WAR, WAW)</li>
                                <li>Create parallel execution engine with multiple ALUs</li>
                                <li>Design Reorder Buffer for in-order commit</li>
                                <li>Build interactive visualization for educational purposes</li>
                                <li>Analyze performance metrics and optimization strategies</li>
                            </ul>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    className="application-section glass-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <h2>🌐 Application to Edge Computing</h2>
                    <div className="application-grid">
                        <div className="application-item">
                            <span className="app-icon">⚡</span>
                            <h4>Performance Efficiency</h4>
                            <p>
                                Superscalar execution maximizes IPC within power constraints, crucial for
                                battery-powered edge devices.
                            </p>
                        </div>
                        <div className="application-item">
                            <span className="app-icon">🔋</span>
                            <h4>Power Optimization</h4>
                            <p>
                                Efficient instruction scheduling reduces idle cycles and power consumption,
                                extending battery life.
                            </p>
                        </div>
                        <div className="application-item">
                            <span className="app-icon">🎯</span>
                            <h4>Real-Time Processing</h4>
                            <p>
                                Parallel execution enables real-time AI inference and data processing at the edge.
                            </p>
                        </div>
                        <div className="application-item">
                            <span className="app-icon">📱</span>
                            <h4>IoT & Mobile</h4>
                            <p>
                                Optimized for resource-constrained environments like smartphones, wearables,
                                and IoT sensors.
                            </p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    className="tech-stack glass-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                >
                    <h2>🛠️ Tools & Technologies</h2>
                    <div className="tech-grid">
                        <div className="tech-item">
                            <span className="tech-icon">⚛️</span>
                            <h4>React.js</h4>
                            <p>Frontend framework for interactive UI</p>
                        </div>
                        <div className="tech-item">
                            <span className="tech-icon">🎨</span>
                            <h4>Framer Motion</h4>
                            <p>Animation library for smooth transitions</p>
                        </div>
                        <div className="tech-item">
                            <span className="tech-icon">📊</span>
                            <h4>Chart.js</h4>
                            <p>Performance visualization and metrics</p>
                        </div>
                        <div className="tech-item">
                            <span className="tech-icon">🎭</span>
                            <h4>CSS3</h4>
                            <p>Modern styling with glassmorphism</p>
                        </div>
                        <div className="tech-item">
                            <span className="tech-icon">⚙️</span>
                            <h4>JavaScript</h4>
                            <p>Simulation engine implementation</p>
                        </div>
                        <div className="tech-item">
                            <span className="tech-icon">⚡</span>
                            <h4>Vite</h4>
                            <p>Fast build tool and dev server</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    className="academic-section glass-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                >
                    <h2>🎓 Academic Relevance</h2>
                    <div className="academic-content">
                        <p>
                            This project serves as an educational tool for computer architecture students to
                            understand complex concepts like:
                        </p>
                        <div className="concepts-grid">
                            <div className="concept-badge">Instruction-Level Parallelism</div>
                            <div className="concept-badge">Pipeline Hazards</div>
                            <div className="concept-badge">Out-of-Order Execution</div>
                            <div className="concept-badge">Scoreboarding</div>
                            <div className="concept-badge">Reorder Buffer</div>
                            <div className="concept-badge">Performance Metrics</div>
                        </div>
                        <p>
                            The interactive simulation provides hands-on experience with superscalar processor
                            design, making abstract concepts tangible and easier to comprehend.
                        </p>
                    </div>
                </motion.div>

                <motion.div
                    className="footer-section"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                >
                    <p>Built with ❤️ for Computer Architecture Education</p>
                </motion.div>
            </div>
        </div>
    );
};

export default About;
