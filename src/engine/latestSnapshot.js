export const LATEST_SNAPSHOT = Object.freeze({
  "updateSequence": 2794,
  "lastUpdated": "2026-12-04",
  "lastSyncedAt": "2026-12-04T23:49:59.123Z",
  "warDay": 280,
  "summary": "Strait of Hormuz maritime clashes continue with reported U.S. aircraft losses and tanker mine strikes, while diplomatic positioning persists amid debate over potential Israeli strikes.",
  "lastNarrativeUpdate": "2026-12-04",
  "ceasefire": {
    "active": false,
    "status": "none",
    "confidence": 0.1,
    "durationDays": 21,
    "summary": "No active ceasefire is in place as kinetic engagements continue in the Strait of Hormuz and regional friction persists."
  },
  "actorOverrides": {
    "usa": {
      "metrics": {
        "militaryPower": 92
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
        "precision": 0.82,
        "aggression": 0.7
      }
    },
    "iran": {
      "metrics": {
        "militaryPower": 65
      },
      "behavior": {
        "precision": 0.55,
        "aggression": 0.75
      }
    }
  },
  "global": {
    "nuclearIndex": 45,
    "escalationLevel": 78,
    "oilDisruption": 68,
    "tradeImpact": 63,
    "sanctionsPressure": 66,
    "globalPressure": 84,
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
      "date": "Dec 03",
      "text": "A U.S. F-16 fighter jet goes down near the Strait of Hormuz, and the pilot is safely rescued.",
      "severity": "critical",
      "sourceUrl": "https://news.google.com/articles/CBMigwFBVV95cUxNVzFDVmhfUHJYMHBfcUNxalFrX0xqZ01QemlhUEpPRGRKWWhOUE5FZGg3ZnBKaXVHSVVpY2JvQzZnUmJRNk1mMFhtU2x3U2d1NHZzZlR0MXo5Y2tOakdhcndIdGgxd3RNcmZNQ2pNcXBNUjZaOWt4dF9ycF9aeTRGVnNSTQ?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Google News",
      "latestSinceUpdate": 2794
    },
    {
      "date": "Dec 03",
      "text": "Iran claims additional oil tankers have struck sea mines in the Strait of Hormuz despite U.S. military escort operations.",
      "severity": "warning",
      "sourceUrl": "https://news.google.com/articles/CBMiqAFBVV95cUxPQ1F3bWItdktsQ1d1NzROeVBUSmZyZE90TG5nR2pqV0cyU1dsS0NEUGhlamwwVDk4MVdKRmNHc1Q4UXZjcllIUzl3QjEzTVN2QXNfNUt3aWEtUzNkOE0xUklwSjBUSkZ6dTlRT3RuM0VaanJNTW5ISG8waVdSMzh2dFVMRXBvbXRqTm1ERFRDRUNfTUstNzlDS1hacHMxTkkySGxtWTFLYkc?hl=en-US&gl=US&ceid=US:en",
      "sourceName": "Google News",
      "latestSinceUpdate": 2794
    },
    {
      "date": "Dec 03",
      "text": "Reports emerge that U.S. President Trump is weighing new military strikes on Iran as Israeli officials press for further action.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News",
      "latestSinceUpdate": 2794
    },
    {
      "date": "Dec 03",
      "text": "A U.N. investigation report alleges Israel committed war crimes in Lebanon, drawing a strong response from the IDF.",
      "severity": "warning",
      "sourceUrl": null,
      "sourceName": "Google News",
      "latestSinceUpdate": 2794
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
      "headline": "Caution and deterrence in the Gulf",
      "summary": "Washington maintains defensive postures in the region while advising restraint regarding unilateral strikes on Iran pending political transitions in Israel. At the same time, military reviews address air defense vulnerabilities following recent casualties.",
      "tone": "anxious",
      "latestSinceUpdate": 2791
    },
    {
      "perspective": "Israel",
      "headline": "Domestic political transition delays military calculations",
      "summary": "Israeli leadership weighs strategic options against Iran while navigating a domestic political transition. Observers and officials monitor whether a new government will precede renewed direct military escalation.",
      "tone": "skeptical",
      "latestSinceUpdate": 2791
    },
    {
      "perspective": "Iran",
      "headline": "Sustained pressure on maritime routes",
      "summary": "Iranian forces and aligned actors continue to contest shipping lanes in the Strait of Hormuz through projectile strikes and sea mines. Tehran maintains its posture despite international naval escorts and economic hedging by regional states.",
      "tone": "defiant",
      "latestSinceUpdate": 2791
    }
  ]
});

export default LATEST_SNAPSHOT;
