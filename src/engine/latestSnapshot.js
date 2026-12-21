export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2843,
  "lastUpdated": "2026-12-21",
  "lastSyncedAt": "2026-12-21T23:30:19.599Z",
  "warDay": 297,
  "summary": "On Day 297 of the conflict, maritime attacks continue in the Strait of Hormuz alongside domestic political strains in the United States and Lebanon, while officials signal that a resolution to the war remains distant.",
  "lastNarrativeUpdate": "2026-12-21",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.08,
    "durationDays": 2,
    "summary": "No active ceasefire or truce is in effect, with hostilities continuing across regional fronts."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 95
      },
      "behavior": {
        "precision": 0.88,
        "aggression": 0.65
      }
    },
    "israel": {
      "metrics": {
        "militaryPower": 88
      },
      "behavior": {
        "precision": 0.85,
        "aggression": 0.7
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 65
      },
      "behavior": {
        "precision": 0.55,
        "aggression": 0.72
      }
    }
  },
  "global": {
    "nuclearIndex": 62,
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
      "date": "Dec 21",
      "text": "Tankers hit by projectiles in the Strait of Hormuz as maritime disruptions continue.",
      "severity": "critical",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2843
    },
    {
      "date": "Dec 21",
      "text": "U.S. officials state that the country is not close to resolving the Iran war amid ongoing regional clashes.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2843
    },
    {
      "date": "Dec 20",
      "text": "Tens of thousands of Hezbollah supporters stage a mass protest in central Beirut, resulting in reported casualties.",
      "severity": "warning",
      "sourceUrl": "https://news.google.com/articles/CBMiW0FVX3lxTFA1cHNWTUNuSzdxQ0VjQzdUaHNZMWszWkJHRXl1d3FHUFpmQ2l0Zkh3OElPOWxaZGlGZ0NENGRwcHQwbjdjTndXTGlLLU43WkpMUWdsVm93RlRBN3M?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "BBC",
      "latestSinceUpdate": 2843
    },
    {
      "date": "Dec 19",
      "text": "Political disclosures emerge in Israel regarding past directives concerning potential military actions against Iran.",
      "severity": "info",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2843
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
      "perspective": "Western / U.S.",
      "headline": "Enforcing maritime security and deterrence",
      "summary": "Operations continue to counter Iranian regional proxies and secure critical energy corridors. Officials emphasize the sustainability of the blockade despite logistical strains.",
      "tone": "strained",
      "latestSinceUpdate": 2840
    },
    {
      "perspective": "Iranian",
      "headline": "Resisting foreign blockade and asymmetric retaliation",
      "summary": "Tehran maintains that asymmetric pressure and targeting of maritime traffic are valid responses to economic blockades. State figures decry ongoing foreign military operations.",
      "tone": "defiant",
      "latestSinceUpdate": 2840
    },
    {
      "perspective": "Israeli",
      "headline": "Decisive campaigns against regional threats",
      "summary": "Military actions persist to degrade hostile infrastructure along northern borders and curb regional proliferation risks. Coordination with international partners remains active.",
      "tone": "neutral",
      "latestSinceUpdate": 2840
    }
  ]
});

export default LATEST_SNAPSHOT;
