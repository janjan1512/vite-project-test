
import './Login.css'

import Input from './components/Input'
import Button from './components/Button'

import { useState, useRef } from 'react'
import{Link, useNavigate } from 'react-router-dom';
import Home from './Home.jsx';


const userr = {
  "email": "janicevivienlau1512@gmail.com",
  "password": "12345"
};

function Login() {

  const [user, setUser] = useState({
    "email": "",
    "password": ""
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
    console.log(user);
  }

  const formRef = useRef(null);

  const [displayed, setDisplayed] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
      try{
        const url = "http://api.haritanpacerita.fun/signin/"

        const res = await fetch(url,{
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(user)
        });
        
        if(!res.ok){
          throw new Error("Something went wrong");

        }

        const x = await res.json();

        localStorage.setItem("token", x.token.token);

        navigate('/home');
      }catch(err){
        navigate('/login');
      }
      setUser({
        "email": "",
        "password": ""
      });
      formRef.current.reset();

  }




  return (
    <>
      <form className='__form' onChange = {handleChange} onSubmit={handleSubmit} ref={formRef}>
        <Link to='/home'>Go to Home</Link>
        <Input type="email" name="email" placeholder="Enter your email" htmlFor="email" label="Email "  />
        <Input type="password" name="password" placeholder="Enter your password" htmlFor="password" label="Password "  />
        <Button type="submit" label="Login" />
      </form>
    </>
  )
}

export default Login
