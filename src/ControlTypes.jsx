// import { useEffect, useState, useRef } from 'react';
// import api from './adminApi.js';

// function ControlTypes({ setAuthorized }) {
//     const [types, setTypes] = useState([]);
//     const modalRef = useRef(null);
//     const [formData, setFormData] = useState({ 
//         value: '', 
//         category: 'unisex' 
//     });


//     const [currentPage, setCurrentPage] = useState(1);
//     const [totalPages, setTotalPages] = useState(1);
//     const limit = 8;

//     const fetchTypes = async () => {
//         try 
//         {

//             const requestData = { 
//                 page: currentPage, 
//                 limit: limit 
//             };
//             const response = await api('getTypesPaginated', 'POST', requestData);
            
//             if (response && response.data) 
//             {
//                 setTypes(response.data);
//                 setTotalPages(response.totalPages);
//             }
//         }
//         catch (error) 
//         {
//             console.error('Помилка завантаження типів:', error);
//         }
//     };

//     useEffect(() => {
//         fetchTypes();
//     }, [currentPage]);

//     const openModal = () => modalRef.current?.showModal();
//     const closeModal = () => {
//         modalRef.current?.close();
//         setFormData({ value: '', category: 'unisex' });
//     };

//     const handleChange = (e) => {
//         setFormData({ ...formData, [e.target.name]: e.target.value });
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         const typeData = {
//             value: formData.value.trim(),
//             category: formData.category
//         };

//         try 
//         {
//             const response = await api('createType', 'POST', typeData);
//             if (response && response.type) 
//             {
//                 alert('Тип успішно додано!');
//                 closeModal();
//                 fetchTypes();
//             } 
//             else 
//             {
//                 alert(response?.message || 'Помилка при створенні типу');
//             }
//         } 
//         catch (error) 
//         {
//             console.error(error);
//             alert('Помилка сервера');
//         }
//     };

//     const handleDelete = async (id) => {
//         const isConfirmed = window.confirm('УВАГА! Видалення типу також видалить УСІ товари цього типу. Продовжити?');
//         if (!isConfirmed) return;

//         try {
//             const response = await api('deleteType', 'DELETE', { id });
//             if (response) 
//             {
//                 alert('Тип та всі його товари успішно видалено!');

//                 if (types.length === 1 && currentPage > 1) 
//                 {
//                     setCurrentPage(currentPage - 1);
//                 } 
//                 else 
//                 {
//                     fetchTypes();
//                 }
//             }
//         } 
//         catch (error) 
//         {
//             console.error(error);
//             alert('Виникла помилка під час видалення');
//         }
//     };

//     return (
//         <>
//             <button onClick={openModal} className='createProduct-btn'>
//                 <span className="icon">+</span> Додати категорію
//             </button>

//             <dialog id='createType-modal' ref={modalRef} className='type-modal'>
//                 <div className='type-modal-header'>
//                     <h3>Нова категорія</h3>
//                     <button type="button" className='type-close-btn' onClick={closeModal}>&times;</button>
//                 </div>

//                 <form onSubmit={handleSubmit} className='type-modal-form'>
//                     <div className="type-form-group">
//                         <label>Назва категорії:</label>
//                         <input 
//                             name='value' 
//                             value={formData.value} 
//                             onChange={handleChange} 
//                             type="text" 
//                             className='type-form-input'
//                             placeholder="Напр. Сукні, Худі..." 
//                             required 
//                         />
//                     </div>

//                     <div className="type-form-group">
//                         <label>Тип:</label>
//                         <select 
//                             name="category" 
//                             value={formData.category} 
//                             onChange={handleChange}
//                             className='type-form-select'
//                         >
//                             <option value="unisex">Унісекс (всі категорії)</option>
//                             <option value="forMan">Тільки чоловічий одяг</option>
//                             <option value="forWoman">Тільки жіночий одяг</option>
//                         </select>
//                     </div>

//                     <button type="submit" className='type-submit-btn'>
//                         Створити категорію
//                     </button>
//                 </form>
//             </dialog>

//             <div className='placeholder-content' style={{ marginTop: '20px' }}>
//                 <table className='tapleProducts'>
//                     <thead>
//                         <tr>
//                             <th>Категорія</th>
//                             <th>Назва типу</th>
//                             <th>Дія</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {types.map(type => (
//                             <tr key={type._id}>
//                                 <td>{type.value}</td>
//                                 <td>
//                                     {type.category === 'forMan' && 'Чоловічий'}
//                                     {type.category === 'forWoman' && 'Жіночий'}
//                                     {type.category === 'unisex' && 'Унісекс'}
//                                 </td>
//                                 <td>
//                                     <button 
//                                         onClick={() => handleDelete(type._id)}
//                                         style={{ color: 'white', cursor: 'pointer' }}
//                                     >Видалити</button>
//                                 </td>
//                             </tr>
//                         ))}
//                         {types.length === 0 && <tr><td colSpan="3">Типів ще немає</td></tr>}
//                     </tbody>
//                 </table>
        
//                 {totalPages > 1 && (
//                     <div className="pagination-controls" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '15px', marginTop: '20px' }}>
//                         <button 
//                             onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} 
//                             disabled={currentPage === 1}
//                             style={{ cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}
//                         >
//                             Попередня
//                         </button>
//                         <span>Сторінка <strong>{currentPage}</strong> з <strong>{totalPages}</strong></span>
//                         <button 
//                             onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} 
//                             disabled={currentPage === totalPages}
//                             style={{ cursor: currentPage === totalPages ? 'not-allowed' : 'pointer' }}
//                         >
//                             Наступна
//                         </button>
//                     </div>
//                 )}
//             </div>
//         </>
//     );
// }

// export default ControlTypes;

import { useEffect, useState, useRef } from 'react';
import api from './adminApi.js';

function ControlTypes({ setAuthorized }) {
    const [types, setTypes] = useState([]);
    const modalRef = useRef(null);
    const [formData, setFormData] = useState({ value: '', category: 'unisex' });
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const limit = 8;

    const fetchTypes = async () => {
        try {
            const requestData = { page: currentPage, limit: limit };
            const response = await api('getTypesPaginated', 'POST', requestData);
            if (response && response.data) {
                setTypes(response.data);
                setTotalPages(response.totalPages);
            }
        } catch (error) {
            console.error('Помилка завантаження типів:', error);
        }
    };

    useEffect(() => { fetchTypes(); }, [currentPage]);

    const openModal = () => modalRef.current?.showModal();
    const closeModal = () => {
        modalRef.current?.close();
        setFormData({ value: '', category: 'unisex' });
    };

    const handleChange = (e) => { setFormData({ ...formData, [e.target.name]: e.target.value }); };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await api('createType', 'POST', { value: formData.value.trim(), category: formData.category });
            if (response && response.type) {
                alert('Тип успішно додано!');
                closeModal();
                fetchTypes();
            } else {
                alert(response?.message || 'Помилка при створенні типу');
            }
        } catch (error) {
            console.error(error);
            alert('Помилка сервера');
        }
    };

    const handleDelete = async (id) => {
        const isConfirmed = window.confirm('УВАГА! Видалення типу також видалить УСІ товари цього типу. Продовжити?');
        if (!isConfirmed) return;
        try {
            const response = await api('deleteType', 'DELETE', { id });
            if (response) {
                alert('Тип та всі його товари успішно видалено!');
                if (types.length === 1 && currentPage > 1) setCurrentPage(currentPage - 1);
                else fetchTypes();
            }
        } catch (error) {
            console.error(error);
            alert('Виникла помилка під час видалення');
        }
    };

    return (
        <>
            <button onClick={openModal} className='createProduct-btn'><span className="icon">+</span> Додати категорію</button>
            <dialog id='createType-modal' ref={modalRef} className='type-modal'>
                <div className='type-modal-header'>
                    <h3>Нова категорія</h3>
                    <button type="button" className='type-close-btn' onClick={closeModal}>&times;</button>
                </div>
                <form onSubmit={handleSubmit} className='type-modal-form'>
                    <div className="type-form-group">
                        <label>Назва категорії:</label>
                        <input name='value' value={formData.value} onChange={handleChange} type="text" className='type-form-input' placeholder="Напр. Сукні, Худі..." required />
                    </div>
                    <div className="type-form-group">
                        <label>Тип:</label>
                        <select name="category" value={formData.category} onChange={handleChange} className='type-form-select'>
                            <option value="unisex">Унісекс (всі категорії)</option>
                            <option value="forMan">Тільки чоловічий одяг</option>
                            <option value="forWoman">Тільки жіночий одяг</option>
                        </select>
                    </div>
                    <button type="submit" className='type-submit-btn'>Створити категорію</button>
                </form>
            </dialog>

            <div className='placeholder-content' style={{ marginTop: '20px' }}>
                <table className='tapleProducts'>
                    <thead><tr><th>Категорія</th><th>Назва типу</th><th>Дія</th></tr></thead>
                    <tbody>
                        {types.map(type => (
                            <tr key={type._id}>
                                <td>{type.value}</td>
                                <td>
                                    {type.category === 'forMan' && 'Чоловічий'}
                                    {type.category === 'forWoman' && 'Жіночий'}
                                    {type.category === 'unisex' && 'Унісекс'}
                                </td>
                                <td><button onClick={() => handleDelete(type._id)} style={{ color: 'white', cursor: 'pointer' }}>Видалити</button></td>
                            </tr>
                        ))}
                        {types.length === 0 && <tr><td colSpan="3">Типів ще немає</td></tr>}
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

export default ControlTypes;