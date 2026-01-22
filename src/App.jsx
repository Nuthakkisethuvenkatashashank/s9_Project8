import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Weather from "./components/Weather";
import Population from "./components/Population";
import Water from "./components/Water";
import Recipe from "./components/Recipe";
import Navbar from "./components/Navbar";
import Education from "./components/Education";


function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Weather />} />
        <Route path="/population" element={<Population />} />
        <Route path="/water" element={<Water />} />
        <Route path="/recipe" element={<Recipe />} />
        <Route path="/education" element={<Education />} />
      </Routes>
    </Router>
  );
}

export default App;
