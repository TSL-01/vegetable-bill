import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import OrderPage from "@/pages/OrderPage";
import HistoryPage from "@/pages/HistoryPage";

export default function App() {
  return (
    <Router>
      <div className="max-w-lg mx-auto min-h-screen">
        <Routes>
          <Route path="/" element={<OrderPage />} />
          <Route path="/history" element={<HistoryPage />} />
        </Routes>
      </div>
    </Router>
  );
}
