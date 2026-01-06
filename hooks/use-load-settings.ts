import { getStored } from "@/utilities/storage";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { useOptionsStore } from "../store/options-store";

export const useLoadSetting = () => {
  const router = useRouter();
  const optionStore = useOptionsStore();

  useEffect(() => {
    getStored
      .settings()
      .then((settings) => {
        if (settings) {
          optionStore.setState(
            settings.volume,
            settings.level,
            settings.vibrateOnLose
          );
        }
      })
      .finally(() => {
        router.replace("/home");
      });
  }, [optionStore, router]);
};
