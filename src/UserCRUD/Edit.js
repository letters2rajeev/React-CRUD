import React, { useEffect, useState } from 'react'
import {Link, useParams, useNavigate} from 'react-router-dom'

const Edit = () => {
  let {id} = useParams();
 const navigate = useNavigate();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  useEffect(()=>{
    const fetchUser = async ()=>{
      try{
        const res = await fetch(`http://localhost:3000/users/${id}`);
        const data = await res.json();
       
        setFirstName(data.firstName);
        setLastName(data.lastName);
        setEmail(data.email);


      } catch(err){
        console.error('error!', err);
      }
    }
    fetchUser();
  },[id]);
const handleUpdate = async (e) =>{
  e.preventDefault();
  const updateUser = {
    firstName,
    lastName,
    email
  }
  
    const res = await fetch(`http://localhost:3000/users/${id}`,{
      method: "PUT",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(updateUser)
    });

    if(res.ok){
      //alert("Record Updated Successfully!");
      navigate("/usersCRUD/");
    }

}
  return (
    <div className='d-flex  justify-content-center bg-light vh-100'>
          
          <div className='w-75 flex-column rounded bg-white border shadow'>
            <h1>Edit User</h1> 
            
            <form className="form-horizontal" onSubmit={handleUpdate}>
              
              <div className='col-sm-6'>
                <label htmlFor='name' className='col-sm-6'>First Name:</label>
                <input type='text' 
                 name="firstName" 
                 className='form-control' 
                 onChange={e=>setFirstName(e.target.value)} 
                 value={firstName}
                 placeholder='First Name'/>
              </div>
              <div className='col-sm-6'>
                <label htmlFor='name' className='col-sm-6'>Last Name:</label>
                <input 
                type='text' 
                onChange={e=>setLastName(e.target.value)} 
                value={lastName}
                name="lastName" 
                className='form-control' 
                placeholder='Last Name'/>
              </div>
               <div className='col-sm-6'>
                <label htmlFor='name' className='col-sm-6'>Email:</label>
                <input 
                type='text' 
                onChange={e=>setEmail(e.target.value)} 
                value={email}
                name="email" 
                className='form-control' 
                placeholder='Email'/>
              </div>
              <div className='col-sm-6'>
                <Link className='btn btn-primary' to="/usersCRUD/">Back</Link>{" "}
                <button className='btn btn-primary'>Update</button>
              </div>
            </form>
          </div>
        </div>
  )
}

export default Edit
