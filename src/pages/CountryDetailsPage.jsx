import { Link, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

function CountryDetails() {
  const [country, setCountry] = useState(null);
  const { countryId } = useParams();

  useEffect(() => {
    const getCountry = async () => {
      try {
        const url = "https://" + "studies.cs.helsinki.fi" + "/restcountries/api/all";
        const response = await axios.get(url);
        const foundCountry = response.data.find((c) => c.cca3 === countryId);
        setCountry(foundCountry);
      } catch (error) {
        console.error("Error al buscar el país:", error);
      }
    };
    getCountry();
  }, [countryId]);

  if (!country) {
    return <p>Cargando...</p>;
  }

  return (
    <div className="container">
      <p>Country Details</p>

      <h1>{country.name.common}</h1>

      <table className="table">
        <thead></thead>
        <tbody>
          <tr>
            <td>Capital</td>
            <td>{country.capital?.[0] || "Sin capital"}</td>
          </tr>
          <tr>
            <td>Area</td>
            <td>
              {country.area} km<sup>2</sup>
            </td>
          </tr>
          <tr>
            <td>Borders</td>
            <td>
              <ul>
                {country.borders?.map((border) => (
                  <li key={border}>
                    <Link to={`/${border}`}>{border}</Link>
                  </li>
                ))}
              </ul>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default CountryDetails;
