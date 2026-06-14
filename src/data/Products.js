//Commente ton code
import LaptopGaming from "../assets/Lap1.JPEG";
import LaptopBureautique from "../assets/laptop1.JPG";
import LaptopGenieCivil from "../assets/laptop2rbg.png";
import LaptopDesign from "../assets/laptop3.JPG";
import LaptopGenieLogiciel from "../assets/laptop2rbg.png";
import LaptopComptabilite from "../assets/laptop1.JPG";

export const products = [
  {
    id: 1,
    name: "HP Latitude 15",
    category: "Gaming",
    processor: "Intel Core i7",
    ram: "16 Go",
    storage: "512 Go SSD",
    price: 450000,
    image: LaptopGaming,
    description: "Ordinateur performant pour jeux et création.",
    visible: true,
  },

  {
    id: 2,
    name: "Dell Latitude 5420",
    category: "Bureautique",
    processor: "Intel Core i5",
    ram: "8 Go",
    storage: "256 Go SSD",
    price: 320000,
    image: LaptopBureautique,
    description: "Ordinateur performant pour suite office et internet",
    visible: true,
  },

  {
    id: 3,
    name: "Dell Latitude 5420",
    category: "Génie Civil",
    processor: "Intel Core i11",
    ram: "32 Go",
    storage: "1000 Go SSD",
    price: 720000,
    image: LaptopGenieCivil,
    description: "Ordinateur performant pour vos création HD.",
    visible: true,
  },

    {
    id: 4,
    name: "Dell Latitude 5420",
    category: "Design",
    processor: "Intel Core i11",
    ram: "32 Go",
    storage: "320 Go SSD",
    price: 220000,
    image: LaptopDesign,
    description: "Ordinateur performant pour vos créations visuelles.",
    visible: true,
  },

{
    id: 5,
    name: "Dell Latitude 5420",
    category: "Génie Logiciel",
    processor: "Intel Core i5",
    ram: "16Go",
    storage: "320 Go SSD",
    price: 420000,
    image: LaptopGenieLogiciel,
    description: "Ordinateur performant pour coder et run vos projets",
    visible: true,
  },

  {
    id: 6,
    name: "Dell Latitude 5420",
    category: "Comptabilité",
    processor: "Intel Core i5",
    ram: "16Go",
    storage: "320 Go SSD",
    price: 420000,
    image: LaptopComptabilite,
    description: "Ordinateur performant pour votre ERP Sage et autres",
    visible: true,
  },
];