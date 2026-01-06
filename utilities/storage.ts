import { TOptions } from "@/store/options-store";
import AsyncStorage from "@react-native-async-storage/async-storage";

const SettingsItems = "settings";

export const store = {
  settings: async (settings: TOptions) => {
    const settingsInString = JSON.stringify(settings);
    await AsyncStorage.setItem(SettingsItems, settingsInString);
  },
};

export const getStored = {
  settings: async () => {
    const settingsInString = await AsyncStorage.getItem(SettingsItems) || 'null';
    return JSON.parse(settingsInString) as TOptions
  },
};
