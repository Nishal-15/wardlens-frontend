import { Routes, Route, Navigate } from "react-router-dom";
import SelectRole from "./auth/SelectRole";
import CitizenLogin from "./auth/CitizenLogin";
import AdminLogin from "./auth/AdminLogin";
import Feed from "./pages/Feed";
import ReportIssue from "./pages/ReportIssue";
import MyIssues from "./pages/MyIssues";
import AdminDashboard from "./pages/AdminDashboard";
import Layout from "./components/Layout";

export default function App() {
  return (
    <Routes>

      {/* PUBLIC ROUTES (NO NAVBAR) */}
      <Route path="/" element={<SelectRole />} />
      <Route path="/login/citizen" element={<CitizenLogin />} />
      <Route path="/login/admin" element={<AdminLogin />} />

      {/* APP ROUTES (WITH NAVBAR) */}
      <Route element={<Layout />}>
        <Route path="/feed" element={<Feed />} />
        <Route path="/report" element={<ReportIssue />} />
        <Route path="/my-issues" element={<MyIssues />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Route>

      {/* FALLBACK */}
      <Route path="*" element={<Navigate to="/" />} />

    </Routes>
  );
}
