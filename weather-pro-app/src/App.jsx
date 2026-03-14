import { useState } from "react";
import SearchBox from "./components/SearchBox";
import WeatherCard from "./components/weatherCard";
import Forecast from "./components/Forecast";
import ThemeToggle from "./components/ThemeToggle";
import { getWeather,getForecast } from "./services/weatherService";

function App(){

const [weather,setWeather]=useState(null);
const [forecast,setForecast]=useState(null);

const searchWeather = async(city)=>{

const weatherData = await getWeather(city);
const forecastData = await getForecast(city);

setWeather(weatherData);
setForecast(forecastData);

}

return(

<div style={{textAlign:"center"}}>

<h1>Weather App</h1>

<ThemeToggle/>

<SearchBox onSearch={searchWeather}/>

{weather && <WeatherCard weather={weather}/>}

{forecast && <Forecast forecast={forecast}/>}

</div>

)

}
navigator.geolocation.getCurrentPosition(async(position)=>{

const lat = position.coords.latitude;
const lon = position.coords.longitude;

const res = await fetch(
`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=API_KEY&units=metric`
)

const data = await res.json();
setWeather(data);

});


export default App;