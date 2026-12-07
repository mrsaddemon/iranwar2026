export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2802,
  "lastUpdated": "2026-12-07",
  "lastSyncedAt": "2026-12-07T09:55:14.983Z",
  "warDay": 283,
  "summary": "International observers continue to monitor ongoing conflict dynamics in the Middle East amidst sustained high oil prices.",
  "lastNarrativeUpdate": "2026-12-07",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.1,
    "durationDays": 21,
    "summary": "No active ceasefire agreement is currently in place."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 95
      },
      "behavior": {
        "precision": 0.85,
        "aggression": 0.4
      }
    },
    "israel": {
      "metrics": {
        "militaryPower": 88
      },
      "behavior": {
        "precision": 0.82,
        "aggression": 0.65
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 72
      },
      "behavior": {
        "precision": 0.55,
        "aggression": 0.6
      }
    }
  },
  "global": {
    "nuclearIndex": 42,
    "escalationLevel": 68,
    "oilDisruption": 58,
    "tradeImpact": 54,
    "sanctionsPressure": 65,
    "globalPressure": 79,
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
      "date": "Dec 07",
      "text": "Ongoing conflict in the Middle East remains the primary focus of international observers.",
      "severity": "info",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2802
    }
  ],
  "sourceStatuses": [
    {
      "source": "Google News RSS",
      "status": "no recent items"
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
      "headline": "Maintaining Strategic Patience and Economic Pressure",
      "summary": "Washington emphasizes strategic patience, arguing that ongoing economic blockades will deplete Iranian oil revenues by the end of the year while investigating operational incidents in the Gulf.",
      "tone": "skeptical",
      "latestSinceUpdate": 2801
    },
    {
      "perspective": "Iran",
      "headline": "Condemning Hostile Blockades and Maritime Actions",
      "summary": "Iranian officials characterize U.S. and allied actions as an increasingly hostile economic blockade while maintaining operational readiness in response to regional strikes.",
      "tone": "defiant",
      "latestSinceUpdate": 2801
    },
    {
      "perspective": "Regional States",
      "headline": "Urgent Diplomatic Push to Avert Total War",
      "summary": "Participants at the Doha Forum and neighboring governments are ramping up diplomatic efforts to prevent further regional escalation as infrastructure damage spreads.",
      "tone": "anxious",
      "latestSinceUpdate": 2801
    }
  ]
});

export default LATEST_SNAPSHOT;
