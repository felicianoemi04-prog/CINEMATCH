import { useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { ContestoReduce } from "../component/Contestoreduce";
import { GeneriScelta } from "../script/Generi";
export default function Pagsceltageneri(){
  const [genscelti, setgenscelti] = useState<string[]>([]);
  const dispatch = useContext(ContestoReduce);
  const navigate = useNavigate();
  const Generi=GeneriScelta

  function toggleGeneri(id: string) {
    if (genscelti.includes(id)) {
      setgenscelti(genscelti.filter((g) => g != id));
    } else {
      setgenscelti([...genscelti, id]);
    }
  }
  function prosegui() {
    dispatch({ type: "agg_gusti", value: genscelti });
    navigate("/esplora/sceglipiattaforma");
  }
  const prima_parte=Generi.slice(0,Math.ceil(Generi.length/2))
  const seconda_parte=Generi.slice(Math.ceil(Generi.length/2), Generi.length)
  return (
    <>
      <div>
        {prima_parte.map((g) => <button key={g} onClick={() => toggleGeneri(g)}>{g}</button>)}
     </div>
      <div>
        {seconda_parte.map((g) => <button key={g} onClick={() => toggleGeneri(g)}>{g}</button>)}
     </div>

      <button onClick={()=>prosegui()}>prosegui</button>


    </>
  );
}
