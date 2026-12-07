export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2801,
  "lastUpdated": "2026-12-07",
  "lastSyncedAt": "2026-12-07T01:15:26.883Z",
  "warDay": 283,
  "summary": "Tensions in the Persian Gulf remain elevated as Strait of Hormuz shipping disruptions, a friendly-fire F-16 incident, and ongoing regional strikes persist amid diplomatic efforts at the Doha Forum.",
  "lastNarrativeUpdate": "2026-12-07",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.1,
    "durationDays": 21,
    "summary": "No active ceasefire is in place as military engagements and naval disruptions continue in the Persian Gulf."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 95
      },
      "behavior": {
        "precision": 0.82,
        "aggression": 0.65
      }
    },
    "israel": {
      "metrics": {
        "militaryPower": 88
      },
      "behavior": {
        "precision": 0.85,
        "aggression": 0.78
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 72
      },
      "behavior": {
        "precision": 0.55,
        "aggression": 0.7
      }
    }
  },
  "global": {
    "nuclearIndex": 48,
    "escalationLevel": 74,
    "oilDisruption": 68,
    "tradeImpact": 62,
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
      "date": "Dec 05",
      "text": "An office tower was hit in Riyadh and multiple oil tankers were reported on fire or struck in the Strait of Hormuz.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMiugFBVV95cUxNM3hmS3RaZy04a1dhc25ndXlPRGlkZ25UemM5UFMxdkItdEFSd2dNamlTM0oxVUw4VzdzTW1fQ21HLUFEWFR1YldKdWlUTXQwUmdtLW1HMjlfMHNSRms5MzdDa2pTSnppc0d0cW03YXU4QjNYM0NIRXpBdXV1V084NnBwcUx2SGg0djY1eGkyamduQ1htWDFKWElDSTcyVFhrcVo3dlRWdG1EdTJMdWdTN3pmaFhtNGRXZnfSAb8BQVVfeXFMT0tsUEdEdWhfYzhtNG01SnRueUVZNEZPTzNDcUZCZkdTcE9keDdRLW82ME1EaTEzUlBzUGZCTjlsSy05cG9PMnFTVS1SWUpRbVJBVENZa2lLUy0xdmhyR19HZW45TzFyVDBSUm9GYXIyMnpZaEhFZk1qcmVGaEdkZ0NGdVRPRE9maVBxT3pQLUtUVGVMYzNKOFlUaTVkbGVmR0taT0pWcUpzZXFqMUxMYU1HTnczNFlkenltNFIxLUE?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Al Jazeera",
      "latestSinceUpdate": 2801
    },
    {
      "date": "Dec 06",
      "text": "A U.S. Air Force F-16 crashed into the Strait of Hormuz following an apparent friendly-fire incident involving another U.S. aircraft, with the pilot successfully rescued.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2801
    },
    {
      "date": "Dec 06",
      "text": "Regional leaders at the Doha Forum voiced frustration over the ongoing conflict as U.S. and Israeli officials weigh further potential strikes against Iran.",
      "severity": "info",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2801
    },
    {
      "date": "Dec 06",
      "text": "Hezbollah launched a political campaign and supporters blocked roads in Beirut amid rising domestic tensions over its weapons status and south Lebanon strikes.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2801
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
      "perspective": "United States",
      "headline": "Maintaining Strategic Patience and Economic Pressure",
      "summary": "Washington emphasizes strategic patience, arguing that ongoing economic blockades will deplete Iranian oil revenues by the end of the year while investigating operational incidents in the Gulf.",
      "tone": "skeptical",
      "latestSinceUpdate": 2801
    },
    {
      "perspective": "Iran",
      "headline": "Condemning Hostile Blockades and Maritime Actions",
      "summary": "Iranian officials characterize U.S. and allied actions as an increasingly hostile economic blockade while maintaining operational readiness in response to regional strikes.",
      "tone": "defiant",
      "latestSinceUpdate": 2801
    },
    {
      "perspective": "Regional States",
      "headline": "Urgent Diplomatic Push to Avert Total War",
      "summary": "Participants at the Doha Forum and neighboring governments are ramping up diplomatic efforts to prevent further regional escalation as infrastructure damage spreads.",
      "tone": "anxious",
      "latestSinceUpdate": 2801
    }
  ]
});

export default LATEST_SNAPSHOT;
