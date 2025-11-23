import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const HomePage = () => {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    axios
      .get("https://ih-countries-api.herokuapp.com/countries")
      .then((res) => setCountries(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h1 className="mb-4">WikiCountries: Your Guide to the World</h1>
      <ul className="list-group">
        {countries.map((country) => (
          <li key={country.alpha3Code} className="list-group-item d-flex align-items-center">
            <img
              src={`https://flagpedia.net/data/flags/icon/72x54/${country.alpha2Code.toLowerCase()}.png`}
              alt={country.name.common}
              style={{ width: "30px", marginRight: "10px" }}
            />
            <Link to={`/${country.alpha3Code}`}>{country.name.common}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HomePage;
