import { Link } from "expo-router";
import { View } from "react-native";

export default function Index() {
  return (
    <View>
      <Link href="/herran-siunaus">
        Aloita peli
      </Link>
    </View>
  );
}
