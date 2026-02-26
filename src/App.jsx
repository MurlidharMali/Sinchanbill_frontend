import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import ShowTable from "./pages/showtable";
import ReportPage from "./pages/ReportPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login */}
        <Route path="/" element={<Login />} />

        {/* Home */}
        <Route path="/home" element={<Home />} />

        {/* Show Table */}
        <Route path="/showtable" element={<ShowTable />} />

        {/* Safety fallback */}
        <Route path="*" element={<Navigate to="/" />} />
        <Route path="/report" element={<ReportPage />} />

    
      </Routes>
    </BrowserRouter>
  );
}

export default App;
