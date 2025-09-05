import { createRoot } from 'react-dom/client'
import App from './App.jsx'

//  function MyApp(){
//   return(
//     <>
//     <h1>custom apps!</h1>
//     </>
//   )
//  }

//  const ReactElement = {
//     type:'a',
//     props:{
//         href:'https://google.com',
//         target:'_blank'
//     },
//     Children:"Click me to vist google"
// }

const anotherElement = (
  <a href="https://google.com" target='_blank'>
  Visit google</a>
)

const anotherUser =  'an chai or react'

// createElement takes obj and predefined things  work bts
// const reactElement = React.createElement(
//   'a',
//   {href: 'https://google.com', target: '_blank'},
//   'click me to visit'
// )
createRoot(document.getElementById('root')).
render(
  
    <App />

    // MyApp() this works too
    // anotherElement
    // reactElement
  
)
// every react use bundler  babel vite even vite himslef use bunler bts magic 
// bundler works bts rectify the syntax upgarde the syntax mistakes
// react does not understood html thats why its jsx to so react understand it  

// (this myApp synytax parsed convert in  { i.e below this code)
// function MyApp(){
//   return(
//     <>
//     <h1>custom apps!</h1>
//     </>
//   )
//  }


// const reactElement = {
//     type:'a',
//     props:{
//         href:'https://google.com',
//         target:'_blank'
//     },
//     Children:"Click me to vist google"
// }


// React bts ReactCreate.Element 

// React.createElement  used babel woks bts transpiler    