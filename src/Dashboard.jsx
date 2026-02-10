import React, { useState } from "react";
import {
  BarChart3,
  Activity,
  Server,
  AlertCircle,
  CheckCircle,
  XCircle,
  PlayCircle,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";

// Mock data
const jobsData = {
  total: 15,
  successful: 0,
  failed: 15,
  executing: 0,
};

const agentsData = {
  total: 19,
  available: 7,
  unavailable: 12,
  agentService: 12,
};

const failedJobs = [
  { name: "ESPL_SM_DEMO", runId: "IN01:03wz1", agent: "clm-server", status: "Ended Not OK" },
  { name: "ESPL_TRACKSLA", runId: "IN01:03wzf", agent: "espl_durga", status: "Ended Not OK" },
  {
    name: "ESPL_ECHOJBDEPENDANCY",
    runId: "IN01:03wze",
    agent: "espl_durga",
    status: "Ended Not OK",
  },
  { name: "ESPL_GETSERVICESTAT", runId: "IN01:03wzd", agent: "espl_durga", status: "Ended Not OK" },
  { name: "ESPL_CONFIGTEST", runId: "IN01:03wzc", agent: "espl_durga", status: "Ended Not OK" },
  { name: "ESPL_DBQUERY", runId: "IN01:03wzb", agent: "espl_durga", status: "Ended Not OK" },
  {
    name: "ESPL_GCP_Dataplex_Job",
    runId: "IN01:03wza",
    agent: "espl_durga",
    status: "Ended Not OK",
  },
  { name: "ESPL_Azure_VM_Job", runId: "IN01:03wz9", agent: "espl_durga", status: "Ended Not OK" },
  { name: "ESPL_Tableau_Job", runId: "IN01:03wz8", agent: "espl_durga", status: "Ended Not OK" },
  { name: "ESPL_Hadoop_Job", runId: "IN01:03wz7", agent: "espl_durga", status: "Ended Not OK" },
  {
    name: "ESPL_Informatica_Job",
    runId: "IN01:03wz6",
    agent: "espl_durga",
    status: "Ended Not OK",
  },
  { name: "ESPL_AWS_Job", runId: "IN01:03wz5", agent: "espl_durga", status: "Ended Not OK" },
  { name: "ESPL_Database_Job", runId: "IN01:03wz4", agent: "espl_durga", status: "Ended Not OK" },
  {
    name: "ESPL_FileTransfer_Job",
    runId: "IN01:03wz3",
    agent: "espl_durga",
    status: "Ended Not OK",
  },
  { name: "ESPL_TESTCMD", runId: "IN01:03wz2", agent: "espl_durga", status: "Ended Not OK" },
];

const agentHealth = [
  { name: "win_durga2", status: "Unavailable", failureLayer: "Agent Service" },
  { name: "espl_win_durga", status: "Unavailable", failureLayer: "Agent Service" },
  { name: "espl_sp_wina", status: "Unavailable", failureLayer: "Agent Service" },
  { name: "espl_sp_linux", status: "Unavailable", failureLayer: "Agent Service" },
  { name: "espl_shreyas_win", status: "Unavailable", failureLayer: "Agent Service" },
  { name: "espl_shital_win", status: "Unavailable", failureLayer: "Agent Service" },
  { name: "espl_satyam_win", status: "Unavailable", failureLayer: "Agent Service" },
  { name: "espl_sarveshm_w", status: "Unavailable", failureLayer: "Agent Service" },
  { name: "espl_rutuja_win", status: "Unavailable", failureLayer: "Agent Service" },
  { name: "espl_pooja_w", status: "Unavailable", failureLayer: "Agent Service" },
  { name: "espl_neha_win", status: "Unavailable", failureLayer: "Agent Service" },
  { name: "espl_disha_win", status: "Unavailable", failureLayer: "Agent Service" },
];

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState("job-dashboard");

  const MetricCard = ({ title, value, icon: Icon, color, trend }) => (
    <div className="metric-card" style={{ borderLeftColor: color }}>
      <div className="metric-header">
        <span className="metric-title">{title}</span>
        <Icon className="metric-icon" style={{ color }} size={20} />
      </div>
      <div className="metric-value">{value}</div>
      {trend && (
        <div className="metric-trend" style={{ color }}>
          {trend}
        </div>
      )}
    </div>
  );

  const StatusBadge = ({ status }) => {
    const colors = {
      "Ended Not OK": "#ef4444",
      Unavailable: "#f59e0b",
      Available: "#10b981",
      Critical: "#dc2626",
    };
    return (
      <span
        className="status-badge"
        style={{ backgroundColor: `${colors[status]}15`, color: colors[status] }}
      >
        {status}
      </span>
    );
  };

  const renderContent = () => {
    switch (activeSection) {
      case "job-dashboard":
        return (
          <div className="dashboard-content">
            <div className="metrics-grid">
              <MetricCard
                title="Total Jobs"
                value={jobsData.total}
                icon={BarChart3}
                color="#f97316"
              />
              <MetricCard
                title="Successful Jobs"
                value={jobsData.successful}
                icon={CheckCircle}
                color="#10b981"
              />
              <MetricCard
                title="Failed Jobs"
                value={jobsData.failed}
                icon={XCircle}
                color="#ef4444"
                trend="Critical"
              />
              <MetricCard
                title="Executing Jobs"
                value={jobsData.executing}
                icon={PlayCircle}
                color="#fb923c"
              />
            </div>
          </div>
        );

      case "agent-dashboard":
        return (
          <div className="dashboard-content">
            <div className="metrics-grid">
              <MetricCard
                title="Total Agents"
                value={agentsData.total}
                icon={Server}
                color="#f97316"
              />
              <MetricCard
                title="Available Agents"
                value={agentsData.available}
                icon={CheckCircle}
                color="#10b981"
              />
              <MetricCard
                title="Unavailable Agents"
                value={agentsData.unavailable}
                icon={XCircle}
                color="#ef4444"
                trend="Critical"
              />
              <MetricCard
                title="Agent Service"
                value={agentsData.agentService}
                icon={Activity}
                color="#fb923c"
              />
            </div>
          </div>
        );

      case "jobs":
        return (
          <div className="dashboard-content">
            <div className="section-header">
              <h2>Failed Jobs</h2>
              <StatusBadge status="Critical" />
            </div>
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Job Name</th>
                    <th>Run ID</th>
                    <th>Agent</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {failedJobs.map((job, index) => (
                    <tr key={index}>
                      <td className="job-name">{job.name}</td>
                      <td className="run-id">{job.runId}</td>
                      <td>{job.agent}</td>
                      <td>
                        <StatusBadge status={job.status} />
                      </td>
                      <td>
                        <button className="action-btn">
                          <ChevronRight size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="footer-info">
              <span>Last Analysis: 1/30/2026, 10:50:52 PM</span>
              <span>Data Source: Live System Logs</span>
            </div>
          </div>
        );

      case "agent-service":
        return (
          <div className="dashboard-content">
            <div className="section-header">
              <h2>Agent Health Matrix</h2>
              <div className="agent-count">
                <Activity size={18} />
                <span>{agentsData.agentService} Agents</span>
              </div>
            </div>
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Agent Name</th>
                    <th>Status</th>
                    <th>Failure Layer</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {agentHealth.map((agent, index) => (
                    <tr key={index}>
                      <td className="agent-name">{agent.name}</td>
                      <td>
                        <StatusBadge status={agent.status} />
                      </td>
                      <td>
                        <span className="failure-layer">
                          <Server size={14} />
                          {agent.failureLayer}
                        </span>
                      </td>
                      <td>
                        <button className="action-btn">
                          <ChevronRight size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="footer-info">
              <span>Last Analysis: 1/30/2026, 10:50:52 PM</span>
              <span>Data Source: Live System Logs</span>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="app">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Outfit', -apple-system, sans-serif;
          background: linear-gradient(135deg, #f2ede9ff 0%, #ecedf4ff 100%);
          color: #e2e8f0;
          overflow-x: hidden;
        }

        .app {
          display: flex;
          min-height: 100vh;
          position: relative;
        }

        /* Sidebar Styles */
        .sidebar {
          width: ${sidebarOpen ? "280px" : "0"};
          background: #e98412ff;
          border-right: 1px solid rgba(249, 115, 22, 0.1);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          overflow: hidden;
          position: fixed;
          height: 100vh;
          z-index: 1000;
          backdrop-filter: blur(20px);
        }

        .sidebar-header {
          padding: 2rem 1.5rem;
          border-bottom: 1px solid rgba(249, 115, 22, 0.1);
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.5rem;
        }

        .logo-text {
          font-size: 1.75rem;
          font-weight: 700;
          color: #ffffff;
          letter-spacing: 0.05em;
        }

        .logo-subtitle {
          font-size: 0.75rem;
          color: #040507ff;
          font-weight: 400;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .nav-menu {
          padding: 1.5rem 0;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 0.875rem;
          padding: 0.875rem 1.5rem;
          color: rgb(40, 44, 49);
          text-decoration: none;
          transition: all 0.2s ease;
          cursor: pointer;
          border-left: 3px solid transparent;
          font-weight: 500;
          font-size: 0.95rem;
        }

        .nav-item:hover {
          background: rgba(249, 115, 22, 0.05);
          color: #e2e8f0;
          border-left-color: #f97316;
        }

        .nav-item.active {
          background: linear-gradient(90deg, rgba(249, 115, 22, 0.1) 0%, transparent 100%);
          color: #f7f4f2ff;
          border-left-color: #f97316;
        }

        .nav-icon {
          min-width: 20px;
        }

        /* Main Content */
        .main-content {
          flex: 1;
          margin-left: ${sidebarOpen ? "280px" : "0"};
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          min-height: 100vh;
        }

        .top-bar {
          background: rgba(41, 42, 44, 0.8);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(249, 115, 22, 0.1);
          padding: 1.25rem 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .top-bar-left {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .menu-toggle {
          background: rgba(249, 115, 22, 0.1);
          border: 1px solid rgba(249, 115, 22, 0.2);
          color: #f97316;
          padding: 0.625rem;
          border-radius: 0.5rem;
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .menu-toggle:hover {
          background: rgba(249, 115, 22, 0.2);
          transform: scale(1.05);
        }

        .page-title {
          font-size: 1.5rem;
          font-weight: 600;
          background: linear-gradient(135deg, rgb(240, 238, 236) 0%, #eeedea 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .search-bar {
          background: rgba(222, 213, 213, 0.05);
          border: 1px solid rgba(242, 109, 14, 0.1);
          padding: 0.625rem 1.25rem;
          border-radius: 0.75rem;
          color: #f4f6f9;
          width: 300px;
          font-family: 'Outfit', sans-serif;
          font-size: 0.9rem;
        }

        .search-bar::placeholder {
          color: #64748b;
        }

        .search-bar:focus {
          outline: none;
          border-color: #f97316;
          background: rgba(249, 115, 22, 0.05);
        }

        /* Dashboard Content */
        .dashboard-content {
          padding: 2rem;
          animation: fadeIn 0.4s ease;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .section-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.5rem;
        }

        .section-header h2 {
          font-size: 1.75rem;
          font-weight: 600;
          color: #111315;
        }

        .agent-count {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background: rgba(249, 115, 22, 0.1);
          border: 1px solid rgba(249, 115, 22, 0.2);
          border-radius: 0.5rem;
          color: #fb923c;
          font-weight: 500;
          font-size: 0.9rem;
        }

        /* Metrics Grid */
        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .metric-card {
          background: linear-gradient(135deg, rgba(5, 6, 7, 0.9) 0%, rgba(13, 14, 15, 0.9) 100%);
          border: 1px solid rgba(249, 115, 22, 0.1);
          border-left: 4px solid;
          border-radius: 1rem;
          padding: 1.5rem;
          transition: all 0.3s ease;
          animation: slideUp 0.4s ease forwards;
          opacity: 0;
        }

        .metric-card:nth-child(1) { animation-delay: 0.1s; }
        .metric-card:nth-child(2) { animation-delay: 0.2s; }
        .metric-card:nth-child(3) { animation-delay: 0.3s; }
        .metric-card:nth-child(4) { animation-delay: 0.4s; }

        @keyframes slideUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
          from {
            opacity: 0;
            transform: translateY(20px);
          }
        }

        .metric-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
          border-color: rgba(249, 115, 22, 0.3);
        }

        .metric-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1rem;
        }

        .metric-title {
          font-size: 0.875rem;
          color: #c2cad5;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .metric-icon {
          opacity: 0.8;
        }

        .metric-value {
          font-size: 2.5rem;
          font-weight: 700;
          color: #f3f3f6;
          line-height: 1;
          font-family: 'JetBrains Mono', monospace;
        }

        .metric-trend {
          margin-top: 0.75rem;
          font-size: 0.85rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        /* Table Styles */
        .table-container {
          background: rgba(227, 230, 236, 0.6);
          border: 1px solid rgba(249, 115, 22, 0.1);
          border-radius: 1rem;
          overflow: hidden;
          backdrop-filter: blur(10px);
        }

        .data-table {
          width: 100%;
          border-collapse: separate;
          border-spacing: 0;
        }

        .data-table thead {
          background: linear-gradient(135deg, rgba(249, 115, 22, 0.1) 0%, rgba(251, 146, 60, 0.1) 100%);
        }

        .data-table th {
          padding: 1rem 1.5rem;
          text-align: left;
          font-size: 0.8rem;
          font-weight: 600;
          color: #090c0f;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          border-bottom: 2px solid rgba(249, 115, 22, 0.2);
        }

        .data-table tbody tr {
          border-bottom: 1px solid rgba(249, 115, 22, 0.05);
          transition: all 0.2s ease;
        }

        .data-table tbody tr:hover {
          background: rgba(249, 115, 22, 0.05);
        }

        .data-table td {
          padding: 1.25rem 1.5rem;
          color: #121518;
          font-size: 0.8rem;
        }

        .job-name, .agent-name {
          color: #f97316;
          font-weight: 600;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.85rem;
        }

        .run-id {
          font-family: 'JetBrains Mono', monospace;
          color: #64748b;
          font-size: 0.85rem;
        }

        .status-badge {
          display: inline-flex;
          align-items: center;
          padding: 0.375rem 0.875rem;
          border-radius: 0.5rem;
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .failure-layer {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.375rem 0.875rem;
          background: rgba(249, 115, 22, 0.1);
          border: 1px solid rgba(249, 115, 22, 0.2);
          border-radius: 0.5rem;
          color: #e8411c;
          font-size: 0.8rem;
          font-weight: 500;
        }

        .action-btn {
          background: rgba(249, 115, 22, 0.1);
          border: 1px solid rgba(249, 115, 22, 0.2);
          color: #f97316;
          padding: 0.5rem;
          border-radius: 0.5rem;
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .action-btn:hover {
          background: rgba(249, 115, 22, 0.2);
          transform: translateX(2px);
        }

        .footer-info {
          display: flex;
          justify-content: space-between;
          margin-top: 1.5rem;
          padding: 1rem 1.5rem;
          background: rgba(15, 20, 25, 0.6);
          border: 1px solid rgba(249, 115, 22, 0.1);
          border-radius: 0.75rem;
          font-size: 0.8rem;
          color: #f6f9fc;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .sidebar {
            width: ${sidebarOpen ? "280px" : "0"};
          }

          .main-content {
            margin-left: 0;
          }

          .metrics-grid {
            grid-template-columns: 1fr;
          }

          .search-bar {
            display: none;
          }
        }

        /* Scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }

        ::-webkit-scrollbar-track {
          background: rgba(15, 20, 25, 0.5);
        }

        ::-webkit-scrollbar-thumb {
          background: rgba(249, 115, 22, 0.3);
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: rgba(249, 115, 22, 0.5);
        }
      `}</style>

      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-text">ELLIOT</div>
          </div>
          <div className="logo-subtitle">E-AEA Agent v1.0</div>
        </div>
        <nav className="nav-menu">
          <div
            className={`nav-item ${activeSection === "job-dashboard" ? "active" : ""}`}
            onClick={() => setActiveSection("job-dashboard")}
          >
            <BarChart3 className="nav-icon" size={20} />
            <span>Job Dashboard</span>
          </div>
          <div
            className={`nav-item ${activeSection === "agent-dashboard" ? "active" : ""}`}
            onClick={() => setActiveSection("agent-dashboard")}
          >
            <Server className="nav-icon" size={20} />
            <span>Agent Dashboard</span>
          </div>
          <div
            className={`nav-item ${activeSection === "jobs" ? "active" : ""}`}
            onClick={() => setActiveSection("jobs")}
          >
            <AlertCircle className="nav-icon" size={20} />
            <span>Jobs</span>
          </div>
          <div
            className={`nav-item ${activeSection === "agent-service" ? "active" : ""}`}
            onClick={() => setActiveSection("agent-service")}
          >
            <Activity className="nav-icon" size={20} />
            <span>Agent Service</span>
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <div className="top-bar">
          <div className="top-bar-left">
            <button className="menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <h1 className="page-title">E-AEA AI Agent Dashboard</h1>
          </div>
          <input type="text" className="search-bar" placeholder="Search..." />
        </div>
        {renderContent()}
      </div>
    </div>
  );
};

export default Dashboard;
