export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2872,
  "lastUpdated": "2026-12-29",
  "lastSyncedAt": "2026-12-29T00:39:18.050Z",
  "warDay": 305,
  "summary": "On War Day 305, regional tensions expand as US forces strike targets in Cuba amid ongoing maritime escalations and tanker attacks in the Strait of Hormuz, while Israeli strikes in Lebanon follow the killing of a Hezbollah commander.",
  "lastNarrativeUpdate": "2026-12-29",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.08,
    "durationDays": 2,
    "summary": "No active ceasefire is in place as military operations continue across multiple regional theaters and maritime chokepoints."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 96
      },
      "behavior": {
        "precision": 0.85,
        "aggression": 0.78
      }
    },
    "israel": {
      "metrics": {
        "militaryPower": 89
      },
      "behavior": {
        "precision": 0.82,
        "aggression": 0.8
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 74
      },
      "behavior": {
        "precision": 0.58,
        "aggression": 0.76
      }
    }
  },
  "global": {
    "nuclearIndex": 48,
    "escalationLevel": 84,
    "oilDisruption": 68,
    "tradeImpact": 64,
    "sanctionsPressure": 67,
    "globalPressure": 86,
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
      "date": "Dec 29",
      "text": "Three ships experience explosions in the Strait of Hormuz amid ongoing maritime security incidents and US claims of control.",
      "severity": "critical",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2872
    },
    {
      "date": "Dec 29",
      "text": "US military conducts strikes in Cuba, prompting warnings from Washington regarding regional influence and security.",
      "severity": "critical",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2872
    },
    {
      "date": "Dec 29",
      "text": "Israeli forces carry out further strikes in Lebanon following the targeted killing of a Hezbollah commander.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMiiAFBVV95cUxQQndOcU1wdGpkYzlZZ3hacEl4X3dFc2EwRDRNVGU1a0d1djNJVm9jSmFKb1daTS13OTdzWDhEX1ZYcnJqS1pKVW1NLTd2eEYxNklrTC1RdllMUTZRNVhibDBBOV9nWTNEb1pmM0YyX2Z2SkdmQVV6Um80ajhwQlU1Mi0wVFhaOXk1?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "CNN",
      "latestSinceUpdate": 2872
    },
    {
      "date": "Dec 29",
      "text": "Iran dismisses a leaked US diplomatic talks proposal as political spin ahead of anticipated military actions.",
      "severity": "warning",
      "sourceUrl": "https://news.google.com/articles/CBMikgFBVV95cUxOZlc4a0pERC11dUlsei1zd1l3VDZSRFZmVlBMYXk2RDdLR05JVXFBQUVqM0xmT0QyWTFvOC12aWVvR3IwY1ZuXzU0aWhoUF85Wmp4TzZKaGxhd1pKcGJSUUxLdzlkcEpNT3QzY2txN2l5bGphNm11M0xEOFZUUmJKSDRNTUpnX3JsRVNtRGVTZDI2dw?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "The Guardian",
      "latestSinceUpdate": 2872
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
