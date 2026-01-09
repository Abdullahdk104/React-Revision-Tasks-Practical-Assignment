// import StudentCard from "./components/StudentCard.jsx";

// function App() {
//   const students = [
//     {
//       name: "Ali",
//       rollNumber: "101",
//       batch: "Web & Mobile",
//       favoriteLanguage: "JavaScript",
//     },
//     {
//       name: "Sara",
//       rollNumber: "102",
//       batch: "Web & Mobile",
//       favoriteLanguage: "Python",
//     },
//     {
//       name: "Ahmed",
//       rollNumber: "103",
//       batch: "Web & Mobile",
//       favoriteLanguage: "TypeScript",
//     },
  
//   ];

//   return (
//     <div> 
//       <h1>Student Cards</h1>

//       {students.map((student, index) => (
//         <StudentCard
//           key={index}
//           name={student.name}
//           rollNumber={student.rollNumber}
//           batch={student.batch}
//           favoriteLanguage={student.favoriteLanguage}
          
//         />
//       ))}
//     </div>
//   );
// }

// export default App;


import StudentCard from "./components/StudentCard.jsx";

function App() {
  const students = [
    { name: "Ali", rollNumber: "101", batch: "Web", favoriteLanguage: "JS" },
    { name: "Sara", rollNumber: "102", batch: "Web", favoriteLanguage: "Python" },
    { name: "Ahmed", rollNumber: "103", batch: "Web", favoriteLanguage: "c++"},
    { name: "ALina", rollNumber: "104", batch: "Mobile", favoriteLanguage: "typeScripte" },
    { name: "Omar", rollNumber: "105", batch: "Mobile", favoriteLanguage: "js" },
  ];

  return (
    <div className=" p-5   bg-gray-100">
      <h1 className="text-3xl font-bold mb-4 text-center ">Student Cards</h1>

      {students.map((student, index) => (
        <StudentCard 
          key={index}
          name={student.name}
          rollNumber={student.rollNumber}
          batch={student.batch}
          favoriteLanguage={student.favoriteLanguage}
        />
      ))}




      
    </div>
  );
}

export default App;
