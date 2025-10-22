import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Login from './components/views/Login.jsx';
import Registro from './components/views/Registro.jsx';
import Dashboard from './components/views/admin/Dashboard.jsx';
import Menu from './components/common/Menu.jsx';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Inicio from './components/views/Inicio.jsx';


function App() {
  const usuario = JSON.parse(sessionStorage.getItem("usuario")) || {};
  const [usuarioLogueado, setUsuarioLogueado] = useState(usuario);


  return (
    <>
      <BrowserRouter>
        <Menu setUsuarioLogueado={setUsuarioLogueado} usuarioLogueado={usuarioLogueado} />
        <Routes>
          <Route path='/' element={<Inicio />} />
          <Route path='/login' element={<Login setUsuarioLogueado={setUsuarioLogueado} />} />
          <Route path='/registro' element={<Registro setUsuarioLogueado={setUsuarioLogueado} />} />
          <Route path='/admin/dashboard' element={<Dashboard />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
