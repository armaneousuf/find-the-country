import { use } from "react";
import Country from "../Country/Country";

const Countries = ({ countriesPromise }) => {
  const countries = use(countriesPromise);

  const visibleCountries = countries
    .filter((country) => country.capital?.capital?.[0])
    .filter((country) => country.name.common !== "Israel");

  return (
    <div>
      <h2>Data: {visibleCountries.length}</h2>
      {visibleCountries.map((country) => (
        <Country key={country.cca3.cca3} country={country} />
      ))}
    </div>
  );
};

export default Countries;
