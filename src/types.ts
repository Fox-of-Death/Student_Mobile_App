export type Recipe = {
  id: number;
  name: string;
  image: string;
  cuisine: string;
  difficulty: string;
  rating: number;
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  mealType: string[];
};
export type Student = { 
    id: number;
    name: string;
    age: number;
    major: string;
};
exporo type item = {
  id: number;
  title: string;
  price: number;
  category: string;
  rating: number;
  thumbnail: string;
}