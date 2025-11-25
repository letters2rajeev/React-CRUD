import React, { useRef, useState } from "react";
import './CRUD.css'; 

const CRUD = ()=>{
    const [empRecord, setEmpRecord] = useState([]);
    const empNameRef = useRef();
    const empJobRef = useRef();
    const empAgeRef = useRef();
    const addNewRecord = ()=>{
        const empName = empNameRef.current.value;
        const empJob = empJobRef.current.value;
        const empAge = empAgeRef.current.value;
        const tmpRecord = {empName:empName, empJob:empJob, empAge:empAge}
        //(empRecord.length)
        if(empRecord.length == 0 ){
            setEmpRecord([tmpRecord]);
        }else{
            setEmpRecord([...empRecord, tmpRecord]);
        }
        console.log(empRecord);
    }
    const handleDelete = (id) =>{
        let arrObj = empRecord.filter((emp, index)=>id != index)
       setEmpRecord(arrObj);
    }
    const handleEdit = (id) =>{
        let tmpObj = empRecord[id];
        
        //console.log(tmpObj)
    }
    return(
        <>
        <table>
            <tr>
                <td>Name:<input ref={empNameRef} type="text" name="txtName" /></td>
                <td>Job:<input ref={empJobRef} type="text" name="txtJob" /></td>
                <td>Age:<input ref={empAgeRef} type="number" name="txtAge" /></td>
                <td><button onClick={addNewRecord}>Add Record</button></td>
            </tr>
        </table>
        <p>Employees</p>
        <table className="mytable">
            <tr><td>#</td><td>Name</td><td>Job</td><td>Age</td><td>Actions</td></tr>
          {empRecord.map((emp,index)=>(
            <tr>
            <td>{index+1}</td>
            <td>{emp.empName}</td>
            <td>{emp.empJob}</td>
            <td>{emp.empAge}</td>
            <td><button onClick={()=>handleDelete(index)}>Delete</button>
            <button onClick={()=>handleEdit(index)}>Edit</button></td>
            </tr>
        ))
          }  
        </table>
        </>
        
    )
}

export default CRUD;