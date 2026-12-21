import { useState } from "react";

export function useToggle(valIniziale: string[] = []) {
  const [scelte, setScelte] = useState<string[]>(valIniziale);

  function aggLista(ogg: string) {
    setScelte((prev) =>
      prev.includes(ogg) ? prev.filter((o) => o !== ogg) : [...prev, ogg]
    );
  }

  return [scelte, aggLista] as const;
}
