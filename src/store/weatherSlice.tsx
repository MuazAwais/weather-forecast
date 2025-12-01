import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { getCurrentWeather, getForecastWeather, getWeatherByCoordinates } from "../services/api";
import { WeatherData, ForecastData, WeatherState } from "../types/weather";

const initialState: WeatherState = {
    currentWeather: null,
    forecastWeather: null,
    weatherByCoordinates: null,
    loading: false,
    error: null,
};

export const fetchCurrentWeather = createAsyncThunk(
    "weather/fetchCurrentWeather",
    async (city: string, { rejectWithValue }) => {
        try {
            const data = await getCurrentWeather(city);
            return data;
        } catch (error: any) {
            return rejectWithValue(
                error.response?.data?.message || "Failed to fetch current weather"
            );
        }
    }
);

export const fetchForecastWeather = createAsyncThunk(
    "weather/fetchForecastWeather",
    async (city: string, { rejectWithValue }) => {
        try {
            const data = await getForecastWeather(city);
            return data;
        } catch (error: any) {
            return rejectWithValue(
                error.response?.data?.message || "Failed to fetch forecast weather"
            );
        }
    }
);

export const fetchWeatherByCoordinates = createAsyncThunk(
    "weather/fetchWeatherByCoordinates",
    async ({ lat, lon }: { lat: number; lon: number }, { rejectWithValue }) => {
        try {
            const data = await getWeatherByCoordinates(lat, lon);
            return data;
        } catch (error: any) {
            return rejectWithValue(
                error.response?.data?.message || "Failed to fetch weather by coordinates"
            );
        }
    }
);

export const weatherSlice = createSlice({
    name: "weather",
    initialState,
    reducers: {
        clearError: (state) => {
            state.error = null;
        },
        clearWeather: (state) => {
            state.currentWeather = null;
            state.forecastWeather = null;
            state.weatherByCoordinates = null;
        },
    },
    extraReducers: (builder) => {
        // Fetch current weather
        builder
            .addCase(fetchCurrentWeather.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchCurrentWeather.fulfilled, (state, action: PayloadAction<WeatherData>) => {
                state.loading = false;
                state.currentWeather = action.payload;
                state.error = null;
            })
            .addCase(fetchCurrentWeather.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });

        // Fetch forecast weather
        builder
            .addCase(fetchForecastWeather.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchForecastWeather.fulfilled, (state, action: PayloadAction<ForecastData>) => {
                state.loading = false;
                state.forecastWeather = action.payload;
                state.error = null;
            })
            .addCase(fetchForecastWeather.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });

        // Fetch weather by coordinates
        builder
            .addCase(fetchWeatherByCoordinates.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchWeatherByCoordinates.fulfilled, (state, action: PayloadAction<WeatherData>) => {
                state.loading = false;
                state.weatherByCoordinates = action.payload;
                state.error = null;
            })
            .addCase(fetchWeatherByCoordinates.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });
    },
});

export const { clearError, clearWeather } = weatherSlice.actions;
export default weatherSlice.reducer;