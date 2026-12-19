export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2833,
  "lastUpdated": "2026-12-19",
  "lastSyncedAt": "2026-12-19T20:28:29.351Z",
  "warDay": 295,
  "summary": "Oil prices surged as Iran escalated tanker attacks in the Persian Gulf and Houthis struck Jazan, even as Israel reportedly paused some strikes amid potential nuclear talks.",
  "lastNarrativeUpdate": "2026-12-19",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.1,
    "durationDays": 14,
    "summary": "No formal ceasefire is in effect, though Israel has temporarily halted some strikes amid nascent diplomatic discussions."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 95
      },
      "behavior": {
        "precision": 0.85,
        "aggression": 0.65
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
        "militaryPower": 65
      },
      "behavior": {
        "precision": 0.5,
        "aggression": 0.75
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
      "date": "Dec 18",
      "text": "IRGC reports two tankers on fire in the Strait of Hormuz amid expanded Iranian maritime attacks.",
      "severity": "critical",
      "sourceUrl": null,
      "sourceName": "Google News",
      "latestSinceUpdate": 2833
    },
    {
      "date": "Dec 18",
      "text": "Israel halts certain Iran strikes following U.S. statements regarding progress toward nuclear talks.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News",
      "latestSinceUpdate": 2833
    },
    {
      "date": "Dec 18",
      "text": "Reports emerge that U.S. military personnel were boarded in Gulf hotels during Operation Epic Fury, raising civilian safety concerns.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News",
      "latestSinceUpdate": 2833
    },
    {
      "date": "Dec 18",
      "text": "Global coal use hits a record 8.9 billion metric tons in 2026, defying expectations of decline.",
      "severity": "info",
      "sourceUrl": "https://news.google.com/articles/CBMimAFBVV95cUxNSld2dWgwS2NWSEhrMU45dktMMEdRcnVZUkdaM2ZaZV9ITEU0WHZSWHVQa256SkR2Ul9iQmV2N3VzMFZSTlREZWZYM3loV0lQRnpHcHBCTVowSW9iTWUwUUdEM1FXN1NFWE4zR1JfQ0Q5R3VqNXBvNTdsNHRnOUhucldMdEY0c1JOV0NKNGFLeW5OcEl3dnBTTw?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Google News",
      "latestSinceUpdate": 2833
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
