import { useNavigate } from "react-router-dom";
import { useContext} from "react";
import { ContestoReduce } from "../component/Contestoreduce";
import { GeneriScelta } from "../script/Generi";
import { useToggle } from "../component/useToggle";
export default function Pagsceltageneri(){
  const [genscelti, setgenscelti]=useToggle([]);
  const dispatch = useContext(ContestoReduce);
  const navigate = useNavigate();
  const Generi=GeneriScelta
  function prosegui() {
    console.log(genscelti)
    dispatch({ type: "agg_gusti", value: genscelti });
    navigate("/esplora/sceglipiattaforma");
  }
  const prima_parte=Generi.slice(0,Math.ceil(Generi.length/2))
  const seconda_parte=Generi.slice(Math.ceil(Generi.length/2), Generi.length)
  return (
    <>
      <div>
        {prima_parte.map((g) => <button key={g} onClick={() => setgenscelti(g)}>{g}</button>)}
     </div>
      <div>
        {seconda_parte.map((g) => <button key={g} onClick={() => setgenscelti(g)}>{g}</button>)}
     </div>

      <button onClick={()=>prosegui()}>prosegui</button>


    </>
  );
}
