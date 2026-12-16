import { createGlobalStyle } from "styled-components";

const GlobalSyles = createGlobalStyle`
  :root {
    /* Cores Principais */
    --primary: #C92071;
    --secondary: #B5B6F2;
    --tertiary: #991956;
    --error: #EE4266;
    --success: #52CA76;
    --warning: #F6AA1C;

    /* Grayscale (Neutras) */
    --dark-gray: #1F1F1F;
    --dark-gray-2: #474747;
    --dark-gray-3: #666666;
    --light-gray: #8F8F8F;
    --light-gray-2: #CCCCCC;
    --light-gray-3: #F5F5F5;
    --white: #FFFFFF;
  }

  * {
    box-sizing: border-box;
    font-family: 'Inter', Arial, Helvetica, sans-serif;
  }

    html, body, h1, h2, h3, h4, p, ul, ol, li, figure {
    margin: 0;
    padding: 0;
  }

  body {
    background-color: var(--light-gray-3);
    color: var(--dark-gray-2);
    -webkit-font-smoothing: antialiased;
  }

  button {
    cursor: pointer;
  }

  .p-inputnumber,
  .p-inputnumber-input {
    width: 100%;
  }

`;
 
export default GlobalSyles;