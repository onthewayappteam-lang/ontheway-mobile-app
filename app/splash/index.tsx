import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useEffect, useRef } from "react";
import {
    Animated,
    Easing,
    StyleSheet,
    Text,
    View,
} from "react-native";

const ONBOARDING_KEY = "onboardingCompleted";
const AUTH_KEY = "userLoggedIn";

export default function SplashScreen() {
  const logoScale = useRef(new Animated.Value(0.65)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;

  const textOpacity = useRef(new Animated.Value(0)).current;
  const textTranslateY = useRef(new Animated.Value(18)).current;

  const loaderOpacity = useRef(new Animated.Value(0)).current;
  const loadingProgress = useRef(new Animated.Value(0)).current;

  const pulseScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    let isMounted = true;
    let pulseAnimation: Animated.CompositeAnimation | null = null;

    const runSplashAnimation = () =>
      new Promise<void>((resolve) => {
        loadingProgress.setValue(0);

        pulseAnimation = Animated.loop(
          Animated.sequence([
            Animated.timing(pulseScale, {
              toValue: 1.08,
              duration: 850,
              easing: Easing.inOut(Easing.ease),
              useNativeDriver: true,
            }),

            Animated.timing(pulseScale, {
              toValue: 1,
              duration: 850,
              easing: Easing.inOut(Easing.ease),
              useNativeDriver: true,
            }),
          ])
        );

        pulseAnimation.start();

        Animated.sequence([
          Animated.parallel([
            Animated.timing(logoOpacity, {
              toValue: 1,
              duration: 450,
              easing: Easing.out(Easing.ease),
              useNativeDriver: true,
            }),

            Animated.spring(logoScale, {
              toValue: 1,
              friction: 6,
              tension: 70,
              useNativeDriver: true,
            }),
          ]),

          Animated.parallel([
            Animated.timing(textOpacity, {
              toValue: 1,
              duration: 420,
              easing: Easing.out(Easing.ease),
              useNativeDriver: true,
            }),

            Animated.timing(textTranslateY, {
              toValue: 0,
              duration: 420,
              easing: Easing.out(Easing.cubic),
              useNativeDriver: true,
            }),
          ]),

          Animated.timing(loaderOpacity, {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
          }),

          Animated.timing(loadingProgress, {
            toValue: 1,
            duration: 2000,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: false,
          }),
        ]).start(({ finished }) => {
          if (finished) {
            resolve();
          }
        });
      });

    const startApp = async () => {
      try {
        const storagePromise = AsyncStorage.multiGet([
          ONBOARDING_KEY,
          AUTH_KEY,
        ]);

        const animationPromise = runSplashAnimation();

        const [storedValues] = await Promise.all([
          storagePromise,
          animationPromise,
        ]);

        if (!isMounted) {
          return;
        }

        const onboardingCompleted =
          storedValues[0][1] === "true";

        const userLoggedIn =
          storedValues[1][1] === "true";

        if (!onboardingCompleted) {
          router.replace("/(onboarding)");
          return;
        }

        if (userLoggedIn) {
          router.replace("/(tabs)");
          return;
        }

        router.replace("/login");
      } catch (error) {
        console.error(
          "Unable to determine startup route:",
          error
        );

        if (isMounted) {
          router.replace("/login");
        }
      }
    };

    startApp();

    return () => {
      isMounted = false;

      pulseAnimation?.stop();

      logoScale.stopAnimation();
      logoOpacity.stopAnimation();
      textOpacity.stopAnimation();
      textTranslateY.stopAnimation();
      loaderOpacity.stopAnimation();
      loadingProgress.stopAnimation();
      pulseScale.stopAnimation();
    };
  }, [
    loaderOpacity,
    loadingProgress,
    logoOpacity,
    logoScale,
    pulseScale,
    textOpacity,
    textTranslateY,
  ]);

  const loadingWidth = loadingProgress.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  return (
    <LinearGradient
      colors={["#EFF6FF", "#FFFFFF", "#ECFDF5"]}
      locations={[0, 0.55, 1]}
      style={styles.container}
    >
      <View style={styles.decorativeCircleTop} />
      <View style={styles.decorativeCircleBottom} />

      <View style={styles.content}>
        <Animated.View
          style={[
            styles.pulseCircle,
            {
              opacity: logoOpacity,
              transform: [
                {
                  scale: Animated.multiply(
                    logoScale,
                    pulseScale
                  ),
                },
              ],
            },
          ]}
        >
          <LinearGradient
            colors={["#2563EB", "#3B82F6"]}
            style={styles.logoContainer}
          >
            <Ionicons
              name="car-sport"
              size={54}
              color="#FFFFFF"
            />
          </LinearGradient>
        </Animated.View>

        <Animated.View
          style={[
            styles.textContainer,
            {
              opacity: textOpacity,
              transform: [
                {
                  translateY: textTranslateY,
                },
              ],
            },
          ]}
        >
          <Text style={styles.brand}>
            OnThe
            <Text style={styles.brandHighlight}>
              Way
            </Text>
          </Text>

          <Text style={styles.tagline}>
            Your journey. Your choice.
          </Text>
        </Animated.View>
      </View>

      <Animated.View
        style={[
          styles.bottomContainer,
          {
            opacity: loaderOpacity,
          },
        ]}
      >
        <View style={styles.loadingTrack}>
          <Animated.View
            style={[
              styles.loadingFill,
              {
                width: loadingWidth,
              },
            ]}
          />
        </View>

        <Text style={styles.loadingText}>
          Preparing your ride experience
        </Text>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: "hidden",
  },

  decorativeCircleTop: {
    position: "absolute",
    top: -120,
    right: -100,
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: "rgba(37, 99, 235, 0.08)",
  },

  decorativeCircleBottom: {
    position: "absolute",
    bottom: -150,
    left: -110,
    width: 340,
    height: 340,
    borderRadius: 170,
    backgroundColor: "rgba(16, 185, 129, 0.08)",
  },

  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },

  pulseCircle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(37, 99, 235, 0.12)",
  },

  logoContainer: {
    width: 112,
    height: 112,
    borderRadius: 36,
    alignItems: "center",
    justifyContent: "center",

    shadowColor: "#2563EB",
    shadowOffset: {
      width: 0,
      height: 14,
    },
    shadowOpacity: 0.3,
    shadowRadius: 22,

    elevation: 10,
  },

  textContainer: {
    marginTop: 30,
    alignItems: "center",
  },

  brand: {
    color: "#111827",
    fontSize: 42,
    fontWeight: "900",
    letterSpacing: -1.5,
  },

  brandHighlight: {
    color: "#2563EB",
  },

  tagline: {
    marginTop: 10,
    color: "#667085",
    fontSize: 17,
    fontWeight: "500",
    letterSpacing: 0.2,
  },

  bottomContainer: {
    paddingHorizontal: 46,
    paddingBottom: 52,
    alignItems: "center",
  },

  loadingTrack: {
    width: 190,
    height: 6,
    borderRadius: 999,
    overflow: "hidden",
    backgroundColor: "#DDE7F7",
  },

  loadingFill: {
    height: "100%",
    borderRadius: 999,
    backgroundColor: "#2563EB",
  },

  loadingText: {
    marginTop: 14,
    color: "#98A2B3",
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 0.3,
  },
});