export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2855,
  "lastUpdated": "2026-12-24",
  "lastSyncedAt": "2026-12-24T21:38:23.637Z",
  "warDay": 300,
  "summary": "On War Day 300, maritime disruptions escalated as multiple vessels were struck by mines and explosions in the Strait of Hormuz, while U.S. and Israeli leadership signaled a temporary pause on immediate direct strikes against Iran.",
  "lastNarrativeUpdate": "2026-12-24",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.15,
    "durationDays": 2,
    "summary": "No formal ceasefire is in effect, though U.S. and Israeli officials have temporarily shelved plans for immediate large-scale offensive strikes."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 95
      },
      "behavior": {
        "precision": 0.85,
        "aggression": 0.55
      }
    },
    "israel": {
      "metrics": {
        "militaryPower": 88
      },
      "behavior": {
        "precision": 0.82,
        "aggression": 0.6
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 72
      },
      "behavior": {
        "precision": 0.5,
        "aggression": 0.65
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
      "date": "Dec 23",
      "text": "Three vessels explode in the Strait of Hormuz and four oil tankers hit mines, prompting concerns over ongoing maritime security.",
      "severity": "critical",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2855
    },
    {
      "date": "Dec 23",
      "text": "U.S. officials and Israeli counterparts indicate no immediate plans for new military strikes, shifting focus toward containment.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2855
    },
    {
      "date": "Dec 23",
      "text": "Deadly protests emerge in Lebanon as internal pressure mounts regarding Hezbollah's posture and weapons disarmament.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2855
    }
  ],
  "sourceStatuses": [
    {
      "source": "Google News RSS",
      "status": "ok (17 headlines)"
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
      "headline": "Evaluating Next Steps Amid Hormuz Disruptions",
      "summary": "U.S. leadership weighs strategic options as shipping lanes face persistent attacks and enforcement challenges continue. Officials emphasize caution while maintaining readiness for potential future actions.",
      "tone": "strained",
      "latestSinceUpdate": 2852
    },
    {
      "perspective": "Israel",
      "headline": "Maintaining Deterrence on Multiple Fronts",
      "summary": "Israeli authorities stress the necessity of continued military readiness and targeted strikes against regional proxies. Warnings are issued to prevent adversary consolidation near state borders.",
      "tone": "defiant",
      "latestSinceUpdate": 2852
    },
    {
      "perspective": "Iran",
      "headline": "Sustaining Asymmetric Pressure",
      "summary": "Iranian channels highlight ongoing resilience against external pressure and operations affecting regional trade routes. Tehran maintains its defensive posture amid diplomatic stagnation.",
      "tone": "defiant",
      "latestSinceUpdate": 2852
    }
  ]
});

export default LATEST_SNAPSHOT;
