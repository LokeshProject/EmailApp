import React, { useEffect } from "react";
import { View, Text, PermissionsAndroid, Platform, Alert } from "react-native";

async function requestSmsPermissions() {
  if (Platform.OS !== "android") return;

  const granted = await PermissionsAndroid.requestMultiple([
    PermissionsAndroid.PERMISSIONS.RECEIVE_SMS,
    PermissionsAndroid.PERMISSIONS.READ_SMS,
    PermissionsAndroid.PERMISSIONS.SEND_SMS,
  ]);

  const ok =
    granted["android.permission.RECEIVE_SMS"] === "granted" &&
    granted["android.permission.READ_SMS"] === "granted" &&
    granted["android.permission.SEND_SMS"] === "granted";

  Alert.alert(ok ? "✅ Permission Granted" : "❌ Permission Denied");
}

export default function App() {
  useEffect(() => {
    requestSmsPermissions();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 18, fontWeight: "700" }}>
        SMS Auto Forward Enabled ✅
      </Text>
    </View>
  );
}
