export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2850,
  "lastUpdated": "2026-12-23",
  "lastSyncedAt": "2026-12-23T17:37:23.576Z",
  "warDay": 299,
  "summary": "Tensions persist in the Strait of Hormuz amid tanker attacks and US-Iran strikes, while US and Israeli leadership indicate a temporary pause in broader military escalation.",
  "lastNarrativeUpdate": "2026-12-23",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.15,
    "durationDays": 2,
    "summary": "No formal ceasefire is in place, though recent statements indicate a temporary tactical pause in major offensive strikes against Iran."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 96
      },
      "behavior": {
        "precision": 0.88,
        "aggression": 0.62
      }
    },
    "israel": {
      "metrics": {
        "militaryPower": 89
      },
      "behavior": {
        "precision": 0.9,
        "aggression": 0.68
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 68
      },
      "behavior": {
        "precision": 0.45,
        "aggression": 0.72
      }
    }
  },
  "global": {
    "nuclearIndex": 42,
    "escalationLevel": 67,
    "oilDisruption": 64,
    "tradeImpact": 58,
    "sanctionsPressure": 65,
    "globalPressure": 79,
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
      "text": "Four tankers are reported on fire in the Strait of Hormuz alongside ongoing shipping disruptions and a downed US drone near Qeshm.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMiwgFBVV95cUxNd3hHZk5GQktZcDVwMDdxR2lkLU9kZ0thbmhiQUxoYVhINU1wVDJpLUIxbU1vT2I0QTI5WG1mMGI1Zzc5Nk95LW54eER4Sy11UjhyX2JnOWx3MFlfakJIZTdfTFVBMEl0TVNPUjdoaXJldVE0bFBBZjN2RVVQeF9LX25IczRNVGo1VDVHTDNsVUFYSG91RDJpajZEMDFFSHVMVXBNNmFDSXcxTXpQbk9vZXV6NTgxVGxxNTZMVkRxZElOUQ?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Al Jazeera",
      "latestSinceUpdate": 2850
    },
    {
      "date": "Dec 22",
      "text": "US President Trump and Israeli official Eisenkot meet, stating there are no immediate plans to renew large-scale strikes against Iran.",
      "severity": "warning",
      "sourceUrl": "https://news.google.com/articles/CBMigwFBVV95cUxORk5yZERrdGZoUk9lUUdoaW81OS1vMl9vVFpBSHN5cVhxZlRqVGVnOGdfZS1BZTR1SDVuRzFEbGtUWWd1cVZQYnppYk1TUWVOZjctQjFiLW9RS0NmT0pQSXpvTnNiSEZFbVlxU2hCSHpITmNEdEVpV0J4c0dxYS02LXhJa9IBiAFBVV95cUxNeXdsMnZBYmg2cWI5VjRzUXgybVU0V2pOR1k3SU1WRWhITTdRRzkwbzAyM1FfM0Q0TWVsT1JpNnpKd2hxRlNsdE5JR2ltNnVoRDF2b3JYWkxpSUpTaEJVNGs3M0JGY3NGbl9hdG5YYVozUkVET2dIQTdrcjF3am0wOHdoOHBkejZs?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "The Hill",
      "latestSinceUpdate": 2850
    },
    {
      "date": "Dec 22",
      "text": "Deadly clashes and protests emerge in Lebanon as pressure grows on Hezbollah to disarm, accompanied by Israeli strikes on eastern Bekaa.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2850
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
      "headline": "Maintaining Deterrence Amid Regional Friction",
      "summary": "U.S. leadership indicates no immediate plans for major new military actions while maintaining active defense of shipping lanes and responding to militia strikes in Iraq. Congressional scrutiny over conflict costs and strategy continues to grow.",
      "tone": "strained",
      "latestSinceUpdate": 2848
    },
    {
      "perspective": "Iran",
      "headline": "Defending Sovereignty Against Maritime and Regional Aggression",
      "summary": "Tehran attributes ongoing maritime incidents to external intervention and regional mine hazards while maintaining asymmetric pressure through allied networks in the Gulf and Levant.",
      "tone": "defiant",
      "latestSinceUpdate": 2848
    },
    {
      "perspective": "Lebanon / Regional Observers",
      "headline": "Navigating Domestic Turmoil and Post-War Realities",
      "summary": "Civilian populations and political factions in Lebanon grapple with Hezbollah's future role and severe economic strain as mass demonstrations unfold in Beirut.",
      "tone": "anxious",
      "latestSinceUpdate": 2848
    }
  ]
});

export default LATEST_SNAPSHOT;
