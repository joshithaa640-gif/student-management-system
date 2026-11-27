import React from 'react'
import {Button} from "@/components/ui/button"
import StudentCard from "../components/StudentCard"
import StudentDetails from "../components/StudentDetails"
import StudentForm from "../components/StudentForm"
import {useEffect,useState} from "react"

function DashBoard () {
  const[students,setStudents] = useState([])

  useEffect(()=>{
    document.title="Student count"+students.length
  },[students])
  const addStudent = (student) => {
    setStudents([...students,student])
  }
  return (
    // <div className = "flex-1 bg-gray-100 p-6">
    //     <h2 className="mb-5 text-2xl font-bold">Dashboard</h2>
    //     <div className="grid grid-cols-3 shadow">
    //     <StudentCard
    //     Name="Christina"
    //     RollNo="06"
    //     />
    //     <StudentCard
    //     Name="Yashaswini"
    //     RollNo="53"
    //     />
    //     <StudentCard
    //     Name="Rene Jaslyn"
    //     RollNo="22"
    //     />
    //     </div>
    //     <button className="m-4 rounded bg-blue-800 p-4 text-white">
    //       Add Student
    //     </button>
    // </div>
    <>
    <h1>Dashboard</h1>
    <p>Students count:{students.length}</p>
    <StudentForm addOn={addStudent}/>
    <>
    {students.map((s,index)=>(
    <StudentDetails key={index} {...s}/>
    )
  
  )}
    </>
    </>
  )
}

export default DashBoard