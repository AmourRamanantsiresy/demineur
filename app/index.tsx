import { useLoadSetting } from "@/hooks/use-load-settings";
import { Text, View } from "react-native";

const Index = () => {
  useLoadSetting();

  return (
    <View className="flex justify-center items-center">
      <Text>loading ...</Text>
    </View>
  );
};

export default Index;
