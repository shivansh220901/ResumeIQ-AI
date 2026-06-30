import React, {
    useCallback,
    useState,
  } from "react";
  
  import {
    View,
    Text,
    FlatList,
    StyleSheet,
    TouchableOpacity,
  } from "react-native";
  
  import {
    useFocusEffect,
    useNavigation,
  } from "@react-navigation/native";
  
  import { useDispatch } from "react-redux";
  
  import {
    AnalysisHistoryItem,
    StorageService,
  } from "../services/StorageService";
  
  import { setAnalysis } from "../store/analysisSlice";
  
  export default function HistoryScreen() {
    const navigation = useNavigation<any>();
    const dispatch = useDispatch();
  
    const [history, setHistory] = useState<
      AnalysisHistoryItem[]
    >([]);
  
    const loadHistory = async () => {
      const data =
        await StorageService.getAnalysisHistory();
  
      setHistory(data);
    };
  
    useFocusEffect(
      useCallback(() => {
        loadHistory();
      }, [])
    );
  
    const renderItem = ({
      item,
    }: {
      item: AnalysisHistoryItem;
    }) => {
      return (
        <TouchableOpacity
          style={styles.card}
          onPress={() => {
            dispatch(
              setAnalysis(item.analysis)
            );
  
            navigation.navigate(
              "Analysis"
            );
          }}
        >
          <Text style={styles.fileName}>
            {item.fileName}
          </Text>
  
          <Text style={styles.score}>
            ATS Score: {item.atsScore}
          </Text>
  
          <Text style={styles.date}>
            {new Date(
              item.uploadedAt
            ).toLocaleString()}
          </Text>
        </TouchableOpacity>
      );
    };
  
    return (
      <View style={styles.container}>
        <Text style={styles.title}>
          Analysis History
        </Text>
  
        <FlatList
          data={history}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={
            false
          }
          ListEmptyComponent={
            <View
              style={styles.emptyContainer}
            >
              <Text style={styles.emptyText}>
                No Analysis Found
              </Text>
            </View>
          }
        />
      </View>
    );
  }
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#0A0A0A",
      padding: 20,
    },
  
    title: {
      color: "#FFFFFF",
      fontSize: 32,
      fontWeight: "800",
      marginTop: 60,
      marginBottom: 24,
    },
  
    card: {
      backgroundColor: "#141417",
      borderRadius: 20,
      padding: 18,
      marginBottom: 14,
      borderWidth: 1,
      borderColor:
        "rgba(255,255,255,0.05)",
    },
  
    fileName: {
      color: "#FFFFFF",
      fontSize: 16,
      fontWeight: "700",
    },
  
    score: {
      color: "#7C3AED",
      marginTop: 8,
      fontWeight: "600",
    },
  
    date: {
      color: "#A1A1AA",
      marginTop: 8,
      fontSize: 13,
    },
  
    emptyContainer: {
      marginTop: 120,
      alignItems: "center",
    },
  
    emptyText: {
      color: "#A1A1AA",
      fontSize: 16,
    },
  });