export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2875,
  "lastUpdated": "2026-12-29",
  "lastSyncedAt": "2026-12-29T22:07:17.535Z",
  "warDay": 305,
  "summary": "Tensions persist in the Strait of Hormuz amid reported tanker attacks and US-Iran friction, while regional strikes continue following the targeted killing of a senior Hezbollah commander in Lebanon.",
  "lastNarrativeUpdate": "2026-12-29",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.08,
    "durationDays": 2,
    "summary": "No active ceasefire or diplomatic truce is currently in place across the theater."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 95
      },
      "behavior": {
        "precision": 0.85,
        "aggression": 0.65
      }
    },
    "israel": {
      "metrics": {
        "militaryPower": 88
      },
      "behavior": {
        "precision": 0.82,
        "aggression": 0.75
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 72
      },
      "behavior": {
        "precision": 0.55,
        "aggression": 0.68
      }
    }
  },
  "global": {
    "nuclearIndex": 45,
    "escalationLevel": 78,
    "oilDisruption": 58,
    "tradeImpact": 56,
    "sanctionsPressure": 66,
    "globalPressure": 82,
    "allianceInfluence": 73
  },
  "alliance": {
    "russiaIntelSupport": true,
    "chinaEconomicSupport": true,
    "s400Active": false,
    "mosaicDefense": false,
    "unscShield": true
  },
  "recentEvents": [
    {
      "date": "Dec 28",
      "text": "Fresh tanker attacks are reported in the Strait of Hormuz as US officials maintain that operations in the waterway remain under control.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2875
    },
    {
      "date": "Dec 28",
      "text": "A high-ranking Hezbollah commander is killed in an Israeli strike near Beirut, prompting retaliatory rhetoric and a regional escalation.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMiuwFBVV95cUxQOGZDYXpWX0JhUjg3UndfNkVRblRVQXAybXgxRzA1UEpkX2YyTkR3OURwX0hsUzgya09pTTE4dmh6Z3J1aWQzUks4MC02UXI3RzBtbjhDYU85Ny14aHFjNzIwZTNLbHdrdmZRRG1VTVNOZ18tMlFaMXRwdFFXdTB0aVRMRE1jME9WSDVGcGp5amhPeG5fbzAycEVQZ1ZPWjJGLUZWZG1tcUpkSG01TGJ6VF94T2xDVlUxX1JN?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "The Guardian",
      "latestSinceUpdate": 2875
    }
  ],
  "sourceStatuses": [
    {
      "source": "Google News RSS",
      "status": "ok (16 headlines)"
    },
    {
      "source": "GDELT",
      "status": "no recent items"
    },
    {
      "source": "ACLED",
      "status": "skipped (credentials not configured)"
    },
    {
      "source": "World Bank",
      "status": "ok (3 country baselines)"
    },
    {
      "source": "Our World in Data",
      "status": "ok (3 country baselines)"
    },
    {
      "source": "Liveuamap",
      "status": "skipped (not configured)"
    },
    {
      "source": "IEA",
      "status": "skipped (API key or dataset URL not configured)"
    }
  ],
  "narratives": [
    {
      "perspective": "United States",
      "headline": "Securing Critical Chokepoints and Deterring Expansion",
      "summary": "US leadership emphasizes operational control over vital transit lanes like the Strait of Hormuz while responding to broader strategic challenges. Officials maintain that military posture remains necessary to counter expanding regional alignments.",
      "tone": "defiant",
      "latestSinceUpdate": 2872
    },
    {
      "perspective": "Iran and Allies",
      "headline": "Resisting External Pressure and Expanding Deterrence",
      "summary": "Tehran and allied regional groups dismiss diplomatic overtures as insincere while maintaining pressure on international maritime traffic and opposing foreign military interventions. Regional networks continue asymmetric responses to ongoing strikes.",
      "tone": "defiant",
      "latestSinceUpdate": 2872
    },
    {
      "perspective": "Israel",
      "headline": "Maintaining Northern Security Amid Regional Turmoil",
      "summary": "Israeli military leadership continues offensive operations against hostile commanders and infrastructure in Lebanon to secure northern borders despite domestic political friction. Operations are framed as necessary self-defense against persistent threats.",
      "tone": "strained",
      "latestSinceUpdate": 2872
    },
    {
      "perspective": "International Observers",
      "headline": "Spillover Risks and Legal Concerns",
      "summary": "International analysts express concern over the geographic expansion of conflict zones from the Middle East to the Caribbean, warning of heightened risks to global energy transit and international legal norms.",
      "tone": "anxious",
      "latestSinceUpdate": 2872
    }
  ]
});

export default LATEST_SNAPSHOT;
