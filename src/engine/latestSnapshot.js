export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2879,
  "lastUpdated": "2026-12-30",
  "lastSyncedAt": "2026-12-30T22:55:18.927Z",
  "warDay": 306,
  "summary": "As the conflict enters its 306th day, tensions expand to include US strikes and Cuban counter-threats in the Caribbean alongside ongoing kinetic and cyber operations involving Israel, the US, and Iran across the Middle East.",
  "lastNarrativeUpdate": "2026-12-30",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.1,
    "durationDays": 2,
    "summary": "No active ceasefire or truce is currently in place across the primary conflict theaters."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 96
      },
      "behavior": {
        "precision": 0.85,
        "aggression": 0.74
      }
    },
    "israel": {
      "metrics": {
        "militaryPower": 84
      },
      "behavior": {
        "precision": 0.88,
        "aggression": 0.8
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 72
      },
      "behavior": {
        "precision": 0.62,
        "aggression": 0.71
      }
    }
  },
  "global": {
    "nuclearIndex": 58,
    "escalationLevel": 82,
    "oilDisruption": 45,
    "tradeImpact": 47,
    "sanctionsPressure": 67,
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
      "date": "Dec 28",
      "text": "Reports highlight renewed US consideration of offensive operations in Iran alongside recent Israeli cyber and military strikes in Tehran.",
      "severity": "critical",
      "sourceUrl": null,
      "sourceName": "Google News",
      "latestSinceUpdate": 2879
    },
    {
      "date": "Dec 29",
      "text": "Cuba weighs potential military responses supported by Iran following US strikes targeting Havana and highlighting regional energy chokepoints.",
      "severity": "critical",
      "sourceUrl": null,
      "sourceName": "Google News",
      "latestSinceUpdate": 2879
    },
    {
      "date": "Dec 30",
      "text": "Israeli military forces strike weapons shipments in Lebanon intended for Hezbollah, prompting high alert status and warnings of retaliation.",
      "severity": "warning",
      "sourceUrl": "https://news.google.com/articles/CBMiyAFBVV95cUxNVy1JWWhOeGJIdk82by12RmlrWTd6NXZrS084Z1FsWjJPOVlVSi1MMExRWFdKTkc4M1NzY3hMZmNsbm5NeTNVNnJLVTlIcjJFc1FtVW9BNUs5ekFBTTFuTGZTV2w0VGMwaGUzclZjTFFWbHZWZ0Q0QThMTloxVVVEY3hHdVhKdGdJTzgxT2xkWDViQ3kwbWdvT1JacU0wd3JjSFV3SzlpOEFpVTBYOE1pQXowcklVdzc3M2k2cWJqdm04MU01dENMQw?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Google News",
      "latestSinceUpdate": 2879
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
