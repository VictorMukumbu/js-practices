const students = [
  {
    name: "Kevin",
    age: 21,
    course: "Computer Science",
    isGraduated: false
  },
  {
    name: "Aisha",
    age: 22,
    course: "Information Technology",
    isGraduated: true
  },
  {
    name: "Brian",
    age: 20,
    course: "Software Engineering",
    isGraduated: false
  },
  {
    name: "Linda",
    age: 23,
    course: "Data Science",
    isGraduated: true
  }
];
const studentsJSON = JSON.stringify(students)
const studentsObject =JSON.parse(studentsJSON)
for(student of students){
    console.log(`${student.name} - ${student.course}`) 
}
 for(student of students) {
    if(student.isGraduated===true){
        console.log(student.name)
    }    
}
// const graduatedStudents = students.filter(student=>student.isGraduated)
// console.log(graduatedStudents)