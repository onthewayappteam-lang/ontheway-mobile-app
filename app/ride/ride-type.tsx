import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import AppContainer from "../../components/ui/AppContainer";
import AppText from "../../components/ui/AppText";
import PrimaryButton from "../../components/ui/PrimaryButton";
import { Theme } from "../../theme";

type RideType = "solo" | "shared";

export default function RideTypeScreen() {
  const params = useLocalSearchParams<{
    pickup?: string;
    destination?: string;
  }>();

  const [rideType, setRideType] = useState<RideType | null>(null);

  const continueToTiming = () => {
    if (!rideType) {
      return;
    }

    router.push({
      pathname: "/ride/timing",
      params: {
        pickup: params.pickup ?? "Current Location",
        destination: params.destination ?? "",
        rideType,
      },
    });
  };

  return (
    <AppContainer>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Ionicons
            name="arrow-back"
            size={24}
            color={Theme.colors.textPrimary}
          />
        </Pressable>

        <View style={styles.headerText}>
          <AppText variant="h3">Choose your ride</AppText>

          <AppText variant="caption" color="secondary">
            Select how you want to travel
          </AppText>
        </View>
      </View>

      <View style={styles.routeSummary}>
        <View style={styles.routeRow}>
          <Ionicons
            name="radio-button-on"
            size={18}
            color={Theme.colors.primary}
          />

          <View style={styles.routeText}>
            <AppText variant="small" color="light">
              PICKUP
            </AppText>

            <AppText variant="bodyBold">
              {params.pickup ?? "Current Location"}
            </AppText>
          </View>
        </View>

        <View style={styles.summaryDivider} />

        <View style={styles.routeRow}>
          <Ionicons
            name="location"
            size={19}
            color={Theme.colors.success}
          />

          <View style={styles.routeText}>
            <AppText variant="small" color="light">
              DESTINATION
            </AppText>

            <AppText variant="bodyBold">
              {params.destination || "Selected destination"}
            </AppText>
          </View>
        </View>
      </View>

      <AppText variant="title" style={styles.sectionTitle}>
        How do you want to travel?
      </AppText>

      <RideTypeCard
        title="Solo Ride"
        description="A private ride for you and your selected passengers."
        detail="Faster pickup and direct travel"
        icon="car-sport-outline"
        selected={rideType === "solo"}
        onPress={() => setRideType("solo")}
      />

      <RideTypeCard
        title="Shared Ride"
        description="Share your trip with riders traveling in the same direction."
        detail="Lower cost and reduced emissions"
        icon="people-outline"
        selected={rideType === "shared"}
        onPress={() => setRideType("shared")}
      />

      <View style={styles.footer}>
        <PrimaryButton
          title="Continue"
          disabled={!rideType}
          onPress={continueToTiming}
        />
      </View>
    </AppContainer>
  );
}

interface RideTypeCardProps {
  title: string;
  description: string;
  detail: string;
  icon: React.ComponentProps<typeof Ionicons>["name"];
  selected: boolean;
  onPress: () => void;
}

function RideTypeCard({
  title,
  description,
  detail,
  icon,
  selected,
  onPress,
}: RideTypeCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.rideTypeCard,
        selected && styles.rideTypeCardSelected,
        pressed && styles.pressed,
      ]}
    >
      <View
        style={[
          styles.rideTypeIcon,
          selected && styles.rideTypeIconSelected,
        ]}
      >
        <Ionicons
          name={icon}
          size={30}
          color={selected ? Theme.colors.white : Theme.colors.primary}
        />
      </View>

      <View style={styles.rideTypeContent}>
        <AppText variant="title">{title}</AppText>

        <AppText
          variant="caption"
          color="secondary"
          style={styles.description}
        >
          {description}
        </AppText>

        <View style={styles.detailRow}>
          <Ionicons
            name="checkmark-circle"
            size={17}
            color={Theme.colors.success}
          />

          <AppText variant="small" color="secondary">
            {detail}
          </AppText>
        </View>
      </View>

      <Ionicons
        name={selected ? "radio-button-on" : "radio-button-off"}
        size={25}
        color={
          selected ? Theme.colors.primary : Theme.colors.textLight
        }
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Theme.spacing.xl,
  },
  backButton: {
    width: 46,
    height: 46,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Theme.spacing.md,
    backgroundColor: Theme.colors.surface,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    borderRadius: Theme.radius.lg,
  },
  headerText: {
    flex: 1,
    gap: Theme.spacing.xs,
  },
  routeSummary: {
    padding: Theme.spacing.lg,
    backgroundColor: Theme.colors.surface,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    borderRadius: Theme.radius.lg,
  },
  routeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Theme.spacing.md,
  },
  routeText: {
    flex: 1,
    gap: Theme.spacing.xs,
  },
  summaryDivider: {
    height: 1,
    marginVertical: Theme.spacing.md,
    backgroundColor: Theme.colors.border,
  },
  sectionTitle: {
    marginTop: Theme.spacing.xxl,
    marginBottom: Theme.spacing.md,
  },
  rideTypeCard: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Theme.spacing.md,
    padding: Theme.spacing.lg,
    backgroundColor: Theme.colors.surface,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    borderRadius: Theme.radius.xl,
  },
  rideTypeCardSelected: {
    borderWidth: 2,
    borderColor: Theme.colors.primary,
    backgroundColor: "#F7FAFF",
  },
  rideTypeIcon: {
    width: 60,
    height: 60,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Theme.spacing.md,
    backgroundColor: Theme.colors.primaryLight,
    borderRadius: Theme.radius.lg,
  },
  rideTypeIconSelected: {
    backgroundColor: Theme.colors.primary,
  },
  rideTypeContent: {
    flex: 1,
  },
  description: {
    marginTop: Theme.spacing.xs,
    lineHeight: 19,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Theme.spacing.xs,
    marginTop: Theme.spacing.sm,
  },
  footer: {
    marginTop: "auto",
    paddingTop: Theme.spacing.xl,
  },
  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.99 }],
  },
});