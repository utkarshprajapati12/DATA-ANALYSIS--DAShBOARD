import { useState } from "react";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from "recharts";

const COLORS = ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4"];

const projects = [
  { id: 1, name: "Customer Churn Analysis", status: "Completed", progress: 100, priority: "High", analyst: "Sara M.", deadline: "2026-05-10", category: "ML/AI" },
  { id: 2, name: "Sales Forecasting Q3", status: "In Progress", progress: 68, priority: "High", analyst: "James K.", deadline: "2026-07-15", category: "Forecasting" },
  { id: 3, name: "Supply Chain Optimization", status: "In Progress", progress: 45, priority: "Medium", analyst: "Priya R.", deadline: "2026-08-01", category: "Operations" },
  { id: 4, name: "Web Traffic Attribution", status: "Review", progress: 88, priority: "Medium", analyst: "Leo C.", deadline: "2026-06-28", category: "Marketing" },
  { id: 5, name: "Revenue Dashboard v2", status: "Planning", progress: 12, priority: "Low", analyst: "Sara M.", deadline: "2026-09-01", category: "Reporting" },
  { id: 6, name: "Fraud Detection Model", status: "In Progress", progress: 55, priority: "Critical", analyst: "James K.", deadline: "2026-06-30", category: "ML/AI" },
];

const monthlyData = [
  { month: "Jan", completed: 2, started: 3, datasets: 18 },
  { month: "Feb", completed: 3, started: 4, datasets: 24 },
  { month: "Mar", completed: 4, started: 2, datasets: 31 },
  { month: "Apr", completed: 3, started: 5, datasets: 28 },
  { month: "May", completed: 5, started: 3, datasets: 42 },
  { month: "Jun", completed: 2, started: 4, datasets: 35 },
];

const accuracyData = [
  { month: "Jan", accuracy: 78 },
  { month: "Feb", accuracy: 81 },
  { month: "Mar", accuracy: 83 },
  { month: "Apr", accuracy: 80 },
  { month: "May", accuracy: 87 },
  { month: "Jun", accuracy: 91 },
];

const categoryData = [
  { name: "ML/AI", value: 2 },
  { name: "Forecasting", value: 1 },
  { name: "Operations", value: 1 },
  { name: "Marketing", value: 1 },
  { name: "Reporting", value: 1 },
];

const statusColors = {
  Completed: { bg: "#d1fae5", text: "#065f46" },
  "In Progress": { bg: "#dbeafe", text: "#1e40af" },
  Review: { bg: "#fef3c7", text: "#92400e" },
  Planning: { bg: "#ede9fe", text: "#5b21b6" },
};

const priorityColors = { Critical: "#ef4444", High: "#f59e0b", Medium: "#6366f1", Low: "#10b981" };

const Badge = ({ label, colors }) => (
  <span style={{ background: colors.bg, color: colors.text, padding: "2px 10px", borderRadius: 999, fontSize: 12, fontWeight: 600 }}>{label}</span>
);

const StatCard = ({ label, value, sub, color }) => (
  <div style={{ background: "#fff", borderRadius: 14, padding: "20px 24px", boxShadow: "0 1px 4px rgba(0,0,0,0.07)", borderLeft: `4px solid ${color}`, display: "flex", flexDirection: "column", gap: 4 }}>
    <div style={{ fontSize: 13, color: "#6b7280", fontWeight: 500 }}>{label}</div>
    <div style={{ fontSize: 30, fontWeight: 800, color: "#111827" }}>{value}</div>
    <div style={{ fontSize: 12, color: "#9ca3af" }}>{sub}</div>
  </div>
);

const ProgressBar = ({ value }) => (
  <div style={{ background: "#e5e7eb", borderRadius: 99, height: 7, width: "100%", overflow: "hidden" }}>
    <div style={{ width: `${value}%`, height: "100%", borderRadius: 99, background: value === 100 ? "#10b981" : value >= 70 ? "#6366f1" : value >= 40 ? "#f59e0b" : "#ef4444" }} />
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState("overview");
  const [filterStatus, setFilterStatus] = useState("All");
  const [search, setSearch] = useState("");
  const statuses = ["All", "Completed", "In Progress", "Review", "Planning"];
  const filtered = projects.filter(p => (filterStatus === "All" || p.status === filterStatus) && p.name.toLowerCase().includes(search.toLowerCase()));
  const total = projects.length;
  const completed = projects.filter(p => p.status === "Completed").length;
  const inProgress = projects.filter(p => p.status === "In Progress").length;
  const avgProgress = Math.round(projects.reduce((s, p) => s + p.progress, 0) / total);

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: "#f3f4f6", minHeight: "100vh" }}>
      <div style={{ background: "#1e1b4b", color: "#fff", padding: "20px 32px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 20, fontWeight: 800 }}>📊 DataOps Hub</div>
          <div style={{ fontSize: 12, color: "#a5b4fc" }}>Data Analysis Project Dashboard</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["overview","projects","analytics"].map(t => (
            <button key={t} onClick={() => setActiveTab(t)} style={{ background: activeTab === t ? "#6366f1" : "rgba(255,255,255,0.08)", color: "#fff", border: "none", borderRadius: 8, padding: "7px 18px", cursor: "pointer", fontWeight: 600, fontSize: 13, textTransform: "capitalize" }}>{t}</button>
          ))}
        </div>
      </div>
      <div style={{ padding: "28px 32px", maxWidth: 1200, margin: "0 auto" }}>
        {activeTab === "overview" && (
          <>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}>
              <StatCard label="Total Projects" value={total} sub="across all teams" color="#6366f1" />
              <StatCard label="Completed" value={completed} sub={`${Math.round(completed/total*100)}% rate`} color="#10b981" />
              <StatCard label="In Progress" value={inProgress} sub="active now" color="#f59e0b" />
              <StatCard label="Avg Progress" value={`${avgProgress}%`} sub="all projects" color="#8b5cf6" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20, marginBottom: 20 }}>
              <div style={{ background: "#fff", borderRadius: 14, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
                <div style={{ fontWeight: 700, marginBottom: 16 }}>Monthly Activity</div>
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip /><Legend />
                    <Area type="monotone" dataKey="completed" stroke="#10b981" fill="#d1fae5" name="Completed" />
                    <Area type="monotone" dataKey="started" stroke="#6366f1" fill="#e0e7ff" name="Started" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div style={{ background: "#fff", borderRadius: 14, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
                <div style={{ fontWeight: 700, marginBottom: 16 }}>By Category</div>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie data={categoryData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name }) => name} labelLine={false}>
                      {categoryData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        )}
        {activeTab === "projects" && (
          <>
            <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
              <input placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} style={{ padding: "8px 14px", borderRadius: 8, border: "1px solid #d1d5db", fontSize: 14, width: 220 }} />
              {statuses.map(s => (
                <button key={s} onClick={() => setFilterStatus(s)} style={{ padding: "7px 14px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, background: filterStatus === s ? "#6366f1" : "#fff", color: filterStatus === s ? "#fff" : "#374151" }}>{s}</button>
              ))}
            </div>
            <div style={{ background: "#fff", borderRadius: 14, overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ background: "#f9fafb" }}>
                    {["Project","Analyst","Category","Priority","Progress","Deadline","Status"].map(h => (
                      <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, fontWeight: 700, color: "#6b7280" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(p => (
                    <tr key={p.id} style={{ borderTop: "1px solid #f3f4f6" }}>
                      <td style={{ padding: "14px 16px", fontWeight: 600 }}>{p.name}</td>
                      <td style={{ padding: "14px 16px", color: "#6b7280" }}>{p.analyst}</td>
                      <td style={{ padding: "14px 16px", color: "#6b7280" }}>{p.category}</td>
                      <td style={{ padding: "14px 16px" }}><span style={{ color: priorityColors[p.priority], fontWeight: 700 }}>● {p.priority}</span></td>
                      <td style={{ padding: "14px 16px", minWidth: 120 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <div style={{ flex: 1 }}><ProgressBar value={p.progress} /></div>
                          <span style={{ fontSize: 12, color: "#6b7280" }}>{p.progress}%</span>
                        </div>
                      </td>
                      <td style={{ padding: "14px 16px", color: "#6b7280" }}>{p.deadline}</td>
                      <td style={{ padding: "14px 16px" }}><Badge label={p.status} colors={statusColors[p.status]} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
        {activeTab === "analytics" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              <div style={{ background: "#fff", borderRadius: 14, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
                <div style={{ fontWeight: 700, marginBottom: 16 }}>Model Accuracy Trend</div>
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart data={accuracyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis domain={[70, 100]} tick={{ fontSize: 12 }} unit="%" />
                    <Tooltip /><Line type="monotone" dataKey="accuracy" stroke="#6366f1" strokeWidth={2.5} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div style={{ background: "#fff", borderRadius: 14, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
                <div style={{ fontWeight: 700, marginBottom: 16 }}>Datasets Processed</div>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip /><Bar dataKey="datasets" fill="#6366f1" radius={[6,6,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
