import { Link } from "react-router-dom";
import axios from 'axios'
import {useState, useEffect} from 'react'

function HomePage() {

    const [countries, setCountries] = useState([])
    const [isLoading, setIsLoading]= useState(true)

    useEffect(() => {
        getData()
    }, [])

    const getData = async()=> {
        try {
            const response = await axios.get('https://raw.githubusercontent.com/mledoze/countries/master/dist/countries.json')
            setCountries(response.data)
            setIsLoading(false)
        } catch (error) {
            console.log(error)
        }
    }

    if (isLoading) return <h3>Loading...</h3>

    return (
        <div className="container" style={{ maxHeight: "90vh", overflow: "scroll" }}>
            <h1 style={{ fontSize: "24px" }}>WikiCountries: Your Guide to the World</h1>

            <div className="list-group">
                {countries.map((country)=>{
                    return(
                        <Link key={country.cca3} className="list-group-item list-group-item-action" to={`/${country.cca3}`} >{country.flag} {country.name.common}</Link>
                    )
                })}
            </div>
        </div>
    );
}

export default HomePage;
