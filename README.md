# Doon Ride

A ride-request app for Dehradun. Pick a start and destination, see the driving
route on Google Maps, and view the drivers near your pick-up point with their
distance and arrival time.

Live: https://doon-ride.vercel.app

Built with Next.js, Tailwind CSS, the Google Maps JavaScript API, and Supabase
(Postgres with PostGIS).

## Set up

1. Install the packages: `npm install`
2. Create a Supabase project, then run [`supabase/schema.sql`](supabase/schema.sql)
   in its SQL Editor. It creates the tables and functions and adds demo drivers.
3. In Google Cloud, turn on billing and enable **Maps JavaScript API**,
   **Places API (New)** and **Directions API** for your key. If you only have the
   older **Places API**, enable **Geocoding API** as well.
4. Create `.env.local`:

   ```
   NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=...
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   ```

5. Start it with `npm run dev` and open http://localhost:3000

The Google key is visible in the browser, so limit it to your own website
addresses in Google Cloud.

## Checking the database

Supabase pauses free projects that aren't used. `/api/health` reads from the
database and answers `{"database":"connected"}`, or `"unreachable"` if it's down.

## Not built yet

- Booking or contacting a driver
- Login. Until then, anyone can open a trip by its number.
- Real drivers. The ones in `schema.sql` are made up.
