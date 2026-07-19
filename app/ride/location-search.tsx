import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    View,
} from "react-native";

import AppText from "../../components/ui/AppText";
import PrimaryButton from "../../components/ui/PrimaryButton";
import SearchInput from "../../components/ui/SearchInput";
import { Theme } from "../../theme";

type Place = {
  id: string;
  name: string;
  address: string;
  icon: React.ComponentProps<typeof Ionicons>["name"];
};

const recentPlaces: Place[] = [
  {
    id: "1",
    name: "Florida Atlantic University",
    address: "777 Glades Road, Boca Raton, FL",
    icon: "school-outline",
  },
  {
    id: "2",
    name: "Town Center at Boca Raton",
    address: "6000 Glades Road, Boca Raton, FL",
    icon: "bag-outline",
  },
  {
    id: "3",
    name: "Fort Lauderdale Airport",
    address: "100 Terminal Drive, Fort Lauderdale, FL",
    icon: "airplane-outline",
  },
  {
    id: "4",
    name: "Mizner Park",
    address: "327 Plaza Real, Boca Raton, FL",
    icon: "location-outline",
  },
];

export default function LocationSearchScreen() {
  const [pickup, setPickup] = useState("Current Location");
  const [destination, setDestination] = useState("");
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);

  const filteredPlaces = useMemo(() => {
    const query = destination.trim().toLowerCase();

    if (!query) {
      return recentPlaces;
    }

    return recentPlaces.filter(
      (place) =>
        place.name.toLowerCase().includes(query) ||
        place.address.toLowerCase().includes(query),
    );
  }, [destination]);

  const selectPlace = (place: Place) => {
    setDestination(place.name);
    setSelectedPlace(place);
  };

  const continueToRideType = () => {
    if (!destination.trim()) {
      return;
    }

    router.push({
      pathname: "/ride/ride-type",
      params: {
        pickup,
        destination: selectedPlace?.name ?? destination.trim(),
      },
    });
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Ionicons
            name="arrow-back"
            size={24}
            color={Theme.colors.textPrimary}
          />
        </Pressable>

        <View style={styles.headerText}>
          <AppText variant="h3">Plan your ride</AppText>

          <AppText variant="caption" color="secondary">
            Select your pickup and destination
          </AppText>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.routeCard}>
          <View style={styles.routeIndicator}>
            <View style={styles.pickupDot} />
            <View style={styles.routeLine} />
            <View style={styles.destinationDot} />
          </View>

          <View style={styles.inputArea}>
            <View>
              <AppText variant="small" color="light">
                PICKUP
              </AppText>

              <SearchInput
                value={pickup}
                onChangeText={setPickup}
                placeholder="Enter pickup location"
                containerStyle={styles.routeInput}
              />
            </View>

            <View style={styles.inputDivider} />

            <View>
              <AppText variant="small" color="light">
                DESTINATION
              </AppText>

              <SearchInput
                value={destination}
                onChangeText={(text) => {
                  setDestination(text);
                  setSelectedPlace(null);
                }}
                placeholder="Where do you want to go?"
                containerStyle={styles.routeInput}
                autoFocus
              />
            </View>
          </View>
        </View>

        <Pressable
          style={styles.currentLocationButton}
          onPress={() => setPickup("Current Location")}
        >
          <View style={styles.currentLocationIcon}>
            <Ionicons
              name="locate"
              size={22}
              color={Theme.colors.primary}
            />
          </View>

          <View style={styles.optionContent}>
            <AppText variant="bodyBold">Use current location</AppText>

            <AppText variant="caption" color="secondary">
              Set your device location as pickup
            </AppText>
          </View>

          <Ionicons
            name="chevron-forward"
            size={21}
            color={Theme.colors.textLight}
          />
        </Pressable>

        <AppText variant="title" style={styles.sectionTitle}>
          Saved places
        </AppText>

        <View style={styles.savedPlaces}>
          <SavedPlaceButton
            title="Home"
            icon="home-outline"
            onPress={() =>
              selectPlace({
                id: "home",
                name: "Home",
                address: "Add your home address",
                icon: "home-outline",
              })
            }
          />

          <SavedPlaceButton
            title="Work"
            icon="briefcase-outline"
            onPress={() =>
              selectPlace({
                id: "work",
                name: "Work",
                address: "Add your work address",
                icon: "briefcase-outline",
              })
            }
          />
        </View>

        <View style={styles.resultsHeader}>
          <AppText variant="title">
            {destination.trim() ? "Search results" : "Recent places"}
          </AppText>

          {!destination.trim() ? (
            <AppText variant="caption" color="secondary">
              Your recent searches
            </AppText>
          ) : null}
        </View>

        <View style={styles.resultsList}>
          {filteredPlaces.length > 0 ? (
            filteredPlaces.map((place) => (
              <PlaceRow
                key={place.id}
                place={place}
                selected={selectedPlace?.id === place.id}
                onPress={() => selectPlace(place)}
              />
            ))
          ) : (
            <View style={styles.emptyState}>
              <Ionicons
                name="search-outline"
                size={36}
                color={Theme.colors.textLight}
              />

              <AppText variant="bodyBold">No places found</AppText>

              <AppText
                variant="caption"
                color="secondary"
                style={styles.emptyText}
              >
                Try entering a different destination.
              </AppText>
            </View>
          )}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton
          title="Continue"
          disabled={!destination.trim()}
          onPress={continueToRideType}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

interface SavedPlaceButtonProps {
  title: string;
  icon: React.ComponentProps<typeof Ionicons>["name"];
  onPress: () => void;
}

function SavedPlaceButton({
  title,
  icon,
  onPress,
}: SavedPlaceButtonProps) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.savedPlaceButton,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
    >
      <View style={styles.savedPlaceIcon}>
        <Ionicons
          name={icon}
          size={22}
          color={Theme.colors.primary}
        />
      </View>

      <AppText variant="bodyBold">{title}</AppText>
    </Pressable>
  );
}

interface PlaceRowProps {
  place: Place;
  selected: boolean;
  onPress: () => void;
}

function PlaceRow({ place, selected, onPress }: PlaceRowProps) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.placeRow,
        selected && styles.placeRowSelected,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
    >
      <View style={styles.placeIcon}>
        <Ionicons
          name={place.icon}
          size={22}
          color={Theme.colors.primary}
        />
      </View>

      <View style={styles.placeContent}>
        <AppText variant="bodyBold" numberOfLines={1}>
          {place.name}
        </AppText>

        <AppText variant="caption" color="secondary" numberOfLines={1}>
          {place.address}
        </AppText>
      </View>

      {selected ? (
        <Ionicons
          name="checkmark-circle"
          size={23}
          color={Theme.colors.primary}
        />
      ) : (
        <Ionicons
          name="chevron-forward"
          size={20}
          color={Theme.colors.textLight}
        />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Theme.spacing.screenPadding,
    paddingTop: Theme.spacing.lg,
    paddingBottom: Theme.spacing.md,
    backgroundColor: Theme.colors.background,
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
  scrollContent: {
    paddingHorizontal: Theme.spacing.screenPadding,
    paddingTop: Theme.spacing.md,
    paddingBottom: 130,
  },
  routeCard: {
    flexDirection: "row",
    padding: Theme.spacing.lg,
    backgroundColor: Theme.colors.surface,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    borderRadius: Theme.radius.xl,
  },
  routeIndicator: {
    width: 24,
    alignItems: "center",
    marginRight: Theme.spacing.md,
    paddingTop: 35,
    paddingBottom: 35,
  },
  pickupDot: {
    width: 12,
    height: 12,
    backgroundColor: Theme.colors.primary,
    borderRadius: Theme.radius.round,
  },
  routeLine: {
    flex: 1,
    width: 2,
    minHeight: 55,
    backgroundColor: Theme.colors.divider,
  },
  destinationDot: {
    width: 12,
    height: 12,
    backgroundColor: Theme.colors.success,
    borderRadius: 3,
  },
  inputArea: {
    flex: 1,
  },
  routeInput: {
    marginTop: Theme.spacing.xs,
    backgroundColor: Theme.colors.background,
  },
  inputDivider: {
    height: 1,
    marginVertical: Theme.spacing.md,
    backgroundColor: Theme.colors.border,
  },
  currentLocationButton: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Theme.spacing.lg,
    padding: Theme.spacing.lg,
    backgroundColor: Theme.colors.surface,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    borderRadius: Theme.radius.lg,
  },
  currentLocationIcon: {
    width: 45,
    height: 45,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Theme.spacing.md,
    backgroundColor: Theme.colors.primaryLight,
    borderRadius: Theme.radius.md,
  },
  optionContent: {
    flex: 1,
    gap: Theme.spacing.xs,
  },
  sectionTitle: {
    marginTop: Theme.spacing.xxl,
    marginBottom: Theme.spacing.md,
  },
  savedPlaces: {
    flexDirection: "row",
    gap: Theme.spacing.md,
  },
  savedPlaceButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: Theme.spacing.md,
    padding: Theme.spacing.lg,
    backgroundColor: Theme.colors.surface,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    borderRadius: Theme.radius.lg,
  },
  savedPlaceIcon: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Theme.colors.primaryLight,
    borderRadius: Theme.radius.md,
  },
  resultsHeader: {
    marginTop: Theme.spacing.xxl,
    marginBottom: Theme.spacing.md,
    gap: Theme.spacing.xs,
  },
  resultsList: {
    gap: Theme.spacing.md,
  },
  placeRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: Theme.spacing.lg,
    backgroundColor: Theme.colors.surface,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    borderRadius: Theme.radius.lg,
  },
  placeRowSelected: {
    borderWidth: 2,
    borderColor: Theme.colors.primary,
    backgroundColor: "#F7FAFF",
  },
  placeIcon: {
    width: 46,
    height: 46,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Theme.spacing.md,
    backgroundColor: Theme.colors.primaryLight,
    borderRadius: Theme.radius.md,
  },
  placeContent: {
    flex: 1,
    gap: Theme.spacing.xs,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: Theme.spacing.xxxl,
    paddingHorizontal: Theme.spacing.xl,
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.radius.lg,
  },
  emptyText: {
    marginTop: Theme.spacing.xs,
    textAlign: "center",
  },
  footer: {
    position: "absolute",
    right: 0,
    bottom: 0,
    left: 0,
    paddingHorizontal: Theme.spacing.screenPadding,
    paddingTop: Theme.spacing.md,
    paddingBottom: Theme.spacing.xl,
    backgroundColor: Theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: Theme.colors.border,
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.99 }],
  },
});