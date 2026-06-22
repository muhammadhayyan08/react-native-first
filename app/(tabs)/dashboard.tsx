import React from "react";
import { useRouter } from "expo-router";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Dashboard() {
  const router = useRouter();

const handleLogout = () => {
  router.replace("/");
};

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, Hayyan 👋</Text>
          <Text style={styles.subText}>
            Welcome back to your dashboard
          </Text>
        </View>

        <TouchableOpacity>
          <Ionicons
            name="notifications-outline"
            size={28}
            color="#fff"
          />
        </TouchableOpacity>
      </View>

      {/* Stats Cards */}
      <View style={styles.cardContainer}>
        <View style={styles.card}>
          <Ionicons name="book-outline" size={35} color="#4A90E2" />
          <Text style={styles.cardNumber}>15</Text>
          <Text style={styles.cardTitle}>Courses</Text>
        </View>

        <View style={styles.card}>
          <Ionicons
            name="checkmark-circle-outline"
            size={35}
            color="#2ECC71"
          />
          <Text style={styles.cardNumber}>8</Text>
          <Text style={styles.cardTitle}>Completed</Text>
        </View>
      </View>

      <View style={styles.cardContainer}>
        <View style={styles.card}>
          <Ionicons name="time-outline" size={35} color="#F39C12" />
          <Text style={styles.cardNumber}>5h</Text>
          <Text style={styles.cardTitle}>Study Time</Text>
        </View>

        <View style={styles.card}>
          <Ionicons name="star-outline" size={35} color="#E74C3C" />
          <Text style={styles.cardNumber}>92%</Text>
          <Text style={styles.cardTitle}>Progress</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <Text style={styles.sectionTitle}>Quick Actions</Text>

      <TouchableOpacity style={styles.actionBtn}>
        <Ionicons name="person-outline" size={24} color="#fff" />
        <Text style={styles.actionText}>Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.actionBtn}>
        <Ionicons name="settings-outline" size={24} color="#fff" />
        <Text style={styles.actionText}>Settings</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.actionBtn}>
        <Ionicons name="analytics-outline" size={24} color="#fff" />
        <Text style={styles.actionText}>Analytics</Text>
      </TouchableOpacity>

      {/* Recent Activity */}
      <Text style={styles.sectionTitle}>Recent Activity</Text>

      <View style={styles.activityCard}>
        <Text style={styles.activityText}>
          ✅ Completed React Native Assignment
        </Text>
      </View>

      <View style={styles.activityCard}>
        <Text style={styles.activityText}>
          📚 Studied Expo Router for 2 hours
        </Text>
      </View>

      <View style={styles.activityCard}>
        <Text style={styles.activityText}>
          🚀 Submitted Mobile App Project
        </Text>
      </View>

      {/* Logout Button */}
     <TouchableOpacity
  style={styles.logoutBtn}
  onPress={handleLogout}
>
  <Text style={styles.logoutText}>Logout</Text>
</TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6FA",
  },

  header: {
    backgroundColor: "#4A90E2",
    padding: 25,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  greeting: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
  },

  subText: {
    color: "#EAEAEA",
    marginTop: 5,
  },

  cardContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
  },

  card: {
    backgroundColor: "#fff",
    width: "42%",
    padding: 20,
    borderRadius: 20,
    alignItems: "center",
    elevation: 5,
  },

  cardNumber: {
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 10,
  },

  cardTitle: {
    color: "gray",
    marginTop: 5,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    margin: 20,
  },

  actionBtn: {
    backgroundColor: "#4A90E2",
    marginHorizontal: 20,
    padding: 18,
    borderRadius: 15,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
  },

  actionText: {
    color: "#fff",
    fontSize: 18,
    marginLeft: 15,
  },

  activityCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    padding: 18,
    borderRadius: 15,
    marginBottom: 10,
  },

  activityText: {
    fontSize: 16,
  },

  logoutBtn: {
    backgroundColor: "#E74C3C",
    margin: 20,
    padding: 18,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 40,
  },

  logoutText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});