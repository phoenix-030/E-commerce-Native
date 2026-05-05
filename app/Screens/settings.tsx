import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Settings = () => {
  const router = useRouter();
  const [notifications, setNotifications] = React.useState(true);
  const [darkMode, setDarkMode] = React.useState(false);
  const [location, setLocation] = React.useState(true);

  const SettingItem = ({
    icon,
    title,
    subtitle,
    onPress,
    rightComponent,
  }: {
    icon: any;
    title: string;
    subtitle?: string;
    onPress?: () => void;
    rightComponent?: React.ReactNode;
  }) => (
    <TouchableOpacity style={styles.settingItem} onPress={onPress}>
      <View style={styles.settinginside}>
        <Ionicons name={icon} size={24} color="#007AFF" />
        <View style={styles.settingText}>
          <Text style={styles.settingTitle}>{title}</Text>
          {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      {rightComponent || (
        <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="chevron-back" size={24} color="#007AFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={styles.placeholder} />
      </View>

      {/* --------------------- */}
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* --------------------- */}
        <View style={styles.section}>
          <Text style={styles.Tittle}>Preferences</Text>

          <SettingItem
            icon="notifications-outline"
            title="Notifications"
            subtitle="Enable push notifications"
            rightComponent={
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: "#E5E5EA", true: "#007AFF" }}
              />
            }
          />

          <SettingItem
            icon="moon-outline"
            title="Dark Mode"
            subtitle="Use dark theme"
            rightComponent={
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ false: "#E5E5EA", true: "#007AFF" }}
              />
            }
          />

          <SettingItem
            icon="location-outline"
            title="Location Services"
            subtitle="Allow app to access location"
            rightComponent={
              <Switch
                value={location}
                onValueChange={setLocation}
                trackColor={{ false: "#E5E5EA", true: "#007AFF" }}
              />
            }
          />
        </View>

        {/* --------------------- */}
        <View style={styles.section}>
          <Text style={styles.Tittle}>Account</Text>

          <SettingItem
            icon="person-outline"
            title="Profile"
            subtitle="Manage your profile information"
          />

          <SettingItem
            icon="lock-closed-outline"
            title="Privacy"
            subtitle="Privacy and security settings"
          />

          <SettingItem
            icon="card-outline"
            title="Payment Methods"
            subtitle="Manage payment options"
          />
        </View>

        {/* --------------------- */}
        <View style={styles.section}>
          <Text style={styles.Tittle}>Support</Text>

          <SettingItem
            icon="help-circle-outline"
            title="Help Center"
            subtitle="Get help and support"
          />

          <SettingItem
            icon="document-text-outline"
            title="Terms of Service"
            subtitle="Read our terms and conditions"
          />

          <SettingItem
            icon="shield-checkmark-outline"
            title="Privacy Policy"
            subtitle="Read our privacy policy"
          />
        </View>

        {/* --------------------- */}
        <View style={styles.section}>
          <Text style={styles.Tittle}>About</Text>

          <SettingItem
            icon="information-circle-outline"
            title="App Version"
            
            subtitle="Version 1.0.0"
           
          />
          <Text style={{ color: "#6D6D80", fontSize: 14, marginTop: 2, fontStyle: "italic" }}>
            {Platform.OS === "ios" ? "iOS" : "Android"}
          </Text>
          <SettingItem 
            icon="code-outline"
            title="Developer"
            subtitle="App Developer Info"
           
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F2F7",
  },

  header: {
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5EA",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  backButton: {
    padding: 4,
  },

  placeholder: {
    width: 32,
  },

  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000",
    flex: 1,
    textAlign: "center",
  },

  scrollView: {
    flex: 1,
  },

  section: {
    backgroundColor: "#f8f8f9ff",
    marginTop: 20,
    paddingVertical: 10,
  },

  Tittle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#6D6D80",
    paddingHorizontal: 20,
    paddingBottom: 10,
    paddingTop: 5,
  },

  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    paddingVertical: 15,
    backgroundColor: "#ffffff41",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5EA",
    borderRadius: 15,
    gap: 10,
  },

  settinginside: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  settingText: {
    marginLeft: 15,
    flex: 1,
  },

  settingTitle: {
    fontSize: 16,
    color: "#000",
  },

  settingSubtitle: {
    fontSize: 14,
    color: "#6D6D80",
    marginTop: 2,
  },
});

export default Settings;
