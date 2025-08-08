import { useState } from 'react';
import InfoBox from './InfoBox';
import SearchBox from './SearchBox';

export default function WeatherApp(){
    let [weatherInfo, setWeatherInfo] = useState({
        city:"Wanderland",
        feelsLike: 24.85,
        temp : 25,
        tempMin: 24,
        tempMax: 25.05,
        humidity: 46,
        weather:"haze",
    });

    let updateInfo = (newInfo) =>{
        setWeatherInfo(newInfo);
    }

    return(
        <div className='WeatherApp'>
            <h1>weather App</h1>
            <SearchBox updateInfo = {updateInfo}/>
            <br /><br />
            <InfoBox info={weatherInfo}/>
        </div>
    )
}