import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Question, questions } from "../data/questions_x";

export default function Quiz() {
  const [index, setIndex] = useState(0);
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  let q: Question = { question: "", words: [], correct: [] };

  if (index < questions.length) {
    q = questions[index];
  }
  // Sanat joita ei ole vielä valittu (näytetään nappuloina)
  const availableWords = q.words.filter(w => !selectedWords.includes(w));

  const handleSelect = (word: string) => {
    setSelectedWords(prev => [...prev, word]);
  };
  
  const handleRemove = (word: string) => {
    setSelectedWords(prev => prev.filter(w => w !== word));
  };

  const checkAnswer = () => {
    const isCorrect =
      JSON.stringify(selectedWords) === JSON.stringify(q.correct);

    if (isCorrect) {
      alert("Oikein!");
    } else {
      alert("Väärin.\nOikea vastaus:\n" + q.correct.join(" "));
    }

    // Uusi tehtävä
    setSelectedWords([]);
    setIndex(prev => prev + 1);
  };

  // Peli päättyy
  if (index >= questions.length) {
    return (
      <View style={{ padding: 20 }}>
        <Text>Peli päättyi!</Text>
        <Text>Kiitos pelaamisesta</Text>
      </View>
    );
  }

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>{q.question}</Text>

      {/* Valittu lause */}
      <View
        style={{
          minHeight: 60,
          padding: 10,
          marginBottom: 20,
          backgroundColor: "#fafafa",
          borderRadius: 8,
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 8,
        }}
      >
        {selectedWords.map((w, i) => (
          <Pressable
            key={i}
            onPress={() => handleRemove(w)}
            style={{
              backgroundColor: "#d0ebff",
              paddingVertical: 6,
              paddingHorizontal: 10,
              borderRadius: 6,
            }}
          >
            <Text>{w}</Text>
          </Pressable>
        ))}
      </View>

      {/* Valittavissa olevat sanat */}
      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 8,
        }}
      >
        {availableWords.map((w, i) => (
          <Pressable
            key={i}
            onPress={() => handleSelect(w)}
            style={{
              backgroundColor: "#eee",
              paddingVertical: 8,
              paddingHorizontal: 12,
              borderRadius: 6,
              marginBottom: 8,
            }}
          >
            <Text>{w}</Text>
          </Pressable>
        ))}
      </View>

      {/* Tarkista-nappi */}
      {selectedWords.length === q.words.length && (
        <Pressable
          onPress={checkAnswer}
          style={{
            backgroundColor: "#4caf50",
            marginTop: 30,
            paddingVertical: 12,
            borderRadius: 6,
          }}
        >
          <Text style={{ color: "white", textAlign: "center", fontSize: 18 }}>
            Tarkista
          </Text>
        </Pressable>
      )}
    </View>
  );
}
