export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2799,
  "lastUpdated": "2026-12-06",
  "lastSyncedAt": "2026-12-06T10:57:30.731Z",
  "warDay": 282,
  "summary": "International observers continue to monitor ongoing military and diplomatic developments in the Middle East as oil prices hold at $91.63 per barrel.",
  "lastNarrativeUpdate": "2026-12-06",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.2,
    "durationDays": 21,
    "summary": "No formal ceasefire or cessation of hostilities is currently in effect across the primary theater."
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
      "date": "Dec 06",
      "text": "Ongoing regional conflict remains the primary focus of international observers and energy markets.",
      "severity": "info",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2799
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
