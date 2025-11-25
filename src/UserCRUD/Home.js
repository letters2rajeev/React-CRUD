import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';


const Home = () => {
  const [data, setData] = useState([{}]);
  const navigate = useNavigate();
  useEffect(()=>{
    fetch('http://localhost:3000/users/')
    .then(res => res.json())
    .then((rslt)=>{setData(rslt);console.log(rslt)});

  },[]);

  const handleDelete = (id) =>{
    let confirm = window.confirm('Are you sure?');
    if(confirm){
      const res = fetch(`http://localhost:3000/users/${id}`,{
        method: "DELETE",
      })
      .then(res => res.json());
      window.location.reload(false);
      
      
    }
  }
  
  return (
    <div className='d-flex  justify-content-center bg-light vh-100'>
      
      <div className='w-75 flex-column rounded bg-white border shadow'>
        <h1>List Users</h1> 
        <div className='d-flex justify-content-end'><Link to="/usersCRUD/add" className='btn btn-success'>Add User</Link>&nbsp;&nbsp;</div>
        <table className='table table-stripped'>
          <thead>
            <tr>
              <td>#</td>
              <td>First Name</td>
              <td>Last Name</td>
              <td>email</td>
              <td>Actions</td>
              </tr>
          </thead>
          <tbody>
            { 
              data.map((d,i)=>(
              <tr key={i}>
                <td>{++i}</td>
                <td>{d.firstName}</td>
                <td>{d.lastName}</td>
                <td>{d.email}</td>
                <td>
                  <Link to={`/usersCRUD/read/${d.id}`} className='btn btn-primary'>Read</Link>{" "}
                  <Link to={`/usersCRUD/edit/${d.id}`} className='btn btn-primary'>Edit</Link>{" "}
                  <button onClick={e=>handleDelete(d.id)} className='btn btn-danger'>Delete</button></td>
              </tr>
            
            )
            )
            
            }
            
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Home
