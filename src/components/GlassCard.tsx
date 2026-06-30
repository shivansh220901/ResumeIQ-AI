import React from "react";
import { View } from "react-native";

export default function GlassCard({
  children,
}: any) {
  return (
    <View
      style={{
        backgroundColor: "#141417",
        borderRadius: 24,
        padding: 20,
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.05)",
      }}
    >
      {children}
    </View>
  );
}