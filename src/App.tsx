import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Main from "./pages/Main";
import Comparison from "./pages/Comparison";
import StaticLibrary from "./pages/StaticLibrary";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/compare" element={<Comparison />} />
        <Route path="/library" element={<StaticLibrary />} />
      </Routes>
    </Router>
  );
}

export default App;
