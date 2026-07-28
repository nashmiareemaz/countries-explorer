function CountryCard({ country }) {
  return (
    <div className="card">
      <img
        src={country.flags.png}
        alt={country.name.common}
      />

      <h2>{country.name.common}</h2>

      <p>
        <strong>Region:</strong> {country.region}
      </p>

      <p>
        <strong>Capital:</strong> N/A
      </p>

      <p>
        <strong>Population:</strong> Not available
      </p>
    </div>
  );
}

export default CountryCard;