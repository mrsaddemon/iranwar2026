export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2796,
  "lastUpdated": "2026-12-05",
  "lastSyncedAt": "2026-12-05T13:50:37.515Z",
  "warDay": 281,
  "summary": "Fighting around the Strait of Hormuz reaches its highest intensity since the summer following the downing of a US F-16 fighter jet and ongoing regional strikes.",
  "lastNarrativeUpdate": "2026-12-05",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.1,
    "durationDays": 21,
    "summary": "No active ceasefire is in place as kinetic operations intensify in the Strait of Hormuz and regional diplomatic efforts face friction."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 95
      },
      "behavior": {
        "precision": 0.88,
        "aggression": 0.65
      }
    },
    "israel": {
      "metrics": {
        "militaryPower": 88
      },
      "behavior": {
        "precision": 0.85,
        "aggression": 0.72
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 62
      },
      "behavior": {
        "precision": 0.52,
        "aggression": 0.68
      }
    }
  },
  "global": {
    "nuclearIndex": 48,
    "escalationLevel": 78,
    "oilDisruption": 65,
    "tradeImpact": 61,
    "sanctionsPressure": 66,
    "globalPressure": 83,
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
      "date": "Dec 04",
      "text": "A US F-16 fighter jet is downed near Iran in the Strait of Hormuz, and the pilot is safely rescued.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMiW0FVX3lxTE1yZHBoUUF2Qlpzd2lBT0lKQXdzbW90UlBJTzlQclBDbUwwNVNFb2pGZk5MYWg0UWQ4TEV4bHZ4aWYxNEhqeG5RWmN3cXRpVUhTWklWRVlTVEZ3VWs?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "BBC",
      "latestSinceUpdate": 2796
    },
    {
      "date": "Dec 04",
      "text": "US-Iran military engagements around the Strait of Hormuz escalate to their highest intensity levels since the summer.",
      "severity": "warning",
      "sourceUrl": "https://news.google.com/articles/CBMiqgFBVV95cUxOYTFuV1drR01KY3FCX2tHam9tRFU3OVE1cWZPc054b1hNbnZuYWlvRHZHMVZwbTJIZGZWSW1mY2FWdWcxVmgtdlF0UUVLaE56bVZXZFJaSXoycHBxREotT0kyX0JmVVhqTFBFY3E2VTJUQzVSVl9zdUFjTWEycVRndTQtUXZPeDlIaHJ4OEtXYWhiREVuNVJxZWRxYW1QenVPVGQ0Yy0yc3FuUdIBrwFBVV95cUxOR2l1bDNNYzVjUS1UT0Q0NktiLUxVLUdOTjN3VmY0QkZyUl9nUGdlZmtlZTExUnJGdmRWdXphMW9yNHJlZDd2Y0N6X21xZVVYWWhWNVpaek9QdUFGMHZ0Q3NTNF9razlidVpNeFRBMjRBd0ZVblZSMUROR09kTjlRM3FDVjNoSDhWMjItX19lbHlWSFJiazJ1TjZyNzNmSElYakQ1dXBhTGVZLXloS0c0?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "The Times of Israel",
      "latestSinceUpdate": 2796
    },
    {
      "date": "Dec 04",
      "text": "Clashes and unrest erupt between Hezbollah supporters and Lebanese troops as domestic tensions rise.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2796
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
