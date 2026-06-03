import { useState, useEffect } from 'react';
import api from './adminApi.js';

function ControlUsers({ adminEmail, setAuthorized}) {
    const [users, setUsers] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    
    const [inputSearch, setInputSearch] = useState('');
    const [appliedSearch, setAppliedSearch] = useState('');
    const [inputRole, setInputRole] = useState('allRoles');
    const [inputSearchType, setInputSearchType] = useState('email');
    
    const [currentPage, setCurrentPage] = useState(1);
    const limit = 10;

    async function fetchUsers() {
        try 
        {
            let requestData = {
                page: currentPage,
                limit: limit,
                search: appliedSearch,
                searchType: inputSearchType,
                role: inputRole
            };

            const response = await api('getUsers', 'POST', requestData);
            
            if (response && response.data) 
            {
                setUsers(response.data);
                setTotalPages(response.totalPages);
            }
        } 
        catch (error) 
        {
            console.error("Помилка завантаження користувачів", error);
        }
    }

    useEffect(() => {
        fetchUsers();
    }, [currentPage, appliedSearch, inputSearchType, inputRole, adminEmail]);

    const handleRoleChange = (e) => { setInputRole(e.target.value); setCurrentPage(1); };
    const handleSearchTypeChange = (e) => { setInputSearchType(e.target.value); setCurrentPage(1); };

    const handleSearch = (e) => {
        e.preventDefault();
        setAppliedSearch(inputSearch.trim());
        setCurrentPage(1); 
    };

   
    async function handleUpdateRole(newRole, user, event) {
        event.preventDefault();
        event.stopPropagation();

        const updateData = { userId: user._id, role: newRole };

        try {
            let result = await api('updateRole', 'PUT', updateData);
            if (result) {
                console.log('Роль успішно оновлено!');
                fetchUsers();
            } else {
                await api('logoutAdmin', 'POST'); 
                setAuthorized(false);
            }
        } catch (error) {
            console.error('Помилка при оновленні ролі:', error);
            await api('logoutAdmin', 'POST');
            setAuthorized(false);
        }
    }

    return (
        <>
            <div className='filterProducts'>
                <form onSubmit={handleSearch}>
                    <div className='forInput'>
                        <input value={inputSearch} onChange={(e) => {
                            let value = e.target.value;
                            if(value === '') {
                                setInputSearch(''); setAppliedSearch(''); setCurrentPage(1); 
                            } else {
                                setInputSearch(e.target.value);
                            } 
                        }} type="text" placeholder='Пошук...'/>
                        <button type="submit" className='search'>&#128269;</button>
                    </div>
                    <div className='forSelects'>
                        <select value={inputRole} onChange={handleRoleChange} name="roleFilter" id="roles">
                            <option value="allRoles">Всі ролі</option>
                            <option value="admin">Admin</option>
                            <option value="user">User</option>
                        </select>
                        <select value={inputSearchType} onChange={handleSearchTypeChange} name="searchTypeFilter" id="searchTypes">
                            <option value="email">Пошук за email</option>
                            <option value="number">Пошук по номеру телефону</option>
                            <option value="address">Пошук по адресі</option>
                        </select>
                    </div>
                </form>
            </div>

            <div className='placeholder-content'>
                <table className='tapleProducts'>
                    <thead>
                        <tr>
                            <th>Email</th><th>Роль</th><th>Номер телефону</th><th>Адреса</th><th>Дії</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user._id}>
                                <td>{user.email}</td><td>{user.role}</td><td>{user.number}</td><td>{user.address}</td>
                                <td>
                                    {user.role === 'admin' && <button onClick={(e) => handleUpdateRole('user', user, e)}>Змінити роль на user</button>}
                                    {user.role === 'user' && <button onClick={(e) => handleUpdateRole('admin', user, e)}>Змінити роль на admin</button>}
                                </td>
                            </tr>
                        ))}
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
    );
}

export default ControlUsers;