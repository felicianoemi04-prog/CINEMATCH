import { ContestoReduce } from "../component/Contestoreduce";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
export default function PagSceltaMedia() {
  const dispatch = useContext(ContestoReduce)
  const media = ["Film", "Corti", "SerieTV"]
  const navigate=useNavigate()
  function AggMedia(media: string) {
    dispatch({type:"set_mediatype",payload:media})
    navigate("/esplora/sceltageneri")

  }
  return (
    <>
      {
        media.map((f) => <button onClick={() => AggMedia(f)} key={f}>{f}</button >)

      }
    </>
  )
}
