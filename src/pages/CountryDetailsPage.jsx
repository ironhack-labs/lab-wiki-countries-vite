import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import axios from 'axios'
import {useState, useEffect} from 'react'

function CountryDetails() {

    const {countryId} = useParams()

    const [country, setCountry] = useState(null)
    const [isLoading, setIsLoading]= useState(true)

    useEffect(() => {
        getData()
    }, [countryId])

    const getData = async()=> {
        try {
            const response = await axios.get('https://raw.githubusercontent.com/mledoze/countries/master/dist/countries.json')
            setCountry(response.data.find((country) => country.cca3===countryId))
            setIsLoading(false)
        } catch (error) {
            console.log(error)
        }
    }

    if (isLoading) return <h3>Loading...</h3>
    if(!country) return null

    return (
        <div className="container">
            <p style={{fontSize: "24px", fontWeight: "bold"}}>Country Details</p>

            <h1>{country.name.common}</h1>

            <table className="table">
                <thead></thead>
                <tbody>
                    <tr>
                        <td style={{width: "30%"}}>Capital</td>
                        <td>{country.capital}</td>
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
                                {country.borders.map((borderCountry)=> {
                                    return(
                                        <Link key={borderCountry} to={`/${borderCountry}`}>{borderCountry} | </Link>
                                    )
                                })}
                            </ul>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}

export default CountryDetails;




{/* <div class="container">
        <p style="font-size: 24px; font-weight: bold">Country Details</p>

        <h1>France</h1>

        <table class="table">
          <thead></thead>
          <tbody>
            <tr>
              <td style="width: 30%">Capital</td>
              <td>Paris</td>
            </tr>
            <tr>
              <td>Area</td>
              <td>
                551695 km
                <sup>2</sup>
              </td>
            </tr>
            <tr>
              <td>Borders</td>
              <td>
                <ul>
                  <li><a href="/AND">Andorra</a></li>
                  <li><a href="/BEL">Belgium</a></li>
                  <li><a href="/DEU">Germany</a></li>
                  <li><a href="/ITA">Italy</a></li>
                  <li><a href="/LUX">Luxembourg</a></li>
                  <li><a href="/MCO">Monaco</a></li>
                  <li><a href="/ESP">Spain</a></li>
                  <li><a href="/CHE">Switzerland</a></li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div> */}