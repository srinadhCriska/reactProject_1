import "./myStyles.css";

const SegregateStudents=({studentsData})=>{
    const result=studentsData.reduce((acc,item)=>{
          let avgMarks=Math.ceil((item.marks.reduce((acc,val)=> acc+val))/item.marks.length);
          if(avgMarks>90){
           ( acc.topStudent=(acc.topStudent||[])).push(item.name)
          }
          else if (avgMarks>75){
          (acc.averageStudent=(acc.averageStudent||[])).push(item.name)
          }
          else{
           ( acc.weakStudent=(acc.weakStudent||[])).push(item.name)
    
          }
          return acc

        },{})
    
    console.log(result)
    return<div className="main-container">
       <h1>Task-8</h1>
       <h3>Segregate Students</h3>
       <p>Topper:Avg marks above 90 ----- Average:Avg marks above 75 ---- Weak:Avg marks below 75</p><br />
        <div className="students-container">
       {
        Object.entries(result).map((eachItem)=>{
            return (
                <div className="description">
                <p>{eachItem[0]} : {eachItem[1].join(",")}</p>
                <br /></div>
            )
        })
       }

        </div>
    </div>
}

export default SegregateStudents;