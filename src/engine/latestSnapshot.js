export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2859,
  "lastUpdated": "2026-12-25",
  "lastSyncedAt": "2026-12-25T21:30:25.007Z",
  "warDay": 301,
  "summary": "Tensions persist in the Strait of Hormuz as four oil tankers strike mines and catch fire, while the US and Israel indicate a temporary pause in direct military strikes amid discussions on nuclear talks.",
  "lastNarrativeUpdate": "2026-12-25",
  "ceasefire": {
    "active": false,
    "status": "fragile",
    "confidence": 0.35,
    "durationDays": 2,
    "summary": "A tactical halt in direct military airstrikes has been announced by Israel and the US, though maritime hostilities and mine incidents continue in the Strait of Hormuz."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 95
      },
      "behavior": {
        "precision": 0.88,
        "aggression": 0.6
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
        "precision": 0.5,
        "aggression": 0.7
      }
    }
  },
  "global": {
    "nuclearIndex": 68,
    "escalationLevel": 74,
    "oilDisruption": 82,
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
      "text": "Four oil tankers hit naval mines and catch fire in the Strait of Hormuz, prompting ongoing disruptions to regional shipping.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMisgFBVV95cUxNbm9vb3pjeGZtYTlCdlMwSlZ6aHVWcldRTHZSbEVoZ29UZXppQ2NJbHJvbHpXMW5HbEhmTUxDaXpfNWRhekxCWVhiNzROWFAwMWxGTm92b09XN0ttcl9ENUxIb01sQzlmcGhtVGh3NzNiNkhWMEZpR3RnN1AtRXBBTVdyV1lZekt2dlI3cEs5SEpiSE9jV3MzZldjR0M4YllHMGttNTFGbERzaTQ3MXAxMFBB?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Euronews.com",
      "latestSinceUpdate": 2859
    },
    {
      "date": "Dec 24",
      "text": "US President Trump and Israeli officials indicate no immediate plans for new military strikes against Iran following progress toward nuclear talks.",
      "severity": "warning",
      "sourceUrl": "https://news.google.com/articles/CBMiekFVX3lxTE81Nm0yZTBVU09EUE45bGlKLS1vX1REQi1wVDJGTjJRckhzLVE0cndmWGpkanpDUW9wdzM5Q2VrbzZyOGpUQ19FZFhJWkozR1RyTmllZC1OMG1acEp3NlhFNkZLQWNkU2ZzamVWcFAwUS1XRHVuR3k2Q2tn0gF_QVVfeXFMTXNXRzdDY1dfSjJ2MklwalRGcl9FdmkyemRiN3pNNXZIX0M0SFVPTnZqR0hqOXFPTzF2a1ZxSTN3MTU3UG5mOEhNcmxPWTRjbGZNeWJTTlhIR2ZqSk11X2Y0aXdSazZtTHd0cHc5U2tDN2VFaTNSUjVKbDNkTkN6MA?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "CNBC",
      "latestSinceUpdate": 2859
    },
    {
      "date": "Dec 24",
      "text": "An Iraqi-claimed drone or proxy attack targets Bahrain amid ongoing regional spillover concerns.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2859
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
