import React from "react";
import { StyleSheet, View } from "react-native";

import AppContainer from "../../components/ui/AppContainer";
import AppText from "../../components/ui/AppText";
import QuickActionCard from "../../components/ui/QuickActionCard";
import { Theme } from "../../theme";

export default function RideTimingScreen() {
  return (
    <AppContainer>
      <View style={styles.header}>
        <AppText variant="h3">When do you need the ride?</AppText>

        <AppText variant="body" color="secondary">
          Choose the timing option that works best for you.
        </AppText>
      </View>

      <QuickActionCard
        title="Ride now"
        subtitle="Request an available driver immediately"
        icon="car-outline"
        onPress={() => console.log("Ride now selected")}
      />

      <QuickActionCard
        title="Schedule for later"
        subtitle="Choose a future date and time"
        icon="calendar-outline"
        onPress={() => console.log("Schedule selected")}
      />

      <QuickActionCard
        title="Wait and save"
        subtitle="Be flexible and receive a lower fare"
        icon="time-outline"
        onPress={() => console.log("Wait and save selected")}
      />
    </AppContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: Theme.spacing.sm,
    marginBottom: Theme.spacing.xl,
  },
});