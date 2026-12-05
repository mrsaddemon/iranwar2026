export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2795,
  "lastUpdated": "2026-12-05",
  "lastSyncedAt": "2026-12-05T04:46:01.305Z",
  "warDay": 281,
  "summary": "Strait of Hormuz shipping disruptions persist alongside escalating regional skirmishes and political friction in Lebanon, even as diplomatic signals emerge from Washington and Tehran.",
  "lastNarrativeUpdate": "2026-12-05",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.1,
    "durationDays": 21,
    "summary": "No formal ceasefire or cessation of hostilities is currently active between the warring parties."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 92
      },
      "behavior": {
        "precision": 0.84,
        "aggression": 0.65
      }
    },
    "israel": {
      "metrics": {
        "militaryPower": 88
      },
      "behavior": {
        "precision": 0.86,
        "aggression": 0.62
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 64
      },
      "behavior": {
        "precision": 0.52,
        "aggression": 0.71
      }
    }
  },
  "global": {
    "nuclearIndex": 48,
    "escalationLevel": 74,
    "oilDisruption": 68,
    "tradeImpact": 62,
    "sanctionsPressure": 66,
    "globalPressure": 82,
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
      "date": "Dec 05",
      "text": "A US F-16 fighter jet went down near the Strait of Hormuz, with the pilot safely recovered.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMigwFBVV95cUxNVzFDVmhfUHJYMHBfcUNxalFrX0xqZ01QemlhUEpPRGRKWWhOUE5FZGg3ZnBKaXVHSVVpY2JvQzZnUmJRNk1mMFhtU2x3U2d1NHZzZlR0MXo5Y2tOakdhcndIdGgxd3RNcmZNQ2pNcXBNUjZaOWt4dF9ycF9aeTRGVnNSTQ?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Google News",
      "latestSinceUpdate": 2795
    },
    {
      "date": "Dec 05",
      "text": "An LNG carrier was struck by a projectile in the Strait of Hormuz amid ongoing commercial shipping hazards.",
      "severity": "critical",
      "sourceUrl": null,
      "sourceName": "Google News",
      "latestSinceUpdate": 2795
    },
    {
      "date": "Dec 05",
      "text": "Hezbollah supporters and Lebanese troops clashed amid protests over government moves regarding an explosives case.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News",
      "latestSinceUpdate": 2795
    },
    {
      "date": "Dec 05",
      "text": "Iranian leadership stated readiness for dialogue while maintaining firm conditions for ending the conflict.",
      "severity": "info",
      "sourceUrl": null,
      "sourceName": "Google News",
      "latestSinceUpdate": 2795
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
      "perspective": "United States",
      "headline": "Defending Maritime Commerce and Deterrence",
      "summary": "Washington maintains that military operations in the region are necessary to protect international shipping lanes and counter Iranian escalation. Officials continue to balance defensive postures with assessments of potential future strikes.",
      "tone": "defiant",
      "latestSinceUpdate": 2795
    },
    {
      "perspective": "Iran",
      "headline": "Resistance to Foreign Pressure and Openness to Conditional Talks",
      "summary": "Tehran asserts its defensive stance in the Persian Gulf and Strait of Hormuz while signaling a theoretical willingness to engage in diplomatic dialogue on its own terms. Domestic and regional allied networks continue to exert pressure on adversary positions.",
      "tone": "skeptical",
      "latestSinceUpdate": 2795
    },
    {
      "perspective": "Regional/Lebanon",
      "headline": "Spillover Pressures and Domestic Instability",
      "summary": "Internal tensions in Lebanon involving Hezbollah and state security forces reflect the broader strain of the regional conflict. Local actors navigate heightened friction amidst ongoing security incidents.",
      "tone": "anxious",
      "latestSinceUpdate": 2795
    }
  ]
});

export default LATEST_SNAPSHOT;
