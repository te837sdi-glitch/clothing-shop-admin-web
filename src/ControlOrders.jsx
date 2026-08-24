// import { useState, useEffect, useRef } from 'react';
// import api from './adminApi.js';

// function ControlOrders({ setAuthorized }) {
//     const [orders, setOrders] = useState([]);
//     const [totalPages, setTotalPages] = useState(1);
    
//     const [inputSearch, setInputSearch] = useState('');
//     const [appliedSearch, setAppliedSearch] = useState('');
//     const [sortBy, setSortBy] = useState('dateDesc');
//     const [filterStatus, setFilterStatus] = useState('allStatuses');
//     const [currentPage, setCurrentPage] = useState(1);
//     const limit = 10;

//     const modalRef = useRef(null);
//     const [selectedOrder, setSelectedOrder] = useState(null);

//     async function fetchOrders() {
//         try
//         {
//             let requestData = {
//                 page: currentPage,
//                 limit: limit,
//                 search: appliedSearch,
//                 status: filterStatus,
//                 sortBy: sortBy,
//                 isShipped: false
//             };

//             const result = await api('getAllOrdersForAdmin', 'POST', requestData);
            
//             if (result && result.data)
//             {
//                 setOrders(result.data);
//                 setTotalPages(result.totalPages);
//             }
//         } 
//         catch (error) 
//         {
//             console.error("Помилка завантаження замовлень", error);
//         }
//     }

   
//     useEffect(() => {
//         fetchOrders();
//     }, [currentPage, appliedSearch, filterStatus, sortBy]);

//     const handleSearch = (e) => {
//         e.preventDefault();
//         setAppliedSearch(inputSearch.trim());
//         setCurrentPage(1);
//     };

//     const handleSortChange = (e) => { setSortBy(e.target.value); setCurrentPage(1); };
//     const handleStatusFilterChange = (e) => { setFilterStatus(e.target.value); setCurrentPage(1); };

    

//     const handleStatusChange = async (orderId, newStatus, event) => {
//         event.stopPropagation();
//         try {
//             const result = await api('updateOrderStatusAdmin', 'PUT', { orderId, status: newStatus });
//             if (result) {
//                 fetchOrders();
//             } 
//             else 
//             {
//                 await api('logoutAdmin', 'POST');
//                 setAuthorized(false);
//             }
//         } 
//         catch (error) 
//         {
//             console.error("Помилка зміни статусу", error);
//         }
//     };

//     const openModal = (order) => { setSelectedOrder(order); modalRef.current?.showModal(); };
//     const closeModal = () => { modalRef.current?.close(); setSelectedOrder(null); };

//     const formatDate = (dateString) => {
//         return new Date(dateString).toLocaleDateString('uk-UA', {
//             year: 'numeric', 
//             month: '2-digit', 
//             day: '2-digit', 
//             hour: '2-digit', 
//             minute: '2-digit'
//         });
//     };

//     return (
//         <>
//             <dialog className='adminData' ref={modalRef} style={{ maxWidth: '800px', width: '100%' }}>
//                 <div className='adminDataHeader'>
//                     <h2>Товари у замовленні</h2>
//                     <button className="closeadminData" onClick={closeModal}>X</button>
//                 </div>
//                 <div className='adminContent' style={{ padding: '20px' }}>
//                     {selectedOrder && (
//                         <table className='tapleProducts'>
//                             <thead>
//                                 <tr><th>Фото</th><th>Назва</th><th>Кількість</th><th>Сума</th></tr>
//                             </thead>
//                             <tbody>
//                                 {selectedOrder.items.map((item, idx) => (
//                                     <tr key={idx}>
//                                         <td><img src={item.imageUrl} alt="photo" width="50" style={{borderRadius: '5px'}}/></td>
//                                         <td>{item.title} (Розмір: {item.size})</td>
//                                         <td>{item.quantity} шт.</td>
//                                         <td>{item.price * item.quantity} грн</td>
//                                     </tr>
//                                 ))}
//                             </tbody>
//                         </table>
//                     )}
//                 </div>
//             </dialog>

//             <div className='filterProducts'>
//                 <form onSubmit={handleSearch}>
//                     <div className='forInput'>
//                         <input value={inputSearch} onChange={(e) => {
//                             if(e.target.value === '') { setInputSearch(''); setAppliedSearch(''); setCurrentPage(1); }
//                             else setInputSearch(e.target.value);
//                         }} type="text" placeholder='Пошук по Email...'/>
//                         <button type="submit" className='search'>&#128269;</button>
//                     </div>
//                     <div className='forSelects'>
//                         <select value={sortBy} onChange={handleSortChange}>
//                             <option value="dateDesc">Спочатку нові (по даті)</option>
//                             <option value="dateAsc">Спочатку старі (по даті)</option>
//                             <option value="amountDesc">Спочатку дорожчі (по сумі)</option>
//                             <option value="amountAsc">Спочатку дешевші (по сумі)</option>
//                         </select>
//                         <select value={filterStatus} onChange={handleStatusFilterChange}>
//                             <option value="allStatuses">Всі статуси</option>
//                             <option value="В обробці">В обробці</option>
//                             <option value="В дорозі">В дорозі</option>
//                         </select>
//                     </div>
//                 </form>
//             </div>

//             <div className='placeholder-content'>
//                 <table className='tapleProducts'>
//                     <thead>
//                         <tr><th>Email замовника</th><th>Телефон</th><th>Адреса</th><th>Дата створення</th><th>Сума</th><th>Статус</th></tr>
//                     </thead>
//                     <tbody>
//                         {orders.map(order => (
//                             <tr key={order._id} onClick={() => openModal(order)} style={{cursor: 'pointer'}}>
//                                 <td>{order.userId?.email || 'Видалений'}</td>
//                                 <td>{order.userId?.number || '-'}</td>
//                                 <td>{order.userId?.address || '-'}</td>
//                                 <td>{formatDate(order.date)}</td>
//                                 <td>{order.totalAmount} грн</td>
//                                 <td>
//                                     <select value={order.status} onClick={(e) => e.stopPropagation()} onChange={(e) => handleStatusChange(order._id, e.target.value, e)}>
//                                         <option value="В обробці">В обробці</option>
//                                         <option value="В дорозі">В дорозі</option>
//                                         <option value="Доставлено">Доставлено</option>
//                                     </select>
//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//                 {totalPages > 1 && (
//                     <div className="pagination-controls" style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginTop: '20px' }}>
//                         <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1}>Попередня</button>
//                         <span>Сторінка <strong>{currentPage}</strong> з <strong>{totalPages}</strong></span>
//                         <button onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages}>Наступна</button>
//                     </div>
//                 )}
//             </div>
//         </>
//     );
// }

// export default ControlOrders;

import { useState, useEffect, useRef } from 'react';
import api from './adminApi.js';

function ControlOrders({ setAuthorized }) {
    const [orders, setOrders] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    
    const [inputSearch, setInputSearch] = useState('');
    const [appliedSearch, setAppliedSearch] = useState('');
    const [sortBy, setSortBy] = useState('dateDesc');
    const [filterStatus, setFilterStatus] = useState('allStatuses');
    const [currentPage, setCurrentPage] = useState(1);
    const limit = 10;

    const modalRef = useRef(null);
    const [selectedOrder, setSelectedOrder] = useState(null);

    async function fetchOrders() {
        try {
            let requestData = { page: currentPage, limit: limit, search: appliedSearch, status: filterStatus, sortBy: sortBy, isShipped: false };
            const result = await api('getAllOrdersForAdmin', 'POST', requestData);
            
            if (result && result.data) {
                setOrders(result.data);
                setTotalPages(result.totalPages);
            }
        } catch (error) {
            console.error("Помилка завантаження замовлень", error);
        }
    }

    useEffect(() => {
        fetchOrders();
    }, [currentPage, appliedSearch, filterStatus, sortBy]);

    const handleSearch = (e) => { e.preventDefault(); setAppliedSearch(inputSearch.trim()); setCurrentPage(1); };
    const handleSortChange = (e) => { setSortBy(e.target.value); setCurrentPage(1); };
    const handleStatusFilterChange = (e) => { setFilterStatus(e.target.value); setCurrentPage(1); };

    const handleStatusChange = async (orderId, newStatus, event) => {
        event.stopPropagation();
        try {
            const result = await api('updateOrderStatusAdmin', 'PUT', { orderId, status: newStatus });
            if (result) {
                fetchOrders();
            } else {
                await api('logoutAdmin', 'POST');
                setAuthorized(false);
            }
        } catch (error) {
            console.error("Помилка зміни статусу", error);
        }
    };

    const openModal = (order) => { setSelectedOrder(order); modalRef.current?.showModal(); };
    const closeModal = () => { modalRef.current?.close(); setSelectedOrder(null); };
    const formatDate = (dateString) => new Date(dateString).toLocaleDateString('uk-UA', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });

    return (
        <>
            <dialog className='adminData' ref={modalRef} style={{ maxWidth: '800px', width: '100%' }}>
                <div className='adminDataHeader'>
                    <h2>Товари у замовленні</h2>
                    <button className="closeadminData" onClick={closeModal}>X</button>
                </div>
                <div className='adminContent' style={{ padding: '20px' }}>
                    {selectedOrder && (
                        <table className='tapleProducts'>
                            <thead>
                                <tr><th>Фото</th><th>Назва</th><th>Кількість</th><th>Сума</th></tr>
                            </thead>
                            <tbody>
                                {selectedOrder.items.map((item, idx) => (
                                    <tr key={idx}>
                                        <td><img src={item.imageUrl} alt="photo" width="50" style={{borderRadius: '5px'}}/></td>
                                        <td>{item.title} (Розмір: {item.size})</td>
                                        <td>{item.quantity} шт.</td>
                                        <td>{item.price * item.quantity} грн</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </dialog>

            <div className='filterProducts'>
                <form onSubmit={handleSearch}>
                    <div className='forInput'>
                        <input value={inputSearch} onChange={(e) => {
                            if(e.target.value === '') { setInputSearch(''); setAppliedSearch(''); setCurrentPage(1); }
                            else setInputSearch(e.target.value);
                        }} type="text" placeholder='Пошук по Email...'/>
                        <button type="submit" className='search'>&#128269;</button>
                    </div>
                    <div className='forSelects'>
                        <select value={sortBy} onChange={handleSortChange}>
                            <option value="dateDesc">Спочатку нові (по даті)</option>
                            <option value="dateAsc">Спочатку старі (по даті)</option>
                            <option value="amountDesc">Спочатку дорожчі (по сумі)</option>
                            <option value="amountAsc">Спочатку дешевші (по сумі)</option>
                        </select>
                        <select value={filterStatus} onChange={handleStatusFilterChange}>
                            <option value="allStatuses">Всі статуси</option>
                            <option value="В обробці">В обробці</option>
                            <option value="В дорозі">В дорозі</option>
                        </select>
                    </div>
                </form>
            </div>

            <div className='placeholder-content'>
                <table className='tapleProducts'>
                    <thead>
                        <tr><th>Email замовника</th><th>Телефон</th><th>Адреса</th><th>Дата створення</th><th>Сума</th><th>Статус</th></tr>
                    </thead>
                    <tbody>
                        {orders.map(order => (
                            <tr key={order._id} onClick={() => openModal(order)} style={{cursor: 'pointer'}}>
                                <td>{order.userId?.email || 'Видалений'}</td>
                                <td>{order.userId?.number || '-'}</td>
                                <td>{order.userId?.address || '-'}</td>
                                <td>{formatDate(order.date)}</td>
                                <td>{order.totalAmount} грн</td>
                                <td>
                                    <select value={order.status} onClick={(e) => e.stopPropagation()} onChange={(e) => handleStatusChange(order._id, e.target.value, e)}>
                                        <option value="В обробці">В обробці</option>
                                        <option value="В дорозі">В дорозі</option>
                                        <option value="Доставлено">Доставлено</option>
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {totalPages > 1 && (
                    <div className="pagination-controls" style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginTop: '20px' }}>
                        <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1}>Попередня</button>
                        <span>Сторінка <strong>{currentPage}</strong> з <strong>{totalPages}</strong></span>
                        <button onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages}>Наступна</button>
                    </div>
                )}
            </div>
        </>
    );
}

export default ControlOrders;