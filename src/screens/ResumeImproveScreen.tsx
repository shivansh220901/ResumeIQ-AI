import React from "react";
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import * as Clipboard from "expo-clipboard";
import { useSelector } from "react-redux";
import { RootState } from "../store/store";

export default function ResumeImproveScreen() {
  const analysis = useSelector(
    (state: RootState) => state.analysis.data
  );

  if (!analysis) return null;

  const copyText = async (
    text: string
  ) => {
    await Clipboard.setStringAsync(text);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        Resume Improvements
      </Text>

      <View style={styles.card}>
        <Text style={styles.heading}>
          Suggested Headline
        </Text>

        <Text style={styles.content}>
          {analysis.suggestedHeadline}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            copyText(
              analysis.suggestedHeadline
            )
          }
        >
          <Text style={styles.buttonText}>
            Copy
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>
          Improved Summary
        </Text>

        <Text style={styles.content}>
          {analysis.improvedSummary}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            copyText(
              analysis.improvedSummary
            )
          }
        >
          <Text style={styles.buttonText}>
            Copy
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>
          Priority Improvements
        </Text>

        {analysis.priorityImprovements.map(
          item => (
            <Text
              key={item}
              style={styles.list}
            >
              • {item}
            </Text>
          )
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0A0A",
    padding: 20,
  },

  title: {
    color: "#FFF",
    fontSize: 32,
    fontWeight: "800",
    marginTop: 60,
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#141417",
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
  },

  heading: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },

  content: {
    color: "#D4D4D8",
    lineHeight: 24,
  },

  button: {
    backgroundColor: "#7C3AED",
    marginTop: 16,
    padding: 12,
    borderRadius: 12,
  },

  buttonText: {
    color: "#FFF",
    textAlign: "center",
    fontWeight: "600",
  },

  list: {
    color: "#D4D4D8",
    marginBottom: 8,
  },
});