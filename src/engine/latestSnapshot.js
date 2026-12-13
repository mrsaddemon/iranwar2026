export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2813,
  "lastUpdated": "2026-12-13",
  "lastSyncedAt": "2026-12-13T13:55:21.482Z",
  "warDay": 289,
  "summary": "Tensions persist across the region as oil tankers experience explosions in the Strait of Hormuz, while the U.S. House pursues legislative measures regarding war powers and internal political debates continue in Israel, Lebanon, and Yemen.",
  "lastNarrativeUpdate": "2026-12-13",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.1,
    "durationDays": 14,
    "summary": "No active ceasefire agreement is in place as maritime incidents and legislative efforts continue simultaneously."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 95
      },
      "behavior": {
        "precision": 0.88,
        "aggression": 0.52
      }
    },
    "israel": {
      "metrics": {
        "militaryPower": 88
      },
      "behavior": {
        "precision": 0.85,
        "aggression": 0.65
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 72
      },
      "behavior": {
        "precision": 0.62,
        "aggression": 0.68
      }
    }
  },
  "global": {
    "nuclearIndex": 48,
    "escalationLevel": 64,
    "oilDisruption": 58,
    "tradeImpact": 53,
    "sanctionsPressure": 64,
    "globalPressure": 77,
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
      "text": "The U.S. House of Representatives passes a fourth war powers resolution aimed at ending the conflict involving Iran.",
      "severity": "warning",
      "sourceUrl": "https://news.google.com/articles/CBMilwFBVV95cUxNM1dhU0xQUE1pUGVaUERzZ0lVZm8tZU56QnYzZ0tyWXhDVE9XM0ZVVFlOdExQQXZ1N243TW5PSzEyN0pqanFIOGhPS3hNYmx0Z2FYUC02cFI5MF92Ny1iUkdzNmc4aEZraWZKeThXRnBmYzBhbVdlb25lQWNHd0J0dWRCd3N2RGVCNXdtTElQNFRPX0xpRzRZ?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "The New York Times",
      "latestSinceUpdate": 2813
    },
    {
      "date": "Dec 12",
      "text": "Multiple oil tankers encounter explosions and reported mine strikes in the Strait of Hormuz, drawing international concern.",
      "severity": "critical",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2813
    },
    {
      "date": "Dec 12",
      "text": "A drone attack on the coastguard headquarters in Yemen's Aden leaves four individuals dead.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMivwFBVV95cUxNUG1nNWJXd0xGWE5GZDE1ODBjZXhuVVZoRXFGU3VZU2RHc1F4c1RaaHQwTi1HRFFXSVdUV1hwc2dJX0ZvdThfOFFSUElldXpqVjRKLU5lUm1JanJtQ2dQbjZVQ0hiTzExdkxYODl5TGh1RHA4TVNLallKUHVqa0lfaFlBTkpSNVRuOXBPaVJQX2h1NnA2MGhMd2xTbzhmSFBNcUFwQzJ6TlNmQjhRRDZDTzI4clBaYUF2VkdtdkRQd9IBxAFBVV95cUxQaWVjMjRtbVlxam9QTUxQczdyN1FDZnZrQXowbUh6U0ttN1lna0IyQ1FpWmtkRGRPRWtzai0wY2dxeDdvVUpNcG1BS0ZZcktYRzBTYTJZTTJyNjhGZEQ5R0Rjcno1WjhPSkt1d3lqbzNxQlhFRThaLXl3a1hrYWNLeWo2emdEWVVUNUFicmpNOFVjaFJpaXB2ZlZZcU9zdnFmYUFtd1dfRDloRlZFMlNCb21fTFA1VTNEWlZCZ2xMdkx2NUd3?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Al Jazeera",
      "latestSinceUpdate": 2813
    },
    {
      "date": "Dec 12",
      "text": "Protests and political power struggles intensify in Beirut following device blasts and ongoing domestic crises.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Al-Monitor",
      "latestSinceUpdate": 2813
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
