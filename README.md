# GRE Word Buckets

GRE synonyms, sorted into buckets. A static site built with [Astro](https://astro.build).

## Add a word or a bucket

Everything comes from [`src/data/buckets.json`](src/data/buckets.json). The home page, bucket pages and search are all generated from it.

To add a word, add it to a bucket's `words`. To add a bucket, add an entry:

```json
{
  "name": "angry",
  "icon": "💢",
  "words": ["ire", "wrath"]
}
```

- `icon` is an emoji, or the path of an image you add to `public/`, such as `/icons/example.svg`.
- `note` is optional text shown above the words.
- Words and buckets are shown alphabetically, whatever their order in the file.
- The page address comes from the name, up to the first slash: `annoying/irritating` is at `/annoying/`. Renaming a bucket can change its address.

The build stops with a message if an entry is incomplete or two buckets would share an address.

## Run it

Needs Node 22.23.4 or newer.

```sh
npm install
npm run dev      # local site that updates as you edit
npm run build    # writes the finished site to dist/
npm run preview  # serves dist/ locally
```

## Hosting

The site is at [buckets.rushabhjaveri.com](https://buckets.rushabhjaveri.com). Cloudflare builds and publishes every push to `main`, using the settings in `wrangler.jsonc`.

To host it elsewhere, change `site` in `astro.config.mjs` and serve `dist/` from the root of a domain or subdomain.
