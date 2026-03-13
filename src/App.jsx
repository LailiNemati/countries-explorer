import { useState, useEffect } from "react";

function App() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("all");

  const fetchCountries = async () => {
    try {
      setLoading(true);
      setError(null);

      let url = "https://restcountries.com/v3.1/all";

      if (search.length >= 2) {
        url = `https://restcountries.com/v3.1/name/${search}`;
      } else if (region !== "all") {
        url = `https://restcountries.com/v3.1/region/${region}`;
      }

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Failed to fetch countries");
      }

      const data = await response.json();
      setCountries(data);
    } catch (err) {
      setError(err.message);
      setCountries([]);
    } finally {
      setLoading(false);
    }
  };

 useEffect(() => {
  fetchCountries();
}, [search, region]);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>Countries Explorer</h1>

      {/* Search & Filter */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search country..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "5px", marginRight: "10px" }}
        />

        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          style={{ padding: "5px" }}
        >
          <option value="all">All</option>
          <option value="Africa">Africa</option>
          <option value="Americas">Americas</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>

      {/* Loading */}
      {loading && <p>Loading countries...</p>}

      {/* Error */}
      {error && (
        <div>
          <p style={{ color: "red" }}>Error: {error}</p>
          <button onClick={fetchCountries}>Retry</button>
        </div>
      )}

      {/* No results */}
      {!loading && !error && countries.length === 0 && (
        <p>No results found</p>
      )}

      {/* Countries List */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "15px",
        }}
      >
        {countries.map((country) => {
          const flag = country.flags?.png || country.flags?.svg || "";
          const name = country.name?.common || "No name";
          const regionName = country.region || "Unknown";
          const population = country.population?.toLocaleString() || "Unknown";

          return (
            <div
              key={country.cca3 || country.ccn3 || name}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                borderRadius: "8px",
                textAlign: "center",
              }}
            >
              {flag && (
                <img
                  src={flag}
                  alt={name}
                  style={{ width: "80px", height: "50px", objectFit: "cover" }}
                />
              )}
              <h3>{name}</h3>
              <p>Region: {regionName}</p>
              <p>Population: {population}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;