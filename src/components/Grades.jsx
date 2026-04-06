import "./myStyles.css"
const Grades = ({ studentsData }) => {
  const gradeCal = (marksList) => {
    let totalTests = marksList.length;
    let avgMarks = Math.ceil(
      marksList.reduce((acc, val) => acc + val) / totalTests,
    );
    return avgMarks;
  };

  return (
    <div className="main-container">
      <h1>Task-3</h1>
      <h3>Students Grades</h3>
      <div className="students-container">


      {studentsData.map((eachStuInfo) => {
        return (
          <div className="description">
            <p>Student Name: {eachStuInfo.name}</p>
            <p>
              Grade: 
              {gradeCal(eachStuInfo.marks) > 75
                ? "Topper"
                : "Needs Improvement"}
            </p>
          </div>
        );
      })}
      </div>
    </div>
  );
};

export default Grades;
