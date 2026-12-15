import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-natural-person under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objXrpcRequest = defineObject({
  apiName: "XrpcRequest",
  displayName: "XRPC Request",
  pluralDisplayName: "XRPC Requests",
  description: "An incoming XRPC request relayed through the MCP router to the edge appview worker.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    method: str(),
    payloadSizeBytes: int(),
    receivedAt: ts(),
    isRelayed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkerDeployment = defineObject({
  apiName: "WorkerDeployment",
  displayName: "Worker Deployment",
  pluralDisplayName: "Worker Deployments",
  description: "A Cloudflare Worker deployment unit built from ClojureScript via shadow-cljs :esm target.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deploymentPath: str(),
    nanoid: str(),
    compiledAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionalRule = defineObject({
  apiName: "JurisdictionalRule",
  displayName: "Jurisdictional Rule",
  pluralDisplayName: "Jurisdictional Rules",
  description: "A compliance rule governing natural-person identity evaluation within a specific legal jurisdiction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    ruleVersion: int(),
    isEnforced: bool(),
    lastEvaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCohortDefinition = defineObject({
  apiName: "CohortDefinition",
  displayName: "Cohort Definition",
  pluralDisplayName: "Cohort Definitions",
  description: "A demographic cohort definition used for natural-person population segmentation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cohortLabel: str(),
    populationSize: int(),
    isicCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRouteHandler = defineObject({
  apiName: "RouteHandler",
  displayName: "Route Handler",
  pluralDisplayName: "Route Handlers",
  description: "A ClojureScript route handler that determines which view or worker logic responds to an incoming request.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    handlerName: str(),
    sourceFile: str(),
    hasTests: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentityResolution = defineObject({
  apiName: "IdentityResolution",
  displayName: "Identity Resolution",
  pluralDisplayName: "Identity Resolutions",
  description: "A record of natural-person identity resolution attempt against the declared DID.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didIdentifier: str(),
    resolutionStatus: str(),
    confidenceScore: dbl(),
    resolvedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRelayedToUpstream = defineLink({
  apiName: "relayedToUpstream",
  one: {
    object: objXrpcRequest,
    metadata: {
      apiName: "relayedRequests",
      displayName: "relayedRequests",
      pluralDisplayName: "relayedRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkerDeployment,
    metadata: {
      apiName: "upstreamDeployments",
      displayName: "upstreamDeployments",
      pluralDisplayName: "upstreamDeployments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEvaluatedUnderRule = defineLink({
  apiName: "evaluatedUnderRule",
  one: {
    object: objIdentityResolution,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionalRule,
    metadata: {
      apiName: "evaluations",
      displayName: "evaluations",
      pluralDisplayName: "evaluations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHandledByRoute = defineLink({
  apiName: "handledByRoute",
  one: {
    object: objXrpcRequest,
    metadata: {
      apiName: "handledRequests",
      displayName: "handledRequests",
      pluralDisplayName: "handledRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRouteHandler,
    metadata: {
      apiName: "routingHandlers",
      displayName: "routingHandlers",
      pluralDisplayName: "routingHandlers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeployedToWorker = defineLink({
  apiName: "deployedToWorker",
  one: {
    object: objRouteHandler,
    metadata: {
      apiName: "deployedHandlers",
      displayName: "deployedHandlers",
      pluralDisplayName: "deployedHandlers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkerDeployment,
    metadata: {
      apiName: "targetDeployment",
      displayName: "targetDeployment",
      pluralDisplayName: "targetDeployment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSegmentedByCohort = defineLink({
  apiName: "segmentedByCohort",
  one: {
    object: objIdentityResolution,
    metadata: {
      apiName: "cohortMemberships",
      displayName: "cohortMemberships",
      pluralDisplayName: "cohortMemberships",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCohortDefinition,
    metadata: {
      apiName: "segmentedResolutions",
      displayName: "segmentedResolutions",
      pluralDisplayName: "segmentedResolutions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRelayXrpcRequest = defineCreateObjectAction({
  objectType: objXrpcRequest,
  apiName: "relay-xrpc-request",
  displayName: "Relay XRPC Request",
  description: "Forward an incoming XRPC request to the upstream MCP router endpoint.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    method: reqStr(),
    payloadSizeBytes: reqInt(),
    receivedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployWorkerBundle = defineCreateObjectAction({
  objectType: objWorkerDeployment,
  apiName: "deploy-worker-bundle",
  displayName: "Deploy Worker Bundle",
  description: "Compile ClojureScript sources via shadow-cljs :esm and deploy to Cloudflare Worker.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deploymentPath: reqStr(),
    nanoid: reqStr(),
    compiledAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateJurisdiction = defineCreateObjectAction({
  objectType: objJurisdictionalRule,
  apiName: "evaluate-jurisdiction",
  displayName: "Evaluate Jurisdiction",
  description: "Run compliance evaluation against a jurisdictional rule set for a given identity resolution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    ruleVersion: reqInt(),
    isEnforced: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCohort = defineCreateObjectAction({
  objectType: objCohortDefinition,
  apiName: "register-cohort",
  displayName: "Register Cohort",
  description: "Create or update a demographic cohort definition with ISIC classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cohortLabel: reqStr(),
    populationSize: reqInt(),
    isicCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveDidIdentity = defineCreateObjectAction({
  objectType: objIdentityResolution,
  apiName: "resolve-did-identity",
  displayName: "Resolve DID Identity",
  description: "Attempt resolution of a declared DID against the identity registry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didIdentifier: reqStr(),
    resolutionStatus: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
