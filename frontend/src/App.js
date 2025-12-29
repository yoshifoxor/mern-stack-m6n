import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/user/login';
import Register from './pages/user/register';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/user/login" element={<Login />} />
        <Route path="/user/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
