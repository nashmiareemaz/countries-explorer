import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import CountryCard from "./components/CountryCard";
import SearchBar from "./components/SearchBar";

function App() {
  const [countries, setCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

 const fetchCountries = async () => {
  setLoading(true);
  setError("");

  try {
    const response = await axios.get(
  "https://countriesnow.space/api/v0.1/countries/flag/images"
);

    const formattedCountries = response.data.data.map((country) => ({
      name: {
        common: country.name,
      },
      flags: {
        png: country.flag,
      },
      capital: [],
      region: "Country",
      population: 0,
    }));

    setCountries(formattedCountries);
    setFilteredCountries(formattedCountries);

  } catch (err) {
  console.log("API ERROR:", err.response || err.message);
  setError("Failed to load countries. Please try again.");
}finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchCountries();
  }, []);

  const handleSearch = (value) => {
    const filtered = countries.filter((country) =>
      country.name.common.toLowerCase().includes(value.toLowerCase())
    );

    setFilteredCountries(filtered);
  };

  return (
    <div className="container">
      <h1>🌍 Countries Explorer</h1>

      <SearchBar onSearch={handleSearch} />

      {loading && <h2>Loading...</h2>}

      {error && (
        <div>
          <p>{error}</p>
          <button onClick={fetchCountries}>Retry</button>
        </div>
      )}

      {!loading && !error && (
        <div className="grid">
          {filteredCountries.map((country) => (
            <CountryCard
              key={country.name.common}
              country={country}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;