export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2819,
  "lastUpdated": "2026-12-17",
  "lastSyncedAt": "2026-12-17T00:33:18.365Z",
  "warDay": 293,
  "summary": "Maritime disruptions continue in the Strait of Hormuz and Gulf region as Iran issues orders to counter the U.S. naval blockade amid ongoing regional clashes.",
  "lastNarrativeUpdate": "2026-12-17",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.9,
    "durationDays": 14,
    "summary": "No active ceasefire agreements are in place between the primary belligerents."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 91
      },
      "behavior": {
        "precision": 0.84,
        "aggression": 0.62
      }
    },
    "israel": {
      "metrics": {
        "militaryPower": 87
      },
      "behavior": {
        "precision": 0.81,
        "aggression": 0.68
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 72
      },
      "behavior": {
        "precision": 0.53,
        "aggression": 0.76
      }
    }
  },
  "global": {
    "nuclearIndex": 48,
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
      "date": "Dec 14",
      "text": "Vessels hit in the Strait of Hormuz and a tanker sunk off Djibouti as regional maritime attacks persist.",
      "severity": "critical",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2819
    },
    {
      "date": "Dec 14",
      "text": "Iran orders its military to neutralize the U.S. naval blockade and issues warnings regarding U.S. aircraft.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2819
    },
    {
      "date": "Dec 14",
      "text": "IDF conducts airstrikes on Hezbollah sites in eastern Lebanon amid rising domestic crackdowns and security drills.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2819
    }
  ],
  "sourceStatuses": [
    {
      "source": "Google News RSS",
      "status": "ok (15 headlines)"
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
      "perspective": "United States",
      "headline": "Enforcing Maritime Security and Containment",
      "summary": "Washington maintains its naval blockade and operational posture in the region to protect commercial shipping and counter Iranian escalation. Officials emphasize deterrence while managing domestic pressure and personnel dissent.",
      "tone": "strained",
      "latestSinceUpdate": 2819
    },
    {
      "perspective": "Iran",
      "headline": "Challenging the Blockade and Asserting Regional Rights",
      "summary": "Tehran directs its armed forces to break the U.S. naval blockade and retaliate against regional infrastructure targets. Iranian leadership frames ongoing operations as a necessary response to foreign interference.",
      "tone": "defiant",
      "latestSinceUpdate": 2819
    }
  ]
});

export default LATEST_SNAPSHOT;
