import type { DIET_TAGS, MEAL_TYPES } from "./constants";

// Tag type IDs derived from constants
export type MealTypeId = (typeof MEAL_TYPES)[number]["id"];
export type DietTagId = (typeof DIET_TAGS)[number]["id"];

// Nutrition types
export interface NutritionInfo {
  calories: string;
  protein: string;
  carbs: string;
  fats: string;
}

// Tags state
export interface TagsInfo {
  mealTypes: MealTypeId[];
  dietTags: DietTagId[];
}

// Complete information section state
export interface RecipeInformationState {
  servings: string;
  sources: string[];
  preparationTime: string;
}
