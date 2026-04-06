import "./myStyles.css";

const StudentDetails=({studentsData})=>{
      return (
          <div className="main-container">
          <h1>Task-1</h1>
          <h3>Students List</h3>
          <div className="students-container">

          {studentsData.map((eachItem) => {
              return (
                  <div className="description">
                  <p>Roll Num: {eachItem.id}</p>
                  <p>Student Name: {eachItem.name}</p>
                  <p>Marks: {eachItem.marks.join(",")}</p>
                  </div>
                );
            })}
          </div>
        </div>
      )
}
export default StudentDetails;