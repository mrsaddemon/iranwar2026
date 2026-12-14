export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2815,
  "lastUpdated": "2026-12-14",
  "lastSyncedAt": "2026-12-14T22:16:49.630Z",
  "warDay": 290,
  "summary": "Strait of Hormuz tanker disruptions and regional strikes continue as diplomatic maneuvering and political transitions unfold in Israel and the United States.",
  "lastNarrativeUpdate": "2026-12-14",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.08,
    "durationDays": 14,
    "summary": "No active ceasefire is in place as maritime and regional hostilities persist."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 92
      },
      "behavior": {
        "precision": 0.88,
        "aggression": 0.65
      }
    },
    "israel": {
      "metrics": {
        "militaryPower": 85
      },
      "behavior": {
        "precision": 0.85,
        "aggression": 0.72
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 70
      },
      "behavior": {
        "precision": 0.62,
        "aggression": 0.78
      }
    }
  },
  "global": {
    "nuclearIndex": 55,
    "escalationLevel": 78,
    "oilDisruption": 72,
    "tradeImpact": 66,
    "sanctionsPressure": 66,
    "globalPressure": 84,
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
      "date": "Dec 13",
      "text": "IRGC reports multiple commercial tankers struck by mines in the Strait of Hormuz, causing severe disruptions to Gulf oil exports.",
      "severity": "critical",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2815
    },
    {
      "date": "Dec 13",
      "text": "Iran claims responsibility for a drone attack targeting a Kuwaiti air base utilized by US forces.",
      "severity": "warning",
      "sourceUrl": "https://news.google.com/articles/CBMiyAFBVV95cUxNS0YxSWF3RWJERXcyUHU0bnhDREtsSmc2RFR6QUgybjdZMjR4OWRBcTRnbjF1dGNtYkdNc1ZjRWgzY3NKSGczTktvUDRLN09fcmVTdkQ2eExDc0xFY1JJNmlmRFdwdy1MM3E2N0tSSlZQVkxReE5PU1N3T0lHUzZYRnJjV0RtclVVUnFwM1NFSGh3QTcydG00OFh1OHdPeDB6LUtRd0w3VndaRU00VDkwYmptWEYwMUhuMHJORHlaemVycU1HYkVrYQ?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "WTOP News",
      "latestSinceUpdate": 2815
    },
    {
      "date": "Dec 13",
      "text": "US President Donald Trump states that any decision to strike Iran rests with Israel, while advising caution pending a new Israeli government formation.",
      "severity": "info",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2815
    },
    {
      "date": "Dec 13",
      "text": "Israeli airstrikes target Hezbollah weapons storage sites in Lebanon amid ongoing domestic political tension and fallout from past security incidents.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2815
    }
  ],
  "sourceStatuses": [
    {
      "source": "Google News RSS",
      "status": "ok (17 headlines)"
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
      "headline": "Legislative Scrutiny and Strategic Review",
      "summary": "Lawmakers are intensifying oversight and pushing resolutions to end the conflict, while military nominees face rigorous questioning on strategy and force protection following casualties.",
      "tone": "strained",
      "latestSinceUpdate": 2812
    },
    {
      "perspective": "Iran",
      "headline": "Asymmetric Deterrence and Energy Pressures",
      "summary": "Tehran responds to energy shortages and blackouts while expanding maritime warnings in the Strait of Hormuz to counter economic blockades and foreign pressure.",
      "tone": "defiant",
      "latestSinceUpdate": 2812
    },
    {
      "perspective": "Israel",
      "headline": "Regional Alignment and Border Security",
      "summary": "Israeli leadership weighs the timing of potential regime-focused actions while managing border security and navigating an intensifying political power struggle in Lebanon.",
      "tone": "skeptical",
      "latestSinceUpdate": 2812
    }
  ]
});

export default LATEST_SNAPSHOT;
