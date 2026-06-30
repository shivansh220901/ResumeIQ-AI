import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import UploadScreen from "../screens/UploadScreen";
import AnalysisScreen from "../screens/AnalysisScreen";
import InterviewPrepScreen from "../screens/InterviewPrepScreen";
import ResumeImproveScreen from "../screens/ResumeImproveScreen";
import HistoryScreen from "../screens/HistoryScreen";
import SettingsScreen from "../screens/SettingsScreen";

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
        />

        <Stack.Screen
          name="Upload"
          component={UploadScreen}
        />

        <Stack.Screen
          name="Analysis"
          component={AnalysisScreen}
        />
        <Stack.Screen
  name="InterviewPrep"
  component={InterviewPrepScreen}
/>

<Stack.Screen
  name="ResumeImprove"
  component={ResumeImproveScreen}
/>
<Stack.Screen
  name="History"
  component={HistoryScreen}
/>

<Stack.Screen
  name="Settings"
  component={SettingsScreen}
/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}