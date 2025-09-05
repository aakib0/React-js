import { useState } from 'react'
import Cards from './components/cards'

function App() {
  const [count, setCount] = useState(0)
let myobj = {
  username:"Aakib",
  age:22
}

let newarr = [1,2,4,5,6,]

  return (
    <>
    <h2 className='bg-red-950 text-amber- 50'>tailwind test</h2>
<Cards  username="chai" someobj={newarr}/>
<Cards username='aakib'/>
    </>
  )
}

export default App
