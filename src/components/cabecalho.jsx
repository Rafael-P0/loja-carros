import logo from "../assets/logo.png"
import { Link } from "react-router"
import "./cabecalho.scss"

export default function Cabecalho() {
    return(
        <header>
                <div>
                    <img src={logo} alt="logo" />
                    <h2>Calculadora Auto</h2>
                </div>
               <nav>
                <Link to={"/"} className="a">calc</Link>
                <Link to={"/sobre"} className="a">sobre</Link>
               </nav>
            </header>
    )
}