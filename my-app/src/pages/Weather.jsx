import React, { useState } from "react";
import axios from "axios";

const Weather = () => {
    const [city, setCity] = useState("");
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const getWeatherData = async () => {
        const api = "0931c6bef42f9c30fe4a45eb26640dd0";
        if (!city) return;

        setLoading(true);
        setError("");

        try {
            const response = await axios.get(
                "https://api.openweathermap.org/data/2.5/weather",
                {
                    params: {
                        q: city,
                        appid: api,
                        units: "metric",
                    },
                }
            );
            console.log(api);

            setData(response.data);
        } catch (err) {
            setError("City not found");
            setData(null);
        }

        setLoading(false);
    };

    return (
        <div className="container vh-100 d-flex justify-content-center align-items-center">
            <div className="card shadow-lg p-4" style={{ width: "22rem" }}>
                <h3 className="text-center mb-3">🌤 Weather App</h3>

                <div className="input-group mb-3">
                    <input type="text" className="form-control" placeholder="Enter city" value={city} onChange={(e) => setCity(e.target.value)} />
                    <button className="btn btn-dark" onClick={getWeatherData}>Search</button>
                </div>

                {loading && (
                    <div className="text-center"><div className="spinner-border" role="status" /></div>
                )}
                {error && <p className="text-danger text-center">{error}</p>}
                {data && (
                    <div className="text-center mt-3">
                        <h4 className="mb-3">{data.name}</h4>

                        <p><strong>🌡 Temperature:</strong> {Math.round(data.main.temp)} °C</p>
                        <p><strong>🤔 Feels Like:</strong> {Math.round(data.main.feels_like)} °C</p>

                        <p><strong>💧 Humidity:</strong> {data.main.humidity}%</p>
                        <p><strong>🌬 Wind Speed:</strong> {data.wind.speed} m/s</p>

                        <p><strong>🧭 Pressure:</strong> {data.main.pressure} hPa</p>

                        <p><strong>☁ Clouds:</strong> {data.clouds.all}%</p>

                        <p><strong>📍 Latitude:</strong> {data.coord.lat}</p>
                        <p><strong>📍 Longitude:</strong> {data.coord.lon}</p>

                        <p className="mb-1">
                            <strong>🌤 Weather:</strong> {data.weather[0].main}
                        </p>

                        <small className="text-muted text-capitalize">
                            {data.weather[0].description}
                        </small>
                    </div>

                )}
            </div>
        </div>
    );
};

export default Weather;
