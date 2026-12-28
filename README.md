# Odd Frequency

A React and Vite clothing catalogue with design voting, an art archive and five radio stations.

## Development

Use Node.js 20.19+ on the 20.x line, or 22.12 and newer.

```sh
npm ci
npm run dev
```

Run `npm test` and `npm run lint` before building. `npm run build` writes the static site to `dist/`. Use `npm run preview` to check it locally.

## Editing content

- [Apparel](src/data/products.js) holds product IDs, prices in rupees, garment details and images.
- [Art](src/data/art.js) links each print to a product ID. Manufacture votes count towards that product. Likes stay in the browser.
- [Drop concepts](src/data/concepts.js) have separate votes and production targets.
- [Radio](src/data/musicTracks.js) lists the stations, sample tracks and external playlists. Keep track durations in minutes and seconds. Station sync follows a repeating schedule based on the device clock. Closing the player pauses it.
- [Theme variables](src/styles/variables.css) control the shared palette, fonts and spacing.
- `artwork/` holds original JPEGs. Only the optimized copies in `public/images/` ship with the site. Preserve the original and export a web copy when adding images.

## Votes and signups

Preview votes stay in the browser. Preview mode collects no emails. Switching to Supabase keeps preview votes separate from the live totals.

1. Review and apply [the database schema](src/lib/database.sql) in the intended Supabase project. Existing installations also need the updated permissions. Use the dashboard for private reports.
2. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env.local` or the hosting environment. Use a publishable or legacy anonymous key. Never expose a service role or secret key to the client.
3. Restart Vite or rebuild the site.

The client uses the Supabase Data API. A browser token limits repeat votes per item until site data is cleared. The waitlist stores addresses only. Email delivery is separate.
