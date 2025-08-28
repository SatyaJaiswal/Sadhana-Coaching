// src/App.tsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "./theme/theme";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Batch from "./pages/Batch";
import Course from "./pages/Course";

const App: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/batch" element={<Batch />} />
          <Route path="/batch/:type" element={<Batch />} />
          <Route path="/course" element={<Course />} />
          <Route path="/course/:type" element={<Course />} />
          <Route path="/results" element={<div>Results Page</div>} />
          <Route path="/admissions" element={<div>Admissions Page</div>} />
          {/* Add more routes as needed */}
        </Routes>
      </Router>
    </ThemeProvider>
  );
};

export default App;
