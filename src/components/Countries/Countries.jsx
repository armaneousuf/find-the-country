import { use } from "react";
import Country from "../Country/Country";

const Countries = ({ countriesPromise }) => {
  const countries = use(countriesPromise);

  const visibleCountries = countries
    .filter((country) => country.capital?.capital?.[0])
    .filter((country) => country.name.common !== "Israel");

  return (
    <section>
      <header>
        <h1>🌍 Explore Countries</h1>
        <p>Flags, capitals, populations and more, all in one place.</p>
        </header>
        <div className="count hero">
          <h2>
            Showing <span>{visibleCountries.length}</span> countries
          </h2>
          <p>Visited {} countries</p>
          <div className="search-group">
            <label htmlFor="input">Search Country</label>
            <input type="text" id="input" placeholder="search a country" />
          </div>
        </div>

      <div className="grid">
        {visibleCountries.map((country) => (
          <Country key={country.cca3.cca3} country={country} />
        ))}
      </div>
    </section>
  );
};

export default Countries;
