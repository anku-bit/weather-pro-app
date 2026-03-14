import { Card, CardContent, Typography } from "@mui/material";

export default function Forecast({forecast}){

return(

<div style={{display:"flex",gap:"10px",justifyContent:"center",marginTop:"20px"}}>

{forecast.list.slice(0,5).map((item,index)=>(
<Card key={index}>

<CardContent>

<Typography>
{item.main.temp}°C
</Typography>

<Typography>
{item.weather[0].main}
</Typography>

</CardContent>

</Card>
))}

</div>

)

}