import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from 'axios'

function HomePage() {

  const [countries, setCountries] = useState(null)

  useEffect(
    ()=>{
      const getCountries = async ()=>{
        const response = await axios.get("https://studies.cs.helsinki.fi/restcountries/api/all")
        setCountries(response.data)
      }
      getCountries()
      
      
    }
    ,[])

    if(!countries){
      return (
        <p>Cargando paises...</p>
      )
    }
  return (
    <>
      <h1>WikiCountries: Your Guide to the World</h1>

      <div className="list-group">
        {countries.map((country)=>(
          <Link key={country.cca3} to ={`/${country.cca3}`} className = "list-group-item list-group-item-action">{country.name.common}</Link>
        ))}
      </div>
    </>
  );
}

export default HomePage;
