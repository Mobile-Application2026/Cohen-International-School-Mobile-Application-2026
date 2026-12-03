import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "./style";
import { COLORS } from "../../../theme";

interface NoticeItem {
  id: string;
  title: string;
  content: string;
  date: string;
  sender: string;
  priority: "High" | "Normal";
}

const CircularsNoticesScreen: React.FC = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [notices, setNotices] = useState<NoticeItem[]>([]);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      Alert.alert(
        "Sync Complete",
        "Circulars & notice board are up to date."
      );
    }, 700);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[COLORS.primary]}
            tintColor={COLORS.primary}
          />
        }
      >
        {/* EXACT DESIGN CARD: NO NEW CIRCULARS */}
        {notices.length === 0 ? (
          <View style={styles.emptyCard}>
            <View style={styles.iconCircle}>
              <Ionicons
                name="document-text-outline"
                size={24}
                color="#0F172A"
              />
            </View>

            <Text style={styles.emptyTitle}>No new circulars</Text>
            <Text style={styles.emptySubtitle}>
              Faculty circulars and notices from the school will appear here.
            </Text>
          </View>
        ) : (
          <View>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recent circulars</Text>
              <TouchableOpacity onPress={onRefresh}>
                <Text style={styles.refreshText}>Check updates</Text>
              </TouchableOpacity>
            </View>

            {notices.map((item) => (
              <View key={item.id} style={styles.noticeCard}>
                <View style={styles.noticeHeader}>
                  <Text style={styles.noticeTitle}>{item.title}</Text>
                  <View
                    style={[
                      styles.priorityBadge,
                      item.priority === "High"
                        ? styles.priorityBadgeHigh
                        : styles.priorityBadgeNormal,
                    ]}
                  >
                    <Text
                      style={[
                        styles.priorityText,
                        item.priority === "High"
                          ? styles.priorityTextHigh
                          : styles.priorityTextNormal,
                      ]}
                    >
                      {item.priority}
                    </Text>
                  </View>
                </View>

                <Text style={styles.noticeBody}>{item.content}</Text>

                <View style={styles.noticeFooter}>
                  <View style={styles.noticeDateWrap}>
                    <Ionicons
                      name="calendar-outline"
                      size={12}
                      color="#64748B"
                    />
                    <Text style={styles.noticeDateText}>{item.date}</Text>
                  </View>
                  <Text style={styles.noticeSenderText}>{item.sender}</Text>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default CircularsNoticesScreen;
