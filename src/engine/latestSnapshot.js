export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2852,
  "lastUpdated": "2026-12-24",
  "lastSyncedAt": "2026-12-24T02:43:19.958Z",
  "warDay": 300,
  "summary": "As the Iran war reaches Day 300, fighting continues in the Strait of Hormuz alongside ongoing regional strikes and mixed signals from U.S. and Israeli leadership regarding future military escalation.",
  "lastNarrativeUpdate": "2026-12-24",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.1,
    "durationDays": 2,
    "summary": "No formal ceasefire is in place as maritime clashes and regional airstrikes persist."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 95
      },
      "behavior": {
        "precision": 0.88,
        "aggression": 0.55
      }
    },
    "israel": {
      "metrics": {
        "militaryPower": 85
      },
      "behavior": {
        "precision": 0.85,
        "aggression": 0.65
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 65
      },
      "behavior": {
        "precision": 0.62,
        "aggression": 0.7
      }
    }
  },
  "global": {
    "nuclearIndex": 42,
    "escalationLevel": 68,
    "oilDisruption": 60,
    "tradeImpact": 55,
    "sanctionsPressure": 65,
    "globalPressure": 79,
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
      "date": "Dec 22",
      "text": "Strikes target Yemen's Sanaa as tanker attacks continue in the Strait of Hormuz, reaching a new weekly record.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMiW0FVX3lxTE4tb0VKSkxjc3JidW44SFR2NzV0Nkw5QlVieVl3Z3VuR2paOGY3TXNzdm1zRjVqa3BUZHZkYy1RQU40WDg3T001NmpQWVRIYmJFTi1xdUxjMzlKYzg?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "BBC",
      "latestSinceUpdate": 2852
    },
    {
      "date": "Dec 22",
      "text": "U.S. officials state there is no immediate plan for further military action following discussions between President Trump and Israel's Eisenkot, though conflicting reports note ongoing deliberation.",
      "severity": "warning",
      "sourceUrl": "https://news.google.com/articles/CBMiW0FVX3lxTFBNX0hHV1h4VzlTNDZ6Zzd1d2tTOU1WZFVXLXdPd2RSd1ZDZ3ZocU5YYzRualloWTlSTDI2OWwwSHcxTkNoZkFqYXNmTk5kSDFYUTVoR3RUakVkLUk?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "BBC",
      "latestSinceUpdate": 2852
    },
    {
      "date": "Dec 22",
      "text": "Israeli forces launch new strikes on Hezbollah weapons sites in eastern Bekaa amid warnings of renewed conflict.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2852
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
      "headline": "Evaluating Next Steps Amid Hormuz Disruptions",
      "summary": "U.S. leadership weighs strategic options as shipping lanes face persistent attacks and enforcement challenges continue. Officials emphasize caution while maintaining readiness for potential future actions.",
      "tone": "strained",
      "latestSinceUpdate": 2852
    },
    {
      "perspective": "Israel",
      "headline": "Maintaining Deterrence on Multiple Fronts",
      "summary": "Israeli authorities stress the necessity of continued military readiness and targeted strikes against regional proxies. Warnings are issued to prevent adversary consolidation near state borders.",
      "tone": "defiant",
      "latestSinceUpdate": 2852
    },
    {
      "perspective": "Iran",
      "headline": "Sustaining Asymmetric Pressure",
      "summary": "Iranian channels highlight ongoing resilience against external pressure and operations affecting regional trade routes. Tehran maintains its defensive posture amid diplomatic stagnation.",
      "tone": "defiant",
      "latestSinceUpdate": 2852
    }
  ]
});

export default LATEST_SNAPSHOT;
