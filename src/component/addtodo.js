import React,{useState,useContext,useEffect} from 'react'
import {TodoContexts} from '../context/todo/Todocontext'
import { useNavigate } from 'react-router-dom';
import './signup.css';

const addtodo = () => {
    const list_init={title:"kasim khan",description:"kasimkhaanngnasxdcefvrgbthngf",priority:"high",dueDate:"2004-02-26"};
    const [list_to_save, setlist_to_save] = useState({title:"" , description:"",priority:"",dueDate:""});
    const {addtodo , featchlists}=useContext(TodoContexts);
    const navigate=useNavigate();

    useEffect(()=>{
        featchlists();
    })

    const handlesubmit=(e)=>{
        addtodo(list_to_save.title,list_to_save.description,list_to_save.priority,list_to_save.dueDate);
        //navigate('/about');
        e.preventDefault();
    }

    const onchange=(e)=>{
        setlist_to_save({...list_to_save,[e.target.name]:e.target.value});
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
                            <label htmlFor="name" className="form-label">title</label>
                            <div className="input-wrapper">
                                <input type="name" name="title" placeholder="Enter title" value={list_to_save.title} className="form-control" id="exampleInputEmail0" aria-describedby="emailHelp" onChange={onchange}/>
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="exampleInputEmail1" className="form-label">description</label>
                            <div className="input-wrapper">
                                <input type="text" name='description' placeholder="Enter description" value={list_to_save.description} className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" onChange={onchange}/>   
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="exampleInputPassword1" className="form-label">priority</label>
                            <div className="input-wrapper">
                                <input type="name" name='priority' placeholder="Enter priority" value={list_to_save.priority} className="form-control" id="exampleInputPassword1" onChange={onchange}/>
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="exampleInputPassword2" className="form-label">dueDate</label>
                            <div className="input-wrapper">
                                <input type="date" name='dueDate' placeholder="Enter Date" value={list_to_save.dueDate} className="form-control" id="exampleInputPassword2" onChange={onchange}/>
                            </div>
                        </div>
                        
                        <button type="submit" onClick={handlesubmit} className="submit-btn">Add To-Do</button>

                    </form>
                </div>
            </div>  
        </div>
    )
}

export default addtodo
