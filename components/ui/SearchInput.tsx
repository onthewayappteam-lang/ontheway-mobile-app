import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
    Pressable,
    StyleProp,
    StyleSheet,
    TextInput,
    TextInputProps,
    View,
    ViewStyle,
} from "react-native";

import { Theme } from "../../theme";

interface SearchInputProps extends TextInputProps {
  containerStyle?: StyleProp<ViewStyle>;
  onClear?: () => void;
}

export default function SearchInput({
  value,
  onChangeText,
  placeholder = "Search",
  containerStyle,
  onClear,
  ...props
}: SearchInputProps) {
  const showClearButton = Boolean(value && value.length > 0);

  const handleClear = () => {
    onChangeText?.("");
    onClear?.();
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <Ionicons
        name="search-outline"
        size={21}
        color={Theme.colors.textSecondary}
      />

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Theme.colors.textLight}
        style={styles.input}
        returnKeyType="search"
        autoCapitalize="none"
        autoCorrect={false}
        {...props}
      />

      {showClearButton && (
        <Pressable
          onPress={handleClear}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Clear search"
        >
          <Ionicons
            name="close-circle"
            size={20}
            color={Theme.colors.textLight}
          />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: Theme.spacing.inputHeight,
    flexDirection: "row",
    alignItems: "center",
    gap: Theme.spacing.sm,
    paddingHorizontal: Theme.spacing.lg,
    backgroundColor: Theme.colors.surface,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    borderRadius: Theme.radius.lg,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: Theme.colors.textPrimary,
    paddingVertical: 0,
  },
});