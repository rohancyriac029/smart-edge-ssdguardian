export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-beige-50 to-beige-100">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-tan-700 to-brown-700 text-beige-50 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl font-bold mb-4">SmartEdge SSD Guardian</h1>
          <p className="text-2xl text-beige-100">AI-Powered Predictive Maintenance for Storage Systems</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Executive Overview */}
        <section className="mb-16 bg-white rounded-lg shadow-lg p-8 border-l-4 border-tan-600">
          <h2 className="text-3xl font-bold text-brown-900 mb-6">Executive Overview</h2>
          <p className="text-lg text-brown-800 leading-relaxed mb-4">
            <strong>SmartEdge SSD Guardian</strong> is an AI-powered predictive maintenance system that forecasts 
            SSD failures 1-30 days in advance using machine learning trained on SMART telemetry data. The project 
            addresses critical gaps in consumer storage reliability by implementing Industry 4.0 digital twin 
            architecture for semiconductor storage systems.
          </p>
          <div className="bg-beige-50 p-4 rounded-md mt-4">
            <p className="text-brown-700"><strong>Project Authors:</strong> Sanidhya Kumar, Rohan Cyriac Suraj (PES University, Bengaluru)</p>
            <p className="text-brown-700 mt-2"><strong>Competition Category:</strong> CEREBRUM 2025 - Category 3 (AI for Smarter Firmware Testing - Digital Twin of Semiconductor Storage System for Predictive Maintenance)</p>
          </div>
        </section>

        {/* Core Problem Statement */}
        <section className="mb-16 bg-white rounded-lg shadow-lg p-8 border-l-4 border-tan-600">
          <h2 className="text-3xl font-bold text-brown-900 mb-6">Core Problem Statement</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-tan-200">
                  <th className="border border-tan-300 px-4 py-3 text-left text-brown-900">Issue</th>
                  <th className="border border-tan-300 px-4 py-3 text-left text-brown-900">Impact</th>
                  <th className="border border-tan-300 px-4 py-3 text-left text-brown-900">Current State</th>
                </tr>
              </thead>
              <tbody>
                <tr className="hover:bg-beige-50">
                  <td className="border border-tan-300 px-4 py-3 text-brown-800">Silent SSD failures</td>
                  <td className="border border-tan-300 px-4 py-3 text-brown-800">100% data loss in catastrophic failures</td>
                  <td className="border border-tan-300 px-4 py-3 text-brown-800">No early warning systems exist</td>
                </tr>
                <tr className="hover:bg-beige-50">
                  <td className="border border-tan-300 px-4 py-3 text-brown-800">Reactive SMART tools</td>
                  <td className="border border-tan-300 px-4 py-3 text-brown-800">Users receive alerts only after damage begins</td>
                  <td className="border border-tan-300 px-4 py-3 text-brown-800">CrystalDiskInfo, SanDisk Dashboard provide static thresholds without prediction</td>
                </tr>
                <tr className="hover:bg-beige-50">
                  <td className="border border-tan-300 px-4 py-3 text-brown-800">Industry accountability</td>
                  <td className="border border-tan-300 px-4 py-3 text-brown-800">Growing focus on proactive customer protection and data safety</td>
                  <td className="border border-tan-300 px-4 py-3 text-brown-800">Industry moving toward enhanced reliability standards and customer communication</td>
                </tr>
                <tr className="hover:bg-beige-50">
                  <td className="border border-tan-300 px-4 py-3 text-brown-800">Consumer expectations</td>
                  <td className="border border-tan-300 px-4 py-3 text-brown-800">Growing demand for proactive storage reliability solutions</td>
                  <td className="border border-tan-300 px-4 py-3 text-brown-800">Enterprise solutions exist but consumer-grade products are limited</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Technical Architecture */}
        <section className="mb-16 bg-white rounded-lg shadow-lg p-8 border-l-4 border-tan-600">
          <h2 className="text-3xl font-bold text-brown-900 mb-6">Technical Architecture</h2>
          
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-brown-800 mb-4">System Components</h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-beige-50 p-6 rounded-lg border border-tan-200">
                  <h4 className="font-bold text-brown-900 mb-3">Physical Layer</h4>
                  <ul className="list-disc list-inside text-brown-700 space-y-2">
                    <li>SanDisk SSDs with NVMe/SATA interfaces</li>
                    <li>Python agent using pySMART library polling every 5 minutes</li>
                    <li>Captures: logs, health metrics, latency, temperature, errors, wear</li>
                  </ul>
                </div>

                <div className="bg-beige-50 p-6 rounded-lg border border-tan-200">
                  <h4 className="font-bold text-brown-900 mb-3">Data Processing Pipeline</h4>
                  <ul className="list-disc list-inside text-brown-700 space-y-2">
                    <li>Feedback loop with timestamp normalization</li>
                    <li>Parser for SMART attribute extraction</li>
                  </ul>
                </div>

                <div className="bg-beige-50 p-6 rounded-lg border border-tan-200">
                  <h4 className="font-bold text-brown-900 mb-3">ML Engine</h4>
                  <ul className="list-disc list-inside text-brown-700 space-y-2">
                    <li>Random Forest ensemble models achieving 70-80% recall</li>
                    <li>Training datasets: Backblaze, Alibaba, Tencent</li>
                    <li>Probability-based failure predictions: 0-100% risk scores</li>
                    <li>Prediction windows: 1-30 days</li>
                  </ul>
                </div>

                <div className="bg-beige-50 p-6 rounded-lg border border-tan-200">
                  <h4 className="font-bold text-brown-900 mb-3">Feature Engineering</h4>
                  <ul className="list-disc list-inside text-brown-700 space-y-2">
                    <li>Short-term: 24-hour window for temperature spikes and error bursts</li>
                    <li>Long-term: Weeks/months degradation tracking</li>
                    <li>Multi-view temporal analysis</li>
                  </ul>
                </div>

                <div className="bg-beige-50 p-6 rounded-lg border border-tan-200">
                  <h4 className="font-bold text-brown-900 mb-3">Decision & Alert System</h4>
                  <ul className="list-disc list-inside text-brown-700 space-y-2">
                    <li>0-50%: Normal operation</li>
                    <li>50-70%: Monitor closely (yellow alert)</li>
                    <li>70-100%: Critical backup required (red alert)</li>
                  </ul>
                </div>

                <div className="bg-beige-50 p-6 rounded-lg border border-tan-200">
                  <h4 className="font-bold text-brown-900 mb-3">Backup & Recovery</h4>
                  <ul className="list-disc list-inside text-brown-700 space-y-2">
                    <li>Emergency read-only recovery mode</li>
                    <li>One-click backup to NAS/cloud/external storage</li>
                    <li>Trigger-based auto-mode</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-tan-50 p-6 rounded-lg border-2 border-tan-300">
              <h3 className="text-2xl font-semibold text-brown-800 mb-4">Performance Metrics</h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-tan-200">
                      <th className="border border-tan-300 px-4 py-3 text-left text-brown-900">Metric</th>
                      <th className="border border-tan-300 px-4 py-3 text-left text-brown-900">Value</th>
                      <th className="border border-tan-300 px-4 py-3 text-left text-brown-900">Significance</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="hover:bg-beige-50">
                      <td className="border border-tan-300 px-4 py-3 text-brown-800">CPU Utilization</td>
                      <td className="border border-tan-300 px-4 py-3 text-brown-800 font-semibold">&lt;1%</td>
                      <td className="border border-tan-300 px-4 py-3 text-brown-800">Negligible system overhead</td>
                    </tr>
                    <tr className="hover:bg-beige-50">
                      <td className="border border-tan-300 px-4 py-3 text-brown-800">RAM Consumption</td>
                      <td className="border border-tan-300 px-4 py-3 text-brown-800 font-semibold">&lt;50 MB</td>
                      <td className="border border-tan-300 px-4 py-3 text-brown-800">Lightweight background operation</td>
                    </tr>
                    <tr className="hover:bg-beige-50">
                      <td className="border border-tan-300 px-4 py-3 text-brown-800">Inference Latency</td>
                      <td className="border border-tan-300 px-4 py-3 text-brown-800 font-semibold">&lt;100ms</td>
                      <td className="border border-tan-300 px-4 py-3 text-brown-800">Real-time alert response</td>
                    </tr>
                    <tr className="hover:bg-beige-50">
                      <td className="border border-tan-300 px-4 py-3 text-brown-800">Model Recall</td>
                      <td className="border border-tan-300 px-4 py-3 text-brown-800 font-semibold">70-80%</td>
                      <td className="border border-tan-300 px-4 py-3 text-brown-800">Validated on academic datasets</td>
                    </tr>
                    <tr className="hover:bg-beige-50">
                      <td className="border border-tan-300 px-4 py-3 text-brown-800">Prediction Window</td>
                      <td className="border border-tan-300 px-4 py-3 text-brown-800 font-semibold">1-30 days</td>
                      <td className="border border-tan-300 px-4 py-3 text-brown-800">Sufficient time for user intervention</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Training Datasets */}
        <section className="mb-16 bg-white rounded-lg shadow-lg p-8 border-l-4 border-tan-600">
          <h2 className="text-3xl font-bold text-brown-900 mb-6">Available Training Datasets</h2>
          
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-tan-50 to-beige-50 p-6 rounded-lg border border-tan-200">
              <h3 className="text-2xl font-semibold text-brown-900 mb-3">Backblaze Drive Stats</h3>
              <p className="text-brown-800 mb-4">Daily snapshots of operational drives with complete SMART statistics from 2013-present</p>
              <div className="bg-white p-4 rounded-md">
                <h4 className="font-bold text-brown-900 mb-2">Contents:</h4>
                <ul className="list-disc list-inside text-brown-700 space-y-1">
                  <li>Basic drive information (model, serial, capacity)</li>
                  <li>SMART attributes: temperature, hours running, bad sectors, reallocated sectors, write amplification</li>
                  <li>Failure status: 0 (healthy), 1 (failed)</li>
                  <li>Format: Quarterly CSV files or Apache Iceberg table</li>
                </ul>
              </div>
              <p className="mt-4 text-brown-700"><strong>Usage in SmartEdge:</strong> Initial model training and baseline failure pattern recognition</p>
            </div>

            <div className="bg-gradient-to-r from-tan-50 to-beige-50 p-6 rounded-lg border border-tan-200">
              <h3 className="text-2xl font-semibold text-brown-900 mb-3">Alibaba SSD Failure Dataset</h3>
              <p className="text-brown-800 mb-4">Nearly 500,000 SSDs across 6 drive models from 3 vendors over 2 years</p>
              <div className="bg-white p-4 rounded-md">
                <h4 className="font-bold text-brown-900 mb-2">Contents:</h4>
                <ul className="list-disc list-inside text-brown-700 space-y-1">
                  <li>SMART logs with timestamp indexing</li>
                  <li>7,000+ trouble tickets documenting SSD failures</li>
                  <li>Physical location data across 5 data centers</li>
                  <li>Application-level metadata</li>
                  <li>Correlated failure analysis for ~1 million SSDs (11 models total)</li>
                </ul>
              </div>
              <p className="mt-4 text-brown-700"><strong>Performance:</strong> 63-80% recall rates demonstrated in published studies</p>
              <p className="text-brown-700"><strong>Usage in SmartEdge:</strong> Transfer learning for cross-vendor generalization</p>
            </div>

            <div className="bg-gradient-to-r from-tan-50 to-beige-50 p-6 rounded-lg border border-tan-200">
              <h3 className="text-2xl font-semibold text-brown-900 mb-3">Tencent SSD Telemetry Dataset</h3>
              <p className="text-brown-800 mb-4">70+ million monitoring logs over 9 months from 300,000+ SSDs</p>
              <div className="bg-white p-4 rounded-md">
                <h4 className="font-bold text-brown-900 mb-2">Contents:</h4>
                <ul className="list-disc list-inside text-brown-700 space-y-1">
                  <li>Standard SMART attributes</li>
                  <li>Vendor-customized internal attributes (Samsung PM1733: 40 attributes, Samsung PM9A3: 85 attributes)</li>
                  <li>Temporal sequences (few to thousands of logs per drive)</li>
                  <li>Histogram-based feature data</li>
                </ul>
              </div>
              <p className="mt-4 text-brown-700"><strong>Unique Value:</strong> Richest feature set enabling advanced temporal intelligence and histogram-based feature engineering</p>
              <p className="text-brown-700"><strong>Usage in SmartEdge:</strong> Long-term degradation pattern analysis</p>
            </div>
          </div>
        </section>

        {/* Market Analysis */}
        <section className="mb-16 bg-white rounded-lg shadow-lg p-8 border-l-4 border-tan-600">
          <h2 className="text-3xl font-bold text-brown-900 mb-6">Market Analysis</h2>
          
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-brown-800 mb-4">Market Opportunity</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-tan-200">
                    <th className="border border-tan-300 px-4 py-3 text-left text-brown-900">Metric</th>
                    <th className="border border-tan-300 px-4 py-3 text-left text-brown-900">Current (2023-2024)</th>
                    <th className="border border-tan-300 px-4 py-3 text-left text-brown-900">Projected (2027-2028)</th>
                    <th className="border border-tan-300 px-4 py-3 text-left text-brown-900">Growth Rate</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-beige-50">
                    <td className="border border-tan-300 px-4 py-3 text-brown-800">Global SSD Market</td>
                    <td className="border border-tan-300 px-4 py-3 text-brown-800 font-semibold">$55-65B</td>
                    <td className="border border-tan-300 px-4 py-3 text-brown-800 font-semibold">$125-135B</td>
                    <td className="border border-tan-300 px-4 py-3 text-brown-800">17-24% CAGR</td>
                  </tr>
                  <tr className="hover:bg-beige-50">
                    <td className="border border-tan-300 px-4 py-3 text-brown-800">Predictive Maintenance ROI</td>
                    <td className="border border-tan-300 px-4 py-3 text-brown-800">-</td>
                    <td className="border border-tan-300 px-4 py-3 text-brown-800 font-semibold">25-40% warranty reduction</td>
                    <td className="border border-tan-300 px-4 py-3 text-brown-800">Industry research</td>
                  </tr>
                  <tr className="hover:bg-beige-50">
                    <td className="border border-tan-300 px-4 py-3 text-brown-800">Equipment Lifespan Extension</td>
                    <td className="border border-tan-300 px-4 py-3 text-brown-800">-</td>
                    <td className="border border-tan-300 px-4 py-3 text-brown-800 font-semibold">20-40% increase</td>
                    <td className="border border-tan-300 px-4 py-3 text-brown-800">Early intervention studies</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-tan-50 p-6 rounded-lg border-2 border-tan-300">
            <h3 className="text-2xl font-semibold text-brown-800 mb-4">Competitive Landscape</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-tan-200">
                    <th className="border border-tan-300 px-3 py-2 text-left text-brown-900">Solution Type</th>
                    <th className="border border-tan-300 px-3 py-2 text-left text-brown-900">Examples</th>
                    <th className="border border-tan-300 px-3 py-2 text-left text-brown-900">Target Market</th>
                    <th className="border border-tan-300 px-3 py-2 text-left text-brown-900">Capabilities</th>
                    <th className="border border-tan-300 px-3 py-2 text-left text-brown-900">Limitation</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-beige-50">
                    <td className="border border-tan-300 px-3 py-2 text-brown-800 font-semibold">Reactive Consumer Tools</td>
                    <td className="border border-tan-300 px-3 py-2 text-brown-800">CrystalDiskInfo, SanDisk Dashboard</td>
                    <td className="border border-tan-300 px-3 py-2 text-brown-800">Individual users</td>
                    <td className="border border-tan-300 px-3 py-2 text-brown-800">Static SMART threshold monitoring</td>
                    <td className="border border-tan-300 px-3 py-2 text-brown-800">No predictive analytics</td>
                  </tr>
                  <tr className="hover:bg-beige-50">
                    <td className="border border-tan-300 px-3 py-2 text-brown-800 font-semibold">Enterprise Solutions</td>
                    <td className="border border-tan-300 px-3 py-2 text-brown-800">HPE InfoSight, Pure1 Meta</td>
                    <td className="border border-tan-300 px-3 py-2 text-brown-800">Data centers, IT departments</td>
                    <td className="border border-tan-300 px-3 py-2 text-brown-800">Predictive analytics at scale</td>
                    <td className="border border-tan-300 px-3 py-2 text-brown-800">Not consumer-accessible</td>
                  </tr>
                  <tr className="hover:bg-beige-50">
                    <td className="border border-tan-300 px-3 py-2 text-brown-800 font-semibold">Consumer Predictive (Emerging)</td>
                    <td className="border border-tan-300 px-3 py-2 text-brown-800">DA SmartQuest (April 2025), SmartEdge</td>
                    <td className="border border-tan-300 px-3 py-2 text-brown-800">Individual users</td>
                    <td className="border border-tan-300 px-3 py-2 text-brown-800">ML-powered failure prediction</td>
                    <td className="border border-tan-300 px-3 py-2 text-brown-800">Virtually nonexistent market</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-4 bg-brown-100 p-4 rounded-md">
              <p className="text-brown-900 font-semibold">Key Finding: Only ONE competitor (DA SmartQuest) exists in consumer predictive space despite proven technical feasibility since 2021</p>
            </div>
          </div>
        </section>

        {/* Digital Twin Architecture */}
        <section className="mb-16 bg-white rounded-lg shadow-lg p-8 border-l-4 border-tan-600">
          <h2 className="text-3xl font-bold text-brown-900 mb-6">Digital Twin Architecture</h2>
          
          <div className="bg-gradient-to-br from-tan-50 to-brown-50 p-6 rounded-lg border-2 border-brown-300 mb-6">
            <h3 className="text-2xl font-semibold text-brown-900 mb-3">Definition & Implementation</h3>
            <p className="text-brown-800 mb-4">
              <strong>Industry 4.0 Digital Twin:</strong> Virtual representation of physical object using real-time data 
              to reflect real-world counterpart through physical-digital-physical loop
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-tan-200">
                  <th className="border border-tan-300 px-4 py-3 text-left text-brown-900">Digital Twin Component</th>
                  <th className="border border-tan-300 px-4 py-3 text-left text-brown-900">SmartEdge Architecture</th>
                  <th className="border border-tan-300 px-4 py-3 text-left text-brown-900">Industry Standard</th>
                </tr>
              </thead>
              <tbody>
                <tr className="hover:bg-beige-50">
                  <td className="border border-tan-300 px-4 py-3 text-brown-800 font-semibold">Data Collection</td>
                  <td className="border border-tan-300 px-4 py-3 text-brown-800">Python agent + pySMART polling every 5 minutes</td>
                  <td className="border border-tan-300 px-4 py-3 text-brown-800">Near-real-time sensor synchronization</td>
                </tr>
                <tr className="hover:bg-beige-50">
                  <td className="border border-tan-300 px-4 py-3 text-brown-800 font-semibold">Virtual Model</td>
                  <td className="border border-tan-300 px-4 py-3 text-brown-800">ML engine (Random Forest + LSTM) creating dynamic statistical representation</td>
                  <td className="border border-tan-300 px-4 py-3 text-brown-800">Evolving digital profile integrating historical and current behavior</td>
                </tr>
                <tr className="hover:bg-beige-50">
                  <td className="border border-tan-300 px-4 py-3 text-brown-800 font-semibold">Predictive Analytics</td>
                  <td className="border border-tan-300 px-4 py-3 text-brown-800">Multi-view temporal features forecasting 1-30 days ahead</td>
                  <td className="border border-tan-300 px-4 py-3 text-brown-800">Advanced algorithms analyzing virtual model to forecast future states</td>
                </tr>
                <tr className="hover:bg-beige-50">
                  <td className="border border-tan-300 px-4 py-3 text-brown-800 font-semibold">Feedback Loop</td>
                  <td className="border border-tan-300 px-4 py-3 text-brown-800">Risk scores → alerts → backups → physical interventions</td>
                  <td className="border border-tan-300 px-4 py-3 text-brown-800">Actionable insights closing physical-digital-physical cycle</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="mb-16 bg-white rounded-lg shadow-lg p-8 border-l-4 border-tan-600">
          <h2 className="text-3xl font-bold text-brown-900 mb-6">Technology Stack</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-tan-200">
                  <th className="border border-tan-300 px-4 py-3 text-left text-brown-900">Layer</th>
                  <th className="border border-tan-300 px-4 py-3 text-left text-brown-900">Technologies</th>
                  <th className="border border-tan-300 px-4 py-3 text-left text-brown-900">Justification</th>
                </tr>
              </thead>
              <tbody>
                <tr className="hover:bg-beige-50">
                  <td className="border border-tan-300 px-4 py-3 text-brown-800 font-semibold">Backend</td>
                  <td className="border border-tan-300 px-4 py-3 text-brown-800">Python + Flask</td>
                  <td className="border border-tan-300 px-4 py-3 text-brown-800">Data acquisition and inference control</td>
                </tr>
                <tr className="hover:bg-beige-50">
                  <td className="border border-tan-300 px-4 py-3 text-brown-800 font-semibold">Frontend</td>
                  <td className="border border-tan-300 px-4 py-3 text-brown-800">React</td>
                  <td className="border border-tan-300 px-4 py-3 text-brown-800">Real-time visualization</td>
                </tr>
                <tr className="hover:bg-beige-50">
                  <td className="border border-tan-300 px-4 py-3 text-brown-800 font-semibold">Machine Learning</td>
                  <td className="border border-tan-300 px-4 py-3 text-brown-800">PyTorch, scikit-learn (Random Forest + LSTM)</td>
                  <td className="border border-tan-300 px-4 py-3 text-brown-800">Open-source production-grade frameworks</td>
                </tr>
                <tr className="hover:bg-beige-50">
                  <td className="border border-tan-300 px-4 py-3 text-brown-800 font-semibold">Telemetry Extraction</td>
                  <td className="border border-tan-300 px-4 py-3 text-brown-800">pySMART, Smartie</td>
                  <td className="border border-tan-300 px-4 py-3 text-brown-800">NVMe and SATA SMART attribute access</td>
                </tr>
                <tr className="hover:bg-beige-50">
                  <td className="border border-tan-300 px-4 py-3 text-brown-800 font-semibold">Deployment</td>
                  <td className="border border-tan-300 px-4 py-3 text-brown-800">Host-side agent (no firmware modification)</td>
                  <td className="border border-tan-300 px-4 py-3 text-brown-800">Zero vendor lock-in, universal compatibility</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Key Insights */}
        <section className="mb-16 bg-gradient-to-br from-brown-100 to-tan-100 rounded-lg shadow-lg p-8 border-l-4 border-brown-600">
          <h2 className="text-3xl font-bold text-brown-900 mb-6">Key Insights</h2>
          
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold text-brown-800 mb-3">Market Opportunity Analysis</h3>
              <p className="text-brown-700 mb-4">
                <strong>Research Foundation:</strong> Academically validated since USENIX FAST &apos;21 publications, with proven 70-80% recall rates
              </p>
              <h4 className="font-bold text-brown-900 mb-2">Key Market Factors:</h4>
              <ol className="list-decimal list-inside text-brown-700 space-y-2">
                <li><strong>Business Model Evolution:</strong> Opportunity to shift from reactive warranty management to proactive customer value delivery</li>
                <li><strong>Risk Management:</strong> Predictive systems provide quantifiable accuracy metrics and controlled failure prevention vs. unpredictable emergency situations</li>
                <li><strong>Market Segmentation:</strong> Enterprise solutions serve IT departments effectively; consumer segment represents untapped opportunity for accessible predictive tools</li>
                <li><strong>Implementation Challenge:</strong> Core technology validated in research; opportunity lies in consumer-friendly deployment and user experience</li>
              </ol>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold text-brown-800 mb-3">Value of Digital Twin Framework</h3>
              <ul className="list-disc list-inside text-brown-700 space-y-2">
                <li><strong>Industry 4.0 Alignment:</strong> Leverages established Industry 4.0 digital twin frameworks with proven ROI across manufacturing and aerospace sectors</li>
                <li><strong>Market Differentiation:</strong> First consumer-grade implementation bringing enterprise-level predictive capabilities to individual users</li>
                <li><strong>Standards Compliance:</strong> Direct implementation of Category 3 requirements (Digital Twin of Semiconductor Storage System for Predictive Maintenance)</li>
                <li><strong>Customer Trust:</strong> Proactive failure prevention builds brand loyalty and enhances customer satisfaction through demonstrated care</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Research References */}
        <section className="mb-16 bg-white rounded-lg shadow-lg p-8 border-l-4 border-tan-600">
          <h2 className="text-3xl font-bold text-brown-900 mb-6">Research & Data Sources</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-semibold text-brown-800 mb-4">Academic Publications</h3>
              <div className="space-y-4">
                <div className="bg-beige-50 p-4 rounded-lg border-l-4 border-brown-400">
                  <h4 className="font-bold text-brown-900 mb-2">Alibaba SSD Failure Analysis</h4>
                  <p className="text-brown-700 mb-2">
                    &quot;An In-Depth Study of Correlated Failures in Production SSD-Based Data Centers&quot;
                  </p>
                  <p className="text-brown-700 text-sm mb-2">USENIX Conference on File and Storage Technologies (FAST &apos;21)</p>
                  <a 
                    href="https://www.usenix.org/conference/fast21/presentation/maneas" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-tan-700 hover:text-tan-900 underline text-sm"
                  >
                    https://www.usenix.org/conference/fast21/presentation/maneas
                  </a>
                </div>

                <div className="bg-beige-50 p-4 rounded-lg border-l-4 border-brown-400">
                  <h4 className="font-bold text-brown-900 mb-2">Tencent Multi-view SSD Prediction</h4>
                  <p className="text-brown-700 mb-2">
                    &quot;Multi-view Feature-based SSD Failure Prediction&quot;
                  </p>
                  <p className="text-brown-700 text-sm mb-2">USENIX Conference</p>
                  <a 
                    href="https://www.usenix.org/system/files/atc21-ranjbar.pdf" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-tan-700 hover:text-tan-900 underline text-sm"
                  >
                    https://www.usenix.org/system/files/atc21-ranjbar.pdf
                  </a>
                </div>

                <div className="bg-beige-50 p-4 rounded-lg border-l-4 border-brown-400">
                  <h4 className="font-bold text-brown-900 mb-2">Consumer Storage Systems Prediction</h4>
                  <p className="text-brown-700 mb-2">
                    &quot;Multidimensional Features Helping Predict Failures in Production SSD-Based Consumer Storage Systems&quot;
                  </p>
                  <p className="text-brown-700 text-sm mb-2">ResearchGate Publication, 2023</p>
                  <a 
                    href="https://www.researchgate.net/publication/371258354_Multidimensional_Features_Helping_Predict_Failures_in_Production_SSD-Based_Consumer_Storage_Systems" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-tan-700 hover:text-tan-900 underline text-sm"
                  >
                    View on ResearchGate
                  </a>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-brown-800 mb-4">Public Datasets</h3>
              <div className="space-y-4">
                <div className="bg-beige-50 p-4 rounded-lg border-l-4 border-brown-400">
                  <h4 className="font-bold text-brown-900 mb-2">Backblaze Drive Stats</h4>
                  <p className="text-brown-700 mb-2">
                    Daily snapshots of operational drives with complete SMART statistics from 2013-present
                  </p>
                  <p className="text-brown-700 text-sm mb-2">Open-source dataset with Apache Iceberg integration</p>
                  <a 
                    href="https://www.backblaze.com/cloud-storage/resources/hard-drive-test-data" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-tan-700 hover:text-tan-900 underline text-sm"
                  >
                    https://www.backblaze.com/cloud-storage/resources/hard-drive-test-data
                  </a>
                </div>

                <div className="bg-beige-50 p-4 rounded-lg border-l-4 border-brown-400">
                  <h4 className="font-bold text-brown-900 mb-2">Alibaba SSD Dataset</h4>
                  <p className="text-brown-700 mb-2">
                    Nearly 500,000 SSDs across 6 drive models, publicly released with source code
                  </p>
                  <p className="text-brown-700 text-sm">63-80% recall rates demonstrated in published studies</p>
                </div>

                <div className="bg-beige-50 p-4 rounded-lg border-l-4 border-brown-400">
                  <h4 className="font-bold text-brown-900 mb-2">Tencent SSD Telemetry</h4>
                  <p className="text-brown-700 mb-2">
                    70+ million monitoring logs over 9 months from 300,000+ SSDs
                  </p>
                  <p className="text-brown-700 text-sm">Released for research use with advanced temporal intelligence features</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="mb-16 bg-gradient-to-r from-tan-700 to-brown-700 text-beige-50 rounded-lg shadow-xl p-8">
          <h2 className="text-3xl font-bold mb-6">Conclusion</h2>
          <p className="text-lg leading-relaxed mb-4">
            SmartEdge SSD Guardian represents a <strong>convergence of proven research, market opportunity, 
            and innovative implementation</strong>. The technology has been validated since 2021 through peer-reviewed research 
            achieving 70-80% recall rates, demonstrating strong technical feasibility for consumer applications.
          </p>
          <p className="text-lg leading-relaxed mb-4">
            By implementing Industry 4.0 digital twin architecture with user-friendly deployment, SmartEdge 
            addresses the <strong>gap</strong> between enterprise predictive capabilities and consumer accessibility. 
            This proactive approach to storage reliability can enhance customer trust and satisfaction in a 
            $55-65B market projected to reach $125-135B by 2027-2028.
          </p>
          <div className="bg-brown-900 bg-opacity-50 p-6 rounded-lg mt-6">
            <p className="text-beige-100 text-xl font-semibold">
              <strong>Strategic Value:</strong> Early market entry opportunity in emerging consumer predictive maintenance 
              segment, leveraging proven open-source technologies and academic research to deliver measurable customer value 
              through proactive failure prevention.
            </p>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-brown-900 text-beige-100 py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm">SmartEdge SSD Guardian - CEREBRUM 2025 Category 3</p>
          <p className="text-sm mt-2">Sanidhya Kumar & Rohan Cyriac Suraj - PES University, Bengaluru</p>
        </div>
      </footer>
    </main>
  )
}
