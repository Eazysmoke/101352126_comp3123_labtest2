import { fromFetch } from 'rxjs/fetch'

export function currentWeather(city) {
  const url = new URL('https://wttr.in/' + encodeURIComponent(city))
  url.searchParams.set('format', 'j1')

  return fromFetch(url, {
    signal: AbortSignal.timeout(12000),
    selector: async (response) => {
      if (response.status === 404 ||
          (response.status === 500 && (await response.text()).startsWith('location not found:'))) {
        throw new Error('City not found. Try adding the province or country.')
      }
      if (!response.ok) {
        throw new Error('Weather is unavailable right now. Please try again.')
      }

      const data = await response.json()
      const conditions = data.current_condition?.[0]
      const place = data.nearest_area?.[0]
      if (!conditions || !place) {
        throw new Error('No weather data was returned for that city.')
      }

      return { conditions, place }
    },
  })
}
