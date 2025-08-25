export interface Product {
  id: number;
  name: string;
  image: string;
  price: number;
  quantity: number;
}

const IMAGE_URL = "https://tse2.mm.bing.net/th/id/OIP.vcmNrfbgp6bZhxOhVitjKgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3";

export const products: Product[] = [
  {
    id: 1,
    name: "Điện thoại Samsung Galaxy",
    image: IMAGE_URL,
    price: 22000000,
    quantity: 3
  },
  {
    id: 2,
    name: "Điện thoại Iphone14 Promax",
    image: IMAGE_URL,
    price: 32000000,
    quantity: 5
  },
  {
    id: 3,
    name: "Điện thoại Samsung Galaxy S23",
    image: IMAGE_URL,
    price: 23000000,
    quantity: 2
  },
  {
    id: 4,
    name: "Điện thoại Iphone13 Promax",
    image: IMAGE_URL,
    price: 29000000,
    quantity: 4
  },
  {
    id: 5,
    name: "Điện thoại Samsung Galaxy A54",
    image: IMAGE_URL,
    price: 12000000,
    quantity: 8
  },
  {
    id: 6,
    name: "Điện thoại Oppo A94",
    image: IMAGE_URL,
    price: 7000000,
    quantity: 7
  },
  {
    id: 7,
    name: "Điện thoại Oppo V5",
    image: IMAGE_URL,
    price: 5000000,
    quantity: 6
  }
];