import React from "react";
import {
    Pressable,
    StyleSheet,
    View,
} from "react-native";

import { Theme } from "../../theme";
import AppText from "./AppText";

interface SectionHeaderProps {
  title: string;
  actionText?: string;
  onPressAction?: () => void;
}

export default function SectionHeader({
  title,
  actionText,
  onPressAction,
}: SectionHeaderProps) {
  return (
    <View style={styles.container}>
      <AppText variant="title">
        {title}
      </AppText>

      {actionText && onPressAction && (
        <Pressable onPress={onPressAction}>
          <AppText
            variant="bodyBold"
            color="primary"
          >
            {actionText}
          </AppText>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Theme.spacing.md,
    marginTop: Theme.spacing.lg,
  },
});