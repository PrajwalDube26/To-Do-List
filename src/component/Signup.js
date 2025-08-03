import React,{useState,useContext} from 'react'
import {TodoContexts} from '../context/todo/Todocontext'
import { useNavigate } from 'react-router-dom';
import './signup.css';

const Signup = () => {
  const user_init={name:"kasim khan",email:"kasimkhaanngn26@gmail.com",password:"1234567"};
  const [user, setuser] = useState({name:"",email:"",password:""});
  const {signupp }=useContext(TodoContexts);
  const navigate=useNavigate();

  const handlesubmit=(e)=>{
    signupp(user.name,user.email,user.password);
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
          <h2 className="signup-title">Sign Up</h2>
          <p className="signup-subtitle">Create your account</p>

          <form className="signup-form">

            <div className="form-group">
                <label htmlFor="name" className="form-label">name</label>
                <div className="input-wrapper">
                  <input type="name" value={user.name} placeholder="Enter your name" className="form-control" name='name' id="exampleInputEmail0" aria-describedby="emailHelp" onChange={onchange}/>
                </div>
            </div>
            <div className="form-group">
                <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
                <div className="input-wrapper">
                  <input type="email" value={user.email} placeholder="Enter your Email" className="form-control" name='email' id="exampleInputEmail1" aria-describedby="emailHelp" onChange={onchange}/> 
                </div>
            </div>
            <div className="form-group">

                <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
                <div className="input-wrapper">
                  <input type="name" value={user.password} placeholder="Enter your password" className="form-control" name='password' id="exampleInputPassword1" onChange={onchange}/>
                </div>

            </div>
            
            <button type="submit" onClick={handlesubmit} className="submit-btn">Create Account</button>

          </form>
        </div>
      </div>
    </div>
    
  )
}

export default Signup;