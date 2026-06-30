import React, { useState } from "react";
import {
  ScrollView,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useDispatch } from "react-redux";
import { useNavigation } from "@react-navigation/native";

import { useUploadResume } from "../hooks/useUploadResume";
import { setAnalysis } from "../store/analysisSlice";
import { analyzeResumeWithGemini } from "../services/GeminiService";
import { demoResume } from "../utils/demoResume";
import { StorageService } from "../services/StorageService";
import LoadingOverlay from "../components/LoadingOverlay";

export default function UploadScreen() {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();

  const { pickResume } = useUploadResume();

  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    try {
      const file = await pickResume();

      if (!file) {
        return;
      }

      setFileName(file.name);
    } catch (error) {
      Alert.alert(
        "Upload Failed",
        "Unable to upload resume."
      );
    }
  };

  const handleAnalyze = async () => {
    if (!fileName) {
      Alert.alert(
        "Resume Required",
        "Please upload a resume first."
      );
      return;
    }

    try {
      setLoading(true);

      const analysis =
        await analyzeResumeWithGemini(
          demoResume
        );

      await StorageService.saveAnalysis({
        id: Date.now().toString(),
        fileName,
        uploadedAt: new Date().toISOString(),
        atsScore: analysis.atsScore,
        analysis,
      });

      dispatch(setAnalysis(analysis));

      navigation.navigate("Analysis");
    } catch (error: any) {
      console.log("ANALYSIS ERROR", error);

      Alert.alert(
        "Analysis Failed",
        error?.message ||
          "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <ScrollView
        style={styles.container}
        contentContainerStyle={
          styles.contentContainer
        }
        showsVerticalScrollIndicator={
          false
        }
      >
        <Text style={styles.title}>
          Upload Resume
        </Text>

        <Text style={styles.subtitle}>
          Upload your resume and get
          AI-powered ATS analysis,
          keyword recommendations and
          interview preparation
          insights.
        </Text>

        <TouchableOpacity
          style={styles.uploadCard}
          onPress={handleUpload}
          activeOpacity={0.8}
        >
          <Text style={styles.icon}>
            📄
          </Text>

          <Text style={styles.uploadTitle}>
            Select Resume PDF
          </Text>

          <Text
            style={
              styles.uploadDescription
            }
          >
            PDF only • Max 5 MB
          </Text>
        </TouchableOpacity>

        {fileName ? (
          <TouchableOpacity
            style={styles.fileCard}
            onPress={handleUpload}
          >
            <Text style={styles.fileLabel}>
              Uploaded Resume
            </Text>

            <Text style={styles.fileName}>
              {fileName}
            </Text>
          </TouchableOpacity>
        ) : null}

        <TouchableOpacity
          style={[
            styles.analyzeButton,
            !fileName &&
              styles.disabledButton,
          ]}
          disabled={!fileName || loading}
          onPress={handleAnalyze}
        >
          <Text style={styles.buttonText}>
            Analyze Resume
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
  style={styles.secondaryButton}
  onPress={() => navigation.navigate("History")}
>
  <Text style={styles.secondaryButtonText}>
    View Analysis History
  </Text>
</TouchableOpacity>

<TouchableOpacity
  style={styles.secondaryButton}
  onPress={() => navigation.navigate("Settings")}
>
  <Text style={styles.secondaryButtonText}>
    Settings
  </Text>
</TouchableOpacity>
      </ScrollView>

      {loading && <LoadingOverlay />}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0A0A",
  },

  contentContainer: {
    paddingHorizontal: 24,
    paddingTop: 80,
    paddingBottom: 40,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "800",
  },

  subtitle: {
    color: "#A1A1AA",
    fontSize: 16,
    lineHeight: 24,
    marginTop: 12,
    marginBottom: 30,
  },

  uploadCard: {
    height: 240,
    borderRadius: 28,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: "#7C3AED",
    backgroundColor:
      "rgba(124,58,237,0.08)",
    justifyContent: "center",
    alignItems: "center",
  },

  icon: {
    fontSize: 52,
    marginBottom: 16,
  },

  uploadTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
  },

  uploadDescription: {
    color: "#A1A1AA",
    marginTop: 10,
    fontSize: 14,
  },

  fileCard: {
    marginTop: 24,
    backgroundColor: "#141417",
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor:
      "rgba(255,255,255,0.05)",
  },

  fileLabel: {
    color: "#71717A",
    fontSize: 12,
    marginBottom: 8,
  },

  fileName: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },

  analyzeButton: {
    marginTop: 28,
    height: 58,
    borderRadius: 18,
    backgroundColor: "#7C3AED",
    justifyContent: "center",
    alignItems: "center",
  },

  disabledButton: {
    opacity: 0.5,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  secondaryButton: {
    marginTop: 14,
    height: 52,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#2A2A2E",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#141417",
  },
  
  secondaryButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },
});