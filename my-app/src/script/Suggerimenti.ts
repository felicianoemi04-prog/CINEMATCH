export type Film = {
  nome: string;
  paese: string;
  regista: string;
  anno: number;
  durata: number;
  piattaforma: string;
  generi: string[];
  id: number;
  trailer: string;
};
export const Generifilm =
  ['Horror',
  'Guerra',
  'Crime',
  'Famiglia',
  'Fantascienza',
  'Azione',
  'Storia',
  'Documentario',
  'Dramma',
  'Fantasy',
  'Commedia',
  'Musica',
  'Animazione',
  'Mistero',
  'Western',
  'Romance',
  'Thriller',
  'Avventura',
  'televisione film']

export type Stato = {
  corrente: Film | null;
  preferiti: number[];
  dispreferiti: number[];
  visti: number[];
  gusti: number[];
  piattaforme: string[];
  url: string;
};
export function converti(g: string[],gamm: string[]): number[] {
  return gamm.map((c) => (g.includes(c) ? 1 : 0));
}
function distanza(v1: number[], v2: number[]): number {
  const d2 = v1.map((f, i) => f - v2[i]);
  const d = Math.sqrt(d2.reduce((a, b) => a + b ** 2, 0));
  return d;
}
export default function Calcolo(
  film: Film[],
  preferenza: number[],
  filmvisti: number[],
  piattaforme: string[],
  filmpiaciuti: number[],
  filmdispiaciuti: number[],
  grif:string[],
): Film | undefined {
  const filmnuovi = film.filter(
    (f) =>
      !filmvisti.includes(f.id) &&
      piattaforme.includes(f.piattaforma) &&
      !filmpiaciuti.includes(f.id) &&
      !filmdispiaciuti.includes(f.id),
  );
  if (filmnuovi.length === 0) {
    return undefined;
  }
  filmnuovi.sort(
    (a, b) =>
      distanza(converti(a.generi,grif), preferenza) -
      distanza(converti(b.generi,grif), preferenza),
  );
  return filmnuovi[0];
}

export function AggGusti(pref: number[], film: Film, mod: "+" | "-",grif :string[]): number[] {
  if (mod === "+") {
    return pref.map((n, i) => n + converti(film.generi,grif)[i]);
  } else {
    return pref.map((n, i) => n - converti(film.generi,grif)[i]);
  }
}
