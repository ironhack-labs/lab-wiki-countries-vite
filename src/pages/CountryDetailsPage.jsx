import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const CountryDetailsPage = () => {
  const { countryId } = useParams();
  const [country, setCountry] = useState(null);
  const [allCountries, setAllCountries] = useState([]);

  // Fetch single country
  useEffect(() => {
    axios
      .get(`https://ih-countries-api.herokuapp.com/countries/${countryId}`)
      .then((res) => setCountry(res.data))
      .catch((err) => console.error(err));
  }, [countryId]);

  // Fetch all countries to map borders to names
  useEffect(() => {
    axios
      .get("https://ih-countries-api.herokuapp.com/countries")
      .then((res) => setAllCountries(res.data))
      .catch((err) => console.error(err));
  }, []);

  if (!country) return <p>Loading...</p>;

  // Helper to get country name from alpha3Code
  const getCountryName = (code) => {
    const c = allCountries.find((c) => c.alpha3Code === code);
    return c ? c.name.common : code;
  };

  return (
    <div>
      <h1>{country.name.common}</h1>
      <table className="table">
        <tbody>
          <tr>
            <td><strong>Capital</strong></td>
            <td>{country.capital}</td>
          </tr>
          <tr>
            <td><strong>Area</strong></td>
            <td>{country.area} km²</td>
          </tr>
          <tr>
            <td><strong>Borders</strong></td>
            <td>
              <ul className="list-unstyled">
                {country.borders.length === 0 && <li>None</li>}
                {country.borders.map((border) => (
                  <li key={border}>
                    <Link to={`/${border}`}>{getCountryName(border)}</Link>
                  </li>
                ))}
              </ul>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default CountryDetailsPage;
