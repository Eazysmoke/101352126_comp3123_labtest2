import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { currentWeather } from './weather'
import './styles.css'

function WeatherCard({ conditions, place }) {
  const description = conditions.weatherDesc[0].value.trim()
  const icon = /snow|sleet|ice/i.test(description) ? '❄️'
    : /thunder/i.test(description) ? '⛈️'
    : /rain|drizzle/i.test(description) ? '🌧️'
    : /mist|fog/i.test(description) ? '🌫️'
    : /partly/i.test(description) ? '⛅'
    : /cloud|overcast/i.test(description) ? '☁️'
    : /clear/i.test(description) ? '🌙' : '☀️'

  const location = [place.areaName, place.region, place.country]
    .map((field) => field?.[0]?.value)
    .filter(Boolean)

  const details = [
    ['Humidity', conditions.humidity + '%'],
    ['Wind', conditions.windspeedKmph + ' km/h ' + conditions.winddir16Point],
    ['Visibility', conditions.visibility + ' km'],
    ['Pressure', conditions.pressure + ' hPa'],
    ['Cloud cover', conditions.cloudcover + '%'],
    ['Precipitation', conditions.precipMM + ' mm'],
  ]

  return (
    <article className="weather" aria-label="Current weather">
      <div className="overview">
        <div>
          <h2>{location[0]}</h2>
          <p className="location">{location.slice(1).join(', ')}</p>
          <p className="temperature">{conditions.temp_C}<span>°C</span></p>
          <p className="description">{description}</p>
          <p className="location">Feels like {conditions.FeelsLikeC}°C</p>
        </div>
        <span className="icon" aria-hidden="true">{icon}</span>
      </div>
      <dl className="details">
        {details.map(([label, value]) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
      {conditions.observation_time && (
        <p className="observed">Observed at {conditions.observation_time} UTC</p>
      )}
    </article>
  )
}

function App() {
  const [input, setInput] = useState('')
  const [search, setSearch] = useState({ city: 'Toronto' })
  const [result, setResult] = useState({ status: 'loading' })

  useEffect(() => {
    const subscription = currentWeather(search.city).subscribe({
      next: (weather) => setResult({ status: 'ready', weather }),
      error: (error) => {
        const message = error.name === 'TimeoutError'
          ? 'The request timed out. Please try again.'
          : error instanceof TypeError || error instanceof SyntaxError
            ? 'Could not load weather for that city. Check the city name and try again.'
            : error.message
        setResult({ status: 'error', message })
      },
    })
    return () => subscription.unsubscribe()
  }, [search])

  function searchCity(event) {
    event.preventDefault()
    const city = input.trim()
    if (!city) {
      setResult({ status: 'error', message: 'Enter a city name to search.' })
      return
    }
    setResult({ status: 'loading' })
    setSearch({ city })
  }

  return (
    <main>
      <header>
        <h1>City Weather</h1>
        <p>Find current conditions in any city.</p>
      </header>
      <form onSubmit={searchCity}>
        <label htmlFor="city">City</label>
        <div className="search">
          <input id="city" value={input} onChange={(event) => setInput(event.target.value)}
            placeholder="e.g. Toronto, Canada" maxLength={100} />
          <button type="submit" disabled={result.status === 'loading'}>Search</button>
        </div>
      </form>
      {result.status === 'loading' && <p className="status" role="status">Loading weather for {search.city}…</p>}
      {result.status === 'error' && <p className="status error" role="alert">{result.message}</p>}
      {result.status === 'ready' && <WeatherCard {...result.weather} />}
      <footer>Weather data from <a href="https://wttr.in">wttr.in</a></footer>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
