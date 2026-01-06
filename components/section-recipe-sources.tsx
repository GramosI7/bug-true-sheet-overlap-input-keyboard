import { IconSymbol } from "@/components/ui/icon-symbol";
import { TextField, useThemeColor } from "heroui-native";
import React from "react";
import { Pressable, Text, View } from "react-native";
import { MAX_SOURCES } from "./constants";

interface SectionRecipeSourcesProps {
  sources: string[];
  onAddSource: () => void;
  onRemoveSource: (index: number) => void;
  onUpdateSource: (index: number, value: string) => void;
}

export const SectionRecipeSources = ({
  sources,
  onAddSource,
  onRemoveSource,
  onUpdateSource,
}: SectionRecipeSourcesProps) => {
  const mutedColor = useThemeColor("muted");
  const accentColor = useThemeColor("accent");

  const canAddMore = sources.length < MAX_SOURCES;

  return (
    <View className="mt-4">
      {sources.map((source, index) => (
        <View key={index} className={index > 0 ? "mt-3" : ""}>
          <TextField>
            {index === 0 && (
              <TextField.Label>
                Recipe Source{" "}
                <Text className="text-xs text-muted">(Optional)</Text>
              </TextField.Label>
            )}
            {index === 0 && (
              <TextField.Description className="mt-0">
                Add links to TikTok, Instagram, or websites (max {MAX_SOURCES})
              </TextField.Description>
            )}
            <TextField.Input
              value={source}
              onChangeText={(value) => onUpdateSource(index, value)}
              placeholder="https://tiktok.com/..."
              keyboardType="url"
              autoCapitalize="none"
              autoCorrect={false}
            >
              <TextField.InputEndContent>
                <View className="flex-row items-center gap-2">
                  {/* Remove button - show only if there's content or multiple fields */}
                  {(source.length > 0 || sources.length > 1) && (
                    <Pressable
                      onPress={() => onRemoveSource(index)}
                      hitSlop={8}
                      className="p-1"
                    >
                      <IconSymbol
                        name="xmark.circle.fill"
                        size={20}
                        color={mutedColor}
                      />
                    </Pressable>
                  )}

                  {/* Add button - show only on the last field if we can add more */}
                  {index === sources.length - 1 && canAddMore && (
                    <Pressable
                      onPress={onAddSource}
                      hitSlop={8}
                      className="p-1"
                    >
                      <IconSymbol
                        name="plus.circle.fill"
                        size={22}
                        color={accentColor}
                      />
                    </Pressable>
                  )}
                </View>
              </TextField.InputEndContent>
            </TextField.Input>
          </TextField>
        </View>
      ))}
    </View>
  );
};
