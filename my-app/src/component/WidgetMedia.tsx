import { useContext } from "react";
import { ContestoReduce } from "./Contestoreduce";



export default function WidgetMedia(){
  const dispatch=useContext(ContestoReduce)
  function Changemedia(media: string) {
    dispatch({ type: "set_mediatype", payload: media })
    dispatch({type:"set_corrente"})
  }
  const media=["Film","SerieTV","Corti"]
  return (
    <>
      {media.map((m) => <button key={m} onClick={() => Changemedia(m)}>{m}</button>)}
    </>
  )

}
