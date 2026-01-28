import { Redirect } from "expo-router";
import { View } from "react-native";

const Index = () => {
  return (
    <View className="flex justify-center items-center">
      <Redirect href="/sign-in" />
    </View>
  );
};

export default Index;
