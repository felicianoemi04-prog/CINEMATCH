import Calcolo from "./script/Suggerimenti";
import { Catalogo } from "./data/catalogo_film_trailer";
import { AggGusti } from "./script/Suggerimenti";
import { converti } from "./script/Suggerimenti";
import Doveguardarlo from "./script/trovasito";
import { Generifilm } from "./script/Suggerimenti";
type action =
  | { type: "like"; payload: number }
  | { type: "dislike"; payload: number }
  | { type: "visto"; payload: number }
  | { type: "vedi"; payload: number }
  | { type: "agg_gusti"; value: string[] }
  | { type: "agg_piat"; value: string[] }
  | { type: "set_corrente" };

export default function Reducer(state: Stato, action: action) {
  const generi=Generifilm
  switch (action.type) {
    case "like": {
      const cor = state.corrente;
      const nuovipreferiti = [...state.preferiti, cor.id];
      const nuovigusti: number[] = AggGusti(state.gusti, cor, "+",generi);
      const nuovocorrente = Calcolo(
        Catalogo,
        nuovigusti,
        state.visti,
        state.piattaforme,
        nuovipreferiti,
        state.dispreferiti,
        generi
      );

      return {
        ...state,
        preferiti: nuovipreferiti,
        gusti: nuovigusti,
        corrente: nuovocorrente,
      };
    }
    case "dislike": {
      const cor = state.corrente;
      const nuovidispreferiti = [...state.dispreferiti, cor.id];
      const nuovigusti = AggGusti(state.gusti, cor, "-",generi);
      const nuovocorrente = Calcolo(
        Catalogo,
        nuovigusti,
        state.visti,
        state.piattaforme,
        state.preferiti,
        nuovidispreferiti,
        generi
      );

      return {
        ...state,
        dispreferiti: nuovidispreferiti,
        gusti: nuovigusti,
        corrente: nuovocorrente,
      };
    }
    case "visto":
      const cor = state.corrente;
      const nuovivisti = [...state.visti, cor.id];
      const nuovocorrente = Calcolo(
        Catalogo,
        state.gusti,
        nuovivisti,
        state.piattaforme,
        state.preferiti,
        state.dispreferiti,
        generi
      );
      return {
        ...state,
        visti: nuovivisti,
        corrente: nuovocorrente,
      };
    case "vedi": {

      return{...state, url: Doveguardarlo(state.piattaforme)}
    }
    case "agg_piat":
      return {
        ...state,
        piattaforme: action.value,
      };
    case "agg_gusti":
      const nuovigusti = converti(action.value,generi);
      console.log(nuovigusti);
      return {
        ...state,
        gusti: nuovigusti,
      };
    case "set_corrente": {
      const nuovocorrente = Calcolo(
        Catalogo,
        state.gusti,
        state.visti,
        state.piattaforme,
        state.preferiti,
        state.dispreferiti,
        generi
      );
      return {
        ...state,
        corrente: nuovocorrente,
      };
    }
  }
}
