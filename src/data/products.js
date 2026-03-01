import RedRose from "../assets/images/Bouquet/Red rose bonquet.jpeg";
import wedding from "../assets/images/Garland/Wedding Garland.jpeg";
import PinkRose from "../assets/images/Bouquet/Pink rose bonquet.jpeg";
import WedGarland1 from "../assets/images/Wedding Garland/Wedding Garland Rose  (1).jpeg";
import WedGarland2 from "../assets/images/Wedding Garland/Wedding Garland Rose  (2).jpeg";
import WedGarland3 from "../assets/images/Wedding Garland/Wedding Garland Rose  (3).jpeg";

export const products = [
  {
    id: 1,
    name: "Red Rose Bouquet",
    price: 500,
    oldprice: 600,
    category: "bouquet",
    image: [RedRose],
  },
  {
    id: 2,
    name: "Wedding Garland",
    price: 800,
    oldprice: 1000,
    category: "weddingGarland",
    image: [wedding],
  },
  {
    id: 3,
    name: "Pink Bouquet",
    price: 600,
    oldprice: 700,
    category: "bouquet",
    image: [PinkRose],
  },
  {
    id: 4,
    name: "Wedding Garland with Roses",
    price: 1200,
    oldprice: 1500,
    category: "weddingGarland",
    image: [WedGarland1, WedGarland2, WedGarland3],
  },
];
