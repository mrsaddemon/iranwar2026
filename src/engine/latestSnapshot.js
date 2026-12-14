export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2814,
  "lastUpdated": "2026-12-14",
  "lastSyncedAt": "2026-12-14T04:57:31.286Z",
  "warDay": 290,
  "summary": "Tensions persist in the Strait of Hormuz amid disputed tanker explosions and ongoing U.S. legislative efforts to pass war powers resolutions regarding the Iran conflict.",
  "lastNarrativeUpdate": "2026-12-14",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.08,
    "durationDays": 14,
    "summary": "No active ceasefire or cessation of hostilities is currently in place between the primary belligerents."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 95
      },
      "behavior": {
        "precision": 0.82,
        "aggression": 0.61
      }
    },
    "israel": {
      "metrics": {
        "militaryPower": 88
      },
      "behavior": {
        "precision": 0.79,
        "aggression": 0.76
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 72
      },
      "behavior": {
        "precision": 0.53,
        "aggression": 0.68
      }
    }
  },
  "global": {
    "nuclearIndex": 64,
    "escalationLevel": 70,
    "oilDisruption": 65,
    "tradeImpact": 59,
    "sanctionsPressure": 65,
    "globalPressure": 81,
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
      "date": "Dec 12",
      "text": "IRGC reports five tankers hit mines in the Strait of Hormuz, an account disputed by U.S. authorities.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMihgFBVV95cUxPNTZzeWwzMVZYZk1YUFVrOHFnek02Vnh4cFc5SkxBaWVNZGJKMFhIRndlUDlXSkJQZ1pPSl9FV2hCb3c5OUkxOVh2SlBMcVZLUlBiSDdGOUwyRW9VLVhQRG1CUjhESkgtYTlodEZtN2c3Q1RYeThsWDZZal9yV3h0QjUwUkdXUdIBiwFBVV95cUxPbElqR2hzMlpKMTFtekNPb3FvMmN1NkJyQ1dES1BfclRub0pOZjMtUjhGUnUxWXU3YnVub2ppcmotOG9rUFRfcVB0RUpsSHpWLVB4UE52bm1xSXJaeXZfV1gzVTljVGc0QUJXRlVVRk9Db24wcENpMnh6MnhYdy1xVTZZOWhXNjRQNTN3?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "The New York Times",
      "latestSinceUpdate": 2814
    },
    {
      "date": "Dec 12",
      "text": "The U.S. House advances a fourth war powers resolution aimed at halting military engagement in the Iran war amid domestic budget discussions.",
      "severity": "warning",
      "sourceUrl": "https://news.google.com/articles/CBMilwFBVV95cUxNM1dhU0xQUE1pUGVaUERzZ0lVZm8tZU56QnYzZ0tyWXhDVE9XM0ZVVFlOdExQQXZ1N243TW5PSzEyN0pqanFIOGhPS3hNYmx0Z2FYUC02cFI5MF92Ny1iUkdzNmc4aEZraWZKeThXRnBmYzBhbVdlb25lQWNHd0J0dWRCd3N2RGVCNXdtTElQNFRPX0xpRzRZ?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "The New York Times",
      "latestSinceUpdate": 2814
    },
    {
      "date": "Dec 12",
      "text": "Political and social friction intensifies in Lebanon as internal power struggles and investigations regarding Hezbollah explosives continue.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "The New York Times",
      "latestSinceUpdate": 2814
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
      "status": "unavailable"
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
      "headline": "Legislative Scrutiny and Strategic Review",
      "summary": "Lawmakers are intensifying oversight and pushing resolutions to end the conflict, while military nominees face rigorous questioning on strategy and force protection following casualties.",
      "tone": "strained",
      "latestSinceUpdate": 2812
    },
    {
      "perspective": "Iran",
      "headline": "Asymmetric Deterrence and Energy Pressures",
      "summary": "Tehran responds to energy shortages and blackouts while expanding maritime warnings in the Strait of Hormuz to counter economic blockades and foreign pressure.",
      "tone": "defiant",
      "latestSinceUpdate": 2812
    },
    {
      "perspective": "Israel",
      "headline": "Regional Alignment and Border Security",
      "summary": "Israeli leadership weighs the timing of potential regime-focused actions while managing border security and navigating an intensifying political power struggle in Lebanon.",
      "tone": "skeptical",
      "latestSinceUpdate": 2812
    }
  ]
});

export default LATEST_SNAPSHOT;
