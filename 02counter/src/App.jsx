import { useState } from 'react'

function App() {

  let [increase, setIncrease] = useState(0);
  // let  [decrease, setDecrease] = useState();

  //  let counter = 15 ;

   const addValue = () => {
    // increase = increase + 1 ;
     setIncrease(increase + 1)
     setIncrease(increase + 1)
     setIncrease(increase + 1)
     setIncrease(increase + 1)
    console.log("clicked");
   }

   const decreaseValue = () => {
    increase = increase - 1;
    setIncrease(increase)
   }
   if(increase  < 0 ){
    increase = 0;
   } 
   else if(increase >= 20){
      increase = 20;
   }
  return (
    <>
     <h1>Chai or react</h1>
     <h2>Counter Value  :{increase}show the counter value</h2>

     <button
     onClick={addValue}>Add Value</button>
     <br />
     <button
     onClick={decreaseValue}>Decrease value</button>
    </>
  )
}

export default App
