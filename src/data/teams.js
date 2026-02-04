import arsenal from "../assets/Arsenal.svg";
import city from "../assets/Manchestercity.svg";
import liverpool from "../assets/Liverpool.svg";
import chelsea from "../assets/Chelsea.svg";

const teams = [
  {
    id: 1,
    name: "Arsenal",
    stadium: "Emirates Stadium",
    founded: 1886,
    trophies: 48, // all-time trophies
    logo: arsenal
  },
  {
    id: 2,
    name: "Manchester City",
    stadium: "Etihad Stadium",
    founded: 1880,
    trophies: 35,
    logo: city
  },
  {
    id: 3,
    name: "Liverpool",
    stadium: "Anfield",
    founded: 1892,
    trophies: 68,
    logo: liverpool
  },
  {
    id: 4,
    name: "Chelsea",
    stadium: "Stamford Bridge",
    founded: 1905,
    trophies: 34,
    logo: chelsea
  }
];

export default teams;