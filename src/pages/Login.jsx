import ButtonComp from "../components/Button.jsx"
import InputComp from "../components/Input.jsx"
import LoginImg from "../assets/LoginIcon.png"
import { useState } from "react"




export default function LoginPage(){
const [email,setEmail]=useState("")
const [senha,setSenha]=useState("")

const [Login,setLogin]=useState(true)

        function ClicadoGostozo() {
            const e=document.getElementById("emailComp").value
            const p=document.getElementById("passwordComp").value
        
            alert("Deu preguiça de fazer logica de login")
            setEmail("")
            setSenha("")
            e=""
            p=""
        }
    return (
        <>
        <h1>Fazer Login</h1>
        <img src={LoginImg} width={"100px"} alt="imagem"  />
        <InputComp tipo={"email"} name={"Email"} id={"emailComp"} p={"Digite o email"}  />
        <InputComp tipo={"password"} name={"password"} id={"passwordComp"} p={"digite o login"} />
        <ButtonComp f={ClicadoGostozo}/>
        </>
    )
}