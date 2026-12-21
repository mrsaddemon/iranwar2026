export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2842,
  "lastUpdated": "2026-12-21",
  "lastSyncedAt": "2026-12-21T16:58:44.327Z",
  "warDay": 297,
  "summary": "As the Iran-U.S. conflict reaches its 297th day, hostilities in the Strait of Hormuz persist alongside escalating political friction in Lebanon and domestic debates within Israel and the United States.",
  "lastNarrativeUpdate": "2026-12-21",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.9,
    "durationDays": 2,
    "summary": "No active ceasefire or truce is currently in place between the belligerents."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 91
      },
      "behavior": {
        "precision": 0.85,
        "aggression": 0.62
      }
    },
    "israel": {
      "metrics": {
        "militaryPower": 84
      },
      "behavior": {
        "precision": 0.82,
        "aggression": 0.78
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 68
      },
      "behavior": {
        "precision": 0.55,
        "aggression": 0.75
      }
    }
  },
  "global": {
    "nuclearIndex": 42,
    "escalationLevel": 74,
    "oilDisruption": 65,
    "tradeImpact": 60,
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
      "date": "Dec 21",
      "text": "U.S. officials state that resolution with Iran remains distant as attacks in the Strait of Hormuz continue.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2842
    },
    {
      "date": "Dec 20",
      "text": "Strait of Hormuz ship attacks reach a new weekly record, according to ongoing maritime tracking.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMiW0FVX3lxTE4tb0VKSkxjc3JidW44SFR2NzV0Nkw5QlVieVl3Z3VuR2paOGY3TXNzdm1zRjVqa3BUZHZkYy1RQU40WDg3T001NmpQWVRIYmJFTi1xdUxjMzlKYzg?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "BBC",
      "latestSinceUpdate": 2842
    },
    {
      "date": "Dec 19",
      "text": "A drone strike disrupts oil pumping infrastructure in southern Iraq.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMixAFBVV95cUxPY3NMTXFlT0JoUDNoa01CcWRpYVF1QWtDVjRFTEdmM0swa21CY1FzeE1oQ0RqU0E5V05xV3MwTlRwc0NNVWZpMFBRcjRGb01ycS1lRFBXT3FYSFMydVo4cVF3MjM2bmFJcGFwbVAzWlFuYXZRRHRyUHpDc2ZQdFMzWnlDR0ZodXNkTWpUSVByX0lmYjNuWmhkTHpMOEJqWVZpeC1ZS3JIRG05Nm14dWVnNWRZMjd6dzZybDQzci1pVGJ0bDdt?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Euronews.com",
      "latestSinceUpdate": 2842
    },
    {
      "date": "Dec 18",
      "text": "Israeli military strikes Hezbollah targets in Lebanon as the regional conflict intensifies.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2842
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
      "perspective": "Western / U.S.",
      "headline": "Enforcing maritime security and deterrence",
      "summary": "Operations continue to counter Iranian regional proxies and secure critical energy corridors. Officials emphasize the sustainability of the blockade despite logistical strains.",
      "tone": "strained",
      "latestSinceUpdate": 2840
    },
    {
      "perspective": "Iranian",
      "headline": "Resisting foreign blockade and asymmetric retaliation",
      "summary": "Tehran maintains that asymmetric pressure and targeting of maritime traffic are valid responses to economic blockades. State figures decry ongoing foreign military operations.",
      "tone": "defiant",
      "latestSinceUpdate": 2840
    },
    {
      "perspective": "Israeli",
      "headline": "Decisive campaigns against regional threats",
      "summary": "Military actions persist to degrade hostile infrastructure along northern borders and curb regional proliferation risks. Coordination with international partners remains active.",
      "tone": "neutral",
      "latestSinceUpdate": 2840
    }
  ]
});

export default LATEST_SNAPSHOT;
