import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AdminLoginPanel({setAuthorized, setAdmin}) {
  let [email,setEmail] = useState('');
  let [password,setPassword] = useState('');
  let [errorEmail,setErrorEmail] = useState('');
  let [errorPassword,setErrorPassword] = useState('');

  const navigate = useNavigate();

  function handleOnChangeEmail(e){
    const value = e.target.value;
    setEmail(value);

    const emailRegex = /^[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$/;
    const isValid = emailRegex.test(value);

    if (isValid) setErrorEmail('');
    else setErrorEmail('Невалідний формат пошти');
  }

  function handleOnChangePassword(e){
    const value = e.target.value;
    setPassword(value);

    if (value.length > 3) setErrorPassword('');
    else setErrorPassword('Пароль повинен містити мінімум 4 символи');
  }

  async function handleOnSubmit(e){
    e.preventDefault();
    e.stopPropagation();

    if((errorEmail !== '' || email === '') || (errorPassword !== '' || password === '')) {
      alert('Виправте всі помилки або заповніть усі поля!');
    } 
    else 
    {
      try 
      {

        const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';


        let result = await fetch(`${BASE_URL}/login`,{
            method:'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json'
            },
            body:JSON.stringify({
                'email': email,
                'password': password
            })
        });

        let data = await result.json();

        if(result.ok) {
            alert('Вхід успішний!');
            setAuthorized(true);
            setAdmin(data.user);
            setEmail('');
            setPassword('');
            navigate('/admin');
        } 
        else if(result.status === 403) 
        {
            console.log(data);
            alert('У вас немає прав доступу!');
        } 
        else 
        {
            console.log(data);
            alert('Невірний email або пароль!');
        }
      } 
      catch 
      {
        alert('Критична помилка сервера!');
      }
    }
  }

  return (
    <div className='AdminLoginPanel'>
        <img src='../public/logo.jpg' alt="" />
        <form className='AdminLoginPanelForm'>

            <label htmlFor="email">Email:</label>
            <input value={email} onChange={handleOnChangeEmail} id='email' name='email' type="text" required/>
            {errorEmail !== '' && <p>{errorEmail}</p>}

            <label htmlFor="password">Password:</label>
            <input value={password} onChange={handleOnChangePassword} id='password' name='password' type="password" required/>
            {errorPassword !== '' && <p>{errorPassword}</p>}

            <div>
              <button onClick={handleOnSubmit} className='btnSubmit' >Sign in</button>
            </div>
            
        </form>
    </div>
  )
}

export default AdminLoginPanel;
