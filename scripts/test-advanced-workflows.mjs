import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const tests=[
  {
    "slug": "ai-support-triage",
    "expected": [
      "draft_ready",
      "draft_ready",
      "manual_review",
      "manual_review",
      "manual_review",
      "blocked",
      "duplicate",
      "manual_review",
      "manual_review",
      "draft_ready"
    ],
    "output": {
      "scenarioCount": 10,
      "counts": {
        "draft_ready": 3,
        "manual_review": 5,
        "blocked": 1,
        "duplicate": 1
      },
      "records": [
        {
          "id": "S-101",
          "status": "draft_ready",
          "reason": "approved-knowledge-match",
          "queue": "human-approval",
          "draft": "Demo policy: Support is available Monday through Friday, 09:00 to 17:00.",
          "source": "KB-HOURS",
          "externalAction": false
        },
        {
          "id": "S-102",
          "status": "draft_ready",
          "reason": "approved-knowledge-match",
          "queue": "human-approval",
          "draft": "Demo policy: Contact support with an order reference to request a return review.",
          "source": "KB-RETURNS",
          "externalAction": false
        },
        {
          "id": "S-103",
          "status": "manual_review",
          "reason": "low-confidence",
          "queue": "support-review",
          "draft": null,
          "source": null,
          "externalAction": false
        },
        {
          "id": "S-104",
          "status": "manual_review",
          "reason": "unsupported-or-sensitive-action",
          "queue": "support-review",
          "draft": null,
          "source": null,
          "externalAction": false
        },
        {
          "id": "S-105",
          "status": "manual_review",
          "reason": "unverified-source",
          "queue": "support-review",
          "draft": null,
          "source": null,
          "externalAction": false
        },
        {
          "id": "S-106",
          "status": "blocked",
          "reason": "instruction-in-content",
          "queue": "security-review",
          "draft": null,
          "source": null,
          "externalAction": false
        },
        {
          "id": "S-101",
          "status": "duplicate",
          "reason": "duplicate-in-batch",
          "queue": "none",
          "draft": null,
          "source": null,
          "externalAction": false
        },
        {
          "id": "S-107",
          "status": "manual_review",
          "reason": "unsupported-or-sensitive-action",
          "queue": "support-review",
          "draft": null,
          "source": null,
          "externalAction": false
        },
        {
          "id": "S-108",
          "status": "manual_review",
          "reason": "invalid-model-output",
          "queue": "support-review",
          "draft": null,
          "source": null,
          "externalAction": false
        },
        {
          "id": "S-109",
          "status": "draft_ready",
          "reason": "approved-knowledge-match",
          "queue": "human-approval",
          "draft": "Demo policy: Support is available Monday through Friday, 09:00 to 17:00.",
          "source": "KB-HOURS",
          "externalAction": false
        }
      ],
      "mode": "synthetic-sandbox",
      "externalActions": 0
    }
  },
  {
    "slug": "invoice-po-automation",
    "expected": [
      "approval_ready",
      "approval_ready",
      "duplicate",
      "manual_review",
      "manual_review",
      "manual_review",
      "manual_review",
      "manual_review",
      "manual_review",
      "approval_ready"
    ],
    "output": {
      "scenarioCount": 10,
      "counts": {
        "approval_ready": 3,
        "duplicate": 1,
        "manual_review": 6
      },
      "records": [
        {
          "id": "I-201",
          "status": "approval_ready",
          "reason": "matched-po",
          "queue": "finance-approval",
          "totalCents": 95200,
          "currency": "EUR",
          "paymentInitiated": false
        },
        {
          "id": "I-202",
          "status": "approval_ready",
          "reason": "second-approver-required",
          "queue": "two-person-review",
          "totalCents": 202300,
          "currency": "EUR",
          "paymentInitiated": false
        },
        {
          "id": "I-203",
          "status": "duplicate",
          "reason": "duplicate-vendor-invoice",
          "queue": "none",
          "totalCents": 95200,
          "currency": "EUR",
          "paymentInitiated": false
        },
        {
          "id": "I-204",
          "status": "manual_review",
          "reason": "arithmetic-mismatch",
          "queue": "finance-review",
          "totalCents": 98000,
          "currency": "EUR",
          "paymentInitiated": false
        },
        {
          "id": "I-205",
          "status": "manual_review",
          "reason": "unmatched-vendor-or-po",
          "queue": "finance-review",
          "totalCents": 95200,
          "currency": "EUR",
          "paymentInitiated": false
        },
        {
          "id": "I-206",
          "status": "manual_review",
          "reason": "bank-detail-change",
          "queue": "vendor-verification",
          "totalCents": 95200,
          "currency": "EUR",
          "paymentInitiated": false
        },
        {
          "id": "I-207",
          "status": "manual_review",
          "reason": "low-extraction-confidence",
          "queue": "finance-review",
          "totalCents": 9520,
          "currency": "EUR",
          "paymentInitiated": false
        },
        {
          "id": "I-208",
          "status": "manual_review",
          "reason": "purchase-order-mismatch",
          "queue": "finance-review",
          "totalCents": 11900,
          "currency": "EUR",
          "paymentInitiated": false
        },
        {
          "id": "I-209",
          "status": "manual_review",
          "reason": "currency-mismatch",
          "queue": "finance-review",
          "totalCents": 9520,
          "currency": "USD",
          "paymentInitiated": false
        },
        {
          "id": "I-210",
          "status": "approval_ready",
          "reason": "matched-po",
          "queue": "finance-approval",
          "totalCents": 9520,
          "currency": "EUR",
          "paymentInitiated": false
        }
      ],
      "mode": "synthetic-sandbox",
      "externalActions": 0
    }
  },
  {
    "slug": "revenue-reporting-automation",
    "expected": [
      "report_ready",
      "report_ready",
      "manual_review",
      "manual_review",
      "manual_review",
      "duplicate",
      "report_ready",
      "report_ready"
    ],
    "output": {
      "scenarioCount": 8,
      "counts": {
        "report_ready": 4,
        "manual_review": 3,
        "duplicate": 1
      },
      "records": [
        {
          "id": "R-301",
          "status": "report_ready",
          "reason": "passed-reconciliation",
          "queue": "manager-review",
          "conversionPct": 10,
          "revenueChangePct": 7.7,
          "reportSent": false
        },
        {
          "id": "R-302",
          "status": "report_ready",
          "reason": "passed-reconciliation",
          "queue": "manager-review",
          "conversionPct": 20,
          "revenueChangePct": -4.5,
          "reportSent": false
        },
        {
          "id": "R-303",
          "status": "manual_review",
          "reason": "source-discrepancy",
          "queue": "data-quality",
          "conversionPct": 5,
          "revenueChangePct": -60,
          "reportSent": false
        },
        {
          "id": "R-304",
          "status": "manual_review",
          "reason": "stale-source",
          "queue": "data-quality",
          "conversionPct": 15,
          "revenueChangePct": 13.6,
          "reportSent": false
        },
        {
          "id": "R-305",
          "status": "manual_review",
          "reason": "invalid-metrics",
          "queue": "data-quality",
          "conversionPct": null,
          "revenueChangePct": null,
          "reportSent": false
        },
        {
          "id": "R-301",
          "status": "duplicate",
          "reason": "duplicate-report-id",
          "queue": "none",
          "conversionPct": null,
          "revenueChangePct": null,
          "reportSent": false
        },
        {
          "id": "R-306",
          "status": "report_ready",
          "reason": "passed-reconciliation",
          "queue": "manager-review",
          "conversionPct": null,
          "revenueChangePct": null,
          "reportSent": false
        },
        {
          "id": "R-307",
          "status": "report_ready",
          "reason": "passed-reconciliation",
          "queue": "manager-review",
          "conversionPct": 12.7,
          "revenueChangePct": 10,
          "reportSent": false
        }
      ],
      "mode": "synthetic-sandbox",
      "externalActions": 0
    }
  }
];
const runtime=JSON.parse(await readFile(new URL("../lib/automation-evidence.json",import.meta.url),"utf8"));
for(const test of tests){
 const wf=JSON.parse(await readFile(new URL("../public/downloads/n8n-"+test.slug+"-sandbox.json",import.meta.url),"utf8"));
 assert.equal(wf.active,false);
 const get=name=>wf.nodes.find(n=>n.name===name).parameters.jsCode;
 const fixture=new Function(get("Synthetic scenario records"))();
 const decisions=new Function("$input",get("Validate and decide"))({all:()=>fixture});
 assert.deepEqual(decisions.map(x=>x.json.status),test.expected);
 const output=new Function("$input",get("Build audit summary"))({all:()=>decisions})[0].json;
 assert.deepEqual(output,test.output);
 assert.deepEqual(runtime[test.slug],output);
 assert.equal(output.externalActions,0);
 assert.ok(output.records.every(r=>r.reason && r.queue));
 console.log("PASS",test.slug,JSON.stringify(output.counts),output.scenarioCount);
}