import { Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

import { getCourseTestResult } from "../../../../../database/courseTestResults";
import { getLocalCourseTestById } from "../../../../../database/courseTests";
import { syncCourseTestResults } from "../../../../../services/courseTestResultService";

export default function TestDetails() {
  const { testId, courseId } = useLocalSearchParams();

  const [test, setTest] = useState<any>(null);
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (testId && courseId) {
      loadData();
    }
  }, [testId, courseId]);

  async function loadData() {
    try {
      setLoading(true);

      const testIdNumber = Number(testId);
      const courseIdNumber = Number(courseId);

      console.log("========== TEST DETAILS ==========");
      console.log("[COURSE ID]", courseIdNumber);
      console.log("[TEST ID]", testIdNumber);

      console.log("1. Loading local test...");
      const testData = await getLocalCourseTestById(testIdNumber);

      console.log("[LOCAL TEST]", testData);

      setTest(testData);

      console.log("2. Syncing results from API...");
      await syncCourseTestResults(courseIdNumber, testIdNumber);

      console.log("3. Reading results from SQLite...");
      const resultData = await getCourseTestResult(testIdNumber);

      console.log("[LOCAL RESULTS]", resultData);

      setResults(resultData as any[]);

      console.log("========== FINISHED ==========");
    } catch (error) {
      console.log("[TEST DETAILS ERROR]", error);
    } finally {
      console.log("[LOADING COMPLETE]");
      setLoading(false);
    }
  }

  function formatDate(dateString: string | null) {
    if (!dateString) return "-";

    return new Date(dateString).toLocaleString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: test?.title ?? "Test Details",
        }}
      />

      {loading ? (
        <Text style={styles.loading}>Loading test information...</Text>
      ) : test ? (
        <View style={styles.infoBox}>
          <Text style={styles.title}>{test.title}</Text>

          <Text style={styles.infoText}>
            Deadline: {formatDate(test.deadline)}
          </Text>

          <Text style={styles.infoText}>
            Duration: {test.readable_duration ?? "-"}
          </Text>

          <Text style={styles.infoText}>Status: {test.status ?? "-"}</Text>
        </View>
      ) : (
        <Text style={styles.loading}>Test not found.</Text>
      )}

      <Text style={styles.sectionTitle}>Student Results</Text>

      {loading ? (
        <Text style={styles.loading}>Loading results...</Text>
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item) => `${item.crs_tst_id}-${item.student_id_no}`}
          ListHeaderComponent={
            <View style={styles.headerRow}>
              <Text style={styles.headerName}>Student</Text>
              <Text style={styles.headerScore}>Score</Text>
            </View>
          }
          renderItem={({ item }) => (
            <View style={styles.row}>
              <View style={styles.studentContainer}>
                <Text style={styles.studentName}>
                  {item.student_name ?? "Unknown"}
                </Text>

                <Text style={styles.studentId}>{item.student_id_no}</Text>
              </View>

              <Text style={styles.score}>{item.final_score ?? "-"}</Text>
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.empty}>No student results found.</Text>
          }
          contentContainerStyle={
            results.length === 0 ? { flexGrow: 1 } : undefined
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f9f9f9",
  },

  loading: {
    textAlign: "center",
    marginVertical: 20,
    fontSize: 16,
    color: "#666",
  },

  infoBox: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#eee",
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 15,
  },

  infoText: {
    fontSize: 15,
    marginBottom: 8,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: 25,
    marginBottom: 10,
  },

  headerRow: {
    flexDirection: "row",
    backgroundColor: "#2563EB",
    padding: 12,
    borderRadius: 8,
    marginBottom: 5,
  },

  headerName: {
    flex: 1,
    color: "#fff",
    fontWeight: "700",
  },

  headerScore: {
    width: 80,
    color: "#fff",
    fontWeight: "700",
    textAlign: "center",
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  studentContainer: {
    flex: 1,
  },

  studentName: {
    fontSize: 16,
    fontWeight: "600",
  },

  studentId: {
    marginTop: 4,
    fontSize: 13,
    color: "#777",
  },

  score: {
    width: 80,
    textAlign: "center",
    fontSize: 16,
    fontWeight: "700",
    color: "#2563EB",
  },

  empty: {
    marginTop: 20,
    textAlign: "center",
    color: "#666",
    fontSize: 15,
  },
});
