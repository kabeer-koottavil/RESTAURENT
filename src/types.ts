export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
}

export interface Reservation {
  id?: string;
  name: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  message?: string;
  createdAt?: string;
}

export type Category = "Appetizers" | "Main Course" | "Desserts" | "Drinks";
