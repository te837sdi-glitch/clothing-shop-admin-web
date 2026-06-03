
import { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AdminLoginPanel from './AdminLoginPanel.jsx';
import AdminPage from './AdminPage.jsx';
import api from './adminApi.js';

function AdminPanel() {
  let [authorized, setAuthorized] = useState(null);
  let [admin, setAdmin] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      try 
      {
        let result = await api('getprofil');

        if (result === false) 
        {
          setAuthorized(false);
          setAdmin(null);
        }
        else 
        {
          setAuthorized(true);
          setAdmin(result);
        }
      } 
      catch (error) 
      {
        console.error("Помилка авторизації:", error);
        setAuthorized(false);
      }
    };

    checkAuth();
  }, []);
  
  if (authorized === null) return <h1>Loading...</h1>;

  return (
    <Routes>
      <Route 
        path="/login" 
        element={
          authorized 
            ? <Navigate to="/admin" replace /> 
            : <AdminLoginPanel setAuthorized={setAuthorized} setAdmin={setAdmin} />
        } 
      />

      <Route 
        path="/admin/*" 
        element={
          authorized 
            ? <AdminPage setAuthorized={setAuthorized} admin={admin} /> 
            : <Navigate to="/login" replace />
        } 
      />
      <Route path="*" element={<Navigate to={authorized ? "/admin" : "/login"} replace />} />
    </Routes>
  )
}

export default AdminPanel;
