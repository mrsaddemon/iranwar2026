export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2869,
  "lastUpdated": "2026-12-27",
  "lastSyncedAt": "2026-12-27T23:59:35.348Z",
  "warDay": 303,
  "summary": "Military operations continue across Lebanon and the Strait of Hormuz amid ongoing regional strikes, internal US strategic assessments, and supply route adjustments.",
  "lastNarrativeUpdate": "2026-12-27",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.08,
    "durationDays": 2,
    "summary": "No formal ceasefire or cessation of hostilities is currently in effect between the engaged parties."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 91
      },
      "behavior": {
        "precision": 0.82,
        "aggression": 0.75
      }
    },
    "israel": {
      "metrics": {
        "militaryPower": 84
      },
      "behavior": {
        "precision": 0.8,
        "aggression": 0.88
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 68
      },
      "behavior": {
        "precision": 0.58,
        "aggression": 0.72
      }
    }
  },
  "global": {
    "nuclearIndex": 42,
    "escalationLevel": 78,
    "oilDisruption": 81,
    "tradeImpact": 72,
    "sanctionsPressure": 66,
    "globalPressure": 86,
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
      "date": "Dec 27",
      "text": "Israeli airstrikes continue across eastern and southern Lebanon following the targeted killing of a Hezbollah military commander.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMixgFBVV95cUxQbVVkOEJIM1lSakhoWjBfUzhJVnh4UHVnVEZSRjlRc01DVlBCTTdPOTNIXzZuckJiQUxwMVk4WnpMUjhkYXJzbThsbGZQOXEwVTIxazktVnB3TFdNY29NVUtkX2haeUdtSjV5SmZEY18zZmRKVzJha2xUd1BtRVFyU2M2ZVZpeXUtVzFRZm1mQmdSMjZld2RFbHNDNWIyR3dNRWIxTm4tNE05ak5kN2VBcW0zTm5TcGh5TUZ2Y3phbUt4TXRfQ3c?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Reuters",
      "latestSinceUpdate": 2869
    },
    {
      "date": "Dec 26",
      "text": "Reports emerge indicating the Strait of Hormuz blockade is driving significant shifts in maritime transit, with Iran facilitating passage for Chinese vessels.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2869
    },
    {
      "date": "Dec 25",
      "text": "Leaked US Air Force studies indicate supply and munition strains resulting from the ongoing conflict with Iran.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2869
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
      "perspective": "United States / Allied",
      "headline": "Deterrence and Maritime Security Maintained",
      "summary": "Washington maintains pressure on Tehran and regional proxies while assessing military readiness and monitoring critical maritime choke points. Officials emphasize the need to safeguard energy corridors despite ongoing attacks.",
      "tone": "strained",
      "latestSinceUpdate": 2865
    },
    {
      "perspective": "Iran / Axis of Resistance",
      "headline": "Defensive Posture Against Foreign Threats",
      "summary": "Tehran and allied regional groups condemn ongoing threats and military actions, asserting their right to respond to provocations. Regional militias continue asymmetric operations targeting maritime and allied infrastructure.",
      "tone": "defiant",
      "latestSinceUpdate": 2865
    },
    {
      "perspective": "Israel",
      "headline": "Enforcing Security Along Northern Borders",
      "summary": "Israeli defense officials maintain that targeted operations against Hezbollah leadership are necessary to prevent cross-border threats. The recent strikes near Beirut reflect a hardline approach to ceasefire violations.",
      "tone": "anxious",
      "latestSinceUpdate": 2865
    },
    {
      "perspective": "Global Energy Markets",
      "headline": "Persistent Supply Chain Pressures",
      "summary": "Energy analysts note that ongoing disruptions in the Strait of Hormuz and risks to tanker traffic continue to drive volatility in oil prices. Traders navigate heightened risks amid prolonged maritime blockades.",
      "tone": "skeptical",
      "latestSinceUpdate": 2865
    }
  ]
});

export default LATEST_SNAPSHOT;
