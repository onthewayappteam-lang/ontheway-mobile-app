import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
    Pressable,
    StyleProp,
    StyleSheet,
    View,
    ViewStyle,
} from "react-native";

import { Theme } from "../../theme";
import AppText from "./AppText";

type IoniconName = React.ComponentProps<typeof Ionicons>["name"];

interface QuickActionCardProps {
  title: string;
  subtitle?: string;
  icon: IoniconName;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}

export default function QuickActionCard({
  title,
  subtitle,
  icon,
  onPress,
  style,
}: QuickActionCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.pressed,
        style,
      ]}
      accessibilityRole="button"
      accessibilityLabel={title}
    >
      <View style={styles.iconContainer}>
        <Ionicons
          name={icon}
          size={24}
          color={Theme.colors.primary}
        />
      </View>

      <View style={styles.textContainer}>
        <AppText variant="bodyBold">{title}</AppText>

        {subtitle ? (
          <AppText
            variant="caption"
            color="secondary"
            numberOfLines={2}
          >
            {subtitle}
          </AppText>
        ) : null}
      </View>

      <Ionicons
        name="chevron-forward"
        size={20}
        color={Theme.colors.textLight}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 82,
    flexDirection: "row",
    alignItems: "center",
    padding: Theme.spacing.lg,
    marginBottom: Theme.spacing.md,
    backgroundColor: Theme.colors.surface,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    borderRadius: Theme.radius.lg,
  },
  iconContainer: {
    width: 46,
    height: 46,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Theme.spacing.md,
    backgroundColor: Theme.colors.primaryLight,
    borderRadius: Theme.radius.md,
  },
  textContainer: {
    flex: 1,
    gap: Theme.spacing.xs,
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.99 }],
  },
});