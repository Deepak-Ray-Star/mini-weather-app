import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';

// import "./InfoBox.css";

export default function InfoBox ({info}){
    const INIT_URL = "https://images.unsplash.com/photo-1719046129339-325a6c7e5af4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZHVza3klMjB3ZWF0aGVyfGVufDB8fDB8fHww";
    
    const HOT_URL = "https://images.unsplash.com/photo-1504370805625-d32c54b16100?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG90JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";
    const COLD_URL ="https://images.unsplash.com/photo-1603726574752-a85dc808deab?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGNvbGQlMjB3ZWF0aGVyfGVufDB8fDB8fHww";
    const RAINY_URL ="https://images.unsplash.com/photo-1559234597-acca201b4a01?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHJhaW4lMjB3ZWF0aGVyfGVufDB8fDB8fHww";

    return(
        <div className="InfoBox">
         <div className="cardContainer">
          <Card sx={{ maxWidth: 345 }}>
            <CardMedia
              component="img"
              alt="green iguana"
              height="140"
              image={info.humidity>80? RAINY_URL: info.temp>15?HOT_URL:COLD_URL}
            />
            <CardContent>
              <Typography gutterBottom variant="h5" component="div">
                {info.city} { info.humidity>80?<ThunderstormIcon/>: info.temp>15?<SunnyIcon/>:<AcUnitIcon/>}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                 <p> Temperature : {info.temp}&deg;C</p>
                 <p> Min Temperature : {info.tempMin}&deg;C</p>
                 <p> Max Temperature : {info.tempMax}&deg;C</p>
                 <p> Humidity : {info.humidity}</p>
                 <p> The weather can be described as <i>{info.weather}</i> & feels like : {info.feelsLike}&deg;C</p>
              </Typography>
            </CardContent>
          </Card>
          </div>
        </div>
    )
}