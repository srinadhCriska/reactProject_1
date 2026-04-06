import { useState } from "react";



const AddStudents=({studentsData})=>{
   let sampleData={
     id:"",
     name:"",
     marks:[],
     isActive:""
  }

    let [sampData,setVal]=useState(sampleData);
    let [filteredData,filterDataFunc]=useState(studentsData);

    const changeIdFunc=(event)=>{
        let userInput=event.target.value;
        sampleData.id=parseInt(userInput);
    }
       const changeNameFunc=(event)=>{
        let userInput=event.target.value;
        sampleData.name=userInput;
    }
       const changeMarksFunc=(event)=>{
        let userInput=event.target.value;
        let marksList=userInput.split(",");
         sampleData.marks=marksList;
    }
       const changeActiveStatFunc=(event)=>{
        let userInput=event.target.value;
        sampleData.isActive=userInput;
    }
    
    const onSubmitFunc=(event)=>{
        event.preventDefault()
        setVal(sampleData)
        const newData=[...filteredData,sampleData];
       filterDataFunc(newData)

    }   
    console.log(sampData)
    return(
        <div className="main-container">
          <h1>Task-7</h1>
          <h3>Add Student</h3>
          <form className="form-styles" onSubmit={onSubmitFunc}>
            <input id="studentID" type="search" placeholder="Enter Student Id"  onChange={changeIdFunc}/>
            <input id="studentName" type="search" placeholder="Enter Student Name"  onChange={changeNameFunc}/>
            <input id="studentMarks" type="search" placeholder="Enter Student Marks"  onChange={changeMarksFunc}/>
            <input id="studentActive" type="search" placeholder="Is Student Active?"  onChange={changeActiveStatFunc}/>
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

export default AddStudents;