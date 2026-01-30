import { Routes, Route } from "react-router-dom";
import Shop from "./pages/Shop";
import Buy from "./pages/Buy";
import Admin from "./pages/Admin";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Shop />} />
      <Route path="/buy/:rank" element={<Buy />} />
      <Route path="/admin" element={<Admin />} />
    </Routes>
  );
}
