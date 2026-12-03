import { use, useState } from "react";
import Country from "../Country/Country";

const Countries = ({ countriesPromise }) => {
  const countries = use(countriesPromise);
  const [count, setCount] = useState(0);
  const [search, setSearch] = useState("");

  const visibleCountries = countries
    .filter((country) => country.capital?.capital?.[0])
    .filter((country) => country.name.common !== "Israel");

  const filteredCountries = visibleCountries.filter((country) =>
    country.name.common.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <section>
      <header>
        <h1>🌍 Explore Countries</h1>
        <p>Flags, capitals, populations and more, all in one place.</p>
      </header>
      <div className="count hero">
        <h2>
          Showing <span>{filteredCountries.length}</span> out of{" "}
          <span>{visibleCountries.length}</span>
        </h2>
        <p>
          Visited <span>{count}</span> countries
        </p>
        <div className="search-group">
          <label htmlFor="input">Search Country</label>
          <input
            type="text"
            id="input"
            placeholder="search a country"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="grid">
        {filteredCountries.map((country) => (
          <Country
            key={country.cca3.cca3}
            country={country}
            setCount={setCount}
          />
        ))}
      </div>
    </section>
  );
};

export default Countries;
