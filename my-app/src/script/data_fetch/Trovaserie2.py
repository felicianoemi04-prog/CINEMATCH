import json
import os
import time
import requests

TARGET_SHOW_COUNT = 1000
CACHE_FILE = "cache_serie_indie.json"
OUTPUT_FILE = "catalogoSerieIndie.ts"

FAMOUS_NETWORKS = {
    "Netflix",
    "HBO",
    "Amazon Prime Video",
    "Apple TV+",
    "Disney+",
    "Hulu",
    "CBS",
    "NBC",
    "ABC",
    "Fox",
    "The CW",
    "AMC",
    "FX",
    "Showtime",
    "Starz",
    "BBC One",
    "BBC Two",
    "ITV",
    "Channel 4",
    "Paramount+",
    "Peacock",
    "Sky",
}

API_KEY_TMDB = os.getenv("TMDB_API_KEY", "3b2c29a3b0d77aa319c73ebac1027584")

session = requests.Session()
session.headers.update({"User-Agent": "IndieCatalogBuilder/1.0"})


def safe_get(url: str, params: dict | None = None, timeout: int = 10):
  """GET con gestione base di 429 (rate limit) ed errori di rete."""
  for attempt in range(4):
    try:
      res = session.get(url, params=params, timeout=timeout)
      if res.status_code == 429:
        retry_after = int(res.headers.get("Retry-After", 2 * (attempt + 1)))
        time.sleep(retry_after)
        continue
      if res.status_code == 404:
        return None
      res.raise_for_status()
      return res.json()
    except requests.RequestException:
      time.sleep(1.5 * (attempt + 1))
  return None


def get_trailer_key(imdb_id: str | None) -> str | None:
  """Cerca un trailer o teaser su YouTube tramite TMDB partendo dall'ID IMDb."""
  if not imdb_id or not API_KEY_TMDB:
    return None

  find_data = safe_get(
      f"https://api.themoviedb.org/3/find/{imdb_id}",
      params={"api_key": API_KEY_TMDB, "external_source": "imdb_id"},
  )
  if not find_data:
    return None

  tv_results = find_data.get("tv_results") or []
  if not tv_results:
    return None

  tmdb_id = tv_results[0].get("id")
  if not tmdb_id:
    return None

  for params in (
      {"api_key": API_KEY_TMDB, "language": "it-IT"},
      {"api_key": API_KEY_TMDB},
  ):
    videos_data = safe_get(
        f"https://api.themoviedb.org/3/tv/{tmdb_id}/videos", params=params
    )
    videos = (videos_data or {}).get("results") or []
    for v in videos:
      if v.get("site") == "YouTube" and v.get("type") in {"Trailer", "Teaser"}:
        return v.get("key")

  return None


def get_show_crew(show_id: int) -> str:
  crew = safe_get(f"https://api.tvmaze.com/shows/{show_id}/crew")
  if not isinstance(crew, list):
    return "Sconosciuto"

  for member in crew:
    if member.get("type") in {"Creator", "Producer"}:
      name = (member.get("person") or {}).get("name")
      if name:
        return name
  return "Sconosciuto"


def parse_year(premiered: str | None) -> int:
  if not premiered:
    return 0
  part = premiered.split("-")[0]
  return int(part) if part.isdigit() else 0


def load_cache() -> dict:
  if os.path.exists(CACHE_FILE):
    try:
      with open(CACHE_FILE, "r", encoding="utf-8") as f:
        return json.load(f)
    except (OSError, json.JSONDecodeError):
      pass
  return {"page": 0, "catalogo": []}


def save_cache(page: int, catalogo: list[dict]) -> None:
  with open(CACHE_FILE, "w", encoding="utf-8") as f:
    json.dump(
        {"page": page, "catalogo": catalogo}, f, ensure_ascii=False, indent=2
    )


def generate_ts_catalog() -> None:
  cache = load_cache()
  catalogo: list[dict] = cache["catalogo"]
  seen_tvmaze_ids = {
      item.get("tvmaze_id") for item in catalogo if "tvmaze_id" in item
  }
  page = cache["page"]

  print("Estrazione in corso di serie TV indipendenti e di nicchia...")

  while len(catalogo) < TARGET_SHOW_COUNT:
    shows = safe_get("https://api.tvmaze.com/shows", params={"page": page})
    if not shows:
      break

    for show in shows:
      if len(catalogo) >= TARGET_SHOW_COUNT:
        break

      tvmaze_id = show.get("id")
      if tvmaze_id in seen_tvmaze_ids:
        continue

      network = show.get("network")
      web_channel = show.get("webChannel")
      weight = show.get("weight") or 0

      network_name = network.get("name") if isinstance(network, dict) else None
      web_name = web_channel.get("name") if isinstance(web_channel, dict) else None

      if (network_name and network_name in FAMOUS_NETWORKS) or (
          web_name and web_name in FAMOUS_NETWORKS
      ):
        continue

      is_independent_or_niche = (network is None) or (weight < 25)
      if not is_independent_or_niche:
        continue

      piattaforma = web_name or network_name or "Indipendente"
      url_piattaforma = show.get("officialSite") or show.get("url") or ""
      imdb_id = (show.get("externals") or {}).get("imdb")

      creatore = get_show_crew(tvmaze_id)
      trailer_id = get_trailer_key(imdb_id)
      generi = [g for g in (show.get("genres") or []) if isinstance(g, str) and g]

      show_entry: dict = {
          "id": len(catalogo) + 1,
          "tvmaze_id": tvmaze_id,
          "nome": show.get("name") or "Senza titolo",
          "regista": creatore,
          "tipologia": "serie",
          "generi": generi,
          "piattaforma": piattaforma,
          "url": url_piattaforma,
          "anno": parse_year(show.get("premiered")),
          "lingua": show.get("language") or "Sconosciuta",
      }
      if trailer_id:
        show_entry["trailer"] = trailer_id

      catalogo.append(show_entry)
      seen_tvmaze_ids.add(tvmaze_id)
      time.sleep(0.15)

    page += 1
    save_cache(page, catalogo)
    print(
        f"Estratte {len(catalogo)} / {TARGET_SHOW_COUNT} serie "
        f"(Prossima pagina: {page})..."
    )

  ts_items = [
      {k: v for k, v in item.items() if k != "tvmaze_id"} for item in catalogo
  ]

  ts_content = f"""// File generato automaticamente dallo script Python
export type TipologiaContenuto = "film" | "serie" | "corto";

export interface ContenutoMedia {{
  id: number;
  nome: string;
  regista: string;
  tipologia: TipologiaContenuto;
  generi: string[];
  piattaforma: string;
  url: string;
  anno: number;
  lingua: string;
  trailer?: string;
}}

export const INDIE_TV_SHOWS: ContenutoMedia[] = {json.dumps(ts_items, ensure_ascii=False, indent=2)};
"""

  with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
    f.write(ts_content)

  print(
      f"Completato! File '{OUTPUT_FILE}' generato con {len(ts_items)} elementi."
  )


if __name__ == "__main__":
  generate_ts_catalog()
