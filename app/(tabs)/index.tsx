import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

import AppText from "../../components/ui/AppText";
import { Theme } from "../../theme";

type RideMode = "solo" | "shared" | null;

export default function RiderHomeScreen() {
  const [rideMode, setRideMode] = useState<RideMode>(null);

  const openLocationSearch = () => {
    router.push("/ride/location-search");
  };

  const openTiming = () => {
    router.push("/ride/timing");
  };

  const handleFindRides = () => {
    router.push("/ride/location-search");
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topHeader}>
          <View style={styles.userSection}>
            <View style={styles.avatar}>
              <AppText variant="h3" color="white">
                S
              </AppText>
            </View>

            <View>
              <AppText variant="body" color="secondary">
                Good morning
              </AppText>

              <AppText variant="h3">
                Sindhu 👋
              </AppText>
            </View>
          </View>

          <Pressable
            style={styles.notificationButton}
            onPress={() => console.log("Open notifications")}
            accessibilityRole="button"
            accessibilityLabel="Open notifications"
          >
            <Ionicons
              name="notifications-outline"
              size={24}
              color={Theme.colors.textPrimary}
            />

            <View style={styles.notificationDot} />
          </Pressable>
        </View>

        <View style={styles.heroSection}>
          <AppText variant="h1">
            Where are you going today?
          </AppText>

          <AppText
            variant="body"
            color="secondary"
            style={styles.heroSubtitle}
          >
            Find a ride that matches your route, time and budget.
          </AppText>
        </View>

        <Pressable
          style={styles.routeCard}
          onPress={openLocationSearch}
        >
          <View style={styles.routeTimeline}>
            <View style={styles.pickupDotOuter}>
              <View style={styles.pickupDotInner} />
            </View>

            <View style={styles.routeLine} />

            <View style={styles.destinationDotOuter}>
              <View style={styles.destinationDotInner} />
            </View>
          </View>

          <View style={styles.routeContent}>
            <View style={styles.routeRow}>
              <View style={styles.routeText}>
                <AppText variant="small" color="light">
                  PICKUP
                </AppText>

                <AppText variant="title">
                  Current Location
                </AppText>
              </View>

              <View style={styles.locationIconButton}>
                <Ionicons
                  name="locate-outline"
                  size={23}
                  color={Theme.colors.primary}
                />
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.routeText}>
              <AppText variant="small" color="light">
                DESTINATION
              </AppText>

              <AppText variant="title" color="light">
                Where do you want to go?
              </AppText>
            </View>
          </View>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.findButton,
            pressed && styles.pressed,
          ]}
          onPress={handleFindRides}
        >
          <Ionicons
            name="search-outline"
            size={25}
            color={Theme.colors.white}
          />

          <AppText
            variant="title"
            color="white"
            style={styles.findButtonText}
          >
            Find Available Rides
          </AppText>

          <Ionicons
            name="arrow-forward"
            size={25}
            color={Theme.colors.white}
          />
        </Pressable>

        <View style={styles.sectionHeader}>
          <AppText variant="h3">
            Quick Actions
          </AppText>

          <AppText variant="body" color="secondary">
            Choose how you want to travel
          </AppText>
        </View>

        <View style={styles.actionsGrid}>
          <ActionCard
            title="Solo Ride"
            subtitle="Fast and private"
            icon="car-sport-outline"
            iconColor={Theme.colors.primary}
            iconBackground={Theme.colors.primaryLight}
            selected={rideMode === "solo"}
            onPress={() => setRideMode("solo")}
          />

          <ActionCard
            title="Shared Ride"
            subtitle="Share and save"
            icon="people-outline"
            iconColor={Theme.colors.success}
            iconBackground="#E6F8F1"
            selected={rideMode === "shared"}
            onPress={() => setRideMode("shared")}
          />

          <ActionCard
            title="Schedule"
            subtitle="Book for later"
            icon="calendar-outline"
            iconColor="#F97316"
            iconBackground="#FFF2E4"
            onPress={openTiming}
          />

          <ActionCard
            title="Ride Lobby"
            subtitle="Browse nearby rides"
            icon="compass-outline"
            iconColor="#7C3AED"
            iconBackground="#F1E7FF"
            onPress={() => console.log("Open ride lobby")}
          />
        </View>

        <View style={styles.lobbyCard}>
          <View style={styles.lobbyBadge}>
            <Ionicons
              name="flash"
              size={15}
              color="#FFD43B"
            />

            <AppText
              variant="small"
              color="white"
              style={styles.lobbyBadgeText}
            >
              LIVE LOBBY
            </AppText>
          </View>

          <AppText
            variant="h2"
            color="white"
            style={styles.lobbyTitle}
          >
            Going somewhere flexible?
          </AppText>

          <AppText
            variant="body"
            color="white"
            style={styles.lobbyDescription}
          >
            Browse rides already heading in your direction and join one that
            works for you.
          </AppText>

          <Pressable
            style={({ pressed }) => [
              styles.lobbyButton,
              pressed && styles.pressed,
            ]}
            onPress={() => console.log("Browse ride lobby")}
          >
            <AppText variant="bodyBold">
              Browse Ride Lobby
            </AppText>

            <Ionicons
              name="arrow-forward"
              size={21}
              color={Theme.colors.textPrimary}
            />
          </Pressable>

          <View style={styles.lobbyDecoration}>
            <Ionicons
              name="navigate"
              size={72}
              color="rgba(255,255,255,0.18)"
            />
          </View>
        </View>

        <Pressable
          style={styles.privacyCard}
          onPress={() => console.log("Open privacy information")}
        >
          <View style={styles.privacyIcon}>
            <Ionicons
              name="shield-checkmark"
              size={28}
              color={Theme.colors.success}
            />
          </View>

          <View style={styles.privacyContent}>
            <AppText variant="title">
              Privacy-first ride matching
            </AppText>

            <AppText
              variant="caption"
              color="secondary"
              style={styles.privacyText}
            >
              Your phone number and exact details remain private until both you
              and the driver confirm the ride.
            </AppText>
          </View>

          <Ionicons
            name="chevron-forward"
            size={22}
            color={Theme.colors.textLight}
          />
        </Pressable>
      </ScrollView>
    </View>
  );
}

interface ActionCardProps {
  title: string;
  subtitle: string;
  icon: React.ComponentProps<typeof Ionicons>["name"];
  iconColor: string;
  iconBackground: string;
  selected?: boolean;
  onPress: () => void;
}

function ActionCard({
  title,
  subtitle,
  icon,
  iconColor,
  iconBackground,
  selected = false,
  onPress,
}: ActionCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.actionCard,
        selected && styles.actionCardSelected,
        pressed && styles.pressed,
      ]}
    >
      <View
        style={[
          styles.actionIcon,
          { backgroundColor: iconBackground },
        ]}
      >
        <Ionicons
          name={icon}
          size={27}
          color={iconColor}
        />
      </View>

      <AppText variant="title">
        {title}
      </AppText>

      <AppText variant="caption" color="secondary">
        {subtitle}
      </AppText>

      {selected ? (
        <View style={styles.selectedBadge}>
          <Ionicons
            name="checkmark-circle"
            size={19}
            color={Theme.colors.primary}
          />
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  scrollContent: {
    paddingHorizontal: Theme.spacing.screenPadding,
    paddingTop: Theme.spacing.lg,
    paddingBottom: 120,
  },
  topHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  userSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: Theme.spacing.md,
  },
  avatar: {
    width: 60,
    height: 60,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Theme.colors.primary,
    borderRadius: Theme.radius.lg,
    shadowColor: Theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.14,
    shadowRadius: 10,
    elevation: 4,
  },
  notificationButton: {
    width: 52,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Theme.colors.surface,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    borderRadius: Theme.radius.lg,
  },
  notificationDot: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 7,
    height: 7,
    backgroundColor: Theme.colors.danger,
    borderRadius: Theme.radius.round,
  },
  heroSection: {
    marginTop: Theme.spacing.xxxl,
    marginBottom: Theme.spacing.xxl,
  },
  heroSubtitle: {
    maxWidth: 420,
    marginTop: Theme.spacing.sm,
    lineHeight: 24,
  },
  routeCard: {
    flexDirection: "row",
    padding: Theme.spacing.xl,
    backgroundColor: Theme.colors.surface,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    borderRadius: Theme.radius.xxl,
    shadowColor: Theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 3,
  },
  routeTimeline: {
    width: 26,
    alignItems: "center",
    marginRight: Theme.spacing.md,
    paddingTop: 7,
    paddingBottom: 7,
  },
  pickupDotOuter: {
    width: 15,
    height: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Theme.colors.primaryLight,
    borderRadius: Theme.radius.round,
  },
  pickupDotInner: {
    width: 7,
    height: 7,
    backgroundColor: Theme.colors.primary,
    borderRadius: Theme.radius.round,
  },
  routeLine: {
    flex: 1,
    width: 2,
    minHeight: 70,
    backgroundColor: Theme.colors.divider,
  },
  destinationDotOuter: {
    width: 18,
    height: 18,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#DDF8EC",
    borderRadius: Theme.radius.sm,
  },
  destinationDotInner: {
    width: 7,
    height: 7,
    backgroundColor: Theme.colors.success,
    borderRadius: 2,
  },
  routeContent: {
    flex: 1,
  },
  routeRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  routeText: {
    flex: 1,
    gap: Theme.spacing.sm,
  },
  locationIconButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Theme.colors.background,
    borderRadius: Theme.radius.lg,
  },
  divider: {
    height: 1,
    marginVertical: Theme.spacing.lg,
    backgroundColor: Theme.colors.border,
  },
  findButton: {
    minHeight: 62,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: Theme.spacing.lg,
    paddingHorizontal: Theme.spacing.xl,
    backgroundColor: Theme.colors.primary,
    borderRadius: Theme.radius.lg,
    shadowColor: Theme.colors.primary,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.2,
    shadowRadius: 14,
    elevation: 5,
  },
  findButtonText: {
    flex: 1,
    textAlign: "center",
  },
  sectionHeader: {
    marginTop: Theme.spacing.xxxl,
    marginBottom: Theme.spacing.lg,
    gap: Theme.spacing.xs,
  },
  actionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: Theme.spacing.lg,
  },
  actionCard: {
    position: "relative",
    width: "48.5%",
    minHeight: 165,
    justifyContent: "flex-end",
    padding: Theme.spacing.lg,
    backgroundColor: Theme.colors.surface,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    borderRadius: Theme.radius.xl,
    shadowColor: Theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  actionCardSelected: {
    borderWidth: 2,
    borderColor: Theme.colors.primary,
    backgroundColor: "#F7FAFF",
  },
  actionIcon: {
    position: "absolute",
    top: Theme.spacing.lg,
    left: Theme.spacing.lg,
    width: 54,
    height: 54,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Theme.radius.lg,
  },
  selectedBadge: {
    position: "absolute",
    top: Theme.spacing.md,
    right: Theme.spacing.md,
  },
  lobbyCard: {
    position: "relative",
    overflow: "hidden",
    marginTop: Theme.spacing.xxxl,
    padding: Theme.spacing.xxl,
    backgroundColor: "#14213D",
    borderRadius: Theme.radius.xxl,
  },
  lobbyBadge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: Theme.spacing.xs,
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: Theme.radius.round,
  },
  lobbyBadgeText: {
    fontWeight: "700",
    letterSpacing: 0.8,
  },
  lobbyTitle: {
    marginTop: Theme.spacing.xxl,
    maxWidth: 500,
  },
  lobbyDescription: {
    maxWidth: 650,
    marginTop: Theme.spacing.sm,
    lineHeight: 24,
    opacity: 0.9,
  },
  lobbyButton: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: Theme.spacing.md,
    marginTop: Theme.spacing.xl,
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.md,
    backgroundColor: Theme.colors.white,
    borderRadius: Theme.radius.lg,
  },
  lobbyDecoration: {
    position: "absolute",
    right: -12,
    bottom: -5,
    width: 130,
    height: 130,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: Theme.radius.round,
  },
  privacyCard: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Theme.spacing.xl,
    padding: Theme.spacing.lg,
    backgroundColor: Theme.colors.surface,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    borderRadius: Theme.radius.xl,
  },
  privacyIcon: {
    width: 52,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Theme.spacing.md,
    backgroundColor: "#E7FBF3",
    borderRadius: Theme.radius.lg,
  },
  privacyContent: {
    flex: 1,
  },
  privacyText: {
    marginTop: Theme.spacing.xs,
    lineHeight: 20,
  },
  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.99 }],
  },
});