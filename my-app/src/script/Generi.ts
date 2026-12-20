import { Generageneri, Generapiattaforme } from "./Suggerimenti";
import { CatalogoFilm } from "../data/nuovonuovocat";
import { CatalogoSerie } from "../data/catalogoSerieIndie";
export const GeneriScelta=Generageneri(CatalogoFilm).filter((g)=>Generageneri(CatalogoSerie).includes(g))

export const PiattaformeScelta:string[]=[...new Set([...Generapiattaforme(CatalogoFilm),...Generapiattaforme(CatalogoSerie)])]
