import './App.css'
import Car from './Car'
import Counter from './Counter'
import Demo from "./Demo"
import Employee from './Employee'
import style from "./style.module.css"
import Workers from './Workers'
import Users from './Users'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Contact from './pages/Contact'
import Refer from './Refer'


function App() {
const empName="suji"


  return (
    <>
    <h1 style={{color:"red",fontSize:"50px",fontFamily:"fantasy"}}>WELCOME TO REACT</h1>

<Routes>
  {/* Home,Contact is a Component */}

  <Route path='/' element={<Home/>} />
  <Route path='/contact' element={<Contact/>} />

</Routes>


    <Users/>
    <Workers></Workers>
    <Counter/>
    <Refer/>
    <Car/>
    <p style={{color:"black",padding:"20px",border:"2px solid green"}}>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quibusdam perspiciatis natus fugiat assumenda reiciendis sed praesentium, nemo accusamus fuga ea aut debitis, 
      doloremque commodi voluptates repudiandae, vero minus eaque illo.</p>
      <h2 className={style.demo2}>This is style from module.css file</h2>
    <Demo isDemo={true} />
    <Employee parentData={empName}/>
     
    </>
  )
}

export default App
