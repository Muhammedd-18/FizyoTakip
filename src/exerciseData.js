
export const exerciseList = {
  "bas-boyun": {
    title: "Baş ve Boyun",
    levels: {
      1: {
        header: "Yanlara Esnetme (Hafif)",
        desc: "Başınızı sağa ve sola yatırın. İki taraf da yapılınca 1 tekrar sayılır.",
        target: "neck_side",
        count: 10
      },
      2: {
        header: "Yanlara Esnetme (Tam)",
        desc: "Başınızı omzunuza değecek kadar sağa ve sola yatırın.",
        target: "neck_side_full",
        count: 10
      },
      3: {
        header: "Öne ve Arkaya",
        desc: "Çenenizi göğsünüze değdirin, sonra başınızı yavaşça geriye yaslayın.",
        target: "neck_flexion",
        count: 10
      }
    }
  },
  "kol-omuz": {
    title: "Kol ve Omuz",
    levels: {
      1: {
        header: "Ön Kaldırış",
        desc: "Kollarınızı dümdüz öne, omuz hizasına kadar kaldırın.",
        target: "arm_front",
        angle: 45,
        count: 10
      },
      2: {
        header: "Yan Açış (T)",
        desc: "Kollarınızı yanlara doğru 'T' harfi oluşturacak şekilde açın.",
        target: "arm_side",
        angle: 90,
        count: 10
      },
      3: {
        header: "Zirve Noktası",
        desc: "Kollarınızı kaldırabildiğiniz en üst noktaya (kulak hizasına) kaldırın.",
        target: "arm_max",
        angle: 160,
        count: 10,
        note: "Maksimum açı ekranda gösterilecek."
      }
    }
  },
  "bel-omurga": {
    title: "Bel ve Omurga",
    levels: {
      1: {
        header: "Hafif Yan Eğilme",
        desc: "Ellerinizi yana salın, sağa ve sola hafifçe eğilin (10°).",
        target: "spine_side_low",
        angle: 10,
        count: 10
      },
      2: {
        header: "Orta Yan Eğilme",
        desc: "Ellerinizi diz kapağına doğru biraz daha indirin (25°).",
        target: "spine_side_mid",
        angle: 25,
        count: 10
      },
      3: {
        header: "Derin Yan Eğilme",
        desc: "Gövdenizi yana iyice bükerek esnetin (35°).",
        target: "spine_side_high",
        angle: 35,
        count: 10
      }
    }
  },
  "bacak-diz": {
    title: "Bacak ve Diz",
    levels: {
      1: {
        header: "Yarım Squat",
        desc: "Sandalyeye oturur gibi hafifçe çöküp kalkın.",
        target: "squat_low",
        count: 10
      },
      2: {
        header: "Tam Squat",
        desc: "Dizleriniz 90 derece olana kadar çöküp kalkın.",
        target: "squat_full",
        count: 10
      },
      3: {
        header: "Diz Çekme",
        desc: "Sırayla sağ ve sol dizinizi karnınıza kadar çekin.",
        target: "knee_raise",
        count: 10
      }
    }
  },
  "ayak-bilek": {
    title: "Ayak ve Bilek",
    levels: {
      1: {
        header: "Parmak Ucu (1 Set)",
        desc: "Olduğunuz yerde parmak ucuna yükselin.",
        target: "calf_raise",
        count: 10
      },
      2: {
        header: "Parmak Ucu (2 Set)",
        desc: "Dengede durarak parmak ucuna yükselin.",
        target: "calf_raise",
        count: 10
      },
      3: {
        header: "Parmak Ucu (3 Set)",
        desc: "Tam esneme ile parmak ucuna yükselin.",
        target: "calf_raise",
        count: 10
      }
    }
  }
};