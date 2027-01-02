export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2887,
  "lastUpdated": "2027-01-02",
  "lastSyncedAt": "2027-01-02T02:38:24.665Z",
  "warDay": 309,
  "summary": "U.S. and Israeli forces launched major new airstrikes against Iran, targeting leadership and infrastructure amid ongoing maritime disruptions in the Strait of Hormuz.",
  "lastNarrativeUpdate": "2027-01-02",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.08,
    "durationDays": 2,
    "summary": "Active military operations and fresh airstrikes continue with no ceasefire in place."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 95
      },
      "behavior": {
        "precision": 0.85,
        "aggression": 0.8
      }
    },
    "israel": {
      "metrics": {
        "militaryPower": 88
      },
      "behavior": {
        "precision": 0.82,
        "aggression": 0.85
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 70
      },
      "behavior": {
        "precision": 0.55,
        "aggression": 0.7
      }
    }
  },
  "global": {
    "nuclearIndex": 62,
    "escalationLevel": 82,
    "oilDisruption": 85,
    "tradeImpact": 76,
    "sanctionsPressure": 67,
    "globalPressure": 88,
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
      "date": "Jan 02",
      "text": "U.S. and Israel launch fresh strikes on Tehran and Mashhad following reports of attempts targeting Iranian leadership.",
      "severity": "critical",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2887
    },
    {
      "date": "Jan 02",
      "text": "Seven tankers catch fire after hitting naval mines in the Strait of Hormuz, exacerbating energy supply disruptions.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMivwFBVV95cUxPUHg4eGctbkJjNGFsZFBPc045dlpLNzJBbjdrR3FNRkRPRnNFei1nalJxdE1CTlREazNULXFoX045Tm5zZ29WY0lIYnlmSVN6dGNhMTZiYlkwVVU4Yzdab29ZbG1yZC0xclp2WWg4ck9PUGV3WHdYX2hUaDRQMVpPYk5EdG96Qjg0Zl9zQ1d0eHBGZHp3TDZPbV9adHFyYzhjR29CYl9oU1RncWQySUxSdGJRVTRNRWNsa0R2REFXSQ?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Reuters",
      "latestSinceUpdate": 2887
    },
    {
      "date": "Jan 02",
      "text": "Israel strikes alleged Hezbollah weapons shipments and a bus in northern Lebanon.",
      "severity": "warning",
      "sourceUrl": "https://news.google.com/articles/CBMimwFBVV95cUxOak1VbkY5UjQ1N21RclRRZXZsVURUU2hhTk52WUpkRzI0RnBseDF2TTF2ZUtFcU1IQVloOVk4QVBCeGxMVk9OMU96Q0o3VmROa3hBaC1rRVpTd0d1UXJMOTYyV1ZobThJZ3hMaVY2TURFWTV3aUVOZEowa1pqMnNxaEpaRG1FdjF0YWdvNEhJYmoxZzhYNU5NWlhoVdIBmwFBVV95cUxPMEF1SkNMcU1TNm5qYTN5OXZRdHA4YXc1RTFSQXJCYzJCNjdpVDNNcTdCYjRRZTFiWDRvc1k5MkNvSWxCSmhUTUtsY1VocHZ4TllXMnIxS3ZUb25JZ3RyRVRwOW1COHVMUTRyNlBuN3p4U0tsS0FFanNMYk55X1o2MWs1UTdaM2FJeTV6WjB2RVFCUC1FRDZRYzZNYw?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "DW.com",
      "latestSinceUpdate": 2887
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
      "perspective": "U.S. and Israel",
      "headline": "Sustained Pressure on Regional Threats",
      "summary": "Operations are framed as necessary to degrade Iranian command structures, neutralize regional proxy capabilities, and secure vital maritime chokepoints. Policymakers emphasize resolve in maintaining military pressure.",
      "tone": "defiant",
      "latestSinceUpdate": 2887
    },
    {
      "perspective": "Iran",
      "headline": "Resistance Against Foreign Aggression",
      "summary": "Tehran characterizes the renewed airstrikes and leadership targeting as illegal acts of aggression. State channels highlight ongoing defensive measures and retaliatory readiness.",
      "tone": "defiant",
      "latestSinceUpdate": 2887
    },
    {
      "perspective": "Global Markets",
      "headline": "Growing Energy Supply Risks",
      "summary": "Analysts and economic observers express concern over persistent shipping hazards in the Strait of Hormuz, driving oil prices to significant multi-year highs amid fears of a prolonged conflict.",
      "tone": "anxious",
      "latestSinceUpdate": 2887
    }
  ]
});

export default LATEST_SNAPSHOT;
