import { Routes, Route } from "react-router-dom";
import DashboardApp from "./DashboardApp";

export default function Dashboard() {
  return (
    <Routes>
      <Route path="/*" element={<DashboardApp />} />
    </Routes>
  );
}