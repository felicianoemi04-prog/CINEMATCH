import { Catalogo } from "./catalogo_film_trailer";
export const Piattaforme = [...new Set(Catalogo.map((f) => f.piattaforma))];
