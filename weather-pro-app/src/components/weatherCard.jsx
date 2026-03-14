import { Card, CardContent, Typography } from "@mui/material";

export default function WeatherCard({weather}){

return(

<Card sx={{maxWidth:400,mx:"auto",mt:4}}>

<CardContent>

<Typography variant="h5">
{weather.name}
</Typography>

<Typography>
Temperature: {weather.main.temp}°C
</Typography>

<Typography>
Humidity: {weather.main.humidity}%
</Typography>

<Typography>
Wind: {weather.wind.speed} km/h
</Typography>

<Typography>
Weather: {weather.weather[0].description}
</Typography>

</CardContent>

</Card>

)

}