import { useRef } from 'react';
import { Routes, Route, NavLink, Navigate, useNavigate } from 'react-router-dom';
import ControlProduct from './ControlProducts.jsx';
import ControlUsers from './ControlUsers.jsx';
import ControlOrders from './ControlOrders.jsx';
import ShippedOrders from './ShippedOrders.jsx';
import ControlTypes from './ControlTypes.jsx';
import api from './adminApi.js';

function AdminPage({ setAuthorized, admin }) {
  const modalAdminRef = useRef(null);
  const navigate = useNavigate();

  const openModalAdmin = () => modalAdminRef.current?.showModal();
  const closeModalAdmin = () => modalAdminRef.current?.close();

  const handleLogout = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    await api('logoutAdmin', 'POST'); 
    
    setAuthorized(false);
    navigate('/login');
  };

  return (
    <>
      <div className='admin-container'>
        <header className='admin-header'>
          <div className='logo-section'>
            <img className='logo' src="/logoHeader.png" alt="logo" />
          </div>
          <dialog className='adminData' ref={modalAdminRef}>
            <div className='adminDataHeader'>
                <h1>Дані адміністратора</h1>
                <button className="closeadminData" onClick={closeModalAdmin} >X</button>
            </div>
            <div className='adminContent'>
                <div className='forAdminData'>
                  <label htmlFor="adminDataEmail">Email:</label>
                  <p id='adminDataEmail'>{admin.email}</p>
                </div>
                <div className='forAdminData'>
                  <label htmlFor="adminDataNumber">Номер:</label>
                  <p id='adminDataNumber'>{admin.number}</p>
                </div>
                <div className='forAdminData'>
                  <label htmlFor="adminDataAddress">Адреса:</label>
                  <p id='adminDataAddress'>{admin.address}</p>
                </div>
            </div>
            <div className='forAdminLogout'>
                  <button onClick={handleLogout} className='logout-btn'>
                  <span className="icon">&#10150;</span> Вийти
                </button>
                </div>
          </dialog>
          <div className='profile-section'>
            <img onClick={openModalAdmin} className='profile-img' src="/profile.png" alt="profile" />
          </div>
        </header>

        <div className='admin-main'>
          <nav className='admin-sidebar'>
            <ul className='nav-list'>
              <li className='nav-item'>
                <NavLink to="/admin/types" className={({isActive}) => isActive ? 'active-link' : ''}>
                  Додати категорію
                </NavLink>
              </li>
              <li className='nav-item'>
                <NavLink to="/admin/products" className={({isActive}) => isActive ? 'active-link' : ''}>
                  Список товарів
                </NavLink>
              </li>
              <li className='nav-item'>
                <NavLink to="/admin/orders" className={({isActive}) => isActive ? 'active-link' : ''}>
                  Список замовлень
                </NavLink>
              </li>
              <li className='nav-item'>
                <NavLink to="/admin/shipped" className={({isActive}) => isActive ? 'active-link' : ''}>
                  Відправлені замовлення
                </NavLink>
              </li>
              <li className='nav-item'>
                <NavLink to="/admin/users" className={({isActive}) => isActive ? 'active-link' : ''}>
                  Список користувачів
                </NavLink>
              </li>
            </ul>
          </nav>
          <main className='admin-content'> 
              <Routes>
                <Route path="/" element={<Navigate to="types" replace />} />
                <Route path="types" element={<ControlTypes setAuthorized={setAuthorized} />} />
                <Route path="products" element={<ControlProduct setAuthorized={setAuthorized} />} />
                <Route path="orders" element={<ControlOrders setAuthorized={setAuthorized} />} />
                <Route path="shipped" element={<ShippedOrders setAuthorized={setAuthorized} />} />
                <Route path="users" element={<ControlUsers setAuthorized={setAuthorized} adminEmail={admin.email} />} />
              </Routes>
          </main>
        </div>
      </div>
    </>
  );
}

export default AdminPage;