import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import WbSunnyIcon from '@mui/icons-material/WbSunny'; 


export default function InfoBox({ info }) {
  const Hot_url =
    "https://media.istockphoto.com/id/1371322747/photo/asphalt-road-panorama-in-countryside-on-sunny-day-in-summer.jpg?s=612x612&w=0&k=20&c=ecWwhdM1KyykiH6XqIQ8Uq_hl4VqomsuUChuq-44U3c=";
  const Cold_url =
    "https://images.unsplash.com/photo-1633208170272-71f88c4c20e8?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDN8fHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=600";
  const Rain_url =
    "https://media.istockphoto.com/id/498063665/photo/rainy-landscape.webp?a=1&b=1&s=612x612&w=0&k=20&c=hOE6L7f7OoSKUW1Q4tR27GoEkOU_ywKJGCvSO77SeZg=";

  let image;
  if (info.humidity > 80) {
    image = Rain_url;
  } else if (info.temp < 15) {
    image = Cold_url;
  } else {
    image = Hot_url;
  }

  return (
    <div className="InfoBox">
      <div className="cardContainer">
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia sx={{ height: 140 }} image={image} title="Weather Image" />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {info.city}{" "}
              {info.humidity > 80 ? (
                <ThunderstormIcon />
              ) : info.temp < 15 ? (
                <AcUnitIcon />
              ) : (
                <WbSunnyIcon />
              )}
            </Typography>

            <Typography variant="body2" sx={{ color: "text.secondary" }} component={"span"}>
              <div>Temperature = {info.temp}&deg;C</div>
              <div>Humidity = {info.humidity}</div>
              <div>Min Temp = {info.tempMin}&deg;C</div>
              <div>Max Temp = {info.tempMax}&deg;C</div>
              <div>
                The weather can be described as <b>{info.weather}</b> and feels
                like = {info.feelsLike}&deg;C
              </div>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
