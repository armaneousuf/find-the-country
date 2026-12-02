const Country = ({ country }) => {
  const language =
    Object.values(country.languages?.languages ?? {})[0] || "N/A";

  return (
    <article className="card">
      <div className="card-flag">
        <img
          src={country.flags.flags.png}
          alt={country.flags.flags.alt || `Flag of ${country.name.common}`}
          loading="lazy"
        />
        <span className="badge">{country.region.region}</span>
      </div>

      <div className="card-body">
        <h3>{country.name.common}</h3>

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
