export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2841,
  "lastUpdated": "2026-12-21",
  "lastSyncedAt": "2026-12-21T07:22:14.422Z",
  "warDay": 297,
  "summary": "As the U.S. blockade and tanker attacks persist in the Gulf, Israel halts certain strikes amid reported nuclear talks, while domestic political tensions rise in Lebanon.",
  "lastNarrativeUpdate": "2026-12-21",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.15,
    "durationDays": 2,
    "summary": "No formal ceasefire is in effect, though tactical pauses have occurred alongside tentative diplomatic discussions."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 91
      },
      "behavior": {
        "precision": 0.82,
        "aggression": 0.61
      }
    },
    "israel": {
      "metrics": {
        "militaryPower": 85
      },
      "behavior": {
        "precision": 0.84,
        "aggression": 0.65
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 62
      },
      "behavior": {
        "precision": 0.48,
        "aggression": 0.73
      }
    }
  },
  "global": {
    "nuclearIndex": 72,
    "escalationLevel": 68,
    "oilDisruption": 64,
    "tradeImpact": 58,
    "sanctionsPressure": 65,
    "globalPressure": 80,
    "allianceInfluence": 68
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
      "date": "Dec 17",
      "text": "Israel temporarily halts Iran strikes following U.S. claims of progress toward nuclear talks.",
      "severity": "info",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2841
    },
    {
      "date": "Dec 17",
      "text": "Iran escalates maritime actions, reportedly hitting at least 8 oil tankers across the Middle East within 24 hours.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMiqAFBVV95cUxPdWtPdVdEdDMwRG1aZTY5VThTMUEtNGlpb1VwODJDTnFxc2RhVHZDd0hJNV90SlBFcU9qb0ZlaEpyYmNHRWRsX2ZkTUV3WjhIUnFkVDV1MXl5Y1I3UmduNHh0WG9Ld2JEZGVYSU02X2VVcWI1YklJNWRTUDVDSmlXR25Jc25NcHdJS180ZGdCel9KSk9xWGZFZVUwMk5oNjZnWjBHSlVGOGnSAa4BQVVfeXFMTk5kV3VwYzJwQVBIZDB0b1J6TWliNC1ZM2NLTi1ZNC12c1UtV1V6T0tCTHcxMC1QTHlZRW5kU2FvT3F5dnhKR2tyTjR4ZzdKekRBSFF3VXlmOXhyYTBpY2pKNHRRaVdDSkwwa0djLXpGaHo0Y0hyNFFMdEx4WFliY0o3aTdLbXJsblE5UTN0V0hxd0ZBOGEtLXdWM1lOXzFlTzRjRjBHOENpcXdWN2tR?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "The Times of Israel",
      "latestSinceUpdate": 2841
    },
    {
      "date": "Dec 17",
      "text": "Deadly anti-government clashes and rallies staged by Hezbollah occur in Beirut amid intensifying political power struggles.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2841
    },
    {
      "date": "Dec 17",
      "text": "Reports indicate U.S. military logistics and naval forces face ongoing strain from the blockade and operational requirements in the region.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2841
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
