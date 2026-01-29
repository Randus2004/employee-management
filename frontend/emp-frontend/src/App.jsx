import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import ListEmployeeComponent from "./ListEmployeeComponent";
import EmployeeComponent from "./component/EmployeeComponent";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ListEmployeeComponent />} />
        <Route path="/employees" element={<ListEmployeeComponent />} />

        {/* ✅ Add */}
        <Route path="/add-employee" element={<EmployeeComponent />} />

        {/* ✅ Update */}
        <Route path="/edit-employee/:id" element={<EmployeeComponent />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
