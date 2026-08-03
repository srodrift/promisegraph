# PromiseGraph

PromiseGraph turns human promises into structured commitments, detects when new events put them at risk, and proposes the smallest corrective action as a visible **Commitment Diff**.

## Run locally

```bash
cd promisegraph
python3 -m http.server 8000
```

Open <http://localhost:8000> and select **Analyze impact**.

## Sponsor architecture

| Tool | Intended role | Prototype status |
| --- | --- | --- |
| FalkorDB | Relationship graph for people, promises, deadlines, and dependencies | Demo adapter |
| LaserData | Durable stream of incoming changes | Demo adapter |
| Linkup | Live evidence search | Demo adapter |
| RocketRide | Agent workflow orchestration and deployment | Demo adapter |
| Guild.ai | Extraction and impact-evaluation tracking | Demo adapter |
| Snyk | Source and dependency security scanning | Pending scan |
| Nebius | Hosted reasoning model | Pending API key |

The interface labels every non-live integration. Replace adapters with sponsor SDKs as credentials become available; do not present demo steps as completed integrations.

## Demo script

1. Enter a promise with an owner, recipient, deliverable, and deadline.
2. Enter a new event that threatens a dependency.
3. Select **Analyze impact**.
4. Explain the structured commitment, impact graph, and before/after Commitment Diff.
5. Copy the proposed stakeholder update.

## Next integration priority

1. Nebius model call for structured extraction.
2. FalkorDB persistence for the commitment graph.
3. Linkup search for external evidence.
4. LaserData events and RocketRide orchestration.
5. Guild.ai evaluation and Snyk scanning.
