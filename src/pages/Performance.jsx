import { useState } from 'react';
import { motion } from 'framer-motion';
import { Line, Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js';
import { SimulationEngine, samplePrograms } from '../engine/SimulationEngine';
import './Performance.css';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend
);

const Performance = () => {
    const [results, setResults] = useState(null);

    const runBenchmark = (programName) => {
        const engine = new SimulationEngine();
        engine.loadProgram(samplePrograms[programName]);
        engine.runToCompletion();

        const metrics = engine.getMetrics();
        const history = engine.history;

        return { metrics, history, programName };
    };

    const runAllBenchmarks = () => {
        const benchmarks = ['simple', 'hazards', 'parallel', 'complex'];
        const allResults = benchmarks.map(name => runBenchmark(name));
        setResults(allResults);
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                labels: {
                    color: '#e8eaf6'
                }
            }
        },
        scales: {
            x: {
                ticks: { color: '#b0b8d4' },
                grid: { color: 'rgba(255, 255, 255, 0.1)' }
            },
            y: {
                ticks: { color: '#b0b8d4' },
                grid: { color: 'rgba(255, 255, 255, 0.1)' }
            }
        }
    };

    const getIPCChartData = () => {
        if (!results) return null;

        return {
            labels: results.map(r => r.programName),
            datasets: [{
                label: 'Instructions Per Cycle (IPC)',
                data: results.map(r => parseFloat(r.metrics.ipc)),
                backgroundColor: 'rgba(99, 102, 241, 0.6)',
                borderColor: 'rgba(99, 102, 241, 1)',
                borderWidth: 2
            }]
        };
    };

    const getALUUtilizationData = () => {
        if (!results) return null;

        return {
            labels: results.map(r => r.programName),
            datasets: [
                {
                    label: 'ALU 0',
                    data: results.map(r => r.metrics.avgAluUtilization[0]),
                    backgroundColor: 'rgba(99, 102, 241, 0.6)'
                },
                {
                    label: 'ALU 1',
                    data: results.map(r => r.metrics.avgAluUtilization[1]),
                    backgroundColor: 'rgba(139, 92, 246, 0.6)'
                },
                {
                    label: 'ALU 2',
                    data: results.map(r => r.metrics.avgAluUtilization[2]),
                    backgroundColor: 'rgba(236, 72, 153, 0.6)'
                }
            ]
        };
    };

    return (
        <div className="performance-page">
            <div className="container">
                <motion.div
                    className="page-header"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="gradient-text">Performance Analysis</h1>
                    <p className="page-subtitle">
                        Benchmark results and performance metrics visualization
                    </p>
                </motion.div>

                <motion.div
                    className="benchmark-controls glass-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <button className="btn btn-primary btn-lg" onClick={runAllBenchmarks}>
                        🚀 Run All Benchmarks
                    </button>
                </motion.div>

                {results && (
                    <>
                        {/* Metrics Grid */}
                        <motion.div
                            className="metrics-grid"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            {results.map((result, idx) => (
                                <div key={result.programName} className="metric-card glass-card">
                                    <h3>{result.programName.toUpperCase()}</h3>
                                    <div className="metric-stats">
                                        <div className="stat">
                                            <span className="stat-label">IPC</span>
                                            <span className="stat-value">{result.metrics.ipc}</span>
                                        </div>
                                        <div className="stat">
                                            <span className="stat-label">Cycles</span>
                                            <span className="stat-value">{result.metrics.totalCycles}</span>
                                        </div>
                                        <div className="stat">
                                            <span className="stat-label">Instructions</span>
                                            <span className="stat-value">{result.metrics.totalInstructions}</span>
                                        </div>
                                        <div className="stat">
                                            <span className="stat-label">Efficiency</span>
                                            <span className="stat-value">{result.metrics.efficiency}%</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </motion.div>

                        {/* Charts */}
                        <div className="charts-section">
                            <motion.div
                                className="chart-card glass-card"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                            >
                                <h3>📊 Instructions Per Cycle (IPC)</h3>
                                <div className="chart-container">
                                    <Bar data={getIPCChartData()} options={chartOptions} />
                                </div>
                            </motion.div>

                            <motion.div
                                className="chart-card glass-card"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                            >
                                <h3>⚡ ALU Utilization (%)</h3>
                                <div className="chart-container">
                                    <Bar data={getALUUtilizationData()} options={chartOptions} />
                                </div>
                            </motion.div>
                        </div>

                        {/* Comparison Table */}
                        <motion.div
                            className="comparison-table glass-card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                        >
                            <h3>📋 Detailed Comparison</h3>
                            <div className="table-container">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Program</th>
                                            <th>IPC</th>
                                            <th>Cycles</th>
                                            <th>Instructions</th>
                                            <th>Stalls</th>
                                            <th>Efficiency</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {results.map(result => (
                                            <tr key={result.programName}>
                                                <td className="program-name">{result.programName}</td>
                                                <td>{result.metrics.ipc}</td>
                                                <td>{result.metrics.totalCycles}</td>
                                                <td>{result.metrics.totalInstructions}</td>
                                                <td>{result.metrics.stallCycles}</td>
                                                <td>{result.metrics.efficiency}%</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </motion.div>
                    </>
                )}

                {/* Performance Insights */}
                <motion.div
                    className="insights-section glass-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                >
                    <h2>💡 Performance Insights</h2>
                    <div className="insights-grid">
                        <div className="insight-item">
                            <h4>🎯 IPC Optimization</h4>
                            <p>
                                Higher IPC indicates better instruction-level parallelism. Programs with independent
                                instructions achieve higher IPC through parallel execution.
                            </p>
                        </div>
                        <div className="insight-item">
                            <h4>⚠️ Hazard Impact</h4>
                            <p>
                                Data hazards (RAW, WAR, WAW) cause pipeline stalls, reducing IPC. Effective hazard
                                detection and handling is crucial for performance.
                            </p>
                        </div>
                        <div className="insight-item">
                            <h4>⚡ ALU Utilization</h4>
                            <p>
                                Multiple ALUs enable parallel execution. Higher utilization indicates better resource
                                usage and improved throughput.
                            </p>
                        </div>
                        <div className="insight-item">
                            <h4>🔄 Superscalar vs Scalar</h4>
                            <p>
                                Superscalar execution can achieve IPC &gt; 1, while scalar processors are limited to
                                IPC ≤ 1, demonstrating the performance advantage.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Performance;
