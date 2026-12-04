import {  useNavigate } from "react-router-dom";

export default function Pag_iniziale() {
  const navigate=useNavigate()
  function Avanti() {
    if (localStorage.getItem("stato")) {
      navigate("/esplora")
    } else {
      navigate("/esplora/sceltageneri")
    }
  }
  return (
    <>
    <p>ciao</p>
    <button onClick={()=>Avanti()}>Avanti</button>
    </>
  )
}
