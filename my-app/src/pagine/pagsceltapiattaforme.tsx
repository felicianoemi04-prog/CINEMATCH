import { useNavigate } from "react-router-dom";
import { useToggle } from "../component/useToggle";
import { useContext  } from "react";
import { ContestoStato } from "../component/Contestostato";
import { ContestoReduce } from "../component/Contestoreduce";
import { PiattaformeScelta } from "../script/Generi";

export default function Pagsceltapiat() {
  const stato=useContext(ContestoStato)
  const [piatscelti, setpiatscelti] = useToggle(stato.piattaforme)

  const dispatch = useContext(ContestoReduce);
  const navigate = useNavigate();
  const Piattaforme=PiattaformeScelta.filter((p)=>!(p!="Amazon Prime Video"&& p.includes("Amazon")))
  const PiattaformeAmazon = PiattaformeScelta.filter((p)=>p!="Amazon Prime Video"&& p.includes("Amazon"))
 function prosegui() {
    dispatch({ type: "agg_piat", value: piatscelti });
    dispatch({ type: "set_corrente" });
    navigate("/esplora");
  }
  return (
<>
      <div>{Piattaforme.map((p) => <button key={p} onClick={() => setpiatscelti(p)} >{p}</button>)}
        {piatscelti.includes("Amazon Prime Video")&& PiattaformeAmazon.map((p) => <button key={p} onClick={() => setpiatscelti(p)} >{p}</button>)}

</div>
<button onClick={()=>prosegui()}>Prosegui</button>
  </>
  );
}
