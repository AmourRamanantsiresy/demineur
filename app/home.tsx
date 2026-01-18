import bombImage from "@/assets/images/bomb.png";
import { RedirectButton } from "@/components/redirect-button";
import { useGameStateStore } from "@/store/game-state-store";
import { homeStyle } from "@/styles/home-styles";
import { sqliteUtilities } from "@/utilities/sqlite-utilities";
import { useRouter } from "expo-router";
import { Image, Text, View } from "react-native";

const Home = () => {
  const { setGameState, reset } = useGameStateStore();
  const router = useRouter();

  // reset game state before new game
  const handleNewGame = () => {
    reset();
    sqliteUtilities.reset().then(() => router.push("/game"));
  };

  // load the saved state only when the user click on the continue button
  const handleContinue = () => {
    sqliteUtilities.loadGameState().then((gs) => {
      setGameState(gs);
      router.push("/game");
    });
  };

  return (
    <View>
      <View style={homeStyle.logoContainer}>
        <Image style={homeStyle.logo} source={bombImage} />
      </View>
      <View style={homeStyle.titleContainer}>
        <Text style={homeStyle.title}>DÉMINEUR - HEI</Text>
      </View>
      <View style={homeStyle.buttonContainer}>
        <RedirectButton onPress={handleNewGame} title="Nouveau jeu" />
        <RedirectButton onPress={handleContinue} title="Continuer le jeu" />
        <RedirectButton href="/options" title="Options" />
        <RedirectButton href="/help" title="Aide" />
      </View>
    </View>
  );
};

export default Home;
