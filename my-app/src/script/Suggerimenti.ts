
export type Media = {
  nome: string;
  paese: string;
  regista: string;
  anno: number;
  durata: number;
  piattaforma: string;
  generi: string[];
  id:string;
  trailer: string;
  url : string;
};


export type Stato = {
  corrente: Media | null;
  preferiti: string[];
  dispreferiti: string[];
  visti: string[];
  piattaforme: string[];
  url: string;
  generidipartenza: string[];
  modalita: "Film"|"SerieTV"|"Corti";
};


export function converti(g: string[],gamm: string[]): number[] {
  return gamm.map((c) => (g.includes(c) ? 1 : 0));
}


function distanza(v1: number[], v2: number[]): number {
  const d2 = v1.map((f, i) => f - v2[i]);
  const d = Math.sqrt(d2.reduce((a, b) => a + b ** 2, 0));
  return d;

}


export function Generageneri(catalogo: Media[]): string[] {
  return [...new Set(catalogo.map((f)=>f.generi).flat())]
}

export function Generapiattaforme(catalogo: Media[]): string[]{
  return [... new Set(catalogo.map((f)=> f.piattaforma))]
}

export default function Calcolo(
  film: Media[],
  filmvisti: string[],
  piattaforme: string[],
  filmpiaciuti: string[],
  filmdispiaciuti: string[],
  generidipartenza:string[],
): Media | undefined {
  const preferenza=GeneraGusti(filmpiaciuti,filmdispiaciuti,film,generidipartenza)
  const grif=Generageneri(film)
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

export function GeneraGusti(preferiti:string[], dispreferiti:string[],catalogo:Media[],generidipartenza:string[]): number[]{
  const pref=TrovaMedia(preferiti, catalogo)
  const disp=TrovaMedia(dispreferiti, catalogo)
  const gen=Generageneri(catalogo)
  const prefpartenza=converti(generidipartenza, gen)
  const sommapref=pref.map((f)=>converti(f.generi,gen)).reduce((somma,l)=>somma.map((n,i)=>n+l[i]),prefpartenza)
  const sommadisp=disp.map((f)=>converti(f.generi,gen)).reduce((somma,l)=>somma.map((n,i)=>n+l[i]),Array(gen.length).fill(0))
  return sommapref.map((n,i)=>n-sommadisp[i])
}

function TrovaMedia(id:string[], catalogo:Media[]):Media[] {
  return catalogo.filter((f)=> id.includes(f.id))
}
