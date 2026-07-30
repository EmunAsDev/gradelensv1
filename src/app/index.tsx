import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}> Welcome to GradeLens</Text>

      <Pressable
        style={styles.button}
        onPress={() => {
          router.push("/login");
        }}
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
  },
  button: {
    marginTop: 30,
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
  },
});

// import { useState } from "react";
// import { Pressable, StyleSheet, Text, View } from "react-native";

// export default function Home() {
//   const [message, setMessage] = useState("");

//   async function testApi() {
//     try {
//       const response = await fetch(
//         "https:grunge-sequel-unquote.ngrok-free.dev/api/test",
//       );
//       const data = await response.json();
//       console.log(data);
//       setMessage(data.message);
//     } catch (error) {
//       console.log(error);
//       setMessage("Failed to fetch API.");
//     }
//   }

//   return (
//     <View style={styles.container}>
//       <Text>Laravel Api Test</Text>

//       <Pressable style={styles.button} onPress={testApi}>
//         <Text style={styles.buttonText}>Test Connection</Text>
//       </Pressable>

//       <Text>{message}</Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   button: {
//     marginTop: 20,
//     padding: 15,
//     backgroundColor: "#007AFF",
//     borderRadius: 10,
//   },
//   buttonText: {
//     color: "#fff",
//   },
// });
