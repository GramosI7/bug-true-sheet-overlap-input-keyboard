// Meal type options
export const MEAL_TYPES = [
  { id: "breakfast", label: "Breakfast", icon: "sun.horizon.fill" },
  { id: "lunch", label: "Lunch", icon: "sun.max.fill" },
  { id: "dinner", label: "Dinner", icon: "moon.stars.fill" },
  { id: "snack", label: "Snack", icon: "leaf.fill" },
  { id: "salad", label: "Salad", icon: "carrot.fill" },
  { id: "dessert", label: "Dessert", icon: "birthday.cake.fill" },
  { id: "drink", label: "Drink", icon: "cup.and.saucer.fill" },
] as const;

// Diet tag options
export const DIET_TAGS = [
  { id: "vegan", label: "Vegan", icon: "leaf.fill" },
  { id: "vegetarian", label: "Vegetarian", icon: "leaf.circle.fill" },
  { id: "gluten-free", label: "Gluten-Free", icon: "xmark.circle.fill" },
  { id: "dairy-free", label: "Dairy-Free", icon: "drop.fill" },
  { id: "no-alcohol", label: "No Alcohol", icon: "wineglass.fill" },
  { id: "keto", label: "Keto", icon: "flame.fill" },
  { id: "paleo", label: "Paleo", icon: "hare.fill" },
  { id: "low-carb", label: "Low Carb", icon: "chart.bar.fill" },
  { id: "high-protein", label: "High Protein", icon: "dumbbell.fill" },
  { id: "sugar-free", label: "Sugar-Free", icon: "cube.fill" },
] as const;

// Form limits
export const MAX_SERVINGS = 999;
export const MAX_SOURCES = 3;
export const MAX_INGREDIENTS = 50;
