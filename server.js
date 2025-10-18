
const express = require('express');
const cors = require('cors');
const { addonBuilder, getInterface, publishToCentral } = require('stremio-addon-sdk');

// Simple catalog of Turkish titles (public/official sources)
// id values must be unique; we'll use youtube video ids as meta ids for simplicity
const catalog = [
  {
    id: "trtarsiv-1",
    type: "movie",
    name: "Hababam Sınıfı (TRT Arşiv)",
    poster: "https://i.ytimg.com/vi/4w8b9Qv6Jcs/hqdefault.jpg",
    posterShape: "landscape",
    description: "Klasik komedi turke - link nga kanali zyrtar (shembull demonstrues)",
    year: 1975
  },
  {
    id: "trtarsiv-2",
    type: "movie",
    name: "Vesikalı Yarim (TRT Arşiv)",
    poster: "https://i.ytimg.com/vi/1O3Q6m9PoOw/hqdefault.jpg",
    posterShape: "landscape",
    description: "Film klasik turk nga burim zyrtar (shembull demonstrues)",
    year: 1968
  },
  {
    id: "trtarsiv-3",
    type: "series",
    name: "Yeşilçam Klasikleri (Playlist)",
    poster: "https://i.ytimg.com/vi/e5nB8rQ4g7M/hqdefault.jpg",
    posterShape: "landscape",
    description: "Përmbledhje klasike turke nga kanale zyrtare / publike",
    year: 1970
  }
];

// Map streams: for demo we provide YouTube links (official/allowed)
const streams = {
  "trtarsiv-1": [{ url: "https://www.youtube.com/watch?v=4w8b9Qv6Jcs" }],
  "trtarsiv-2": [{ url: "https://www.youtube.com/watch?v=1O3Q6m9PoOw" }],
  "trtarsiv-3": [{ url: "https://www.youtube.com/playlist?list=PL_demo_playlist_yesilcam" }]
};

const manifest = {
  id: "org.kekikakademi.stremio.demo",
  version: "1.0.0",
  name: "KekikAkademi (Demo)",
  description: "Shembull addon për filma/seriale turke me burime zyrtare (YouTube/TRT).",
  logo: "https://upload.wikimedia.org/wikipedia/commons/5/50/Flag_of_Turkey.svg",
  resources: ["catalog", "meta", "stream"],
  types: ["movie", "series"],
  catalogs: [
    {
      type: "movie",
      id: "kekikakademi_movies",
      name: "KekikAkademi – Filma (Demo)"
    },
    {
      type: "series",
      id: "kekikakademi_series",
      name: "KekikAkademi – Dizi (Demo)"
    }
  ]
};

const builder = new addonBuilder(manifest);

builder.defineCatalogHandler(({ type, id }) => {
  let items;
  if (type === "movie" && id === "kekikakademi_movies") {
    items = catalog.filter(c => c.type === "movie").map(c => ({
      id: c.id,
      type: c.type,
      name: c.name,
      poster: c.poster,
      posterShape: c.posterShape,
      description: c.description,
      year: c.year
    }));
  } else if (type === "series" && id === "kekikakademi_series") {
    items = catalog.filter(c => c.type === "series").map(c => ({
      id: c.id,
      type: c.type,
      name: c.name,
      poster: c.poster,
      posterShape: c.posterShape,
      description: c.description,
      year: c.year
    }));
  } else {
    items = [];
  }
  return Promise.resolve({ metas: items });
});

builder.defineMetaHandler(({ type, id }) => {
  const item = catalog.find(c => c.id === id);
  if (!item) return Promise.resolve({ meta: null });
  return Promise.resolve({
    meta: {
      id: item.id,
      type: item.type,
      name: item.name,
      poster: item.poster,
      description: item.description,
      year: item.year,
      genres: ["Turkish", "Classic"]
    }
  });
});

builder.defineStreamHandler(({ type, id }) => {
  const s = streams[id] || [];
  return Promise.resolve({ streams: s });
});

const app = express();
app.use(cors());

const addonInterface = getInterface(builder);
app.get('/manifest.json', (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(manifest));
});
app.get('/:resource/:type/:id.json', (req, res) => {
  addonInterface(req, res);
});

const port = process.env.PORT || 7000;
app.listen(port, () => {
  console.log('KekikAkademi Stremio demo running on http://localhost:' + port);
});
