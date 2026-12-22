export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2847,
  "lastUpdated": "2026-12-22",
  "lastSyncedAt": "2026-12-22T23:15:11.974Z",
  "warDay": 298,
  "summary": "Strait of Hormuz ship attacks reach a new weekly high as U.S. and regional forces exchange strikes, while political friction mounts in Washington and Israel over war strategy.",
  "lastNarrativeUpdate": "2026-12-22",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.1,
    "durationDays": 2,
    "summary": "No active ceasefire is in place as maritime attacks and targeted strikes continue across the region."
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
        "militaryPower": 62
      },
      "behavior": {
        "precision": 0.5,
        "aggression": 0.75
      }
    }
  },
  "global": {
    "nuclearIndex": 58,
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
      "date": "Dec 21",
      "text": "CENTCOM disables a vessel in the Persian Gulf as attacks in the Strait of Hormuz reach a new weekly record.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMiW0FVX3lxTE4tb0VKSkxjc3JidW44SFR2NzV0Nkw5QlVieVl3Z3VuR2paOGY3TXNzdm1zRjVqa3BUZHZkYy1RQU40WDg3T001NmpQWVRIYmJFTi1xdUxjMzlKYzg?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "BBC",
      "latestSinceUpdate": 2847
    },
    {
      "date": "Dec 21",
      "text": "U.S. forces launch a strike in Iraq against an Iranian-backed militia following reported regional attacks.",
      "severity": "warning",
      "sourceUrl": "https://news.google.com/articles/CBMiuwFBVV95cUxQakNRU2wzTnlsSFhFcmtXU1pMaTNsUy1GZmJsVmwxY0pHVUNzLWpPVUZoWFNpWEFveFMybzlRU3VyNUtxR1JxYUZvNWRrYTVKVkhNWDU2dlU0U2NGUmQ4NkJWSUdNQVpuRlRxRVY0Qm5nYlJFbE9SVkJ0LWRuX2UwRVlHZWZLQms0M2I2eE05ejBOOUpQbnYwNlFyYU5aajI5X1NubE1pdmU4aGEyVzVXWlZ0VTV3anZQQzJV?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "The Washington Post",
      "latestSinceUpdate": 2847
    },
    {
      "date": "Dec 21",
      "text": "Secretary of State Rubio confirms that the United States is not close to resolving the conflict as naval skirmishes persist.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2847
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
      "perspective": "United States and Allies",
      "headline": "Sustaining Pressure in Maritime Chokepoints",
      "summary": "U.S. and coalition officials maintain defensive and retaliatory operations to secure regional waterways and counter proxy threats. Washington emphasizes long-term deterrence despite persistent escalations.",
      "tone": "skeptical",
      "latestSinceUpdate": 2844
    },
    {
      "perspective": "Iranian Leadership and Proxies",
      "headline": "Resisting External Pressure and Regional Coalition Strikes",
      "summary": "Tehran and its regional allies condemn ongoing coalition airstrikes and U.S. interventions in Iraq and Yemen. Allied groups continue asymmetric operations across maritime routes and domestic protest arenas.",
      "tone": "defiant",
      "latestSinceUpdate": 2844
    },
    {
      "perspective": "Internal Domestic Actors",
      "headline": "Political Friction and Domestic Upheaval",
      "summary": "Internal political debates in Israel regarding past strike orders, combined with severe anti-government protests and security concerns in Lebanon, reflect deepening domestic strains across the region.",
      "tone": "anxious",
      "latestSinceUpdate": 2844
    }
  ]
});

export default LATEST_SNAPSHOT;
