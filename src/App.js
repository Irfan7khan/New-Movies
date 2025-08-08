// src/App.js
import './App.css';
import { Routes, Route } from "react-router-dom";
import Testapi from './components/Testapi';
import Mcarts from './components/Mcarts';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { useState } from 'react';

function App() {
  const [searchValue, setSearchvalue] = useState("");

  return (
    <div className="App">
      <Navbar onSearch={setSearchvalue} />
      <Routes>
        <Route path='/' element={<Testapi movieMyInput={searchValue} />} />
        <Route path='/movies/:id' element={<Mcarts />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
