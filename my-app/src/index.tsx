import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Reducer from "./Reducer";
import { useReducer } from "react";
import Pag_iniziale from "./pagine/Pag_iniziale";
import Pagsceltageneri from "./pagine/pagsceltageneri";
import Pagsceltapiat from "./pagine/pagsceltapiattaforme";
import Pag_4 from "./pagine/esplora";
import type { Stato } from "./script/Suggerimenti";
import { Generifilm } from "./script/Suggerimenti";
import { ContestoStato } from "./component/Contestostato";
import { ContestoReduce } from "./component/Contestoreduce";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Pag_iniziale></Pag_iniziale>,
  },
  {
    path: "/esplora/sceltageneri",
    element: <Pagsceltageneri />,
  },
  {
    path: "/esplora/sceglipiattaforma",
    element: <Pagsceltapiat />,
  },
  {
    path: "/esplora",
    element: <Pag_4 />,
  },
]);
export default function Provider() {
  const giniziali = Generifilm.map(() => 0);
  const initialState: Stato = localStorage.getItem("stato") ?
    JSON.parse(localStorage.getItem("stato")) :
   {
    corrente: null,
    preferiti: [],
    dispreferiti: [],
    visti: [],
    gusti: giniziali,
    piattaforme: [],
    url: "",
  };
  const [state, dispatch] = useReducer(Reducer, initialState);
  return (
    <ContestoReduce.Provider value={dispatch}>
      <ContestoStato.Provider value={state}>
        <RouterProvider router={router} />
      </ContestoStato.Provider>
    </ContestoReduce.Provider>
  );
}
