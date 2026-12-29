export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2874,
  "lastUpdated": "2026-12-29",
  "lastSyncedAt": "2026-12-29T15:58:55.114Z",
  "warDay": 305,
  "summary": "Military operations expand across the Middle East and Caribbean as US forces secure the Strait of Hormuz and target Iranian-aligned networks in Lebanon and Cuba.",
  "lastNarrativeUpdate": "2026-12-29",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.95,
    "durationDays": 2,
    "summary": "No active ceasefire agreements are in place as active engagements continue across multiple operational theaters."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 95
      },
      "behavior": {
        "precision": 0.85,
        "aggression": 0.75
      }
    },
    "israel": {
      "metrics": {
        "militaryPower": 88
      },
      "behavior": {
        "precision": 0.82,
        "aggression": 0.8
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 72
      },
      "behavior": {
        "precision": 0.6,
        "aggression": 0.78
      }
    }
  },
  "global": {
    "nuclearIndex": 58,
    "escalationLevel": 79,
    "oilDisruption": 65,
    "tradeImpact": 61,
    "sanctionsPressure": 67,
    "globalPressure": 84,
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
      "text": "US forces neutralize an Iranian sea drone attempting to deploy mines in a critical waterway.",
      "severity": "warning",
      "sourceUrl": "https://news.google.com/articles/CBMiuAFBVV95cUxObkRRT3QybHhoQmRTb3RNWlZBNll1SXpUM0tySTc4YW4yMHpzOUJENkkwLVZ5dmN3cm9maUp0Nk9raUxmUF9YN0dtY18yd3hwWjRQZ1ZTQko4NE5mdDFSU1ZyZGYtcjFzNVBhRG8xei1qVEZ5dXpObG5MVzVmSHFtVmpwd1JpNGxVOUxrQnFNaTVLUWdnbFBtU2lyamMxYWl0aW5PU2Z4NEgzSlJzVTNtRXhzam5FRTdk0gG-AUFVX3lxTE1KUGFyNURLQmRBSmpYSVhqUVEtUnMxMnRod2Qwc2pocUdkc2F4Wm4ycUJQa1N0ZUNZUDBzSjgwQmc5bXlTeU11b2t5bXdBdUFyYlBxMjVkNm5mb0dUMGlzYlVHM3VldUJsOXdWaUpQeTdrT2c4WlhBV0ZxM18zeDhmS3dQZ2J5WC1QMEpQMnhFYVNXVGJLdk5GQWVJWFJnUHlNNkxyVkFOazRDTzBiWVRzM2I3MDAxd29iOFNmNkE?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Fox News",
      "latestSinceUpdate": 2874
    },
    {
      "date": "Dec 28",
      "text": "Israeli strikes in Lebanon result in the death of a senior Hezbollah military commander, prompting retaliatory rocket fire and regional escalation.",
      "severity": "critical",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2874
    },
    {
      "date": "Dec 28",
      "text": "US strikes target facilities linked to Iranian military influence in Cuba amid reports of foreign military assistance.",
      "severity": "critical",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2874
    }
  ],
  "sourceStatuses": [
    {
      "source": "Google News RSS",
      "status": "ok (19 headlines)"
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
