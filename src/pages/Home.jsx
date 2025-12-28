import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
    const pipelineStages = [
        { name: 'Fetch', icon: '📥', color: 'var(--stage-fetch)', description: 'Instruction Fetch' },
        { name: 'Decode', icon: '🔍', color: 'var(--stage-decode)', description: 'Decode & Dispatch' },
        { name: 'Issue', icon: '📤', color: 'var(--stage-issue)', description: 'Multi-Issue' },
        { name: 'Execute', icon: '⚡', color: 'var(--stage-execute)', description: 'Parallel ALUs' },
        { name: 'Commit', icon: '✅', color: 'var(--stage-commit)', description: 'ROB Commit' }
    ];

    const features = [
        {
            icon: '🚀',
            title: 'Multi-Issue Dispatch',
            description: 'Issue multiple instructions per cycle for maximum throughput',
            color: 'var(--accent-primary)'
        },
        {
            icon: '⚠️',
            title: 'Hazard Detection',
            description: 'Detect and handle RAW, WAR, and WAW dependencies',
            color: 'var(--error)'
        },
        {
            icon: '🔄',
            title: 'Parallel Execution',
            description: 'Multiple ALUs executing instructions simultaneously',
            color: 'var(--success)'
        },
        {
            icon: '📋',
            title: 'Reorder Buffer',
            description: 'Ensure in-order commit despite out-of-order execution',
            color: 'var(--warning)'
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 }
        }
    };

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="container">
                    <motion.div
                        className="hero-content"
                        initial="hidden"
                        animate="visible"
                        variants={containerVariants}
                    >
                        <motion.h1 className="hero-title" variants={itemVariants}>
                            <span className="gradient-text">Superscalar Execution Engine</span>
                        </motion.h1>
                        <motion.p className="hero-subtitle" variants={itemVariants}>
                            Interactive Simulation for Edge Computing Processors
                        </motion.p>
                        <motion.p className="hero-description" variants={itemVariants}>
                            Explore how modern processors achieve instruction-level parallelism through
                            multi-issue dispatch, hazard detection, and out-of-order execution with in-order commit.
                        </motion.p>
                        <motion.div className="hero-actions" variants={itemVariants}>
                            <Link to="/simulation" className="btn btn-primary">
                                🎮 Start Simulation
                            </Link>
                            <Link to="/architecture" className="btn btn-secondary">
                                📚 Learn Architecture
                            </Link>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Animated Pipeline */}
            <section className="pipeline-section">
                <div className="container">
                    <motion.h2
                        className="section-title"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        Pipeline Stages
                    </motion.h2>
                    <div className="pipeline-container">
                        {pipelineStages.map((stage, index) => (
                            <motion.div
                                key={stage.name}
                                className="pipeline-stage"
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ scale: 1.05, y: -5 }}
                            >
                                <div className="stage-icon" style={{ background: stage.color }}>
                                    {stage.icon}
                                </div>
                                <h3 className="stage-name">{stage.name}</h3>
                                <p className="stage-description">{stage.description}</p>

                                {index < pipelineStages.length - 1 && (
                                    <motion.div
                                        className="pipeline-arrow"
                                        animate={{
                                            x: [0, 10, 0],
                                            opacity: [0.5, 1, 0.5]
                                        }}
                                        transition={{
                                            duration: 1.5,
                                            repeat: Infinity,
                                            ease: "easeInOut"
                                        }}
                                    >
                                        →
                                    </motion.div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="features-section">
                <div className="container">
                    <motion.h2
                        className="section-title"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        Key Features
                    </motion.h2>
                    <motion.div
                        className="features-grid"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={containerVariants}
                    >
                        {features.map((feature, index) => (
                            <motion.div
                                key={feature.title}
                                className="feature-card glass-card"
                                variants={itemVariants}
                                whileHover={{ scale: 1.02 }}
                            >
                                <div className="feature-icon" style={{ color: feature.color }}>
                                    {feature.icon}
                                </div>
                                <h3 className="feature-title">{feature.title}</h3>
                                <p className="feature-description">{feature.description}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <motion.div
                        className="cta-card glass-card"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="cta-title">Ready to Explore?</h2>
                        <p className="cta-description">
                            Dive into the interactive simulation and see how superscalar processors
                            handle instruction-level parallelism in real-time.
                        </p>
                        <Link to="/simulation" className="btn btn-primary btn-lg">
                            Launch Simulator ⚡
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Home;
