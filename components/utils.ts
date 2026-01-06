import { DIET_TAGS, MEAL_TYPES } from "./constants";
import type { RecipeInformationState, TagsInfo } from "./types";

/**
 * Sanitizes numeric input by removing non-digit characters and clamping to max value
 */
export const sanitizeNumericInput = (value: string, max: number): string => {
  const numeric = value.replace(/[^0-9]/g, "");
  if (!numeric) return "";
  const num = Math.min(parseInt(numeric, 10), max);
  return num.toString();
};

/**
 * Returns a display string for selected tags (meal types + diet tags)
 */
export const getTagsDisplayValue = (tags: TagsInfo): string => {
  const { mealTypes, dietTags } = tags;
  const hasSelections = mealTypes.length > 0 || dietTags.length > 0;

  if (!hasSelections) return "";

  const mealLabels = mealTypes.map(
    (id) => MEAL_TYPES.find((t) => t.id === id)?.label
  );
  const dietLabels = dietTags.map(
    (id) => DIET_TAGS.find((t) => t.id === id)?.label
  );
  const allLabels = [...mealLabels, ...dietLabels].filter(Boolean);

  if (allLabels.length <= 2) {
    return allLabels.join(", ");
  }

  return `${allLabels.slice(0, 2).join(", ")} +${allLabels.length - 2}`;
};

/**
 * Returns a display string for the number of sources
 */
export const getSourcesDisplayValue = (sources: string[]): string => {
  const validSources = sources.filter((s) => s.trim().length > 0);
  if (validSources.length === 0) return "";
  return `${validSources.length} source${validSources.length > 1 ? "s" : ""}`;
};

/**
 * Returns a combined display string for all recipe information
 */
export const getInformationDisplayValue = (
  info: RecipeInformationState
): string => {
  const parts: string[] = [];

  if (info.servings) {
    parts.push(
      `${info.servings} serving${parseInt(info.servings) > 1 ? "s" : ""}`
    );
  }

  const sourcesDisplay = getSourcesDisplayValue(info.sources);
  if (sourcesDisplay) {
    parts.push(sourcesDisplay);
  }

  return parts.length > 0 ? parts.join(" · ") : "Add informations";
};
