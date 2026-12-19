export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2834,
  "lastUpdated": "2026-12-19",
  "lastSyncedAt": "2026-12-19T23:23:53.828Z",
  "warDay": 295,
  "summary": "As Iran expands asymmetric attacks on maritime shipping and regional targets beyond the Strait of Hormuz, Israel implements a partial strike halt following diplomatic progress toward nuclear talks.",
  "lastNarrativeUpdate": "2026-12-19",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.1,
    "durationDays": 14,
    "summary": "No formal ceasefire is in effect, though Israel has temporarily paused direct strikes amid nascent diplomatic discussions."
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
        "militaryPower": 65
      },
      "behavior": {
        "precision": 0.5,
        "aggression": 0.8
      }
    }
  },
  "global": {
    "nuclearIndex": 72,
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
      "date": "Dec 18",
      "text": "IRGC reports two tankers on fire in the Strait of Hormuz while Houthis strike Jazan.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMivwFBVV95cUxPSHlaQTRwMzBSR3pqaWhqRDV3VUtuWXVGTjR5clYxUmg5UnFSXzZMWk1DbHRRaWV5SllhTmZBaWNCcHNmc0JXZjRDYTVCaTRMVnVGajlZVUxhdWtnQU9WaVNPekNDN3RwQTI5aUFpQjNfUkh4M2ZOQzV3OE1JUW1JVHR4S00wdXB2TkhoOXhmZThmSXdXeE5RZnBKMGVLME01WmRnekpDSVBsLXM1TzZVQTJHYmpMbmphSGJWcGJmONIBxAFBVV95cUxQbTRCZHN1ck5xWWpac0pBSkxBb1cwdzlZdTVCWllLX0M0a0pLbmhQZ1dTVmVSQjlWME9aYXVZTFMwM1ozWWlDQnJsc2YtZmplQzZmR2xIQVV1d2NJU1EyMGU2UGJUdDJ1TTYwXzNjTi1WT0l3SGltQW1SelpON0FNMzZYY0ZxNi1uMHd5NXNsSnZDbzVIcWZWeEZrdTY1VjdsTkt3UjJ2cmphWHUtQlY3ZkF3cWR5NEMtTE1CRElseDF5UWVt?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Al Jazeera",
      "latestSinceUpdate": 2834
    },
    {
      "date": "Dec 17",
      "text": "Israel halts direct strikes against Iran following U.S. claims of progress toward nuclear negotiations.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2834
    },
    {
      "date": "Dec 16",
      "text": "Oil prices gain over 5% on the week as Iranian tanker attacks spread wider across Gulf transit lanes.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2834
    },
    {
      "date": "Dec 15",
      "text": "New reports surface regarding U.S. military personnel movement into civilian hotels during Operation Epic Fury.",
      "severity": "info",
      "sourceUrl": null,
      "sourceName": "Google News RSS",
      "latestSinceUpdate": 2834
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
      "perspective": "Western & Israeli",
      "headline": "Targeted Operations and Diplomatic Pressures",
      "summary": "Officials maintain defensive postures while weighing potential nuclear negotiations against ongoing maritime security threats in the Persian Gulf and Lebanon. Strategic pauses are being evaluated to test diplomatic openings.",
      "tone": "skeptical",
      "latestSinceUpdate": 2829
    },
    {
      "perspective": "Iranian & Regional",
      "headline": "Resistance to Foreign Pressure and Maritime Retaliation",
      "summary": "Tehran and allied networks continue asymmetric responses, targeting shipping lanes and demanding compensation from regional actors while asserting readiness to counter pre-emptive military moves.",
      "tone": "defiant",
      "latestSinceUpdate": 2829
    }
  ]
});

export default LATEST_SNAPSHOT;
