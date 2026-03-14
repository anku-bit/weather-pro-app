import axios from "axios";

const API_KEY = "414c1325d03e302a5e165a8a71a0548e";

export const getWeather = async (city) => {

const res = await axios.get(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
);

return res.data;

};

export const getForecast = async (city) => {

const res = await axios.get(
`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
);

return res.data;

};