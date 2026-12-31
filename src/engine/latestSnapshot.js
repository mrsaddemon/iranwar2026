export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2881,
  "lastUpdated": "2026-12-31",
  "lastSyncedAt": "2026-12-31T11:30:27.432Z",
  "warDay": 307,
  "summary": "Tensions mount as the US weighs renewed military strikes against Iran and Israel remains on high alert, while ongoing disruptions impact regional shipping lanes and post-Assad security dynamics evolve in Syria.",
  "lastNarrativeUpdate": "2026-12-31",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.1,
    "durationDays": 2,
    "summary": "No active ceasefire or diplomatic truce is currently in place between the primary belligerents."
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
        "precision": 0.9,
        "aggression": 0.78
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 72
      },
      "behavior": {
        "precision": 0.65,
        "aggression": 0.68
      }
    }
  },
  "global": {
    "nuclearIndex": 64,
    "escalationLevel": 78,
    "oilDisruption": 45,
    "tradeImpact": 46,
    "sanctionsPressure": 66,
    "globalPressure": 80,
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
      "date": "Dec 31",
      "text": "Iranian officials state readiness for potential conflict as the US administration weighs a new round of major military strikes.",
      "severity": "critical",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2881
    },
    {
      "date": "Dec 31",
      "text": "Israel places its military on high alert amid discussions in Washington regarding possible renewed operations against Iran.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMiUkFVX3lxTE1LSTVHajFQb2M0Qm9oRzcxdXAyeVQxeDllQzl1R3NmMHZSc2xXTHNFa0k3SVNUUmtYRHpPYkl0MjNmU3ozTGJTMUtLVkM4OFo5RUE?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Iran International",
      "latestSinceUpdate": 2881
    },
    {
      "date": "Dec 31",
      "text": "Israeli strikes target covert military cyber sites in Tehran and alleged Hezbollah weapons shipments in northern Lebanon.",
      "severity": "warning",
      "sourceUrl": "https://news.google.com/articles/CBMimwFBVV95cUxOak1VbkY5UjQ1N21RclRRZXZsVURUU2hhTk52WUpkRzI0RnBseDF2TTF2ZUtFcU1IQVloOVk4QVBCeGxMVk9OMU96Q0o3VmROa3hBaC1rRVpTd0d1UXJMOTYyV1ZobThJZ3hMaVY2TURFWTV3aUVOZEowa1pqMnNxaEpaRG1FdjF0YWdvNEhJYmoxZzhYNU5NWlhoVdIBmwFBVV95cUxPMEF1SkNMcU1TNm5qYTN5OXZRdHA4YXc1RTFSQXJCYzJCNjdpVDNNcTdCYjRRZTFiWDRvc1k5MkNvSWxCSmhUTUtsY1VocHZ4TllXMnIxS3ZUb25JZ3RyRVRwOW1COHVMUTRyNlBuN3p4U0tsS0FFanNMYk55X1o2MWs1UTdaM2FJeTV6WjB2RVFCUC1FRDZRYzZNYw?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "DW.com",
      "latestSinceUpdate": 2881
    },
    {
      "date": "Dec 31",
      "text": "Reports highlight ongoing security concerns regarding arms looting and chemical weapons expertise recruitment following Assad's fall in Syria.",
      "severity": "info",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2881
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
