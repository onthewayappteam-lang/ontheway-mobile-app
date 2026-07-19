import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
    Animated,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    useWindowDimensions,
    View,
} from "react-native";

const ONBOARDING_KEY = "onboardingCompleted";

type OnboardingPage = {
  id: number;
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  color: string;
  lightColor: string;
  features: string[];
};

const onboardingPages: OnboardingPage[] = [
  {
    id: 1,
    icon: "navigate-circle",
    title: "Find the right ride",
    description:
      "Search for immediate or scheduled rides that match your route, time, budget, and travel preference.",
    color: "#2563EB",
    lightColor: "#EAF1FF",
    features: [
      "Use your current location",
      "Search pickup and destination",
      "Choose shared, solo, or premium",
    ],
  },
  {
    id: 2,
    icon: "chatbubbles",
    title: "Negotiate before you ride",
    description:
      "Chat privately with the driver and agree on a fair price before confirming your ride.",
    color: "#10B981",
    lightColor: "#E8F8F3",
    features: [
      "Anonymous chat before confirmation",
      "Send and receive price offers",
      "Keep personal details private",
    ],
  },
  {
    id: 3,
    icon: "shield-checkmark",
    title: "Travel with confidence",
    description:
      "Review driver information, follow your ride, access safety tools, and rate your experience.",
    color: "#7C3AED",
    lightColor: "#F1EBFF",
    features: [
      "View driver and vehicle details",
      "Access trip safety controls",
      "Leave ratings and reviews",
    ],
  },
];

export default function OnboardingScreen() {
  const { width, height } = useWindowDimensions();

  const [currentPage, setCurrentPage] = useState(0);
  const [isCompleting, setIsCompleting] = useState(false);

  const fadeAnimation = useRef(new Animated.Value(1)).current;
  const slideAnimation = useRef(new Animated.Value(0)).current;

  const page = onboardingPages[currentPage];

  const isFirstPage = currentPage === 0;
  const isLastPage =
    currentPage === onboardingPages.length - 1;

  const isDesktop = width >= 900;
  const isShortScreen = height < 720;

  useEffect(() => {
    fadeAnimation.setValue(0);
    slideAnimation.setValue(25);

    Animated.parallel([
      Animated.timing(fadeAnimation, {
        toValue: 1,
        duration: 280,
        useNativeDriver: true,
      }),

      Animated.timing(slideAnimation, {
        toValue: 0,
        duration: 280,
        useNativeDriver: true,
      }),
    ]).start();
  }, [currentPage, fadeAnimation, slideAnimation]);

  const completeOnboarding = async () => {
    if (isCompleting) {
      return;
    }

    try {
      setIsCompleting(true);

      await AsyncStorage.setItem(
        ONBOARDING_KEY,
        "true"
      );

      router.replace("/login");
    } catch (error) {
      console.error(
        "Unable to complete onboarding:",
        error
      );

      setIsCompleting(false);
    }
  };

  const handleNext = () => {
    if (isLastPage) {
      completeOnboarding();
      return;
    }

    setCurrentPage((previousPage) =>
      Math.min(
        previousPage + 1,
        onboardingPages.length - 1
      )
    );
  };

  const handleBack = () => {
    if (isFirstPage) {
      return;
    }

    setCurrentPage((previousPage) =>
      Math.max(previousPage - 1, 0)
    );
  };

  const handleSkip = () => {
    completeOnboarding();
  };

  return (
    <View style={styles.screen}>
      <View
        style={[
          styles.pageContainer,
          isDesktop && styles.desktopPageContainer,
        ]}
      >
        {/* Header */}

        <View style={styles.header}>
          <View style={styles.brandContainer}>
            <View style={styles.logo}>
              <Ionicons
                name="car-sport"
                size={24}
                color="#FFFFFF"
              />
            </View>

            <Text style={styles.brandText}>
              OnThe
              <Text style={styles.brandHighlight}>
                Way
              </Text>
            </Text>
          </View>

          {!isLastPage && (
            <Pressable
              onPress={handleSkip}
              disabled={isCompleting}
              style={({ pressed }) => [
                styles.skipButton,
                pressed && styles.pressedButton,
              ]}
            >
              <Text style={styles.skipText}>
                Skip
              </Text>
            </Pressable>
          )}
        </View>

        {/* Main content */}

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[
            styles.scrollContent,
            isDesktop && styles.desktopScrollContent,
          ]}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          <Animated.View
            style={[
              styles.content,
              isDesktop && styles.desktopContent,
              {
                opacity: fadeAnimation,
                transform: [
                  {
                    translateY: slideAnimation,
                  },
                ],
              },
            ]}
          >
            {/* Illustration */}

            <View
              style={[
                styles.illustrationSection,
                isDesktop &&
                  styles.desktopIllustrationSection,
                isShortScreen &&
                  styles.shortIllustrationSection,
                {
                  backgroundColor: page.lightColor,
                },
              ]}
            >
              <View
                style={[
                  styles.outerIconCircle,
                  isShortScreen &&
                    styles.shortOuterIconCircle,
                  {
                    backgroundColor: `${page.color}20`,
                  },
                ]}
              >
                <View
                  style={[
                    styles.innerIconCircle,
                    isShortScreen &&
                      styles.shortInnerIconCircle,
                    {
                      backgroundColor: page.color,
                    },
                  ]}
                >
                  <Ionicons
                    name={page.icon}
                    size={isShortScreen ? 44 : 58}
                    color="#FFFFFF"
                  />
                </View>
              </View>

              <View style={styles.routeContainer}>
                <View
                  style={[
                    styles.routePoint,
                    {
                      backgroundColor: page.color,
                    },
                  ]}
                />

                <View
                  style={[
                    styles.routeLine,
                    {
                      backgroundColor: `${page.color}65`,
                    },
                  ]}
                />

                <View style={styles.carCircle}>
                  <Ionicons
                    name="car-sport"
                    size={25}
                    color={page.color}
                  />
                </View>

                <View
                  style={[
                    styles.routeLine,
                    {
                      backgroundColor: `${page.color}65`,
                    },
                  ]}
                />

                <View
                  style={[
                    styles.routePoint,
                    {
                      backgroundColor: page.color,
                    },
                  ]}
                />
              </View>
            </View>

            {/* Information */}

            <View
              style={[
                styles.informationSection,
                isDesktop &&
                  styles.desktopInformationSection,
              ]}
            >
              <Text
                style={[
                  styles.pageCounter,
                  {
                    color: page.color,
                  },
                ]}
              >
                0{currentPage + 1} / 0
                {onboardingPages.length}
              </Text>

              <Text
                style={[
                  styles.title,
                  isDesktop && styles.desktopTitle,
                  isShortScreen && styles.shortTitle,
                ]}
              >
                {page.title}
              </Text>

              <Text
                style={[
                  styles.description,
                  isShortScreen &&
                    styles.shortDescription,
                ]}
              >
                {page.description}
              </Text>

              <View style={styles.featuresContainer}>
                {page.features.map((feature) => (
                  <View
                    key={feature}
                    style={styles.featureRow}
                  >
                    <View
                      style={[
                        styles.checkCircle,
                        {
                          backgroundColor: `${page.color}18`,
                        },
                      ]}
                    >
                      <Ionicons
                        name="checkmark"
                        size={17}
                        color={page.color}
                      />
                    </View>

                    <Text style={styles.featureText}>
                      {feature}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </Animated.View>
        </ScrollView>

        {/* Footer */}

        <View style={styles.footer}>
          <View style={styles.dotsContainer}>
            {onboardingPages.map((item, index) => (
              <Pressable
                key={item.id}
                onPress={() => setCurrentPage(index)}
                hitSlop={10}
                style={[
                  styles.dot,
                  index === currentPage
                    ? [
                        styles.activeDot,
                        {
                          backgroundColor: page.color,
                        },
                      ]
                    : styles.inactiveDot,
                ]}
              />
            ))}
          </View>

          <View style={styles.buttonRow}>
            {!isFirstPage && (
              <Pressable
                onPress={handleBack}
                style={({ pressed }) => [
                  styles.backButton,
                  pressed && styles.pressedButton,
                ]}
              >
                <Ionicons
                  name="arrow-back"
                  size={21}
                  color="#374151"
                />

                <Text style={styles.backButtonText}>
                  Back
                </Text>
              </Pressable>
            )}

            <Pressable
              onPress={handleNext}
              disabled={isCompleting}
              style={({ pressed }) => [
                styles.nextButton,
                {
                  backgroundColor: page.color,
                },
                pressed && styles.pressedButton,
                isCompleting && styles.disabledButton,
              ]}
            >
              <Text style={styles.nextButtonText}>
                {isCompleting
                  ? "Please wait..."
                  : isLastPage
                    ? "Get Started"
                    : "Next"}
              </Text>

              <Ionicons
                name={
                  isLastPage
                    ? "checkmark-circle"
                    : "arrow-forward"
                }
                size={22}
                color="#FFFFFF"
              />
            </Pressable>
          </View>

          <Text style={styles.termsText}>
            By continuing, you agree to our Terms and
            Privacy Policy.
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  pageContainer: {
    flex: 1,
    width: "100%",
    alignSelf: "center",
    backgroundColor: "#FFFFFF",
  },

  desktopPageContainer: {
    maxWidth: 1180,
  },

  header: {
    minHeight: 76,
    paddingHorizontal: 22,
    paddingTop: Platform.OS === "ios" ? 12 : 14,
    paddingBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  brandContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  logo: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2563EB",
  },

  brandText: {
    marginLeft: 12,
    color: "#111827",
    fontSize: 23,
    fontWeight: "800",
    letterSpacing: -0.5,
  },

  brandHighlight: {
    color: "#2563EB",
  },

  skipButton: {
    paddingHorizontal: 12,
    paddingVertical: 10,
  },

  skipText: {
    color: "#667085",
    fontSize: 16,
    fontWeight: "600",
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingVertical: 10,
    justifyContent: "center",
  },

  desktopScrollContent: {
    paddingHorizontal: 26,
  },

  content: {
    width: "100%",
  },

  desktopContent: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 52,
  },

  illustrationSection: {
    width: "100%",
    minHeight: 260,
    paddingHorizontal: 20,
    paddingVertical: 28,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
  },

  desktopIllustrationSection: {
    flex: 1.08,
    minHeight: 390,
  },

  shortIllustrationSection: {
    minHeight: 205,
    paddingVertical: 18,
  },

  outerIconCircle: {
    width: 142,
    height: 142,
    borderRadius: 71,
    alignItems: "center",
    justifyContent: "center",
  },

  shortOuterIconCircle: {
    width: 112,
    height: 112,
    borderRadius: 56,
  },

  innerIconCircle: {
    width: 98,
    height: 98,
    borderRadius: 49,
    alignItems: "center",
    justifyContent: "center",
  },

  shortInnerIconCircle: {
    width: 78,
    height: 78,
    borderRadius: 39,
  },

  routeContainer: {
    marginTop: 28,
    flexDirection: "row",
    alignItems: "center",
  },

  routePoint: {
    width: 11,
    height: 11,
    borderRadius: 6,
  },

  routeLine: {
    width: 54,
    height: 2,
    marginHorizontal: 8,
  },

  carCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",

    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,

    elevation: 3,
  },

  informationSection: {
    width: "100%",
    paddingTop: 26,
    paddingHorizontal: 4,
  },

  desktopInformationSection: {
    flex: 0.92,
    paddingTop: 0,
    paddingRight: 18,
  },

  pageCounter: {
    marginBottom: 10,
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 1.3,
  },

  title: {
    color: "#101828",
    fontSize: 30,
    lineHeight: 38,
    fontWeight: "800",
    letterSpacing: -0.8,
  },

  desktopTitle: {
    fontSize: 42,
    lineHeight: 50,
  },

  shortTitle: {
    fontSize: 26,
    lineHeight: 33,
  },

  description: {
    marginTop: 13,
    color: "#667085",
    fontSize: 16,
    lineHeight: 24,
  },

  shortDescription: {
    fontSize: 15,
    lineHeight: 22,
  },

  featuresContainer: {
    marginTop: 22,
  },

  featureRow: {
    marginBottom: 13,
    flexDirection: "row",
    alignItems: "center",
  },

  checkCircle: {
    width: 31,
    height: 31,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },

  featureText: {
    flex: 1,
    marginLeft: 12,
    color: "#344054",
    fontSize: 15,
    lineHeight: 21,
    fontWeight: "600",
  },

  footer: {
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom:
      Platform.OS === "ios" ? 26 : 18,
    backgroundColor: "#FFFFFF",
  },

  dotsContainer: {
    minHeight: 24,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  dot: {
    height: 8,
    marginHorizontal: 4,
    borderRadius: 4,
  },

  activeDot: {
    width: 32,
  },

  inactiveDot: {
    width: 8,
    backgroundColor: "#D0D5DD",
  },

  buttonRow: {
    width: "100%",
    flexDirection: "row",
    columnGap: 12,
  },

  backButton: {
    height: 56,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: "#D0D5DD",
    borderRadius: 17,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },

  backButtonText: {
    marginLeft: 8,
    color: "#374151",
    fontSize: 16,
    fontWeight: "700",
  },

  nextButton: {
    flex: 1,
    height: 56,
    borderRadius: 17,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",

    shadowColor: "#2563EB",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.2,
    shadowRadius: 15,

    elevation: 4,
  },

  nextButtonText: {
    marginRight: 9,
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },

  termsText: {
    marginTop: 12,
    color: "#98A2B3",
    fontSize: 11,
    lineHeight: 16,
    textAlign: "center",
  },

  pressedButton: {
    opacity: 0.78,
  },

  disabledButton: {
    opacity: 0.65,
  },
});