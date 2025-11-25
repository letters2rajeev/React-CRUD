import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

const Read = () => {
    const [user, setUser] = useState([]);
    const {id} = useParams();
    useEffect(()=>
    {   let apiStr = `http://localhost:3000/users/${id}`;
        console.log(apiStr);
        fetch(apiStr)
        .then(res => res.json())
        .then(rslt => setUser(rslt))

    },[]);
    
  return (
   <div className='d-flex  justify-content-center bg-light vh-100'>
          
          <div className='w-75 flex-column rounded bg-white border shadow'>
            <h1>User Details</h1> 
            <div className='flex rounded bg-white border shadow'>
              <div className='col-sm-6'>
                <label htmlFor='name' className='col-sm-6'>First Name:{user.firstName}</label>
                
              </div>
              <div className='col-sm-6'>
                <label htmlFor='name' className='col-sm-6'>Last Name:{user.lastName}</label>
                
              </div>
               <div className='col-sm-6'>
                <label htmlFor='name' className='col-sm-6'>Email:{user.email}</label>
                
              </div>
              <div className='col-sm-6'>
              <Link className='btn btn-primary' to="/usersCRUD/">Back</Link>
              </div>
            </div>
          </div>
        </div>
  )
}

export default Read
