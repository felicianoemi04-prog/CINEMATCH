import Calcolo, { Generageneri,Generapiattaforme } from "./script/Suggerimenti";
import { CatalogoFilm } from "./data/nuovonuovocat";
import type{ Stato } from "./script/Suggerimenti";
import { CatalogoSerie } from "./data/catalogoSerieIndie";
type action =
  | { type: "like"; payload: number }
  | { type: "dislike"; payload: number }
  | { type: "visto"; payload: number }
  | { type: "vedi"; payload: number }
  | { type: "agg_gusti"; value: string[] }
  | { type: "agg_piat"; value: string[] }
  | { type: "set_corrente" }
  | { type: "ottieni_generi" }
  | { type: "ottieni_piattaforme" }
  | { type: "set_mediatype", payload: string };


export default function Reducer(state: Stato, action: action) {
  const cataloghi={"Film":CatalogoFilm,"SerieTV":CatalogoSerie}
  const Catalogo=cataloghi[state.modalita]
  const piattaforme=[...new Set(...Generapiattaforme(cataloghi["Film"]),...Generapiattaforme(cataloghi["SerieTV"]))]
  switch (action.type) {
    case "set_mediatype": {
      return { ...state, modalita: action.payload }
    }
    case "ottieni_generi": {
      return Generageneri(Catalogo)
    };
    case "ottieni_piattaforme":{
      return piattaforme
    };
    case "like": {
      const cor = state.corrente;
      const nuovipreferiti = [...state.preferiti, cor.id];
      const nuovocorrente = Calcolo(
        Catalogo,
        state.visti,
        state.piattaforme,
        nuovipreferiti,
        state.dispreferiti,
        state.generidipartenza
      );

      return {
        ...state,
        preferiti: nuovipreferiti,
        corrente: nuovocorrente,
      };
    }
    case "dislike": {
      const cor = state.corrente;
      const nuovidispreferiti = [...state.dispreferiti, cor.id];
      const nuovocorrente = Calcolo(
        Catalogo,
        state.visti,
        state.piattaforme,
        state.preferiti,
        nuovidispreferiti,
        state.generidipartenza
      );

      return {
        ...state,
        dispreferiti: nuovidispreferiti,
        corrente: nuovocorrente,
      };
    }
    case "visto":
      const cor = state.corrente;
      const nuovivisti = [...state.visti, cor.id];
      const nuovocorrente = Calcolo(
        Catalogo,
        nuovivisti,
        state.piattaforme,
        state.preferiti,
        state.dispreferiti,
        state.generidipartenza
      );
      return {
        ...state,
        visti: nuovivisti,
        corrente: nuovocorrente,
      };
    case "vedi": {

      return
    }
    case "agg_piat":
      return {
        ...state,
        piattaforme: action.value,
      };
    case "agg_gusti":
      return {

        ...state,
        generidipartenza: action.value
      };
    case "set_corrente": {
      const nuovocorrente = Calcolo(
        Catalogo,
        state.visti,
        state.piattaforme,
        state.preferiti,
        state.dispreferiti,
        state.generidipartenza
      );
      return {
        ...state,
        corrente: nuovocorrente,
      };
    }
  }
}
