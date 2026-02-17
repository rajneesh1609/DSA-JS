
import { useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  const[count, setCount] =useState(0);
  const [value, setValue] = useState(" ")

  const inputRef = useRef(null)
  
  useEffect(()=>{
    console.log("render");

    return  () =>{}
  },[count])

  return (
    <>
      <p >You clicked {count} times</p>
      <button onClick={() => setCount(count+1)}>Increment</button>
      <br/><br/>
      <input type="text" placeholder='Type something'
      value = {value}
      onChange = {(e) => setValue(e.target.value)}/>
      <p>You typed : {value} </p>

  
    </>
  )
}

export default App
