// Määritellään tyyppi
export interface Question {
  question: string;
  words: string[];
  correct: string[];
}

// Tietotaulukko käyttäen tyyppiä
export const questions: Question[] = [
  {
    question: "Järjestä Isä meidän -rukouksen alku:",
    words: ["Isä", "meidän", "joka", "olet", "taivaissa"],
    correct: ["Isä", "meidän", "joka", "olet", "taivaissa"]
  },
  {
    question: "Isä meidän -rukous jatkuu:",
    words: ["pyhitetty", "olkoon", "sinun", "nimesi"],
    correct: ["pyhitetty", "olkoon", "sinun", "nimesi"]
  },
  {
    question: "Järjestä uskontunnustuksen alku:",
    words: ["Minä", "uskon", "Jumalaan",],
    correct: ["Minä", "uskon", "Jumalaan",]
  }
];
