import React from 'react'
import { createContext,useState } from 'react' 

// Create a context for Todo
export const TodoContexts = createContext();

const Todocontext = (props) => {

    const [user, setUser] =  useState([]);
    const [todo,settodo] = useState([]);


    const signupp = async(name,email,password)=>{
        const response = await fetch("http://localhost:5000/api/auth/SignUp", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email, password })
        });
        const json = await response.json();
        localStorage.setItem('token', json.authtokan);

    }

    const login = async(email, password)=>{
        const response = await fetch("http://localhost:5000/api/auth/login", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });
        const json = await response.json();
        localStorage.setItem('token', json.authtokan);
    }

    const userdetails = async()=>{
        const response = await fetch("http://localhost:5000/api/auth/featchuser", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'auth-tokan': localStorage.getItem('token')
            }
        });
        const json = await response.json();
        setUser(json);
    }


    const addtodo = async(title, description, priority, dueDate)=>{
        const response = await fetch("http://localhost:5000/api/liststore/addlist", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'auth-tokan': localStorage.getItem('token')
            },
            body: JSON.stringify({ title, description, priority, dueDate })
        });
        const json = await response.json();
        settodo(json);
    }


    const featchlists = async()=>{
        const response = await fetch("http://localhost:5000/api/liststore/featchlists", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'auth-tokan': localStorage.getItem('token')
            }
        });
        const json = await response.json();
        settodo(json);
    }

    const featchbypriority = async(priority)=>{
        const response = await fetch("http://localhost:5000/api/liststore/featchlistsbypriority", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'auth-tokan': localStorage.getItem('token')
            },
            body: JSON.stringify({ priority })
        });
        const json = await response.json();
        settodo(json);
    }

    const deletetodo = async(id)=>{
        const response = await fetch(`http://localhost:5000/api/liststore/delete/${id}`, {
            method: 'DELETE',   
            headers: {
                'Content-Type': 'application/json',
                'auth-tokan': localStorage.getItem('token')
            }
        });
        const json = await response.json(); 
        
        
        
    }


    const updatetodo = async(id, title, description, priority, dueDate)=>{
        const response = await fetch(`http://localhost:5000/api/liststore/edit/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'auth-tokan': localStorage.getItem('token')
            },
            body: JSON.stringify({ title, description, priority, dueDate })
        });
        const json = await response.json();
        

        
    }



    return (
        <TodoContexts.Provider value={{signupp,login,userdetails,addtodo,featchlists,featchbypriority,deletetodo,updatetodo,user,todo}}>
            {props.children}
        </TodoContexts.Provider>
    )
}

export default Todocontext