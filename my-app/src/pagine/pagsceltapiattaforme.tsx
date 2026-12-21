import { useNavigate } from "react-router-dom";
import { useToggle } from "../component/useToggle";
import { useContext  } from "react";
import { ContestoReduce } from "../component/Contestoreduce";
import { PiattaformeScelta } from "../script/Generi";

export default function Pagsceltapiat() {
  const [piatscelti, setpiatscelti] = useToggle([]);
  const dispatch = useContext(ContestoReduce);
  const navigate = useNavigate();
  const Piattaforme=PiattaformeScelta
 function prosegui() {
    dispatch({ type: "agg_piat", value: piatscelti });
    dispatch({ type: "set_corrente" });
    navigate("/esplora");
  }
  return (
<>
      <div>{Piattaforme.map((p) => <button key={p} onClick={() => setpiatscelti(p)} >{p}</button>)}
</div>
<button onClick={()=>prosegui()}>Prosegui</button>
  </>
  );
}
