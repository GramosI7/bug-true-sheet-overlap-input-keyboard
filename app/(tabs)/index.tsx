import { useState } from "react";
import { View } from "react-native";
import { SectionInformations } from "../../components/section-informations";
import type { RecipeInformationState } from "../../components/types";

export default function HomeScreen() {
  const [information, setInformation] = useState<RecipeInformationState>({
    servings: "",
    sources: [""],
    preparationTime: "",
  });

  return (
    <View className="flex-1 bg-background justify-center items-center">
      <SectionInformations
        information={information}
        onInformationChange={setInformation}
      />
    </View>
  );
}
