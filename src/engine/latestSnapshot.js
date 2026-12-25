export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2857,
  "lastUpdated": "2026-12-25",
  "lastSyncedAt": "2026-12-25T08:52:39.608Z",
  "warDay": 301,
  "summary": "Tensions persist in the Strait of Hormuz as multiple oil tankers sustain damage from mines and explosions, while US and Israeli officials indicate a temporary pause in direct offensive strikes against Iran.",
  "lastNarrativeUpdate": "2026-12-25",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.15,
    "durationDays": 2,
    "summary": "No active ceasefire is in place, though direct airstrikes have paused amid a shift toward maritime blockades and mine incidents in the Persian Gulf."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 95
      },
      "behavior": {
        "precision": 0.84,
        "aggression": 0.58
      }
    },
    "israel": {
      "metrics": {
        "militaryPower": 88
      },
      "behavior": {
        "precision": 0.82,
        "aggression": 0.62
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 72
      },
      "behavior": {
        "precision": 0.52,
        "aggression": 0.7
      }
    }
  },
  "global": {
    "nuclearIndex": 64,
    "escalationLevel": 74,
    "oilDisruption": 81,
    "tradeImpact": 72,
    "sanctionsPressure": 66,
    "globalPressure": 85,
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
      "date": "Dec 24",
      "text": "Four oil tankers and three additional ships are reported hit by mines and explosions in the Strait of Hormuz, maintaining high maritime transit risks.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMisgFBVV95cUxNbm9vb3pjeGZtYTlCdlMwSlZ6aHVWcldRTHZSbEVoZ29UZXppQ2NJbHJvbHpXMW5HbEhmTUxDaXpfNWRhekxCWVhiNzROWFAwMWxGTm92b09XN0ttcl9ENUxIb01sQzlmcGhtVGh3NzNiNkhWMEZpR3RnN1AtRXBBTVdyV1lZekt2dlI3cEs5SEpiSE9jV3MzZldjR0M4YllHMGttNTFGbERzaTQ3MXAxMFBB?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Euronews.com",
      "latestSinceUpdate": 2857
    },
    {
      "date": "Dec 25",
      "text": "US leadership and Israeli representatives signal no immediate plans for new military strikes on Iran, shifting tactical focus toward enforcement of a maritime blockade.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2857
    },
    {
      "date": "Dec 24",
      "text": "Iranian officials state that the reopening of the Strait of Hormuz is conditional on the United States ending military actions against Iran.",
      "severity": "warning",
      "sourceUrl": "https://news.google.com/articles/CBMivgFBVV95cUxPVWFiMFhSUGpzcS1NRVlLMnRWUi1YY2tUTXVzdm1OMzYtS3JFVGQzbDJCZnRZb2FGZlVDaUxPT1VfUEFoeFRnMTlDbExsYkFvNnJrVXdVQWtJQWctejk1eDNyLWFZc3BzbkFFSC1xUWNFb2MtZDF4VGRraDRHekgtdU9SbWdsRG8xQTRVV2Mwb2xUakU2R1ZVME9jUHI4d3hPbUNhQXpoSEJuRk00N2pnTFNKaktjam1leUY2M2F30gHDAUFVX3lxTFBQRlZmRkRyM1JPYkltNmdGY2Zqa05YaUR1c2hZMVJvRUlJWjRuMnFVclJabU9nLUkzYW4yODdFQ0Jab3dsaXRBWC1oTGVqSTVGTWJNbTdKV2Y4MDM0YUJObWlzcFF0dW1vNzgxTTlDaUNrNWp1Y3Q2YzVTY3FHYTltS0NuTVZwNWlfLXduMl9pQmxGZlFOY3pMT3hzR2ZMTXRHN2tyOXNfdmFSUk5iaDhlRnZHTU1JV3R0ZENpMm9OaXpmZw?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Al Jazeera",
      "latestSinceUpdate": 2857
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
      "perspective": "United States & Israel",
      "headline": "Strategic Calibration and Naval Security",
      "summary": "Leadership is currently prioritizing defensive measures and regional deterrence over immediate escalation, maintaining a focus on maritime security in the Strait of Hormuz. Authorities remain watchful regarding potential northern front escalations involving Hezbollah.",
      "tone": "neutral",
      "latestSinceUpdate": 2856
    },
    {
      "perspective": "Iran & Regional Allies",
      "headline": "Maritime Defense and Resistance",
      "summary": "Iranian officials report successful defensive actions against foreign incursions while condemning ongoing economic pressure and shipping disruptions. Allied groups in Lebanon continue protests and signal readiness to respond to Israeli warnings.",
      "tone": "defiant",
      "latestSinceUpdate": 2856
    }
  ]
});

export default LATEST_SNAPSHOT;
