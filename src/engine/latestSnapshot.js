export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2885,
  "lastUpdated": "2027-01-01",
  "lastSyncedAt": "2027-01-01T15:53:20.980Z",
  "warDay": 308,
  "summary": "Oil prices recorded their biggest annual gain in five years amid ongoing maritime disruptions in the Strait of Hormuz and discussions surrounding renewed U.S. military strikes against Iran.",
  "lastNarrativeUpdate": "2027-01-01",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.1,
    "durationDays": 2,
    "summary": "No formal ceasefire is in place as military engagements and regional hostilities persist into 2027."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 95
      },
      "behavior": {
        "precision": 0.85,
        "aggression": 0.72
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
        "militaryPower": 72
      },
      "behavior": {
        "precision": 0.55,
        "aggression": 0.68
      }
    }
  },
  "global": {
    "nuclearIndex": 48,
    "escalationLevel": 74,
    "oilDisruption": 80,
    "tradeImpact": 71,
    "sanctionsPressure": 66,
    "globalPressure": 85,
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
      "date": "Jan 01",
      "text": "Iran reports multiple oil tankers catching fire after hitting naval mines in the Strait of Hormuz while hosting regional diplomatic talks.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMivwFBVV95cUxPUHg4eGctbkJjNGFsZFBPc045dlpLNzJBbjdrR3FNRkRPRnNFei1nalJxdE1CTlREazNULXFoX045Tm5zZ29WY0lIYnlmSVN6dGNhMTZiYlkwVVU4Yzdab29ZbG1yZC0xclp2WWg4ck9PUGV3WHdYX2hUaDRQMVpPYk5EdG96Qjg0Zl9zQ1d0eHBGZHp3TDZPbV9adHFyYzhjR29CYl9oU1RncWQySUxSdGJRVTRNRWNsa0R2REFXSQ?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Reuters",
      "latestSinceUpdate": 2885
    },
    {
      "date": "Jan 01",
      "text": "U.S. leadership weighs a new round of major military strikes against Iran as oil markets react to prolonged conflict conditions.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2885
    },
    {
      "date": "Jan 01",
      "text": "Israeli military reports striking a weapons shipment in Lebanon intended for Hezbollah amid continued regional friction.",
      "severity": "warning",
      "sourceUrl": "https://news.google.com/articles/CBMiyAFBVV95cUxNVy1JWWhOeGJIdk82by12RmlrWTd6NXZrS084Z1FsWjJPOVlVSi1MMExRWFdKTkc4M1NzY3hMZmNsbm5NeTNVNnJLVTlIcjJFc1FtVW9BNUs5ekFBTTFuTGZTV2w0VGMwaGUzclZjTFFWbHZWZ0Q0QThMTloxVVVEY3hHdVhKdGdJTzgxT2xkWDViQ3kwbWdvT1JacU0wd3JjSFV3SzlpOEFpVTBYOE1pQXowcklVdzc3M2k2cWJqdm04MU01dENMQw?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Reuters",
      "latestSinceUpdate": 2885
    }
  ],
  "sourceStatuses": [
    {
      "source": "Google News RSS",
      "status": "ok (14 headlines)"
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
      "headline": "Weighing Deterrence and Intervention",
      "summary": "Washington evaluates further military options to counter regional proxy activities and secure vital maritime chokepoints. Policymakers emphasize readiness to protect strategic interests against persistent threats.",
      "tone": "skeptical",
      "latestSinceUpdate": 2883
    },
    {
      "perspective": "Iran",
      "headline": "Readiness for Regional Defense",
      "summary": "Iranian officials warn that any renewed U.S. attacks will provoke a broad regional response. Tehran maintains defensive postures while addressing disruptions in key shipping lanes.",
      "tone": "defiant",
      "latestSinceUpdate": 2883
    },
    {
      "perspective": "Israel",
      "headline": "Northern Front Vigilance",
      "summary": "Israeli security forces remain on high alert following arms shipments interdicted in Lebanon and concerns over militant groups exploiting instability in neighboring Syria. Authorities coordinate closely with allies on threat mitigation.",
      "tone": "anxious",
      "latestSinceUpdate": 2883
    }
  ]
});

export default LATEST_SNAPSHOT;
