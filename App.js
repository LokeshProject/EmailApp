import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet } from "react-native";
import RNSmtpMailer from "react-native-smtp-mailer";

export default function App() {
  const [smtpEmail, setSmtpEmail] = useState("");
  const [smtpPass, setSmtpPass] = useState("");
  const [toEmail, setToEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMail = async () => {
    if (!smtpEmail || !smtpPass || !toEmail || !subject || !message) {
      Alert.alert("Error", "All fields required");
      return;
    }

    try {
      setLoading(true);

      await RNSmtpMailer.sendMail({
        mailhost: "smtp.gmail.com",
        port: "465",
        ssl: true,
        username: smtpEmail,
        password: smtpPass, // ✅ Gmail App Password
        from: smtpEmail,
        recipients: toEmail,
        subject: subject,
        htmlBody: `<p>${message}</p>`,
      });

      Alert.alert("Success ✅", "Email Sent");
      setToEmail("");
      setSubject("");
      setMessage("");
    } catch (e) {
      Alert.alert("Error", e.message || "Failed to send");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>SMTP Mail Sender</Text>

      <TextInput
        style={styles.input}
        placeholder="SMTP Email (your@gmail.com)"
        value={smtpEmail}
        onChangeText={setSmtpEmail}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="SMTP App Password"
        value={smtpPass}
        onChangeText={setSmtpPass}
        secureTextEntry
      />

      <TextInput
        style={styles.input}
        placeholder="To Email"
        value={toEmail}
        onChangeText={setToEmail}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Subject"
        value={subject}
        onChangeText={setSubject}
      />

      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Message"
        value={message}
        onChangeText={setMessage}
        multiline
      />

      <TouchableOpacity style={styles.button} onPress={sendMail} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? "Sending..." : "Send Email"}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 20, textAlign: "center" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  textArea: { height: 100, textAlignVertical: "top" },
  button: { backgroundColor: "#000", padding: 14, borderRadius: 10, alignItems: "center" },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
