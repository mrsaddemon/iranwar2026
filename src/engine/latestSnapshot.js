export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2882,
  "lastUpdated": "2026-12-31",
  "lastSyncedAt": "2026-12-31T18:57:48.677Z",
  "warDay": 307,
  "summary": "The U.S. and Israel weigh renewed strikes against Iran amid heightened naval tensions and reported maritime mine incidents in the Strait of Hormuz.",
  "lastNarrativeUpdate": "2026-12-31",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.08,
    "durationDays": 2,
    "summary": "No active ceasefire or de-escalation framework is currently in place between the warring parties."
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
        "precision": 0.88,
        "aggression": 0.78
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 72
      },
      "behavior": {
        "precision": 0.55,
        "aggression": 0.7
      }
    }
  },
  "global": {
    "nuclearIndex": 68,
    "escalationLevel": 82,
    "oilDisruption": 65,
    "tradeImpact": 62,
    "sanctionsPressure": 67,
    "globalPressure": 85,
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
      "date": "Dec 31",
      "text": "U.S. leadership convenes national security teams to evaluate potential new strikes against Iran as tensions persist in the Strait of Hormuz.",
      "severity": "critical",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2882
    },
    {
      "date": "Dec 31",
      "text": "Iranian officials report that seven tankers caught fire after striking naval mines in the Strait of Hormuz.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMivwFBVV95cUxPUHg4eGctbkJjNGFsZFBPc045dlpLNzJBbjdrR3FNRkRPRnNFei1nalJxdE1CTlREazNULXFoX045Tm5zZ29WY0lIYnlmSVN6dGNhMTZiYlkwVVU4Yzdab29ZbG1yZC0xclp2WWg4ck9PUGV3WHdYX2hUaDRQMVpPYk5EdG96Qjg0Zl9zQ1d0eHBGZHp3TDZPbV9adHFyYzhjR29CYl9oU1RncWQySUxSdGJRVTRNRWNsa0R2REFXSQ?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Reuters",
      "latestSinceUpdate": 2882
    },
    {
      "date": "Dec 31",
      "text": "Israeli security cabinet convenes amid high alert and regional preparations for potential escalation.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2882
    },
    {
      "date": "Dec 31",
      "text": "Reports indicate Hezbollah has capitalized on instability following Assad's fall in Syria to acquire weapons and recruit specialists.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2882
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
      "headline": "Maintaining Maritime Security and Deterrence",
      "summary": "Washington maintains total control over critical shipping lanes while conducting targeted actions against illicit naval drones and proxy threats. Officials emphasize ongoing readiness to counter destabilizing activities in the Gulf region.",
      "tone": "defiant",
      "latestSinceUpdate": 2876
    },
    {
      "perspective": "Iran",
      "headline": "Condemning External Aggression",
      "summary": "Tehran characterizes US military presence and actions as a primary threat to regional and global stability. Iranian leadership continues to question Washington's commitment to genuine diplomatic engagement.",
      "tone": "anxious",
      "latestSinceUpdate": 2876
    },
    {
      "perspective": "Regional Observers",
      "headline": "Persistent Risks of Strategic Overreach",
      "summary": "Analysts note that ongoing military engagements carry long-term strategic costs and expose broader vulnerabilities. Regional actors continue to navigate fallout from shifting dynamics across Lebanon and the wider Gulf.",
      "tone": "skeptical",
      "latestSinceUpdate": 2876
    }
  ]
});

export default LATEST_SNAPSHOT;
