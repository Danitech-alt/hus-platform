import {createGlobalStyle} from "styled-components"

export const GlobalStyles = createGlobalStyle`
*{
    margin : 0;
    padding :0;
    box-sizing : border-box;
}


body{
  font-family: Arial, sans-serif;
  background-color: #ffffff;
  color : #111;
  overflow-x: hidden;
  outline: 2px solid red;
  padding-top: 60px;
}


button{
cursor :pointer;
}

html, body {
  overflow-x: hidden;
  width: 100%;
}
`

