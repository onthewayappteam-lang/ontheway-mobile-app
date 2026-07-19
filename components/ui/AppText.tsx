import React from "react";
import {
    StyleProp,
    Text,
    TextProps,
    TextStyle,
} from "react-native";

import { Theme } from "../../theme";

type AppTextVariant =
  | "h1"
  | "h2"
  | "h3"
  | "title"
  | "body"
  | "bodyBold"
  | "caption"
  | "small";

type AppTextColor =
  | "primary"
  | "secondary"
  | "light"
  | "white"
  | "danger"
  | "success";

interface AppTextProps extends TextProps {
  children: React.ReactNode;
  variant?: AppTextVariant;
  color?: AppTextColor;
  style?: StyleProp<TextStyle>;
}

const textColors: Record<AppTextColor, string> = {
  primary: Theme.colors.textPrimary,
  secondary: Theme.colors.textSecondary,
  light: Theme.colors.textLight,
  white: Theme.colors.white,
  danger: Theme.colors.danger,
  success: Theme.colors.success,
};

export default function AppText({
  children,
  variant = "body",
  color = "primary",
  style,
  ...props
}: AppTextProps) {
  return (
    <Text
      style={[
        Theme.typography[variant],
        { color: textColors[color] },
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
}