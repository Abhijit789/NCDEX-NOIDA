// import ClassBased from "./ClassBased";

import AboutPage from "./compoenent based architechture/AboutPage.jsx"
import ContactPage from "./compoenent based architechture/ContactPage"
import HomePage from "./compoenent based architechture/HomePage"
import Navbar from "./compoenent based architechture/Navbar.jsx"
import JsxRules from "./jsx/JsxRules"

function App(){
  return (
    <div>
    {/* <h1>Hello world!!!</h1> */}
    {/* <ClassBased/> */}
    {/* <JsxRules/> */}
    <Navbar/>
    <HomePage/>
    <ContactPage/>
    <AboutPage/>

     </div>
  )
}

export default App