export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2811,
  "lastUpdated": "2026-12-12",
  "lastSyncedAt": "2026-12-12T08:48:09.638Z",
  "warDay": 288,
  "summary": "Tensions persist around the Strait of Hormuz amid tanker explosions and U.S. pressure for increased maritime traffic, while domestic political struggles intensify in Lebanon and Washington debates military actions and oversight.",
  "lastNarrativeUpdate": "2026-12-12",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.08,
    "durationDays": 14,
    "summary": "No active ceasefire or truce is currently in place as naval confrontations and strikes continue."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 95
      },
      "behavior": {
        "precision": 0.85,
        "aggression": 0.65
      }
    },
    "israel": {
      "metrics": {
        "militaryPower": 88
      },
      "behavior": {
        "precision": 0.88,
        "aggression": 0.6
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
    "nuclearIndex": 78,
    "escalationLevel": 74,
    "oilDisruption": 65,
    "tradeImpact": 60,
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
      "date": "Dec 10",
      "text": "IRGC reports two rogue tankers exploded in the Strait of Hormuz as shipowners face continued security risks.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMiwAFBVV95cUxPcnl5S250RTFHOGFHclRYNXptMHFYNVlsamRWRW9VNGpmS19lc005MVBZSlhQUzZaVTk3YVJUOWlNd2xuc2ExN0NfX0kxUFJ2ZlZsYTFDRk1WQTlJWGRXUjdsRTZsNlhidDgtd0JMMnctcmxyTDdmUTIyRjFzanQyeWhJMHh5bnlYZ1c4ZUVRZndwVm43a3ZvajVHRVdaMFdzVHJOOVY3Q2hscHVFa1oyNTNZaUczTEkwTnF1VWxGNUnSAcYBQVVfeXFMTk80NzRKdkpVT2FCdjFocG1pZVBQSm9vVF9BVjZTcXRvSGotS010ZlFHWmg2NnpvMmNXRW9hb01rTEpia21qTlV3MUhKY2ZCSkt3Mk5WUnNJSHptVV8tdmtwbHM2S21tNXFUdUc3enZIYTduNllQV3RaQTZXYnVVUG81TENheEpuUnQ5WElfTkE4WUsyUlhXbjRrc3o0LV9ZRzJmWTMzU2ktcDV1VWQyTklINTNNNzhtX3hKdUE3aHc3SnVrQ3pB?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Al Jazeera",
      "latestSinceUpdate": 2811
    },
    {
      "date": "Dec 10",
      "text": "U.S. leadership weighs potential new strikes against Iran while urging industry stakeholders to increase shipping traffic through Hormuz.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2811
    },
    {
      "date": "Dec 10",
      "text": "Intensifying political and existential confrontation between Hezbollah and the Lebanese government unfolds inside Lebanon.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2811
    },
    {
      "date": "Dec 10",
      "text": "Casualty counts rise following a prior Iranian drone attack on a U.S. base in Kuwait, prompting congressional scrutiny over military actions.",
      "severity": "critical",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2811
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
      "headline": "Maintaining Deterrence and Securing Shipping",
      "summary": "Washington maintains that military presence and pressure are necessary to prevent Iran from acquiring a nuclear weapon and to secure vital energy transit lanes. Officials are pressing commercial shipowners to resume normal operations in the Strait of Hormuz despite ongoing security threats.",
      "tone": "strained",
      "latestSinceUpdate": 2811
    },
    {
      "perspective": "Iran",
      "headline": "Defending Sovereignty Against Economic Pressure",
      "summary": "Tehran contends that Western naval blockades and economic strangulation risk triggering wider regional escalation. Iranian authorities maintain control over regional deterrence and dismiss external demands regarding maritime transit.",
      "tone": "defiant",
      "latestSinceUpdate": 2811
    },
    {
      "perspective": "Israel",
      "headline": "Calibrating Timing and Regional Threat Response",
      "summary": "Israeli officials weigh strategic military options against Iran and its regional proxies while balancing calls for immediate action with diplomatic and political developments. Regional security remains on high alert.",
      "tone": "anxious",
      "latestSinceUpdate": 2811
    },
    {
      "perspective": "Lebanon",
      "headline": "Internal Political Crisis and State Vulnerability",
      "summary": "The Lebanese state faces severe internal friction as Hezbollah's protests and confrontation with the government challenge the country's institutional stability. Domestic authorities struggle to maintain governance amid regional spillover.",
      "tone": "anxious",
      "latestSinceUpdate": 2811
    }
  ]
});

export default LATEST_SNAPSHOT;
