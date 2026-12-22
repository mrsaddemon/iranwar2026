export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2845,
  "lastUpdated": "2026-12-22",
  "lastSyncedAt": "2026-12-22T11:24:36.771Z",
  "warDay": 298,
  "summary": "Regional hostilities continue as US airstrikes target Iranian-backed militias in Iraq, Strait of Hormuz shipping attacks reach new weekly highs, and political turmoil escalates in Lebanon following large Hezbollah-led protests.",
  "lastNarrativeUpdate": "2026-12-22",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.95,
    "durationDays": 2,
    "summary": "No active ceasefire or diplomatic truce is currently in place between the belligerents."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 95
      },
      "behavior": {
        "precision": 0.82,
        "aggression": 0.68
      }
    },
    "israel": {
      "metrics": {
        "militaryPower": 88
      },
      "behavior": {
        "precision": 0.85,
        "aggression": 0.72
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 72
      },
      "behavior": {
        "precision": 0.55,
        "aggression": 0.8
      }
    }
  },
  "global": {
    "nuclearIndex": 42,
    "escalationLevel": 78,
    "oilDisruption": 65,
    "tradeImpact": 61,
    "sanctionsPressure": 66,
    "globalPressure": 83,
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
      "date": "Dec 22",
      "text": "US forces execute a deadly airstrike in Iraq targeting an Iranian-backed militia following ongoing regional tensions.",
      "severity": "critical",
      "sourceUrl": null,
      "sourceName": "Google News",
      "latestSinceUpdate": 2845
    },
    {
      "date": "Dec 22",
      "text": "Strait of Hormuz ship attacks reach a new weekly record amid persistent disruptions to maritime traffic.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMiW0FVX3lxTE4tb0VKSkxjc3JidW44SFR2NzV0Nkw5QlVieVl3Z3VuR2paOGY3TXNzdm1zRjVqa3BUZHZkYy1RQU40WDg3T001NmpQWVRIYmJFTi1xdUxjMzlKYzg?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Google News",
      "latestSinceUpdate": 2845
    },
    {
      "date": "Dec 22",
      "text": "Hezbollah stages large anti-government protests in Beirut resulting in one fatality and heightened political stand-offs.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News",
      "latestSinceUpdate": 2845
    },
    {
      "date": "Dec 22",
      "text": "Iran claims a missile and drone barrage targeted a US air base and Patriot defenses in Kuwait.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMirgFBVV95cUxPR2tEOTZWN0VxcVN0NVRiZEpQNXhwQTFRRFI5TE9rSjBUbDU2aEJUWTkzeHg2R3hoSHJYbEJON3RKZVJ3WWlETUM2OUVfSEZNM2Y2TWp1MjIwUThPMnVNc2ItcG81dGlvdmJfc0J1Yi04X0xFTmVFMkxqZFFnRFJOdzVOVHFpc2JkcjBDU0gwRS1IUkVZSjBEVXVhUWJnU2VRaDkxY2FXT1poMnN1eUHSAbMBQVVfeXFMTjY4OGgxRzBDQzJ2Tm1QQ2xIWlhHak1jNGdIdWxobEZLcktBbFFnVk92VXBZV05tbEo4TWhMQ09SaUNtRkliRGRLRGdQeXA3bUVzMUlLelRPRlFqcDl3Wks1UENsdEVWQWxpMTJRNllibGZDSHZ2YzJJTGNGVHJtMmtwX1FvRFBoWXdpbHphQy1oRWdOT3IwRTVKSG1FX0xIMk84TU5hQkkwdUxQZERVVzRBdEk?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Google News",
      "latestSinceUpdate": 2845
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
      "perspective": "United States and Allies",
      "headline": "Sustaining Pressure in Maritime Chokepoints",
      "summary": "U.S. and coalition officials maintain defensive and retaliatory operations to secure regional waterways and counter proxy threats. Washington emphasizes long-term deterrence despite persistent escalations.",
      "tone": "skeptical",
      "latestSinceUpdate": 2844
    },
    {
      "perspective": "Iranian Leadership and Proxies",
      "headline": "Resisting External Pressure and Regional Coalition Strikes",
      "summary": "Tehran and its regional allies condemn ongoing coalition airstrikes and U.S. interventions in Iraq and Yemen. Allied groups continue asymmetric operations across maritime routes and domestic protest arenas.",
      "tone": "defiant",
      "latestSinceUpdate": 2844
    },
    {
      "perspective": "Internal Domestic Actors",
      "headline": "Political Friction and Domestic Upheaval",
      "summary": "Internal political debates in Israel regarding past strike orders, combined with severe anti-government protests and security concerns in Lebanon, reflect deepening domestic strains across the region.",
      "tone": "anxious",
      "latestSinceUpdate": 2844
    }
  ]
});

export default LATEST_SNAPSHOT;
