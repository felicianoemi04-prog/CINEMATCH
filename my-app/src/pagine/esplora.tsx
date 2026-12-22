import { ContestoStato } from "../component/Contestostato";
import YtCard from "../component/YtCard";
import { ContestoReduce } from "../component/Contestoreduce";
import WidgetMedia from "../component/WidgetMedia";
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Pag_4() {
  const dispatch = useContext(ContestoReduce);
  const state = useContext(ContestoStato);
  const [visibile,setVisibile]=useState(false)
  const navigate=useNavigate()

  useEffect(() => {
    localStorage.setItem("stato", JSON.stringify(state))
    function handleKeyDown(e:KeyboardEvent){
      if (e.repeat){
        return
      }
        if (e.key === "w") {
          vedi()
        }
        else if(e.key === "a"){
          dispatch({type:"like"})
      }
        else if (e.key === "s") {
          dispatch({type:"visto"})
      }
        else if (e.key === "d") {
          dispatch({type:"dislike"})
      }
      }
      window.addEventListener("keydown", handleKeyDown)
    return ()=>{ window.removeEventListener("keydown", handleKeyDown)}
  },[state])
  function vedi() {
    dispatch({ type: "vedi" });
    window.open(state.corrente.url, "blank");

  }
    return (
    <>
      <header>
        <h1>My film collection</h1>
      </header>
      <main>
        {state.corrente != null ? (
          <>
            <YtCard videoId={state.corrente.trailer} />
            <button onClick={() => dispatch({ type: "like" })}>like</button>
            <button onClick={() => dispatch({ type: "dislike" })}>
              dislike
            </button>
            <button onClick={() => dispatch({ type: "visto" })}>visto</button>
            <button onClick={() => vedi()}>vedi</button>
          </>
        ) : (
          <p>Hai finito i film</p>
        )}
        <div>{JSON.stringify(state, null, 2)}</div>;

          <div>{
            visibile?
              <div><button onClick={() => setVisibile(!visibile)}>Cambia Media</button>
                <WidgetMedia></WidgetMedia>
              </div> :
              <button onClick={() => setVisibile(!visibile)}>Cambia Media</button>
          }</div>

          <div>
            <button onClick={()=>navigate("/esplora/sceglipiattaforma")}>CambiaPiattaforme</button>
          </div>


      </main>
    </>
  );
}
