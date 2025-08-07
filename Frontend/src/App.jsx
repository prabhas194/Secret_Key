import React, {useState} from 'react'
import Home from './components/home';
import Navbar from './components/navbar';
import Projects from './components/projects';
import AddProjects from './components/addProjects';
import {Routes,Route} from 'react-router-dom';
import ErrorTable from './components/table';
import Contact from './components/contacts';
import Error from './components/errors';
import Login from './auth/login';


function App() {
  const [projectList,setProjectList]=useState([]);

  const handleAdd=(newProjects)=>{
    setProjectList((prev)=> [...prev,newProjects]);
  }
  
  return (
    <>
    <Navbar/>
    <Routes>
      <Route path='/login' element={<Login/>}/>
      
      <Route path='/' element={<Home/>}/>
      <Route path='/projects' element={<Projects projectList={projectList}/>}/>
      <Route path='/addprojects' element={<AddProjects onAddProject={handleAdd}/>}/>
      <Route path='/errors' element={<ErrorTable/>}/>
      <Route path='/contacts' element={<Contact/>}/>
      <Route path='/err' element={<Error/>}/>
    </Routes>
    
      
    </>
  )
}

export default App
