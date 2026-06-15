// Modules
export const modules = [
  { id: 1, name: "Algorithmik", filiereId: [1,2] },
  { id: 2, name: "Französisch", filiereId: [1,2] },
  { id: 3, name: "Architektur", filiereId: [3,4] },
  { id: 4, name: "Englisch", filiereId: [3,4] }
];

// Cours (each course links to a module by moduleId)
export const cours = [
  { id: 1, moduleId: 1, title: "Kapitel 1: Einführung in die Algorithmik" },
  { id: 2, moduleId: 1, title: "Kapitel 2: Variablen und Typen" },
  { id: 3, moduleId: 1, title: "Kapitel 3: Kontrollstrukturen" },

  { id: 4, moduleId: 2, title: "Kapitel 1: Grundlegende Grammatik" },
  { id: 5, moduleId: 2, title: "Kapitel 2: Konjugation" },

  { id: 6, moduleId: 3, title: "Kapitel 1: Einführung in die Architektur" },
  { id: 7, moduleId: 3, title: "Kapitel 2: Hardwarekomponenten" }
];

// Quizzs (each quizz links to a module by moduleId)
export const quizzs = [
  {
    id: 1,
    moduleId: 1,
    title: "Quiz Algorithmik - Kapitel 1",
    questions: [
      {
        question: "Was ist ein Algorithmus?",
        choices: [
          "Eine Programmiersprache",
          "Eine Abfolge von Anweisungen zur Lösung eines Problems",
          "Ein Computer",
          "Ein Variablentyp"
        ],
        answer: 1
      },
      {
        question: "Welches Symbol verwendet man für die Zuweisung in Pseudocode?",
        choices: [
          "=",
          "<-",
          "==",
          ":="
        ],
        answer: 1
      }
    ]
  },
  {
    id: 2,
    moduleId: 2,
    title: "Quiz Französisch - Kapitel 1",
    questions: [
      {
        question: "Was ist das Subjekt im Satz: 'Die Katze schläft'?",
        choices: [
          "Katze",
          "schläft",
          "Die Katze",
          "Die"
        ],
        answer: 2
      },
      {
        question: "Was ist das Verb im Satz: 'Marie liest ein Buch'?",
        choices: [
          "Marie",
          "liest",
          "ein Buch",
          "Buch"
        ],
        answer: 1
      }
    ]
  },
  {
    id: 3,
    moduleId: 3,
    title: "Quiz Architektur - Kapitel 1",
    questions: [
      {
        question: "Was ist ein Prozessor?",
        choices: [
          "Ein Eingabegerät",
          "Das Gehirn des Computers",
          "Eine Software",
          "Ein Speicher"
        ],
        answer: 1
      },
      {
        question: "Welche Komponente speichert Daten temporär?",
        choices: [
          "Festplatte",
          "RAM",
          "Grafikkarte",
          "Prozessor"
        ],
        answer: 1
      }
    ]
  }
];


// Calendrier des cours dans la semaine (module = id du module)
export const calendrier = [
  {
    day: "Montag",
    courses: [
      { heure: "08:00 - 10:00", module: 1, salle: "A1" },
      { heure: "10:15 - 12:15", module: 2, salle: "B2" } 
    ]
  },
  {
    day: "Dienstag",
    courses: [
      { heure: "09:00 - 11:00", module: 4, salle: "C3" } 
    ]
  },
  {
    day: "Mittwoch",
    courses: [
      { heure: "08:00 - 10:00", module: 1, salle: "A1" }, 
      { heure: "13:00 - 15:00", module: 2, salle: "B2" }  
    ]
  },
  {
    day: "Donnerstag",
    courses: [
      { heure: "10:00 - 12:00", module: 3, salle: "C3" } 
    ]
  },
  {
    day: "Freitag",
    courses: [
      { heure: "08:00 - 10:00", module: 1, salle: "A1" }
    ]
  }
];

export const calendrier2 = [
  {
    day: "Montag",
    courses: [
      { heure: "18:00 - 20:00", module: 1, salle: "A1" },
      { heure: "20:15 - 21:30", module: 2, salle: "B2" } 
    ]
  },
  {
    day: "Dienstag",
    courses: [
      { heure: "18:00 - 20:00", module: 4, salle: "C3" } 
    ]
  },
  {
    day: "Mittwoch",
    courses: [
      { heure: "18:00 - 20:00", module: 1, salle: "A1" }, 
      { heure: "20:15 - 21:30", module: 2, salle: "B2" }  
    ]
  },
  {
    day: "Donnerstag",
    courses: [
      { heure: "20:15 - 21:30", module: 3, salle: "C3" } 
    ]
  },
  {
    day: "Freitag",
    courses: [
      { heure: "18:00 - 20:00", module: 1, salle: "A1" }
    ]
  }
];


// Annoncements
export const annoncements = [
  {
    id: 1,
    message: "Willkommen auf der E-SAGIM Plattform!",
    author: 1, // ID de l'utilisateur (admin)
    date: "2024-06-24"
  },
  {
    id: 2,
    message: "Der Algorithmik-Kurs beginnt am Montag um 8 Uhr in Raum A1.",
    author: 0, // ID de l'utilisateur (prof)
    date: "2024-06-23"
  },
  {
    id: 3,
    message: "Vergessen Sie nicht, für das Französisch-Quiz am Mittwoch zu lernen.",
    author: 0,
    date: "2024-06-22"
  }
];

// Utilisateur Etudiant
export const etudiant = {
  id: 1,
  codeAppogee: "E12345678",
  nom: "Souiba",
  prenom: "Mohammed",
  image: "img/user.jpg",
  email: "souiba.mohammed@example.com",
  telephone: "+213600000000",
  motPasse: "motdepasse123",
  role: "etudiant",
  img: "../src/img/user.jpg",
  filiereId: 1
};
export const etudiant2 = {
  id: 2,
  codeAppogee: "E12345679",
  nom: "banel",
  prenom: "Mohammed",
  image: "img/user.jpg",
  email: "souiba.mohammed@example.com",
  telephone: "+213600000000",
  motPasse: "motdepasse123",
  role: "etudiant",
  img: "../src/img/user.jpg",
  filiereId: 2
};
export const etudiant3 = {
  id: 3,
  codeAppogee: "E1234567899",
  nom: "Souiba",
  prenom: "Ahmed",
  image: "img/user.jpg",
  email: "souiba.mohammed@example.com",
  telephone: "+213600000000",
  motPasse: "motdepasse123",
  role: "etudiant",
  img: "../src/img/user.jpg",
  filiereId: 4
};



// Utilisateur Prof
export const prof = {
  id: 1,
  codeProf: "P12345678",
  nom: "El Amri",
  prenom: "Ahmed",
  image: "../src/img/user.jpg",
  email: "ahmed.amri@example.com",
  telephone: "+213600000000",
  motPasse: "motdepasse123",
  role: "prof",
  img: "../src/img/user.jpg",
  modules: [1, 3],
  filieres: [1, 2]
};
export const prof2 = {
  id: 2,
  codeProf: "P123456878",
  nom: "El Amri",
  prenom: "Fatima",
  image: "../src/img/user.jpg",
  email: "ahmed.amri@example.com",
  telephone: "+213600000000",
  motPasse: "motdepasse123",
  role: "prof",
  img: "../src/img/user.jpg",
  modules: [2, 4]
};

// Utilisateur Admin
export const admin = {
  id: 1,
  codeAdmin: "A12345678",
  nom: "Nakkach",
  prenom: "Saida",
  image: "img/user.jpg",
  email: "Nakkach.saida@example.com",
  telephone: "+213600000000",
  motPasse: "motdepasse123",
  role: "admin",
  img: "../src/img/user.jpg"
};



export const studentsResults = [
  { quizzId: 1, studentName: "Ali", score: 8 },
  { quizzId: 1, studentName: "Sara", score: 10 },
  { quizzId: 2, studentName: "Yasmine", score: 7 }
];

export const users = [
  {
    id: 0,
    user: prof
  },
  {
    id: 1,
    user: admin
  },
  {
    id: 2,
    user: etudiant
  },
  {
    id: 3,
    user: etudiant2
  },
  {
    id: 3,
    user: etudiant3
  },
  {
    id: 4,
    user: prof2
  }
];


export const filieres = [
  { id: 1, name: "TSDI1-JOUR", idCalendrier: 1 },
  { id: 2, name: "TSDI1-SOIR",idCalendrier: 2 },
  { id: 3, name: "TSDI2-JOUR", idCalendrier: 1 },
  { id: 4, name: "TSDI2-SOIR", idCalendrier: 2 }
];


const calendriers = [{
  id: 1,
  name: "Kalender TSDI1-JOUR",
  courses: calendrier
}, {
  id: 2,
  name: "Kalender TSDI1-SOIR",
  courses: calendrier2
}]