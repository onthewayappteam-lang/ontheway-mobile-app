import React from "react";
import {
    SafeAreaView,
    ScrollView,
    StyleProp,
    StyleSheet,
    View,
    ViewStyle,
} from "react-native";

import { Theme } from "../../theme";

interface AppContainerProps {
  children: React.ReactNode;
  scrollable?: boolean;
  padded?: boolean;
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
}

export default function AppContainer({
  children,
  scrollable = false,
  padded = true,
  style,
  contentContainerStyle,
}: AppContainerProps) {
  const containerStyles = [
    styles.content,
    padded && styles.padded,
    contentContainerStyle,
  ];

  return (
    <SafeAreaView style={[styles.safeArea, style]}>
      {scrollable ? (
        <ScrollView
          contentContainerStyle={containerStyles}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>
      ) : (
        <View style={containerStyles}>{children}</View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  content: {
    flexGrow: 1,
    backgroundColor: Theme.colors.background,
  },
  padded: {
    paddingHorizontal: Theme.spacing.screenPadding,
    paddingVertical: Theme.spacing.lg,
  },
});