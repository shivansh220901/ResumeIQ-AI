import React from "react";
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";

import { RootState } from "../store/store";
import ATSScoreCircle from "../components/charts/ATSScoreCircle";
import GlassCard from "../components/GlassCard";

export default function AnalysisScreen() {
  const navigation = useNavigation<any>();

  const analysis = useSelector(
    (state: RootState) => state.analysis.data
  );

  if (!analysis) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>
          No analysis available
        </Text>
      </View>
    );
  }

  const grade =
    analysis.atsScore >= 85
      ? "A"
      : analysis.atsScore >= 70
      ? "B"
      : "C";

  const health =
    analysis.atsScore >= 85
      ? "Excellent"
      : analysis.atsScore >= 70
      ? "Good"
      : "Needs Work";

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.header}>
        Resume Analysis
      </Text>

      <View style={styles.scoreContainer}>
        <ATSScoreCircle
          score={analysis.atsScore}
        />
      </View>

      <GlassCard>
        <Text style={styles.cardLabel}>
          Resume Grade
        </Text>

        <Text style={styles.cardValue}>
          {grade}
        </Text>

        <Text style={styles.health}>
          {health}
        </Text>
      </GlassCard>

      <View style={styles.spacing} />

      <GlassCard>
        <Text style={styles.cardLabel}>
          Interview Readiness
        </Text>

        <Text style={styles.cardValue}>
          {analysis.interviewReadiness}%
        </Text>
      </GlassCard>

      <View style={styles.spacing} />

      <GlassCard>
        <Text style={styles.sectionTitle}>
          Strengths
        </Text>

        {analysis.strengths.map(item => (
          <Text
            key={item}
            style={styles.listItem}
          >
            • {item}
          </Text>
        ))}
      </GlassCard>

      <View style={styles.spacing} />

      <GlassCard>
        <Text style={styles.sectionTitle}>
          Weaknesses
        </Text>

        {analysis.weaknesses.map(item => (
          <Text
            key={item}
            style={styles.listItem}
          >
            • {item}
          </Text>
        ))}
      </GlassCard>

      <View style={styles.spacing} />

      <GlassCard>
        <Text style={styles.sectionTitle}>
          Missing Skills
        </Text>

        {analysis.missingSkills.map(item => (
          <Text
            key={item}
            style={styles.listItem}
          >
            • {item}
          </Text>
        ))}
      </GlassCard>

      <View style={styles.spacing} />

      <GlassCard>
        <Text style={styles.sectionTitle}>
          Missing Keywords
        </Text>

        {analysis.missingKeywords.map(
          item => (
            <Text
              key={item}
              style={styles.listItem}
            >
              • {item}
            </Text>
          )
        )}
      </GlassCard>

      <View style={styles.spacing} />

      <TouchableOpacity
        style={styles.actionButton}
        onPress={() =>
          navigation.navigate(
            "ResumeImprove"
          )
        }
      >
        <Text style={styles.actionText}>
          Improve Resume →
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.actionButton}
        onPress={() =>
          navigation.navigate(
            "InterviewPrep"
          )
        }
      >
        <Text style={styles.actionText}>
          Prepare Interview →
        </Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0A0A",
    paddingHorizontal: 20,
  },

  header: {
    color: "#FFFFFF",
    fontSize: 32,
    fontWeight: "800",
    marginTop: 70,
    marginBottom: 24,
  },

  scoreContainer: {
    alignItems: "center",
    marginBottom: 24,
  },

  cardLabel: {
    color: "#A1A1AA",
    fontSize: 14,
  },

  cardValue: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "700",
    marginTop: 8,
  },

  health: {
    color: "#10B981",
    marginTop: 6,
    fontWeight: "600",
  },

  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 14,
  },

  listItem: {
    color: "#D4D4D8",
    marginBottom: 10,
    lineHeight: 22,
  },

  spacing: {
    height: 16,
  },

  actionButton: {
    backgroundColor: "#7C3AED",
    padding: 18,
    borderRadius: 18,
    marginTop: 12,
  },

  actionText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "700",
    fontSize: 16,
  },

  emptyContainer: {
    flex: 1,
    backgroundColor: "#0A0A0A",
    justifyContent: "center",
    alignItems: "center",
  },

  emptyText: {
    color: "#FFFFFF",
    fontSize: 18,
  },
});