import { Generageneri, Generapiattaforme } from "./Suggerimenti";
import { CatalogoFilm } from "../data/nuovonuovocat";
import { CatalogoSerie } from "../data/catalogo_serie";
import { CatalogoCorti } from "../data/catalogo_corti";
export const GeneriScelta=Generageneri(CatalogoFilm).filter((g)=>Generageneri(CatalogoSerie).includes(g)).filter((g)=>Generageneri(CatalogoCorti).includes(g))

export const PiattaformeScelta:string[]=[...new Set([...Generapiattaforme(CatalogoFilm),...Generapiattaforme(CatalogoSerie), ...Generapiattaforme(CatalogoCorti)])]
