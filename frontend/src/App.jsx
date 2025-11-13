import { useState } from 'react';
import axios from 'axios';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000';

  const getWeather = async () => {
    if (!city.trim()) {
      setError('Please enter a city name');
      return;
    }
    setLoading(true);
    try {
      const res = await axios.get(`${BACKEND_URL}/weather?city=${encodeURIComponent(city)}`);
      setWeather(res.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to fetch weather data. Try again.');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') getWeather();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-white p-4">
      <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center">
        WeatherAPP
      </h1>

      <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-lg w-full max-w-md text-center">
        {/* <h1 className="text-indigo-300 mb-4">WeatherAPP</h1> */}

        <div className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Enter your desired city below"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-grow p-2 rounded-lg text-black outline-none"
            aria-label="City name"
          />
          <button
            onClick={getWeather}
            disabled={loading}
            className="bg-black hover:bg-indigo-700 px-4 py-2 rounded-lg transition disabled:opacity-50"
          >
            {loading ? 'Loading...' : 'Search city'}
          </button>
        </div>

        {error && <p className="text-red-400">{error}</p>}

        {weather && !loading && (
          <div className="bg-white/10 p-4 rounded-xl mt-4">
            <h2 className="text-2xl font-semibold">{weather.name}</h2>
            <p className="capitalize text-indigo-300">
              {weather.weather[0].description}
            </p>
            <img
              src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}.png`}
              alt="Weather icon"
              className="mx-auto"
            />
            <div className="flex justify-around mt-4">
              <div>
                <p className="text-3xl font-bold">
                  {weather.main.temp.toFixed(1)}°C
                </p>
                <p>Temperature</p>
              </div>
              <div>
                <p className="text-3xl font-bold">{weather.main.humidity}%</p>
                <p>Humidity</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;