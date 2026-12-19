export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2831,
  "lastUpdated": "2026-12-19",
  "lastSyncedAt": "2026-12-19T13:04:58.450Z",
  "warDay": 295,
  "summary": "Tensions in the Strait of Hormuz persist as the IRGC reports burning tankers following mine strikes, while Israel halts targeted strikes amid diplomatic discussions involving U.S. nuclear talks.",
  "lastNarrativeUpdate": "2026-12-19",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.1,
    "durationDays": 14,
    "summary": "No formal ceasefire is in effect, though Israel has temporarily paused direct strikes amid nascent diplomatic and nuclear discussions."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 96
      },
      "behavior": {
        "precision": 0.88,
        "aggression": 0.72
      }
    },
    "israel": {
      "metrics": {
        "militaryPower": 91
      },
      "behavior": {
        "precision": 0.85,
        "aggression": 0.7
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 72
      },
      "behavior": {
        "precision": 0.62,
        "aggression": 0.8
      }
    }
  },
  "global": {
    "nuclearIndex": 68,
    "escalationLevel": 76,
    "oilDisruption": 82,
    "tradeImpact": 73,
    "sanctionsPressure": 66,
    "globalPressure": 86,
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
      "text": "IRGC reports two tankers on fire in the Strait of Hormuz after hitting mines, while Houthis strike Jazan.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMiugFBVV95cUxNdDFhZUk4OGlzWEZMbDFBMjI5Sm9NVVRJS2M1VUR2QzlZZGRWZnh2a3pWYjdlZjRBeEcyMUdCbHd6bW10cC1CTUNJc0otc1lzN1d3UWJyVUVOeGFRSGk4UGd2R3FEZVJNVS1MV0xHbHBPOGtDR3hSWFpDcDBlSWZiSnBnc3ljbGU1SnZJTm15Z0xvQkJHYUYxNFdZUENQV0trLV85S3liSFRKRHM3TElDQUNwR090NzlTLXfSAb8BQVVfeXFMTmRYVG84N0FIOFFBamVYXzRWcGxtcDFpYzNpbmZISmJXVW0zY0tldkVBZnZmdE5iLVlaVm42d01zYW9GNWp3dGJaNzZhMTc0RWlJY19TaFN5a3VXNVZuTWQ2aFRid0xBUlhuZTdNMmdSWDNxXzZhY3ZUU01vTGFfQ09Ua3JqQW45ZUQ1UlVaeTRiaFUzVG54Nkl0aHZ6cHdpMnBrOU5rTVVxc3B3aGJMcTRILTBaTEs4dHpaVVFxajg?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Al Jazeera",
      "latestSinceUpdate": 2831
    },
    {
      "date": "Dec 17",
      "text": "Israel halts Iran strikes following U.S. claims of progress toward nuclear talks and appeals for restraint pending a new government.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2831
    },
    {
      "date": "Dec 17",
      "text": "Reports surface criticizing the U.S. military for placing personnel in Gulf hotels during Operation Epic Fury, raising civilian risk concerns.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2831
    },
    {
      "date": "Dec 17",
      "text": "Clashes erupt in Beirut amid ongoing Hezbollah crackdown threats and local unrest challenging government disarmament pledges.",
      "severity": "warning",
      "sourceUrl": "https://news.google.com/articles/CBMiWEFVX3lxTE1ZTVRxa2hpc05IaC1UWlVydjM2VlA2ZVMzeEQxRHdreTg1S1d1MVJGS3RMd2NmSjlGTjRWelo5TXIxcU1GSzFjUUVMTS1nenp0S19SdWh2ZTk?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "BBC",
      "latestSinceUpdate": 2831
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
      "perspective": "Western & Israeli",
      "headline": "Targeted Operations and Diplomatic Pressures",
      "summary": "Officials maintain defensive postures while weighing potential nuclear negotiations against ongoing maritime security threats in the Persian Gulf and Lebanon. Strategic pauses are being evaluated to test diplomatic openings.",
      "tone": "skeptical",
      "latestSinceUpdate": 2829
    },
    {
      "perspective": "Iranian & Regional",
      "headline": "Resistance to Foreign Pressure and Maritime Retaliation",
      "summary": "Tehran and allied networks continue asymmetric responses, targeting shipping lanes and demanding compensation from regional actors while asserting readiness to counter pre-emptive military moves.",
      "tone": "defiant",
      "latestSinceUpdate": 2829
    }
  ]
});

export default LATEST_SNAPSHOT;
