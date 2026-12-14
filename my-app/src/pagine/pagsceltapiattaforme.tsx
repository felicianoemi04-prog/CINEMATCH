import { useNavigate } from "react-router-dom";
import Selector from "./Botton";
import { useContext, useState } from "react";
import { ContestoReduce } from "../component/Contestoreduce";

export default function Pagsceltapiat() {
  const [piatscelti, setpiatscelti] = useState<string[]>([]);
  const dispatch = useContext(ContestoReduce);
  const navigate = useNavigate();
  const Piattaforme=dispatch("ottieni_piattaforme")
  function togglepiat(id: string) {
    if (piatscelti.includes(id)) {
      setpiatscelti(piatscelti.filter((g) => g != id));
    } else {
      setpiatscelti([...piatscelti, id]);
    }
  }
  function prosegui() {
    dispatch({ type: "agg_piat", value: piatscelti });
    dispatch({ type: "set_corrente" });
    navigate("/esplora");
  }
  return (
    <>
      {Piattaforme.map((g) => (
        <Selector id={g} key={g} func={() => togglepiat(g)}></Selector>
      ))}
      <button onClick={() => prosegui()}>Avanti</button>
    </>
  );
}
