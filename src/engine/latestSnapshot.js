export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2788,
  "lastUpdated": "2026-11-30",
  "lastSyncedAt": "2026-11-30T23:17:47.307Z",
  "warDay": 276,
  "summary": "Tensions remain high in the Middle East with ongoing confrontations in the Strait of Hormuz, US actions against Iranian blockade attempts, and continued conflict between Israel and Hezbollah.",
  "lastNarrativeUpdate": "2026-11-30",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.08,
    "durationDays": 21,
    "summary": "No active ceasefire or de-escalation efforts are reported between major belligerents."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 90
      },
      "behavior": {
        "precision": 0.8,
        "aggression": 0.7
      }
    },
    "israel": {
      "metrics": {
        "militaryPower": 75
      },
      "behavior": {
        "precision": 0.7,
        "aggression": 0.6
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 60
      },
      "behavior": {
        "precision": 0.5,
        "aggression": 0.8
      }
    }
  },
  "global": {
    "nuclearIndex": 65,
    "escalationLevel": 80,
    "oilDisruption": 85,
    "tradeImpact": 76,
    "sanctionsPressure": 63,
    "globalPressure": 82,
    "allianceInfluence": 46
  },
  "alliance": {
    "russiaIntelSupport": false,
    "chinaEconomicSupport": false,
    "s400Active": false,
    "mosaicDefense": false,
    "unscShield": true
  },
  "recentEvents": [
    {
      "date": "Nov 29",
      "text": "Blasts reported in southern Iran; Houthis claim Saudi attack.",
      "severity": "warning",
      "sourceUrl": "https://news.google.com/articles/CBMiuwFBVV95cUxNbTFRV0Q4QTNwcHFjVGtvZ0NlSXpDZHpjWkxXeFlNdEYyQmZhWUY2RVotaVFtZnJjUlF3R1RlWXdUeC1ZNy1KYjFYdFpMTHJSNnNYVU9VOHlHTkU1eE5kVWgwWG9HLWVYeVhoSS1vdjhvMndqRkxJYm81R3hmQ0lnN2N2N3ByMTZDQXVIMkZxc3RPR0I3TUQ0VFdQd2YwU0x1MUVJTWNQdVZONGRQdHI1YkVkYlNQWnRLN1pn0gHAAUFVX3lxTFA1bGxkYUFYZGFpSGlPOGw2bzVkVlN5TWRNeDhqWktaa3pnYlBoaVROU29iQ0EtTTZqVjNSSmc2TkY4WUY0d0VJYm15bFhYSk1vQUJJVFE5TGhiQnJTZmozbXpZUWZnTGxDQU1lNHl2RVl0QUxDU2wwRGJkVXBVVTg2dXV4RlI1cVBCMmF2cGF5RGJVS1V2dEJ1eU1rUUR1ZE14SmVFTFFNZ3owWFRlRHZIbWRrdGNZODl6MVdQWVROOQ?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Al Jazeera",
      "latestSinceUpdate": 2788
    },
    {
      "date": "Nov 29",
      "text": "Iran calls seized Starlink gear 'lawful spoils', does not address reported military use.",
      "severity": "info",
      "sourceUrl": "https://news.google.com/articles/CBMi1gFBVV95cUxNMnFsX3MzWEtVQ0VvMFBlRkxoU3F2ZHJETkRERzloM1pKemYzd2htcXlVdTRVeFpGNEo4QzNfblJNaVRBMkZXYnpxY1pLZHUxLWc2SlJZTzVTaUJDa0ZaaDRKYl9GTV9uLUEtRFVDQ0hnUE1yV1pHSUZ5dFU3WlpTRGVUdVhpd3luT2RoUjRQUDVTU3JNSzBvbThVdlhrbVVLajdLRUdubk5VenVHd3lwLWZ5d2I3YzFaQUN0WXEtMFF0T3ZqaDloUW1XdzNWdkl4eEtBWDBB?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Reuters",
      "latestSinceUpdate": 2788
    },
    {
      "date": "Nov 29",
      "text": "Iran vows Strait of Hormuz to remain closed after drone shot down.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMivwFBVV95cUxQYzBBRkZMZURBWnVObzlNUWJSQ2RMMmRtSUdWN1QwMVpaZExyRVNwOFBHRXRnTDhvaG1mR3dITTdJSUdVclFUcEwtQkx3RDYtVjA1LXpjZkFJcDdaTVR3RUQxZWZWTzRmSUdYRUNyWHNoc1dnM0JhQVhnM0NOaHNRa0hJLWQtSUJzalFCVUNRNWxDaVhYemRoYjV5MnZGSUw1ODY2ZE5NNkU5dHBSTFdFcGdhaUZjcFB5YXIyZ3dzc9IBxAFBVV95cUxPX0I3SFpIUU1YREVJdEV3MjFZd2VtcjRlQmFTd3lBYUxub295Qk5WX25vbEdMNlQ3clhNZmdRUjZOUGJab0Z3b1IwTlRuSEM4NmRyajJteUFWQnBQWTZrbWRPOW8wU2Eyb0Fxc0ZFNVVkV0Iwd3RXbkxtWEZjdGZRcEZUR1BveHg4RkF1MjNIMnE2Mkg2Si1vVnBaUTVqWkdFaUtJUUhXMmRSUFhMMTZjZllDQTRHa1ZSTE44WVJJMUZnX05F?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Al Jazeera",
      "latestSinceUpdate": 2788
    },
    {
      "date": "Nov 29",
      "text": "Third tanker hits naval mine in Strait of Hormuz, IRGC claims.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMihAFBVV95cUxNcDJfbC1GLXJiWGxuWS15c0hGcTZiNGpkdDFERDgyRUctT2k2T0xQVjg3NWhsREl0Tjl2OGhCaERFYVdmNE9WVlFFUi1pYlhNQXhYeFZjMWVoaEkyS1U0Y2NiX2hKTnVOaXJPUkpaYjNPSC1zSlowd0tIcXRDX2YyUG1ZSk3SAYoBQVVfeXFMTjBTcUtiMng3STQtT2tHQ2VvenRseDJ4VC1XcmttSXh3Ny1JaEtycDNtSmhRMzRHQk9UUk13UXltT0ZFLWJFWE1YenJPaXMya2RMMGdMWk56dTl0dGJhWDdEWFpUa0JzYmMwSkpBVi1YUndFd19EMUJHOU1CWEVyVHRHS2JaVjhFRXlB?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "CNBC",
      "latestSinceUpdate": 2788
    },
    {
      "date": "Nov 29",
      "text": "US forces destroy Iranian sea drone attempting to lay mines in Strait of Hormuz.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMitAFBVV95cUxQNlhNazFVb1hIcFVyaXdEVGo4WlZkSjNnYzZXbUtmNE9Rd2ZGdzdyTHVjSFhVcE1ZcEowdlI2TUFMaGZhMWJPcFdSdUItZFJ3Z0x5bkgtbmcwOEVEUWRSZFotUUtXVTNZVzl0a2Q4Vl8zNnRLVl94OGJwcnZZbkpYVVdfRU1Pa2ttM1lWMGlSZmV0S1Jub1p4c0VvbXlfYlA1OE44dGZHMmZRYU9qUVZyZmg3QXHSAboBQVVfeXFMUEN2bkV0WXh4Z1ZpRG5qX1RTeHQ1TEdEd25tcXZOanRqZ3JjUy01S3ZZNmMwa3FzZk1QYzJlVERlM0RXZXdzM0Z6ekFZTnZIVEkyV2o5X29naEpVbE5tZ08ySzNCZEJlQldnZmdqRk1HMTk1WHZId3RFX1lWRXNKcmJDZ1hwQzZSNERkQkZPb1hWVnZyS3k2Y2JMUnN5UElmZmdHa2dtSDhuZXVRck5oSG9vMENfSjdyS2pB?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Fox News",
      "latestSinceUpdate": 2788
    },
    {
      "date": "Nov 29",
      "text": "US strikes a merchant ship trying to breach its blockade of Iranian ports.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMiqAFBVV95cUxNVTZNR0tfZHB4Qm11eFRLSFJNQjZNejlab0p2TVUzdjBwR1Bsby0xbkZXNVdGbGlBSmJVWGRrVFRhaDVmcW9OTllRcHdYa2VOUjczdkdlQmFGZFZsMm9iUlVKcDZsZkZUYVVFLWFucUlzTnhPYUFpNXlESWd0cDJHbjlMVjlpdVhEX21fSGZLZzlmYks4a21YRUpJSnhDYVFNNlR1MVVld3o?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "AP News",
      "latestSinceUpdate": 2788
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
      "perspective": "Iran",
      "headline": "Defiance and Retaliation Amid Blockade",
      "summary": "Iran denies drone attacks and Starlink use, warning of a 'crushing response' to US attacks and asserting its right to close the Strait of Hormuz after claiming tankers hit mines. Tehran views US actions as aggressive enforcement of an illegal blockade.",
      "tone": "defiant",
      "latestSinceUpdate": 2786
    },
    {
      "perspective": "US/Israel",
      "headline": "Escalation Planning and Blockade Enforcement",
      "summary": "The US and Israel are reportedly planning renewed strikes on Iran, while US forces enforce a blockade against Iranian ports, disabling a merchant vessel attempting to breach it. This perspective emphasizes deterring Iranian aggression and maintaining regional security.",
      "tone": "strained",
      "latestSinceUpdate": 2786
    },
    {
      "perspective": "Regional Actors",
      "headline": "Yemen and Lebanon Tensions Persist",
      "summary": "The Saudi-led coalition indicates the Yemen war could end if Houthis negotiate, while Hezbollah rejects internationalizing a framework agreement with Israel. These events highlight ongoing regional complexities and proxy conflicts.",
      "tone": "anxious",
      "latestSinceUpdate": 2786
    }
  ]
});

export default LATEST_SNAPSHOT;
