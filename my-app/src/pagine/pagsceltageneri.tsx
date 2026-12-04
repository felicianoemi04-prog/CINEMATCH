import { useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import Selector from "./Botton";
import { ContestoReduce } from "../component/Contestoreduce";
import { Generiammessi } from "../script/Suggerimenti";
export default function Pagsceltageneri(){
  const [genscelti, setgenscelti] = useState<string[]>([]);
  const dispatch = useContext(ContestoReduce);
  const navigate = useNavigate();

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
  const prima_parte=Generiammessi.slice(0,Math.ceil(Generiammessi.length/2))
  const seconda_parte=Generiammessi.slice(Math.ceil(Generiammessi.length/2), Generiammessi.length)
  return (
    <>
      <div
        style={{
          display:"flex",
          flexDirection:"column",
          alignItems:"center"
        }}>
      <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "12px",
        maxWidth:"1500px",
        flexWrap:"wrap",
        backgroundColor:"rgba(205,127,50,1)",
        padding:"25px 10px",
        backgroundImage: `
            repeating-linear-gradient(90deg, #000 0px, #000 15px, transparent 15px, transparent 30px),
            repeating-linear-gradient(90deg, #000 0px, #000 15px, transparent 15px, transparent 30px)
          `,
          backgroundSize: "100% 12px",
          backgroundPosition: "top left, bottom left",
          backgroundRepeat: "repeat-x, repeat-x"
      }}>
      {prima_parte.map((g) => (
        <Selector id={g} key={g} func={() => toggleGeneri(g) } isActive={genscelti.includes(g)} ></Selector>
      ))}
      </div>
      <p>Seleziona il genere</p>
      <div style={{
             display: "flex",
             flexDirection: "row",
             gap: "12px",
             maxWidth:"1500px",
             flexWrap:"wrap",
           }}>
           {seconda_parte.map((g) => (
             <Selector id={g} key={g} func={() => toggleGeneri(g) } isActive={genscelti.includes(g)} ></Selector>
           ))}
           </div>
      <button onClick={() => prosegui()}>Avanti</button>
      </div>
    </>
  );
}
