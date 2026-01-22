import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from "react-native";
import axios from "axios";

export default function App() {
  const [toEmail, setToEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Email validation
  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const sendEmail = async () => {
    const email = toEmail.trim();
    const sub = subject.trim();
    const msg = message.trim();

    if (!email) {
      Alert.alert("Error", "Please enter receiver email");
      return;
    }

    if (!isValidEmail(email)) {
      Alert.alert("Error", "Please enter a valid email address");
      return;
    }

    if (!sub) {
      Alert.alert("Error", "Please enter subject");
      return;
    }

    if (!msg) {
      Alert.alert("Error", "Please enter message content");
      return;
    }
console.log(1);

    try {
      setLoading(true);
console.log(loading);

      // ✅ Replace with your laptop IP when testing on mobile
      // Example: http://192.168.1.10:5000/send-email
      const API_URL = "http://10.18.0.183:5050/send-email";

console.log(API_URL);

      const res = await axios.post(API_URL, {
        
        to: email,
        subject: sub,
        message: msg,
      });
console.log("lokesh",res);

      if (res.data.success) {
        Alert.alert("Success", "Email sent successfully ✅");
        setToEmail("");
        setSubject("");
        setMessage("");
      } else {
        Alert.alert("Failed", "Email not sent");
      }
    } catch (err) {
      Alert.alert("Error", err?.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Send Email</Text>

      <Text style={styles.label}>Receiver Email</Text>
      <TextInput
        style={styles.input}
        placeholder="example@gmail.com"
        value={toEmail}
        onChangeText={setToEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <Text style={styles.label}>Subject</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter subject"
        value={subject}
        onChangeText={setSubject}
      />

      <Text style={styles.label}>Message Content</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Type your message..."
        value={message}
        onChangeText={setMessage}
        multiline
      />

      <TouchableOpacity
        style={[styles.button, loading && { opacity: 0.7 }]}
        onPress={sendEmail}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? "Sending..." : "Send Email"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 20,
    textAlign: "center",
  },
  label: { fontSize: 14, fontWeight: "600", marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    fontSize: 14,
  },
  textArea: { height: 120, textAlignVertical: "top" },
  button: {
    backgroundColor: "#000",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
