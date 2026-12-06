export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2800,
  "lastUpdated": "2026-12-06",
  "lastSyncedAt": "2026-12-06T19:10:23.174Z",
  "warDay": 282,
  "summary": "Tensions persist around the Strait of Hormuz amid intensifying regional diplomacy at the Doha Forum, reports of heavy maritime engagements, and an investigation into a downed U.S. F-16 jet.",
  "lastNarrativeUpdate": "2026-12-06",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.08,
    "durationDays": 21,
    "summary": "No active ceasefire or cessation of hostilities is currently in effect across regional theaters."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 95
      },
      "behavior": {
        "precision": 0.84,
        "aggression": 0.68
      }
    },
    "israel": {
      "metrics": {
        "militaryPower": 88
      },
      "behavior": {
        "precision": 0.82,
        "aggression": 0.76
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 72
      },
      "behavior": {
        "precision": 0.55,
        "aggression": 0.65
      }
    }
  },
  "global": {
    "nuclearIndex": 64,
    "escalationLevel": 74,
    "oilDisruption": 68,
    "tradeImpact": 62,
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
      "date": "Dec 05",
      "text": "U.S. military investigates potential friendly fire involvement following the crash of an F-16 jet near the Strait of Hormuz.",
      "severity": "critical",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2800
    },
    {
      "date": "Dec 05",
      "text": "Iranian officials at the Doha Forum assert that the United States has failed to achieve its strategic objectives in the ongoing conflict.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2800
    },
    {
      "date": "Dec 05",
      "text": "Hezbollah launches a domestic political campaign in Lebanon to defend its presence as internal tensions over its weapons stockpile rise.",
      "severity": "warning",
      "sourceUrl": "https://news.google.com/articles/CBMiW0FVX3lxTFBJM3l6dlRTaTNBR2NmME9GVzNwSmNLUEZoZmVVYkcxclkzWTlHZ1BVT1NoTEhMbmlNaFBraDAxZTdLb3lHYVVnV2ctbnhUcWVpblo0X3VXQU92UHM?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "BBC",
      "latestSinceUpdate": 2800
    }
  ],
  "sourceStatuses": [
    {
      "source": "Google News RSS",
      "status": "ok (18 headlines)"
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
      "headline": "Deterrence and Maritime Security Operations",
      "summary": "Washington maintains pressure on Iranian forces to secure vital shipping lanes in the Gulf and prevent further regional escalation. Diplomatic outreach to Gulf partners continues alongside military readiness.",
      "tone": "strained",
      "latestSinceUpdate": 2798
    },
    {
      "perspective": "Iran",
      "headline": "Resistance to Foreign Intervention",
      "summary": "Tehran contends that U.S. and allied military actions have failed to achieve their objectives while emphasizing its sovereign right to defend regional waters. Officials utilize international forums to highlight regional opposition to external policies.",
      "tone": "defiant",
      "latestSinceUpdate": 2798
    },
    {
      "perspective": "Israel",
      "headline": "Persistent Regional Threat Assessment",
      "summary": "Israeli leadership weighs potential preemptive or follow-up strikes against Iranian infrastructure while monitoring allied political transitions. Concerns remain high over proxy group activities along northern borders.",
      "tone": "anxious",
      "latestSinceUpdate": 2798
    }
  ]
});

export default LATEST_SNAPSHOT;
