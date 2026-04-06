import { useState } from "react";
import "./myStyles.css"
const SearchStudents=({studentsData})=>{
    let [val,setVal]=useState("");
    let [filteredData,filterDataFunc]=useState([]);

    const searchFunc=(event)=>{
        let userInput=event.target.value;
        setVal(userInput)
    }
    
    const onSubmitFunc=(event)=>{
        event.preventDefault()

      let data = val !=""?studentsData.filter((studentData)=>studentData.name.toLowerCase().includes(val.toLowerCase())):none;
        setVal("")
        filterDataFunc(data)
    }
    
    return(
        <div className="main-container">
          <h1>Task-6</h1>
          <h3>Search Students</h3>
          <form className="form-styles" onSubmit={onSubmitFunc}>
            <input type="search" value={val} placeholder="Enter Student Name" onChange={searchFunc}/>
            <button className="submit-btn" type="submit">Submit</button>
          </form>
          <div className="students-container">

          {filteredData.map((studentData)=>{
              return(<div className="description">
                <p>Roll Num: {studentData.id}</p>
                <p>Student Name: {studentData.name}</p>
                <p>Marks: {studentData.marks.join(",")}</p>
              </div>)
          })}

          </div>
        </div>
    )
}

export default SearchStudents;