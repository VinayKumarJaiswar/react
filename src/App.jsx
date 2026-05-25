
import './App.css'
import './login.module.css'
import styles from './login.module.css'
import Login from './Login'
import About from './About'
import Content from './Content'
import Menu from './Menu'

import Menu from './Menu'
import Comment from './Comment'
import God from './God'
import { MemoryRouter,HashRouter ,Route,Routes,Link } from 'react-router-dom'

import { useState } from 'react'



function App() {

  const [ count , setCount]=useState(0);

 
  const btn ={
    color:"green",
    backgroundColor:"red",
    padding:"22px",
    fontSize:"1.2rem"
    }

  return (
    <>

    <h1 className='text-center bg-black p-8 mt-5 mx-5 '>goood </h1>







      {/* <h3>jjjdjjd</h3>
      <h1 style={{
        backgroundColor:'green',
        padding:"20px"
      }}>this is the end !</h1> 
      <h2>getting it started </h2>

      <h2 className={styles.demo}>hello demo </h2>
      <button style={btn}>it is a paragrefeghd</button>

      <Login/>
      <Login/> */}
     <h1>this is a home page </h1>
     {/* <BrowserRouter>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/Menu">Menu</Link></li>
          <li><Link to="/Content">Content</Link></li>
          <li><Link to="/About">About</Link></li>
        </ul>

        <Routes>
        <Route path="/" element={<App/>}/> 
        <Route path='/Menu' element={<Menu/>}/>
        <Route path="/Content" element={<Content/>}/>
        <Route path="/About" element={<About/>}/>

        




        
        </Routes>
        
        
       
        
     
     </BrowserRouter> */}
    <MemoryRouter>
    <ul>
      <li bg-black><Link to="/Menu"> Menu </Link></li>
      <li><Link to="/God"> God </Link></li>
      <li><Link to="/Comment">Comment</Link></li>
    </ul>

      <Routes>
        <Route path="/Menu" element={<Menu/>}/>
        <Route path="/God" element={<God/>}/>
        <Route path="/Comment" element={<Comment/>}/>
      </Routes>
    
     
    </MemoryRouter>

       <h2>{count}</h2>
      <button onClick={() => setCount(count + 1)}>hello</button>

      <h1> Fetch api andd Axios</h1>





     
    </>
  )
}

export default App