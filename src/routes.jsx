import { BrowserRouter, Routes, Route } from "react-router";
import Calc from "./pages/calcular/calc";
import Sobre from "./pages/sobre/sobre";

export default function Navegaco() {
    return(
       <BrowserRouter>
       <Routes>
         <Route path="/" element={<Calc/>}/>
         <Route path="/sobre" element={<Sobre/>}/>

       </Routes>
       
       </BrowserRouter>
    )
}

    
