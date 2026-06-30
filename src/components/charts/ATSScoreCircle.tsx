import React from "react";
import { View, Text } from "react-native";
import { AnimatedCircularProgress } from "react-native-circular-progress";

interface Props {
  score: number;
}

export default function ATSScoreCircle({
  score,
}: Props) {
  return (
    <View
      style={{
        alignItems: "center",
      }}
    >
      <AnimatedCircularProgress
        size={180}
        width={14}
        fill={score}
        tintColor="#7C3AED"
        backgroundColor="#1F1F23"
        rotation={0}
        duration={1500}
      >
        {() => (
          <View
            style={{
              alignItems: "center",
            }}
          >
            <Text
              style={{
                color: "white",
                fontSize: 42,
                fontWeight: "800",
              }}
            >
              {score}
            </Text>

            <Text
              style={{
                color: "#A1A1AA",
              }}
            >
              ATS Score
            </Text>
          </View>
        )}
      </AnimatedCircularProgress>
    </View>
  );
}