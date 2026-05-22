import { Flashcard, Quiz, AchievementBadge, UserProfile, MnemonicEntry } from "./types";

export const initialProfile: UserProfile = {
  displayName: "Ayomi",
  totalXp: 350,
  currentStreak: 5,
  longestStreak: 12,
  lastActiveDate: new Date().toISOString()
};

export const initialBadges: AchievementBadge[] = [
  {
    id: "badge1",
    name: "Anatomy Survivor",
    description: "Mastered the sensory & nervous systems flawlessly 🧠",
    icon: "Brain",
    isUnlocked: true,
    unlockedAt: new Date().toISOString()
  },
  {
    id: "badge2",
    name: "Pharmacology Princess",
    description: "Calculated drip rates with 100% accuracy 💊",
    icon: "Pills",
    isUnlocked: true,
    unlockedAt: new Date().toISOString()
  },
  {
    id: "badge3",
    name: "Council Destroyer",
    description: "Scored over 90% on a nursing mock exam 🏆",
    icon: "Flame",
    isUnlocked: false
  },
  {
    id: "badge4",
    name: "Pathology Queen",
    description: "Correctly classified colostomy types and stoma complications 👑",
    icon: "ShieldAlert",
    isUnlocked: false
  },
  {
    id: "badge5",
    name: "Flashcard Addict",
    description: "Slipped through 50 study cards with pure dedication 🔥",
    icon: "Layers",
    isUnlocked: false
  }
];

export const initialMnemonics: MnemonicEntry[] = [
  {
    id: "mn1",
    concept: "Medulla Oblongata function",
    mnemonic: "💡 \"My heart beats because of my medulla!\"",
    explanation: "The medulla oblongata (part of the hindbrain) controls vital autonomic functions: breathing, heart rate, and BP.",
    subject: "Anatomy & Physiology",
    createdAt: new Date().toISOString()
  },
  {
    id: "mn2",
    concept: "Myocardial Infarction priority care",
    mnemonic: "🚑 MONA - Morphine, Oxygen, Nitrates, Aspirin",
    explanation: "The emergency order of care for someone suffering from a heart attack (MI). Airway and circulation first!",
    subject: "Medical-Surgical",
    createdAt: new Date().toISOString()
  },
  {
    id: "mn3",
    concept: "Tuberculosis medicines (RIPE)",
    mnemonic: "🍊 RIPE - Rifampin, Isoniazid, Pyrazinamide, Ethambutol",
    explanation: "Remember Rifampin makes body fluids Orange, Ethambutol causes Eye/Optic neuritis, and Isoniazid causes Neurotoxicity (give B6!).",
    subject: "Pharmacology",
    createdAt: new Date().toISOString()
  },
  {
    id: "mn4",
    concept: "Postpartum Hemorrhage causes (4 Ts)",
    mnemonic: "🔴 4 Ts: Tone, Trauma, Tissue, Thrombin",
    explanation: "Tone (uterine atony is most common!), Trauma (laceration), Tissue (retained placenta), Thrombin (coagulopathy).",
    subject: "Maternal-Child Health",
    createdAt: new Date().toISOString()
  },
  {
    id: "mn5",
    concept: "Triage Priority colors",
    mnemonic: "🚦 Red (Immediate/Life), Yellow (Delayed/Stable), Green (Minor/Walking), Black (Deceased)",
    explanation: "Quick priority sorting in emergency disaster control.",
    subject: "Emergency Nursing",
    createdAt: new Date().toISOString()
  }
];

export const initialFlashcards: Flashcard[] = [
  // Sensory & Nervous System
  {
    id: "fc1",
    front: "Which smooth muscle controls pupil size, and where is it located?",
    back: "The Iris contains smooth muscle (sphincter and dilator pupillae) that adjusts pupil size to control light entry 👁️",
    subject: "Anatomy & Physiology",
    topic: "Sensory System",
    difficulty: "Medium",
    isBookmarked: false
  },
  {
    id: "fc2",
    front: "True or False: The Scala Tragus is a major anatomical structure of the inner ear's cochlea.",
    back: "False! The cochlea holds Scala vestibuli, Scala media, and Scala tympani. The tragus is part of the external ear structure. (Typical trick exam question! 💖)",
    subject: "Anatomy & Physiology",
    topic: "Sensory System",
    difficulty: "Medium",
    isBookmarked: false
  },
  {
    id: "fc3",
    front: "Which bone is the smallest inside the entire human body, and what does it articulate with?",
    back: "The Stapes is the smallest bone! It articulates with the oval window (fenestra vestibuli) to transmit acoustic vibrations to the inner ear 👂✨",
    subject: "Anatomy & Physiology",
    topic: "Sensory System",
    difficulty: "Easy",
    isBookmarked: false
  },
  {
    id: "fc4",
    front: "What is Presbycusis?",
    back: "It is age-related, sensorineural hearing loss, affecting the ability to hear high-frequency sounds.",
    subject: "Anatomy & Physiology",
    topic: "Sensory System",
    difficulty: "Easy",
    isBookmarked: false
  },
  {
    id: "fc5",
    front: "Where is CSF produced, and what is the typical daily volume?",
    back: "CSF is produced by the Choroid Plexus in the brain ventricles, at a rate of approximately 500 mL per day. (Our brain holds a fresh wash daily!)",
    subject: "Anatomy & Physiology",
    topic: "Nervous System",
    difficulty: "Hard",
    isBookmarked: false
  },

  // Cardiovascular & Integumentary
  {
    id: "fc6",
    front: "What is the Frank-Starling Law, and how does it relate to heart failure?",
    back: "Frank-Starling states that increased preload (dilating end-diastolic volume) increases cardiac stroke volume up to a point. In heart failure, cardiac muscles are overstretched, decreasing contractility and stroke volume! 🩺",
    subject: "Medical-Surgical",
    topic: "Cardiovascular System",
    difficulty: "Hard",
    isBookmarked: false
  },
  {
    id: "fc7",
    front: "Is Magnesium primarily involved in cardiac electrical activity?",
    back: "No! Na+, K+, and Ca2+ are the core cardiac action potential ions. Magnesium is important, but NOT primarily involved in cardiac electrical activity.",
    subject: "Medical-Surgical",
    topic: "Cardiovascular System",
    difficulty: "Council Wahala",
    isBookmarked: false
  },
  {
    id: "fc8",
    front: "What protein constitutes the structural backbone of our skin, hair, and nails?",
    back: "Keratin! It is the high-strength structural protein that shields us. (By the way, the Lunula is the white crescent, NOT hair! 💅)",
    subject: "Anatomy & Physiology",
    topic: "Integumentary System",
    difficulty: "Easy",
    isBookmarked: false
  },

  // Gastrointestinal & Diabetes
  {
    id: "fc9",
    front: "What are the characteristics of an Ascending vs Descending Colostomy stoma output?",
    back: "Ascending Colostomy is located in the Right Abdomen and outputs Liquid stool. Descending/Sigmoid is located in the Left Abdomen and outputs Formed stool (more normal) 💩",
    subject: "Medical-Surgical",
    topic: "Gastrointestinal",
    difficulty: "Hard",
    isBookmarked: false
  },
  {
    id: "fc10",
    front: "What represents an emergency priority when inspecting a post-op colostomy stoma?",
    back: "A Black (or dark purple/blue) Stoma indicates ischemia or tissue necrosis. This is a critical medical EMERGENCY! (A swollen stoma is just normal post-op edema) 🚨",
    subject: "Medical-Surgical",
    topic: "Gastrointestinal",
    difficulty: "Council Wahala",
    isBookmarked: false
  },
  {
    id: "fc11",
    front: "What is the peak action time of Intermediate (NPH) Insulin?",
    back: "Intermediate (NPH) Peak is 4 to 12 hours. Onset is 1-2 hours, and duration is 18-24 hours. (Perfect to review before council! 💖)",
    subject: "Pharmacology",
    topic: "Diabetes Management",
    difficulty: "Hard",
    isBookmarked: false
  },
  {
    id: "fc12",
    front: "Order the speed of insulin absorption sites from fastest to slowest.",
    back: "1. Abdomen (fastest!) -> 2. Arm -> 3. Thigh -> 4. Buttocks (slowest). Always rotate to prevent lipodystrophy! 💉",
    subject: "Pharmacology",
    topic: "Diabetes Management",
    difficulty: "Medium",
    isBookmarked: false
  },

  // Psychiatric Nursing & Emergency
  {
    id: "fc13",
    front: "Differentiate Neurosis and Psychosis based on Insight.",
    back: "In Neurosis, insight is Preserved and reality contact is maintained (e.g., OCD, anxiety). In Psychosis, insight and reality contact are completely LOST (e.g., Schizophrenia) 🌸",
    subject: "Psychiatric Nursing",
    topic: "Core Concepts",
    difficulty: "Medium",
    isBookmarked: false
  },
  {
    id: "fc14",
    front: "Which subtype of Schizophrenia has the WORST and BEST prognosis?",
    back: "Paranoid Schizophrenia (mainly hallucinations & delusions) has the BEST prognosis. Disorganized (Hebephrenic) Schizophrenia has the WORST prognosis! 🧠",
    subject: "Psychiatric Nursing",
    topic: "Schizophrenia Subtypes",
    difficulty: "Hard",
    isBookmarked: false
  },
  {
    id: "fc15",
    front: "What is the Glasgow Coma Scale (GCS) score indicating intubation is required?",
    back: "A GCS score of 8 or lower indicates severe brain injury, where the airway is compromised and intubation is indicated! ('Score eight, intubate!' 🚑)",
    subject: "Emergency Nursing",
    topic: "Glasgow Coma Scale",
    difficulty: "Medium",
    isBookmarked: false
  }
];

export const initialQuizzes: Quiz[] = [
  {
    id: "qz1",
    title: "Anatomy & Physiology - Sensations & Brainstem",
    subject: "Anatomy & Physiology",
    isMockExam: false,
    durationMinutes: 10,
    questions: [
      {
        id: "qz1_q1",
        questionText: "Which of the following describes the key function of the medulla oblongata, and what is its romantic memory aid?",
        options: [
          "It regulates hunger and satiety; 'Pancreas feeds the soul'",
          "It controls breathing, heart rate, and blood pressure; 'My heart beats because of my medulla'",
          "It coordinates smooth muscle posture; 'Balance brings beauty'",
          "It manages complex speech and thoughts; 'Love is in the lobe'"
        ],
        correctAnswer: "It controls breathing, heart rate, and blood pressure; 'My heart beats because of my medulla'",
        explanation: "The medulla oblongata (specifically in the hindbrain/brainstem) houses the vital cardiovascular and respiratory centers controlling breathing, pulse, and systemic BP.",
        mnemonicTip: "💖 Keep in mind: 'My heart beats because of my medulla!'"
      },
      {
        id: "qz1_q2",
        questionText: "During a sensory exam, the nurse knows that which cranial nerve is responsible for both hearing and maintaining bodily equilibrium?",
        options: [
          "Cranial Nerve VII (Facial)",
          "Cranial Nerve VI (Abducens)",
          "Cranial Nerve VIII (Vestibulocochlear)",
          "Cranial Nerve IX (Glossopharyngeal)"
        ],
        correctAnswer: "Cranial Nerve VIII (Vestibulocochlear)",
        explanation: "CN VIII is the vestibulocochlear nerve, carrying sensory fibers for hearing (cochlea) and balance (vestibular apparatus).",
        mnemonicTip: "👂 Vestibulo = Balance, Cochlear = Hearing. Together they keep you grounded and listening to sweet affirmations!"
      },
      {
        id: "qz1_q3",
        questionText: "An older adult patient is experiencing sensorineural hearing loss associated with aging. The nurse documents this condition as:",
        options: [
          "Presbyopia",
          "Ototoxicity",
          "Presbycusis",
          "Anacusis"
        ],
        correctAnswer: "Presbycusis",
        explanation: "Presbycusis is age-related progressive, bilateral sensorineural hearing loss. Presbyopia is age-related vision changes (loss of near focusing ability).",
        mnemonicTip: "Hearing loss is 'cusis' (sounds like 'hush-is'), vision loss is 'opia' (optics)!"
      }
    ]
  },
  {
    id: "qz2",
    title: "Medical-Surgical - GI & Diabetes Management",
    subject: "Medical-Surgical",
    isMockExam: false,
    durationMinutes: 15,
    questions: [
      {
        id: "qz2_q1",
        questionText: "A post-op colostomy patient has a stoma that is pale-pink, moderately swollen, and outputs watery liquid. Which character indicates an EMERGENCY requiring immediate surgeon notification?",
        options: [
          "Stool being totally liquid on Post-Op Day 1",
          "The stoma being swollen (edematous)",
          "The stoma appearing dark blue or black in outline",
          "No drainage outputting within the first three hours of transfer"
        ],
        correctAnswer: "The stoma appearing dark blue or black in outline",
        explanation: "A dark blue, purple, or black stoma is the supreme red flag! It indicates ischemia or bowel necrosis. Edema is normal post-op; fluid output starts as liquid before forming (transverse/descending) or stays liquid (ascending colostomy).",
        mnemonicTip: "🚨 Black Stoma = Emergency Necrosis! Call the specialist ASAP, babe!"
      },
      {
        id: "qz2_q2",
        questionText: "According to diagnostic criteria, which of the following fasting plasma glucose level thresholds indicates a confirmed diagnosis of Diabetes Mellitus?",
        options: [
          "A fasting blood glucose of 100 mg/dL on a single occasion",
          "A fasting blood glucose of 126 mg/dL or higher on two separate occasions",
          "A random blood glucose of 140 mg/dL with mild fatigue",
          "A 2-hour postprandial blood glucose of 110 mg/dL"
        ],
        correctAnswer: "A fasting blood glucose of 126 mg/dL or higher on two separate occasions",
        explanation: "Diagnosis is made with key fasting results of >= 126 mg/dL on two occasions. Normal fasting is < 100 mg/dL, and prediabetes is 100 to 125 mg/dL.",
        mnemonicTip: "🍬 Sweet number 126 is the gatekeeper of DM diagnosis!"
      },
      {
        id: "qz2_q3",
        questionText: "A student nurse is administering insulin. Which absorption site provides the fastest rate of insulin absorption, and what is the slowest?",
        options: [
          "Fastest: Abdomen; Slowest: Buttocks",
          "Fastest: Thigh; Slowest: Upper Arm",
          "Fastest: Buttocks; Slowest: Abdomen",
          "Fastest: Upper Arm; Slowest: Thigh"
        ],
        correctAnswer: "Fastest: Abdomen; Slowest: Buttocks",
        explanation: "The abdomen has the fastest and most reliable absorption rate, followed by the upper arm, thigh, and buttocks (which has the slowest rate).",
        mnemonicTip: "🎯 Abdomen represents absolute speed! Protect the tummy, rotate the injection sites!"
      }
    ]
  },
  {
    id: "mock_all",
    title: "Pre-Council Mock Qualifying Exam",
    subject: "All Subjects Mixed",
    isMockExam: true,
    durationMinutes: 45,
    questions: [
      {
        id: "mk_q1",
        questionText: "During multiple trauma triage, what is the absolute first priority in emergency nursing interventions according to the priority setting framework?",
        options: [
          "Immediately apply a tight tourniquet to minor limb bleeding",
          "Establish and secure a patent airway (A of ABCs)",
          "Inspect pupils for signs of intracranial hemorrhage",
          "Suture skin tears around the lower extremities"
        ],
        correctAnswer: "Establish and secure a patent airway (A of ABCs)",
        explanation: "Airway preservation is always the absolute priority in any trauma, emergency triage, or resus scenario (unless catastrophic external hemorrhage requires localized compression first, but in the standard sequence, ABC is king!).",
        mnemonicTip: "🌬️ ABC - Airway first, breathing second, circulation third. Life is breath!"
      },
      {
        id: "mk_q2",
        questionText: "Which subtype of Schizophrenia is clinically annotated as having the absolute worst prognosis under Nigerian & international pre-council syllabus guides?",
        options: [
          "Paranoid Schizophrenia",
          "Catatonic Schizophrenia",
          "Disorganized (Hebephrenic) Schizophrenia",
          "Residual Schizophrenia"
        ],
        correctAnswer: "Disorganized (Hebephrenic) Schizophrenia",
        explanation: "Disorganized (Hebephrenic) Schizophrenia presents with massive cognitive and emotional decline, highly fragmented thoughts, and flat or highly inappropriate affect, contributing to the worst long-term prognosis. Paranoid has the best prognosis due to preserved intellect.",
        mnemonicTip: "🧠 Disorganized = Worst structure, hardest to piece back together."
      },
      {
        id: "mk_q3",
        questionText: "What is the therapeutic ranges for Digoxin, and what apical pulse rate mandates holding the drug in an adult?",
        options: [
          "Therapeutic level: 0.5 - 2.0 ng/mL; Hold if apical pulse is less than 60 beats per minute",
          "Therapeutic level: 2.0 - 5.0 ng/mL; Hold if apical pulse is less than 80 beats per minute",
          "Therapeutic level: 0.1 - 0.5 ng/mL; Hold if apical pulse is greater than 100 beats per minute",
          "Therapeutic level: 5.0 - 10.0 ng/mL; Hold if apical pulse is less than 60 beats per minute"
        ],
        correctAnswer: "Therapeutic level: 0.5 - 2.0 ng/mL; Hold if apical pulse is less than 60 beats per minute",
        explanation: "Digoxin has a narrow therapeutic range (0.5 to 2.0 ng/mL). Toxicity can cause life-threatening arrhythmias, visual halos, and fatigue. Apical pulse must be assessed for 1 full minute prior to dosing; hold if pulse is < 60 bpm in an adult (or < 70 bpm in a child).",
        mnemonicTip: "💊 Check apical heart rate for ONE FULL MINUTE before giving Digoxin!"
      },
      {
        id: "mk_q4",
        questionText: "In burn care triage, a patient presents with airway damage following inhalation of heavy black carbon smoke. Which classification describes this type of injury?",
        options: [
          "Radiation burn",
          "Scald burn",
          "Thermal smoke inhalation burn",
          "Chemical contact burn"
        ],
        correctAnswer: "Thermal smoke inhalation burn",
        explanation: "Inhaling extremely hot air or smoke triggers thermal damage to the upper airway mucosal linings, causing massive laryngospasm and impending respiratory failure.",
        mnemonicTip: "🔥 Smoke delivers thermal heat directly into the airway!"
      },
      {
        id: "mk_q5",
        questionText: "Under Female Genital Mutilation (FGM) classification guidelines, a configuration where the labia majora are sewn together leaving a small opening is categorized as:",
        options: [
          "Type I (Clitoridectomy)",
          "Type II (Excision and minor removal)",
          "Type III (Infibulation)",
          "Type IV (Unclassified procedures)"
        ],
        correctAnswer: "Type III (Infibulation)",
        explanation: "Type III (Infibulation) consists of narrowing the vaginal orifice with a cover seal created by cutting and appositioning the labia minora and/or majora, sewn together.",
        mnemonicTip: "⚖️ Infibulation sewing forms a high-risk cover seal. Important ethical nursing focus!"
      }
    ]
  }
];

export const affirmationQuotes = {
  correct: [
    "That's my girl! You absolutely nailed it! 💖",
    "You're literally built for medicine, Ayomi! 🩺✨",
    "Future nursing princess behavior! Keep going! 🥰",
    "Your brain is so brilliant and beautiful! 🧠🌸",
    "Another correct answer? You are dangerous! 🔥",
    "Pre-council exam won't survive this energy! 🏆",
    "Cooking these hard medical questions like a master chef! 😭🔥",
    "Future Council Destroyer detected! ✨"
  ],
  incorrect: [
    "Close one, babe! You're still amazing! 🥺",
    "That question was lowkey evil, don't worry about it!",
    "We review, learn, and come back stronger! 💪💖",
    "Your beautiful brain is still learning! Let's conquer the next one!",
    "No stress, gorgeous! Medicine is a ladder; we take it step-by-step 🪜✨",
    "Close attempt! Let's save this mnemonic for later!",
    "It's just a practice slip; you're still heading to top scores! 👑"
  ]
};
