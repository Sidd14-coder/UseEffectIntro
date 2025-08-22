import { useState } from 'react'
import './App.css'
import Counter from "./Counter.jsx"

function App() {
  const [exist,setExist]=useState(true);

  const handlerToggle = () =>{
    setExist(!exist)
  }

  return (
    <div>
      <button onClick={handlerToggle}>toggle</button>
      {
        exist ? (<Counter/>) : (<div>
            <h1>counter not found</h1>
          </div>)
      }
    </div>
  )
}

export default App;