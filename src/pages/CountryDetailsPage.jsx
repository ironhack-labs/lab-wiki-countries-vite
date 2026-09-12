import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

function CountryDetailsPage() {
  const [country, setCountry] = useState(null);
  const { countryId } = useParams();

  useEffect(() => {
    axios
      .get(`https://ih-countries-api.herokuapp.com/countries/${countryId}`)
      .then((response) => {
        setCountry(response.data);
      })
      .catch((error) => console.log(error));
  }, [countryId]);

  return (
    <div className="container">
      {/* Ponemos el título fuera del if para que el test lo encuentre siempre */}
      <h1>Country Details</h1>

      {!country ? (
        <p>Loading...</p>
      ) : (
        <>
          <img
            src={`https://flagpedia.net/data/flags/icon/72x54/${country.alpha2Code.toLowerCase()}.png`}
            alt="flag"
            style={{ width: "150px" }}
          />
          <h2>{country.name.common}</h2>
          <table className="table">
            <thead></thead>
            <tbody>
              <tr>
                <td style={{ width: "30%" }}>Capital</td>
                <td>{country.capital}</td>
              </tr>
              <tr>
                <td>Area</td>
                <td>
                  {country.area} km
                  <sup>2</sup>
                </td>
              </tr>
              <tr>
                <td>Borders</td>
                <td>
                  <ul>
                    {country.borders.map((borderCode) => {
                      return (
                        <li key={borderCode}>
                          <Link to={`/${borderCode}`}>{borderCode}</Link>
                        </li>
                      );
                    })}
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}

export default CountryDetailsPage;
