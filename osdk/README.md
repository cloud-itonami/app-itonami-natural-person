<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-natural-person — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-natural-person-v1`
- **Display Name**: Natural Person Edge Appview
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `naturalPersonEdgeAppviewToRepositoryAnchor` -> `gov.RepositoryAnchor`, `naturalPersonEdgeAppviewToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `XrpcRequest` (PK: `requestId`) — An incoming XRPC relay request routed through the MCP router at mcp.etzhayyim.com.
- `IdentityResolution` (PK: `resolutionId`) — A DID identity resolution record for a natural person entity.
- `JurisdictionalRule` (PK: `ruleId`) — A compliance rule governing jurisdictional evaluation across the 19 jurisdictions described in AGENTS.md.
- `CohortDefinition` (PK: `cohortId`) — A demographic cohort definition used for natural-person population segmentation.
- `WorkerDeployment` (PK: `deploymentId`) — A Cloudflare Worker deployment artifact for the ClojureScript edge appview.
- `RouteHandler` (PK: `handlerId`) — A route handler definition within the ClojureScript routing layer (src/natural_person/route.cljk).
