export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2858,
  "lastUpdated": "2026-12-25",
  "lastSyncedAt": "2026-12-25T16:26:40.036Z",
  "warDay": 301,
  "summary": "Military strikes against Iran are temporarily halted following discussions between US and Israeli leadership, though maritime disruptions in the Strait of Hormuz and regional proxy clashes persist.",
  "lastNarrativeUpdate": "2026-12-25",
  "ceasefire": {
    "active": false,
    "status": "fragile",
    "confidence": 0.45,
    "durationDays": 2,
    "summary": "A temporary halt to direct military strikes is in effect amid reported progress toward nuclear talks, though maritime incidents in the Strait of Hormuz continue."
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
        "militaryPower": 89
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
        "precision": 0.55,
        "aggression": 0.68
      }
    }
  },
  "global": {
    "nuclearIndex": 74,
    "escalationLevel": 62,
    "oilDisruption": 78,
    "tradeImpact": 67,
    "sanctionsPressure": 64,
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
      "date": "Dec 24",
      "text": "Four oil tankers struck by mines and catch fire in the Strait of Hormuz, according to Iranian reports.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMisgFBVV95cUxNbm9vb3pjeGZtYTlCdlMwSlZ6aHVWcldRTHZSbEVoZ29UZXppQ2NJbHJvbHpXMW5HbEhmTUxDaXpfNWRhekxCWVhiNzROWFAwMWxGTm92b09XN0ttcl9ENUxIb01sQzlmcGhtVGh3NzNiNkhWMEZpR3RnN1AtRXBBTVdyV1lZekt2dlI3cEs5SEpiSE9jV3MzZldjR0M4YllHMGttNTFGbERzaTQ3MXAxMFBB?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Euronews.com",
      "latestSinceUpdate": 2858
    },
    {
      "date": "Dec 24",
      "text": "US and Israeli leadership signal no immediate plans for new military strikes as nuclear talks progress.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2858
    },
    {
      "date": "Dec 24",
      "text": "IRGC threatens to target US AI infrastructure if active hostilities resume.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2858
    },
    {
      "date": "Dec 24",
      "text": "IDF demolishes five Hezbollah tunnels in southern Lebanon buffer zone amid ongoing border tensions.",
      "severity": "info",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2858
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
