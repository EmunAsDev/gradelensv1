import { useEffect, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useRouter } from "expo-router";
import { getLocalCourses } from "../../../../database/courses";

export default function CourseListScreen() {
  const [courses, setCourses] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    loadCourses();
  }, []);

  async function loadCourses() {
    try {
      const data = await getLocalCourses();
      console.log("LOCAL COURSES:", data);
      setCourses(data);
    } catch (error) {
      console.log("Load courses error:", error);
    }
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={courses}
        keyExtractor={(item) => String(item.crs_id)}
        contentContainerStyle={styles.listPadding}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.7}
            onPress={() => {
              router.push({
                pathname: "/course/[id]",
                params: {
                  id: String(item.crs_id),
                },
              });
            }}
          >
            <Text style={styles.code}>{item.code}</Text>
            <Text style={styles.courseTitle}>{item.title}</Text>
            <View style={styles.detailsRow}>
              <Text style={styles.detailsText}>Room: {item.room}</Text>
              <Text style={styles.detailsText}>
                Instructor: {item.instructor_name}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  listPadding: {
    padding: 16,
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  code: {
    fontSize: 18,
    fontWeight: "700",
    color: "#007AFF",
    marginBottom: 4,
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
    marginBottom: 8,
  },
  detailsRow: {
    borderTopWidth: 1,
    borderTopColor: "#eee",
    paddingTop: 8,
    marginTop: 4,
  },
  detailsText: {
    fontSize: 14,
    color: "#666",
    marginBottom: 2,
  },
});
