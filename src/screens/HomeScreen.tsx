import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
  } from "react-native";
  
  import GradientButton from "../components/GradientButton";
  
  import { Colors } from "../constants/colors";
  
  export default function HomeScreen({
    navigation,
  }: any) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.hero}>
          <Text style={styles.logo}>
            ResumeIQ AI
          </Text>
  
          <Text style={styles.subtitle}>
            AI Powered Resume Analysis
          </Text>
  
          <GradientButton
            title="Upload Resume"
            onPress={() =>
              navigation.navigate("Upload")
            }
          />
        </View>
      </SafeAreaView>
    );
  }
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.background,
      padding: 20,
    },
  
    hero: {
      flex: 1,
      justifyContent: "center",
    },
  
    logo: {
      color: "white",
      fontSize: 34,
      fontWeight: "800",
      marginBottom: 10,
    },
  
    subtitle: {
      color: Colors.gray,
      marginBottom: 30,
      fontSize: 16,
    },
  });