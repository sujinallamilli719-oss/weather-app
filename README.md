# Weather App

A modern, responsive weather application built with React, Vite, and OpenWeatherMap API.

## Features
- Search weather by city name
- Real-time weather data
- Responsive glassmorphism UI
- Dynamic weather-based backgrounds
- Loading and error states

## Installation
```bash
npm create vite@latest weather-app
npm install
npm install axios
npm run dev
```

## API Setup
1. Create an account at OpenWeatherMap.
2. Generate an API key.
3. Open the .env file and replace:
```env
VITE_WEATHER_API_KEY=your_openweather_api_key_here
```
with your real key.

## Project Structure
- src/App.jsx — main app logic and state
- src/components/SearchBar.jsx — search input and form
- src/components/WeatherCard.jsx — main weather summary card
- src/components/WeatherDetails.jsx — detailed metrics
- src/components/Loading.jsx — loading indicator
- src/components/ErrorMessage.jsx — error display

## How it works
The app uses the OpenWeatherMap API to fetch current weather for the entered city. It displays the temperature, weather condition, humidity, wind speed, pressure, feels-like temperature, and sunrise/sunset times.
