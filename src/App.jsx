import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './views/home';
import Inicio from './views/inicio';

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/inicio" element={<Inicio />} />
      </Routes>
    </>    
  );
}

export default App
