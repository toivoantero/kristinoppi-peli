import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { katkelmat } from "../data/tekstit";

export default function PrayerGame() {
  const correctOrder = katkelmat;
  const [progress, setProgress] = useState<number[]>([]); // talletetaan id:t

  const handlePress = (id: number, word: string) => {
    const nextIndex = progress.length;
    const expectedWord = correctOrder[nextIndex].word;

    // hyväksytään mikä tahansa sana, jonka arvo vastaa odotettua
    if (word === expectedWord) {
      setProgress(prev => [...prev, id]); // talletetaan juuri painettu id
    }
  };

  const isFinished = progress.length === correctOrder.length;

  return (
    <ScrollView style={{ padding: 20 }}>
      {/* Yläosan kertynyt teksti */}
      <View
        style={{
          minHeight: 120,
          padding: 10,
          marginBottom: 25,
          backgroundColor: "#fafafa",
          borderRadius: 10,
          flexWrap: "wrap",
          flexDirection: "row",
          gap: 8,
        }}
      >
        {progress.map((id, i) => {
          const word = correctOrder.find(item => item.id === id)?.word;

          return (
            <View
              key={i}
              style={{
                backgroundColor: "#d0ebff",
                paddingVertical: 1,
                paddingHorizontal: 1,
                borderRadius: 1,
              }}
            >
              <Text style={{ fontSize: 12 }}>{word}</Text>
            </View>
          );
        })}
      </View>

      {/* Valmiina */}
      {isFinished && (
        <Text style={{ fontSize: 20, color: "green", marginBottom: 20 }}>
          ✔ Rukous valmis!
        </Text>
      )}

      {/* Klikattavat sanat */}
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
        {katkelmat.map(({ id, word }) => {
          const alreadySelected = progress.includes(id);

          return (
            <Pressable
              key={id}
              onPress={() => handlePress(id, word)}
              disabled={alreadySelected}
              style={{
                backgroundColor: alreadySelected ? "#ccc" : "#eee",
                paddingVertical: 8,
                paddingHorizontal: 12,
                borderRadius: 6,
                marginBottom: 8,
                opacity: alreadySelected ? 0.5 : 1,
              }}
            >
              <Text>{word}</Text>
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}
