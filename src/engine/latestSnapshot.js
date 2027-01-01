export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2883,
  "lastUpdated": "2027-01-01",
  "lastSyncedAt": "2027-01-01T00:15:05.983Z",
  "warDay": 308,
  "summary": "Oil prices reached a five-year annual high amid heightened regional tensions as U.S. leadership weighs renewed military strikes against Iran and naval mine incidents impact Strait of Hormuz tanker traffic.",
  "lastNarrativeUpdate": "2027-01-01",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.9,
    "durationDays": 2,
    "summary": "No active ceasefire is in place as military preparations and maritime incidents continue across the region."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 95
      },
      "behavior": {
        "precision": 0.88,
        "aggression": 0.72
      }
    },
    "israel": {
      "metrics": {
        "militaryPower": 88
      },
      "behavior": {
        "precision": 0.85,
        "aggression": 0.75
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 72
      },
      "behavior": {
        "precision": 0.6,
        "aggression": 0.68
      }
    }
  },
  "global": {
    "nuclearIndex": 64,
    "escalationLevel": 78,
    "oilDisruption": 65,
    "tradeImpact": 61,
    "sanctionsPressure": 66,
    "globalPressure": 83,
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
      "date": "Dec 30",
      "text": "Seven tankers caught fire after hitting naval mines in the Strait of Hormuz, according to Iranian reports.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMivwFBVV95cUxPUHg4eGctbkJjNGFsZFBPc045dlpLNzJBbjdrR3FNRkRPRnNFei1nalJxdE1CTlREazNULXFoX045Tm5zZ29WY0lIYnlmSVN6dGNhMTZiYlkwVVU4Yzdab29ZbG1yZC0xclp2WWg4ck9PUGV3WHdYX2hUaDRQMVpPYk5EdG96Qjg0Zl9zQ1d0eHBGZHp3TDZPbV9adHFyYzhjR29CYl9oU1RncWQySUxSdGJRVTRNRWNsa0R2REFXSQ?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Google News",
      "latestSinceUpdate": 2883
    },
    {
      "date": "Dec 31",
      "text": "U.S. leadership convened national security meetings to weigh a new round of major strikes against Iran.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News",
      "latestSinceUpdate": 2883
    },
    {
      "date": "Dec 31",
      "text": "Israeli security cabinet convened on high alert amid rising risks of regional military escalation.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News",
      "latestSinceUpdate": 2883
    },
    {
      "date": "Dec 31",
      "text": "Israeli military reported striking a weapons shipment in Lebanon intended for Hezbollah.",
      "severity": "warning",
      "sourceUrl": "https://news.google.com/articles/CBMiyAFBVV95cUxNVy1JWWhOeGJIdk82by12RmlrWTd6NXZrS084Z1FsWjJPOVlVSi1MMExRWFdKTkc4M1NzY3hMZmNsbm5NeTNVNnJLVTlIcjJFc1FtVW9BNUs5ekFBTTFuTGZTV2w0VGMwaGUzclZjTFFWbHZWZ0Q0QThMTloxVVVEY3hHdVhKdGdJTzgxT2xkWDViQ3kwbWdvT1JacU0wd3JjSFV3SzlpOEFpVTBYOE1pQXowcklVdzc3M2k2cWJqdm04MU01dENMQw?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Google News",
      "latestSinceUpdate": 2883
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
