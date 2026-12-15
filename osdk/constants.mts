export const REPO_FULL_NAME = "cloud-itonami/app-itonami-natural-person" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-natural-person-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.naturalpersonappview" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiNaturalPerson" as const;
export const ONTOLOGY_DISPLAY_NAME = "Natural Person Appview Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the natural-person.etzhayyim.com edge appview covering XRPC relay routing, ClojureScript worker deployment, and jurisdictional compliance evaluation metadata." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/natural-person-appview-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "XrpcRequest": "entityId",
  "WorkerDeployment": "entityId",
  "JurisdictionalRule": "entityId",
  "CohortDefinition": "entityId",
  "RouteHandler": "entityId",
  "IdentityResolution": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "relay-xrpc-request": {
    "objectType": "XrpcRequest",
    "primaryKey": "entityId"
  },
  "deploy-worker-bundle": {
    "objectType": "WorkerDeployment",
    "primaryKey": "entityId"
  },
  "evaluate-jurisdiction": {
    "objectType": "JurisdictionalRule",
    "primaryKey": "entityId"
  },
  "register-cohort": {
    "objectType": "CohortDefinition",
    "primaryKey": "entityId"
  },
  "resolve-did-identity": {
    "objectType": "IdentityResolution",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
