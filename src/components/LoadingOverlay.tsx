import {
    View,
    ActivityIndicator,
    Text,
  } from "react-native";
  
  export default function LoadingOverlay() {
    return (
      <View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor:
            "rgba(0,0,0,0.8)",
        }}
      >
        <ActivityIndicator
          size="large"
          color="#7C3AED"
        />
  
        <Text
          style={{
            color: "white",
            marginTop: 16,
          }}
        >
          AI is analyzing your resume...
        </Text>
      </View>
    );
  }