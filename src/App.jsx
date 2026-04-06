import StudentDetails from "./components/DisplayStudents";
import AverageMarks from "./components/AverageMarks";
import Grades from "./components/Grades";
import ActiveStudents from "./components/ActiveStudents";
import SortStudents from "./components/SortStudents";
import SearchStudents from "./components/SearchStudents";
import AddStudents from "./components/AddStudent";
import SegregateStudents from "./components/SegregateStudents";
// import './App.css'


function App() {
  const students = [
  {
    id: 1,
    name: "Adnan",
    marks: [80, 90, 70],
    isActive: true,
  },
  {
    id: 2,
    name: "Rahul",
    marks: [60, 50, 40],
    isActive: false,
  },
  {
    id: 3,
    name: "Sara",
    marks: [95, 92, 88],
    isActive: true,
  }
];
 return (
    <>
      <StudentDetails studentsData={students}/>
      <AverageMarks studentsData={students}/>
      <Grades studentsData={students}/>
      <ActiveStudents studentsData={students}/>
      <SortStudents studentsData={students}/>
      <SearchStudents studentsData={students}/>
      <AddStudents studentsData={students}/>
      <SegregateStudents studentsData={students}/>
    </>
  );

}

export default App
