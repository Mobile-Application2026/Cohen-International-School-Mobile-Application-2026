import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "./style";
import { COLORS } from "../../../theme";

interface PunchLog {
  id: string;
  date: number;
  day: string;
  timeRange: string;
  meta: string;
  status: "Present" | "Late" | "Half Day";
}

const INITIAL_PUNCHES: PunchLog[] = [
  {
    id: "1",
    date: 16,
    day: "Mon",
    timeRange: "07:58 AM → 03:34 PM",
    meta: "7h 36m · Biometric",
    status: "Present",
  },
  {
    id: "2",
    date: 13,
    day: "Fri",
    timeRange: "08:09 AM → 03:31 PM",
    meta: "7h 22m · Biometric",
    status: "Late",
  },
  {
    id: "3",
    date: 12,
    day: "Thu",
    timeRange: "07:55 AM → 03:30 PM",
    meta: "7h 35m · Biometric",
    status: "Present",
  },
];

const PunchScreen: React.FC = () => {
  // Live clock state
  const [currentTime, setCurrentTime] = useState("");
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [firstInTime, setFirstInTime] = useState("—");
  const [elapsedTime, setElapsedTime] = useState("0h 00m");
  const [isDeviceExpanded, setIsDeviceExpanded] = useState(false);
  const [punchList, setPunchList] = useState<PunchLog[]>(INITIAL_PUNCHES);

  // Live digital clock timer
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, "0");
      const seconds = now.getSeconds().toString().padStart(2, "0");
      const ampm = hours >= 12 ? "pm" : "am";
      hours = hours % 12;
      hours = hours ? hours : 12; // '0' should be '12'
      const formatted = `${hours}:${minutes}:${seconds} ${ampm}`;
      setCurrentTime(formatted);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Check In handler
  const handleCheckIn = () => {
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12;
    const timeStr = `${hours.toString().padStart(2, "0")}:${minutes} ${ampm}`;

    setIsCheckedIn(true);
    setFirstInTime(timeStr);
    setElapsedTime("0h 01m");

    Alert.alert(
      "Check In Successful",
      `Recorded check-in at ${timeStr} on campus terminal.`
    );
  };

  // Check Out handler
  const handleCheckOut = () => {
    Alert.alert(
      "Confirm Punch Out",
      "Are you sure you want to record your punch out for today?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Punch Out",
          style: "destructive",
          onPress: () => {
            const now = new Date();
            let hours = now.getHours();
            const minutes = now.getMinutes().toString().padStart(2, "0");
            const ampm = hours >= 12 ? "PM" : "AM";
            hours = hours % 12;
            hours = hours ? hours : 12;
            const timeStr = `${hours.toString().padStart(2, "0")}:${minutes} ${ampm}`;

            const newLog: PunchLog = {
              id: Date.now().toString(),
              date: now.getDate(),
              day: now.toLocaleDateString("en-US", { weekday: "short" }),
              timeRange: `${firstInTime} → ${timeStr}`,
              meta: "Biometric & Campus Wi-Fi",
              status: "Present",
            };

            setPunchList((prev) => [newLog, ...prev]);
            setIsCheckedIn(false);

            Alert.alert(
              "Punch Out Recorded",
              `Successfully punched out at ${timeStr}. Have a great evening!`
            );
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* 1. TOP TERMINAL CARD (DARK) */}
        <View style={styles.terminalCard}>
          <View style={styles.terminalHeader}>
            <Text style={styles.terminalTitle}>
              Faculty check-in / out terminal
            </Text>

            <View
              style={[
                styles.statusBadge,
                isCheckedIn && styles.statusBadgeActive,
              ]}
            >
              <View
                style={[
                  styles.statusDot,
                  isCheckedIn && styles.statusDotActive,
                ]}
              />
              <Text
                style={[
                  styles.statusBadgeText,
                  isCheckedIn && styles.statusBadgeTextActive,
                ]}
              >
                {isCheckedIn ? "Currently checked in" : "Not checked in"}
              </Text>
            </View>
          </View>

          {/* Digital Live Clock */}
          <Text style={styles.clockText}>{currentTime || "11:28:28 am"}</Text>

          {/* Dynamic Punch Button */}
          {!isCheckedIn ? (
            <TouchableOpacity
              style={[styles.punchButton, styles.punchButtonCheckIn]}
              activeOpacity={0.85}
              onPress={handleCheckIn}
            >
              <Ionicons name="location-sharp" size={16} color={COLORS.dark} />
              <Text style={styles.punchButtonText}>Check in on campus</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[styles.punchButton, styles.punchButtonCheckOut]}
              activeOpacity={0.85}
              onPress={handleCheckOut}
            >
              <Ionicons name="finger-print" size={16} color={COLORS.white} />
              <Text
                style={[styles.punchButtonText, styles.punchButtonTextWhite]}
              >
                Record punch out
              </Text>
            </TouchableOpacity>
          )}

          <Text style={styles.terminalSubtitle}>
            Requires location access within 500 m of campus
          </Text>
        </View>

        {/* 2. SHIFT DETAILS CARD */}
        <View style={styles.shiftCard}>
          <View style={styles.shiftGrid}>
            <View style={styles.shiftCol}>
              <Text style={styles.shiftLabel}>Shift schedule</Text>
              <Text style={styles.shiftValue}>08:00 – 03:30 PM</Text>
            </View>

            <View style={styles.shiftCol}>
              <Text style={styles.shiftLabel}>Today's first in</Text>
              <Text style={styles.shiftValue}>{firstInTime}</Text>
            </View>
          </View>

          <View style={styles.shiftGrid}>
            <View style={styles.shiftCol}>
              <Text style={styles.shiftLabel}>Total elapsed</Text>
              <Text style={styles.shiftValue}>{elapsedTime}</Text>
            </View>

            <View style={styles.shiftCol}>
              <Text style={styles.shiftLabel}>Grace limit</Text>
              <Text style={styles.shiftValue}>15 mins (08:15)</Text>
            </View>
          </View>

          {/* Shift completion bar */}
          <View style={styles.progressHeader}>
            <Text style={styles.progressLabel}>Shift completion</Text>
            <Text style={styles.progressValue}>84% (6h 18m of 7h 30m)</Text>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: "84%" }]} />
          </View>
        </View>

        {/* 3. MIDDLE STATUS ROW (Clean 3-item row without middle scrollview/swipe indicators) */}
        <View style={styles.statusRow}>
          {/* Biometric Status */}
          <View style={[styles.statusCard, styles.statusCardBio]}>
            <Ionicons
              name="shield-checkmark"
              size={15}
              color="#059669"
              style={styles.statusCardIcon}
            />
            <Text style={styles.statusCardTitle} numberOfLines={1}>
              Biometric OK
            </Text>
            <Text style={styles.statusCardSub} numberOfLines={1}>
              CIS-BIO-01
            </Text>
          </View>

          {/* Wi-Fi Status */}
          <View style={[styles.statusCard, styles.statusCardWifi]}>
            <Ionicons
              name="wifi"
              size={15}
              color="#2563EB"
              style={styles.statusCardIcon}
            />
            <Text style={styles.statusCardTitle} numberOfLines={1}>
              Campus Wi-Fi
            </Text>
            <Text style={styles.statusCardSub} numberOfLines={1}>
              CIS-FACULTY
            </Text>
          </View>

          {/* Geo-fence Status */}
          <View style={[styles.statusCard, styles.statusCardGeo]}>
            <Ionicons
              name="location"
              size={15}
              color="#7C3AED"
              style={styles.statusCardIcon}
            />
            <Text style={styles.statusCardTitle} numberOfLines={1}>
              Geo-fence OK
            </Text>
            <Text style={styles.statusCardSub} numberOfLines={1}>
              Campus Main
            </Text>
          </View>
        </View>

        {/* 4. HARDWARE DEVICE STATUS CARD */}
        <View style={styles.deviceCard}>
          <TouchableOpacity
            style={styles.deviceHeader}
            activeOpacity={0.8}
            onPress={() => setIsDeviceExpanded(!isDeviceExpanded)}
          >
            <View style={styles.deviceIconWrap}>
              <Ionicons
                name="hardware-chip-outline"
                size={18}
                color={COLORS.dark}
              />
            </View>

            <View style={styles.deviceInfo}>
              <Text style={styles.deviceTitle}>Hardware device status</Text>
              <Text style={styles.deviceSub}>CIS-BIO-01 · Last sync just now</Text>
            </View>

            <View style={styles.deviceRight}>
              <View style={styles.onlineBadge}>
                <Text style={styles.onlineBadgeText}>Online</Text>
              </View>
              <Ionicons
                name={isDeviceExpanded ? "chevron-up" : "chevron-down"}
                size={14}
                color="#64748B"
              />
            </View>
          </TouchableOpacity>

          {isDeviceExpanded && (
            <View style={styles.deviceExpandedDetails}>
              <View style={styles.deviceDetailRow}>
                <Text style={styles.deviceDetailLabel}>Device Model:</Text>
                <Text style={styles.deviceDetailVal}>ZKTeco SilkBio-101TC</Text>
              </View>
              <View style={styles.deviceDetailRow}>
                <Text style={styles.deviceDetailLabel}>IP Address:</Text>
                <Text style={styles.deviceDetailVal}>192.168.1.45</Text>
              </View>
              <View style={styles.deviceDetailRow}>
                <Text style={styles.deviceDetailLabel}>Battery / Power:</Text>
                <Text style={styles.deviceDetailVal}>AC Powered (100%)</Text>
              </View>
            </View>
          )}
        </View>

        {/* 5. VENDOR FALLBACK POLICY */}
        <View style={styles.fallbackCard}>
          <Ionicons name="alert-circle-outline" size={17} color="#D97706" />
          <View style={styles.fallbackContent}>
            <Text style={styles.fallbackTitle}>Vendor fallback policy</Text>
            <Text style={styles.fallbackDesc}>
              If the biometric sensor is down, web punch on school Wi-Fi is
              enabled automatically.
            </Text>
          </View>
        </View>

        {/* 6. THIS MONTH STATS */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>This month · October 2026</Text>
        </View>

        <View style={styles.monthMetricsRow}>
          <View style={styles.monthMetricCard}>
            <Text style={styles.monthMetricValue}>23</Text>
            <Text style={styles.monthMetricLabel}>Working</Text>
          </View>
          <View style={styles.monthMetricCard}>
            <Text
              style={[styles.monthMetricValue, styles.monthMetricPresent]}
            >
              21
            </Text>
            <Text style={styles.monthMetricLabel}>Present</Text>
          </View>
          <View style={styles.monthMetricCard}>
            <Text style={[styles.monthMetricValue, styles.monthMetricLate]}>
              1
            </Text>
            <Text style={styles.monthMetricLabel}>Late</Text>
          </View>
          <View style={styles.monthMetricCard}>
            <Text style={[styles.monthMetricValue, styles.monthMetricLeave]}>
              1
            </Text>
            <Text style={styles.monthMetricLabel}>Leave</Text>
          </View>
          <View style={styles.monthMetricCard}>
            <Text style={[styles.monthMetricValue, styles.monthMetricAbsent]}>
              0
            </Text>
            <Text style={styles.monthMetricLabel}>Absent</Text>
          </View>
        </View>

        {/* 7. RECENT PUNCHES */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent punches</Text>
          <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.seeAllText}>See all</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.recentCard}>
          {punchList.map((item, index) => {
            const isPresent = item.status === "Present";
            const isLate = item.status === "Late";

            return (
              <React.Fragment key={item.id}>
                <View style={styles.recentItem}>
                  <View style={styles.dateCol}>
                    <Text style={styles.recentDateNum}>{item.date}</Text>
                    <Text style={styles.recentDayName}>{item.day}</Text>
                  </View>

                  <View style={styles.punchInfoCol}>
                    <Text style={styles.punchTimesText}>{item.timeRange}</Text>
                    <Text style={styles.punchMetaText}>{item.meta}</Text>
                  </View>

                  <View
                    style={[
                      styles.punchBadge,
                      isPresent && styles.punchBadgePresent,
                      isLate && styles.punchBadgeLate,
                    ]}
                  >
                    <Text
                      style={[
                        styles.punchBadgeText,
                        isPresent && styles.punchBadgeTextPresent,
                        isLate && styles.punchBadgeTextLate,
                      ]}
                    >
                      {item.status}
                    </Text>
                  </View>
                </View>

                {index < punchList.length - 1 && (
                  <View style={styles.recentDivider} />
                )}
              </React.Fragment>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};

export default PunchScreen;
