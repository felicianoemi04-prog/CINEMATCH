import Genera_link from "./script/Crealink";

export default function PagControllo() {
  const nome = "Obsession";
  const piattaforme = ["Apple TV Store"];
  const link = Genera_link(nome, piattaforme);
  return (
    <>
      <p>{link}</p>
    </>
  );
}
