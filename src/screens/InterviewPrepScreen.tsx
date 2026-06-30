import React, { useState } from "react";
import {
  ScrollView,
  Text,
  View,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useSelector } from "react-redux";
import { RootState } from "../store/store";

export default function InterviewPrepScreen() {
  const analysis = useSelector(
    (state: RootState) => state.analysis.data
  );

  const [expanded, setExpanded] =
    useState<number | null>(null);

  if (!analysis) return null;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        Interview Prep
      </Text>

      {analysis.interviewQuestions.map(
        (item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.card}
            onPress={() =>
              setExpanded(
                expanded === index
                  ? null
                  : index
              )
            }
          >
            <Text style={styles.question}>
              {item.question}
            </Text>

            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {item.difficulty}
              </Text>
            </View>

            {expanded === index && (
              <Text style={styles.answer}>
                {item.suggestedAnswer}
              </Text>
            )}
          </TouchableOpacity>
        )
      )}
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

  question: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "600",
  },

  badge: {
    marginTop: 12,
    alignSelf: "flex-start",
    backgroundColor: "#7C3AED",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  badgeText: {
    color: "#FFF",
  },

  answer: {
    marginTop: 16,
    color: "#A1A1AA",
    lineHeight: 22,
  },
});