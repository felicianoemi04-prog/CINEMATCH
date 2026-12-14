import { Catalogofilm } from "./catalogo_film_trailer";
export const Piattaforme = [...new Set(Catalogofilm.map((f) => f.piattaforma))];
