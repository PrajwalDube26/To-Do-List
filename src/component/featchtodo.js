import React,{useState,useContext,useEffect} from 'react'
import {TodoContexts} from '../context/todo/Todocontext'
import { useNavigate } from 'react-router-dom';
import './featchtodo.css';

const featchtodo = () => {
    const {addtodo , featchlists ,todo}=useContext(TodoContexts);
    
    useEffect(()=>{
        featchlists();
    })

    const navigate=useNavigate();
    return (
        <div className="todo-container">
            <div className="todo-wrapper">
                <div className="todo-header">
                    <h2>To-do List</h2>
                </div>

                <div className="todo-table-container">
                    <table className="todo-table" border="1">
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Description</th>
                                <th>Priority</th>
                                <th>Due-Date</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {todo.map((list,index)=>(

                                <tr key={index}>
                                    <td className="todo-title">{list.title}</td>
                                    <td className="todo-description">{list.description}</td>

                                    <td>
                                        <span className={`priority-badge ${
                                        list.priority === 'High'
                                            ? 'priority-high'
                                            : list.priority === 'Medium'
                                            ? 'priority-medium'
                                            : 'priority-low'
                                        }`}>
                                        {list.priority}
                                        </span>
                                    </td>

                                    <td>
                                        <span className={`due-date ${
                                        list.dueDate < new Date().toISOString().split('T')[0]
                                            ? 'due-date-overdue'
                                            : list.dueDate === new Date().toISOString().split('T')[0]
                                            ? 'due-date-today'
                                            : ''
                                        }`}>
                                        {list.dueDate}
                                        </span>
                                    </td>

                                    <td>
                                        <span className={`status-badge ${
                                        list.status === 'Completed'
                                            ? 'status-completed'
                                            : list.status === 'In Progress'
                                            ? 'status-in-progress'
                                            : 'status-pending'
                                        }`}>
                                        {list.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                </div>

            </div>
        </div>
    )
}

export default featchtodo
