// import { useEffect, useState, useRef } from 'react'
// import api from './adminApi.js'

// function ControlProduct({ setAuthorized }) {
//     const modalRef = useRef(null);
//     const modalChangeRef = useRef(null);

//     const [preview, setPreview] = useState(null);
//     const [file, setFile] = useState(null);
//     const [formData, setFormData] = useState({
//         title: '', 
//         price: '', 
//         count: '', 
//         description: '', 
//         category: 'forMan', 
//         type: ''
//     });
    
//     const [editingProductId, setEditingProductId] = useState(null);
//     const [editPreview, setEditPreview] = useState(null);
//     const [editFile, setEditFile] = useState(null);
//     const [editFormData, setEditFormData] = useState({
//         title: '', 
//         price: '', 
//         count: '', 
//         description: '', 
//         category: 'forMan', 
//         type: ''
//     });

//     const [products, setProducts] = useState([]);
//     const [dynamicTypes, setDynamicTypes] = useState([]);
//     const [totalPages, setTotalPages] = useState(1);
    
//     const [inputSearch, setInputSearch] = useState('');
//     const [appliedSearch, setAppliedSearch] = useState('');
//     const [inputCategory, setInputCategory] = useState('allCategories');
//     const [inputType, setInputType] = useState('allTypes');

//     const [currentPage, setCurrentPage] = useState(1);
//     const limit = 10;

//     useEffect(() => {
//         const loadProductTypes = async () => {
//             try 
//             {
//                 const response = await api('getTypes', 'GET');
//                 if (response) 
//                 {
//                     setDynamicTypes(response);
                    
//                     const availableTypes = response.filter(t => t.category === 'unisex' || t.category === 'forMan');
//                     if (availableTypes.length > 0) 
//                     {
//                         setFormData(prev => ({ ...prev, type: availableTypes[0].value }));
//                     }
//                 }
//             } 
//             catch (error) 
//             {
//                 console.error('Помилка завантаження типів:', error);
//             }
//         };
//         loadProductTypes();
//     }, []);

//     async function loadProductsList() {
//         try 
//         {
//             let requestData = {
//                 page: currentPage,
//                 limit: limit,
//                 search: appliedSearch,
//                 category: inputCategory,
//                 type: inputType
//             };

//             const response = await api('getProducts', 'POST', requestData); 
            
//             if (response && response.data) 
//             {
//                 setProducts(response.data);
//                 setTotalPages(response.totalPages);
//             }
//         } 
//         catch (error) 
//         {
//             console.error('Помилка завантаження товарів:', error);
//         }
//     }

//     useEffect(() => {
//         loadProductsList();
//     }, [currentPage, appliedSearch, inputCategory, inputType]);


//     const openCreateProductModal = () => {
//         const availableTypes = dynamicTypes.filter(t => t.category === 'unisex' || t.category === formData.category);
//         setFormData(prev => ({ ...prev, type: availableTypes.length > 0 ? availableTypes[0].value : '' }));
//         modalRef.current?.showModal();
//     };

//     const closeCreateProductModal = () => {
//         modalRef.current?.close();
//         setPreview(null);
//         setFile(null);
        
//         const availableTypes = dynamicTypes.filter(t => t.category === 'unisex' || t.category === 'forMan');
//         setFormData({ 
//             title: '', 
//             price: '', 
//             count: '', 
//             description: '', 
//             category: 'forMan', 
//             type: availableTypes.length > 0 ? availableTypes[0].value : '' 
//         });
//     };

//     const handleCreateFormInput = (e) => {
//         const { name, value } = e.target;
//         let newFormData = { ...formData, [name]: value };
        
//         if (name === 'category')
//         {
//             const availableTypes = dynamicTypes.filter(t => t.category === 'unisex' || t.category === value);
            
//             if (!availableTypes.find(t => t.value === newFormData.type)) 
//             {
//                 newFormData.type = availableTypes.length > 0 ? availableTypes[0].value : '';
//             }
//         }
//         setFormData(newFormData);
//     };

//     const handleCreateImageUpload = (e) => {
//         const selectedFile = e.target.files[0];
//         if (selectedFile) 
//         {
//             setFile(selectedFile);
//             setPreview(URL.createObjectURL(selectedFile));
//         }
//     };

//     const submitNewProduct = async (e) => {
//         e.preventDefault();
//         if (!file) 
//         {
//             alert('Будь ласка, додайте фото товару!');
//             return;
//         }
//         const data = new FormData();
//         data.append('image', file);
//         data.append('title', formData.title);
//         data.append('price', formData.price);
//         data.append('count', formData.count);
//         data.append('description', formData.description);
//         data.append('category', formData.category);
//         data.append('type', formData.type);
//         data.append('date', Date.now());

//         try 
//         {
//             const response = await api('createProducts', 'POST', data);
//             if (response) {
//                 closeCreateProductModal();
//                 alert('Товар успішно додано!');
//                 loadProductsList(); 
//             } else {
//                 alert('Помилка при збереженні товару на сервері.');
//                 await api('logoutAdmin', 'POST'); 
//                 setAuthorized(false);
//             }
//         } catch (err) {
//             console.error("Помилка при додаванні:", err);
//             await api('logoutAdmin', 'POST'); 
//             setAuthorized(false);
//         }
//     };

 

//     const openEditProductModal = (product) => {
//         setEditingProductId(product._id);
//         setEditFormData({
//             title: product.title, 
//             price: product.price, 
//             count: product.count, 
//             description: product.description, 
//             category: product.category, 
//             type: product.type
//         });
//         setEditPreview(product.imageUrl);
//         setEditFile(null);
//         modalChangeRef.current?.showModal();
//     };

//     const closeEditProductModal = () => {
//         modalChangeRef.current?.close();
//         setEditingProductId(null);
//         setEditFile(null);
//         setEditPreview(null);
//     };

//     const handleEditFormInput = (e) => {
//         const { name, value } = e.target;
//         let newFormData = { ...editFormData, [name]: value };
        
//         if (name === 'category') 
//         {
//             const availableTypes = dynamicTypes.filter(t => t.category === 'unisex' || t.category === value);
//             if (!availableTypes.find(t => t.value === newFormData.type)) 
//             {
//                 newFormData.type = availableTypes.length > 0 ? availableTypes[0].value : '';
//             }
//         }
//         setEditFormData(newFormData);
//     };

//     const handleEditImageUpload = (e) => {
//         const selectedFile = e.target.files[0];
//         if (selectedFile) 
//         {
//             setEditFile(selectedFile);
//             setEditPreview(URL.createObjectURL(selectedFile));
//         }
//     };

//     const saveProductChanges = async (e) => {
//         e.preventDefault();
//         const data = new FormData();
//         data.append('id', editingProductId);

//         if (editFile) data.append('image', editFile);
        
//         data.append('title', editFormData.title);
//         data.append('price', editFormData.price);
//         data.append('count', editFormData.count);
//         data.append('description', editFormData.description);
//         data.append('category', editFormData.category);
//         data.append('type', editFormData.type);

//         try 
//         {
//             const response = await api('updateProduct', 'PUT', data); 
//             if (response) {
//                 closeEditProductModal();
//                 alert('Товар успішно оновлено!');
//                 loadProductsList();
//             } else {
//                 alert('Помилка при оновленні товару.');
//                 await api('logoutAdmin', 'POST'); 
//                 setAuthorized(false);
//             }
//         } catch (err) {
//             console.error("Помилка при редагуванні:", err);
//             await api('logoutAdmin', 'POST'); 
//             setAuthorized(false);
//         }
//     };



//     const deleteProduct = async (productId) => {
//         const isConfirmed = window.confirm('Ви впевнені, що хочете видалити цей товар?');
//         if (!isConfirmed) return;

//         try 
//         {
//             const response = await api('deleteProduct', 'DELETE', { id: productId });
//             if (response) {
//                 alert('Товар успішно видалено!');
//                 loadProductsList();
//             } else {
//                 alert('Помилка при видаленні товару на сервері.');
//                 await api('logoutAdmin', 'POST'); 
//                 setAuthorized(false);
//             }
//         } catch (error) {
//             console.error("Помилка при видаленні:", error);
//             alert('Виникла помилка під час видалення товару.');
//             await api('logoutAdmin', 'POST'); 
//             setAuthorized(false);
//         }
//     };

//     const preventInvalidNumberInput = (e) => {
//         if (['e', 'E', '+', '-'].includes(e.key)) 
//         {
//             e.preventDefault();
//         }
//     };



//     const applyCategoryFilter = (e) => { setInputCategory(e.target.value); setInputType('allTypes'); setCurrentPage(1); };
//     const applyTypeFilter = (e) => { setInputType(e.target.value); setCurrentPage(1); };
    
//     const submitSearchQuery = (e) => {
//         e.preventDefault(); 
//         setAppliedSearch(inputSearch.trim());
//         setCurrentPage(1);
//     };

//     return (
//         <>
//             <button onClick={openCreateProductModal} className='createProduct-btn'>
//                 <span className="icon">+</span> Створити товар
//             </button>

//             <dialog id='editProducts-modal' ref={modalChangeRef}>
//                 <div className='modal-header'>
//                     <h3>Редагування товару</h3>
//                     <button type="button" className='close-btn' onClick={closeEditProductModal}>&times;</button>
//                 </div>
//                 <form onSubmit={saveProductChanges} className="modal-form">
//                     <div className="form-group">
//                         <label>Назва:</label>
//                         <input name='title' value={editFormData.title} onChange={handleEditFormInput} type="text" pattern="^[a-zA-Zа-яА-ЯіІїЇєЄґҐ\s]+$" title="Назва має містити лише літери та пробіли" required />
//                     </div>
//                     <div className="form-row">
//                         <div className="form-group">
//                             <label>Ціна (грн):</label>
//                             <input name='price' value={editFormData.price} onChange={handleEditFormInput} type="number" min="1" onKeyDown={preventInvalidNumberInput} required />
//                         </div>
//                         <div className="form-group">
//                             <label>Кількість:</label>
//                             <input name='count' value={editFormData.count} onChange={handleEditFormInput} type="number" min="1" onKeyDown={preventInvalidNumberInput} required />
//                         </div>
//                     </div>
//                     <div className="form-group">
//                         <label>Опис:</label>
//                         <textarea name="description" value={editFormData.description} onChange={handleEditFormInput} required></textarea>
//                     </div>
//                     <div className="form-row">
//                         <div className="form-group">
//                             <label>Тип:</label>
//                             <select name="category" value={editFormData.category} onChange={handleEditFormInput}>
//                                 <option value="forMan">Чоловічий одяг</option>
//                                 <option value="forWoman">Жіночий одяг</option>
//                             </select>
//                         </div>
//                         <div className="form-group">
//                             <label>Категорія:</label>
//                             <select name="type" value={editFormData.type} onChange={handleEditFormInput} required>
//                                 {dynamicTypes
//                                     .filter(t => t.category === 'unisex' || t.category === editFormData.category)
//                                     .map(t => (
//                                         <option key={t._id} value={t.value}>{t.value}</option>
//                                     ))
//                                 }
//                             </select>
//                         </div>
//                     </div>
//                     <div className='image-upload-section'>
//                         <label className="file-input-label">
//                             <span>Змінити фото</span>
//                             <input type="file" onChange={handleEditImageUpload} accept="image/*" style={{display: 'none'}} />
//                         </label>
//                         {editPreview && (
//                             <div className='preview-container'>
//                                 <img src={editPreview} alt="Preview" />
//                             </div>
//                         )}
//                     </div>
//                     <button type="submit" className='submit-product-btn'>Зберегти зміни</button>
//                 </form>
//             </dialog>

//             <dialog id='createProducts-modal' ref={modalRef}>
//                 <div className='modal-header'>
//                     <h3>Новий товар</h3>
//                     <button type="button" className='close-btn' onClick={closeCreateProductModal}>&times;</button>
//                 </div>
//                 <form onSubmit={submitNewProduct} className="modal-form">
//                     <div className="form-group">
//                         <label>Назва:</label>
//                         <input name='title' value={formData.title} onChange={handleCreateFormInput} type="text" pattern="^[a-zA-Zа-яА-ЯіІїЇєЄґҐ\s]+$" title="Назва має містити лише літери та пробіли" required />
//                     </div>
//                     <div className="form-row">
//                         <div className="form-group">
//                             <label>Ціна (грн):</label>
//                             <input name='price' value={formData.price} onChange={handleCreateFormInput} type="number" min="1" onKeyDown={preventInvalidNumberInput} required />
//                         </div>
//                         <div className="form-group">
//                             <label>Кількість:</label>
//                             <input name='count' value={formData.count} onChange={handleCreateFormInput} type="number" min="1" onKeyDown={preventInvalidNumberInput} required />
//                         </div>
//                     </div>
//                     <div className="form-group">
//                         <label>Опис:</label>
//                         <textarea name="description" value={formData.description} onChange={handleCreateFormInput} required></textarea>
//                     </div>
//                     <div className="form-row">
//                         <div className="form-group">
//                             <label>Тип:</label>
//                             <select name="category" value={formData.category} onChange={handleCreateFormInput}>
//                                 <option value="forMan">Чоловічий одяг</option>
//                                 <option value="forWoman">Жіночий одяг</option>
//                             </select>
//                         </div>
//                         <div className="form-group">
//                             <label>Категорія:</label>
//                             <select name="type" value={formData.type} onChange={handleCreateFormInput} required>
//                                 {dynamicTypes
//                                     .filter(t => t.category === 'unisex' || t.category === formData.category)
//                                     .map(t => (
//                                         <option key={t._id} value={t.value}>{t.value}</option>
//                                     ))
//                                 }
//                             </select>
//                         </div>
//                     </div>
//                     <div className='image-upload-section'>
//                         <label className="file-input-label">
//                             <span>{file ? "Змінити фото" : "Додати фото"}</span>
//                             <input type="file" onChange={handleCreateImageUpload} accept="image/*" style={{display: 'none'}} />
//                         </label>
//                         {preview && (
//                             <div className='preview-container'>
//                                 <img src={preview} alt="Preview" />
//                             </div>
//                         )}
//                     </div>
//                     <button type="submit" className='submit-product-btn' disabled={!file} style={{ opacity: !file ? 0.5 : 1, cursor: !file ? 'not-allowed' : 'pointer' }}>
//                         Додати товар
//                     </button>
//                 </form>
//             </dialog>

  
//             <div className='filterProducts'>
//                 <form onSubmit={submitSearchQuery}>
//                     <div className='forInput'>
//                         <input value={inputSearch} onChange={(e) => {
//                             let value = e.target.value;
//                             if(value === '') {
//                                 setAppliedSearch('');
//                                 setInputSearch('');
//                                 setCurrentPage(1);
//                             } else {
//                                 setInputSearch(value);
//                             }
//                         }} type="text" placeholder='Пошук...'/>
//                         <button type="submit" className='search'>&#128269;</button>
//                     </div>
//                     <div className='forSelects'>
//                         <select value={inputCategory} onChange={applyCategoryFilter} name="categoriesFilter" id="categories">
//                             <option value="allCategories"> Всі типи</option>
//                             <option value="forMan">Чоловічий одяг</option>
//                             <option value="forWoman">Жіночий одяг</option>
//                         </select>
//                         <select value={inputType} onChange={applyTypeFilter} name="typeFilter" id="type">
//                             <option value="allTypes">Всі категорії</option>
//                             {dynamicTypes
//                                 .filter(t => inputCategory === 'allCategories' || t.category === 'unisex' || t.category === inputCategory)
//                                 .map(t => (
//                                     <option key={t._id} value={t.value}>{t.value}</option>
//                                 ))
//                             }
//                         </select>
//                     </div>
//                 </form>
//             </div>

    
//             <div className='placeholder-content'>
//                 <table className='tapleProducts'>
//                     <thead>
//                         <tr>
//                             <th>Фото</th>
//                             <th>Назва</th>
//                             <th>Ціна грн</th>
//                             <th>Кількість</th>
//                             <th>Тип</th>
//                             <th>Категорія</th>
//                             <th></th>
//                             <th></th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {products.map(product => (
//                             <tr key={product._id}>
//                                 <td><img src={product.imageUrl} alt="photo" /></td>
//                                 <td>{product.title}</td>
//                                 <td>{product.price}</td>
//                                 <td>{product.count}</td>
//                                 <td>{product.category === 'forMan' ? 'Чоловічий одяг' : 'Жіночий одяг'}</td>
//                                 <td>{product.type}</td>
//                                 <td><button onClick={() => openEditProductModal(product)}>Редагувати</button></td>
//                                 <td><button onClick={() => deleteProduct(product._id)}>Видалити</button></td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//                 {totalPages > 1 && (
//                     <div className="pagination-controls" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '15px', marginTop: '20px' }}>
//                         <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1}>
//                             Попередня
//                         </button>
//                         <span>Сторінка <strong>{currentPage}</strong> з <strong>{totalPages}</strong></span>
//                         <button onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages}>
//                             Наступна
//                         </button>
//                     </div>
//                 )}
//             </div>
//         </>
//     )
// }

// export default ControlProduct;

import { useEffect, useState, useRef } from 'react'
import api from './adminApi.js'

function ControlProduct({ setAuthorized }) {
    const modalRef = useRef(null);
    const modalChangeRef = useRef(null);

    const [preview, setPreview] = useState(null);
    const [file, setFile] = useState(null);
    
    // Оновлена formData для нового товару
    const [formData, setFormData] = useState({
        title: '', 
        price: '', 
        sizes: [{ size: '', count: '' }], // Новий масив розмірів
        description: '', 
        category: 'forMan', 
        type: ''
    });
    
    const [editingProductId, setEditingProductId] = useState(null);
    const [editPreview, setEditPreview] = useState(null);
    const [editFile, setEditFile] = useState(null);
    const [editFormData, setEditFormData] = useState({
        title: '', 
        price: '', 
        sizes: [], 
        description: '', 
        category: 'forMan', 
        type: ''
    });

    const [products, setProducts] = useState([]);
    const [dynamicTypes, setDynamicTypes] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    
    const [inputSearch, setInputSearch] = useState('');
    const [appliedSearch, setAppliedSearch] = useState('');
    const [inputCategory, setInputCategory] = useState('allCategories');
    const [inputType, setInputType] = useState('allTypes');

    const [currentPage, setCurrentPage] = useState(1);
    const limit = 10;

    useEffect(() => {
        const loadProductTypes = async () => {
            try {
                const response = await api('getTypes', 'GET');
                if (response) {
                    setDynamicTypes(response);
                    const availableTypes = response.filter(t => t.category === 'unisex' || t.category === 'forMan');
                    if (availableTypes.length > 0) {
                        setFormData(prev => ({ ...prev, type: availableTypes[0].value }));
                    }
                }
            } catch (error) {
                console.error('Помилка завантаження типів:', error);
            }
        };
        loadProductTypes();
    }, []);

    async function loadProductsList() {
        try {
            let requestData = { page: currentPage, limit: limit, search: appliedSearch, category: inputCategory, type: inputType };
            const response = await api('getProducts', 'POST', requestData); 
            if (response && response.data) {
                setProducts(response.data);
                setTotalPages(response.totalPages);
            }
        } catch (error) {
            console.error('Помилка завантаження товарів:', error);
        }
    }

    useEffect(() => {
        loadProductsList();
    }, [currentPage, appliedSearch, inputCategory, inputType]);


    const openCreateProductModal = () => {
        const availableTypes = dynamicTypes.filter(t => t.category === 'unisex' || t.category === formData.category);
        setFormData(prev => ({ ...prev, type: availableTypes.length > 0 ? availableTypes[0].value : '' }));
        modalRef.current?.showModal();
    };

    const closeCreateProductModal = () => {
        modalRef.current?.close();
        setPreview(null);
        setFile(null);
        const availableTypes = dynamicTypes.filter(t => t.category === 'unisex' || t.category === 'forMan');
        setFormData({ 
            title: '', price: '', sizes: [{ size: '', count: '' }], description: '', 
            category: 'forMan', type: availableTypes.length > 0 ? availableTypes[0].value : '' 
        });
    };

    const handleCreateFormInput = (e) => {
        const { name, value } = e.target;
        let newFormData = { ...formData, [name]: value };
        if (name === 'category') {
            const availableTypes = dynamicTypes.filter(t => t.category === 'unisex' || t.category === value);
            if (!availableTypes.find(t => t.value === newFormData.type)) {
                newFormData.type = availableTypes.length > 0 ? availableTypes[0].value : '';
            }
        }
        setFormData(newFormData);
    };

    // --- Функції масиву розмірів для створення ---
    const handleAddSize = () => {
        setFormData({ ...formData, sizes: [...formData.sizes, { size: '', count: '' }] });
    };

    const handleRemoveSize = (idx) => {
        const newSizes = formData.sizes.filter((_, i) => i !== idx);
        setFormData({ ...formData, sizes: newSizes });
    };

    const handleSizeChange = (idx, field, value) => {
        const newSizes = [...formData.sizes];
        newSizes[idx][field] = value;
        setFormData({ ...formData, sizes: newSizes });
    };

    const handleCreateImageUpload = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
            setPreview(URL.createObjectURL(selectedFile));
        }
    };

    const submitNewProduct = async (e) => {
        e.preventDefault();
        if (!file) return alert('Будь ласка, додайте фото товару!');
        
        const data = new FormData();
        data.append('image', file);
        data.append('title', formData.title);
        data.append('price', formData.price);
        data.append('sizes', JSON.stringify(formData.sizes)); // Відправляємо розміри як JSON рядок
        data.append('description', formData.description);
        data.append('category', formData.category);
        data.append('type', formData.type);
        data.append('date', Date.now());

        try {
            const response = await api('createProducts', 'POST', data);
            if (response) {
                closeCreateProductModal();
                alert('Товар успішно додано!');
                loadProductsList(); 
            } else {
                alert('Помилка при збереженні товару на сервері.');
                await api('logoutAdmin', 'POST'); 
                setAuthorized(false);
            }
        } catch (err) {
            console.error("Помилка при додаванні:", err);
            await api('logoutAdmin', 'POST'); 
            setAuthorized(false);
        }
    };

    const openEditProductModal = (product) => {
        setEditingProductId(product._id);
        setEditFormData({
            title: product.title, 
            price: product.price, 
            sizes: product.sizes || [], 
            description: product.description, 
            category: product.category, 
            type: product.type
        });
        setEditPreview(product.imageUrl);
        setEditFile(null);
        modalChangeRef.current?.showModal();
    };

    const closeEditProductModal = () => {
        modalChangeRef.current?.close();
        setEditingProductId(null);
        setEditFile(null);
        setEditPreview(null);
    };

    const handleEditFormInput = (e) => {
        const { name, value } = e.target;
        let newFormData = { ...editFormData, [name]: value };
        if (name === 'category') {
            const availableTypes = dynamicTypes.filter(t => t.category === 'unisex' || t.category === value);
            if (!availableTypes.find(t => t.value === newFormData.type)) {
                newFormData.type = availableTypes.length > 0 ? availableTypes[0].value : '';
            }
        }
        setEditFormData(newFormData);
    };

    // --- Функції масиву розмірів для редагування ---
    const handleAddEditSize = () => {
        setEditFormData({ ...editFormData, sizes: [...editFormData.sizes, { size: '', count: '' }] });
    };

    const handleRemoveEditSize = (idx) => {
        const newSizes = editFormData.sizes.filter((_, i) => i !== idx);
        setEditFormData({ ...editFormData, sizes: newSizes });
    };

    const handleEditSizeChange = (idx, field, value) => {
        const newSizes = [...editFormData.sizes];
        newSizes[idx][field] = value;
        setEditFormData({ ...editFormData, sizes: newSizes });
    };

    const handleEditImageUpload = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setEditFile(selectedFile);
            setEditPreview(URL.createObjectURL(selectedFile));
        }
    };

    const saveProductChanges = async (e) => {
        e.preventDefault();
        const data = new FormData();
        data.append('id', editingProductId);
        if (editFile) data.append('image', editFile);
        
        data.append('title', editFormData.title);
        data.append('price', editFormData.price);
        data.append('sizes', JSON.stringify(editFormData.sizes)); // Оновлені розміри
        data.append('description', editFormData.description);
        data.append('category', editFormData.category);
        data.append('type', editFormData.type);

        try {
            const response = await api('updateProduct', 'PUT', data); 
            if (response) {
                closeEditProductModal();
                alert('Товар успішно оновлено!');
                loadProductsList();
            } else {
                alert('Помилка при оновленні товару.');
                await api('logoutAdmin', 'POST'); 
                setAuthorized(false);
            }
        } catch (err) {
            console.error("Помилка при редагуванні:", err);
            await api('logoutAdmin', 'POST'); 
            setAuthorized(false);
        }
    };

    const deleteProduct = async (productId) => {
        const isConfirmed = window.confirm('Ви впевнені, що хочете видалити цей товар?');
        if (!isConfirmed) return;

        try {
            const response = await api('deleteProduct', 'DELETE', { id: productId });
            if (response) {
                alert('Товар успішно видалено!');
                loadProductsList();
            } else {
                alert('Помилка при видаленні товару на сервері.');
                await api('logoutAdmin', 'POST'); 
                setAuthorized(false);
            }
        } catch (error) {
            console.error("Помилка при видаленні:", error);
            alert('Виникла помилка під час видалення товару.');
            await api('logoutAdmin', 'POST'); 
            setAuthorized(false);
        }
    };

    const preventInvalidNumberInput = (e) => {
        if (['e', 'E', '+', '-'].includes(e.key)) e.preventDefault();
    };

    const applyCategoryFilter = (e) => { setInputCategory(e.target.value); setInputType('allTypes'); setCurrentPage(1); };
    const applyTypeFilter = (e) => { setInputType(e.target.value); setCurrentPage(1); };
    
    const submitSearchQuery = (e) => {
        e.preventDefault(); 
        setAppliedSearch(inputSearch.trim());
        setCurrentPage(1);
    };

    return (
        <>
            <button onClick={openCreateProductModal} className='createProduct-btn'>
                <span className="icon">+</span> Створити товар
            </button>

            {/* Модалка редагування */}
            <dialog id='editProducts-modal' ref={modalChangeRef} style={{ maxHeight: '90vh', overflowY: 'auto'}}>
                <div className='modal-header'>
                    <h3>Редагування товару</h3>
                    <button type="button" className='close-btn' onClick={closeEditProductModal}>&times;</button>
                </div>
                <form onSubmit={saveProductChanges} className="modal-form">
                    <div className="form-group">
                        <label>Назва:</label>
                        <input name='title' value={editFormData.title} onChange={handleEditFormInput} type="text" pattern="^[a-zA-Zа-яА-ЯіІїЇєЄґҐ\s]+$" title="Назва має містити лише літери та пробіли" required />
                    </div>
                    
                    <div className="form-group">
                        <label>Ціна (грн):</label>
                        <input name='price' value={editFormData.price} onChange={handleEditFormInput} type="number" min="1" onKeyDown={preventInvalidNumberInput} required />
                    </div>

                    <div className="form-group" style={{ background: '#f9f9f9', padding: '10px', borderRadius: '5px' }}>
                        <label>Розміри та кількість:</label>
                        {editFormData.sizes.map((s, idx) => (
                            <div key={idx} style={{ display: 'flex', gap: '10px', marginBottom: '10px', alignItems: 'center' }}>
                                <input type="text" placeholder="Розмір (напр. M)" value={s.size} onChange={(e) => handleEditSizeChange(idx, 'size', e.target.value)} required style={{ flex: 1 }} />
                                <input type="number" placeholder="К-ть" value={s.count} onChange={(e) => handleEditSizeChange(idx, 'count', Number(e.target.value))} required min="0" onKeyDown={preventInvalidNumberInput} style={{ flex: 1 }} />
                                <button type="button" onClick={() => handleRemoveEditSize(idx)} style={{ background: 'red', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer' }}>✕</button>
                            </div>
                        ))}
                        <button type="button" onClick={handleAddEditSize} style={{ background: '#007bff', color: 'white', padding: '8px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>+ Додати розмір</button>
                    </div>

                    <div className="form-group">
                        <label>Опис:</label>
                        <textarea name="description" value={editFormData.description} onChange={handleEditFormInput} required></textarea>
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Тип:</label>
                            <select name="category" value={editFormData.category} onChange={handleEditFormInput}>
                                <option value="forMan">Чоловічий одяг</option>
                                <option value="forWoman">Жіночий одяг</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Категорія:</label>
                            <select name="type" value={editFormData.type} onChange={handleEditFormInput} required>
                                {dynamicTypes
                                    .filter(t => t.category === 'unisex' || t.category === editFormData.category)
                                    .map(t => (
                                        <option key={t._id} value={t.value}>{t.value}</option>
                                    ))
                                }
                            </select>
                        </div>
                    </div>
                    <div className='image-upload-section'>
                        <label className="file-input-label">
                            <span>Змінити фото</span>
                            <input type="file" onChange={handleEditImageUpload} accept="image/*" style={{display: 'none'}} />
                        </label>
                        {editPreview && (
                            <div className='preview-container'>
                                <img src={editPreview} alt="Preview" />
                            </div>
                        )}
                    </div>
                    <button type="submit" className='submit-product-btn'>Зберегти зміни</button>
                </form>
            </dialog>

            {/* Модалка створення */}
            <dialog id='createProducts-modal' ref={modalRef} style={{ maxHeight: '90vh', overflowY: 'auto'}}>
                <div className='modal-header'>
                    <h3>Новий товар</h3>
                    <button type="button" className='close-btn' onClick={closeCreateProductModal}>&times;</button>
                </div>
                <form onSubmit={submitNewProduct} className="modal-form">
                    <div className="form-group">
                        <label>Назва:</label>
                        <input name='title' value={formData.title} onChange={handleCreateFormInput} type="text" pattern="^[a-zA-Zа-яА-ЯіІїЇєЄґҐ\s]+$" title="Назва має містити лише літери та пробіли" required />
                    </div>
                    
                    <div className="form-group">
                        <label>Ціна (грн):</label>
                        <input name='price' value={formData.price} onChange={handleCreateFormInput} type="number" min="1" onKeyDown={preventInvalidNumberInput} required />
                    </div>

                    <div className="form-group" style={{ background: '#f9f9f9', padding: '10px', borderRadius: '5px' }}>
                        <label>Розміри та кількість:</label>
                        {formData.sizes.map((s, idx) => (
                            <div key={idx} style={{ display: 'flex', gap: '10px', marginBottom: '10px', alignItems: 'center' }}>
                                <input type="text" placeholder="Розмір (напр. 42)" value={s.size} onChange={(e) => handleSizeChange(idx, 'size', e.target.value)} required style={{ flex: 1 }} />
                                <input type="number" placeholder="К-ть" value={s.count} onChange={(e) => handleSizeChange(idx, 'count', Number(e.target.value))} required min="0" onKeyDown={preventInvalidNumberInput} style={{ flex: 1 }} />
                                <button type="button" onClick={() => handleRemoveSize(idx)} style={{ background: 'red', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer' }}>✕</button>
                            </div>
                        ))}
                        <button type="button" onClick={handleAddSize} style={{ background: '#007bff', color: 'white', padding: '8px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>+ Додати розмір</button>
                    </div>

                    <div className="form-group">
                        <label>Опис:</label>
                        <textarea name="description" value={formData.description} onChange={handleCreateFormInput} required></textarea>
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Тип:</label>
                            <select name="category" value={formData.category} onChange={handleCreateFormInput}>
                                <option value="forMan">Чоловічий одяг</option>
                                <option value="forWoman">Жіночий одяг</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Категорія:</label>
                            <select name="type" value={formData.type} onChange={handleCreateFormInput} required>
                                {dynamicTypes
                                    .filter(t => t.category === 'unisex' || t.category === formData.category)
                                    .map(t => (
                                        <option key={t._id} value={t.value}>{t.value}</option>
                                    ))
                                }
                            </select>
                        </div>
                    </div>
                    <div className='image-upload-section'>
                        <label className="file-input-label">
                            <span>{file ? "Змінити фото" : "Додати фото"}</span>
                            <input type="file" onChange={handleCreateImageUpload} accept="image/*" style={{display: 'none'}} />
                        </label>
                        {preview && (
                            <div className='preview-container'>
                                <img src={preview} alt="Preview" />
                            </div>
                        )}
                    </div>
                    <button type="submit" className='submit-product-btn' disabled={!file} style={{ opacity: !file ? 0.5 : 1, cursor: !file ? 'not-allowed' : 'pointer' }}>
                        Додати товар
                    </button>
                </form>
            </dialog>

            <div className='filterProducts'>
                <form onSubmit={submitSearchQuery}>
                    <div className='forInput'>
                        <input value={inputSearch} onChange={(e) => {
                            let value = e.target.value;
                            if(value === '') { setAppliedSearch(''); setInputSearch(''); setCurrentPage(1); } 
                            else { setInputSearch(value); }
                        }} type="text" placeholder='Пошук...'/>
                        <button type="submit" className='search'>&#128269;</button>
                    </div>
                    <div className='forSelects'>
                        <select value={inputCategory} onChange={applyCategoryFilter} name="categoriesFilter" id="categories">
                            <option value="allCategories"> Всі типи</option>
                            <option value="forMan">Чоловічий одяг</option>
                            <option value="forWoman">Жіночий одяг</option>
                        </select>
                        <select value={inputType} onChange={applyTypeFilter} name="typeFilter" id="type">
                            <option value="allTypes">Всі категорії</option>
                            {dynamicTypes
                                .filter(t => inputCategory === 'allCategories' || t.category === 'unisex' || t.category === inputCategory)
                                .map(t => (
                                    <option key={t._id} value={t.value}>{t.value}</option>
                                ))
                            }
                        </select>
                    </div>
                </form>
            </div>

            <div className='placeholder-content'>
                <table className='tapleProducts'>
                    <thead>
                        <tr>
                            <th>Фото</th>
                            <th>Назва</th>
                            <th>Ціна грн</th>
                            <th>Всього на складі</th>
                            <th>Тип</th>
                            <th>Категорія</th>
                            <th></th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(product => {
                            const totalCount = product.sizes?.reduce((sum, s) => sum + s.count, 0) || 0;
                            return (
                                <tr key={product._id}>
                                    <td><img src={product.imageUrl} alt="photo" /></td>
                                    <td>{product.title}</td>
                                    <td>{product.price}</td>
                                    <td>{totalCount} шт.</td>
                                    <td>{product.category === 'forMan' ? 'Чоловічий одяг' : 'Жіночий одяг'}</td>
                                    <td>{product.type}</td>
                                    <td><button onClick={() => openEditProductModal(product)}>Редагувати</button></td>
                                    <td><button onClick={() => deleteProduct(product._id)}>Видалити</button></td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
                {totalPages > 1 && (
                    <div className="pagination-controls" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '15px', marginTop: '20px' }}>
                        <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1}>Попередня</button>
                        <span>Сторінка <strong>{currentPage}</strong> з <strong>{totalPages}</strong></span>
                        <button onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages}>Наступна</button>
                    </div>
                )}
            </div>
        </>
    )
}

export default ControlProduct;