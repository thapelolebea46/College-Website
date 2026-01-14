import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Campuses from './components/Campuses';
import CampusDetails from './components/CampusDetails';
import FacultyDetails from './components/FacultyDetails';
import FacultyTable from "./components/FacultyTable";
import FacultyCourses from './components/FacultyCourses';
import About from './components/About';
import Fees from './components/Fees';
import Admissions from './components/Admissions';
import Deadlines from './components/Deadlines';
import Contact from './components/Contact';

function App() {
  return (
    <Router>
       <div className="app">
      <Navbar/>       
        <Routes>
          <Route path="/" element={<Hero/>}/>
          <Route path="/deadlines" element={<Deadlines/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route path="/about" element={<About/>}/>

          <Route path="/campuses" element={<Campuses/>}/>
          <Route path="/admissions" element={<Admissions/>}/>
            <Route path="/faculties" element={<FacultyTable />} />
            <Route path="/fees" element={<Fees/>}/>
            <Route path="/faculty/:facultyName" element={<FacultyCourses/>} />
        </Routes>
    
      
      
       <Footer/>
       </div>
    </Router>
  );
}

export default App;