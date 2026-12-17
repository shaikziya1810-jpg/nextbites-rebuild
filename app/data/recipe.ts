
export interface Recipe {
  id: string;
  title: string;
  category: string;
  time: string;
  emoji: string;
  description: string;
  ingredients: string[];
  instructions: string[];
}

export const recipes: Recipe[] = [
  {
    id: "margherita-pizza",
    title: "Margherita Pizza",
    category: "Italian",
    time: "25 min",
    emoji: "🍕",
    description: "Classic pizza with tomato, mozzarella and fresh basil.",
    ingredients: [
      "Pizza dough",
      "Tomato sauce",
      "Mozzarella cheese",
      "Fresh basil",
      "Olive oil",
    ],
    instructions: [
      "Preheat the oven.",
      "Spread tomato sauce over the pizza dough.",
      "Add mozzarella cheese and fresh basil.",
      "Bake until the crust is golden and the cheese melts.",
      "Drizzle with olive oil and serve.",
    ],
  },
  {
    id: "chicken-biryani",
    title: "Chicken Biryani",
    category: "Indian",
    time: "45 min",
    emoji: "🍛",
    description: "Aromatic basmati rice cooked with flavourful spices.",
    ingredients: [
      "Basmati rice",
      "Chicken",
      "Onions",
      "Yogurt",
      "Biryani spices",
      "Fresh coriander",
    ],
    instructions: [
      "Wash and soak the basmati rice.",
      "Prepare the chicken with yogurt and spices.",
      "Cook the chicken with onions and seasoning.",
      "Layer the cooked rice over the chicken.",
      "Cook until the flavours combine and serve.",
    ],
  },
  {
    id: "pancakes",
    title: "Fluffy Pancakes",
    category: "Breakfast",
    time: "20 min",
    emoji: "🥞",
    description: "Soft and fluffy pancakes for a perfect morning.",
    ingredients: [
      "All-purpose flour",
      "Milk",
      "Egg",
      "Sugar",
      "Baking powder",
      "Butter",
    ],
    instructions: [
      "Mix flour, sugar and baking powder.",
      "Add milk and egg to make a smooth batter.",
      "Heat a lightly buttered pan.",
      "Pour the batter and cook until bubbles appear.",
      "Flip, cook the other side and serve.",
    ],
  },
];
