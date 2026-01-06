import { TrueSheet } from "@lodev09/react-native-true-sheet";
import { Button, TextField, useThemeColor } from "heroui-native";
import React, { useCallback, useRef } from "react";
import { Text, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { MAX_SOURCES } from "./constants";
import { SectionRecipeSources } from "./section-recipe-sources";
import type { RecipeInformationState } from "./types";
import { getInformationDisplayValue } from "./utils";

interface SectionInformationsProps {
  information: RecipeInformationState;
  onInformationChange: React.Dispatch<
    React.SetStateAction<RecipeInformationState>
  >;
}

export const SectionInformations = ({
  information,
  onInformationChange,
}: SectionInformationsProps) => {
  const insets = useSafeAreaInsets();
  const sheetRef = useRef<TrueSheet>(null);
  const mutedColor = useThemeColor("muted");

  const displayValue = getInformationDisplayValue(information);

  const handleAddSource = useCallback(() => {
    onInformationChange((prev) => {
      if (prev.sources.length >= MAX_SOURCES) return prev;
      return { ...prev, sources: [...prev.sources, ""] };
    });
  }, [onInformationChange]);

  const handleRemoveSource = useCallback(
    (index: number) => {
      onInformationChange((prev) => {
        if (prev.sources.length > 1) {
          return {
            ...prev,
            sources: prev.sources.filter((_, i) => i !== index),
          };
        }
        return { ...prev, sources: [""] };
      });
    },
    [onInformationChange]
  );

  const handleUpdateSource = useCallback(
    (index: number, value: string) => {
      onInformationChange((prev) => ({
        ...prev,
        sources: prev.sources.map((s, i) => (i === index ? value : s)),
      }));
    },
    [onInformationChange]
  );

  return (
    <>
      <Button onPress={() => sheetRef.current?.present()}>
        <Button.Label>Open</Button.Label>
      </Button>
      <TrueSheet
        ref={sheetRef}
        detents={[1]}
        footer={
          <View className="px-4" style={{ paddingBottom: insets.bottom }}>
            <Button
              onPress={() => sheetRef.current?.dismiss()}
              className="mt-4"
            >
              <Button.Label>Save</Button.Label>
            </Button>
          </View>
        }
      >
        <View className="flex-1 px-4 pt-10">
          <KeyboardAwareScrollView className="flex-1">
            <Text className="text-foreground text-2xl font-title-bold text-center mb-6">
              Informations
            </Text>

            <TextField>
              <TextField.Label>Servings</TextField.Label>
              <TextField.Input
                value={information.servings}
                onChangeText={() => {}}
                placeholder="Enter the number of servings"
                keyboardType="number-pad"
                maxLength={3}
              />
              <TextField.Description>
                The number of servings this recipe makes.
              </TextField.Description>
            </TextField>

            <TextField>
              <TextField.Label>Preparation Time</TextField.Label>
              <TextField.Input
                value={""}
                onChangeText={() => {}}
                placeholder="Enter the number of preparation time"
                keyboardType="number-pad"
                maxLength={2}
              />
              <TextField.Description>
                The number of preparation time this recipe takes.
              </TextField.Description>
            </TextField>

            <View>
              <SectionRecipeSources
                sources={information.sources}
                onAddSource={handleAddSource}
                onRemoveSource={handleRemoveSource}
                onUpdateSource={handleUpdateSource}
              />
            </View>
          </KeyboardAwareScrollView>
        </View>
      </TrueSheet>
    </>
  );
};
