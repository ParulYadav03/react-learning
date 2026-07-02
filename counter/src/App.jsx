import { useState } from 'react'


function App() {

  //let counter = 0;
  const [count , setcount] = useState(0);

  const addvalue = () => { 
    setcount(count + 1);
    console.log(count)
  }

  const removevalue = () =>{
    if(count > 0){
      setcount(count-1);
    console.log(count)
    }
    
  }

  return (
    <>
    <h1>counter app</h1>
    <h2>counter value : {count}</h2>
    <button onClick={addvalue}>Add value</button>
    <button onClick={removevalue}>remove value</button>
    </>
  )
}

export default App
