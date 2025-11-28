import { useState } from 'react';
import searchIcon from './assets/search.png';
import clearIcon from './assets/clear.png';
import cloudyIcon from './assets/cloud.png';
import drizzleIcon from './assets/drizzle.png';
import rainIcon from './assets/rain.png';
import snowIcon from './assets/snow.png';
import windIcon from './assets/wind.png';
import humidityIcon from './assets/humidity.png';
import './App.scss';

const WeatherDetails = ({ icon, temp, city, country, lat, log,humidity,windSpeed }) => {
  return (
    <>
      <div className='container__images'>
        <img src={icon} alt="Weather Icon" />
      </div>
      <div className='container__temp'>
        {temp}°C
      </div>
      <div className="container__location">{city}</div>
      <div className="container__country">{country}</div>
      <div className="container__cordinates">
        <div>
          <span className="lat"> latitude </span>
          <span>{lat}</span>
        </div>
        <div>
          <span className="log">longitude</span>
          <span>{log}</span>
        </div>
      </div>
      <div className="data-container">
        <div className="element">
          <img src={humidityIcon} alt="humidity" className='icon'/>
          <div className="data">
            <div className="humidity-percent">
              {humidity}%
            </div>
            <div className='text'> Humidity</div>
          </div>
        </div>
        <div className="element">
          <img src={windIcon} alt="wind" className='icon'/>
          <div className="data">
            <div className="wind-speed">
              {windSpeed}km/h
            </div>
            <div className='text'> Wind-speed</div>
          </div>
        </div>
      </div>
    </>
  );
};


function App() {
  const [icon, setIcon] = useState(clearIcon);
  const [temp, setTemp] = useState(0);
  const [city, setCity] = useState("Coimbatore");
  const [country, setCountry] = useState("IN");
  const [lat, setLat] = useState(0);
  const [log, setLog] = useState(0);
  const [humidity, setHumidity] = useState(0);
  const [windSpeed, setWindSpeed] = useState(0);
  const [text, setText] = useState("Serach for a city");
  const [citynotfound, setCityNotFound] = useState(false);
  const [loading, setLoading] = useState(false);
  const weatherIcons = {
    "01d": clearIcon,
    "01n": clearIcon,
    "02d": cloudyIcon,
    "02n": cloudyIcon,
    "03d": drizzleIcon,
    "03n": drizzleIcon,
    "04d": drizzleIcon,
    "04n": drizzleIcon,
    "09d": rainIcon,
    "09n": rainIcon,
    "10d": rainIcon,
    "10n": rainIcon,
    "13d": snowIcon,
    "13n": snowIcon,
   
  }
  const search = async()=>{
    let api_key="62f6a496f0de906efa7ac67d1b2bcb26";
    let url=`https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${api_key}&unit=Metric`;
    try{
      let res=await fetch(url);
      let data=await res.json();
      if(data.cod === "404"){
        setCityNotFound(true);
        setLoading(false); 
        return;
      }
      setHumidity(data.main.humidity);
      setWindSpeed(data.wind.speed);
      setTemp(Math.floor(data.main.temp));
      setCity(data.name);
      setCountry(data.sys.country);
      setLat(data.coord.lat);
      setLog(data.coord.lon);
      const weatherIconcode=data.weather[0].icon;
      setIcon(weatherIcons[weatherIconcode]||clearIcon);
      setCityNotFound(false);
      
    }catch(error){
      console.log(error);
    }
    finally{
      setText("");
      setLoading(false);
    }
  }
  const handleKeydown = (e) => {
    if(e.key === "Enter"){
      search();
    }
  }
  return (
    <div className='container'>
      <div className='container__input-container'>
        <input type="text" className='container__input-container__cityInput' placeholder='Search for a city' 
        onChange={(e) => setText(e.target.value)} value={text} onKeyDown={handleKeydown}/>
        <div className="container__input-container__searchIcon">
          <img src={searchIcon} alt="Search" onClick={search}/>
        </div>
      </div>
      {loading &&<div className="message-loading">Loading...</div>}
      {error&&<div className="error-loading">{error}</div>}
      {citynotfound&&<div className="city-not-found">City not found</div>}
      {!loading && !citynotfound && <WeatherDetails icon={icon} temp={temp} city={city} country={country} lat={lat} log={log} humidity={humidity} windSpeed={windSpeed} />}
      

    </div>
  );
}

export default App;
