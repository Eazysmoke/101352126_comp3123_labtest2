# City Weather

City Weather shows current conditions for a city. It starts with Toronto, and you can use the search box to check another city. The card shows temperature in Celsius, feels-like temperature, conditions, humidity, wind, visibility, pressure, cloud cover, and precipitation.

## Run locally

With Node.js 20.19+ or 22.12+ installed:

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. Use `npm run build` to generate the production build in `dist/`.

## API

The app uses the [wttr.in JSON API](https://github.com/chubin/wttr.in#json-output), with no API key required. Example request:

```text
GET https://wttr.in/Toronto?format=j1
```

The app reads the first entry in `current_condition` and `nearest_area`. React state tracks the city query and loading, success, or error status. A `useEffect` subscribes to an RxJS `fromFetch` observable, and the weather card receives the result through props.

For ambiguous city names, try adding the province or country. Conditions are the latest observations returned by the provider and may be cached.

## Screenshots

**Toronto on load**

![Initial weather for Toronto](screenshots/toronto.png)

**Searching for London**

![Weather for Spitalfields in Greater London](screenshots/london.png)

**Empty search**

![Validation message after submitting an empty search](screenshots/empty-search.png)

**Mobile layout**

![Toronto weather on a narrow screen](screenshots/mobile.png)

## Postman

Import `weather.postman_collection.json`. Send the Toronto and London requests. Each checks for a successful response with current conditions and a resolved location.

## Deploy to Vercel

Import the GitHub repository, choose the Vite preset, and deploy. The build command is `npm run build` and the output directory is `dist`. The app has no environment variables.
