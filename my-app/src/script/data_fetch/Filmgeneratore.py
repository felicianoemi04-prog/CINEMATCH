import json
import time
import requests

API_KEY = "3b2c29a3b0d77aa319c73ebac1027584"
COUNTRY_CODE = "IT"
TARGET_COUNT = 5000
OUTPUT_FILE = "film.json"

session = requests.Session()


def get_movie_details(movie_id: int) -> dict:
  url = f"https://api.themoviedb.org/3/movie/{movie_id}"
  params = {"api_key": API_KEY, "language": "it-IT"}
  try:
    res = session.get(url, params=params, timeout=10)
    return res.json() if res.status_code == 200 else {}
  except requests.RequestException:
    return {}


def get_director(movie_id: int) -> str:
  url = f"https://api.themoviedb.org/3/movie/{movie_id}/credits"
  params = {"api_key": API_KEY}
  try:
    res = session.get(url, params=params, timeout=10)
    if res.status_code != 200:
      return "Sconosciuto"
    for member in res.json().get("crew", []):
      if member.get("job") == "Director":
        return member.get("name") or "Sconosciuto"
  except requests.RequestException:
    pass
  return "Sconosciuto"


def get_watch_providers(movie_id: int) -> str:
  url = f"https://api.themoviedb.org/3/movie/{movie_id}/watch/providers"
  params = {"api_key": API_KEY}
  try:
    res = session.get(url, params=params, timeout=10)
    if res.status_code != 200:
      return "Non disponibile"
    results = res.json().get("results", {}).get(COUNTRY_CODE, {})
    for category in ["flatrate", "rent", "buy"]:
      providers = results.get(category)
      if providers:
        return providers[0].get("provider_name") or "Non disponibile"
  except requests.RequestException:
    pass
  return "Non disponibile"


def get_trailer_key(movie_id: int) -> str:
  url = f"https://api.themoviedb.org/3/movie/{movie_id}/videos"
  params = {"api_key": API_KEY}
  try:
    res = session.get(url, params=params, timeout=10)
    if res.status_code != 200:
      return ""
    videos = res.json().get("results", [])
    for v in videos:
      if v.get("site") == "YouTube" and v.get("type") == "Trailer" and v.get("key"):
        return v["key"]
    for v in videos:
      if v.get("site") == "YouTube" and v.get("key"):
        return v["key"]
  except requests.RequestException:
    pass
  return ""


def extract_year(date_str: str | None) -> int:
  if not date_str:
    return 0
  try:
    return int(date_str.split("-")[0])
  except (AttributeError, ValueError, IndexError):
    return 0


def generate_films():
  risultati = []
  page = 1
  progressive_id = 1

  while len(risultati) < TARGET_COUNT and page <= 500:
    url = "https://api.themoviedb.org/3/discover/movie"
    params = {
        "api_key": API_KEY,
        "language": "it-IT",
        "page": page,
        "with_budget.gte": 1,
        "with_budget.lte": 5_000_000,
        "sort_by": "popularity.desc",
    }
    try:
      response = session.get(url, params=params, timeout=10)
      if response.status_code != 200:
        print(f"Errore pagina {page}: {response.text}")
        break
      movies = response.json().get("results", [])
    except Exception as e:
      print(f"Errore connessione pagina {page}: {e}")
      time.sleep(2)
      continue

    if not movies:
      break

    for m in movies:
      if len(risultati) >= TARGET_COUNT:
        break

      tmdb_id = m.get("id")
      details = get_movie_details(tmdb_id)
      budget = details.get("budget", 0) or 0
      durata = details.get("runtime", 0) or 0

      if not (1 <= budget <= 5_000_000):
        continue
      if 0 < durata <= 40:
        continue

      paesi = details.get("production_countries", [])
      paese = paesi[0].get("name") if paesi else "Sconosciuto"

      risultati.append({
          "nome": details.get("title") or m.get("title", ""),
          "paese": paese,
          "regista": get_director(tmdb_id),
          "anno": extract_year(details.get("release_date") or m.get("release_date")),
          "durata": durata,
          "piattaforma": get_watch_providers(tmdb_id),
          "generi": [g.get("name") for g in details.get("genres", []) if g.get("name")],
          "id": progressive_id,
          "trailer": get_trailer_key(tmdb_id),
          "tipo": "Film",
          "url": f"https://www.themoviedb.org/movie/{tmdb_id}",
      })
      progressive_id += 1
      time.sleep(0.05)

    print(f"[FILM] Estratti {len(risultati)}/{TARGET_COUNT} (Pagina {page})")
    page += 1

  with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
    json.dump(risultati, f, ensure_ascii=False, indent=4)

  print(f"Salvati {len(risultati)} film in '{OUTPUT_FILE}'.")


if __name__ == "__main__":
  generate_films()
