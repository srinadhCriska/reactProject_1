import "./myStyles.css"

const SortStudents=({studentsData})=>{
    const sortingStudents=()=>{
          let averageMarksList=studentsData.reduce((acc,item)=>{
            let avgMarks=Math.ceil(item.marks.reduce((acc,val)=>acc+val)/item.marks.length)
            acc.push({"id":item.id,"avgMarks":avgMarks,"name":item.name});
            return acc
          },[])
          averageMarksList.sort((a,b)=>b.avgMarks-a.avgMarks);
         
          return averageMarksList 
    }


    return (
          <div className="main-container">
            <h1>Task-5</h1>
            <h3>Sorted Students List</h3>
            <div className="students-container">

            {sortingStudents().map((eachStudent)=>{
                 return (
                    <div className="description">
                      <p>Student Name: {eachStudent.name}</p>
                      <p>Avg Marks: {eachStudent.avgMarks}</p>
                    </div>
                 )
            })
            }
            </div>
          </div>
    )
}

export default SortStudents