import { ContestoStato } from "../component/Contestostato";
import YtCard from "../component/YtCard";
import { ContestoReduce } from "../component/Contestoreduce";
import { useContext, useEffect } from "react";
export default function Pag_4() {
  const dispatch = useContext(ContestoReduce);
  const state = useContext(ContestoStato);
  useEffect(() => {
    localStorage.setItem("stato", JSON.stringify(state))
  },[state])
  function vedi() {
    dispatch({ type: "visto" });
    dispatch({type:"vedi"})
    window.open(state.url, "blank");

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
      </main>
    </>
  );
}
