function customRender(reactElement, container){
    // const domElement = document.createElement
    // (reactElement.type)
    // domElement.innerHTML = reactElement.Children
    // domElement.setAttribute('href',reactElement.props.href)
    // domElement.setAttribute('target',reactElement.props.target)

    //  container.appendChild(domElement)

    const domElement = document.createElement(reactElement.type)
    domElement.innerHTML = reactElement.Children

    for (const prop in reactElement.props) {
     domElement.setAttribute(prop, reactElement.props[prop])

    }
    container.appendChild(domElement)

}

// const { Children } = require("react");

const reactElement = {
    type:'a',
    props:{
        href:'https://google.com',
        target:'_blank'
    },
    Children:"Click me to vist google"
}

// now add this element inside root

const mainContainer = document.querySelector('#root');

customRender(reactElement, mainContainer)

// render elem  a tag 
// bts a tag how works 
// how react see
// react views after compile a tags 
// type 'a' ,  props , 
// how react generalize 