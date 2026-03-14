import { Button } from "@mui/material";

export default function ThemeToggle({toggleTheme}){

return(

<Button
variant="outlined"
onClick={toggleTheme}
>

Toggle Theme

</Button>

)

}