import { NavigationContainer } from "@react-navigation/native";
import TabsNavigator from "./src/navigation/TabNavigator";
import "./global.css";
import "./src/i18n";

export default function App() {
  return (
    <NavigationContainer>
      <TabsNavigator />
    </NavigationContainer>
  );
}