import { Route,Routes } from "react-router-dom";
import Home from "../Page/Home";
import About from "../Page/About";
import Contact from "../Page/Contact";
export default function AppRoute(){
    return(
        <Routes>
            <Route path='/' element={<Home/>} />
            <Route path='/About' element={<About/>} />
            <Route path='/Contact' element={<Contact/>} />
        </Routes>
    )
}