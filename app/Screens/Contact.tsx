import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const Contact = () => {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = () => {
    // Validate form
    if (!name.trim() || !phone.trim() || !email.trim() || !message.trim()) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    console.log("Contact Form Submitted:");
    console.log("Name:", name);
    console.log("Phone:", phone);
    console.log("Email:", email);
    console.log("Message:", message);

    // Reset form
    setName("");
    setPhone("");
    setEmail("");
    setMessage("");

    Alert.alert(
      "Submitted",
      "Your contact form has been submitted successfully!",
    );
  };

  return (
    <View style={styles.maincontainer}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Ionicons name="chevron-back" size={24} color="#f43501ff" />
      </TouchableOpacity>
      <View style={styles.container}>
        <Text style={styles.title}>Contact</Text>
        <Text style={styles.subtitle}>Get in touch with us</Text>

        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Name"
            style={styles.input}
            value={name}
            onChangeText={setName}
          />
          <TextInput
            placeholder="Phone"
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />
          <TextInput
            placeholder="Email"
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />
        </View>

        <KeyboardAvoidingView behavior="padding">
          <TextInput
            style={styles.message}
            placeholder="Enter your message..."
            multiline
            value={message}
            onChangeText={setMessage}
            scrollEnabled={false}
          />
        </KeyboardAvoidingView>

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.submitText}>Submit</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  maincontainer: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: "#f7f5f5ff",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
    color: "#666",
  },
  submitText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  inputContainer: {
    justifyContent: "space-between",
    width: 300,
    marginBottom: 10,
    padding: 10,
    borderRadius: 5,
    backgroundColor: "#fff",
    height: 200,
    marginTop: 20,
    borderWidth: 1,
    borderColor: "#000",
  },
  input: {
    width: "100%",
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#1e1e1eff",
    borderRadius: 5,
    padding: 10,
    backgroundColor: "#fff",
    fontSize: 16,
    fontFamily: "Arial",
    color: "#000",
    marginTop: 5,
  },
  message: {
    height: 150,
    width: 300,
    textAlignVertical: "top",
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: 5,
    padding: 10,
    alignSelf: "center",
    textAlign: "left",
    marginTop: 5,
  },
  button: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    alignItems: "center",
  },
  backButton: {
    aspectRatio: 1,
    width: 50,
    height: 50,
    justifyContent: "center",
    paddingTop: 20,
    paddingLeft: 10,
    paddingBottom: 10,
    backgroundColor: "#fff",
    borderRadius: 2,
    // borderWidth: 1,
    // borderColor: "#000",
  },
});

export default Contact;
