import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Add() {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  
  const handleSubmit = async (e) =>{
   
    e.preventDefault();
    const newUser = {
      firstName,
      lastName,
      email
    };
    const response = await fetch('http://localhost:3000/users/', {
      method: "POST",
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(newUser) 
    });

if(response.ok){
  navigate("/usersCRUD/");
}

 
  }
  return (
    <div className='d-flex  justify-content-center bg-light vh-100'>
      
      <div className='w-75 flex-column rounded bg-white border shadow'>
        <h1>Create User</h1> 
        <form className="form-horizontal" onSubmit={handleSubmit}>
          <div className="row">
          <div className='col-sm-6'>
            <label htmlFor='name' className='col-sm-6'>First Name:</label>
            <input type='text' name="firstName" id="firstName" 
            onChange={e=>setFirstName(e.target.value)}
             className='form-control' placeholder='First Name'/>
          </div>
          </div>
          <div className="row">
          <div className='col-sm-6'>
            <label htmlFor='name' className='col-sm-6'>Last Name:</label>
            <input type='text' name="lastName" id="lastName" 
            onChange={e=>setLastName(e.target.value)}
            className='form-control' placeholder='Last Name'/>
          </div>
          </div>
          <div className="row">
           <div className='col-sm-6'>
            <label htmlFor='name' className='col-sm-6'>Email:</label>
            <input type='text' name="email" id="email" 
            onChange={e=>setEmail(e.target.value)}
            className='form-control' placeholder='Email'/>
          </div>
          </div>
          <div className="row">
          <div className='col-sm-6'>
            <Link to="/usersCRUD/" className='btn btn-primary'>Cancel</Link>{" "}
            <button type='submit' className='btn btn-success'>Submit</button>
          </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Add
