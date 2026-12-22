export interface SignatureDish {
  id: string;
  name: string;
  displayName: string;
  category: string;
  description: string;
  price: number;
  image: string;
  href: string;
  ingredients: string[];
}

export const signatureDishes: SignatureDish[] = [
  {
    id: "dum-biryani",

    name: "Dum Biryani",

    displayName: "DUM BIRYANI",

    category: "Biryani",

    description:
      "Slow-cooked basmati rice layered with aromatic spices, fragrant herbs and deeply seasoned chicken.",

    price: 249,

    image:
      "/images/signature/dum-biryani.png",

    href: "/menu/biryani/dum-biryani",

    ingredients: [
      "Basmati Rice",
      "Whole Spices",
      "Chicken",
      "Fried Onions",
    ],
  },

  {
    id: "paneer-makhani",

    name: "Paneer Makhani",

    displayName: "PANEER MAKHANI",

    category: "North Indian",

    description:
      "Soft paneer simmered in a rich tomato and butter gravy, finished with cream and kasuri methi.",

    price: 289,

    image:
      "/images/signature/paneer-makhani.png",

    href:
      "/menu/north-indian/paneer-makhani",

    ingredients: [
      "Paneer",
      "Tomato",
      "Butter",
      "Kasuri Methi",
    ],
  },

  {
    id: "chilli-garlic-noodles",

    name: "Chilli Garlic Noodles",

    displayName: "CHILLI GARLIC NOODLES",

    category: "Asian",

    description:
      "Wok-tossed noodles with crunchy vegetables, roasted garlic and a punch of red chilli.",

    price: 199,

    image:
      "/images/signature/chilli-garlic-noodles.png",

    href:
      "/menu/asian/chilli-garlic-noodles",

    ingredients: [
      "Noodles",
      "Garlic",
      "Bell Peppers",
      "Chilli",
    ],
  },

  {
    id: "khana-burger",

    name: "The KHANA Burger",

    displayName: "THE KHANA BURGER",

    category: "Burgers",

    description:
      "A crispy vegetable patty layered with fresh lettuce, melted cheese and our signature house sauce.",

    price: 179,

    image:
      "/images/signature/khana-burger.png",

    href:
      "/menu/burgers/khana-burger",

    ingredients: [
      "Vegetable Patty",
      "Cheese",
      "Lettuce",
      "House Sauce",
    ],
  },

  {
    id: "tandoori-paneer-roll",

    name: "Tandoori Paneer Roll",

    displayName: "TANDOORI PANEER ROLL",

    category: "Rolls & Wraps",

    description:
      "Smoky tandoori paneer, crunchy onions and fresh mint chutney wrapped in a soft flatbread.",

    price: 169,

    image:
      "/images/signature/tandoori-paneer-roll.png",

    href:
      "/menu/wraps/tandoori-paneer-roll",

    ingredients: [
      "Tandoori Paneer",
      "Onions",
      "Mint Chutney",
      "Flatbread",
    ],
  },
];