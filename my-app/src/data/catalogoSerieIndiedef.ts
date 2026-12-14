// File generato automaticamente dallo script Python
export type TipologiaContenuto = "film" | "serie" | "corto";

export interface ContenutoMedia {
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
}

export const CatalogoSerie: ContenutoMedia[] = [
  {
    "id": 1,
    "nome": "The Walking Dead",
    "regista": "Ryan Degard",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Action",
      "Horror"
    ],
    "piattaforma": "AMC+",
    "url": "https://www.amc.com/twdu/the-walking-dead",
    "anno": 2010,
    "lingua": "English",
    "trailer": "Lflm3Z7uR1M"
  },
  {
    "id": 2,
    "nome": "Transparent",
    "regista": "Jill Soloway",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.com/dp/B017I3KWX6",
    "anno": 2014,
    "lingua": "English",
    "trailer": "yawvtaFwfZs"
  },
  {
    "id": 3,
    "nome": "Da Vinci's Demons",
    "regista": "David S. Goyer",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Horror"
    ],
    "piattaforma": "Lionsgate+",
    "url": "http://www.starz.com/originals/davincisdemons/featured",
    "anno": 2013,
    "lingua": "English",
    "trailer": "vgg9nnALFGA"
  },
  {
    "id": 4,
    "nome": "Cops",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Crime"
    ],
    "piattaforma": "Fox Nation",
    "url": "https://nation.foxnews.com/cops-nation/",
    "anno": 1989,
    "lingua": "English",
    "trailer": "1WuhOPOhjmM"
  },
  {
    "id": 5,
    "nome": "World Series of Poker",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Sports"
    ],
    "piattaforma": "PokerGO",
    "url": "https://www.tvmaze.com/shows/254/world-series-of-poker",
    "anno": 2006,
    "lingua": "English"
  },
  {
    "id": 6,
    "nome": "Bad Education",
    "regista": "Jack Whitehall",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/p01djw5m",
    "anno": 2012,
    "lingua": "English",
    "trailer": "mrOQALHM8pg"
  },
  {
    "id": 7,
    "nome": "Trailer Park Boys",
    "regista": "Mike Clattenburg",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Crime"
    ],
    "piattaforma": "SwearNet",
    "url": "https://www.netflix.com/title/70153385",
    "anno": 2001,
    "lingua": "English"
  },
  {
    "id": 8,
    "nome": "Community",
    "regista": "Dan Harmon",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Yahoo! View",
    "url": "http://www.nbc.com/community",
    "anno": 2009,
    "lingua": "English",
    "trailer": "C4W4L9TLJa8"
  },
  {
    "id": 9,
    "nome": "Midsomer Murders",
    "regista": "Caroline Graham",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime",
      "Mystery"
    ],
    "piattaforma": "Acorn TV",
    "url": "https://acorn.tv/midsomermurders/",
    "anno": 1998,
    "lingua": "English",
    "trailer": "ym8b4UJDqcw"
  },
  {
    "id": 10,
    "nome": "Alpha House",
    "regista": "Garry Trudeau",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.com/Alpha-House-Season-1/dp/B00CDZFRAI",
    "anno": 2013,
    "lingua": "English",
    "trailer": "EX-DFx9IWwI"
  },
  {
    "id": 11,
    "nome": "The After",
    "regista": "Chris Carter",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Science-Fiction",
      "Mystery"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.tvmaze.com/shows/365/the-after",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 12,
    "nome": "Video Game High School",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Action",
      "Science-Fiction"
    ],
    "piattaforma": "rocketjump.com",
    "url": "https://www.rocketjump.com/category/vghs",
    "anno": 2012,
    "lingua": "English",
    "trailer": "H8ScNjBd118"
  },
  {
    "id": 13,
    "nome": "Mortal Kombat: Legacy",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Adventure",
      "Fantasy"
    ],
    "piattaforma": "Machinima",
    "url": "https://www.tvmaze.com/shows/407/mortal-kombat-legacy",
    "anno": 2011,
    "lingua": "English",
    "trailer": "a6hdLrSAeZ8"
  },
  {
    "id": 14,
    "nome": "Halo: Nightfall",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Adventure",
      "Science-Fiction"
    ],
    "piattaforma": "XBOX Live",
    "url": "https://www.tvmaze.com/shows/545/halo-nightfall",
    "anno": 2014,
    "lingua": "English",
    "trailer": "Qe5iGKfl_ws"
  },
  {
    "id": 15,
    "nome": "Murdoch Mysteries",
    "regista": "Alexandra Zarowny",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime",
      "Mystery"
    ],
    "piattaforma": "CBC Gem",
    "url": "https://gem.cbc.ca/murdoch-mysteries",
    "anno": 2008,
    "lingua": "English",
    "trailer": "f17UNwtTMgQ"
  },
  {
    "id": 16,
    "nome": "Wrestling with Death",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NewsNation",
    "url": "https://www.tvmaze.com/shows/622/wrestling-with-death",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 17,
    "nome": "Young Justice",
    "regista": "Greg Weisman",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Adventure",
      "Science-Fiction"
    ],
    "piattaforma": "HBO Max",
    "url": "https://www.hbomax.com/series/urn:hbo:series:GX3ZDNQA_j8LCSgEAAAXR",
    "anno": 2010,
    "lingua": "English"
  },
  {
    "id": 18,
    "nome": "The Critic",
    "regista": "Mike Reiss",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Atom.com",
    "url": "https://www.tvmaze.com/shows/697/the-critic",
    "anno": 1994,
    "lingua": "English"
  },
  {
    "id": 19,
    "nome": "QI",
    "regista": "John Lloyd",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/b006ml0g",
    "anno": 2003,
    "lingua": "English"
  },
  {
    "id": 20,
    "nome": "Shaun the Sheep",
    "regista": "Julie Lockhart",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Children"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/cbbc/shows/shaun-the-sheep",
    "anno": 2007,
    "lingua": "English"
  },
  {
    "id": 21,
    "nome": "Casualty",
    "regista": "Gail Evans",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Medical"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/b006m8wd",
    "anno": 1986,
    "lingua": "English",
    "trailer": "UEvB8-kNgVo"
  },
  {
    "id": 22,
    "nome": "Not Going Out",
    "regista": "Alex Hardcastle",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/b006mw70",
    "anno": 2006,
    "lingua": "English"
  },
  {
    "id": 23,
    "nome": "EastEnders",
    "regista": "Tony Holland",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/b006m86d",
    "anno": 1985,
    "lingua": "English"
  },
  {
    "id": 24,
    "nome": "Question Time",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/b006t1q9",
    "anno": 1979,
    "lingua": "English"
  },
  {
    "id": 25,
    "nome": "Great Continental Railway Journeys",
    "regista": "Alison Kreps",
    "tipologia": "serie",
    "generi": [
      "Travel"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/b01rdqn7",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 26,
    "nome": "Waterloo Road",
    "regista": "Maureen Chadwick",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "https://www.bbc.co.uk/programmes/b006t1p7",
    "anno": 2006,
    "lingua": "English",
    "trailer": "dc3EOqyXzvo"
  },
  {
    "id": 27,
    "nome": "Reno 911!",
    "regista": "Thomas Lennon",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Action",
      "Crime"
    ],
    "piattaforma": "Quibi",
    "url": "https://www.tvmaze.com/shows/935/reno-911",
    "anno": 2003,
    "lingua": "English"
  },
  {
    "id": 28,
    "nome": "Silent Witness",
    "regista": "Nigel McCrery",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/b007y6k8",
    "anno": 1996,
    "lingua": "English",
    "trailer": "a5zgExWgF10"
  },
  {
    "id": 29,
    "nome": "The Real World",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "Facebook Watch",
    "url": "https://www.tvmaze.com/shows/991/the-real-world",
    "anno": 1992,
    "lingua": "English",
    "trailer": "0mh-Emf1JPI"
  },
  {
    "id": 30,
    "nome": "Halo 4: Forward Unto Dawn",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Science-Fiction"
    ],
    "piattaforma": "Machinima",
    "url": "https://www.tvmaze.com/shows/1017/halo-4-forward-unto-dawn",
    "anno": 2012,
    "lingua": "English",
    "trailer": "4nE-7mybU1s"
  },
  {
    "id": 31,
    "nome": "Top of the Lake",
    "regista": "Jane Campion",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime",
      "Mystery"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/p057mh5s",
    "anno": 2013,
    "lingua": "English",
    "trailer": "6GqxlmvOEcE"
  },
  {
    "id": 32,
    "nome": "Mad About You",
    "regista": "Helen Hunt",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Romance"
    ],
    "piattaforma": "Spectrum Originals",
    "url": "https://spectrumoriginals.com/madaboutyou/",
    "anno": 1992,
    "lingua": "English"
  },
  {
    "id": 33,
    "nome": "Becoming Human",
    "regista": "Toby Whithouse",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Horror",
      "Supernatural"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/blogs/becominghuman",
    "anno": 2011,
    "lingua": "English"
  },
  {
    "id": 34,
    "nome": "Party Down",
    "regista": "Paul Rudd",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Lionsgate+",
    "url": "https://www.starz.com/us/en/series/party-down/2011",
    "anno": 2009,
    "lingua": "English",
    "trailer": "FT2DOz2McW8"
  },
  {
    "id": 35,
    "nome": "Cleaners",
    "regista": "Paul Leyden",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Crime",
      "Thriller"
    ],
    "piattaforma": "Crackle",
    "url": "https://www.crackle.com/watch/55e83bf5-adea-4ba1-955e-c501bb8baaff/cleaners",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 36,
    "nome": "Bosch",
    "regista": "Titus Welliver",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime",
      "Mystery"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.com/dp/B00I3MQNWG/",
    "anno": 2015,
    "lingua": "English",
    "trailer": "vuVAP_4TQEY"
  },
  {
    "id": 37,
    "nome": "Nieuwe Buren",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "Videoland",
    "url": "https://www.videoland.com/series/416/nieuwe-buren",
    "anno": 2014,
    "lingua": "Dutch",
    "trailer": "e52vwj95nco"
  },
  {
    "id": 38,
    "nome": "Powers",
    "regista": "Allison Moore",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Action",
      "Science-Fiction"
    ],
    "piattaforma": "PlayStation Network",
    "url": "http://www.playstation.com/en-us/explore/playstation-plus/powers/",
    "anno": 2015,
    "lingua": "English",
    "trailer": "e1yNhPGrOFY"
  },
  {
    "id": 39,
    "nome": "Fortitude",
    "regista": "Simon Donald",
    "tipologia": "serie",
    "generi": [
      "Science-Fiction",
      "Thriller",
      "Mystery"
    ],
    "piattaforma": "Now",
    "url": "https://www.sky.com/watch/channel/sky-atlantic/fortitude",
    "anno": 2015,
    "lingua": "English",
    "trailer": "egy3n-7DQAU"
  },
  {
    "id": 40,
    "nome": "Betas",
    "regista": "Evan Endicott",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Prime Video",
    "url": "http://www.amazon.com/betas",
    "anno": 2013,
    "lingua": "English",
    "trailer": "X89Oteb3kWw"
  },
  {
    "id": 41,
    "nome": "The Booth at the End",
    "regista": "Christopher Kubasik",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Mystery"
    ],
    "piattaforma": "Citytv.com",
    "url": "https://www.tvmaze.com/shows/1410/the-booth-at-the-end",
    "anno": 2010,
    "lingua": "English",
    "trailer": "hLyzvc8QHL0"
  },
  {
    "id": 42,
    "nome": "Grantchester",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime",
      "Mystery"
    ],
    "piattaforma": "PBS Passport",
    "url": "https://www.pbs.org/wgbh/masterpiece/shows/grantchester/",
    "anno": 2014,
    "lingua": "English",
    "trailer": "XD31kh_HBkk"
  },
  {
    "id": 43,
    "nome": "UFC Fight Night",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "ESPN+",
    "url": "http://www.ufc.com/",
    "anno": 2005,
    "lingua": "English"
  },
  {
    "id": 44,
    "nome": "Mozart in the Jungle",
    "regista": "Jason Schwartzman",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Music"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.com/Mozart-Jungle-Season-1/dp/B00I3MNGCG",
    "anno": 2014,
    "lingua": "English",
    "trailer": "GsQ4gToL2aw"
  },
  {
    "id": 45,
    "nome": "My City's Just Not That Into Me",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "FYI",
    "url": "https://www.tvmaze.com/shows/1622/my-citys-just-not-that-into-me",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 46,
    "nome": "K.C. Undercover",
    "regista": "Corinne Marshall",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Action",
      "Family"
    ],
    "piattaforma": "DisneyNOW",
    "url": "https://www.disneychannel.disney.com/kc-undercover",
    "anno": 2015,
    "lingua": "English",
    "trailer": "_4tynKL-zyM"
  },
  {
    "id": 47,
    "nome": "Heroes of Aviation",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Prime Video",
    "url": "https://www.tvmaze.com/shows/1777/heroes-of-aviation",
    "anno": 2006,
    "lingua": "English"
  },
  {
    "id": 48,
    "nome": "Zwarte Tulp",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Mystery"
    ],
    "piattaforma": "Videoland",
    "url": "http://zwartetulp.videoland.com/",
    "anno": 2015,
    "lingua": "Dutch"
  },
  {
    "id": 49,
    "nome": "Other Space",
    "regista": "Paul Feig",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Adventure",
      "Science-Fiction"
    ],
    "piattaforma": "Yahoo! View",
    "url": "https://www.tvmaze.com/shows/1796/other-space",
    "anno": 2015,
    "lingua": "English",
    "trailer": "MZjwJ0Pu4m8"
  },
  {
    "id": 50,
    "nome": "The Man in the High Castle",
    "regista": "Erin Smith",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Science-Fiction",
      "Thriller"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.com/gp/product/B00RSGFRY8",
    "anno": 2015,
    "lingua": "English",
    "trailer": "4lGH1Iu74L4"
  },
  {
    "id": 51,
    "nome": "Fear the Walking Dead",
    "regista": "Ryan Scott",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Action",
      "Horror"
    ],
    "piattaforma": "AMC+",
    "url": "https://www.amc.com/shows/fear-the-walking-dead--1002242",
    "anno": 2015,
    "lingua": "English",
    "trailer": "WDxew5SguVw"
  },
  {
    "id": 52,
    "nome": "The Expanse",
    "regista": "Steven Strait",
    "tipologia": "serie",
    "generi": [
      "Science-Fiction",
      "Thriller",
      "Mystery"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.com/dp/B07YL9WK1S/",
    "anno": 2015,
    "lingua": "English",
    "trailer": "M0QwBp_da28"
  },
  {
    "id": 53,
    "nome": "Husbands",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy"
    ],
    "piattaforma": "CW Seed",
    "url": "http://www.cwseed.com/shows/husbands/",
    "anno": 2011,
    "lingua": "English"
  },
  {
    "id": 54,
    "nome": "The Tunnel",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime",
      "Thriller"
    ],
    "piattaforma": "Sky Go",
    "url": "https://www.sky.com/watch/channel/sky-atlantic/the-tunnel-sabotage",
    "anno": 2013,
    "lingua": "English",
    "trailer": "rpm2Al5QF1k"
  },
  {
    "id": 55,
    "nome": "Deutschland",
    "regista": "Anna Winger",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Action",
      "Thriller"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.de/gp/video/detail/B08HRDMVPW/",
    "anno": 2015,
    "lingua": "German",
    "trailer": "y3e_k9unJ5c"
  },
  {
    "id": 56,
    "nome": "Burning Love",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Romance"
    ],
    "piattaforma": "Yahoo! View",
    "url": "https://www.tvmaze.com/shows/2080/burning-love",
    "anno": 2013,
    "lingua": "English",
    "trailer": "gx03b48L_5k"
  },
  {
    "id": 57,
    "nome": "Famous in Love",
    "regista": "I. Marlene King",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Romance"
    ],
    "piattaforma": "Freeform.com",
    "url": "http://freeform.go.com/shows/famous-in-love",
    "anno": 2017,
    "lingua": "English",
    "trailer": "pa0_EIlx4nk"
  },
  {
    "id": 58,
    "nome": "Star Trek Continues",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Adventure",
      "Science-Fiction"
    ],
    "piattaforma": "startrekcontinues.com",
    "url": "http://www.startrekcontinues.com/",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 59,
    "nome": "The WWE List",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "WWE Network",
    "url": "http://www.wwe.com/inside/networkschedule",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 60,
    "nome": "Bringing Up Bates",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Family"
    ],
    "piattaforma": "Tubi",
    "url": "https://tubitv.com/series/3842/bringing-up-bates",
    "anno": 2015,
    "lingua": "English",
    "trailer": "LgpV_1I5FrE"
  },
  {
    "id": 61,
    "nome": "Depois do Adeus",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "RTP1",
    "url": "https://www.tvmaze.com/shows/2272/depois-do-adeus",
    "anno": 2013,
    "lingua": "Portuguese"
  },
  {
    "id": 62,
    "nome": "The Night Manager",
    "regista": "Matthew Patnick",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Thriller",
      "Espionage"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "https://www.bbc.co.uk/programmes/p0fty7vj",
    "anno": 2016,
    "lingua": "English",
    "trailer": "g-ZcaKdvML8"
  },
  {
    "id": 63,
    "nome": "WWE Swerved",
    "regista": "Jeff Tremaine",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Sports"
    ],
    "piattaforma": "WWE Network",
    "url": "http://www.wwe.com/videos/swerved-premieres-this-june-on-the-award-winning-wwe-network-27404821",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 64,
    "nome": "Us",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Romance"
    ],
    "piattaforma": "Vimeo",
    "url": "http://ustheseries.com",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 65,
    "nome": "Watt's World",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Travel Channel",
    "url": "http://www.travelchannel.com/shows/watts-world",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 66,
    "nome": "Mission: 4Count",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "TeenNick",
    "url": "http://www.nickcannon.com/news/4count-star-new-ytv-series-mission-4count",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 67,
    "nome": "Hand of God",
    "regista": "Ben Watkins",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime"
    ],
    "piattaforma": "Prime Video",
    "url": "http://www.amazon.com/Hand-Of-God-HD/dp/B00MR9UY8A",
    "anno": 2014,
    "lingua": "English",
    "trailer": "bxBWDP5mB5g"
  },
  {
    "id": 68,
    "nome": "Good Girls Revolt",
    "regista": "Bronwyn Garrity",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.com/Good-Girls-Revolt/dp/B017AOY4WS",
    "anno": 2015,
    "lingua": "English",
    "trailer": "PDw44D27K2A"
  },
  {
    "id": 69,
    "nome": "WWE Tough Talk",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Sports"
    ],
    "piattaforma": "WWE Network",
    "url": "http://www.wwe.com/inside/networkschedule",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 70,
    "nome": "WWE Quick Hits",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Sports"
    ],
    "piattaforma": "WWE Network",
    "url": "https://www.tvmaze.com/shows/2617/wwe-quick-hits",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 71,
    "nome": "WWE Unfiltered with Renee Young",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Sports"
    ],
    "piattaforma": "WWE Network",
    "url": "http://www.wwe.com/inside/networkschedule",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 72,
    "nome": "Verses and Flow",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "TV One",
    "url": "http://tvone.tv/category/shows/verses-and-flow/",
    "anno": 2011,
    "lingua": "English"
  },
  {
    "id": 73,
    "nome": "Park Bench with Steve Buscemi",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "AOL On",
    "url": "http://on.aol.com/show/park-bench-518173474.120/518348437",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 74,
    "nome": "Up from Slavery",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "History"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.tvmaze.com/shows/2663/up-from-slavery",
    "anno": 2011,
    "lingua": "English"
  },
  {
    "id": 75,
    "nome": "Uncle",
    "regista": "Faiza Hosenie",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "BBC Three",
    "url": "http://www.bbc.co.uk/programmes/b052ql4f",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 76,
    "nome": "Sneaky Pete",
    "regista": "Mary Rohlich",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime"
    ],
    "piattaforma": "Prime Video",
    "url": "http://www.amazon.com/Sneaky-Pete-Season-1/dp/B013488XFS",
    "anno": 2015,
    "lingua": "English",
    "trailer": "KCM-I4j-Rv4"
  },
  {
    "id": 77,
    "nome": "Casanova",
    "regista": "Stuart Zicherman",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Romance"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.com/gp/video/detail/B01347T9O8",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 78,
    "nome": "WWE Culture Shock with Corey Graves",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Travel"
    ],
    "piattaforma": "WWE Network",
    "url": "https://www.tvmaze.com/shows/2715/wwe-culture-shock-with-corey-graves",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 79,
    "nome": "Thirteen",
    "regista": "Marnie Dickens",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Thriller",
      "Mystery"
    ],
    "piattaforma": "BBC Three",
    "url": "http://www.bbc.co.uk/programmes/p03kbqgf",
    "anno": 2016,
    "lingua": "English",
    "trailer": "1oYf2n-acIA"
  },
  {
    "id": 80,
    "nome": "The Art of More",
    "regista": "Chuck Rose",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "Crackle",
    "url": "https://www.tvmaze.com/shows/2742/the-art-of-more",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 81,
    "nome": "SuperMansion",
    "regista": "Matthew Senreich",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Action",
      "Science-Fiction"
    ],
    "piattaforma": "Crackle",
    "url": "http://www.crackle.com/c/supermansion",
    "anno": 2015,
    "lingua": "English",
    "trailer": "faJaL8XMhBM"
  },
  {
    "id": 82,
    "nome": "Vixen",
    "regista": "James Tucker",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Fantasy",
      "Science-Fiction"
    ],
    "piattaforma": "CW Seed",
    "url": "https://www.tvmaze.com/shows/2752/vixen",
    "anno": 2015,
    "lingua": "English",
    "trailer": "HRbPGJ_pxPo"
  },
  {
    "id": 83,
    "nome": "Wishenpoof",
    "regista": "Angela Santomero",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Children",
      "Fantasy"
    ],
    "piattaforma": "Prime Video",
    "url": "http://www.amazon.com/Welcome-to-Wish-World-HD/dp/B00I3MOP3A",
    "anno": 2014,
    "lingua": "English",
    "trailer": "d971-CNiNXE"
  },
  {
    "id": 84,
    "nome": "The Cyanide & Happiness Show",
    "regista": "Philip DeFranco",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "VRV Select",
    "url": "https://vrv.co/series/G6P8Z1G56/The-Cyanide-Happiness-Show",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 85,
    "nome": "WWE Premium Live Events",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "ESPN+",
    "url": "http://www.wwe.com/events",
    "anno": 1985,
    "lingua": "English"
  },
  {
    "id": 86,
    "nome": "Alan Davies: As Yet Untitled",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "U",
    "url": "http://dave.uktv.co.uk/shows/alan-davies-as-yet-untitled/",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 87,
    "nome": "Dave Gorman: Modern Life is Goodish",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "U",
    "url": "http://dave.uktv.co.uk/shows/dave-gormans-modern-life-is-goodish/",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 88,
    "nome": "WWE Table for 3",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Food",
      "Sports"
    ],
    "piattaforma": "WWE Network",
    "url": "https://www.wwe.com/shows/table-3",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 89,
    "nome": "Puffin Rock",
    "regista": "Lily Bernard",
    "tipologia": "serie",
    "generi": [
      "Children"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "https://www.bbc.co.uk/cbeebies/shows/puffin-rock",
    "anno": 2015,
    "lingua": "English",
    "trailer": "IVPFZvf9EYc"
  },
  {
    "id": 90,
    "nome": "Goliath",
    "regista": "David E. Kelley",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime",
      "Legal"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.com/Goliath-Season-1/dp/B01J4SRJFW",
    "anno": 2016,
    "lingua": "English",
    "trailer": "3rhynm3kk18"
  },
  {
    "id": 91,
    "nome": "Skee TV",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Music"
    ],
    "piattaforma": "FUSE TV",
    "url": "http://www.fuse.tv/shows/skee-tv",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 92,
    "nome": "VideoFashion Style",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Ovation",
    "url": "http://www.ovationtv.com/series/videofashion-style-volume-i/the-met-express/TVZ3-1R-GUS9/",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 93,
    "nome": "Making a Scene with James Franco",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "AOL On",
    "url": "https://www.aol.com/video/show/making-a-scene/SHW518308302/",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 94,
    "nome": "Red Oaks",
    "regista": "Gregory Jacobs",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Sports"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.com/gp/video/detail/B00MR9VDDA/",
    "anno": 2014,
    "lingua": "English",
    "trailer": "OcGIvQJhbSY"
  },
  {
    "id": 95,
    "nome": "We Have Issues",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "E!",
    "url": "https://www.tvmaze.com/shows/3119/we-have-issues",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 96,
    "nome": "Doctor Foster",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Medical"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/b094m5t9",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 97,
    "nome": "Father Brown",
    "regista": "Ceri Meyrick",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/b03pmw4m",
    "anno": 2013,
    "lingua": "English",
    "trailer": "0zW6fjkoSe4"
  },
  {
    "id": 98,
    "nome": "Heartland",
    "regista": "Dean Bennett",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Family"
    ],
    "piattaforma": "CBC Gem",
    "url": "https://gem.cbc.ca/heartland/s18e05?cmp=DM_CM_HeartlandLanding",
    "anno": 2007,
    "lingua": "English",
    "trailer": "xQ8WNamPluM"
  },
  {
    "id": 99,
    "nome": "WWE Breaking Ground",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Sports"
    ],
    "piattaforma": "WWE Network",
    "url": "http://www.wwe.com/inside/networkschedule",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 100,
    "nome": "Hetty Feather",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Children"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/cbbc/shows/hetty-feather",
    "anno": 2015,
    "lingua": "English",
    "trailer": "zT4ExyX9ilg"
  },
  {
    "id": 101,
    "nome": "Unforgotten",
    "regista": "Carmel Maloney",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime"
    ],
    "piattaforma": "ITVX",
    "url": "http://www.itv.com/hub/unforgotten/2a3372",
    "anno": 2015,
    "lingua": "English",
    "trailer": "FlatYb2vrLE"
  },
  {
    "id": 102,
    "nome": "Мажор",
    "regista": "Александра Ремизова",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime"
    ],
    "piattaforma": "КиноПоиск",
    "url": "https://kino.1tv.ru/serials/mazhor-tretiy-sezon",
    "anno": 2014,
    "lingua": "Russian"
  },
  {
    "id": 103,
    "nome": "Play It Again, Dick",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "CW Seed",
    "url": "https://www.tvmaze.com/shows/3396/play-it-again-dick",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 104,
    "nome": "Sequestered",
    "regista": "Aaron Tracy",
    "tipologia": "serie",
    "generi": [
      "Crime",
      "Thriller",
      "Legal"
    ],
    "piattaforma": "Crackle",
    "url": "https://www.tvmaze.com/shows/3401/sequestered",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 105,
    "nome": "This is Not Happening",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "CC: Studios",
    "url": "http://www.cc.com/shows/this-is-not-happening",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 106,
    "nome": "Great British Menu",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Food"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/b0071y6r",
    "anno": 2006,
    "lingua": "English",
    "trailer": "KJrzVD_x0wQ"
  },
  {
    "id": 107,
    "nome": "Grand Designs Australia",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "ABC iview",
    "url": "https://iview.abc.net.au/show/grand-designs-australia",
    "anno": 2010,
    "lingua": "English",
    "trailer": "nliv3t0pgrQ"
  },
  {
    "id": 108,
    "nome": "Sin City Saints",
    "regista": "Bryan Gordon",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Yahoo! View",
    "url": "https://screen.yahoo.com/sin-city-saints/",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 109,
    "nome": "Backpackers",
    "regista": "Teresa M. Ho",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "CW Seed",
    "url": "https://www.tvmaze.com/shows/3497/backpackers",
    "anno": 2013,
    "lingua": "English",
    "trailer": "2U8ocHN34mQ"
  },
  {
    "id": 110,
    "nome": "Alt for Norge",
    "regista": "Kristian Hagerup",
    "tipologia": "serie",
    "generi": [
      "Adventure",
      "Family",
      "Travel"
    ],
    "piattaforma": "HBO Max",
    "url": "https://play.max.com/show/2f22c9ea-d128-454d-96da-593b78728072",
    "anno": 2010,
    "lingua": "Norwegian"
  },
  {
    "id": 111,
    "nome": "Billions",
    "regista": "Heidi Schreck",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime"
    ],
    "piattaforma": "Showtime on Demand",
    "url": "http://www.sho.com/sho/billions/home",
    "anno": 2016,
    "lingua": "English",
    "trailer": "ZNJFwIHpTtU"
  },
  {
    "id": 112,
    "nome": "Jack Irish",
    "regista": "Ian Collie",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime"
    ],
    "piattaforma": "ABC iview",
    "url": "https://iview.abc.net.au/show/jack-irish",
    "anno": 2012,
    "lingua": "English",
    "trailer": "8LNOfnz1wh8"
  },
  {
    "id": 113,
    "nome": "Funny or Die's Billy on the Street",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Funny or Die",
    "url": "https://www.funnyordie.com/authors/billy-on-the-street",
    "anno": 2011,
    "lingua": "English"
  },
  {
    "id": 114,
    "nome": "Murder in Successville",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Mystery"
    ],
    "piattaforma": "BBC Three",
    "url": "http://www.bbc.co.uk/programmes/b07h1mnp",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 115,
    "nome": "Con Man",
    "regista": "Alan Tudyk",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Comic-Con HQ",
    "url": "http://conmantheseries.com/",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 116,
    "nome": "100 Code",
    "regista": "Robert Moresco",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime",
      "Mystery"
    ],
    "piattaforma": "HBO Nordic",
    "url": "https://www.tvmaze.com/shows/3953/100-code",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 117,
    "nome": "Ikke gjør dette hjemme",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "NRK TV",
    "url": "https://tv.nrk.no/serie/ikke-gjoer-dette-hjemme",
    "anno": 2011,
    "lingua": "Norwegian"
  },
  {
    "id": 118,
    "nome": "Okkupert",
    "regista": "Jo Nesbø",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Thriller"
    ],
    "piattaforma": "Viaplay",
    "url": "https://viaplay.no/serier/okkupert",
    "anno": 2015,
    "lingua": "Norwegian",
    "trailer": "yfqRRHaFyJg"
  },
  {
    "id": 119,
    "nome": "Cuckoo",
    "regista": "Emma Lawson",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "BBC Three",
    "url": "http://www.bbc.co.uk/programmes/b04d72n6",
    "anno": 2012,
    "lingua": "English",
    "trailer": "ReDoXTW41fk"
  },
  {
    "id": 120,
    "nome": "Web of Lies",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "discovery+",
    "url": "https://www.investigationdiscovery.com/tv-shows/web-of-lies/",
    "anno": 2014,
    "lingua": "English",
    "trailer": "tzeP9TznzNU"
  },
  {
    "id": 121,
    "nome": "Legends with JBL",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Sports"
    ],
    "piattaforma": "WWE Network",
    "url": "http://www.wwe.com/inside/networkschedule",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 122,
    "nome": "The Next Step",
    "regista": "Mark Reid",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Family"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "https://www.bbc.co.uk/iplayer/episodes/b05qvqn5/the-next-step?seriesId=m001y512",
    "anno": 2013,
    "lingua": "English",
    "trailer": "HPpIgeSPxtU"
  },
  {
    "id": 123,
    "nome": "RWBY",
    "regista": "Monty Oum",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Adventure",
      "Anime",
      "Science-Fiction"
    ],
    "piattaforma": "Crunchyroll",
    "url": "https://roosterteeth.com/series/rwby",
    "anno": 2013,
    "lingua": "English",
    "trailer": "2jDTgpOtRDM"
  },
  {
    "id": 124,
    "nome": "Chosen",
    "regista": "Amy Kim",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Action",
      "Thriller"
    ],
    "piattaforma": "Crackle",
    "url": "https://www.tvmaze.com/shows/4104/chosen",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 125,
    "nome": "Coronation Street",
    "regista": "Tony Warren",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "ITVX",
    "url": "https://www.itv.com/watch/coronation-street/1a0694",
    "anno": 1960,
    "lingua": "English"
  },
  {
    "id": 126,
    "nome": "TableTop",
    "regista": "Felicia Day",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "http://geekandsundry.com/shows/tabletop/",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 127,
    "nome": "The Guild",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Fantasy"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/4171/the-guild",
    "anno": 2007,
    "lingua": "English"
  },
  {
    "id": 128,
    "nome": "Co-Optitude",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/4173/co-optitude",
    "anno": 2013,
    "lingua": "English",
    "trailer": "fxBDG1LOBtQ"
  },
  {
    "id": 129,
    "nome": "The Brokenwood Mysteries",
    "regista": "Sally Campbell",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime",
      "Mystery"
    ],
    "piattaforma": "Acorn TV",
    "url": "https://acorn.tv/brokenwoodmysteries",
    "anno": 2014,
    "lingua": "English",
    "trailer": "NnIS2AJSUco"
  },
  {
    "id": 130,
    "nome": "Junior Doctors",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Medical"
    ],
    "piattaforma": "BBC Three",
    "url": "https://www.bbc.co.uk/programmes/b013fdbd",
    "anno": 2011,
    "lingua": "English"
  },
  {
    "id": 131,
    "nome": "Cztery poziomo",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Canal+ Premium",
    "url": "https://www.tvmaze.com/shows/4522/cztery-poziomo",
    "anno": 2007,
    "lingua": "Polish"
  },
  {
    "id": 132,
    "nome": "Stone Cold Podcast Live",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Sports"
    ],
    "piattaforma": "WWE Network",
    "url": "http://network.wwe.com/shows/original/stone-cold-podcast",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 133,
    "nome": "Stacey Dooley",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "BBC iPlayer",
    "url": "https://www.bbc.co.uk/programmes/b048vy8l",
    "anno": 2009,
    "lingua": "English",
    "trailer": "wZgAeDTdKbw"
  },
  {
    "id": 134,
    "nome": "Solsidan",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "TV4 Play",
    "url": "http://www.tv4.se/solsidan",
    "anno": 2010,
    "lingua": "Swedish"
  },
  {
    "id": 135,
    "nome": "Gortimer Gibbon's Life on Normal Street",
    "regista": "Richard G. King",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Mystery",
      "Supernatural"
    ],
    "piattaforma": "Prime Video",
    "url": "http://www.amazon.com/gp/video/detail/B00I3MPPDY/",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 136,
    "nome": "Street Fighter: Assassin's Fist",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Action",
      "Adventure"
    ],
    "piattaforma": "Machinima",
    "url": "http://www.streetfighteraf.com",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 137,
    "nome": "The Rebels",
    "regista": "Jeremy Garelick",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Sports"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.com/gp/video/detail/B00I3MOG6G?ie=UTF8&*Version*=1&*entries*=0",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 138,
    "nome": "Zombieland",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Adventure",
      "Horror"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.tvmaze.com/shows/4894/zombieland",
    "anno": 2013,
    "lingua": "English",
    "trailer": "DsZ4zKGPsEQ"
  },
  {
    "id": 139,
    "nome": "Pioneer One",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Science-Fiction"
    ],
    "piattaforma": "Pioneer One TV",
    "url": "http://www.pioneerone.tv",
    "anno": 2010,
    "lingua": "English",
    "trailer": "icLQqVDk86Y"
  },
  {
    "id": 140,
    "nome": "Salatut Elämät",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "C More Finland",
    "url": "http://www.mtv.fi/salatutelamat",
    "anno": 1999,
    "lingua": "Finnish"
  },
  {
    "id": 141,
    "nome": "The Trip",
    "regista": "Andrew Eaton",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Food",
      "Travel"
    ],
    "piattaforma": "Now",
    "url": "https://www.sky.com/watch/the-trip",
    "anno": 2010,
    "lingua": "English",
    "trailer": "K9bPJmy68Rs"
  },
  {
    "id": 142,
    "nome": "Tom Clancy's Jack Ryan",
    "regista": "Carlton Cuse",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Action",
      "Espionage"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.com/dp/B07DLDLD8F",
    "anno": 2018,
    "lingua": "English",
    "trailer": "hzOLEPZB5QE"
  },
  {
    "id": 143,
    "nome": "The Kids in the Hall",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.tvmaze.com/shows/5112/the-kids-in-the-hall",
    "anno": 1988,
    "lingua": "English"
  },
  {
    "id": 144,
    "nome": "Bravest Warriors",
    "regista": "Pendleton Ward",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Action",
      "Adventure"
    ],
    "piattaforma": "VRV Select",
    "url": "https://vrv.co/series/GYP8VJJQY/Bravest-Warriors",
    "anno": 2012,
    "lingua": "English",
    "trailer": "aDQeFqVv_b0"
  },
  {
    "id": 145,
    "nome": "Aim High",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Adventure",
      "Thriller"
    ],
    "piattaforma": "YouTube",
    "url": "http://www.youtube.com/playlist?list=PL_AYqxzHii9je5jUDeES0HkiqnEJl2tyz",
    "anno": 2011,
    "lingua": "English"
  },
  {
    "id": 146,
    "nome": "Lenore, the Cute Little Dead Girl",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Fantasy",
      "Horror"
    ],
    "piattaforma": "Sony Entertainment",
    "url": "https://www.tvmaze.com/shows/5259/lenore-the-cute-little-dead-girl",
    "anno": 2001,
    "lingua": "English"
  },
  {
    "id": 147,
    "nome": "Bishoujo Senshi Sailor Moon Crystal",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Action",
      "Adventure",
      "Anime"
    ],
    "piattaforma": "Niconico",
    "url": "http://sailormoon-official.com/animation/1_2/",
    "anno": 2014,
    "lingua": "Japanese",
    "trailer": "eUiewJt80eQ"
  },
  {
    "id": 148,
    "nome": "Stuck in the Middle",
    "regista": "Alison Brown",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Family"
    ],
    "piattaforma": "DisneyNOW",
    "url": "http://watchdisneychannel.go.com/stuck-in-the-middle",
    "anno": 2016,
    "lingua": "English",
    "trailer": "VcKt3t_Vi5M"
  },
  {
    "id": 149,
    "nome": "Asian Provocateur",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Travel"
    ],
    "piattaforma": "BBC Three",
    "url": "http://www.bbc.co.uk/programmes/b06g6d6m",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 150,
    "nome": "Bee and PuppyCat",
    "regista": "Kevin Kolde",
    "tipologia": "serie",
    "generi": [
      "Anime",
      "Fantasy",
      "Science-Fiction"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/playlist?list=PL2DcNkn8HAwQLcXTiDB876bU13hT0OhsZ",
    "anno": 2013,
    "lingua": "English",
    "trailer": "3XGpnZ-Gwls"
  },
  {
    "id": 151,
    "nome": "Doc McStuffins",
    "regista": "Chris Nee",
    "tipologia": "serie",
    "generi": [
      "Children"
    ],
    "piattaforma": "DisneyNOW",
    "url": "https://disneynow.com/shows/doc-mcstuffins",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 152,
    "nome": "Neighbours",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.co.uk/gp/video/detail/B0C6X5F8C8/ref=atv_dp_season_select_s2023",
    "anno": 1985,
    "lingua": "English"
  },
  {
    "id": 153,
    "nome": "Ballada o Januszku",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "TVP1",
    "url": "https://www.tvmaze.com/shows/5532/ballada-o-januszku",
    "anno": 1988,
    "lingua": "Polish"
  },
  {
    "id": 154,
    "nome": "Hunting Season",
    "regista": "Jon Marcus",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Vimeo",
    "url": "https://www.tvmaze.com/shows/5544/hunting-season",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 155,
    "nome": "WWE Rivalries",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Sports"
    ],
    "piattaforma": "WWE Network",
    "url": "https://watch.wwe.com/original/Rivalries-11256",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 156,
    "nome": "Dom niespokojnej starości",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "TVP1",
    "url": "https://www.tvmaze.com/shows/5552/dom-niespokojnej-starosci",
    "anno": 2010,
    "lingua": "Polish"
  },
  {
    "id": 157,
    "nome": "Dom nad rozlewiskiem",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy"
    ],
    "piattaforma": "TVP1",
    "url": "https://www.tvmaze.com/shows/5553/dom-nad-rozlewiskiem",
    "anno": 2009,
    "lingua": "Polish"
  },
  {
    "id": 158,
    "nome": "Cisza nad rozlewiskiem",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "TVP1",
    "url": "https://www.tvmaze.com/shows/5556/cisza-nad-rozlewiskiem",
    "anno": 2014,
    "lingua": "Polish"
  },
  {
    "id": 159,
    "nome": "Hotel pod żyrafą i nosorożcem",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "TVP1",
    "url": "https://www.tvmaze.com/shows/5643/hotel-pod-zyrafa-i-nosorozcem",
    "anno": 2008,
    "lingua": "Polish"
  },
  {
    "id": 160,
    "nome": "Great British Railway Journeys",
    "regista": "Alison Kreps",
    "tipologia": "serie",
    "generi": [
      "Travel"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/b00xgqxy",
    "anno": 2010,
    "lingua": "English"
  },
  {
    "id": 161,
    "nome": "Gyertek át!",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "RTL+",
    "url": "http://rtl.hu/rtlklub/gyertekat",
    "anno": 2015,
    "lingua": "Hungarian"
  },
  {
    "id": 162,
    "nome": "Between Two Ferns with Zach Galifianakis",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Funny or Die",
    "url": "https://www.tvmaze.com/shows/5704/between-two-ferns-with-zach-galifianakis",
    "anno": 2008,
    "lingua": "English"
  },
  {
    "id": 163,
    "nome": "Toe-to-Toe Tuesdays",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Fox Sports 1",
    "url": "https://www.tvmaze.com/shows/5758/toe-to-toe-tuesdays",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 164,
    "nome": "Noble, My Love",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Romance"
    ],
    "piattaforma": "Naver TV",
    "url": "http://tvcast.naver.com/noblemylove",
    "anno": 2015,
    "lingua": "Korean"
  },
  {
    "id": 165,
    "nome": "Mad Dogs",
    "regista": "Danielle Weinstock",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Crime"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.com/dp/B00RSGHX3Q/",
    "anno": 2015,
    "lingua": "English",
    "trailer": "nY4ICH4VYbo"
  },
  {
    "id": 166,
    "nome": "Nad rozlewiskiem",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "TVP1",
    "url": "https://www.tvmaze.com/shows/5929/nad-rozlewiskiem",
    "anno": 2012,
    "lingua": "Polish"
  },
  {
    "id": 167,
    "nome": "Marzenia do spełnienia",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "TVP1",
    "url": "https://www.tvmaze.com/shows/5930/marzenia-do-spelnienia",
    "anno": 0,
    "lingua": "Polish"
  },
  {
    "id": 168,
    "nome": "Przepis na życie",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "TVN",
    "url": "https://www.tvmaze.com/shows/5974/przepis-na-zycie",
    "anno": 2011,
    "lingua": "Polish"
  },
  {
    "id": 169,
    "nome": "Tornado Chasers",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "TVNweather",
    "url": "https://tvnweather.com/ondemand",
    "anno": 2012,
    "lingua": "English",
    "trailer": "bCXkGsnkhoY"
  },
  {
    "id": 170,
    "nome": "Victoria's Secret Fashion Show",
    "regista": "Katy Mullan",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.com/Victorias-Secret-Fashion-Show-2024/dp/B0BDWBPBP9",
    "anno": 1999,
    "lingua": "English"
  },
  {
    "id": 171,
    "nome": "Przeprowadzki",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "TVP1",
    "url": "https://www.tvmaze.com/shows/6039/przeprowadzki",
    "anno": 2001,
    "lingua": "Polish"
  },
  {
    "id": 172,
    "nome": "Sama słodycz",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "TVN",
    "url": "https://www.tvmaze.com/shows/6052/sama-slodycz",
    "anno": 2014,
    "lingua": "Polish"
  },
  {
    "id": 173,
    "nome": "Siostry",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "TVP1",
    "url": "https://www.tvmaze.com/shows/6054/siostry",
    "anno": 2009,
    "lingua": "Polish"
  },
  {
    "id": 174,
    "nome": "Red vs. Blue",
    "regista": "Burnie Burns",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Action",
      "Adventure"
    ],
    "piattaforma": "YouTube",
    "url": "https://roosterteeth.com/series/red-vs-blue",
    "anno": 2003,
    "lingua": "English",
    "trailer": "22jw24SSc7g"
  },
  {
    "id": 175,
    "nome": "X-Ray and Vav",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "YouTube",
    "url": "http://roosterteeth.com/show/x-ray-and-vav",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 176,
    "nome": "Epic Rap Battles of History",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Music",
      "History"
    ],
    "piattaforma": "YouTube",
    "url": "http://www.epicrapbattlesofhistory.com/",
    "anno": 2010,
    "lingua": "English"
  },
  {
    "id": 177,
    "nome": "Rooster Teeth's On the Spot",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "http://roosterteeth.com/show/on-the-spot",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 178,
    "nome": "The Beauty Inside",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Fantasy",
      "Romance"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/playlist?list=PLdwmhvR9VsNXwzaSXxoXZRW6Q5h-UXFIF",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 179,
    "nome": "Simon's Cat",
    "regista": "Simon Tofield",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "YouTube",
    "url": "http://simonscat.com",
    "anno": 2008,
    "lingua": "English",
    "trailer": "jZsM6ExdDNU"
  },
  {
    "id": 180,
    "nome": "Rooster Teeth Podcast",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Rooster Teeth",
    "url": "https://roosterteeth.com/series/rt-podcast",
    "anno": 2008,
    "lingua": "English"
  },
  {
    "id": 181,
    "nome": "Rooster Teeth Animated Adventures",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Rooster Teeth",
    "url": "https://roosterteeth.com/series/rt-animated-adventures",
    "anno": 2011,
    "lingua": "English"
  },
  {
    "id": 182,
    "nome": "Kancelář Blaník",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Stream.cz",
    "url": "https://www.stream.cz/porady/blanik",
    "anno": 2014,
    "lingua": "Czech"
  },
  {
    "id": 183,
    "nome": "Маленькі гіганти",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "1+1",
    "url": "http://www.1plus1.ua/show/programy/malenki-giganti-484918.html",
    "anno": 2015,
    "lingua": "Ukrainian"
  },
  {
    "id": 184,
    "nome": "Armenia's Got Talent",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Music"
    ],
    "piattaforma": "Shant TV",
    "url": "https://www.tvmaze.com/shows/6196/armenias-got-talent",
    "anno": 2009,
    "lingua": "Armenian"
  },
  {
    "id": 185,
    "nome": "Le Visiteur du Futur",
    "regista": "François Descraques",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Science-Fiction"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/channel/UCDiYyE0L05ce_TxDvsUz1rg",
    "anno": 2009,
    "lingua": "French"
  },
  {
    "id": 186,
    "nome": "Kerči: Daḳarguli Gmirebi",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Action",
      "War"
    ],
    "piattaforma": "GDS TV",
    "url": "http://gdson.net/show/view/qerchi",
    "anno": 2015,
    "lingua": "Georgian"
  },
  {
    "id": 187,
    "nome": "Frikjent",
    "regista": "Peter Bose",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime"
    ],
    "piattaforma": "TV 2 Play",
    "url": "https://play.tv2.no/programmer/serier/frikjent/",
    "anno": 2015,
    "lingua": "Norwegian",
    "trailer": "OwFwowR0qfo"
  },
  {
    "id": 188,
    "nome": "Non uccidere",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime",
      "Mystery"
    ],
    "piattaforma": "RaiPlay",
    "url": "https://www.raiplay.it/programmi/nonuccidere/",
    "anno": 2015,
    "lingua": "Italian",
    "trailer": "F3j3yUnyL3g"
  },
  {
    "id": 189,
    "nome": "За живе!",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "СТБ",
    "url": "http://zazhyve.stb.ua/",
    "anno": 2015,
    "lingua": "Russian"
  },
  {
    "id": 190,
    "nome": "Real GOT7",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/6293/real-got7",
    "anno": 2014,
    "lingua": "Korean"
  },
  {
    "id": 191,
    "nome": "Titansgrave: The Ashes of Valkana",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Adventure",
      "Fantasy"
    ],
    "piattaforma": "YouTube",
    "url": "http://geekandsundry.com/shows/titansgrave/",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 192,
    "nome": "Чотири весілля",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Family"
    ],
    "piattaforma": "1+1",
    "url": "http://www.1plus1.ua/dyvitsya/programy/4-vesillya.html",
    "anno": 2011,
    "lingua": "Ukrainian"
  },
  {
    "id": 193,
    "nome": "Поверніть мені красу",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "1+1",
    "url": "http://www.1plus1.ua/show/programy/povernit-meni-krasu-361058.html",
    "anno": 2015,
    "lingua": "Ukrainian"
  },
  {
    "id": 194,
    "nome": "The Scene",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "YouTube",
    "url": "http://www.welcometothescene.com",
    "anno": 2004,
    "lingua": "English"
  },
  {
    "id": 195,
    "nome": "Pure Pwnage",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "YouTube",
    "url": "http://www.purepwnage.com",
    "anno": 2004,
    "lingua": "English"
  },
  {
    "id": 196,
    "nome": "True Trans",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "AOL On",
    "url": "http://on.aol.com/shows/true-trans-shw518250660",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 197,
    "nome": "Welcome to TEH Scene",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Sony Entertainment",
    "url": "https://www.tvmaze.com/shows/6387/welcome-to-teh-scene",
    "anno": 2005,
    "lingua": "English"
  },
  {
    "id": 198,
    "nome": "Pro at Cooking",
    "regista": "Dave/Dawei",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Food"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/playlist?list=PLA6A68FA924CE327C",
    "anno": 2007,
    "lingua": "English"
  },
  {
    "id": 199,
    "nome": "LOL",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "Blip",
    "url": "http://www.lolseries.com",
    "anno": 2008,
    "lingua": "English"
  },
  {
    "id": 200,
    "nome": "Nostalgia Critic",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "YouTube",
    "url": "http://channelawesome.com/",
    "anno": 2008,
    "lingua": "English"
  },
  {
    "id": 201,
    "nome": "Umbre",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime"
    ],
    "piattaforma": "HBO Go",
    "url": "http://www.hbo.ro/series/umbre",
    "anno": 2014,
    "lingua": "Romanian",
    "trailer": "bDHRZcVPJ8c"
  },
  {
    "id": 202,
    "nome": "Pimaszúr ottalszik",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "SuperTV2",
    "url": "http://supertv2.hu/musoraink/pimasz_ur_ottalszik/",
    "anno": 2013,
    "lingua": "Hungarian"
  },
  {
    "id": 203,
    "nome": "Магаззино",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Пятница",
    "url": "http://magazzino.friday.ru/",
    "anno": 2015,
    "lingua": "Russian"
  },
  {
    "id": 204,
    "nome": "Метод",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime",
      "Thriller"
    ],
    "piattaforma": "КиноПоиск",
    "url": "https://www.kinopoisk.ru/series/8140227/",
    "anno": 2015,
    "lingua": "Russian"
  },
  {
    "id": 205,
    "nome": "Życie nad rozlewiskiem",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "TVP1",
    "url": "https://www.tvmaze.com/shows/6530/zycie-nad-rozlewiskiem",
    "anno": 0,
    "lingua": "Polish"
  },
  {
    "id": 206,
    "nome": "I''s Pure",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Anime"
    ],
    "piattaforma": "VizAnime",
    "url": "https://www.tvmaze.com/shows/6566/is-pure",
    "anno": 2005,
    "lingua": "Japanese"
  },
  {
    "id": 207,
    "nome": "World's Most Dangerous Roads",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Travel"
    ],
    "piattaforma": "U",
    "url": "https://uktvplay.co.uk/shows/worlds-most-dangerous-roads/watch-online",
    "anno": 2011,
    "lingua": "English"
  },
  {
    "id": 208,
    "nome": "Supernatural: The Animation",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Anime",
      "Supernatural"
    ],
    "piattaforma": "Indipendente",
    "url": "https://www.tvmaze.com/shows/6578/supernatural-the-animation",
    "anno": 2011,
    "lingua": "Japanese",
    "trailer": "je8lQJ0GYKk"
  },
  {
    "id": 209,
    "nome": "Gayxample",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy"
    ],
    "piattaforma": "Vimeo",
    "url": "https://www.tvmaze.com/shows/6612/gayxample",
    "anno": 2011,
    "lingua": "English"
  },
  {
    "id": 210,
    "nome": "The Men in Blazers Show",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Sports"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.meninblazers.com/",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 211,
    "nome": "Brille",
    "regista": "Heidi Thaulow Harto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "discovery+",
    "url": "https://www.discoveryplus.com/no/show/brille",
    "anno": 2012,
    "lingua": "Norwegian"
  },
  {
    "id": 212,
    "nome": "The Emmy Awards",
    "regista": "Neil Patrick Harris",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Prime Video",
    "url": "https://www.emmys.com/",
    "anno": 1949,
    "lingua": "English"
  },
  {
    "id": 213,
    "nome": "Academy of Country Music Awards",
    "regista": "Barry Adelman",
    "tipologia": "serie",
    "generi": [
      "Music"
    ],
    "piattaforma": "Prime Video",
    "url": "http://www.acmcountry.com",
    "anno": 1966,
    "lingua": "English"
  },
  {
    "id": 214,
    "nome": "Secret City",
    "regista": "Joanna Werner",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Thriller"
    ],
    "piattaforma": "Foxtel Now",
    "url": "https://www.foxtel.com.au/watch/secret-city.html",
    "anno": 2016,
    "lingua": "English",
    "trailer": "o2R-DPhzfFY"
  },
  {
    "id": 215,
    "nome": "Elena of Avalor",
    "regista": "Craig Gerber",
    "tipologia": "serie",
    "generi": [
      "Adventure",
      "Family",
      "Fantasy"
    ],
    "piattaforma": "DisneyNOW",
    "url": "https://disneynow.com/shows/elena-of-avalor",
    "anno": 2016,
    "lingua": "English",
    "trailer": "cRpmMwQ0aR4"
  },
  {
    "id": 216,
    "nome": "The Lion Guard",
    "regista": "Ford Riley",
    "tipologia": "serie",
    "generi": [
      "Adventure",
      "Children"
    ],
    "piattaforma": "DisneyNOW",
    "url": "https://disneynow.com/shows/the-lion-guard",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 217,
    "nome": "The Living and the Dead",
    "regista": "Ashley Pharoah",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Fantasy",
      "Horror"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/p03wv2rl",
    "anno": 2016,
    "lingua": "English",
    "trailer": "pnmqYl5PbI8"
  },
  {
    "id": 218,
    "nome": "High Maintenance",
    "regista": "Ben Sinclair",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Vimeo",
    "url": "http://www.helpingyoumaintain.com/episodes",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 219,
    "nome": "Supreme Tweeter",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "http://www.supremetweeter.com/",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 220,
    "nome": "Slasher",
    "regista": "Aaron Martin",
    "tipologia": "serie",
    "generi": [
      "Horror",
      "Thriller",
      "Mystery"
    ],
    "piattaforma": "Shudder",
    "url": "https://www.shudder.com/series/watch/slasher-ripper/a83709343bef62ea?season=1",
    "anno": 2016,
    "lingua": "English",
    "trailer": "PyD48xvhkGY"
  },
  {
    "id": 221,
    "nome": "Terminator Salvation: The Machinima Series",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Adventure",
      "Science-Fiction"
    ],
    "piattaforma": "Machinima",
    "url": "https://www.tvmaze.com/shows/7047/terminator-salvation-the-machinima-series",
    "anno": 2009,
    "lingua": "English"
  },
  {
    "id": 222,
    "nome": "The cLAN",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/user/RecklessTortuga",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 223,
    "nome": "Superman: Red Son",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Adventure",
      "Science-Fiction"
    ],
    "piattaforma": "iTunes",
    "url": "https://www.tvmaze.com/shows/7075/superman-red-son",
    "anno": 2009,
    "lingua": "English"
  },
  {
    "id": 224,
    "nome": "Miss USA Pageant",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Queen Beauty Network",
    "url": "https://www.themissusa.com",
    "anno": 1965,
    "lingua": "English"
  },
  {
    "id": 225,
    "nome": "Nightwing: The Series",
    "regista": "Danny Shepherd",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Fantasy"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.kickstarter.com/projects/ismahawk/nightwing-the-series",
    "anno": 2014,
    "lingua": "English",
    "trailer": "EhHoUGlTFEo"
  },
  {
    "id": 226,
    "nome": "Miss America",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://www.missamerica.org/",
    "anno": 1954,
    "lingua": "English"
  },
  {
    "id": 227,
    "nome": "I Am a Photomaniac",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "JIM",
    "url": "http://jim.be/i-am-a-photomaniac",
    "anno": 2015,
    "lingua": "Dutch"
  },
  {
    "id": 228,
    "nome": "MasterChef",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Food"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/b006t1k5",
    "anno": 2005,
    "lingua": "English",
    "trailer": "9QyYu-vcFPA"
  },
  {
    "id": 229,
    "nome": "MasterChef: The Professionals",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Food"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/b00mx9xb",
    "anno": 2008,
    "lingua": "English",
    "trailer": "0D-AoyzxTlo"
  },
  {
    "id": 230,
    "nome": "Majisuka Gakuen",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Action"
    ],
    "piattaforma": "Hulu Japan",
    "url": "http://www.hulu.jp/majisuka-gakuen/",
    "anno": 2010,
    "lingua": "Japanese"
  },
  {
    "id": 231,
    "nome": "Exactly What's Going On",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Fantasy",
      "Romance"
    ],
    "piattaforma": "Naver TV",
    "url": "https://www.tvmaze.com/shows/7225/exactly-whats-going-on",
    "anno": 2015,
    "lingua": "Korean"
  },
  {
    "id": 232,
    "nome": "Roadkill",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Motor Trend On Demand",
    "url": "https://www.motortrend.com/plus/show/roadkill/613/",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 233,
    "nome": "Engine Power",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Paramount Network",
    "url": "http://www.powernationtv.com/schedule/",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 234,
    "nome": "Koffee With Karan",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "JioHotstar",
    "url": "https://www.tvmaze.com/shows/7316/koffee-with-karan",
    "anno": 2004,
    "lingua": "English"
  },
  {
    "id": 235,
    "nome": "TVF Pitchers",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy"
    ],
    "piattaforma": "ZEE5",
    "url": "https://www.tvmaze.com/shows/7329/tvf-pitchers",
    "anno": 2015,
    "lingua": "Hindi",
    "trailer": "84Jk1OqDqOo"
  },
  {
    "id": 236,
    "nome": "Gotham Girls",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Crime",
      "Science-Fiction"
    ],
    "piattaforma": "GothamGirls.com",
    "url": "http://www.gothamgirls.com",
    "anno": 2000,
    "lingua": "English"
  },
  {
    "id": 237,
    "nome": "Farmen",
    "regista": "Carina Brattvik",
    "tipologia": "serie",
    "generi": [
      "Nature"
    ],
    "piattaforma": "TV 2 Play",
    "url": "https://play.tv2.no/programmer/underholdning/farmen",
    "anno": 2001,
    "lingua": "Norwegian"
  },
  {
    "id": 238,
    "nome": "Dritseint med Edel",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "TV 2 Play",
    "url": "https://play.tv2.no/programmer/humor/dritseint-med-edel",
    "anno": 2014,
    "lingua": "Norwegian"
  },
  {
    "id": 239,
    "nome": "Josh",
    "regista": "Simon Mayhew-Archer",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "BBC Three",
    "url": "http://www.bbc.co.uk/programmes/b07xd230",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 240,
    "nome": "Barbie: Life in the Dreamhouse",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Adventure",
      "Children"
    ],
    "piattaforma": "YouTube",
    "url": "http://www.barbie.com/en-us/video/Life-in-the-Dreamhouse",
    "anno": 2012,
    "lingua": "English",
    "trailer": "N6xIgdczglk"
  },
  {
    "id": 241,
    "nome": "Battlefield Friends",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Adventure"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/show/battlefieldfriends",
    "anno": 2012,
    "lingua": "English",
    "trailer": "eSsc1K27gek"
  },
  {
    "id": 242,
    "nome": "Mob Squad",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/playlist?list=PLFKlsr9OG59utI9TdwacARBmw5oSNd23i",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 243,
    "nome": "H+",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Science-Fiction"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/user/HplusDigitalSeries",
    "anno": 2012,
    "lingua": "English",
    "trailer": "MVekrZ-H5Pc"
  },
  {
    "id": 244,
    "nome": "The Legend of Neil",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Atom.com",
    "url": "https://www.tvmaze.com/shows/7408/the-legend-of-neil",
    "anno": 2008,
    "lingua": "English"
  },
  {
    "id": 245,
    "nome": "Doraleous and Associates",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/playlist?list=PL68FD0D7F63715384",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 246,
    "nome": "Dating Rules from My Future Self",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/7436/dating-rules-from-my-future-self",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 247,
    "nome": "Det er lov å være blid med Else",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "TV 2 Play",
    "url": "https://play.tv2.no/programmer/underholdning/det-er-lov-aa-vaere-blid-med-else",
    "anno": 2015,
    "lingua": "Norwegian"
  },
  {
    "id": 248,
    "nome": "The DOTA 2 Reporter",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/channel/UCH16H-DNfB0yf1Gxv5XfFEA",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 249,
    "nome": "Aamodt og Kjus på bortebane",
    "regista": "Evelina Mori",
    "tipologia": "serie",
    "generi": [
      "Nature",
      "Sports"
    ],
    "piattaforma": "discovery+",
    "url": "https://discoveryplus.com/no/show/aamodt-og-kjus-pa-bortebane",
    "anno": 2015,
    "lingua": "Norwegian"
  },
  {
    "id": 250,
    "nome": "Tusvik & Tønne talkshow",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "TV 2 Play",
    "url": "https://play.tv2.no/programmer/underholdning/tusvik-og-toenne-talkshow",
    "anno": 2015,
    "lingua": "Norwegian"
  },
  {
    "id": 251,
    "nome": "Dama til",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Romance"
    ],
    "piattaforma": "NRK TV",
    "url": "https://tv.nrk.no/serie/dama-til",
    "anno": 2011,
    "lingua": "Norwegian"
  },
  {
    "id": 252,
    "nome": "NBA Coast to Coast",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "ESPN2",
    "url": "http://espn.go.com/watchespn/index/_/id/1138991/nba-coast-coast",
    "anno": 2009,
    "lingua": "English"
  },
  {
    "id": 253,
    "nome": "On the Spot",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "RTL+",
    "url": "http://www.onthespot.hu/films#filmography",
    "anno": 2009,
    "lingua": "Hungarian"
  },
  {
    "id": 254,
    "nome": "The Lizzie Bennet Diaries",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/watch?v=KisuGP2lcPs&list=PL6690D980D8A65D08",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 255,
    "nome": "Search Party",
    "regista": "Michael Showalter",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Mystery"
    ],
    "piattaforma": "HBO Max",
    "url": "https://play.hbomax.com/series/urn:hbo:series:GXa-mxg4SNINiYAEAAAF3",
    "anno": 2016,
    "lingua": "English",
    "trailer": "VbykYDn1A8s"
  },
  {
    "id": 256,
    "nome": "Масяня",
    "regista": "Олег Куваев",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "YouTube",
    "url": "https://mult.ru/",
    "anno": 2002,
    "lingua": "Russian"
  },
  {
    "id": 257,
    "nome": "Riese: Kingdom Falling",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Action",
      "Science-Fiction"
    ],
    "piattaforma": "Syfy.com",
    "url": "https://www.tvmaze.com/shows/7587/riese-kingdom-falling",
    "anno": 2010,
    "lingua": "English"
  },
  {
    "id": 258,
    "nome": "WWE 24",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Sports"
    ],
    "piattaforma": "WWE Network",
    "url": "http://network.wwe.com/shows/original/wwe-24",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 259,
    "nome": "Side om side",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Family"
    ],
    "piattaforma": "NRK TV",
    "url": "https://tv.nrk.no/serie/side-om-side",
    "anno": 2013,
    "lingua": "Norwegian"
  },
  {
    "id": 260,
    "nome": "City Girl Diaries",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Esquire Network",
    "url": "https://www.tvmaze.com/shows/7621/city-girl-diaries",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 261,
    "nome": "His Dark Materials",
    "regista": "Laurie Borg",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Adventure",
      "Fantasy"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "https://www.bbc.co.uk/programmes/m000b1v2",
    "anno": 2019,
    "lingua": "English",
    "trailer": "-UsQuF6J7vA"
  },
  {
    "id": 262,
    "nome": "Space Janitors",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Science-Fiction"
    ],
    "piattaforma": "SpaceJanitors.com",
    "url": "http://www.spacejanitors.com",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 263,
    "nome": "Neil's Puppet Dreams",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Music"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/7645/neils-puppet-dreams",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 264,
    "nome": "Agatha Raisin",
    "regista": "Matthew Mulot",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Crime"
    ],
    "piattaforma": "Acorn TV",
    "url": "https://acorn.tv/agatharaisin",
    "anno": 2014,
    "lingua": "English",
    "trailer": "nONNi4VTreU"
  },
  {
    "id": 265,
    "nome": "The ANOC Awards",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://www.anocolympic.org/anoc-awards/",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 266,
    "nome": "Monster Strike",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Anime",
      "Fantasy"
    ],
    "piattaforma": "YouTube",
    "url": "http://anime.monster-strike.com/",
    "anno": 2015,
    "lingua": "Japanese"
  },
  {
    "id": 267,
    "nome": "Дом у большой реки",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "Інтер",
    "url": "http://inter.ua/ru/cinema/series/dom_u_bolshoy_reki",
    "anno": 2013,
    "lingua": "Russian"
  },
  {
    "id": 268,
    "nome": "Dosti, Yaariyan, Manmarzian",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "StarPlus",
    "url": "http://www.hotstar.com/#!/dosti--yaariyan--manmarzian-3289-s",
    "anno": 2015,
    "lingua": "Hindi"
  },
  {
    "id": 269,
    "nome": "Wangpai Yushi",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Anime",
      "Fantasy"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/user/TencentAnime/featured",
    "anno": 2014,
    "lingua": "Chinese"
  },
  {
    "id": 270,
    "nome": "Слідство ведуть екстрасенси",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "СТБ",
    "url": "http://ekstrasens.stb.ua/ua/",
    "anno": 2013,
    "lingua": "Ukrainian"
  },
  {
    "id": 271,
    "nome": "Carmilla",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Fantasy"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/playlist?list=PLbvYWjKFvS5rX2yv-k5AJ8oxPoZ9zHcpe",
    "anno": 2014,
    "lingua": "English",
    "trailer": "h6_3IwC3hC4"
  },
  {
    "id": 272,
    "nome": "The Legend of Luoxiaohei",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Anime",
      "Horror"
    ],
    "piattaforma": "Bilibili",
    "url": "https://www.bilibili.com/bangumi/media/md1733/",
    "anno": 2011,
    "lingua": "Chinese"
  },
  {
    "id": 273,
    "nome": "Geld.Macht.Liebe",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Das Erste",
    "url": "http://geldmachtliebe.tv",
    "anno": 2009,
    "lingua": "German"
  },
  {
    "id": 274,
    "nome": "Pastewka",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.tvmaze.com/shows/7818/pastewka",
    "anno": 2005,
    "lingua": "German"
  },
  {
    "id": 275,
    "nome": "Adult Wednesday Addams",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Horror"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/7819/adult-wednesday-addams",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 276,
    "nome": "Seconde Chance",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy"
    ],
    "piattaforma": "TF1",
    "url": "https://www.tvmaze.com/shows/7822/seconde-chance",
    "anno": 2008,
    "lingua": "French"
  },
  {
    "id": 277,
    "nome": "Hart of America",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "http://www.hartofamerica.com/",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 278,
    "nome": "Emma Approved",
    "regista": "Bernie Su",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/7829/emma-approved",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 279,
    "nome": "По сезону. Видеодайджест Seasonvar",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Seasonvar",
    "url": "http://seasonvar.ru/serial-11488-Po_sezonu_Videodajdzhest_Seasonvar.html",
    "anno": 2015,
    "lingua": "Russian"
  },
  {
    "id": 280,
    "nome": "Riot",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "FOX",
    "url": "https://www.tvmaze.com/shows/7851/riot",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 281,
    "nome": "Mila",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Romance"
    ],
    "piattaforma": "SAT1 Emotions",
    "url": "http://www.sat1.de/tv/mila",
    "anno": 2015,
    "lingua": "German"
  },
  {
    "id": 282,
    "nome": "IKEA Heights",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy"
    ],
    "piattaforma": "Channel 101",
    "url": "http://www.channel101.com/show/352",
    "anno": 2009,
    "lingua": "English"
  },
  {
    "id": 283,
    "nome": "Männer! Alles auf Anfang",
    "regista": "Linda de Mol",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy"
    ],
    "piattaforma": "RTL",
    "url": "https://www.rtl.de/themen/thema/m-nner-alles-auf-anfang-t8573.html",
    "anno": 2015,
    "lingua": "German"
  },
  {
    "id": 284,
    "nome": "Zoe Saldana Presents My Hero",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "AOL On",
    "url": "http://on.aol.com/shows/my-hero-shw518250657?context=PC:shows:PL3704:1441047459781",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 285,
    "nome": "Letzte Spur Berlin",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Action",
      "Adventure"
    ],
    "piattaforma": "ZDFmediathek",
    "url": "http://www.zdf.de/letzte-spur-berlin/letzte-spur-berlin-6068640.html",
    "anno": 2012,
    "lingua": "German"
  },
  {
    "id": 286,
    "nome": "The Secret Message",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Romance"
    ],
    "piattaforma": "Naver TV",
    "url": "https://www.tvmaze.com/shows/7909/the-secret-message",
    "anno": 2015,
    "lingua": "Korean"
  },
  {
    "id": 287,
    "nome": "Wendy",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Fantasy"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/7912/wendy",
    "anno": 2011,
    "lingua": "English"
  },
  {
    "id": 288,
    "nome": "Life and Death Row",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Crime"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/b071jy7p",
    "anno": 2014,
    "lingua": "English",
    "trailer": "iDsN--mRHho"
  },
  {
    "id": 289,
    "nome": "Bianca - Wege zum Glück",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "ZDF",
    "url": "https://www.tvmaze.com/shows/7955/bianca-wege-zum-gluck",
    "anno": 2004,
    "lingua": "German"
  },
  {
    "id": 290,
    "nome": "Kapitan Sowa na tropie",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Crime",
      "Mystery"
    ],
    "piattaforma": "TVP1",
    "url": "https://www.tvmaze.com/shows/8006/kapitan-sowa-na-tropie",
    "anno": 1965,
    "lingua": "Polish"
  },
  {
    "id": 291,
    "nome": "Mrok",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "TVP1",
    "url": "https://www.tvmaze.com/shows/8008/mrok",
    "anno": 2008,
    "lingua": "Polish"
  },
  {
    "id": 292,
    "nome": "Bettys Diagnose",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Medical"
    ],
    "piattaforma": "ZDFmediathek",
    "url": "https://www.zdf.de/serien/bettys-diagnose",
    "anno": 2015,
    "lingua": "German"
  },
  {
    "id": 293,
    "nome": "Zeit der Helden",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "ARTE",
    "url": "http://www.zeitderhelden.de",
    "anno": 2013,
    "lingua": "German"
  },
  {
    "id": 294,
    "nome": "Eine wie keine",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Sat.1",
    "url": "http://www.sat1.de/tv/eine-wie-keine",
    "anno": 2009,
    "lingua": "German"
  },
  {
    "id": 295,
    "nome": "Plötzlich Papa – Einspruch abgelehnt!",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime",
      "Legal"
    ],
    "piattaforma": "Sat.1",
    "url": "http://www.sat1gold.de/tv/ploetzlich-papa",
    "anno": 2008,
    "lingua": "German"
  },
  {
    "id": 296,
    "nome": "Sekretärinnen - Überleben von 9 bis 5",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "RTL",
    "url": "https://www.tvmaze.com/shows/8094/sekretarinnen-uberleben-von-9-bis-5",
    "anno": 2013,
    "lingua": "German"
  },
  {
    "id": 297,
    "nome": "Doc meets Dorf",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "RTL",
    "url": "https://www.tvmaze.com/shows/8095/doc-meets-dorf",
    "anno": 2013,
    "lingua": "German"
  },
  {
    "id": 298,
    "nome": "Die Harald Smidt Show",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Sat.1",
    "url": "https://www.tvmaze.com/shows/8099/die-harald-smidt-show",
    "anno": 1995,
    "lingua": "German"
  },
  {
    "id": 299,
    "nome": "Das Geheimnis meines Vaters",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Das Erste",
    "url": "https://www.tvmaze.com/shows/8105/das-geheimnis-meines-vaters",
    "anno": 2006,
    "lingua": "German"
  },
  {
    "id": 300,
    "nome": "Christine. Perfekt war gestern!",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Family"
    ],
    "piattaforma": "RTL",
    "url": "https://www.tvmaze.com/shows/8116/christine-perfekt-war-gestern",
    "anno": 2013,
    "lingua": "German"
  },
  {
    "id": 301,
    "nome": "The Terror",
    "regista": "Alexander Woo",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Horror",
      "Thriller"
    ],
    "piattaforma": "AMC+",
    "url": "https://www.amcplus.com/shows/the-terror-devil-in-silver--1074635",
    "anno": 2018,
    "lingua": "English",
    "trailer": "4pMW1Jw5wsY"
  },
  {
    "id": 302,
    "nome": "Jean-Claude Van Johnson",
    "regista": "Dave Callaham",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Action"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.com/dp/B01J77U1LY/",
    "anno": 2016,
    "lingua": "English",
    "trailer": "6lQ72f-jjx4"
  },
  {
    "id": 303,
    "nome": "The Last Tycoon",
    "regista": "Scott Hornbacher",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.com/The-Last-Tycoon/dp/B01G98ZPQU",
    "anno": 2016,
    "lingua": "English",
    "trailer": "KnRIv-QNtjg"
  },
  {
    "id": 304,
    "nome": "The Interestings",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.tvmaze.com/shows/8166/the-interestings",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 305,
    "nome": "Strip Search",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/8174/strip-search",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 306,
    "nome": "The Legend of Lucky Pie",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Adventure",
      "Children"
    ],
    "piattaforma": "Weibo",
    "url": "https://www.tvmaze.com/shows/8213/the-legend-of-lucky-pie",
    "anno": 2015,
    "lingua": "Chinese"
  },
  {
    "id": 307,
    "nome": "Samhällsjudo",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "TV4",
    "url": "https://www.tvmaze.com/shows/8223/samhallsjudo",
    "anno": 2015,
    "lingua": "Swedish"
  },
  {
    "id": 308,
    "nome": "You Oughta Know Live in Concert",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Music"
    ],
    "piattaforma": "VH1",
    "url": "http://www.vh1.com/you-oughta-know-in-concert",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 309,
    "nome": "Eve no Jikan",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Anime",
      "Science-Fiction"
    ],
    "piattaforma": "Yahoo! Japan",
    "url": "https://www.tvmaze.com/shows/8240/eve-no-jikan",
    "anno": 2008,
    "lingua": "Japanese"
  },
  {
    "id": 310,
    "nome": "ХБ",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Premier",
    "url": "https://www.tvmaze.com/shows/8316/hb",
    "anno": 2013,
    "lingua": "Russian"
  },
  {
    "id": 311,
    "nome": "Hoe overleef ik",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 3",
    "url": "http://www.zapp.nl/programmas/1009-hoe-overleef-ik",
    "anno": 2011,
    "lingua": "Dutch",
    "trailer": "JJy8PD6NPLc"
  },
  {
    "id": 312,
    "nome": "Warehouse 13: Grand Designs",
    "regista": "Jane Espenson",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Mystery"
    ],
    "piattaforma": "Syfy.com",
    "url": "https://www.tvmaze.com/shows/8339/warehouse-13-grand-designs",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 313,
    "nome": "Continuum",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Science-Fiction",
      "Thriller"
    ],
    "piattaforma": "Vimeo",
    "url": "http://watchcontinuum.com",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 314,
    "nome": "Дурнев +1",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "TET",
    "url": "https://tet.tv/ru/durnev-plus-1/",
    "anno": 2011,
    "lingua": "Ukrainian"
  },
  {
    "id": 315,
    "nome": "Mann/Frau",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "http://blog.br.de/mannfrau",
    "anno": 2014,
    "lingua": "German"
  },
  {
    "id": 316,
    "nome": "Dick Figures",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/8390/dick-figures",
    "anno": 2010,
    "lingua": "English"
  },
  {
    "id": 317,
    "nome": "Marcella",
    "regista": "Hans Rosenfeldt",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime",
      "Thriller"
    ],
    "piattaforma": "ITVX",
    "url": "https://www.itv.com/hub/marcella/",
    "anno": 2016,
    "lingua": "English",
    "trailer": "-3tXIxa2Jl0"
  },
  {
    "id": 318,
    "nome": "Дом кувырком",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "СТС",
    "url": "https://www.tvmaze.com/shows/8405/dom-kuvyrkom",
    "anno": 2009,
    "lingua": "Russian"
  },
  {
    "id": 319,
    "nome": "Тридцатилетние",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Romance"
    ],
    "piattaforma": "СТС",
    "url": "https://www.tvmaze.com/shows/8408/tridcatiletnie",
    "anno": 2007,
    "lingua": "Russian"
  },
  {
    "id": 320,
    "nome": "Петя Великолепный",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "СТС",
    "url": "https://www.tvmaze.com/shows/8409/peta-velikolepnyj",
    "anno": 2006,
    "lingua": "Russian"
  },
  {
    "id": 321,
    "nome": "Папа на все руки",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Family"
    ],
    "piattaforma": "СТС",
    "url": "https://www.tvmaze.com/shows/8410/papa-na-vse-ruki",
    "anno": 2006,
    "lingua": "Russian"
  },
  {
    "id": 322,
    "nome": "Грехи отцов",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Mystery",
      "History"
    ],
    "piattaforma": "СТС",
    "url": "https://www.tvmaze.com/shows/8413/grehi-otcov",
    "anno": 2004,
    "lingua": "Russian"
  },
  {
    "id": 323,
    "nome": "Дорогая Маша Берёзина",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "СТС",
    "url": "https://www.tvmaze.com/shows/8414/dorogaa-masa-berezina",
    "anno": 2004,
    "lingua": "Russian"
  },
  {
    "id": 324,
    "nome": "Дедушка моей мечты",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "СТС",
    "url": "https://www.tvmaze.com/shows/8415/deduska-moej-mecty",
    "anno": 0,
    "lingua": "Russian"
  },
  {
    "id": 325,
    "nome": "Комедийный квартет",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "СТС",
    "url": "https://www.tvmaze.com/shows/8418/komedijnyj-kvartet",
    "anno": 0,
    "lingua": "Russian"
  },
  {
    "id": 326,
    "nome": "Daybreak",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Adventure",
      "Science-Fiction"
    ],
    "piattaforma": "Daybreak2012.com",
    "url": "https://www.tvmaze.com/shows/8428/daybreak",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 327,
    "nome": "Teen Wolf: Search for a Cure",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Supernatural"
    ],
    "piattaforma": "MTV.com",
    "url": "https://www.tvmaze.com/shows/8431/teen-wolf-search-for-a-cure",
    "anno": 2011,
    "lingua": "English"
  },
  {
    "id": 328,
    "nome": "Doctor Who: Scream of the Shalka",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Adventure",
      "Science-Fiction"
    ],
    "piattaforma": "BBC Doctor Who Webcast",
    "url": "http://www.bbc.co.uk/doctorwho/classic/webcasts/shalka/",
    "anno": 2003,
    "lingua": "English",
    "trailer": "jV7Vwqy-vb0"
  },
  {
    "id": 329,
    "nome": "Warehouse 13: Of Monsters and Men",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Science-Fiction"
    ],
    "piattaforma": "Syfy.com",
    "url": "https://www.tvmaze.com/shows/8435/warehouse-13-of-monsters-and-men",
    "anno": 2011,
    "lingua": "English"
  },
  {
    "id": 330,
    "nome": "Неzлоб",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "ТНТ",
    "url": "https://www.tvmaze.com/shows/8451/nezlob",
    "anno": 2013,
    "lingua": "Russian"
  },
  {
    "id": 331,
    "nome": "Iron Man: Extremis",
    "regista": "Ruwan Jayatilleke",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Science-Fiction"
    ],
    "piattaforma": "iTunes",
    "url": "https://itunes.apple.com/ca/tv-season/iron-man-extremis-season-1/id877819960",
    "anno": 2010,
    "lingua": "English",
    "trailer": "1tY5aChcal4"
  },
  {
    "id": 332,
    "nome": "Thor & Loki: Blood Brothers",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "XBOX Live",
    "url": "https://www.tvmaze.com/shows/8466/thor-loki-blood-brothers",
    "anno": 2011,
    "lingua": "English",
    "trailer": "OmZFXRLCkWs"
  },
  {
    "id": 333,
    "nome": "UFC Fight Night on UFC Fight Pass",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "UFC Fight Pass",
    "url": "https://www.ufc.tv/page/fightpass",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 334,
    "nome": "Angry Birds Stella",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Children"
    ],
    "piattaforma": "ToonsTV",
    "url": "https://www.tvmaze.com/shows/8476/angry-birds-stella",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 335,
    "nome": "f(x)=1cm",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Naver TV",
    "url": "http://tvcast.naver.com/fx1cm",
    "anno": 2015,
    "lingua": "Korean"
  },
  {
    "id": 336,
    "nome": "Love Cells",
    "regista": "Bang Jae Sun",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Fantasy",
      "Romance"
    ],
    "piattaforma": "Naver TV",
    "url": "http://tvcast.naver.com/lovecell2",
    "anno": 2014,
    "lingua": "Korean"
  },
  {
    "id": 337,
    "nome": "Золотой капкан",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Mystery"
    ],
    "piattaforma": "Россия 1",
    "url": "http://thetvdb.com/?tab=series&id=209431&lid=22",
    "anno": 2011,
    "lingua": "Russian"
  },
  {
    "id": 338,
    "nome": "Все буде добре!",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Family"
    ],
    "piattaforma": "СТБ",
    "url": "http://dobre.stb.ua/ua/",
    "anno": 2012,
    "lingua": "Ukrainian"
  },
  {
    "id": 339,
    "nome": "On Air with AIB",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "JioHotstar",
    "url": "https://www.tvmaze.com/shows/8552/on-air-with-aib",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 340,
    "nome": "WWE Specials",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Sports"
    ],
    "piattaforma": "WWE Network",
    "url": "http://www.wwe.com/inside/networkschedule",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 341,
    "nome": "Where the Bears Are",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Mystery"
    ],
    "piattaforma": "YouTube",
    "url": "http://wherethebearsare.tv/",
    "anno": 2012,
    "lingua": "English",
    "trailer": "UJqHgV7sOyg"
  },
  {
    "id": 342,
    "nome": "Féminin/Féminin",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy"
    ],
    "piattaforma": "FemininFeminin.com",
    "url": "http://femininfeminin.com/en/episodes/",
    "anno": 2014,
    "lingua": "French"
  },
  {
    "id": 343,
    "nome": "Surviving the In-Laws",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "TLC",
    "url": "http://www.tlc.com/tv-shows/surviving-the-in-laws/",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 344,
    "nome": "Русские страшилки",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "СТС",
    "url": "http://www.yurimamin.com/RU/14/",
    "anno": 2001,
    "lingua": "Russian"
  },
  {
    "id": 345,
    "nome": "Keresem a családom",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "RTL",
    "url": "http://rtl.hu/rtlklub/keresemacsaladom",
    "anno": 2015,
    "lingua": "Hungarian"
  },
  {
    "id": 346,
    "nome": "Oscar's Hotel for Fantastical Creatures",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Adventure",
      "Fantasy"
    ],
    "piattaforma": "Vimeo",
    "url": "http://oscarshotelseries.com/",
    "anno": 2015,
    "lingua": "English",
    "trailer": "PXcZsRRAbno"
  },
  {
    "id": 347,
    "nome": "Primer Impacto",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Univision",
    "url": "http://www.univision.com/shows/primer-impacto",
    "anno": 1994,
    "lingua": "Spanish"
  },
  {
    "id": 348,
    "nome": "Deadly 60",
    "regista": "Scott Alexander",
    "tipologia": "serie",
    "generi": [
      "Children",
      "Nature"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "https://www.bbc.co.uk/iplayer/episodes/b00t2kc7/deadly-60",
    "anno": 2009,
    "lingua": "English"
  },
  {
    "id": 349,
    "nome": "One2One",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Sports"
    ],
    "piattaforma": "CBS Sports Network",
    "url": "http://www.cbssports.com/collegebasketball/eye-on-college-basketball/25208474/one2one-featuring-coach-k-premieres-monday",
    "anno": 2004,
    "lingua": "English"
  },
  {
    "id": 350,
    "nome": "Angry Wife",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Channel A",
    "url": "https://www.tvmaze.com/shows/8665/angry-wife",
    "anno": 2015,
    "lingua": "Korean"
  },
  {
    "id": 351,
    "nome": "In America",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "OCS City",
    "url": "http://www.ocs.fr/serie/in_america",
    "anno": 2014,
    "lingua": "French"
  },
  {
    "id": 352,
    "nome": "Witless",
    "regista": "Charlotte Lewis",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Crime"
    ],
    "piattaforma": "BBC Three",
    "url": "http://www.bbc.co.uk/programmes/b08brzh8",
    "anno": 2016,
    "lingua": "English",
    "trailer": "jVxrxahceKk"
  },
  {
    "id": 353,
    "nome": "Channel Zero",
    "regista": "Nick Antosca",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Horror",
      "Supernatural"
    ],
    "piattaforma": "Syfy.com",
    "url": "http://www.syfy.com/channelzero",
    "anno": 2016,
    "lingua": "English",
    "trailer": "NJgHZCnpm1w"
  },
  {
    "id": 354,
    "nome": "Demon King Daimao",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Anime",
      "Fantasy"
    ],
    "piattaforma": "Crunchyroll",
    "url": "http://www.hobbyjapan.co.jp/hjbunko/series/13/index.html",
    "anno": 2010,
    "lingua": "Japanese"
  },
  {
    "id": 355,
    "nome": "A Los Golpes",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Sports"
    ],
    "piattaforma": "ESPNews",
    "url": "http://espndeportes.espn.go.com/boxeo/alosgolpes/",
    "anno": 2013,
    "lingua": "Spanish"
  },
  {
    "id": 356,
    "nome": "Герої та коханці",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Новий Канал",
    "url": "http://geroi-kohanci.novy.tv/ru/",
    "anno": 2014,
    "lingua": "Russian"
  },
  {
    "id": 357,
    "nome": "Каста",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "TET",
    "url": "http://tet.tv/uk/project/kasta/",
    "anno": 2012,
    "lingua": "Russian"
  },
  {
    "id": 358,
    "nome": "MsLabelled",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/8791/mslabelled",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 359,
    "nome": "V Morgan is Dead",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Mystery"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/8792/v-morgan-is-dead",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 360,
    "nome": "Halo Legends",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Halo Waypoint",
    "url": "https://www.tvmaze.com/shows/8815/halo-legends",
    "anno": 2009,
    "lingua": "Japanese"
  },
  {
    "id": 361,
    "nome": "Patriot",
    "regista": "Marc David Alpert",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Espionage"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.com/Patriot/dp/B017APV4KW",
    "anno": 2015,
    "lingua": "English",
    "trailer": "HW6usoJXCPY"
  },
  {
    "id": 362,
    "nome": "Hello Beautiful's Interludes Live",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "TV One",
    "url": "http://tvone.tv/category/shows/hello-beautifuls-interludes/",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 363,
    "nome": "NCAA FCS Football Championship Selection Special",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "http://www.ncaa.com/interactive-bracket/football/fcs",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 364,
    "nome": "You Me Her",
    "regista": "John Scott Shepherd",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Romance"
    ],
    "piattaforma": "Crave",
    "url": "http://youmeher.directv.com/index.html",
    "anno": 2016,
    "lingua": "English",
    "trailer": "zc9pCi_f28g"
  },
  {
    "id": 365,
    "nome": "ScentBlocker Most Wanted",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Adventure",
      "Nature"
    ],
    "piattaforma": "Outdoor Channel",
    "url": "http://outdoorchannel.com/scentblockers-most-wanted",
    "anno": 2011,
    "lingua": "English"
  },
  {
    "id": 366,
    "nome": "Highston",
    "regista": "Bob Nelson",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Prime Video",
    "url": "http://www.amazon.com/Highston/dp/B017APUJ1M",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 367,
    "nome": "The Golf Fix",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Sports"
    ],
    "piattaforma": "Golf Channel",
    "url": "http://www.golfchannel.com/tv/golf-fix/",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 368,
    "nome": "Federation Angler TV",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Sports"
    ],
    "piattaforma": "NBCSN",
    "url": "http://www.nbcsnoutdoors360.com/federation-angler-tv.html",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 369,
    "nome": "Blitz TV",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NBCSN",
    "url": "http://www.nbcsnoutdoors360.com/blitz-tv.html",
    "anno": 2010,
    "lingua": "English"
  },
  {
    "id": 370,
    "nome": "NFL GameDay Overtime",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NFL Network",
    "url": "https://www.tvmaze.com/shows/8938/nfl-gameday-overtime",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 371,
    "nome": "Battle 4 Atlantis Tournament",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "AXS TV",
    "url": "https://www.tvmaze.com/shows/8940/battle-4-atlantis-tournament",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 372,
    "nome": "Paradise Hotel",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Romance"
    ],
    "piattaforma": "Viaplay",
    "url": "https://viaplay.dk/serier/paradise-hotel",
    "anno": 2005,
    "lingua": "Danish"
  },
  {
    "id": 373,
    "nome": "WWE Ride Along",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Travel"
    ],
    "piattaforma": "WWE Network",
    "url": "http://www.wwe.com/inside/networkschedule",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 374,
    "nome": "Edge and Christian's Show That Totally Reeks of Awesomeness",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Sports"
    ],
    "piattaforma": "WWE Network",
    "url": "https://www.tvmaze.com/shows/8976/edge-and-christians-show-that-totally-reeks-of-awesomeness",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 375,
    "nome": "Church Rescue",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "National Geographic",
    "url": "https://www.tvmaze.com/shows/9010/church-rescue",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 376,
    "nome": "Paradise Hotel",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Romance"
    ],
    "piattaforma": "Viaplay",
    "url": "https://viaplay.no/serier/paradise-hotel",
    "anno": 2009,
    "lingua": "Norwegian"
  },
  {
    "id": 377,
    "nome": "Girls Who Like Boys Who Like Boys",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "SundanceTV",
    "url": "https://www.tvmaze.com/shows/9048/girls-who-like-boys-who-like-boys",
    "anno": 2010,
    "lingua": "English"
  },
  {
    "id": 378,
    "nome": "Clinch",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "VRT CANVAS",
    "url": "http://canvas.be/clinch",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 379,
    "nome": "Karakters",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "VRT CANVAS",
    "url": "http://canvas.be/karakters",
    "anno": 2013,
    "lingua": "Dutch"
  },
  {
    "id": 380,
    "nome": "Teen Kids News",
    "regista": "Al Primo",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "http://www.teenkidsnews.com/",
    "anno": 2003,
    "lingua": "English"
  },
  {
    "id": 381,
    "nome": "Best in Chow",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Food"
    ],
    "piattaforma": "Cooking Channel",
    "url": "https://www.tvmaze.com/shows/9078/best-in-chow",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 382,
    "nome": "Pretty Wicked Moms",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Lifetime",
    "url": "https://www.tvmaze.com/shows/9088/pretty-wicked-moms",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 383,
    "nome": "Does Someone Have to Go?",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "FOX",
    "url": "https://www.tvmaze.com/shows/9106/does-someone-have-to-go",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 384,
    "nome": "Wall of Sound",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Music"
    ],
    "piattaforma": "Ovation",
    "url": "http://www.ovationtv.com/series/wall-of-sound/",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 385,
    "nome": "Paradise Hotel",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Romance"
    ],
    "piattaforma": "Viaplay",
    "url": "https://viaplay.se/serier/paradise-hotel",
    "anno": 2005,
    "lingua": "Swedish"
  },
  {
    "id": 386,
    "nome": "Bang Baaja Baaraat",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Romance"
    ],
    "piattaforma": "YouTube",
    "url": "http://www.yfilms.in",
    "anno": 2015,
    "lingua": "Hindi"
  },
  {
    "id": 387,
    "nome": "The Hollywood News Report",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Syndication",
    "url": "http://www.telcoproductions.com/HNR.shtml",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 388,
    "nome": "Submissions Only",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "YouTube",
    "url": "http://www.submissionsonly.com",
    "anno": 2010,
    "lingua": "English"
  },
  {
    "id": 389,
    "nome": "МастерШеф Дети",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Food"
    ],
    "piattaforma": "СТС",
    "url": "http://ctc.ru/projects/show/mastershef-deti/",
    "anno": 2015,
    "lingua": "Russian"
  },
  {
    "id": 390,
    "nome": "Дети 90-х",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "http://www.youtube.com/user/XxXMISHAXxX1988",
    "anno": 2012,
    "lingua": "Russian"
  },
  {
    "id": 391,
    "nome": "The Sisterhood",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "TLC",
    "url": "http://www.tlc.com/tv-shows/the-sisterhood/",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 392,
    "nome": "Upload with Shaquille O'Neal",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "truTV",
    "url": "https://www.tvmaze.com/shows/9247/upload-with-shaquille-oneal",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 393,
    "nome": "The Dumping Ground",
    "regista": "Emma Bodger",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Children"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/cbbc/shows/the-dumping-ground",
    "anno": 2013,
    "lingua": "English",
    "trailer": "dmdwPNwLGb4"
  },
  {
    "id": 394,
    "nome": "The Revolting World of Stanley Brown",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Children",
      "Science-Fiction"
    ],
    "piattaforma": "CBBC",
    "url": "http://www.bbc.co.uk/programmes/b01mzpyf",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 395,
    "nome": "Doctor Who: The Fan Show",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/channel/UCTivbtN4KySMK5ivxf4AJnA",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 396,
    "nome": "Halo: The Fall of Reach",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Science-Fiction"
    ],
    "piattaforma": "Halo Waypoint",
    "url": "https://www.halowaypoint.com/en-us/halo-channel/halo-the-fall-of-reach",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 397,
    "nome": "The Collection",
    "regista": "Oliver Goldstick",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Family",
      "Romance"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.co.uk/dp/B01IAH1Z58/",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 398,
    "nome": "Teen Trouble",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Lifetime",
    "url": "https://www.tvmaze.com/shows/9304/teen-trouble",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 399,
    "nome": "numbNuts",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "MTV2",
    "url": "https://www.tvmaze.com/shows/9352/numbnuts",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 400,
    "nome": "Trending Business",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Bloomberg TV",
    "url": "http://www.bloomberg.com/shows/trending-business",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 401,
    "nome": "What to Watch",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "London Live",
    "url": "http://www.londonlive.co.uk/programmes/what-to-watch",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 402,
    "nome": "London 360",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "London Live",
    "url": "http://www.londonlive.co.uk/programmes/london-360",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 403,
    "nome": "Eòrpa",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "BBC Alba",
    "url": "http://www.bbc.co.uk/programmes/b006mvwb",
    "anno": 2012,
    "lingua": "Scottish Gaelic"
  },
  {
    "id": 404,
    "nome": "An Lot",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "BBC Alba",
    "url": "http://www.bbc.co.uk/programmes/b084vwng",
    "anno": 2015,
    "lingua": "Scottish Gaelic"
  },
  {
    "id": 405,
    "nome": "Trusadh",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "BBC Alba",
    "url": "http://www.bbc.co.uk/programmes/b00sgbgd",
    "anno": 2008,
    "lingua": "Scottish Gaelic"
  },
  {
    "id": 406,
    "nome": "Earrann Eachdraidh/History Shorts",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "History"
    ],
    "piattaforma": "BBC Alba",
    "url": "http://www.bbc.co.uk/programmes/b04b30bl",
    "anno": 2015,
    "lingua": "Scottish Gaelic"
  },
  {
    "id": 407,
    "nome": "Hard Sun",
    "regista": "Neil Cross",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime",
      "Science-Fiction"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/p05pc0xs",
    "anno": 2018,
    "lingua": "English",
    "trailer": "jD8V6FdJyLU"
  },
  {
    "id": 408,
    "nome": "The Houstons: On Our Own",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Lifetime",
    "url": "https://www.tvmaze.com/shows/9419/the-houstons-on-our-own",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 409,
    "nome": "Chef Race: U.K. vs. U.S.",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Food"
    ],
    "piattaforma": "BBC America",
    "url": "https://www.tvmaze.com/shows/9422/chef-race-uk-vs-us",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 410,
    "nome": "We Were There",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "War"
    ],
    "piattaforma": "Forces TV",
    "url": "http://forces.tv/71671276",
    "anno": 0,
    "lingua": "English"
  },
  {
    "id": 411,
    "nome": "Forces World",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Forces TV",
    "url": "http://forces.tv/",
    "anno": 0,
    "lingua": "English"
  },
  {
    "id": 412,
    "nome": "Richplanet TV",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Music & Memories",
    "url": "http://www.richplanet.net/",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 413,
    "nome": "Highland Showcase",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Music & Memories",
    "url": "http://www.highlandshowcase.tv/index.html",
    "anno": 0,
    "lingua": "English"
  },
  {
    "id": 414,
    "nome": "The CM&T Video Show",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Music",
      "Travel"
    ],
    "piattaforma": "Music & Memories",
    "url": "http://www.cmandt.tv/#!cmt-show/c1ob0",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 415,
    "nome": "Signature Africa",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Frontrunner",
    "url": "http://signatureafrica.tv/",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 416,
    "nome": "NASCAR Scan All 43",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Sports"
    ],
    "piattaforma": "NBCSN",
    "url": "http://nascar.nbcsports.com/tag/scan-all-43/",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 417,
    "nome": "Моя правда",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "СТБ",
    "url": "http://pravda.stb.ua/ua/",
    "anno": 2014,
    "lingua": "Ukrainian"
  },
  {
    "id": 418,
    "nome": "Виктория",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "Первый канал",
    "url": "https://www.1tv.com/announce/12329",
    "anno": 2012,
    "lingua": "Russian"
  },
  {
    "id": 419,
    "nome": "Syke",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Medical"
    ],
    "piattaforma": "Ruutu",
    "url": "http://yle.fi/aihe/syke",
    "anno": 2014,
    "lingua": "Finnish"
  },
  {
    "id": 420,
    "nome": "UFC Embedded",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/9538/ufc-embedded",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 421,
    "nome": "Banshee Origins",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "YouTube",
    "url": "http://www.welcometobanshee.com/",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 422,
    "nome": "Edge",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Western"
    ],
    "piattaforma": "Prime Video",
    "url": "http://www.amazon.com/dp/B017AOV1LK",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 423,
    "nome": "American Russians",
    "regista": "Iliya Prusikin",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Action",
      "Crime"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/playlist?list=PLmqFgOKecSVABG5HEek-K3Nd0Uj7km3Ao",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 424,
    "nome": "Piggy Tales",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Children"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/user/RovioMobile",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 425,
    "nome": "Harbor Island",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Crime"
    ],
    "piattaforma": "Vimeo",
    "url": "https://vimeo.com/channels/harborislandfilm",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 426,
    "nome": "Cheer Perfection",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "TLC",
    "url": "https://www.tvmaze.com/shows/9596/cheer-perfection",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 427,
    "nome": "Wake Brothers",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "MTV",
    "url": "https://www.tvmaze.com/shows/9604/wake-brothers",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 428,
    "nome": "Guntucky",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "CMT",
    "url": "https://www.tvmaze.com/shows/9605/guntucky",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 429,
    "nome": "Celebrity MasterChef",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Food"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/b007mtf0",
    "anno": 2006,
    "lingua": "English",
    "trailer": "KEdrUNe5lDk"
  },
  {
    "id": 430,
    "nome": "Combat Pawn",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "truTV",
    "url": "https://www.tvmaze.com/shows/9608/combat-pawn",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 431,
    "nome": "Downtown Girls",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "MTV",
    "url": "https://www.tvmaze.com/shows/9610/downtown-girls",
    "anno": 2010,
    "lingua": "English"
  },
  {
    "id": 432,
    "nome": "Tumble Leaf",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Children"
    ],
    "piattaforma": "Prime Video",
    "url": "http://www.amazon.com/",
    "anno": 2013,
    "lingua": "English",
    "trailer": "9Bo3UFSmvcs"
  },
  {
    "id": 433,
    "nome": "Four Houses",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "TLC",
    "url": "https://www.tvmaze.com/shows/9649/four-houses",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 434,
    "nome": "Ali Velshi on Target",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Al Jazeera America",
    "url": "https://www.tvmaze.com/shows/9663/ali-velshi-on-target",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 435,
    "nome": "America Tonight",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Al Jazeera America",
    "url": "https://www.tvmaze.com/shows/9670/america-tonight",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 436,
    "nome": "Chłopaki do wzięcia",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Polsat",
    "url": "https://www.tvmaze.com/shows/9672/chlopaki-do-wziecia",
    "anno": 2012,
    "lingua": "Polish"
  },
  {
    "id": 437,
    "nome": "Fantasy Football Kickoff",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "ESPN2",
    "url": "http://games.espn.go.com/frontpage/football?topId=13415339",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 438,
    "nome": "Brutális Biológia",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Spektrum",
    "url": "http://www.spektrumtv.hu/",
    "anno": 2014,
    "lingua": "Hungarian"
  },
  {
    "id": 439,
    "nome": "Brutális Kémia",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Spektrum",
    "url": "http://www.spektrumtv.hu/",
    "anno": 2014,
    "lingua": "Hungarian"
  },
  {
    "id": 440,
    "nome": "Manhunt",
    "regista": "Bill Hill",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime"
    ],
    "piattaforma": "Spectrum Originals",
    "url": "https://spectrumoriginals.com/manhunt-deadly-games",
    "anno": 2017,
    "lingua": "English",
    "trailer": "GF8RLY-3wJk"
  },
  {
    "id": 441,
    "nome": "Julia",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "TVN",
    "url": "https://www.tvmaze.com/shows/9714/julia",
    "anno": 2011,
    "lingua": "Polish"
  },
  {
    "id": 442,
    "nome": "Stephen Tompkinson's Australian Balloon Adventure",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Adventure",
      "Travel"
    ],
    "piattaforma": "ITV1",
    "url": "https://www.tvmaze.com/shows/9840/stephen-tompkinsons-australian-balloon-adventure",
    "anno": 2010,
    "lingua": "English"
  },
  {
    "id": 443,
    "nome": "TV Burp",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Seven Network",
    "url": "https://www.tvmaze.com/shows/9855/tv-burp",
    "anno": 2009,
    "lingua": "English"
  },
  {
    "id": 444,
    "nome": "No Activity",
    "regista": "Patrick Brammall",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Crime"
    ],
    "piattaforma": "Stan",
    "url": "https://www.tvmaze.com/shows/9878/no-activity",
    "anno": 2015,
    "lingua": "English",
    "trailer": "TuNBnAotFHc"
  },
  {
    "id": 445,
    "nome": "Short Poppies",
    "regista": "Rhys Darby",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "TVNZ+",
    "url": "https://www.tvmaze.com/shows/9887/short-poppies",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 446,
    "nome": "Plonk",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Stan",
    "url": "https://www.tvmaze.com/shows/9888/plonk",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 447,
    "nome": "Spirited",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Romance"
    ],
    "piattaforma": "Binge",
    "url": "https://www.tvmaze.com/shows/9906/spirited",
    "anno": 2010,
    "lingua": "English"
  },
  {
    "id": 448,
    "nome": "New Day Saturday",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "CNN",
    "url": "http://www.cnn.com/specials/new-day-weekend",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 449,
    "nome": "Grote Ster, Kleine Ster",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "VTM",
    "url": "http://vtm.be/grote-ster-kleine-ster",
    "anno": 2014,
    "lingua": "Dutch"
  },
  {
    "id": 450,
    "nome": "Race to Super Bowl 50",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "BBC Red Button 1",
    "url": "http://www.bbc.co.uk/programmes/b00q08b4",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 451,
    "nome": "Last Life",
    "regista": "Elesha Barnette",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Fantasy"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/user/thepumasquad",
    "anno": 2015,
    "lingua": "English",
    "trailer": "YGJSoYZAvN4"
  },
  {
    "id": 452,
    "nome": "Just Add Magic",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Adventure",
      "Children",
      "Fantasy"
    ],
    "piattaforma": "Prime Video",
    "url": "http://www.amazon.com/Just-Add-Magic-Season-1/dp/B00RSGJ0DW",
    "anno": 2016,
    "lingua": "English",
    "trailer": "9UD4ll9ImVQ"
  },
  {
    "id": 453,
    "nome": "Rising! Up10tion",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Naver TV",
    "url": "https://www.tvmaze.com/shows/10056/rising-up10tion",
    "anno": 2015,
    "lingua": "Korean"
  },
  {
    "id": 454,
    "nome": "Страсті за Ревізором",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Food",
      "Travel"
    ],
    "piattaforma": "Новий Канал",
    "url": "http://strasti.novy.tv/ru/",
    "anno": 2014,
    "lingua": "Ukrainian"
  },
  {
    "id": 455,
    "nome": "Boso przez świat",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Travel"
    ],
    "piattaforma": "TVN",
    "url": "http://www.bosoprzezswiat.kinofabryka.pl/",
    "anno": 2007,
    "lingua": "Polish"
  },
  {
    "id": 456,
    "nome": "CBE Hall of Fame Induction Ceremony Show",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Sports"
    ],
    "piattaforma": "ESPNU",
    "url": "http://www.cbeclassic.com",
    "anno": 2008,
    "lingua": "English"
  },
  {
    "id": 457,
    "nome": "Baron24",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "TVP2",
    "url": "https://www.tvmaze.com/shows/10162/baron24",
    "anno": 2014,
    "lingua": "Polish"
  },
  {
    "id": 458,
    "nome": "Lou Dobbs Tonight",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "http://www.foxbusiness.com/on-air/lou-dobbs-tonight/index.html?intcmp=subnav",
    "anno": 2011,
    "lingua": "English"
  },
  {
    "id": 459,
    "nome": "Het beste moet nog komen",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Play",
    "url": "http://www.vier.be/hetbestemoetnogkomen",
    "anno": 2014,
    "lingua": "Dutch"
  },
  {
    "id": 460,
    "nome": "Deze Is Voor Jou",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "VTM",
    "url": "http://vtm.be/deze-is-voor-jou",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 461,
    "nome": "London Live News Review",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "London Live",
    "url": "http://www.londonlive.co.uk/programmes/london-live-news-review-2015",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 462,
    "nome": "London Live News",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "London Live",
    "url": "http://www.londonlive.co.uk/news/",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 463,
    "nome": "Beyond A.D.",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NBC.com",
    "url": "http://www.nbc.com/beyond-ad",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 464,
    "nome": "Lost in Oz",
    "regista": "Amy Paterson",
    "tipologia": "serie",
    "generi": [
      "Adventure",
      "Children",
      "Fantasy"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.com/Lost-in-Oz-Season-1/dp/B00Z89MYTI",
    "anno": 2015,
    "lingua": "English",
    "trailer": "fvFaDcgZ3qI"
  },
  {
    "id": 465,
    "nome": "The New Yorker Presents",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Prime Video",
    "url": "http://www.amazon.com/The-New-Yorker-Presents/dp/B00RR12SS2",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 466,
    "nome": "Hysteria",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Thriller"
    ],
    "piattaforma": "Prime Video",
    "url": "http://www.amazon.com/Hysteria/dp/B00MR9VGN2",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 467,
    "nome": "Justice League: Gods and Monsters Chronicles",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Adventure",
      "Science-Fiction"
    ],
    "piattaforma": "Machinima",
    "url": "https://www.tvmaze.com/shows/10420/justice-league-gods-and-monsters-chronicles",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 468,
    "nome": "Shimmer Women Athletes",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "WWNLIVE",
    "url": "http://shimmerwrestling.blogspot.com/",
    "anno": 2005,
    "lingua": "English"
  },
  {
    "id": 469,
    "nome": "One Mississippi",
    "regista": "Tig Notaro",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.com/One-Mississippi-Season-1/dp/B08B4B8425",
    "anno": 2015,
    "lingua": "English",
    "trailer": "Cb5VUOalPjk"
  },
  {
    "id": 470,
    "nome": "Craft Wars",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "TLC",
    "url": "https://www.tvmaze.com/shows/10456/craft-wars",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 471,
    "nome": "The Lost Tomb",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Adventure",
      "Mystery"
    ],
    "piattaforma": "iQIYI",
    "url": "http://www.daomubiji.com/dao-mu-bi-ji-quan-ji",
    "anno": 2015,
    "lingua": "Chinese"
  },
  {
    "id": 472,
    "nome": "Reiff für die Insel",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Das Erste",
    "url": "https://www.tvmaze.com/shows/10481/reiff-fur-die-insel",
    "anno": 2012,
    "lingua": "German"
  },
  {
    "id": 473,
    "nome": "Messy Goes to OKIDO",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "BBC iPlayer",
    "url": "https://www.bbc.co.uk/iplayer/episodes/b0bpmqrm/messy-goes-to-okido",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 474,
    "nome": "Kopspijkers",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "NPO 3",
    "url": "https://www.tvmaze.com/shows/10515/kopspijkers",
    "anno": 2004,
    "lingua": "Dutch"
  },
  {
    "id": 475,
    "nome": "Plaza de España",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "TVE",
    "url": "http://www.rtve.es/television/plaza-espana/",
    "anno": 2011,
    "lingua": "Spanish"
  },
  {
    "id": 476,
    "nome": "Our Women's Football Team",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "KCTV",
    "url": "https://www.tvmaze.com/shows/10522/our-womens-football-team",
    "anno": 2011,
    "lingua": "Korean"
  },
  {
    "id": 477,
    "nome": "Original Drama Shorts",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/p02w3z6p",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 478,
    "nome": "Funny Valentines",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/p065rw5z/episodes/guide",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 479,
    "nome": "Comedy Shorts",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/p065rvxv",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 480,
    "nome": "Matt Berry Does...",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/p02mwdx3/episodes/guide",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 481,
    "nome": "Women Who Spit",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/p02q2wb3",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 482,
    "nome": "British Muslim Comedy",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/p065rwbh/episodes/guide",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 483,
    "nome": "Private View",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/p026c0n2",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 484,
    "nome": "My Jihad",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Romance"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/p02ty5wz",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 485,
    "nome": "Music Box with Guy Garvey",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Music"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/p02x20qc",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 486,
    "nome": "London Fashion Week",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/p032l8hz",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 487,
    "nome": "Match of the Day 3",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/p02zdw9w",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 488,
    "nome": "FA Cup Catch-Up",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/b04t6pty",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 489,
    "nome": "The Apprentice: Rap Up",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Music"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/p03423zn",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 490,
    "nome": "The Apprentice: Honest Subtitles",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/p034244d",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 491,
    "nome": "Frank Skinner on Demand With...",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/p036xckt",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 492,
    "nome": "PBS News Weekend",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "PBS",
    "url": "https://www.pbs.org/newshour/tag/newshour-weekend",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 493,
    "nome": "Caravan TV Destination",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Frontrunner",
    "url": "https://www.tvmaze.com/shows/10565/caravan-tv-destination",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 494,
    "nome": "EastEnders: Back to Ours",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/b05p9v0p",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 495,
    "nome": "Japan Animator Expo",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Adventure",
      "Anime"
    ],
    "piattaforma": "Niconico",
    "url": "https://www.tvmaze.com/shows/10574/japan-animator-expo",
    "anno": 2014,
    "lingua": "Japanese"
  },
  {
    "id": 496,
    "nome": "Скалолазка",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "Новый Иллюзион",
    "url": "http://etvnet.com/tv/serialyi-online/skalolazka-rozhdennaya-mechtat/942998/",
    "anno": 2015,
    "lingua": "Russian"
  },
  {
    "id": 497,
    "nome": "Mobile Suit Gundam Thunderbolt",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Anime",
      "Science-Fiction",
      "War"
    ],
    "piattaforma": "Crunchyroll",
    "url": "http://big-3.jp/bigsuperior/gundam-thunderbolt/",
    "anno": 2015,
    "lingua": "Japanese"
  },
  {
    "id": 498,
    "nome": "NCAA Men of March",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "CBS Sports Network",
    "url": "http://www.cbssports.com/video/player/videos/586964035903/0/ncaa-men-of-march",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 499,
    "nome": "Всё как у зверей",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Nature",
      "Travel"
    ],
    "piattaforma": "YouTube",
    "url": "http://vsekakuzverei.com/",
    "anno": 2013,
    "lingua": "Russian"
  },
  {
    "id": 500,
    "nome": ":Dryvrs",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/playlist?list=PLuZsbIYqvXuDj2uT56uSJPWYdFlp-usdF",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 501,
    "nome": "Mundo de Sofia",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "SIC Mulher",
    "url": "http://sicmulher.sapo.pt/programas/mundo-de-sofia",
    "anno": 0,
    "lingua": "Portuguese"
  },
  {
    "id": 502,
    "nome": "France Kbek",
    "regista": "Jérémie Galan",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "OCS Max",
    "url": "http://www.ocs.fr/serie/francekbek",
    "anno": 2014,
    "lingua": "French"
  },
  {
    "id": 503,
    "nome": "Flugstaffel Meinecke",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Adventure"
    ],
    "piattaforma": "DFF",
    "url": "https://www.tvmaze.com/shows/10733/flugstaffel-meinecke",
    "anno": 1990,
    "lingua": "German"
  },
  {
    "id": 504,
    "nome": "Treffpunkt Flughafen",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "DFF",
    "url": "https://www.tvmaze.com/shows/10754/treffpunkt-flughafen",
    "anno": 1986,
    "lingua": "German"
  },
  {
    "id": 505,
    "nome": "Na sygnale",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "TVP2",
    "url": "http://www.nasygnale.tvp.pl/13792613/o-serialu/o-serialu",
    "anno": 2014,
    "lingua": "Polish"
  },
  {
    "id": 506,
    "nome": "Z: The Beginning of Everything",
    "regista": "Nicole Yorkin",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.com/Z-The-Beginning-of-Everything/dp/B017APVDEO",
    "anno": 2015,
    "lingua": "English",
    "trailer": "-yNBZAN-gaI"
  },
  {
    "id": 507,
    "nome": "Danger & Eggs",
    "regista": "Will McRobb",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Children"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.com/Danger-Eggs/dp/B016J3ZZ74",
    "anno": 2015,
    "lingua": "English",
    "trailer": "e3PQ67rwaCU"
  },
  {
    "id": 508,
    "nome": "Strike the Blood",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Anime",
      "Fantasy"
    ],
    "piattaforma": "Indipendente",
    "url": "http://www.strike-the-blood.com/",
    "anno": 2013,
    "lingua": "Japanese"
  },
  {
    "id": 509,
    "nome": "Разбор полётов",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "http://stopgame.ru/razbor/new",
    "anno": 2014,
    "lingua": "Russian"
  },
  {
    "id": 510,
    "nome": "Niko and the Sword of Light",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Adventure",
      "Fantasy"
    ],
    "piattaforma": "Prime Video",
    "url": "http://www.nikoandtheswordoflight.com",
    "anno": 2017,
    "lingua": "English",
    "trailer": "XP_-OC_WAtg"
  },
  {
    "id": 511,
    "nome": "История серии Metal Gear",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "http://stopgame.ru/games_history/new",
    "anno": 2012,
    "lingua": "Russian"
  },
  {
    "id": 512,
    "nome": "Rien de 9",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "http://www.riende9.com/",
    "anno": 2008,
    "lingua": "French"
  },
  {
    "id": 513,
    "nome": "EastSiders",
    "regista": "Kit Williamson",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Romance"
    ],
    "piattaforma": "Vimeo",
    "url": "https://vimeo.com/ondemand/eastsiderstheseries",
    "anno": 2013,
    "lingua": "English",
    "trailer": "CoHcCnOGs28"
  },
  {
    "id": 514,
    "nome": "Трое из Простоквашино",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Children",
      "Family"
    ],
    "piattaforma": "Okko",
    "url": "https://okko.tv/serial/prostokvashino",
    "anno": 1978,
    "lingua": "Russian"
  },
  {
    "id": 515,
    "nome": "LARPs: The Series",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Fantasy"
    ],
    "piattaforma": "YouTube",
    "url": "http://www.larpstheseries.com",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 516,
    "nome": "Riget Exodus",
    "regista": "Lars Von Trier",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Horror"
    ],
    "piattaforma": "Viaplay",
    "url": "https://www.tvmaze.com/shows/10991/riget-exodus",
    "anno": 1994,
    "lingua": "Danish",
    "trailer": "5BsU22q8a2Q"
  },
  {
    "id": 517,
    "nome": "Малышарики",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/playlist?list=PLyzaCCUCg420KedK8tCe8dc4y0145SOy-",
    "anno": 2015,
    "lingua": "Russian"
  },
  {
    "id": 518,
    "nome": "Back Roads",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Travel"
    ],
    "piattaforma": "ABC iview",
    "url": "https://iview.abc.net.au/show/back-roads/",
    "anno": 2015,
    "lingua": "English",
    "trailer": "O-7JxdSVjDE"
  },
  {
    "id": 519,
    "nome": "Out with Dad",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/11056/out-with-dad",
    "anno": 2010,
    "lingua": "English"
  },
  {
    "id": 520,
    "nome": "Trzy szalone zera",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Adventure",
      "Children"
    ],
    "piattaforma": "TVP1",
    "url": "https://www.tvmaze.com/shows/11062/trzy-szalone-zera",
    "anno": 2000,
    "lingua": "Polish"
  },
  {
    "id": 521,
    "nome": "Lokatorzy",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "TVP1",
    "url": "https://www.tvmaze.com/shows/11114/lokatorzy",
    "anno": 2000,
    "lingua": "Polish"
  },
  {
    "id": 522,
    "nome": "Flaunt",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "ShowBiz",
    "url": "https://www.tvmaze.com/shows/11144/flaunt",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 523,
    "nome": "American Country",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Music"
    ],
    "piattaforma": "ShowBiz",
    "url": "http://www.irelandwestmusictv.ie/david-angelina/",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 524,
    "nome": "The Lawrence John Show",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "ShowBiz",
    "url": "http://www.irelandwestmusictv.ie/tv-shows/the-lawrence-john-show/",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 525,
    "nome": "Школа доктора Комаровского",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Family",
      "Medical"
    ],
    "piattaforma": "Інтер",
    "url": "http://www.komarovskiy.net",
    "anno": 2010,
    "lingua": "Russian"
  },
  {
    "id": 526,
    "nome": "Part Timers",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Action"
    ],
    "piattaforma": "YouTube",
    "url": "http://www.smosh.com",
    "anno": 2016,
    "lingua": "English",
    "trailer": "7q804RD867g"
  },
  {
    "id": 527,
    "nome": "Un Amore e una Vendetta",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime",
      "Mystery"
    ],
    "piattaforma": "Canale 5",
    "url": "https://www.tvmaze.com/shows/11236/un-amore-e-una-vendetta",
    "anno": 2011,
    "lingua": "Italian"
  },
  {
    "id": 528,
    "nome": "Другая жизнь",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Первый канал",
    "url": "https://www.tvmaze.com/shows/11237/drugaa-zizn",
    "anno": 2003,
    "lingua": "Russian"
  },
  {
    "id": 529,
    "nome": "Het Klapsalon",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Play",
    "url": "http://vier.be/hetklapsalon",
    "anno": 0,
    "lingua": "Dutch"
  },
  {
    "id": 530,
    "nome": "Kalp Hırsizi",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Romance"
    ],
    "piattaforma": "ATV",
    "url": "http://www.atv.com.tr/webtv/kalp-hirsizi/bolum/7?id=63880bcb-92bf-4fee-b126-ff8f920ec346",
    "anno": 2014,
    "lingua": "Turkish"
  },
  {
    "id": 531,
    "nome": "Couple-ish",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/11272/couple-ish",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 532,
    "nome": "Our School",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/cbbc/shows/our-school",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 533,
    "nome": "Своя чужая",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Crime"
    ],
    "piattaforma": "Россия 1",
    "url": "http://russia.tv/brand/show/brand_id/59597",
    "anno": 2015,
    "lingua": "Russian"
  },
  {
    "id": 534,
    "nome": "Between the Lines with Barry Kibrick",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://youtube.com/c/BarryKibrickOfficial",
    "anno": 0,
    "lingua": "English"
  },
  {
    "id": 535,
    "nome": "Тест на беременность",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Romance",
      "Medical"
    ],
    "piattaforma": "КИОН",
    "url": "https://kion.ru/video/serial/656655888/season/675307593/episode/675399571",
    "anno": 2014,
    "lingua": "Russian"
  },
  {
    "id": 536,
    "nome": "I Do",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/playlist?list=PLGu1Mx9GTp0RLl9pbVkrBjIYJUpaQmoka",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 537,
    "nome": "A Dal",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Music"
    ],
    "piattaforma": "Duna TV",
    "url": "https://mediaklikk.hu/musor/a-dal-2025/",
    "anno": 2012,
    "lingua": "Hungarian"
  },
  {
    "id": 538,
    "nome": "Independent Spirit Awards",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/@filmindependent/streams",
    "anno": 1986,
    "lingua": "English"
  },
  {
    "id": 539,
    "nome": "Wu Xin: The Monster Killer",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Adventure"
    ],
    "piattaforma": "Sohu TV",
    "url": "https://tv.sohu.com/item/MTIzMjIzOA==.html",
    "anno": 2015,
    "lingua": "Chinese"
  },
  {
    "id": 540,
    "nome": "Class",
    "regista": "Derek Ritchie",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Fantasy",
      "Science-Fiction"
    ],
    "piattaforma": "BBC Three",
    "url": "http://www.bbc.co.uk/programmes/p048h1bz",
    "anno": 2016,
    "lingua": "English",
    "trailer": "PAycTsDzW-w"
  },
  {
    "id": 541,
    "nome": "Hank Parker's Outdoor Magazine",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Sports"
    ],
    "piattaforma": "Outdoor Channel",
    "url": "http://outdoorchannel.com/hank-parkers-outdoor-magazine",
    "anno": 1992,
    "lingua": "English"
  },
  {
    "id": 542,
    "nome": "Batman Unlimited",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Children",
      "Science-Fiction"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/channel/UCyu8StPfZWapR6rfW_JgqcA",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 543,
    "nome": "Вверх ногами, или Где-то в том лесу",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/user/MasterfilmCompany",
    "anno": 0,
    "lingua": "Russian"
  },
  {
    "id": 544,
    "nome": "Mesternes Mester",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Sports"
    ],
    "piattaforma": "NRK TV",
    "url": "https://tv.nrk.no/serie/mesternes-mester",
    "anno": 2009,
    "lingua": "Norwegian"
  },
  {
    "id": 545,
    "nome": "On the Camino de Santiago",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Travel"
    ],
    "piattaforma": "National Geographic",
    "url": "http://www.natgeotv.com.au/tv/on-the-camino-de-santiago/",
    "anno": 2009,
    "lingua": "Spanish"
  },
  {
    "id": 546,
    "nome": "Hver gang vi møtes",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Music"
    ],
    "piattaforma": "TV 2 Play",
    "url": "https://play.tv2.no/programmer/underholdning/hver-gang-vi-moetes",
    "anno": 2012,
    "lingua": "Norwegian"
  },
  {
    "id": 547,
    "nome": "Animal Families",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Adventure",
      "Nature"
    ],
    "piattaforma": "5",
    "url": "https://www.tvmaze.com/shows/11507/animal-families",
    "anno": 2009,
    "lingua": "English"
  },
  {
    "id": 548,
    "nome": "Die Stadt und die Macht",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Das Erste",
    "url": "http://www.daserste.de/unterhaltung/serie/die-stadt-und-die-macht/index.html",
    "anno": 2016,
    "lingua": "German"
  },
  {
    "id": 549,
    "nome": "Затмение",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Romance"
    ],
    "piattaforma": "Україна",
    "url": "https://kanalukraina.tv/ru/programs/t-s-zatmenie",
    "anno": 2016,
    "lingua": "Russian"
  },
  {
    "id": 550,
    "nome": "Guns & Gear",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Sportsman Channel",
    "url": "http://www.thesportsmanchannel.com/shows/guns-gear/",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 551,
    "nome": "Het Wilde Oosten",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "RTL5",
    "url": "https://www.tvmaze.com/shows/11626/het-wilde-oosten",
    "anno": 2013,
    "lingua": "Dutch"
  },
  {
    "id": 552,
    "nome": "We zijn weer thuis",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "NPO 3",
    "url": "https://www.tvmaze.com/shows/11642/we-zijn-weer-thuis",
    "anno": 1989,
    "lingua": "Dutch"
  },
  {
    "id": 553,
    "nome": "The Void",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "http://artspear.com/projects/void-s1/",
    "anno": 2011,
    "lingua": "English"
  },
  {
    "id": 554,
    "nome": "Waltz",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "NPO 2",
    "url": "http://www.vpro.nl/speel.VARA_101134349.html",
    "anno": 2006,
    "lingua": "Dutch"
  },
  {
    "id": 555,
    "nome": "Mixed Up",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "NPO 3",
    "url": "https://www.tvmaze.com/shows/11704/mixed-up",
    "anno": 2011,
    "lingua": "Dutch"
  },
  {
    "id": 556,
    "nome": "Raveleijn",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "RTL4",
    "url": "https://www.tvmaze.com/shows/11731/raveleijn",
    "anno": 2011,
    "lingua": "Dutch"
  },
  {
    "id": 557,
    "nome": "Shrink",
    "regista": "Darren Oderinde",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/11753/shrink",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 558,
    "nome": "MidWest Outdoors",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Pursuit Channel",
    "url": "http://pursuitchannel.com/portfolio/midwest-outdoors/",
    "anno": 1985,
    "lingua": "English"
  },
  {
    "id": 559,
    "nome": "Neonletters",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "NPO 3",
    "url": "https://www.tvmaze.com/shows/11815/neonletters",
    "anno": 2010,
    "lingua": "Dutch"
  },
  {
    "id": 560,
    "nome": "Requiem",
    "regista": "Kris Mrksa",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Thriller",
      "Mystery"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/p05td61g",
    "anno": 2018,
    "lingua": "English",
    "trailer": "vlOk23dC98Q"
  },
  {
    "id": 561,
    "nome": "Mensen zoals jij en ik",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 2",
    "url": "https://www.tvmaze.com/shows/11843/mensen-zoals-jij-en-ik",
    "anno": 1981,
    "lingua": "Dutch"
  },
  {
    "id": 562,
    "nome": "4th and Forever",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "CuriosityStream",
    "url": "https://curiositystream.com/video/3864",
    "anno": 2011,
    "lingua": "English"
  },
  {
    "id": 563,
    "nome": "Loenatik",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 3",
    "url": "https://www.tvmaze.com/shows/11851/loenatik",
    "anno": 1995,
    "lingua": "Dutch"
  },
  {
    "id": 564,
    "nome": "De Bereboot",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 3",
    "url": "https://www.tvmaze.com/shows/11853/de-bereboot",
    "anno": 0,
    "lingua": "Dutch"
  },
  {
    "id": 565,
    "nome": "Jarrett Edwards Outdoors",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Pursuit Channel",
    "url": "http://www.jarrettedwardsoutdoors.com/",
    "anno": 2008,
    "lingua": "English"
  },
  {
    "id": 566,
    "nome": "Dota 2 Play Like",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/channel/UCBdeLc3WC-BCVWDOpyR6zmw",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 567,
    "nome": "Star Trek: New Voyages",
    "regista": "James Cawley",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Adventure",
      "Science-Fiction"
    ],
    "piattaforma": "stnv.de",
    "url": "http://www.stnv.de/",
    "anno": 2004,
    "lingua": "English"
  },
  {
    "id": 568,
    "nome": "Любить нельзя ненавидеть",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Romance"
    ],
    "piattaforma": "Новый Иллюзион",
    "url": "https://russia.tv/anons/show/brand_id/61035/episode_id/1333433/",
    "anno": 2015,
    "lingua": "Russian"
  },
  {
    "id": 569,
    "nome": "Время дочерей",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "Новый Иллюзион",
    "url": "https://russia.tv/brand/show/brand_id/61252/",
    "anno": 2016,
    "lingua": "Russian"
  },
  {
    "id": 570,
    "nome": "Keltic Nashville",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Music"
    ],
    "piattaforma": "Music & Memories",
    "url": "https://www.tvmaze.com/shows/11979/keltic-nashville",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 571,
    "nome": "Country Jamboree",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Music"
    ],
    "piattaforma": "Music & Memories",
    "url": "https://www.tvmaze.com/shows/11980/country-jamboree",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 572,
    "nome": "Janey Kirk Show",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Music"
    ],
    "piattaforma": "Music & Memories",
    "url": "https://www.tvmaze.com/shows/11988/janey-kirk-show",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 573,
    "nome": "6 Music Festival",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Music"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "https://www.bbc.co.uk/backstage/6musicfestival/",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 574,
    "nome": "TOME: Terrain of Magical Expertise",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/playlist?list=PLIthb_HwSFaERKEPc01Lxnht4B6I5igQE",
    "anno": 2011,
    "lingua": "English"
  },
  {
    "id": 575,
    "nome": "Her Story",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "YouTube",
    "url": "http://herstoryshow.com/",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 576,
    "nome": "Celebrity Paranormal Lockdown",
    "regista": "Anthony Colliano",
    "tipologia": "serie",
    "generi": [
      "Supernatural"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/12022/celebrity-paranormal-lockdown",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 577,
    "nome": "Arm in Nederland? Eigen schuld!",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 2",
    "url": "https://www.tvmaze.com/shows/12028/arm-in-nederland-eigen-schuld",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 578,
    "nome": "Wolf Creek",
    "regista": "Lisa Scott",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Horror",
      "Thriller"
    ],
    "piattaforma": "Stan",
    "url": "http://www.wolfcreek.com.au",
    "anno": 2016,
    "lingua": "English",
    "trailer": "devWwSCw12A"
  },
  {
    "id": 579,
    "nome": "Temptation Island",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Romance"
    ],
    "piattaforma": "Streamz",
    "url": "https://streamz.be/streamz/temptation-island~7ef944bd-960e-438d-a26f-f15a5a734007",
    "anno": 2002,
    "lingua": "Dutch"
  },
  {
    "id": 580,
    "nome": "Petter uteligger",
    "regista": "Petter Nyquist",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "TV 2 Play",
    "url": "https://play.tv2.no/programmer/fakta/petter-uteligger",
    "anno": 2015,
    "lingua": "Norwegian"
  },
  {
    "id": 581,
    "nome": "Baman Piderman",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Adult"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/show/bamanpiderman",
    "anno": 2009,
    "lingua": "English"
  },
  {
    "id": 582,
    "nome": "The Annoying Orange",
    "regista": "Dane Boedigheimer",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/user/realannoyingorange",
    "anno": 2009,
    "lingua": "English",
    "trailer": "a8W8lRSm0gg"
  },
  {
    "id": 583,
    "nome": "Italian Spiderman",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Action",
      "Adventure"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/user/dariotown/",
    "anno": 2008,
    "lingua": "English"
  },
  {
    "id": 584,
    "nome": "Человек против мозга",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "ЧЕ!",
    "url": "http://chetv.ru/show/chelovek_protiv_mozga/",
    "anno": 2016,
    "lingua": "Russian"
  },
  {
    "id": 585,
    "nome": "The Kicks",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Children",
      "Sports"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.com/dp/B00Z89L6JW",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 586,
    "nome": "Operation Ouch!",
    "regista": "John Russell",
    "tipologia": "serie",
    "generi": [
      "Children"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/cbbc/shows/operation-ouch",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 587,
    "nome": "Historia polskiego rocka",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Music",
      "History"
    ],
    "piattaforma": "TVN",
    "url": "https://www.tvmaze.com/shows/12156/historia-polskiego-rocka",
    "anno": 2008,
    "lingua": "Polish"
  },
  {
    "id": 588,
    "nome": "Deep Space 69",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Adventure",
      "Science-Fiction"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/show/deepspace69/",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 589,
    "nome": "AKB600sec.",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NTV",
    "url": "https://www.tvmaze.com/shows/12208/akb600sec",
    "anno": 2010,
    "lingua": "Japanese"
  },
  {
    "id": 590,
    "nome": "JourneyQuest",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Adventure",
      "Fantasy"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/12221/journeyquest",
    "anno": 2010,
    "lingua": "English"
  },
  {
    "id": 591,
    "nome": "Gays: The Series",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy"
    ],
    "piattaforma": "Vimeo",
    "url": "https://gaystheseries.wordpress.com",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 592,
    "nome": "På spåret",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "SVT Play",
    "url": "https://www.svtplay.se/pa-sparet",
    "anno": 1987,
    "lingua": "Swedish"
  },
  {
    "id": 593,
    "nome": "Sweet Temptation",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Naver TV",
    "url": "https://www.tvmaze.com/shows/12260/sweet-temptation",
    "anno": 2015,
    "lingua": "Korean"
  },
  {
    "id": 594,
    "nome": "Impares",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Antena 3",
    "url": "http://www.antena3.com/ventas-internacionales/catalogue/series/impares_2011050400628.html",
    "anno": 2008,
    "lingua": "Spanish"
  },
  {
    "id": 595,
    "nome": "Storytellers",
    "regista": "Joey Graceffa",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Fantasy",
      "Thriller"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/playlist?list=PLRfpyIF9ZtKJmtYx5SXB_9VUd1xh90_zg",
    "anno": 2013,
    "lingua": "English",
    "trailer": "xT-yfEd8Ais"
  },
  {
    "id": 596,
    "nome": "Enormous",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Adventure",
      "Science-Fiction"
    ],
    "piattaforma": "Machinima",
    "url": "https://www.tvmaze.com/shows/12322/enormous",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 597,
    "nome": "StartUp",
    "regista": "Adam Brody",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime",
      "Thriller"
    ],
    "piattaforma": "Crackle",
    "url": "http://www.crackle.com/startup/",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 598,
    "nome": "Clique",
    "regista": "Gabriel Silver",
    "tipologia": "serie",
    "generi": [
      "Crime",
      "Thriller",
      "Mystery"
    ],
    "piattaforma": "BBC Three",
    "url": "https://www.bbc.co.uk/programmes/b03bfj2q",
    "anno": 2017,
    "lingua": "English",
    "trailer": "lrymARfT5J0"
  },
  {
    "id": 599,
    "nome": "Live from the BBC",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "BBC Three",
    "url": "https://www.bbc.co.uk/programmes/b08spttw",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 600,
    "nome": "El ultimo matrimonio feliz",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Romance"
    ],
    "piattaforma": "RCN Televisión",
    "url": "http://www.telenovelas.nl/en/mexican-telenovelas/151-el-sexo-debil.html",
    "anno": 2008,
    "lingua": "Spanish"
  },
  {
    "id": 601,
    "nome": "Entre Nosotras",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "WAPA-TV",
    "url": "http://www.wapa.tv/programas/entrenosotras",
    "anno": 0,
    "lingua": "Spanish"
  },
  {
    "id": 602,
    "nome": "Project Z: History of the Zombie Apocalypse",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Action",
      "Horror"
    ],
    "piattaforma": "Blip",
    "url": "https://web.archive.org/web/20150823190019/http://www.blip.tv/projectz",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 603,
    "nome": "Frog & Friends",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Children"
    ],
    "piattaforma": "NPO 3",
    "url": "https://www.tvmaze.com/shows/12460/frog-friends",
    "anno": 2008,
    "lingua": "Dutch"
  },
  {
    "id": 604,
    "nome": "Хозяйка",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Romance"
    ],
    "piattaforma": "1+1",
    "url": "http://hazyaika.1plus1.ua/",
    "anno": 2016,
    "lingua": "Russian"
  },
  {
    "id": 605,
    "nome": "Safari",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Children"
    ],
    "piattaforma": "Czechoslovak Television",
    "url": "https://www.tvmaze.com/shows/12477/safari",
    "anno": 1986,
    "lingua": "Czech"
  },
  {
    "id": 606,
    "nome": "Я или не я",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Romance"
    ],
    "piattaforma": "КТК",
    "url": "https://www.tvmaze.com/shows/12482/a-ili-ne-a",
    "anno": 2016,
    "lingua": "Russian"
  },
  {
    "id": 607,
    "nome": "Horace and Pete",
    "regista": "Louis C.K.",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy"
    ],
    "piattaforma": "LouisCK.net",
    "url": "https://louisck.net/show/horace-and-pete",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 608,
    "nome": "Miyakawa-ke no Kuufuku",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Anime"
    ],
    "piattaforma": "Ustream",
    "url": "http://miyakawahungry.com/",
    "anno": 2013,
    "lingua": "Japanese"
  },
  {
    "id": 609,
    "nome": "High Stakes Poker",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "PokerGO",
    "url": "https://www.tvmaze.com/shows/12617/high-stakes-poker",
    "anno": 2006,
    "lingua": "English"
  },
  {
    "id": 610,
    "nome": "SportsCenter High-5",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "DisneyNOW",
    "url": "https://www.tvmaze.com/shows/12623/sportscenter-high-5",
    "anno": 2009,
    "lingua": "English"
  },
  {
    "id": 611,
    "nome": "Captain Canuck",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/12663/captain-canuck",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 612,
    "nome": "Cojones",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "NPO 1",
    "url": "http://programma.vara.nl/cojones",
    "anno": 2014,
    "lingua": "Dutch"
  },
  {
    "id": 613,
    "nome": "The UCB Show",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Seeso",
    "url": "https://www.tvmaze.com/shows/12739/the-ucb-show",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 614,
    "nome": "High-end Crush",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Romance"
    ],
    "piattaforma": "Naver TV",
    "url": "http://kjhpro.com/high/",
    "anno": 2015,
    "lingua": "Korean"
  },
  {
    "id": 615,
    "nome": "The Big Picture",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "RTL4",
    "url": "http://www.rtl.nl/bankgiro-loterij-the-big-picture/#!/",
    "anno": 2015,
    "lingua": "Dutch"
  },
  {
    "id": 616,
    "nome": "A 4x4 is Born",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "DIY"
    ],
    "piattaforma": "Discovery",
    "url": "https://www.tvmaze.com/shows/12766/a-4x4-is-born",
    "anno": 2004,
    "lingua": "English"
  },
  {
    "id": 617,
    "nome": "Bashar Momin",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Romance",
      "Thriller"
    ],
    "piattaforma": "Geo Entertainment",
    "url": "https://www.tvmaze.com/shows/12784/bashar-momin",
    "anno": 2014,
    "lingua": "Urdu"
  },
  {
    "id": 618,
    "nome": "Staatsloterij: Puur geluk",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "RTL4",
    "url": "https://www.staatsloterij.nl/over-ons/puur-geluk",
    "anno": 2015,
    "lingua": "Dutch"
  },
  {
    "id": 619,
    "nome": "De Tiende van Tijl",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 2",
    "url": "https://www.avrotros.nl/de-tiende-van-tijl/home/",
    "anno": 2011,
    "lingua": "Dutch"
  },
  {
    "id": 620,
    "nome": "Tørnquistklubben",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "TV 2 Play",
    "url": "https://play.tv2.no/programmer/underholdning/toernquistklubben",
    "anno": 2015,
    "lingua": "Norwegian"
  },
  {
    "id": 621,
    "nome": "Семейный альбом",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Romance"
    ],
    "piattaforma": "Первый канал",
    "url": "http://www.1tv.ru/cinema/fi=8839",
    "anno": 2016,
    "lingua": "Russian"
  },
  {
    "id": 622,
    "nome": "Start Love",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Romance"
    ],
    "piattaforma": "Naver TV",
    "url": "https://www.tvmaze.com/shows/12898/start-love",
    "anno": 2015,
    "lingua": "Korean"
  },
  {
    "id": 623,
    "nome": "Huskestue",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "TV 2 Play",
    "url": "https://play.tv2.no/programmer/underholdning/huskestue/",
    "anno": 2015,
    "lingua": "Norwegian"
  },
  {
    "id": 624,
    "nome": "Scare PewDiePie",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Action",
      "Adventure"
    ],
    "piattaforma": "YouTube Premium",
    "url": "https://www.youtube.com/playlist?list=PLYH8WvNV1YEmL5mviAZ_jxS76yB5-WDh2",
    "anno": 2016,
    "lingua": "English",
    "trailer": "r6oX7zAjMsE"
  },
  {
    "id": 625,
    "nome": "Training Tunes",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Music"
    ],
    "piattaforma": "BBC Three",
    "url": "http://www.bbc.co.uk/programmes/p03j0ktc",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 626,
    "nome": "Bridezillas",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "All Reality",
    "url": "http://www.wetv.com/shows/bridezillas",
    "anno": 2004,
    "lingua": "English"
  },
  {
    "id": 627,
    "nome": "Майор «Вихрь»",
    "regista": "Евгений Ташков",
    "tipologia": "serie",
    "generi": [
      "Adventure",
      "War"
    ],
    "piattaforma": "ЦТ СССР",
    "url": "https://www.tvmaze.com/shows/12948/major-vihr",
    "anno": 1967,
    "lingua": "Russian"
  },
  {
    "id": 628,
    "nome": "When Love Comes to Town",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Romance"
    ],
    "piattaforma": "Nine Network",
    "url": "https://www.tvmaze.com/shows/12974/when-love-comes-to-town",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 629,
    "nome": "Neste Sommer",
    "regista": "Kristian Strand Sinkerud",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "HBO Max",
    "url": "https://play.max.com/show/a0dd47da-8ad9-4b79-959d-8fff85d50b9f",
    "anno": 2014,
    "lingua": "Norwegian"
  },
  {
    "id": 630,
    "nome": "Родина ждёт",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Adventure"
    ],
    "piattaforma": "Первый канал",
    "url": "http://www.1tv.ru/cinema/fi=1902",
    "anno": 2003,
    "lingua": "Russian"
  },
  {
    "id": 631,
    "nome": "Street Kitchen",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Food"
    ],
    "piattaforma": "RTL",
    "url": "https://www.tvmaze.com/shows/13090/street-kitchen",
    "anno": 2015,
    "lingua": "Hungarian"
  },
  {
    "id": 632,
    "nome": "Sex in Strange Places",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "BBC Three",
    "url": "http://www.bbc.co.uk/programmes/p03kskp6",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 633,
    "nome": "The Man Who Witnessed 219 Executions",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Crime"
    ],
    "piattaforma": "BBC Three",
    "url": "http://www.bbc.co.uk/programmes/p03jcdjl",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 634,
    "nome": "Ladventures with Thomas Gray",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "BBC Three",
    "url": "http://www.bbc.co.uk/programmes/p04ksxsd",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 635,
    "nome": "Camp WWE",
    "regista": "Seth Green",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "WWE Network",
    "url": "http://network.wwe.com/schedule",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 636,
    "nome": "Gasohug… Rak Tem Thang",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Romance"
    ],
    "piattaforma": "LINE TV",
    "url": "https://www.tvmaze.com/shows/13145/gasohug-rak-tem-thang",
    "anno": 2016,
    "lingua": "Thai"
  },
  {
    "id": 637,
    "nome": "Берег Надежды",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Romance"
    ],
    "piattaforma": "Россия 1",
    "url": "http://russia.tv/brand/show/brand_id/57281/",
    "anno": 2013,
    "lingua": "Russian"
  },
  {
    "id": 638,
    "nome": "Life Hacks Hoax?",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "BBC Three",
    "url": "https://www.tvmaze.com/shows/13155/life-hacks-hoax",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 639,
    "nome": "The Three Brief",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "BBC Three",
    "url": "https://www.tvmaze.com/shows/13157/the-three-brief",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 640,
    "nome": "Helt Perfekt",
    "regista": "Maren K. Onsaker",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "TV 2 Play",
    "url": "https://play.tv2.no/programmer/serier/helt-perfekt",
    "anno": 2011,
    "lingua": "Norwegian"
  },
  {
    "id": 641,
    "nome": "71° nord - Norges tøffeste kjendis",
    "regista": "Alexander Berg-Hansen",
    "tipologia": "serie",
    "generi": [
      "Adventure",
      "Nature"
    ],
    "piattaforma": "HBO Max",
    "url": "https://play.max.com/show/05366f32-8731-4c12-bb16-b0be0c65348c",
    "anno": 2010,
    "lingua": "Norwegian"
  },
  {
    "id": 642,
    "nome": "Cupid's Chocolates",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Anime",
      "Romance"
    ],
    "piattaforma": "Sogou",
    "url": "http://tv.sogou.com/series/w2x4f7rawcxmt4ohzg74xqng.html?vrid=21109101",
    "anno": 2015,
    "lingua": "Chinese"
  },
  {
    "id": 643,
    "nome": "Annie Undocumented",
    "regista": "Brian Yang",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/13201/annie-undocumented",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 644,
    "nome": "Critical Role",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Adventure",
      "Fantasy"
    ],
    "piattaforma": "Twitch",
    "url": "https://critrole.com/shows/critical-role/",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 645,
    "nome": "F*ck That's Delicious",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Food",
      "Travel"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.viceland.com/en_us/show/fck-thats-delicious",
    "anno": 2016,
    "lingua": "English",
    "trailer": "zJRRweFxVxE"
  },
  {
    "id": 646,
    "nome": "Binnenstebuiten",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 2",
    "url": "http://www.kro-ncrv.nl/binnenstebuiten/",
    "anno": 2015,
    "lingua": "Dutch"
  },
  {
    "id": 647,
    "nome": "Choco Bank",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Romance"
    ],
    "piattaforma": "Naver TV",
    "url": "http://tvcast.naver.com/chocobank",
    "anno": 2016,
    "lingua": "Korean"
  },
  {
    "id": 648,
    "nome": "Bajillion Dollar Propertie$",
    "regista": "Kulap Vilaysack",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Pluto TV",
    "url": "https://www.tvmaze.com/shows/13244/bajillion-dollar-propertie",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 649,
    "nome": "Хэлоу, Раша!",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Пятница",
    "url": "http://hello-russia.friday.ru",
    "anno": 2015,
    "lingua": "Russian"
  },
  {
    "id": 650,
    "nome": "Shahrzad",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Romance"
    ],
    "piattaforma": "shahrzadseries.com",
    "url": "http://en.shahrzadseries.com",
    "anno": 2015,
    "lingua": "Persian"
  },
  {
    "id": 651,
    "nome": "Hermanos",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "Telecinco",
    "url": "https://www.tvmaze.com/shows/13296/hermanos",
    "anno": 2014,
    "lingua": "Spanish"
  },
  {
    "id": 652,
    "nome": "Powiedz Tak",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy"
    ],
    "piattaforma": "Polsat",
    "url": "https://www.tvmaze.com/shows/13307/powiedz-tak",
    "anno": 2016,
    "lingua": "Polish"
  },
  {
    "id": 653,
    "nome": "I Love Dick",
    "regista": "Jill Soloway",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Romance"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.com/dp/B01J77H9Z0/",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 654,
    "nome": "Submarine School",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "5",
    "url": "http://www.channel5.com/show/submarine-school",
    "anno": 2011,
    "lingua": "English"
  },
  {
    "id": 655,
    "nome": "WWE Countdown",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Sports"
    ],
    "piattaforma": "WWE Network",
    "url": "https://www.tvmaze.com/shows/13345/wwe-countdown",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 656,
    "nome": "The Cosmopolitans",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy"
    ],
    "piattaforma": "Prime Video",
    "url": "http://www.amazon.com/The-Cosmopolitans/dp/B00MR9XMAM",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 657,
    "nome": "На ножах",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Food"
    ],
    "piattaforma": "1+1",
    "url": "http://www.1plus1.ua/dyvitsya/programy/na-nozhah.html",
    "anno": 2012,
    "lingua": "Ukrainian"
  },
  {
    "id": 658,
    "nome": "Honest Game Trailers",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/playlist?list=PLHkNwtRZFo2g74tWgElcOO2T3WWbN7Aga",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 659,
    "nome": "Honest Trailers",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/playlist?list=PL86F4D497FD3CACCE",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 660,
    "nome": "Van Alle Tijden",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 2",
    "url": "http://www.ntr.nl/site/nieuws/Nieuwe-geschiedenisquiz-Van-Alle-Tijden/163",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 661,
    "nome": "Digging for Britain",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Adventure",
      "History"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/b014hl0d",
    "anno": 2010,
    "lingua": "English"
  },
  {
    "id": 662,
    "nome": "Really",
    "regista": "Michael Nelson",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Prime Video",
    "url": "http://www.amazon.com/Really/dp/B00MR9YENG",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 663,
    "nome": "Cocked",
    "regista": "Chip Vucelich",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Action"
    ],
    "piattaforma": "Prime Video",
    "url": "http://www.amazon.com/Cocked/dp/B00RSGIQT6",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 664,
    "nome": "Salem Rogers: Model of the Year 1998",
    "regista": "Pixie Wespiser",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Prime Video",
    "url": "http://www.amazon.com/Salem-Rogers-Model-Year-1998/dp/B00RSGGEI6",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 665,
    "nome": "Groen Licht",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 2",
    "url": "http://programma.vara.nl/groenlicht/",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 666,
    "nome": "MyMusic",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Music"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/13528/mymusic",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 667,
    "nome": "Super Science Friends",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Adventure"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.facebook.com/supersciencefriends/",
    "anno": 2015,
    "lingua": "English",
    "trailer": "uq8jm0_Wg8Y"
  },
  {
    "id": 668,
    "nome": "ET at the Oscars Live on Pop!",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Pop",
    "url": "https://www.tvmaze.com/shows/13540/et-at-the-oscars-live-on-pop",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 669,
    "nome": "Liv och Horace i Europa – den nya resan",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "SVT1",
    "url": "https://www.svtplay.se/liv-och-horace-i-europa--den-nya-resan",
    "anno": 2016,
    "lingua": "Swedish"
  },
  {
    "id": 670,
    "nome": "Série noire",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Thriller"
    ],
    "piattaforma": "ICI TOU.TV",
    "url": "http://ici.tou.tv/serie-noire",
    "anno": 2014,
    "lingua": "French",
    "trailer": "lu0DaXGKq7A"
  },
  {
    "id": 671,
    "nome": "Diese Kaminskis - Wir legen Sie tiefer!",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "ZDFneo",
    "url": "https://www.zdf-studios.com/de/programmkatalog/international/drama/series/comedy/these-kaminskis",
    "anno": 2014,
    "lingua": "German"
  },
  {
    "id": 672,
    "nome": "Район тьмы. Хроники повседневного зла",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Horror",
      "Thriller"
    ],
    "piattaforma": "YouTube",
    "url": "http://www.dark-area.ru/",
    "anno": 2016,
    "lingua": "Russian"
  },
  {
    "id": 673,
    "nome": "The King and the Playwright: A Jacobean History",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "History"
    ],
    "piattaforma": "BBC Four",
    "url": "http://www.bbc.co.uk/programmes/p00qhsr5",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 674,
    "nome": "Moon Shot",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Google Play",
    "url": "http://lunar.xprize.org/",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 675,
    "nome": "CBBC Official Chart Show",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Music"
    ],
    "piattaforma": "CBBC",
    "url": "http://www.bbc.co.uk/cbbc/shows/cbbc-official-chart-show",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 676,
    "nome": "The Wine Show",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Travel"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.co.uk/dp/B08MD1HV7H/ref=sr_1_3?dchild=1&keywords=the%20wine%20show&qid=1604241900&s=instant-video&sr=1-3",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 677,
    "nome": "Tjockare än vatten",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Thriller"
    ],
    "piattaforma": "Viaplay",
    "url": "https://viaplay.se/serier/tjockare-an-vatten",
    "anno": 2014,
    "lingua": "Swedish",
    "trailer": "Xz42bftiDZU"
  },
  {
    "id": 678,
    "nome": "Living in the Time of Jesus",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "History"
    ],
    "piattaforma": "National Geographic",
    "url": "https://www.tvmaze.com/shows/13777/living-in-the-time-of-jesus",
    "anno": 2010,
    "lingua": "English"
  },
  {
    "id": 679,
    "nome": "I Heart Vampires",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "http://web.archive.org/web/20110217074539/http://www.take180.com/show/I_Heart_Vampires/h1a",
    "anno": 2009,
    "lingua": "English"
  },
  {
    "id": 680,
    "nome": "Lauren verslaat...",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Veronica",
    "url": "http://www.veronicatv.nl/programmas/lauren-verslaat/",
    "anno": 2009,
    "lingua": "Dutch"
  },
  {
    "id": 681,
    "nome": "First Wives Club",
    "regista": "John Skidmore",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "BET+",
    "url": "https://www.bet.plus/shows/first-wives-club/vpn8dt/season-3",
    "anno": 2019,
    "lingua": "English"
  },
  {
    "id": 682,
    "nome": "Whatever this is.",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Vimeo",
    "url": "https://www.tvmaze.com/shows/13825/whatever-this-is",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 683,
    "nome": "Revealed",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "History"
    ],
    "piattaforma": "5",
    "url": "http://www.channel5.com/show/revealed",
    "anno": 2002,
    "lingua": "English"
  },
  {
    "id": 684,
    "nome": "Falling for Challenge",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Romance"
    ],
    "piattaforma": "Naver TV",
    "url": "http://tvcast.naver.com/fallinchallenge",
    "anno": 2015,
    "lingua": "Korean"
  },
  {
    "id": 685,
    "nome": "Live at Gotham",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Comedy Central",
    "url": "http://www.cc.com/shows/live-at-gotham",
    "anno": 2006,
    "lingua": "English"
  },
  {
    "id": 686,
    "nome": "Rough Draft with Reza Aslan",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Ovation",
    "url": "http://www.ovationtv.com/series/rough-draft-with-reza-aslan/",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 687,
    "nome": "Brandpunt",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 2",
    "url": "http://brandpunt.kro.nl/",
    "anno": 2010,
    "lingua": "Dutch"
  },
  {
    "id": 688,
    "nome": "De Wereld Draait Door",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 1",
    "url": "http://dewerelddraaitdoor.vara.nl/",
    "anno": 2014,
    "lingua": "Dutch"
  },
  {
    "id": 689,
    "nome": "UFC NOW",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Sports"
    ],
    "piattaforma": "UFC Fight Pass",
    "url": "http://www.ufc.tv/category/ufc-now",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 690,
    "nome": "Missing Korea",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Romance"
    ],
    "piattaforma": "Naver TV",
    "url": "http://tvcast.naver.com/missingkorea",
    "anno": 2015,
    "lingua": "Korean"
  },
  {
    "id": 691,
    "nome": "Eat Your Sushi",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://youtube.com/channel/UCLMtDePlMyiqv2XC_ByNEVQ",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 692,
    "nome": "All for One",
    "regista": "Sarah Shelson",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/13940/all-for-one",
    "anno": 2016,
    "lingua": "English",
    "trailer": "LugPwttlz_0"
  },
  {
    "id": 693,
    "nome": "British Art at War: Bomberg, Sickert and Nash",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "War",
      "History"
    ],
    "piattaforma": "BBC Four",
    "url": "http://www.bbc.co.uk/programmes/b04j2bt1",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 694,
    "nome": "Hori-san to Miyamura-kun",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Anime",
      "Romance"
    ],
    "piattaforma": "Yahoo! Japan",
    "url": "https://www.tvmaze.com/shows/13977/hori-san-to-miyamura-kun",
    "anno": 2012,
    "lingua": "Japanese"
  },
  {
    "id": 695,
    "nome": "Tiny Commando",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Action",
      "Science-Fiction"
    ],
    "piattaforma": "Yahoo! View",
    "url": "https://www.tvmaze.com/shows/13985/tiny-commando",
    "anno": 2013,
    "lingua": "English",
    "trailer": "YFZyrhacO2M"
  },
  {
    "id": 696,
    "nome": "Urbance",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Science-Fiction"
    ],
    "piattaforma": "Steambot",
    "url": "http://steambotstudios.com/urbance/",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 697,
    "nome": "Chicken Soup for the Soul",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Family"
    ],
    "piattaforma": "ION",
    "url": "https://www.tvmaze.com/shows/13998/chicken-soup-for-the-soul",
    "anno": 1999,
    "lingua": "English"
  },
  {
    "id": 698,
    "nome": "The Fashion Fund",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Prime Video",
    "url": "http://www.amazon.com/The-Fashion-Fund-Season-3/dp/B01B6LVLRW",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 699,
    "nome": "Iedereen schrijft",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 2",
    "url": "http://www.vpro.nl/boeken/programmas/iedereen-schrijft.html",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 700,
    "nome": "Letterkenny",
    "regista": "Jared Keeso",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Crave",
    "url": "https://www.crave.ca/en/series/letterkenny-34584",
    "anno": 2016,
    "lingua": "English",
    "trailer": "pb0JdutNULs"
  },
  {
    "id": 701,
    "nome": "NOS Journaal 20:00",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 1",
    "url": "http://www.npo.nl/nos-journaal-20-00/POMS_S_NOS_059928",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 702,
    "nome": "Immutable Law of First Love",
    "regista": "Nam Goong Yong",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Romance"
    ],
    "piattaforma": "Naver TV",
    "url": "http://tvcast.naver.com/firstlovesyndrome",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 703,
    "nome": "Don't Hug Me I'm Scared",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Horror"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/user/thisisitcollective/videos",
    "anno": 2011,
    "lingua": "English"
  },
  {
    "id": 704,
    "nome": "De Wandeling",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 2",
    "url": "http://www.kro-ncrv.nl/dewandeling",
    "anno": 2004,
    "lingua": "Dutch"
  },
  {
    "id": 705,
    "nome": "De Verandering",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 2",
    "url": "https://www.eo.nl/programmas/de-verandering",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 706,
    "nome": "Comedy Club",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Comedy Central",
    "url": "http://www.comedycentral.hu/shows/comedy-club",
    "anno": 2016,
    "lingua": "Hungarian"
  },
  {
    "id": 707,
    "nome": "The Tick",
    "regista": "Ben Edlund",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Action",
      "Science-Fiction"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.com/dp/B01J776HVW/",
    "anno": 2016,
    "lingua": "English",
    "trailer": "PkBNBxQZbY4"
  },
  {
    "id": 708,
    "nome": "Kruispunt",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 2",
    "url": "http://www.kro-ncrv.nl/kruispunt/",
    "anno": 2008,
    "lingua": "Dutch"
  },
  {
    "id": 709,
    "nome": "De Avond van de filmmuziek",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 1",
    "url": "http://www.npo.nl/de-avond-van-de-filmmuziek/06-03-2016/BNN_101378801",
    "anno": 2014,
    "lingua": "Dutch"
  },
  {
    "id": 710,
    "nome": "Disney Descendants: School of Secrets",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Fantasy"
    ],
    "piattaforma": "DisneyNOW",
    "url": "https://www.tvmaze.com/shows/14141/disney-descendants-school-of-secrets",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 711,
    "nome": "Цена жизни",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime"
    ],
    "piattaforma": "Седьмой канал",
    "url": "http://www.tvc.ru/channel/brand/id/2620/show/episodes",
    "anno": 2013,
    "lingua": "Russian"
  },
  {
    "id": 712,
    "nome": "Het Familiediner",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 1",
    "url": "https://www.npostart.nl/het-familiediner/VPWON_1260609",
    "anno": 2000,
    "lingua": "Dutch"
  },
  {
    "id": 713,
    "nome": "Valerio International",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 3",
    "url": "http://programma.bnn.nl/valeriointernational",
    "anno": 2015,
    "lingua": "Dutch"
  },
  {
    "id": 714,
    "nome": "Anime de Wakaru Shinryounaika",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Anime"
    ],
    "piattaforma": "Mental Anime",
    "url": "http://mental-anime.jp/",
    "anno": 2015,
    "lingua": "Japanese"
  },
  {
    "id": 715,
    "nome": "State of Syn",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "http://stateofsyn.com/",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 716,
    "nome": "Lone Star Lady",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "A&E",
    "url": "https://www.tvmaze.com/shows/14222/lone-star-lady",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 717,
    "nome": "Restoration Australia",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "DIY"
    ],
    "piattaforma": "ABC iview",
    "url": "https://iview.abc.net.au/show/restoration-australia/",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 718,
    "nome": "WHIH News Front",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/channel/UCtJkDqZzoOFYbqwOIFn2Lng",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 719,
    "nome": "Lúzer Fc",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "VIASAT3",
    "url": "http://port.hu/luzer_fc_fc_nerds/pls/fi/films.film_page?i_topic_id=2&i_film_id=85346&i_city_id=-1&i_county_id=-1",
    "anno": 2007,
    "lingua": "Hungarian"
  },
  {
    "id": 720,
    "nome": "The Flatterer",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy"
    ],
    "piattaforma": "Naver TV",
    "url": "https://www.tvmaze.com/shows/14307/the-flatterer",
    "anno": 2015,
    "lingua": "Korean"
  },
  {
    "id": 721,
    "nome": "Onder de radar: Speciale Eenheden",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Crime"
    ],
    "piattaforma": "NPO 3",
    "url": "http://pers.kro-ncrv.nl/programmas/onder-de-radar",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 722,
    "nome": "Forever Young",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "TV Land",
    "url": "https://www.tvmaze.com/shows/14345/forever-young",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 723,
    "nome": "Go Jetters",
    "regista": "Rob Jenkinson",
    "tipologia": "serie",
    "generi": [
      "Children"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/cbeebies/shows/go-jetters",
    "anno": 2015,
    "lingua": "English",
    "trailer": "rPlK63Kt-iQ"
  },
  {
    "id": 724,
    "nome": "The Runner",
    "regista": "Matt Damon",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "go90",
    "url": "https://www.tvmaze.com/shows/14408/the-runner",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 725,
    "nome": "Someday",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Romance"
    ],
    "piattaforma": "OCN",
    "url": "https://www.tvmaze.com/shows/14462/someday",
    "anno": 2006,
    "lingua": "Korean"
  },
  {
    "id": 726,
    "nome": "Boom Boom",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Romance"
    ],
    "piattaforma": "FYI",
    "url": "https://www.tvmaze.com/shows/14463/boom-boom",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 727,
    "nome": "På tur med Dag Otto",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Adventure",
      "Sports"
    ],
    "piattaforma": "TV 2 Play",
    "url": "https://play.tv2.no/programmer/underholdning/paa-tur-med-dag-otto",
    "anno": 2014,
    "lingua": "Norwegian"
  },
  {
    "id": 728,
    "nome": "Volle Zalen",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 2",
    "url": "http://web.avrotros.nl/opium/actueel/nieuw_cultuurprogramma_volle_zalen.aspx",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 729,
    "nome": "Ondersteboven",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 2",
    "url": "http://www.vpro.nl/programmas/ondersteboven.html",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 730,
    "nome": "Two Doors Down",
    "regista": "Catherine Gosling Fuller",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/b072wv8z",
    "anno": 2013,
    "lingua": "English",
    "trailer": "hea7e9iKcTs"
  },
  {
    "id": 731,
    "nome": "Creative Galaxy",
    "regista": "Angela Santomero",
    "tipologia": "serie",
    "generi": [
      "Adventure",
      "Children",
      "Fantasy"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.com/Creative-Galaxy-Season-1/dp/B00CB6VTDS",
    "anno": 2014,
    "lingua": "English",
    "trailer": "5XYXu7woRt0"
  },
  {
    "id": 732,
    "nome": "Downsized",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "WE tv",
    "url": "https://www.tvmaze.com/shows/14524/downsized",
    "anno": 2010,
    "lingua": "English"
  },
  {
    "id": 733,
    "nome": "The Ropes",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "Crackle",
    "url": "https://www.tvmaze.com/shows/14544/the-ropes",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 734,
    "nome": "Nightmare High",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Mystery"
    ],
    "piattaforma": "Naver TV",
    "url": "http://tvcast.naver.com/nightmarehigh",
    "anno": 2016,
    "lingua": "Korean"
  },
  {
    "id": 735,
    "nome": "Monster Jam",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://www.monsterjam.com/en-us/streaming/",
    "anno": 2004,
    "lingua": "English"
  },
  {
    "id": 736,
    "nome": "Тихие сосны",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Thriller",
      "Mystery"
    ],
    "piattaforma": "Россия 1",
    "url": "https://www.tvmaze.com/shows/14637/tihie-sosny",
    "anno": 2010,
    "lingua": "Russian"
  },
  {
    "id": 737,
    "nome": "Addicted",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Family",
      "Romance"
    ],
    "piattaforma": "Weibo",
    "url": "http://www.weibo.com/u/5707898149",
    "anno": 2016,
    "lingua": "Chinese",
    "trailer": "lwkzWWhBNqU"
  },
  {
    "id": 738,
    "nome": "Intrigue in the Bakumatsu - Irohanihoheto",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Action",
      "Anime",
      "Fantasy"
    ],
    "piattaforma": "Yahoo! Japan",
    "url": "https://www.tvmaze.com/shows/14654/intrigue-in-the-bakumatsu-irohanihoheto",
    "anno": 2006,
    "lingua": "Japanese"
  },
  {
    "id": 739,
    "nome": "3Way",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Action",
      "Romance"
    ],
    "piattaforma": "3wayTV.tv",
    "url": "https://www.tvmaze.com/shows/14656/3way",
    "anno": 2008,
    "lingua": "English"
  },
  {
    "id": 740,
    "nome": "De Tafel van Tijs",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 2",
    "url": "https://www.eo.nl/geloven/programma/de-tafel-van-tijs/",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 741,
    "nome": "Le mari de l'ambassadeur",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Adventure"
    ],
    "piattaforma": "France 2",
    "url": "https://www.tvmaze.com/shows/14682/le-mari-de-lambassadeur",
    "anno": 1990,
    "lingua": "French"
  },
  {
    "id": 742,
    "nome": "One Sunny Day",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Romance"
    ],
    "piattaforma": "LINE TV",
    "url": "https://www.tvmaze.com/shows/14705/one-sunny-day",
    "anno": 2014,
    "lingua": "Korean"
  },
  {
    "id": 743,
    "nome": "Brøyt i vei",
    "regista": "Sara Simonsdatter Bakke",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Adventure"
    ],
    "piattaforma": "NRK TV",
    "url": "https://tv.nrk.no/serie/broeyt-i-vei",
    "anno": 2013,
    "lingua": "Norwegian"
  },
  {
    "id": 744,
    "nome": "Tim and Eric's Go Pro Show",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/playlist?list=PLd0iDtAJArnNW3jh84xQsWtiw0UYWXyth",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 745,
    "nome": "Zaczarowany ołówek",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Children"
    ],
    "piattaforma": "TVP1",
    "url": "https://www.tvmaze.com/shows/14764/zaczarowany-olowek",
    "anno": 0,
    "lingua": "Polish"
  },
  {
    "id": 746,
    "nome": "Przygody Myszki",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "TVP1",
    "url": "https://www.tvmaze.com/shows/14766/przygody-myszki",
    "anno": 0,
    "lingua": "Polish"
  },
  {
    "id": 747,
    "nome": "Blauw Bloed",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 2",
    "url": "https://www.eo.nl/blauwbloed",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 748,
    "nome": "Maniac",
    "regista": "Ingeborg Raustøl",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy"
    ],
    "piattaforma": "TV 2 Play",
    "url": "https://play.tv2.no/programmer/humor/maniac",
    "anno": 2015,
    "lingua": "Norwegian",
    "trailer": "yaBzdr1eBI8"
  },
  {
    "id": 749,
    "nome": "Kanjers van Goud",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "RTL4",
    "url": "http://www.rtl.nl/kanjers-van-goud/#!/",
    "anno": 2015,
    "lingua": "Dutch"
  },
  {
    "id": 750,
    "nome": "The P.E.T. Squad Files",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "CW Seed",
    "url": "https://www.tvmaze.com/shows/14819/the-pet-squad-files",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 751,
    "nome": "The Never-Setting Sun",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "WOWOW",
    "url": "http://www.wowow.co.jp/dramaw/shizumanu/",
    "anno": 2016,
    "lingua": "Japanese"
  },
  {
    "id": 752,
    "nome": "The Sound of Your Heart",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy"
    ],
    "piattaforma": "Naver TV",
    "url": "http://tvcast.naver.com/soundofheart",
    "anno": 2016,
    "lingua": "Korean"
  },
  {
    "id": 753,
    "nome": "Путь к себе",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "Россия 1",
    "url": "http://russia.tv/brand/show/brand_id/8543/",
    "anno": 2010,
    "lingua": "Russian"
  },
  {
    "id": 754,
    "nome": "ReLIFE",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Anime"
    ],
    "piattaforma": "Crunchyroll",
    "url": "http://relife-anime.com/",
    "anno": 2016,
    "lingua": "Japanese"
  },
  {
    "id": 755,
    "nome": "SKAM",
    "regista": "Julie Andem",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Romance"
    ],
    "piattaforma": "NRK TV",
    "url": "https://tv.nrk.no/serie/skam",
    "anno": 2015,
    "lingua": "Norwegian",
    "trailer": "yjq4GU3R8VE"
  },
  {
    "id": 756,
    "nome": "Sa Re Ga Ma Pa",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Music"
    ],
    "piattaforma": "ZEE5",
    "url": "https://www.zee5.com/global/tvshows/details/saregamapa-the-next-singing-icon/0-6-2903/rahul-sipligunjs-tribute-to-koti-sa-re-ga-ma-pa-the-next-singing-icon/0-1-manual_6746q7ta51c0",
    "anno": 2016,
    "lingua": "Hindi"
  },
  {
    "id": 757,
    "nome": "Marc-Marie in 't wild",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 1",
    "url": "https://www.tvmaze.com/shows/14874/marc-marie-in-t-wild",
    "anno": 2009,
    "lingua": "Dutch"
  },
  {
    "id": 758,
    "nome": "Puberruil - 10 jaar!",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 3",
    "url": "http://pers.kro-ncrv.nl/programmas/puberruil-zapp/puberruil--10-jaar",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 759,
    "nome": "Buddy Go!",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Anime",
      "Romance"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/14885/buddy-go",
    "anno": 2016,
    "lingua": "Japanese"
  },
  {
    "id": 760,
    "nome": "Squaresville",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/user/squaresvilleseries",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 761,
    "nome": "Go Princess Go",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "LeTV",
    "url": "https://www.tvmaze.com/shows/14921/go-princess-go",
    "anno": 2015,
    "lingua": "Chinese"
  },
  {
    "id": 762,
    "nome": "Connected",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "AOL On",
    "url": "http://aol.com/connected",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 763,
    "nome": "Bloed, zweet en spotlights",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 2",
    "url": "http://web.avrotros.nl/Bloedzweet/Over/",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 764,
    "nome": "Prank Academy",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "YouTube Premium",
    "url": "https://www.youtube.com/playlist?list=PLjq6DwYksrzyWa46DfZWaIHJpJDU7z9cg",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 765,
    "nome": "Foursome",
    "regista": "Selyna Warren",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Romance"
    ],
    "piattaforma": "YouTube Premium",
    "url": "https://www.youtube.com/channel/UCqVDpXKLmKeBU_yyt_QkItQ/playlists",
    "anno": 2016,
    "lingua": "English",
    "trailer": "S_5Ntbv7U20"
  },
  {
    "id": 766,
    "nome": "De Zwarte Lijst",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 3",
    "url": "https://www.tvmaze.com/shows/15015/de-zwarte-lijst",
    "anno": 2012,
    "lingua": "Dutch"
  },
  {
    "id": 767,
    "nome": "Met de deur in huis",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "SBS 6",
    "url": "http://www.sbs6.nl/programmas/met-de-deur-in-huis/",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 768,
    "nome": "He's with Me",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "YouTube",
    "url": "http://www.heswithme.tv/",
    "anno": 2013,
    "lingua": "English",
    "trailer": "Eh3KbaGvucc"
  },
  {
    "id": 769,
    "nome": "The World from Above",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "http://www.skyworks.co.uk/world-from-above/",
    "anno": 2010,
    "lingua": "English",
    "trailer": "-IYnBj0bCP0"
  },
  {
    "id": 770,
    "nome": "Inugami-san to Nekoyama-san",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Anime"
    ],
    "piattaforma": "Niconico",
    "url": "http://www.dreamcreation.co.jp/inuneko/",
    "anno": 2014,
    "lingua": "Japanese"
  },
  {
    "id": 771,
    "nome": "Nyanpire",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Anime",
      "Fantasy"
    ],
    "piattaforma": "Yahoo! Japan",
    "url": "https://www.gonzo.co.jp/works/nyanpire/index.html",
    "anno": 2011,
    "lingua": "Japanese"
  },
  {
    "id": 772,
    "nome": "BROTHERHOOD FINAL FANTASY XV",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Anime",
      "Fantasy"
    ],
    "piattaforma": "Crunchyroll",
    "url": "http://www.crunchyroll.com/brotherhood-final-fantasy-xv",
    "anno": 2016,
    "lingua": "Japanese"
  },
  {
    "id": 773,
    "nome": "Spuiten en Slikken op Reis",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 3",
    "url": "https://www.tvmaze.com/shows/15117/spuiten-en-slikken-op-reis",
    "anno": 2009,
    "lingua": "Dutch"
  },
  {
    "id": 774,
    "nome": "Dream Knight",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Fantasy",
      "Music"
    ],
    "piattaforma": "Naver TV",
    "url": "http://tv.naver.com/jyppictures",
    "anno": 2015,
    "lingua": "Korean"
  },
  {
    "id": 775,
    "nome": "Агентство",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "РЕН ТВ",
    "url": "https://www.tvmaze.com/shows/15142/agentstvo",
    "anno": 2001,
    "lingua": "Russian"
  },
  {
    "id": 776,
    "nome": "Interns of F.I.E.L.D.",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/15162/interns-of-field",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 777,
    "nome": "Hombre de mar",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "El Trece",
    "url": "https://www.tvmaze.com/shows/15176/hombre-de-mar",
    "anno": 1997,
    "lingua": "Spanish"
  },
  {
    "id": 778,
    "nome": "Прерванный полет Гарри Пауэрса",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "History"
    ],
    "piattaforma": "Первый канал",
    "url": "http://www.1tv.com/announce/6974",
    "anno": 2009,
    "lingua": "Russian"
  },
  {
    "id": 779,
    "nome": "Тетя Клава фон Геттен",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Romance"
    ],
    "piattaforma": "ТВ Центр",
    "url": "https://www.tvmaze.com/shows/15200/teta-klava-fon-getten",
    "anno": 2011,
    "lingua": "Russian"
  },
  {
    "id": 780,
    "nome": "Match Up BLOCK B and B1A4",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "SBS",
    "url": "https://www.tvmaze.com/shows/15201/match-up-block-b-and-b1a4",
    "anno": 2011,
    "lingua": "Korean"
  },
  {
    "id": 781,
    "nome": "De Winter Voorbij",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 3",
    "url": "http://sterren.avrotros.nl/programma-s/tv-pips/dewintervoorbij/dewintervoorbij-tv-actueel/",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 782,
    "nome": "The Young Turks",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://www.tytnetwork.com",
    "anno": 2013,
    "lingua": "English",
    "trailer": "mVJcZjwNDdo"
  },
  {
    "id": 783,
    "nome": "Scrapyard Wars",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "http://linustechtips.com",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 784,
    "nome": "Big Jay Oakerson's What's Your F@%ing Deal?!",
    "regista": "Jay Oakerson",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Seeso",
    "url": "https://www.tvmaze.com/shows/15263/big-jay-oakersons-whats-your-fing-deal",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 785,
    "nome": "New York's Funniest",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Seeso",
    "url": "https://www.tvmaze.com/shows/15264/new-yorks-funniest",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 786,
    "nome": "The Guest List: Live from the Barrel House",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Seeso",
    "url": "https://www.seeso.com/view/series/the-guest-list-live-from-the-barrel-house",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 787,
    "nome": "Dead Rising",
    "regista": "Tim Carter",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Action",
      "Horror"
    ],
    "piattaforma": "Crackle",
    "url": "http://www.crackle.com/playlist/2125816/2494902",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 788,
    "nome": "The Comedy Show Show",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Seeso",
    "url": "https://www.tvmaze.com/shows/15267/the-comedy-show-show",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 789,
    "nome": "Руферы",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "ЧЕ!",
    "url": "https://chetv.ru/show/ruferyi/",
    "anno": 2016,
    "lingua": "Russian"
  },
  {
    "id": 790,
    "nome": "Zullen we een spelletje doen?",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "SBS 6",
    "url": "http://www.sbs6.nl/programmas/zullen-we-een-spelletje-doen/",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 791,
    "nome": "СышЫшьШоу",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "НЛО TV",
    "url": "http://nlotv.com/ru/projects/1607",
    "anno": 2014,
    "lingua": "Russian"
  },
  {
    "id": 792,
    "nome": "The Boys",
    "regista": "Karl Urban",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Fantasy",
      "Adult"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.com/dp/B07QQQ52B3",
    "anno": 2019,
    "lingua": "English",
    "trailer": "43H_SZKGZGI"
  },
  {
    "id": 793,
    "nome": "Transformers: Prime Wars Trilogy",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Adventure",
      "Science-Fiction"
    ],
    "piattaforma": "go90",
    "url": "https://www.go90.com/shows/3OhDENwXXKe",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 794,
    "nome": "План \"Б\"",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Thriller"
    ],
    "piattaforma": "НТВ",
    "url": "https://www.tvmaze.com/shows/15306/plan-b",
    "anno": 2008,
    "lingua": "Russian"
  },
  {
    "id": 795,
    "nome": "Lore",
    "regista": "Aaron Mahnke",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Horror",
      "Mystery"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.com/lore",
    "anno": 2017,
    "lingua": "English",
    "trailer": "TPnuT2TLvLQ"
  },
  {
    "id": 796,
    "nome": "Time for Bed with Punam Patel",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Freeform.com",
    "url": "http://freeform.go.com/shows/time-for-bed-with-punam-patel",
    "anno": 2017,
    "lingua": "English"
  },
  {
    "id": 797,
    "nome": "Food Rush",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Food"
    ],
    "piattaforma": "Localish",
    "url": "http://livewellnetwork.com/Food-Rush/8747685",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 798,
    "nome": "Футбол Слуцкого периода",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Матч ТВ",
    "url": "http://matchtv.ru/",
    "anno": 2016,
    "lingua": "Russian"
  },
  {
    "id": 799,
    "nome": "Kismenők",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "TV2",
    "url": "http://tv2.hu/kismenok/",
    "anno": 2016,
    "lingua": "Hungarian"
  },
  {
    "id": 800,
    "nome": "Jupiler League",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "SBS 6",
    "url": "https://www.tvmaze.com/shows/15450/jupiler-league",
    "anno": 2014,
    "lingua": "Dutch"
  },
  {
    "id": 801,
    "nome": "Vroege Vogels",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 2",
    "url": "http://vroegevogels.vara.nl/",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 802,
    "nome": "Marisol",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Las Estrellas",
    "url": "https://www.tvmaze.com/shows/15465/marisol",
    "anno": 1996,
    "lingua": "Spanish"
  },
  {
    "id": 803,
    "nome": "Idiotsitter",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "CC: Studios",
    "url": "https://www.tvmaze.com/shows/15473/idiotsitter",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 804,
    "nome": "Три дороги",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "ТВ Центр",
    "url": "http://www.tvc.ru/channel/brand/id/2635",
    "anno": 2016,
    "lingua": "Russian"
  },
  {
    "id": 805,
    "nome": "EenVandaag",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 1",
    "url": "http://www.eenvandaag.nl/",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 806,
    "nome": "Omdat ik het zeg!",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 2",
    "url": "http://www.ntr.nl/Omdat-ik-het-zeg/198",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 807,
    "nome": "This is Me",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "Prime Video",
    "url": "http://www.amazon.co.uk/This-Is-Me-Season-1/dp/B010EEFD2Q",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 808,
    "nome": "De kennis van nu",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 2",
    "url": "http://www.dekennisvannu.nl/",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 809,
    "nome": "Quantum Break",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Action",
      "Science-Fiction"
    ],
    "piattaforma": "XBOX Live",
    "url": "https://www.tvmaze.com/shows/15619/quantum-break",
    "anno": 2016,
    "lingua": "English",
    "trailer": "ruY1eT9bXiw"
  },
  {
    "id": 810,
    "nome": "NOS Gesprek minister-president",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 1",
    "url": "http://www.npo.nl/zoeken?utf8=%E2%9C%93&q=Minister-president+",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 811,
    "nome": "CBC News Network with Andrew Nichols",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "CBC News Network",
    "url": "https://www.tvmaze.com/shows/15629/cbc-news-network-with-andrew-nichols",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 812,
    "nome": "CBC News Network with Heather Hiscox",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "CBC News Network",
    "url": "https://www.tvmaze.com/shows/15638/cbc-news-network-with-heather-hiscox",
    "anno": 2009,
    "lingua": "English"
  },
  {
    "id": 813,
    "nome": "CBC News Network with Suhana Meharchand",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "CBC News Network",
    "url": "https://www.tvmaze.com/shows/15639/cbc-news-network-with-suhana-meharchand",
    "anno": 2009,
    "lingua": "English"
  },
  {
    "id": 814,
    "nome": "The Outs",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Romance"
    ],
    "piattaforma": "Vimeo",
    "url": "http://www.theouts.com",
    "anno": 2012,
    "lingua": "English",
    "trailer": "9wy3lmuvvh4"
  },
  {
    "id": 815,
    "nome": "Ramm og Tørnquist redder Norge",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Travel"
    ],
    "piattaforma": "TV 2 Play",
    "url": "https://play.tv2.no/programmer/underholdning/ramm-og-toernquist-redder-norge",
    "anno": 2016,
    "lingua": "Norwegian"
  },
  {
    "id": 816,
    "nome": "Bridget in Hollywood",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Net5",
    "url": "http://www.net5.nl/blogs/bridget-in-hollywood/",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 817,
    "nome": "Down Dog",
    "regista": "Richard G. King",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Prime Video",
    "url": "http://www.amazon.com/Down-Dog/dp/B00RSGHQJM",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 818,
    "nome": "Point of Honor",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "Prime Video",
    "url": "http://www.amazon.com/Point-of-Honor/dp/B00RSGFYQE",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 819,
    "nome": "Теория невероятности",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Romance"
    ],
    "piattaforma": "Россия 1",
    "url": "https://russia.tv/brand/show/brand_id/59675/",
    "anno": 2015,
    "lingua": "Russian"
  },
  {
    "id": 820,
    "nome": "Sasami-san@Ganbaranai",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Anime",
      "Romance"
    ],
    "piattaforma": "TBS",
    "url": "http://www.tbs.co.jp/anime/sasami/",
    "anno": 2013,
    "lingua": "Japanese"
  },
  {
    "id": 821,
    "nome": "DC Super Hero Girls",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Science-Fiction"
    ],
    "piattaforma": "YouTube",
    "url": "http://play.dcsuperherogirls.com/en-us",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 822,
    "nome": "Карамель",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Romance"
    ],
    "piattaforma": "ТВ-3",
    "url": "https://www.tvmaze.com/shows/15812/karamel",
    "anno": 2011,
    "lingua": "Russian"
  },
  {
    "id": 823,
    "nome": "Zombie Basement",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Horror"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/15840/zombie-basement",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 824,
    "nome": "Shonen Hollywood",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Anime",
      "Music"
    ],
    "piattaforma": "Tokyo MX",
    "url": "http://king-cr.jp/special/shonen-hollywood-anime/",
    "anno": 2014,
    "lingua": "Japanese"
  },
  {
    "id": 825,
    "nome": "Taste of the Country",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Makeful",
    "url": "http://bemakeful.com/taste-of-the-country-rainy-day-affair/",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 826,
    "nome": "Celebrity Style Story",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "E!",
    "url": "http://www.eonline.com/ca/shows/celebrity_style_story",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 827,
    "nome": "On Story",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "World",
    "url": "http://www.onstory.tv/about-on-story/",
    "anno": 2011,
    "lingua": "English"
  },
  {
    "id": 828,
    "nome": "NCT Life",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Naver TV",
    "url": "http://tvcast.naver.com/smtown",
    "anno": 2016,
    "lingua": "Korean"
  },
  {
    "id": 829,
    "nome": "Electra Woman & Dyna Girl",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Action",
      "Romance"
    ],
    "piattaforma": "fullscreen",
    "url": "https://www.tvmaze.com/shows/16024/electra-woman-dyna-girl",
    "anno": 2016,
    "lingua": "English",
    "trailer": "FtkPbA3J510"
  },
  {
    "id": 830,
    "nome": "Filthy Preppy Teen$",
    "regista": "Curtis Gwinn",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Horror"
    ],
    "piattaforma": "fullscreen",
    "url": "https://www.fullscreen.com/series/filthy-preppy-teens",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 831,
    "nome": "Jack & Dean of All Trades",
    "regista": "Dean Dobbs",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "fullscreen",
    "url": "https://www.fullscreen.com/series/jack-dean-of-all-trades",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 832,
    "nome": "Making Moves",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "fullscreen",
    "url": "https://www.tvmaze.com/shows/16029/making-moves",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 833,
    "nome": "Shane & Friends",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "fullscreen",
    "url": "https://www.fullscreen.com/series/shane-friends",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 834,
    "nome": "Zall Good",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "fullscreen",
    "url": "https://www.fullscreen.com/series/zall-good",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 835,
    "nome": "Il Bello delle Donne",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "Canale 5",
    "url": "https://www.tvmaze.com/shows/16038/il-bello-delle-donne",
    "anno": 2001,
    "lingua": "Italian"
  },
  {
    "id": 836,
    "nome": "Riviera",
    "regista": "Neil Jordan",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime",
      "Thriller"
    ],
    "piattaforma": "Now",
    "url": "https://sky.com/watch/title/series/1b59c2ce-ed03-41cd-916a-4417cae60a8c/riviera/episodes/season-1/episode-1",
    "anno": 2017,
    "lingua": "English",
    "trailer": "pzkv-h3Ee8o"
  },
  {
    "id": 837,
    "nome": "Tin Star",
    "regista": "Jonathan Curling",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime",
      "Thriller"
    ],
    "piattaforma": "Now",
    "url": "https://www.sky.com/watch/channel/sky-atlantic/tin-star",
    "anno": 2017,
    "lingua": "English",
    "trailer": "Rfg9sTTwlW0"
  },
  {
    "id": 838,
    "nome": "Guerrilla",
    "regista": "John Ridley",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "Sky Go",
    "url": "https://www.sky.com/watch/channel/sky-atlantic/guerrilla",
    "anno": 2017,
    "lingua": "English"
  },
  {
    "id": 839,
    "nome": "NerdSports",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Sports"
    ],
    "piattaforma": "Vessel",
    "url": "https://www.vessel.com/shows/nerdsports",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 840,
    "nome": "PBS Idea Channel",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/user/pbsideachannel",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 841,
    "nome": "Totto Terebi",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "NHK",
    "url": "https://www.tvmaze.com/shows/16127/totto-terebi",
    "anno": 2016,
    "lingua": "Japanese"
  },
  {
    "id": 842,
    "nome": "Mulheres Ricas",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Rede Bandeirantes",
    "url": "https://www.tvmaze.com/shows/16132/mulheres-ricas",
    "anno": 2012,
    "lingua": "Portuguese"
  },
  {
    "id": 843,
    "nome": "Fleabag",
    "regista": "Phoebe Waller-Bridge",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy"
    ],
    "piattaforma": "BBC Three",
    "url": "https://www.bbc.co.uk/programmes/p070npjv",
    "anno": 2016,
    "lingua": "English",
    "trailer": "4f3y0t3EaCg"
  },
  {
    "id": 844,
    "nome": "Wake Up, Girl Zoo!",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Anime"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/user/avexnetwork",
    "anno": 2014,
    "lingua": "Japanese"
  },
  {
    "id": 845,
    "nome": "BlackBoxTV",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Horror",
      "Science-Fiction",
      "Thriller"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/user/blackboxtv",
    "anno": 2010,
    "lingua": "English"
  },
  {
    "id": 846,
    "nome": "Vikings: Athelstan's Journal",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Action",
      "History"
    ],
    "piattaforma": "History Channel",
    "url": "https://www.tvmaze.com/shows/16214/vikings-athelstans-journal",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 847,
    "nome": "Snatch",
    "regista": "Helen Flint",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Crime"
    ],
    "piattaforma": "Crackle",
    "url": "http://www.crackle.com/snatch",
    "anno": 2017,
    "lingua": "English"
  },
  {
    "id": 848,
    "nome": "Contra Bandeando",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Bandamax",
    "url": "http://bandamax.tv/programas/contrabandeando",
    "anno": 2013,
    "lingua": "Spanish"
  },
  {
    "id": 849,
    "nome": "Camino a Premios TV y Novelas",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Univision",
    "url": "https://www.tvmaze.com/shows/16275/camino-a-premios-tv-y-novelas",
    "anno": 2014,
    "lingua": "Spanish"
  },
  {
    "id": 850,
    "nome": "Marvel's Agents of S.H.I.E.L.D.: Double Agent",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "ABC.com",
    "url": "https://www.tvmaze.com/shows/16280/marvels-agents-of-shield-double-agent",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 851,
    "nome": "Marvel's Agents of S.H.I.E.L.D.: Academy",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "ABC.com",
    "url": "https://www.tvmaze.com/shows/16281/marvels-agents-of-shield-academy",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 852,
    "nome": "Andries",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 2",
    "url": "https://www.eo.nl/programmas/andries",
    "anno": 2005,
    "lingua": "Dutch"
  },
  {
    "id": 853,
    "nome": "De Tafel van Taal",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 2",
    "url": "https://www.npostart.nl/de-tafel-van-taal/VPWON_1251954",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 854,
    "nome": "Kicke",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 3",
    "url": "http://www.zapp.nl/1712-kicke",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 855,
    "nome": "Пантера",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action"
    ],
    "piattaforma": "РЕН ТВ",
    "url": "https://www.tvmaze.com/shows/16297/pantera",
    "anno": 2007,
    "lingua": "Russian"
  },
  {
    "id": 856,
    "nome": "The Katering Show",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Food"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/user/LeadBalloonTV",
    "anno": 2015,
    "lingua": "English",
    "trailer": "tvZOeIIOL8M"
  },
  {
    "id": 857,
    "nome": "Peter R. de Vries: Internetpesters aangepakt",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "RTL5",
    "url": "http://www.rtl.nl/peter-r-de-vries-internetpesters-aangepakt/#!/",
    "anno": 2015,
    "lingua": "Dutch"
  },
  {
    "id": 858,
    "nome": "Planetarian: Chiisana Hoshi no Yume",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Anime",
      "Science-Fiction"
    ],
    "piattaforma": "Niconico",
    "url": "http://planetarian-project.com/",
    "anno": 2016,
    "lingua": "Japanese"
  },
  {
    "id": 859,
    "nome": "Relationship Status",
    "regista": "Celine Geiger",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Romance"
    ],
    "piattaforma": "go90",
    "url": "https://www.tvmaze.com/shows/16382/relationship-status",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 860,
    "nome": "NOS Koningsdag",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 1",
    "url": "http://www.npo.nl/nos-koningsdag/POMS_S_NOS_515944?source=suggestion&q=koningsda",
    "anno": 2014,
    "lingua": "Dutch"
  },
  {
    "id": 861,
    "nome": "Saxophone",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "KBS2",
    "url": "https://www.tvmaze.com/shows/16396/saxophone",
    "anno": 2002,
    "lingua": "Korean"
  },
  {
    "id": 862,
    "nome": "Minarai Diva",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Anime",
      "Music"
    ],
    "piattaforma": "NOTTV",
    "url": "http://minaraidiva.jp/",
    "anno": 2014,
    "lingua": "Japanese"
  },
  {
    "id": 863,
    "nome": "Molang",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Canal+",
    "url": "https://www.tvmaze.com/shows/16495/molang",
    "anno": 2016,
    "lingua": "Sconosciuta"
  },
  {
    "id": 864,
    "nome": "Oasis",
    "regista": "Rob Bullock",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Science-Fiction"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.com/Oasis/dp/B06X96YZTP",
    "anno": 2017,
    "lingua": "English"
  },
  {
    "id": 865,
    "nome": "River City",
    "regista": "Stephen Greenhorn",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/b006p2xl",
    "anno": 2002,
    "lingua": "English"
  },
  {
    "id": 866,
    "nome": "Время любить",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Romance"
    ],
    "piattaforma": "Россия 1",
    "url": "https://russia.tv/brand/show/brand_id/23428/",
    "anno": 2012,
    "lingua": "Russian"
  },
  {
    "id": 867,
    "nome": "Met Open Armen",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "RTL4",
    "url": "http://www.rtl.nl/met-open-armen/#!/",
    "anno": 2014,
    "lingua": "Dutch"
  },
  {
    "id": 868,
    "nome": "The Rolling Soldier",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "http://www.therollingsoldier.com/",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 869,
    "nome": "Stupid Man, Smart Phone",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Travel"
    ],
    "piattaforma": "BBC Three",
    "url": "http://www.bbc.co.uk/programmes/p03rv90y",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 870,
    "nome": "WWE Monday Night RAW Pre-Show",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Sports"
    ],
    "piattaforma": "WWE Network",
    "url": "http://network.wwe.com/schedule",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 871,
    "nome": "Titan FC",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "UFC Fight Pass",
    "url": "http://www.titanfighting.com",
    "anno": 2006,
    "lingua": "English"
  },
  {
    "id": 872,
    "nome": "AMHQ Early",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "The Weather Channel",
    "url": "https://www.tvmaze.com/shows/16701/amhq-early",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 873,
    "nome": "Верёвка из песка",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Crime",
      "Mystery"
    ],
    "piattaforma": "Первый канал",
    "url": "https://www.tvmaze.com/shows/16719/verevka-iz-peska",
    "anno": 2005,
    "lingua": "Russian"
  },
  {
    "id": 874,
    "nome": "Legends of Wrestling",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "WWE Network",
    "url": "https://www.tvmaze.com/shows/16726/legends-of-wrestling",
    "anno": 2006,
    "lingua": "English"
  },
  {
    "id": 875,
    "nome": "Hoe heurt het eigenlijk?",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 1",
    "url": "http://www.avrotros.nl/hoeheurtheteigenlijk/home/",
    "anno": 2011,
    "lingua": "Dutch"
  },
  {
    "id": 876,
    "nome": "Beyond the Horizon",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "AOL On",
    "url": "http://www.aol.com/beyondthehorizon/",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 877,
    "nome": "Лекарство против страха",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Romance"
    ],
    "piattaforma": "Россия 1",
    "url": "https://www.tvmaze.com/shows/16741/lekarstvo-protiv-straha",
    "anno": 2013,
    "lingua": "Russian"
  },
  {
    "id": 878,
    "nome": "Sudden Master",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/16746/sudden-master",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 879,
    "nome": "WWE Main Event",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Sports"
    ],
    "piattaforma": "Rumble",
    "url": "https://go.rumble.com/wwe/",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 880,
    "nome": "Dumpa",
    "regista": "Anette Staubo",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "NRK TV",
    "url": "https://tv.nrk.no/serie/dumpa",
    "anno": 2014,
    "lingua": "Norwegian"
  },
  {
    "id": 881,
    "nome": "One Night Stand",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy"
    ],
    "piattaforma": "NRK TV",
    "url": "https://tv.nrk.no/serie/one-night-stand",
    "anno": 2016,
    "lingua": "Norwegian"
  },
  {
    "id": 882,
    "nome": "WWE Superstars",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "WWE Network",
    "url": "https://www.tvmaze.com/shows/16770/wwe-superstars",
    "anno": 2009,
    "lingua": "English"
  },
  {
    "id": 883,
    "nome": "Permanent Roommates",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Romance"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.amazon.com/Permanent-Roommates-Season-1/dp/B0CHFCXT7C",
    "anno": 2014,
    "lingua": "Hindi"
  },
  {
    "id": 884,
    "nome": "Bodyhack: Metal Gear Man",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "BBC Three",
    "url": "http://www.bbc.co.uk/programmes/p03tpr4t",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 885,
    "nome": "Леший",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Romance"
    ],
    "piattaforma": "НТВ",
    "url": "https://russia.tv/brand/show/brand_id/6814/",
    "anno": 2006,
    "lingua": "Russian"
  },
  {
    "id": 886,
    "nome": "Ultimate Parkour Challenge",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Sports"
    ],
    "piattaforma": "MTV",
    "url": "https://www.tvmaze.com/shows/16818/ultimate-parkour-challenge",
    "anno": 2010,
    "lingua": "English"
  },
  {
    "id": 887,
    "nome": "High & Low",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Action"
    ],
    "piattaforma": "Hulu Japan",
    "url": "http://high-low.jp/index.php",
    "anno": 2015,
    "lingua": "Japanese"
  },
  {
    "id": 888,
    "nome": "The Filthy Frank Show",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Adult"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/user/TVFilthyFrank",
    "anno": 2011,
    "lingua": "English"
  },
  {
    "id": 889,
    "nome": "Catch Moi",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "Canal+",
    "url": "https://www.tvmaze.com/shows/16867/catch-moi",
    "anno": 2010,
    "lingua": "French"
  },
  {
    "id": 890,
    "nome": "Sweet Sweet Bodyguard",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "SET TV",
    "url": "https://www.tvmaze.com/shows/16904/sweet-sweet-bodyguard",
    "anno": 2012,
    "lingua": "Chinese"
  },
  {
    "id": 891,
    "nome": "Das Traumhotel",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Romance"
    ],
    "piattaforma": "Das Erste",
    "url": "https://www.tvmaze.com/shows/16928/das-traumhotel",
    "anno": 2004,
    "lingua": "German"
  },
  {
    "id": 892,
    "nome": "Рокировка",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Action"
    ],
    "piattaforma": "НТВ",
    "url": "https://www.tvmaze.com/shows/16933/rokirovka",
    "anno": 2004,
    "lingua": "Russian"
  },
  {
    "id": 893,
    "nome": "Varia Americana - In de voetsporen van Abraham Kuyper",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 2",
    "url": "http://www.eo.nl/home/over-de-eo/pers/item/artikel/varia-americana-in-de-voetsporen-van-abraham-kuyper/",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 894,
    "nome": "Hinter Gittern: Der Frauenknast",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "RTL",
    "url": "https://www.tvmaze.com/shows/16964/hinter-gittern-der-frauenknast",
    "anno": 1997,
    "lingua": "German"
  },
  {
    "id": 895,
    "nome": "Huia Rau",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Whakaata Māori",
    "url": "https://www.tvmaze.com/shows/16973/huia-rau",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 896,
    "nome": "Pūkana",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Children"
    ],
    "piattaforma": "Whakaata Māori",
    "url": "http://www.maoritelevision.com/tv/shows/pukana",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 897,
    "nome": "Whānau Living",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Whakaata Māori",
    "url": "http://www.maoritelevision.com/tv/shows/whanau-living",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 898,
    "nome": "Marae",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "TVNZ 1",
    "url": "https://www.tvnz.co.nz/shows/marae",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 899,
    "nome": "Mama Son Learner League",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Whakaata Māori",
    "url": "https://www.tvmaze.com/shows/16987/mama-son-learner-league",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 900,
    "nome": "Te Araroa: Tales from the Trails",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Whakaata Māori",
    "url": "http://www.maoritelevision.com/tv/shows/te-araroa-tales-trails",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 901,
    "nome": "Sidewalk Karaoke",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Whakaata Māori",
    "url": "http://www.maoritelevision.com/tv/shows/sidewalk-karaoke",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 902,
    "nome": "Whawhai",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Whakaata Māori",
    "url": "http://www.maoritelevision.com/tv/shows/whawhai",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 903,
    "nome": "Mataku",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Whakaata Māori",
    "url": "https://www.tvmaze.com/shows/16996/mataku",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 904,
    "nome": "Notruf Hafenkante",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime"
    ],
    "piattaforma": "ZDFmediathek",
    "url": "https://www.zdf.de/serien/notruf-hafenkante",
    "anno": 2007,
    "lingua": "German"
  },
  {
    "id": 905,
    "nome": "Zwei Asse und ein König",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "ZDF",
    "url": "https://www.tvmaze.com/shows/17062/zwei-asse-und-ein-konig",
    "anno": 2000,
    "lingua": "German"
  },
  {
    "id": 906,
    "nome": "Sperling",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "ZDF",
    "url": "https://www.tvmaze.com/shows/17073/sperling",
    "anno": 1996,
    "lingua": "German"
  },
  {
    "id": 907,
    "nome": "The Grand Tour",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Adventure"
    ],
    "piattaforma": "Prime Video",
    "url": "https://www.primevideo.com/detail/0PQETKSPCYRRYT0IFUIS9G1CQ2",
    "anno": 2016,
    "lingua": "English",
    "trailer": "wRkNMvK8UEE"
  },
  {
    "id": 908,
    "nome": "Kara The Animation",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Adventure",
      "Anime"
    ],
    "piattaforma": "NOTTV",
    "url": "https://www.tvmaze.com/shows/17081/kara-the-animation",
    "anno": 2013,
    "lingua": "Japanese"
  },
  {
    "id": 909,
    "nome": "Сын",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "Первый канал",
    "url": "https://kino.1tv.ru/serials/syn",
    "anno": 2016,
    "lingua": "Russian"
  },
  {
    "id": 910,
    "nome": "Freek tegen de stropers",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 3",
    "url": "http://programma.bnn.nl/freekvonk",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 911,
    "nome": "Inside Luxury Travel",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Travel"
    ],
    "piattaforma": "Travel Channel",
    "url": "http://dolcevitaproductions.co.uk/inside-luxury-travel/",
    "anno": 0,
    "lingua": "English"
  },
  {
    "id": 912,
    "nome": "Легенды Дубляжа",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/user/TheRussianDub/",
    "anno": 2013,
    "lingua": "Russian"
  },
  {
    "id": 913,
    "nome": "Magical Egypt",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "History"
    ],
    "piattaforma": "YouTube",
    "url": "http://www.magicalegypt.com",
    "anno": 0,
    "lingua": "English"
  },
  {
    "id": 914,
    "nome": "Red mijn vakantie",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "SBS 6",
    "url": "http://www.sbs6.nl/programmas/red-mijn-vakantie/",
    "anno": 2008,
    "lingua": "Dutch"
  },
  {
    "id": 915,
    "nome": "Leap Year",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/user/theleapyeartv",
    "anno": 2011,
    "lingua": "English",
    "trailer": "xo16dprRiFE"
  },
  {
    "id": 916,
    "nome": "Dana White: Lookin' for a Fight",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Travel",
      "Sports"
    ],
    "piattaforma": "UFC Fight Pass",
    "url": "https://www.youtube.com/playlist?list=PL9m3-_Hv6qNgju4RtKK0oc3IokbXEwJll",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 917,
    "nome": "FishCenter",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "AdultSwim.com",
    "url": "http://www.adultswim.com/videos/fishcenter/",
    "anno": 2015,
    "lingua": "English",
    "trailer": "ZfFP5YhhCrE"
  },
  {
    "id": 918,
    "nome": "De Meesterwerken",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 2",
    "url": "http://programma.vara.nl/demeesterwerken",
    "anno": 2015,
    "lingua": "Dutch"
  },
  {
    "id": 919,
    "nome": "Pentagon Maker",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "M2",
    "url": "http://mnet.com",
    "anno": 2016,
    "lingua": "Korean"
  },
  {
    "id": 920,
    "nome": "Поиски улик",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Mystery"
    ],
    "piattaforma": "Россия 1",
    "url": "https://www.tvmaze.com/shows/17284/poiski-ulik",
    "anno": 2014,
    "lingua": "Russian"
  },
  {
    "id": 921,
    "nome": "Холодный расчёт",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Crime"
    ],
    "piattaforma": "ТВ Центр",
    "url": "https://www.tvmaze.com/shows/17286/holodnyj-rascet",
    "anno": 2014,
    "lingua": "Russian"
  },
  {
    "id": 922,
    "nome": "Burkland",
    "regista": "Grégory Beghin",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Thriller"
    ],
    "piattaforma": "RTBF Auvio",
    "url": "https://www.rtbf.be/webcreation/webseries/burkland",
    "anno": 2016,
    "lingua": "French"
  },
  {
    "id": 923,
    "nome": "The Star Wars Show",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Science-Fiction"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/channel/UCZGYJFUizSax-yElQaFDp5Q",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 924,
    "nome": "Creation Seminar",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Indipendente",
    "url": "http://www.creationseminar.net/",
    "anno": 0,
    "lingua": "English"
  },
  {
    "id": 925,
    "nome": "Lonely and Horny",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "Vimeo",
    "url": "https://vimeo.com/ondemand/lonelyandhorny?gclid=CjwKEAjwyPW5BRCC3JaM7qfW_FwSJACM3jz9-OS4s_Be6_n_qZqf2bSepHcs0uBdRRZDE6jicMDK6hoCRLjw_wcB",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 926,
    "nome": "Tough Guy's Love",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Family"
    ],
    "piattaforma": "KBS2",
    "url": "https://www.tvmaze.com/shows/17384/tough-guys-love",
    "anno": 2000,
    "lingua": "Korean"
  },
  {
    "id": 927,
    "nome": "Smerige Zaken!",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "SBS 6",
    "url": "http://www.sbs6.nl/programmas/smerige-zaken/",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 928,
    "nome": "Groeten van Max",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 1",
    "url": "http://www.omroepmax.nl/groeten-van-max/",
    "anno": 2008,
    "lingua": "Dutch"
  },
  {
    "id": 929,
    "nome": "The New Screen Savers",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Twit",
    "url": "https://twit.tv/shows/new-screen-savers",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 930,
    "nome": "Crocamole",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "10 Peach Comedy",
    "url": "https://www.tvmaze.com/shows/17525/crocamole",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 931,
    "nome": "Eureka: Hide and Seek",
    "regista": "William Kendall",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Science-Fiction"
    ],
    "piattaforma": "Syfy.com",
    "url": "https://www.tvmaze.com/shows/17527/eureka-hide-and-seek",
    "anno": 2006,
    "lingua": "English"
  },
  {
    "id": 932,
    "nome": "This Week in Tech",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Twit",
    "url": "https://twit.tv/shows/this-week-in-tech",
    "anno": 2005,
    "lingua": "English"
  },
  {
    "id": 933,
    "nome": "West Palace",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "History"
    ],
    "piattaforma": "KBS2",
    "url": "https://www.tvmaze.com/shows/17605/west-palace",
    "anno": 1995,
    "lingua": "Korean"
  },
  {
    "id": 934,
    "nome": "Tech News Today",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Twit",
    "url": "https://twit.tv/shows/tech-news-today",
    "anno": 2010,
    "lingua": "English"
  },
  {
    "id": 935,
    "nome": "This Week in Computer Hardware",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Twit",
    "url": "https://twit.tv/shows/this-week-in-computer-hardware",
    "anno": 2008,
    "lingua": "English"
  },
  {
    "id": 936,
    "nome": "All About Android",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Twit",
    "url": "https://twit.tv/shows/all-about-android",
    "anno": 2011,
    "lingua": "English"
  },
  {
    "id": 937,
    "nome": "Wedding Day",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 2",
    "url": "http://www.vpro.nl/buitenland/programmas/wedding-day.html",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 938,
    "nome": "Sing It!",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "YouTube Premium",
    "url": "https://www.youtube.com/playlist?list=PLjq6DwYksrzwA0TeyvAE8H5Dy_Q77J9S0",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 939,
    "nome": "Bad Internet",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Science-Fiction"
    ],
    "piattaforma": "YouTube Premium",
    "url": "https://www.youtube.com/playlist?list=PLuKg-WhduhkmjvTJed50Qu8reLJuOcNxT",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 940,
    "nome": "Room Raiders",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "MTV",
    "url": "https://www.tvmaze.com/shows/17701/room-raiders",
    "anno": 2003,
    "lingua": "English"
  },
  {
    "id": 941,
    "nome": "NZ Idol",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "TVNZ 2",
    "url": "https://www.tvmaze.com/shows/17769/nz-idol",
    "anno": 2004,
    "lingua": "English"
  },
  {
    "id": 942,
    "nome": "Gênante Tanden",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "RTL4",
    "url": "http://www.rtl.nl/genante-tanden/#!/",
    "anno": 2016,
    "lingua": "Dutch"
  },
  {
    "id": 943,
    "nome": "Hotter Than My Daughter",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "RTL",
    "url": "http://www.rtl.de/themen/thema/hotter-than-my-daughter-t8508.html",
    "anno": 2014,
    "lingua": "German"
  },
  {
    "id": 944,
    "nome": "Un caso di coscienza",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Action",
      "Crime"
    ],
    "piattaforma": "Rai 1",
    "url": "http://www.rai.tv/dl/RaiTV/programmi/page/Page-914e8df4-6db7-41a9-ade7-6196cd421843.html",
    "anno": 2003,
    "lingua": "Italian"
  },
  {
    "id": 945,
    "nome": "Flat TV",
    "regista": "Tom Rosenthal",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "BBC Three",
    "url": "http://www.bbc.co.uk/programmes/p03m5b2j",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 946,
    "nome": "School Beauty's Personal Bodyguard",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Action",
      "Romance"
    ],
    "piattaforma": "iQIYI",
    "url": "https://www.tvmaze.com/shows/17801/school-beautys-personal-bodyguard",
    "anno": 2015,
    "lingua": "Chinese"
  },
  {
    "id": 947,
    "nome": "Swedish Dicks",
    "regista": "Peter Stormare",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Crime"
    ],
    "piattaforma": "Viaplay",
    "url": "http://viaplay.se/serier/swedish-dicks",
    "anno": 2016,
    "lingua": "Swedish"
  },
  {
    "id": 948,
    "nome": "Counter Attack",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Romance"
    ],
    "piattaforma": "Tencent QQ",
    "url": "https://www.tvmaze.com/shows/17832/counter-attack",
    "anno": 2015,
    "lingua": "Chinese"
  },
  {
    "id": 949,
    "nome": "Behzat Ç. Bir Ankara Polisiyesi",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Action",
      "Crime"
    ],
    "piattaforma": "BluTV",
    "url": "https://www.tvmaze.com/shows/17856/behzat-c-bir-ankara-polisiyesi",
    "anno": 2010,
    "lingua": "Turkish"
  },
  {
    "id": 950,
    "nome": "TEDTalks",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "TED.com",
    "url": "http://www.ted.com/about/programs-initiatives/ted-talks",
    "anno": 2002,
    "lingua": "English"
  },
  {
    "id": 951,
    "nome": "De Grote Geschiedenisquiz",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "History"
    ],
    "piattaforma": "NPO 2",
    "url": "https://www.ntr.nl/de-grote-geschiedenisquiz/45",
    "anno": 2009,
    "lingua": "Dutch"
  },
  {
    "id": 952,
    "nome": "Момент истины",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Пятый канал",
    "url": "http://www.5-tv.ru/programs/1000077/",
    "anno": 2014,
    "lingua": "Russian"
  },
  {
    "id": 953,
    "nome": "USA Ultimate Frisbee College Championship",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "ESPNU",
    "url": "http://www.usaultimate.org/index.html",
    "anno": 2013,
    "lingua": "English"
  },
  {
    "id": 954,
    "nome": "Mark Hamill's Pop Culture Quest",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Comic-Con HQ",
    "url": "https://www.comic-conhq.com",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 955,
    "nome": "Make It Right: The Series",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Romance"
    ],
    "piattaforma": "LINE TV",
    "url": "https://www.tvmaze.com/shows/17942/make-it-right-the-series",
    "anno": 2016,
    "lingua": "Thai",
    "trailer": "q9sJ5n9oX8A"
  },
  {
    "id": 956,
    "nome": "Leyla ile Mecnun",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Adventure"
    ],
    "piattaforma": "Exxen",
    "url": "https://www.exxen.com/tr/detail/serie/leyla-ile-mecnun/39508",
    "anno": 2011,
    "lingua": "Turkish"
  },
  {
    "id": 957,
    "nome": "How It Should Have Ended",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "http://www.howitshouldhaveended.com/",
    "anno": 2007,
    "lingua": "English",
    "trailer": "r6mIObwm2fg"
  },
  {
    "id": 958,
    "nome": "Dragon Age: Redemption",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Fantasy"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/17970/dragon-age-redemption",
    "anno": 2011,
    "lingua": "English"
  },
  {
    "id": 959,
    "nome": "Bite Me",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Fantasy"
    ],
    "piattaforma": "Machinima",
    "url": "https://www.tvmaze.com/shows/17976/bite-me",
    "anno": 2010,
    "lingua": "English"
  },
  {
    "id": 960,
    "nome": "Wilbur",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Discovery Family",
    "url": "https://www.tvmaze.com/shows/18004/wilbur",
    "anno": 0,
    "lingua": "English"
  },
  {
    "id": 961,
    "nome": "13 Witches",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Fantasy",
      "Horror"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/18034/13-witches",
    "anno": 2012,
    "lingua": "English"
  },
  {
    "id": 962,
    "nome": "Hollandse Zaken",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "NPO 2",
    "url": "http://www.omroepmax.nl/hollandse-zaken/",
    "anno": 2011,
    "lingua": "Dutch"
  },
  {
    "id": 963,
    "nome": "RePlay",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Fantasy",
      "Supernatural"
    ],
    "piattaforma": "go90",
    "url": "https://www.replayseries.com",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 964,
    "nome": "Paul Henry",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Three",
    "url": "http://www.newshub.co.nz/TVShows/PaulHenry",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 965,
    "nome": "The Crowd Goes Wild",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Sports"
    ],
    "piattaforma": "Sky Open",
    "url": "https://www.tvmaze.com/shows/18102/the-crowd-goes-wild",
    "anno": 2006,
    "lingua": "English"
  },
  {
    "id": 966,
    "nome": "Anamnesis",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Science-Fiction",
      "Mystery"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/18109/anamnesis",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 967,
    "nome": "Drugs Map of Britain",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "BBC iPlayer",
    "url": "http://www.bbc.co.uk/programmes/p03nydkc",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 968,
    "nome": "Waka Huia",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "TVNZ 1",
    "url": "https://www.tvnz.co.nz/shows/waka-huia",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 969,
    "nome": "Toyota Grassroots Rugby",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Sky sport 1",
    "url": "https://www.facebook.com/toyotagrassrootsrugbynz/",
    "anno": 0,
    "lingua": "English"
  },
  {
    "id": 970,
    "nome": "MatPat's Game Lab",
    "regista": "Elena Woodhead",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube Premium",
    "url": "https://www.youtube.com/playlist?list=PLOl4b517qn8hr_5QTAaGdGJhxU-zMka-9",
    "anno": 2016,
    "lingua": "English",
    "trailer": "JDN6NCnknvc"
  },
  {
    "id": 971,
    "nome": "Coming In",
    "regista": "Graydon Sheppard",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "CBC Gem",
    "url": "https://www.tvmaze.com/shows/18215/coming-in",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 972,
    "nome": "Android App Arena",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Twit",
    "url": "https://twit.tv/shows/android-app-arena",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 973,
    "nome": "Первая Мировая",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "War",
      "History"
    ],
    "piattaforma": "Первый канал",
    "url": "http://www.1tv.com/announce/13721",
    "anno": 2014,
    "lingua": "Russian"
  },
  {
    "id": 974,
    "nome": "Lenny",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/18266/lenny",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 975,
    "nome": "Scalp",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "Canal+",
    "url": "https://www.tvmaze.com/shows/18289/scalp",
    "anno": 2008,
    "lingua": "French"
  },
  {
    "id": 976,
    "nome": "Следуй за мной",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Первый канал",
    "url": "http://www.1tv.ru/shows/sleduy-za-mnoy",
    "anno": 2016,
    "lingua": "Russian"
  },
  {
    "id": 977,
    "nome": "Jusqu'au dernier",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Mystery"
    ],
    "piattaforma": "France 3",
    "url": "https://www.tvmaze.com/shows/18294/jusquau-dernier",
    "anno": 2014,
    "lingua": "French"
  },
  {
    "id": 978,
    "nome": "Hitori no Shita: The Outcast",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Action",
      "Anime",
      "Horror"
    ],
    "piattaforma": "Tencent QQ",
    "url": "https://m.v.qq.com/x/m/play?cid=mzc00200fobieel&vid=&mobile=1&ptag=v_qq_com%23v.play.adaptor%233&mreferrer=https%3A%2F%2Fwww.google.com%2F",
    "anno": 2016,
    "lingua": "Chinese"
  },
  {
    "id": 979,
    "nome": "Nobel",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Thriller",
      "War"
    ],
    "piattaforma": "NRK TV",
    "url": "https://tv.nrk.no/serie/nobel-fred-for-enhver-pris",
    "anno": 2016,
    "lingua": "Norwegian",
    "trailer": "J6f6sTK4gG8"
  },
  {
    "id": 980,
    "nome": "Valkyrien",
    "regista": "Erik Richter Strand",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Thriller"
    ],
    "piattaforma": "NRK TV",
    "url": "https://tv.nrk.no/serie/valkyrien",
    "anno": 2016,
    "lingua": "Norwegian",
    "trailer": "FmhIA_faLQg"
  },
  {
    "id": 981,
    "nome": "Опергруппа",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Crime",
      "Mystery"
    ],
    "piattaforma": "НТВ",
    "url": "http://www.ntv.ru/serial/opergruppa/last24436626/",
    "anno": 2009,
    "lingua": "Russian"
  },
  {
    "id": 982,
    "nome": "Day 5",
    "regista": "Matt Hullum",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Science-Fiction",
      "Thriller"
    ],
    "piattaforma": "Rooster Teeth",
    "url": "https://roosterteeth.com/series/day5",
    "anno": 2016,
    "lingua": "English",
    "trailer": "Qkm2qdUuXcA"
  },
  {
    "id": 983,
    "nome": "The Flash: Chronicles of Cisco",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Action",
      "Adventure"
    ],
    "piattaforma": "CW Seed",
    "url": "http://thecwflash.tumblr.com",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 984,
    "nome": "Champions Tour Learning Center",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Golf Channel",
    "url": "http://www.golfchannel.com/tv/champions-tour-learning-center/",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 985,
    "nome": "Lords of War",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/user/WorldofWarcraft",
    "anno": 2014,
    "lingua": "English",
    "trailer": "fmPFWsVkDoc"
  },
  {
    "id": 986,
    "nome": "Ghostfacers",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Supernatural"
    ],
    "piattaforma": "CW Seed",
    "url": "https://www.tvmaze.com/shows/18592/ghostfacers",
    "anno": 2010,
    "lingua": "English"
  },
  {
    "id": 987,
    "nome": "Judas Kiss: The Series",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/channel/UCdhPbhEJte46Vezb3s_4yeg/playlists",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 988,
    "nome": "72 Cutest Animals",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Nature"
    ],
    "piattaforma": "ABC iview",
    "url": "https://www.tvmaze.com/shows/18607/72-cutest-animals",
    "anno": 2016,
    "lingua": "English",
    "trailer": "qs2I9qID-50"
  },
  {
    "id": 989,
    "nome": "WWE Cruiserweight Classic",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "WWE Network",
    "url": "https://www.tvmaze.com/shows/18622/wwe-cruiserweight-classic",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 990,
    "nome": "Ferdinando Show",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "Multishow",
    "url": "http://www.multishow.globo.com/programas/ferdinando-show/",
    "anno": 2015,
    "lingua": "Portuguese"
  },
  {
    "id": 991,
    "nome": "Escape the Night",
    "regista": "Joey Graceffa",
    "tipologia": "serie",
    "generi": [
      "Comedy",
      "Adventure",
      "Mystery"
    ],
    "piattaforma": "Tubi",
    "url": "https://tubitv.com/series/300018340/escape-the-night",
    "anno": 2016,
    "lingua": "English",
    "trailer": "ssZ760gOVwA"
  },
  {
    "id": 992,
    "nome": "DC Super Friends",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://www.tvmaze.com/shows/18640/dc-super-friends",
    "anno": 2015,
    "lingua": "English",
    "trailer": "uZvdm16puRk"
  },
  {
    "id": 993,
    "nome": "Inner Dimension",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Science-Fiction"
    ],
    "piattaforma": "Vimeo",
    "url": "https://www.youtube.com/channel/UC_VgTW4rNX3tqMh-USZBydw/videos?shelf_id=0&sort=dd&view=0",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 994,
    "nome": "Demon X",
    "regista": "Jason Fisher",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Horror"
    ],
    "piattaforma": "Vimeo",
    "url": "https://www.tvmaze.com/shows/18645/demon-x",
    "anno": 2019,
    "lingua": "English",
    "trailer": "LJ_6gJ1UBdk"
  },
  {
    "id": 995,
    "nome": "CC: Social Scene",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Comedy"
    ],
    "piattaforma": "CC: Studios",
    "url": "https://www.tvmaze.com/shows/18646/cc-social-scene",
    "anno": 2015,
    "lingua": "English"
  },
  {
    "id": 996,
    "nome": "MorganVille: The Series",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Fantasy",
      "Horror"
    ],
    "piattaforma": "YouTube",
    "url": "http://www.morganvilletheseries.com",
    "anno": 2014,
    "lingua": "English"
  },
  {
    "id": 997,
    "nome": "Thumping Spike",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Romance"
    ],
    "piattaforma": "Sohu TV",
    "url": "http://tv.sohu.com/s2016/hjhypq/",
    "anno": 2016,
    "lingua": "Korean"
  },
  {
    "id": 998,
    "nome": "Haunted or Hoax",
    "regista": "Natalie Forward",
    "tipologia": "serie",
    "generi": [
      "Horror",
      "Romance",
      "Supernatural"
    ],
    "piattaforma": "YouTube",
    "url": "https://www.youtube.com/channel/UCJvCTJP3O9_QheNFGsrPLhA",
    "anno": 2016,
    "lingua": "English"
  },
  {
    "id": 999,
    "nome": "Звери Х: Породоведение с Евгенией Тимоновой",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [],
    "piattaforma": "YouTube",
    "url": "https://vsekakuzverei.com/",
    "anno": 2016,
    "lingua": "Russian"
  },
  {
    "id": 1000,
    "nome": "Chapstick",
    "regista": "Sconosciuto",
    "tipologia": "serie",
    "generi": [
      "Drama",
      "Comedy",
      "Romance"
    ],
    "piattaforma": "YouTube",
    "url": "http://chapstickwebseries.tumblr.com",
    "anno": 2015,
    "lingua": "English"
  }
];
