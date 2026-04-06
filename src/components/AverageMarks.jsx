import "./myStyles.css"

const AverageMarks=({studentsData})=>{
    return (
        <div className="main-container">
          <h1>Task-2</h1>
          <h3>Student Average Marks</h3>
          <div className="students-container">


          {studentsData.map((eachStuInfo)=>{
              return(
                  <div className="description">
                    <p>Student Name: {eachStuInfo.name}</p>
                    <p>Average Marks: {Math.ceil(eachStuInfo.marks.reduce((acc,val)=>acc+val)/3)
                        
                        }</p>
                        
                  </div>
              )
          })

          }
          </div>
        </div>
    )
}
export default AverageMarks