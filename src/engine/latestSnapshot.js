export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2829,
  "lastUpdated": "2026-12-19",
  "lastSyncedAt": "2026-12-19T01:35:37.455Z",
  "warDay": 295,
  "summary": "Oil prices climbed past $88 per barrel as Iranian tanker attacks expanded beyond the Strait of Hormuz, while diplomatic talks and military actions continued involving Israel, the U.S., and regional proxy forces.",
  "lastNarrativeUpdate": "2026-12-19",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.15,
    "durationDays": 14,
    "summary": "No formal ceasefire is in effect, though localized tactical pauses and diplomatic maneuverings regarding nuclear talks are reported."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 92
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
        "precision": 0.83,
        "aggression": 0.7
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 74
      },
      "behavior": {
        "precision": 0.6,
        "aggression": 0.75
      }
    }
  },
  "global": {
    "nuclearIndex": 62,
    "escalationLevel": 71,
    "oilDisruption": 68,
    "tradeImpact": 62,
    "sanctionsPressure": 65,
    "globalPressure": 81,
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
      "text": "The IRGC reported two oil tankers on fire in the Persian Gulf amid expanding attacks, while oil prices gained over 5% for the week.",
      "severity": "critical",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2829
    },
    {
      "date": "Dec 17",
      "text": "Israel temporarily halted strikes on Iran following claims of progress toward nuclear talks, though regional clashes and missile threats persist.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2829
    },
    {
      "date": "Dec 17",
      "text": "Reports emerged criticizing the U.S. military for housing personnel in Gulf hotels during Operation Epic Fury, raising civilian safety concerns.",
      "severity": "info",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2829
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
