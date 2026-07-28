import { BrowserRouter, Routes, Route } from "react-router-dom";

import Catalogo from "./pages/catalogo";
import Admin from "./pages/Admin";
import Panel from "./pages/Panel";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Catalogo />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin/panel" element={<Panel />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;