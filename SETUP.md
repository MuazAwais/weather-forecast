# Weather Forecast App - Setup Guide

## Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```
NEXT_PUBLIC_API_URL=https://api.openweathermap.org/data/2.5
NEXT_PUBLIC_WEATHER_API_KEY=your_api_key_here
```

### Getting an API Key

1. Go to [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Get your API key from the dashboard
4. Add it to your `.env.local` file

## Running the App

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:3000`

