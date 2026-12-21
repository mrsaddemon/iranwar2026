export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2840,
  "lastUpdated": "2026-12-21",
  "lastSyncedAt": "2026-12-21T01:19:32.369Z",
  "warDay": 297,
  "summary": "As the Iran war enters its 297th day, hostilities continue with reported tanker attacks in the Strait of Hormuz and targeted strikes in Lebanon, even as diplomatic discussions and temporary tactical pauses are explored.",
  "lastNarrativeUpdate": "2026-12-21",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.2,
    "durationDays": 2,
    "summary": "No formal ceasefire is in effect, though temporary tactical pauses and diplomatic channels remain under consideration."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 95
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
        "aggression": 0.7
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 72
      },
      "behavior": {
        "precision": 0.6,
        "aggression": 0.75
      }
    }
  },
  "global": {
    "nuclearIndex": 68,
    "escalationLevel": 74,
    "oilDisruption": 65,
    "tradeImpact": 60,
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
      "text": "Iran reportedly struck at least eight oil tankers across the Middle East within a 24-hour window amid ongoing US blockades.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMiqAFBVV95cUxPdWtPdVdEdDMwRG1aZTY5VThTMUEtNGlpb1VwODJDTnFxc2RhVHZDd0hJNV90SlBFcU9qb0ZlaEpyYmNHRWRsX2ZkTUV3WjhIUnFkVDV1MXl5Y1I3UmduNHh0WG9Ld2JEZGVYSU02X2VVcWI1YklJNWRTUDVDSmlXR25Jc25NcHdJS180ZGdCel9KSk9xWGZFZVUwMk5oNjZnWjBHSlVGOGnSAa4BQVVfeXFMTk5kV3VwYzJwQVBIZDB0b1J6TWliNC1ZM2NLTi1ZNC12c1UtV1V6T0tCTHcxMC1QTHlZRW5kU2FvT3F5dnhKR2tyTjR4ZzdKekRBSFF3VXlmOXhyYTBpY2pKNHRRaVdDSkwwa0djLXpGaHo0Y0hyNFFMdEx4WFliY0o3aTdLbXJsblE5UTN0V0hxd0ZBOGEtLXdWM1lOXzFlTzRjRjBHOENpcXdWN2tR?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "The Times of Israel",
      "latestSinceUpdate": 2840
    },
    {
      "date": "Dec 20",
      "text": "Israel reportedly halted certain strikes against Iran following U.S. claims of progress toward nuclear talks.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2840
    },
    {
      "date": "Dec 19",
      "text": "Continued exchanges in Lebanon resulted in further casualties, with extensive structural damage reported in southern border areas.",
      "severity": "critical",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2840
    },
    {
      "date": "Dec 18",
      "text": "Reports highlighted ongoing strains on U.S. naval forces maintaining the blockade and managing logistical footprints in the region.",
      "severity": "info",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2840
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
