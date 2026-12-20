import { ContestoStato } from "../component/Contestostato";
import YtCard from "../component/YtCard";
import { ContestoReduce } from "../component/Contestoreduce";
import WidgetMedia from "../component/WidgetMedia";
import { useContext, useEffect,useState } from "react";

export default function Pag_4() {
  const dispatch = useContext(ContestoReduce);
  const state = useContext(ContestoStato);
  const [visibile,setVisibile]=useState(false)
  useEffect(() => {
    localStorage.setItem("stato", JSON.stringify(state))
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


      </main>
    </>
  );
}
