import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Student from './pages/Student';
import Learning from './pages/Learning';
import Internships from './pages/Internships';
import Employment from './pages/Employment';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/student" element={<Student />} />
            <Route path="/learning" element={<Learning />} />
            <Route path="/internships" element={<Internships />} />
            <Route path="/employment" element={<Employment />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
