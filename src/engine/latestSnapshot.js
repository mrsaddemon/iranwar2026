export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2830,
  "lastUpdated": "2026-12-19",
  "lastSyncedAt": "2026-12-19T06:54:11.305Z",
  "warDay": 295,
  "summary": "As Israel initiates strikes under its new government and tanker attacks expand across the Middle East, diplomatic efforts to avert full-scale escalation continue alongside rising friction over military protocols and proxy conflicts.",
  "lastNarrativeUpdate": "2026-12-19",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.12,
    "durationDays": 14,
    "summary": "No active ceasefire is in place as regional strikes and maritime attacks continue to escalate."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 94
      },
      "behavior": {
        "precision": 0.81,
        "aggression": 0.65
      }
    },
    "israel": {
      "metrics": {
        "militaryPower": 88
      },
      "behavior": {
        "precision": 0.79,
        "aggression": 0.76
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 72
      },
      "behavior": {
        "precision": 0.62,
        "aggression": 0.78
      }
    }
  },
  "global": {
    "nuclearIndex": 58,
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
      "date": "Dec 17",
      "text": "Iran hits at least 8 oil tankers across the Middle East as attacks spread beyond the Strait of Hormuz.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMiqAFBVV95cUxPdWtPdVdEdDMwRG1aZTY5VThTMUEtNGlpb1VwODJDTnFxc2RhVHZDd0hJNV90SlBFcU9qb0ZlaEpyYmNHRWRsX2ZkTUV3WjhIUnFkVDV1MXl5Y1I3UmduNHh0WG9Ld2JEZGVYSU02X2VVcWI1YklJNWRTUDVDSmlXR25Jc25NcHdJS180ZGdCel9KSk9xWGZFZVUwMk5oNjZnWjBHSlVGOGnSAa4BQVVfeXFMTk5kV3VwYzJwQVBIZDB0b1J6TWliNC1ZM2NLTi1ZNC12c1UtV1V6T0tCTHcxMC1QTHlZRW5kU2FvT3F5dnhKR2tyTjR4ZzdKekRBSFF3VXlmOXhyYTBpY2pKNHRRaVdDSkwwa0djLXpGaHo0Y0hyNFFMdEx4WFliY0o3aTdLbXJsblE5UTN0V0hxd0ZBOGEtLXdWM1lOXzFlTzRjRjBHOENpcXdWN2tR?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Google News",
      "latestSinceUpdate": 2830
    },
    {
      "date": "Dec 17",
      "text": "Israel carries out strikes in Lebanon following internal political transitions and government restructuring.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News",
      "latestSinceUpdate": 2830
    },
    {
      "date": "Dec 17",
      "text": "Reports surface criticizing U.S. military lodging decisions during Operation Epic Fury regarding civilian proximity.",
      "severity": "info",
      "sourceUrl": null,
      "sourceName": "Google News",
      "latestSinceUpdate": 2830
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
      "perspective": "Western & Israeli",
      "headline": "Targeted Operations and Diplomatic Pressures",
      "summary": "Officials maintain defensive postures while weighing potential nuclear negotiations against ongoing maritime security threats in the Persian Gulf and Lebanon. Strategic pauses are being evaluated to test diplomatic openings.",
      "tone": "skeptical",
      "latestSinceUpdate": 2829
    },
    {
      "perspective": "Iranian & Regional",
      "headline": "Resistance to Foreign Pressure and Maritime Retaliation",
      "summary": "Tehran and allied networks continue asymmetric responses, targeting shipping lanes and demanding compensation from regional actors while asserting readiness to counter pre-emptive military moves.",
      "tone": "defiant",
      "latestSinceUpdate": 2829
    }
  ]
});

export default LATEST_SNAPSHOT;
