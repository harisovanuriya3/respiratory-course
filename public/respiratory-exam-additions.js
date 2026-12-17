// Original multilingual calculation questions with four choices.
export const respiratoryExamAdditions=[
  {
    "module": 6,
    "q": [
      "Две жёсткие трубки содержат одну жидкость при ламинарном течении. Трубка B вдвое длиннее A и имеет вдвое больший радиус. Чему равно RB/RA?",
      "Two rigid tubes contain the same fluid under laminar flow. Tube B is twice as long as A and has twice its radius. What is RB/RA?",
      "Екі қатты түтікте бір сұйықтық ламинарлық ағады. B түтігі A-дан екі есе ұзын, радиусы да екі есе үлкен. RB/RA неге тең?"
    ],
    "options": [
      [
        "1/8",
        "1/8",
        "1/8"
      ],
      [
        "2",
        "2",
        "2"
      ],
      [
        "1/16",
        "1/16",
        "1/16"
      ],
      [
        "8",
        "8",
        "8"
      ]
    ],
    "answer": 0,
    "explain": [
      "Для одной вязкости R пропорционально L/r⁴: RB/RA=2/2⁴=1/8. Удлинение повышает сопротивление, увеличение радиуса снижает его сильнее. Это модель жёстких трубок, а не полный расчёт бронхиального дерева.",
      "At equal viscosity, R is proportional to L/r⁴: RB/RA=2/2⁴=1/8. Added length raises resistance, but increased radius has a stronger opposing effect. This rigid-tube model does not fully describe branching airways.",
      "Бірдей тұтқырлықта R шамасы L/r⁴-ке пропорционал: RB/RA=2/2⁴=1/8. Ұзару кедергіні арттырады, радиус өсуі оны күштірек азайтады. Бұл қатты түтік моделі бронх ағашын толық сипаттамайды."
    ],
    "kind": "calculation",
    "family": "poiseuille-radius"
  },
  {
    "module": 7,
    "q": [
      "Если VC=4,1 л и RV=1,2 л, чему равна TLC?",
      "If VC=4.1 L and RV=1.2 L, what is TLC?",
      "VC=4,1 л және RV=1,2 л болса, TLC қанша?"
    ],
    "options": [
      [
        "5,3 л",
        "5.3 L",
        "5,3 л"
      ],
      [
        "2,9 л",
        "2.9 L",
        "2,9 л"
      ],
      [
        "4,1 л",
        "4.1 L",
        "4,1 л"
      ],
      [
        "6,5 л",
        "6.5 L",
        "6,5 л"
      ]
    ],
    "answer": 0,
    "explain": [
      "TLC=VC+RV=5,3 л.",
      "TLC=VC+RV=5.3 L.",
      "TLC=VC+RV=5,3 л."
    ],
    "kind": "calculation",
    "family": "lung-capacity"
  },
  {
    "module": 12,
    "q": [
      "При mPAP=20 мм рт. ст., PAWP=8 мм рт. ст. и CO=5 л/мин чему равно PVR?",
      "With mPAP=20 mmHg, PAWP=8 mmHg and CO=5 L/min, what is PVR?",
      "mPAP=20 мм сын. бағ., PAWP=8 мм сын. бағ. және CO=5 л/мин болса, PVR қанша?"
    ],
    "options": [
      [
        "2,4 единицы Вуда",
        "2.4 Wood units",
        "2,4 Вуд бірлігі"
      ],
      [
        "4 единицы Вуда",
        "4 Wood units",
        "4 Вуд бірлігі"
      ],
      [
        "12 единиц Вуда",
        "12 Wood units",
        "12 Вуд бірлігі"
      ],
      [
        "0,4 единицы Вуда",
        "0.4 Wood units",
        "0,4 Вуд бірлігі"
      ]
    ],
    "answer": 0,
    "explain": [
      "PVR=(20−8)/5=2,4 единицы Вуда.",
      "PVR=(20−8)/5=2.4 Wood units.",
      "PVR=(20−8)/5=2,4 Вуд бірлігі."
    ],
    "kind": "calculation",
    "family": "pulmonary-resistance"
  },
  {
    "module": 16,
    "q": [
      "При PaCO₂=60 мм рт. ст. и HCO₃⁻=24 ммоль/л расчётный pH приблизительно равен:",
      "At PaCO₂=60 mmHg and HCO₃⁻=24 mmol/L, calculated pH is approximately:",
      "PaCO₂=60 мм сын. бағ. және HCO₃⁻=24 ммоль/л болса, есептелген pH шамамен:"
    ],
    "options": [
      [
        "7,22",
        "7.22",
        "7,22"
      ],
      [
        "7,60",
        "7.60",
        "7,60"
      ],
      [
        "7,40",
        "7.40",
        "7,40"
      ],
      [
        "7,80",
        "7.80",
        "7,80"
      ]
    ],
    "answer": 0,
    "explain": [
      "По Хендерсону–Хассельбаху pH=6,1+log₁₀(24/1,8)≈7,22.",
      "Henderson–Hasselbalch: pH=6.1+log₁₀(24/1.8)≈7.22.",
      "Хендерсон–Хассельбалх: pH=6,1+log₁₀(24/1,8)≈7,22."
    ],
    "kind": "calculation",
    "family": "acid-base"
  },
  {
    "module": 20,
    "q": [
      "При VO₂=1,5 л/мин и VCO₂=1,2 л/мин чему равен RER?",
      "With VO₂=1.5 L/min and VCO₂=1.2 L/min, what is RER?",
      "VO₂=1,5 л/мин және VCO₂=1,2 л/мин болса, RER қанша?"
    ],
    "options": [
      [
        "0,80",
        "0.80",
        "0,80"
      ],
      [
        "1,25",
        "1.25",
        "1,25"
      ],
      [
        "2,70",
        "2.70",
        "2,70"
      ],
      [
        "0,2",
        "0.2",
        "0,2"
      ]
    ],
    "answer": 0,
    "explain": [
      "RER=VCO₂/VO₂=0,8; при нестационарной нагрузке он может отличаться от клеточного RQ.",
      "RER=VCO₂/VO₂=0.8; non-steady-state RER can differ from cellular RQ.",
      "RER=VCO₂/VO₂=0,8; тұрақсыз жағдайда жасушалық RQ-дан өзгеше болуы мүмкін."
    ],
    "kind": "calculation",
    "family": "exercise-rer"
  },
  {
    "module": 22,
    "q": [
      "Если за 5 часов фактического сна зарегистрировано 40 апноэ и гипопноэ, чему равен AHI?",
      "If 40 apneas and hypopneas occur during 5 hours of actual sleep, what is AHI?",
      "Нақты 5 сағат ұйқыда 40 апноэ және гипопноэ болса, AHI қанша?"
    ],
    "options": [
      [
        "8 событий/час",
        "8 events/hour",
        "8 оқиға/сағ"
      ],
      [
        "40 событий/час",
        "40 events/hour",
        "40 оқиға/сағ"
      ],
      [
        "200 событий/час",
        "200 events/hour",
        "200 оқиға/сағ"
      ],
      [
        "5 событий/ч",
        "5 events/hour",
        "5 оқиға/сағ"
      ]
    ],
    "answer": 0,
    "explain": [
      "AHI=40/5=8 событий/час; клиническая интерпретация требует полноценного исследования сна.",
      "AHI=40/5=8 events/hour; clinical interpretation requires an adequate sleep study.",
      "AHI=40/5=8 оқиға/сағ; клиникалық түсіндіру үшін толық ұйқы зерттеуі қажет."
    ],
    "kind": "calculation",
    "family": "sleep-ahi"
  }
];
