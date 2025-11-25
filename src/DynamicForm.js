import React, { useState } from "react";
const DynamicForm = () => {
    const [fields, setFields] = useState([{fvalue: ''}]);

    const handleAddField = ()=>{
        setFields([...fields, {fvalue:''}]);
    }
    const handleChange = (index, event) => {
        const newFields = [...fields];
        newFields[index].fvalue = event.target.value;
    }
    const handleRemoveField = (index)=>{
        const newFields = [...fields];
        newFields.splice(index, 1);
        setFields(newFields);
    }
    const handleSubmit = ()=>{
        console.log('form value', fields);
    }
    return(
        <div>
            <h2>Dynamic Form</h2>
            <form>
                {fields.map((field, index)=>(
                    <div className="inputField" key={index}>
                    <input type="text"   
                    onChange={(e)=>handleChange(index, e)}
                    placeholder="enter value" />
                    <button onClick={()=>handleRemoveField(index)}>Remove</button>
                    </div>
                ))}
               
            </form>
            <button onClick={handleAddField}>Add Field</button>
            <button onClick={handleSubmit}>Submit</button>
        </div>
    )
}

export default DynamicForm;