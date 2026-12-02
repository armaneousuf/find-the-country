import { useState } from "react";

const Country = ({ country, setCount }) => {
  const language =
    Object.values(country.languages?.languages ?? {})[0] || "N/A";

  const [toggle, setToggle] = useState(false);
  function handleBtn() {
    setToggle((prevToggle) => !prevToggle);
    setCount((prev) => (toggle ? prev - 1 : prev + 1));
  }

  return (
    <article className="card">
      <div className="card-flag">
        <img
          src={country.flags?.flags?.svg || country.flags?.flags?.png}
          alt={country.flags.flags.alt || `Flag of ${country.name.common}`}
          loading="lazy"
        />
        <span className="badge">{country.region.region}</span>
      </div>

      <div className="card-body">
        <div className="card-header-row">
          <h3>{country.name.common}</h3>
          <button
            className={`card-btn ${toggle ? "card-btn--visited" : "card-btn-unvisited"}`}
            type="button"
            onClick={handleBtn}
          >
            {toggle ? "Visited" : "Not visited"}
          </button>
        </div>

        <ul className="stats">
          <li>
            <span>Capital: </span>
            <strong>{country.capital?.capital?.[0] || "N/A"}</strong>
          </li>
          <li>
            <span>Population: </span>
            <strong>{country.population.population.toLocaleString()}</strong>
          </li>
          <li>
            <span>Area: </span>
            <strong>{country.area.area.toLocaleString()} km²</strong>
          </li>
          <li>
            <span>Language: </span>
            <strong>{language}</strong>
          </li>
        </ul>
      </div>
    </article>
  );
};

export default Country;
