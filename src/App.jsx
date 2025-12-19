import { Routes, Route } from 'react-router-dom';


import Navbar from "./components/Navbar";

import Homepage from './pages/Homepage';
import Tentangpage from './pages/Tentangpage';

function App() {
  return (
   <>
  
    {/* Navar */}
    <Navbar />

    {/* Content */}
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/tentang-portofolio" element={<Tentangpage />} />
    </Routes>
  
   </>
  );
}

export default App
