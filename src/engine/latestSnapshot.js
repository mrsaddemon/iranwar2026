export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2826,
  "lastUpdated": "2026-12-18",
  "lastSyncedAt": "2026-12-18T13:59:21.664Z",
  "warDay": 294,
  "summary": "As maritime attacks expand beyond the Strait of Hormuz and target energy infrastructure, diplomatic discussions regarding potential nuclear talks and temporary halts in Israeli strikes continue amid heightened regional volatility.",
  "lastNarrativeUpdate": "2026-12-18",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.15,
    "durationDays": 14,
    "summary": "No formal ceasefire is active, though temporary pauses in specific sectors are being discussed alongside potential nuclear talks."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 92
      },
      "behavior": {
        "precision": 0.85,
        "aggression": 0.62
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
        "militaryPower": 74
      },
      "behavior": {
        "precision": 0.55,
        "aggression": 0.78
      }
    }
  },
  "global": {
    "nuclearIndex": 68,
    "escalationLevel": 79,
    "oilDisruption": 65,
    "tradeImpact": 61,
    "sanctionsPressure": 67,
    "globalPressure": 84,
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
      "date": "Dec 17",
      "text": "An oil tanker is hit and sinks off Djibouti while a Saudi power plant is reportedly struck amid widening regional attacks.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMitwFBVV95cUxQdXNRRTVPYW5CU2kxNHZaODFqSUhfS0VERWttekpJc2N6d3RHSlc5eHByVTNCb25SbFp4T0lCa2toT01OVWJTVlQ1S0ppSmlPRi1GLTF3QnlRbDJJTTFGVG8zTFhkM0d5M3BQVjlzVWN3am5ldlB3WmdETkpZNjJUNkJERFZZX0xWWjRKdTI1WHdxdXhtX3g1NzR2SXhLeDMxVnF6b2hOeFNZNUktUTAxZTNzQjl6S3fSAbwBQVVfeXFMTkI0ZUxmTTdzVmFKNzJoVjJ6WmVkYm5ISWF6Yzhqcjh5NU1fTnd3ZkhnSm01bk5Fc2RDNlhxUm5ZM0JaT0Faa2M4R1NrVDVpM0cxd0N5R1pqVjk1dFdHcDJZWFNweTBIQ2t6cmZBbnJxNGxWQnZBQ3ozbUhpdlpkUFVHWXZlaG9mN3JWbUZsQmJHdDQwU3oyMk45YndQdXRXQnhQZmJnZW85RXdTQVdjdENRcmplNTVDVDJlVnA?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Google News",
      "latestSinceUpdate": 2826
    },
    {
      "date": "Dec 17",
      "text": "Israel reportedly halts strikes against Iran following U.S. claims of progress toward nuclear talks.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News",
      "latestSinceUpdate": 2826
    },
    {
      "date": "Dec 16",
      "text": "Iran's security chief pledges preemptive strikes on any military base used by the U.S. or Israel as multiple tankers are targeted across the Middle East.",
      "severity": "critical",
      "sourceUrl": null,
      "sourceName": "Google News",
      "latestSinceUpdate": 2826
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
      "perspective": "Regional Security",
      "headline": "Protracted Operations Continue",
      "summary": "Defense analysts note that military operations have settled into a sustained posture without decisive strategic shifts. Energy markets continue to monitor developments closely amid elevated baseline prices.",
      "tone": "neutral",
      "latestSinceUpdate": 2824
    },
    {
      "perspective": "Economic Impact",
      "headline": "Energy Markets Adapt to Prolonged Tensions",
      "summary": "Financial institutions maintain risk premiums on crude benchmarks as transit routes remain subject to heightened security protocols. Supply chains continue to absorb the persistent geopolitical friction.",
      "tone": "strained",
      "latestSinceUpdate": 2824
    }
  ]
});

export default LATEST_SNAPSHOT;
