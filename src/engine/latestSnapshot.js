export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2824,
  "lastUpdated": "2026-12-18",
  "lastSyncedAt": "2026-12-18T01:42:31.230Z",
  "warDay": 294,
  "summary": "Ongoing conflict in the Middle East remains the primary focus of international observers as diplomatic efforts continue without a formal cessation of hostilities.",
  "lastNarrativeUpdate": "2026-12-18",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.1,
    "durationDays": 14,
    "summary": "No active ceasefire agreement is currently in place between the primary belligerents."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 95
      },
      "behavior": {
        "precision": 0.85,
        "aggression": 0.45
      }
    },
    "israel": {
      "metrics": {
        "militaryPower": 82
      },
      "behavior": {
        "precision": 0.8,
        "aggression": 0.65
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 70
      },
      "behavior": {
        "precision": 0.55,
        "aggression": 0.6
      }
    }
  },
  "global": {
    "nuclearIndex": 35,
    "escalationLevel": 58,
    "oilDisruption": 42,
    "tradeImpact": 41,
    "sanctionsPressure": 63,
    "globalPressure": 72,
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
      "date": "Dec 18",
      "text": "International monitors report continued low-intensity engagements across established regional friction points.",
      "severity": "info",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2824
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
      "status": "unavailable"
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
      "perspective": "Regional Security",
      "headline": "Protracted Operations Continue",
      "summary": "Defense analysts note that military operations have settled into a sustained posture without decisive strategic shifts. Energy markets continue to monitor developments closely amid elevated baseline prices.",
      "tone": "neutral",
      "latestSinceUpdate": 2824
    },
    {
      "perspective": "Economic Impact",
      "headline": "Energy Markets Adapt to Prolonged Tensions",
      "summary": "Financial institutions maintain risk premiums on crude benchmarks as transit routes remain subject to heightened security protocols. Supply chains continue to absorb the persistent geopolitical friction.",
      "tone": "strained",
      "latestSinceUpdate": 2824
    }
  ]
});

export default LATEST_SNAPSHOT;
