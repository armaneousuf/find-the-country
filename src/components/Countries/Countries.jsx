import { use } from "react";
import Country from "../Country/Country";

const Countries = ({ countriesPromise }) => {
  const countries = use(countriesPromise);

  const visibleCountries = countries
    .filter((country) => country.capital?.capital?.[0])
    .filter((country) => country.name.common !== "Israel");

  return (
    <section>
      <h2 className="count">
        Showing <span>{visibleCountries.length}</span> countries
      </h2>

      <div className="grid">
        {visibleCountries.map((country) => (
          <Country key={country.cca3.cca3} country={country} />
        ))}
      </div>
    </section>
  );
};

export default Countries;