import "./myStyles.css"
const ActiveStudents=({studentsData})=>{
   const activeStudents=studentsData.filter((eachStudent)=>eachStudent.isActive );
   return (
    <div className="main-container">
       <h1>Task-4</h1>
       <h3>Active Students List</h3>
       <div className="students-container">

       {activeStudents.map((eachStudent)=>{
           return <div className="description"><p>Student Name: {eachStudent.name}</p>
                   <p>Is Active: True</p>
             </div>
       })}
       </div>
    </div>
   )

}
export default ActiveStudents