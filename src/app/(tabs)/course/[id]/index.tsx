import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

import { getLocalCourseById } from "../../../../../database/courses";
import { getLocalCourseTestByCourseId } from "../../../../../database/courseTests";

export default function CourseDetails() {
  const { id } = useLocalSearchParams();

  const router = useRouter();

  const [course, setCourse] = useState<any>(null);
  const [tests, setTests] = useState<any[]>([]);

  useEffect(() => {
    if (id) {
      loadCourse();
      loadTests();
    }
  }, [id]);

  async function loadCourse() {
    try {
      const data = await getLocalCourseById(Number(id));

      console.log("LOCAL COURSE:", data);

      setCourse(data);
    } catch (error) {
      console.log("Load course error:", error);
    }
  }

  async function loadTests() {
    try {
      const data = await getLocalCourseTestByCourseId(Number(id));

      console.log("LOCAL TESTS:", data);

      setTests(data);
    } catch (error) {
      console.log("Load tests error:", error);
    }
  }

  if (!course) {
    return (
      <View style={styles.container}>
        <Text>Loading course...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: course.title,
        }}
      />

      <View style={styles.infoBox}>
        <Text style={styles.text}>Room: {course.room}</Text>

        <Text style={styles.text}>Time: {course.time}</Text>

        <Text style={styles.text}>Day: {course.day}</Text>

        <Text style={styles.text}>Instructor: {course.instructor_name}</Text>
      </View>

      <Text style={styles.sectionTitle}>Tests</Text>

      <FlatList
        data={tests}
        keyExtractor={(item) => String(item.crs_tst_id)}
        renderItem={({ item }) => (
          <Pressable
            style={styles.testCard}
            onPress={() =>
              router.push({
                pathname: "/course/test/[testId]",
                params: {
                  courseId: String(course.crs_id),
                  testId: String(item.crs_tst_id),
                },
              })
            }
          >
            <Text style={styles.testTitle}>{item.title}</Text>

            <Text style={styles.text}>Deadline: {item.deadline}</Text>
          </Pressable>
        )}
        ListEmptyComponent={<Text>No tests available.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f9f9f9",
  },

  code: {
    fontSize: 16,
    color: "#666",
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 20,
  },

  infoBox: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 10,
  },

  testCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
  },

  testTitle: {
    fontSize: 17,
    fontWeight: "700",
  },

  text: {
    fontSize: 15,
    marginTop: 5,
  },
});
