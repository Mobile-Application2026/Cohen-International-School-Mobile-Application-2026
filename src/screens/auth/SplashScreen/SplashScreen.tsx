import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Easing,
  Image,
  Platform,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { TYPOGRAPHY } from "../../../theme";

// ==========================================
// DESIGN TOKENS (Matching Screenshot)
// ==========================================
const BG_DARK = "#070E18";
const GOLD = "#E5A92B";
const GOLD_GLOW = "rgba(229, 169, 43, 0.28)";
const WHITE = "#FFFFFF";

const PARTICLES = [
  { left: "12%", bottom: "14%", size: 3, delay: 200, duration: 4200 },
  { left: "24%", bottom: "8%", size: 2, delay: 1100, duration: 3600 },
  { left: "36%", bottom: "18%", size: 4, delay: 600, duration: 4800 },
  { left: "48%", bottom: "6%", size: 2, delay: 1700, duration: 3900 },
  { left: "60%", bottom: "16%", size: 3, delay: 900, duration: 4400 },
  { left: "72%", bottom: "9%", size: 4, delay: 100, duration: 5000 },
  { left: "84%", bottom: "20%", size: 2, delay: 1400, duration: 3800 },
  { left: "90%", bottom: "5%", size: 3, delay: 2000, duration: 4100 },
];

const PROGRESS_WIDTH = 150;

interface SplashScreenProps {
  navigation?: any;
  onFinish?: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ navigation, onFinish }) => {
  // ------------------------------------------
  // LOGO & VISUAL ANIMATION VALUES
  // ------------------------------------------
  const logoScale = useRef(new Animated.Value(0.75)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;

  const ringProgress = useRef(new Animated.Value(0)).current;
  const ringRotate = useRef(new Animated.Value(0)).current;
  const glow = useRef(new Animated.Value(0.5)).current;
  const ripples = useRef([0, 1].map(() => new Animated.Value(0))).current;
  const titleAnim = useRef(new Animated.Value(0)).current;
  const taglineAnim = useRef(new Animated.Value(0)).current;
  const footerAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const particles = useRef(PARTICLES.map(() => new Animated.Value(0))).current;
  const screenOpacity = useRef(new Animated.Value(1)).current;

  const [percentText, setPercentText] = useState("Loading 75%");

  useEffect(() => {
    // 1. Logo entrance
    Animated.parallel([
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 900,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.spring(logoScale, {
        toValue: 1,
        friction: 6,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();

    // 2. Gold ring appearance and gentle continuous rotation
    Animated.timing(ringProgress, {
      toValue: 1,
      duration: 1200,
      delay: 200,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();

    const rotateLoop = Animated.loop(
      Animated.timing(ringRotate, {
        toValue: 1,
        duration: 9000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );
    rotateLoop.start();

    // 3. Ambient golden glow pulse
    const glowLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(glow, {
          toValue: 1,
          duration: 1600,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(glow, {
          toValue: 0.5,
          duration: 1600,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );
    glowLoop.start();

    // 4. Ripple pulses
    ripples.forEach((val, i) => {
      Animated.sequence([
        Animated.delay(800 + i * 900),
        Animated.loop(
          Animated.sequence([
            Animated.timing(val, {
              toValue: 1,
              duration: 2800,
              easing: Easing.out(Easing.ease),
              useNativeDriver: true,
            }),
            Animated.timing(val, {
              toValue: 0,
              duration: 0,
              useNativeDriver: true,
            }),
          ])
        ),
      ]).start();
    });

    // 5. Floating background particles
    particles.forEach((val, i) => {
      Animated.sequence([
        Animated.delay(PARTICLES[i].delay),
        Animated.loop(
          Animated.sequence([
            Animated.timing(val, {
              toValue: 1,
              duration: PARTICLES[i].duration,
              easing: Easing.in(Easing.ease),
              useNativeDriver: true,
            }),
            Animated.timing(val, {
              toValue: 0,
              duration: 0,
              useNativeDriver: true,
            }),
          ])
        ),
      ]).start();
    });

    // 6. Title animation: "Cohen International School"
    Animated.timing(titleAnim, {
      toValue: 1,
      duration: 800,
      delay: 700,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();

    // 7. Tagline animation: "ENABLING EXCELLENCE, THROUGH HARMONY"
    Animated.timing(taglineAnim, {
      toValue: 1,
      duration: 700,
      delay: 1100,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();

    // 8. Progress section entrance
    Animated.timing(footerAnim, {
      toValue: 1,
      duration: 600,
      delay: 1200,
      useNativeDriver: true,
    }).start();

    // 9. Progress bar fill: moves to 75% matching the screenshot
    Animated.timing(progressAnim, {
      toValue: 0.75,
      duration: 1800,
      delay: 1200,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();

    // 10. Fade out before navigating
    Animated.timing(screenOpacity, {
      toValue: 0,
      duration: 500,
      delay: 3500,
      useNativeDriver: true,
    }).start();

    // 11. Navigation trigger
    const timer = setTimeout(() => {
      if (onFinish) {
        onFinish();
      } else if (navigation && typeof navigation.replace === "function") {
        navigation.replace("Login");
      }
    }, 3800);

    return () => {
      clearTimeout(timer);
      rotateLoop.stop();
      glowLoop.stop();
    };
  }, [navigation, onFinish]);

  // Interpolations
  const spin = ringRotate.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const progressTranslate = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-PROGRESS_WIDTH, 0],
  });

  return (
    <Animated.View style={[styles.container, { opacity: screenOpacity }]}>
      <StatusBar style="light" />

      {/* Floating particles */}
      {PARTICLES.map((p, i) => (
        <Animated.View
          key={i}
          style={[
            styles.particle,
            {
              left: p.left as any,
              bottom: p.bottom as any,
              width: p.size,
              height: p.size,
              borderRadius: p.size / 2,
              opacity: particles[i].interpolate({
                inputRange: [0, 0.3, 1],
                outputRange: [0, 0.8, 0],
              }),
              transform: [
                {
                  translateY: particles[i].interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, -140],
                  }),
                },
              ],
            },
          ]}
        />
      ))}

      {/* Logo Cluster with Golden Halo and White Badge */}
      <View style={styles.cluster}>
        {/* Ambient Outer Halo */}
        <Animated.View style={[styles.glowOuter, { opacity: glow }]} />
        <Animated.View style={[styles.glowInner, { opacity: glow }]} />

        {/* Ripples */}
        {ripples.map((val, i) => (
          <Animated.View
            key={i}
            style={[
              styles.ripple,
              {
                opacity: val.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.45, 0],
                }),
                transform: [
                  {
                    scale: val.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.7, 1.8],
                    }),
                  },
                ],
              },
            ]}
          />
        ))}

        {/* Orbiting / Rotating Gold Accent Ring */}
        <Animated.View
          style={[
            styles.ringContainer,
            {
              opacity: ringProgress,
              transform: [{ rotate: spin }],
            },
          ]}
        >
          <View style={styles.ringAccentTop} />
          <View style={styles.ringAccentBottom} />
        </Animated.View>

        {/* Solid White Circular Badge with School Logo */}
        <Animated.View
          style={[
            styles.logoWrapper,
            {
              opacity: logoOpacity,
              transform: [{ scale: logoScale }],
            },
          ]}
        >
          <Image
            source={require("../../../../assets/images/App_Logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </Animated.View>
      </View>

      {/* Title: Cohen International School (Serif Typography matching design) */}
      <Animated.View
        style={[
          styles.textContainer,
          {
            opacity: titleAnim,
            transform: [
              {
                translateY: titleAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [12, 0],
                }),
              },
            ],
          },
        ]}
      >
        <Text style={styles.title}>Cohen International School</Text>
      </Animated.View>

      {/* Tagline: ENABLING EXCELLENCE, THROUGH HARMONY */}
      <Animated.Text
        style={[
          styles.tagline,
          {
            opacity: taglineAnim,
            transform: [
              {
                translateY: taglineAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [8, 0],
                }),
              },
            ],
          },
        ]}
      >
        ENABLING EXCELLENCE, THROUGH HARMONY
      </Animated.Text>

      {/* Progress Track & "Loading 75%" */}
      <Animated.View style={[styles.progressSection, { opacity: footerAnim }]}>
        <View style={styles.progressTrack}>
          <Animated.View
            style={[
              styles.progressFill,
              { transform: [{ translateX: progressTranslate }] },
            ]}
          />
        </View>

        <Text style={styles.loadingText}>{percentText}</Text>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_DARK,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },

  // Floating ambient particles
  particle: {
    position: "absolute",
    backgroundColor: GOLD,
  },

  // Central Logo Cluster
  cluster: {
    width: 220,
    height: 220,
    justifyContent: "center",
    alignItems: "center",
  },
  glowOuter: {
    position: "absolute",
    width: 210,
    height: 210,
    borderRadius: 105,
    backgroundColor: GOLD_GLOW,
  },
  glowInner: {
    position: "absolute",
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: "rgba(229, 169, 43, 0.35)",
  },
  ripple: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 1.5,
    borderColor: GOLD,
  },
  ringContainer: {
    position: "absolute",
    width: 156,
    height: 156,
    borderRadius: 78,
    borderWidth: 2,
    borderColor: "rgba(229, 169, 43, 0.25)",
    justifyContent: "center",
    alignItems: "center",
  },
  ringAccentTop: {
    position: "absolute",
    top: -2,
    left: 20,
    right: 20,
    height: 3,
    backgroundColor: GOLD,
    borderRadius: 2,
  },
  ringAccentBottom: {
    position: "absolute",
    bottom: -2,
    left: 10,
    right: 30,
    height: 3.5,
    backgroundColor: GOLD,
    borderRadius: 2,
  },

  // Crisp White Circular Logo Badge
  logoWrapper: {
    width: 132,
    height: 132,
    borderRadius: 66,
    backgroundColor: WHITE,
    justifyContent: "center",
    alignItems: "center",
    padding: 14,
    shadowColor: GOLD,
    shadowOpacity: 0.55,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 0 },
    elevation: 12,
  },
  logo: {
    width: "90%",
    height: "90%",
  },

  // Title: "Cohen International School" (Bold Serif)
  textContainer: {
    marginTop: 28,
    alignItems: "center",
  },
  title: {
    color: WHITE,
    fontSize: 23,
    fontFamily: Platform.select({
      ios: "Georgia",
      android: "serif",
      default: "serif",
    }),
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: 0.3,
  },

  // Tagline: "ENABLING EXCELLENCE, THROUGH HARMONY"
  tagline: {
    marginTop: 8,
    fontSize: 11,
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontWeight: "700",
    color: GOLD,
    letterSpacing: 1.6,
    textAlign: "center",
  },

  // Progress Bar & Loading Indicator
  progressSection: {
    marginTop: 30,
    alignItems: "center",
  },
  progressTrack: {
    width: PROGRESS_WIDTH,
    height: 3.5,
    borderRadius: 2,
    overflow: "hidden",
    backgroundColor: "rgba(255, 255, 255, 0.12)",
  },
  progressFill: {
    width: PROGRESS_WIDTH,
    height: 3.5,
    borderRadius: 2,
    backgroundColor: GOLD,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 10.5,
    fontFamily: Platform.select({
      ios: "Courier",
      android: "monospace",
      default: "monospace",
    }),
    color: GOLD,
    letterSpacing: 1,
  },
});

export default SplashScreen;
