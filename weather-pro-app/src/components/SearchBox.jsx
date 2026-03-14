import { TextField, Button } from "@mui/material";
import { useState } from "react";

export default function SearchBox({onSearch}){

const [city,setCity]=useState("");

return(

<div style={{marginTop:"20px"}}>

<TextField
label="Enter City"
onChange={(e)=>setCity(e.target.value)}
sx={{
    "& .MuiInputLabel-root": {
        color: "yellow",
        "&MuiOutlinedInput-root": {
            "& fieldset": {
                borderColor: "yellow",
                "&:hover fieldset": {
                    borderColor: "yellow",
                },input: {
                    color: "white",
                },
            },
        },
    },
}}
/>

<Button
variant="contained"
onClick={()=>onSearch(city)}
style={{marginLeft:"10px"}}
>

Search

</Button>

</div>

)

}