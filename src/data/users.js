import RedRose from "../assets/images/Bouquet/Red rose bonquet.jpeg";
import wedding from "../assets/images/Garland/Wedding Garland.jpeg";
import PinkRose from "../assets/images/Bouquet/Pink rose bonquet.jpeg";

export const users = [
  {
    id: 1,
    name: "Gaurav Katkar",
    email: "katkargaurav@gmail.com",
    password: "Gaurav@123",
    addToCart: [
      {
        id: 2,
        name: "Wedding Garland",
        price: 800,
        qty: 5,
        category: "weddingGarland",
        image: wedding,
      },
      {
        id: 3,
        name: "Pink Bouquet",
        price: 600,
        qty: 2,
        category: "bouquet",
        image: PinkRose,
      },
    ],
  },
  {
    id: 2,
    name: "Jack Sparrow",
    email: "jacksparrow@gmail.com",
    password: "Jack@123",
    addToCart: [
      {
        id: 2,
        name: "Wedding Garland",
        price: 800,
        qty: 5,
        category: "weddingGarland",
        image: wedding,
      },
      {
        id: 3,
        name: "Pink Bouquet",
        price: 600,
        qty: 2,
        category: "bouquet",
        image: PinkRose,
      },
    ],
  },
];
