export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2836,
  "lastUpdated": "2026-12-20",
  "lastSyncedAt": "2026-12-20T08:18:55.435Z",
  "warDay": 296,
  "summary": "Iran escalates retaliatory strikes against oil tankers and regional targets amid a persistent U.S. naval blockade, while diplomatic engagement over nuclear talks prompts a temporary halt in Israeli strikes.",
  "lastNarrativeUpdate": "2026-12-20",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.2,
    "durationDays": 14,
    "summary": "No active ceasefire is in place, though Israel has temporarily paused direct strikes on Iran pending diplomatic developments."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 92
      },
      "behavior": {
        "precision": 0.85,
        "aggression": 0.55
      }
    },
    "israel": {
      "metrics": {
        "militaryPower": 88
      },
      "behavior": {
        "precision": 0.82,
        "aggression": 0.6
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 65
      },
      "behavior": {
        "precision": 0.52,
        "aggression": 0.78
      }
    }
  },
  "global": {
    "nuclearIndex": 72,
    "escalationLevel": 78,
    "oilDisruption": 82,
    "tradeImpact": 73,
    "sanctionsPressure": 66,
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
      "date": "Dec 18",
      "text": "IRGC reports multiple oil tankers on fire in the Strait of Hormuz following expanded Iranian strikes.",
      "severity": "critical",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2836
    },
    {
      "date": "Dec 18",
      "text": "Israel halts direct strikes on Iran after reports of progress toward nuclear talks and U.S. administration appeals.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2836
    },
    {
      "date": "Dec 17",
      "text": "Yemen's Houthis claim a strike on Jazan as maritime disruptions widen across the region.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2836
    },
    {
      "date": "Dec 16",
      "text": "U.S. naval forces face continued operational strain enforcing the blockade as Iran targets shipping lanes beyond the Strait of Hormuz.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2836
    }
  ],
  "sourceStatuses": [
    {
      "source": "Google News RSS",
      "status": "ok (20 headlines)"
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
      "perspective": "Western / Diplomatic",
      "headline": "Potential Opening for Nuclear Diplomacy",
      "summary": "U.S. assertions of progress toward nuclear talks have contributed to a temporary pause in direct Israeli strikes against Iran. International stakeholders continue to press for diplomatic engagement to curb regional escalation.",
      "tone": "skeptical",
      "latestSinceUpdate": 2835
    },
    {
      "perspective": "Regional / Axis",
      "headline": "Continued Maritime and Gulf Operations",
      "summary": "Embattled Iranian forces and aligned groups such as the Houthis maintain pressure across regional shipping lanes and infrastructure targets in the Gulf. Coalition responses have intensified around contested maritime checkpoints.",
      "tone": "defiant",
      "latestSinceUpdate": 2835
    }
  ]
});

export default LATEST_SNAPSHOT;
