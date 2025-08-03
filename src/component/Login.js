import React,{useState,useContext} from 'react'
import {TodoContexts} from '../context/todo/Todocontext'
import { useNavigate } from 'react-router-dom';
import './signup.css';

const Login = () => {
  const user_init={name:"kasim khan",email:"kasimkhaanngn26@gmail.com",password:"1234567"};
  const [user, setuser] = useState({email:"",password:""});
  const {login }=useContext(TodoContexts);
  const navigate=useNavigate();

  const handlesubmit=(e)=>{
    login(user.email,user.password);
    const token = localStorage.getItem('token');
    console.log(token);
    //navigate('/about');
    e.preventDefault();
  }

  const onchange=(e)=>{
    setuser({...user,[e.target.name]:e.target.value});
  }

  return (
    <div className="signup-container">
      <div className="signup-wrapper">
        <div className="signup-card">
          
          <div className="signup-icon">📝</div>
          <h2 className="signup-title">Login</h2>
          <p className="signup-subtitle">Log in to your account</p>
          <form className="signup-form">

            <div className="form-group">
                <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
                <div className="input-wrapper">
                  <input type="email" name='email' value={user.email} placeholder="Enter your Email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" onChange={onchange}/>   
                </div>
            </div>

            <div className="form-group">
                <label htmlFor="exampleInputPassword1" className="form-label" >Password</label>
                <div className="input-wrapper">
                  <input type="password" name='password' value={user.password} placeholder="Enter your password" className="form-control" id="exampleInputPassword1" onChange={onchange}/>
                </div>
            </div>
            
            <button type="submit" onClick={handlesubmit} className="submit-btn">Login</button>

          </form>

        </div>
      </div>
    </div>

  )
}

export default Login