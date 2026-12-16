import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objXrpcRequest = defineObject({
  apiName: "XrpcRequest",
  displayName: "XRPC Request",
  pluralDisplayName: "XRPC Requests",
  description: "An incoming XRPC relay request routed through the MCP router at mcp.etzhayyim.com.",
  primaryKeyPropertyApiName: "requestId",
  titlePropertyApiName: "requestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    requestId: str(),
    method: str(),
    payloadDigest: str(),
    receivedAt: ts(),
    relayStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentityResolution = defineObject({
  apiName: "IdentityResolution",
  displayName: "Identity Resolution",
  pluralDisplayName: "Identity Resolutions",
  description: "A DID identity resolution record for a natural person entity.",
  primaryKeyPropertyApiName: "resolutionId",
  titlePropertyApiName: "resolutionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    resolutionId: str(),
    didIdentifier: str(),
    resolved: bool(),
    resolvedAt: ts(),
    confidenceScore: dbl(),
    requestId: str(),
    cohortId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionalRule = defineObject({
  apiName: "JurisdictionalRule",
  displayName: "Jurisdictional Rule",
  pluralDisplayName: "Jurisdictional Rules",
  description: "A compliance rule governing jurisdictional evaluation across the 19 jurisdictions described in AGENTS.md.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    jurisdictionCode: str(),
    complianceLevel: str(),
    enforcedAt: ts(),
    resolutionId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCohortDefinition = defineObject({
  apiName: "CohortDefinition",
  displayName: "Cohort Definition",
  pluralDisplayName: "Cohort Definitions",
  description: "A demographic cohort definition used for natural-person population segmentation.",
  primaryKeyPropertyApiName: "cohortId",
  titlePropertyApiName: "cohortId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cohortId: str(),
    cohortLabel: str(),
    populationSize: int(),
    registeredAt: ts(),
    active: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkerDeployment = defineObject({
  apiName: "WorkerDeployment",
  displayName: "Worker Deployment",
  pluralDisplayName: "Worker Deployments",
  description: "A Cloudflare Worker deployment artifact for the ClojureScript edge appview.",
  primaryKeyPropertyApiName: "deploymentId",
  titlePropertyApiName: "deploymentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    deploymentId: str(),
    bundleDigest: str(),
    deployedAt: ts(),
    nanoid: str(),
    ruleId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRouteHandler = defineObject({
  apiName: "RouteHandler",
  displayName: "Route Handler",
  pluralDisplayName: "Route Handlers",
  description: "A route handler definition within the ClojureScript routing layer (src/natural_person/route.cljk).",
  primaryKeyPropertyApiName: "handlerId",
  titlePropertyApiName: "handlerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    handlerId: str(),
    handlerName: str(),
    routePattern: str(),
    priority: int(),
    testCoverage: dbl(),
    deploymentId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkXrpcRequestRelaysToIdentity = defineLink({
  apiName: "xrpcRequestRelaysToIdentity",
  one: {
    object: objXrpcRequest,
    metadata: {
      apiName: "identityResolutions",
      displayName: "identityResolutions",
      pluralDisplayName: "identityResolutions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentityResolution,
    metadata: {
      apiName: "sourceRequests",
      displayName: "sourceRequests",
      pluralDisplayName: "sourceRequests",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const linkIdentityResolvesJurisdiction = defineLink({
  apiName: "identityResolvesJurisdiction",
  one: {
    object: objIdentityResolution,
    metadata: {
      apiName: "jurisdictionalRules",
      displayName: "jurisdictionalRules",
      pluralDisplayName: "jurisdictionalRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionalRule,
    metadata: {
      apiName: "resolvedIdentity",
      displayName: "resolvedIdentity",
      pluralDisplayName: "resolvedIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "resolutionId",
});

export const linkCohortContainsIdentity = defineLink({
  apiName: "cohortContainsIdentity",
  one: {
    object: objCohortDefinition,
    metadata: {
      apiName: "identityResolutions",
      displayName: "identityResolutions",
      pluralDisplayName: "identityResolutions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentityResolution,
    metadata: {
      apiName: "cohortMembership",
      displayName: "cohortMembership",
      pluralDisplayName: "cohortMembership",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cohortId",
});

export const linkWorkerDeploymentRoutesToHandler = defineLink({
  apiName: "workerDeploymentRoutesToHandler",
  one: {
    object: objWorkerDeployment,
    metadata: {
      apiName: "routeHandlers",
      displayName: "routeHandlers",
      pluralDisplayName: "routeHandlers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRouteHandler,
    metadata: {
      apiName: "deployedWorker",
      displayName: "deployedWorker",
      pluralDisplayName: "deployedWorker",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "deploymentId",
});

export const linkJurisdictionalRuleGatesDeployment = defineLink({
  apiName: "jurisdictionalRuleGatesDeployment",
  one: {
    object: objJurisdictionalRule,
    metadata: {
      apiName: "workerDeployments",
      displayName: "workerDeployments",
      pluralDisplayName: "workerDeployments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkerDeployment,
    metadata: {
      apiName: "governingRule",
      displayName: "governingRule",
      pluralDisplayName: "governingRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "naturalPersonEdgeAppviewToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "naturalPersonEdgeAppviewGovernedRecords",
      displayName: "naturalPersonEdgeAppviewGovernedRecords",
      pluralDisplayName: "naturalPersonEdgeAppviewGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objXrpcRequest,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "naturalPersonEdgeAppviewToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "naturalPersonEdgeAppviewDomainItems",
      displayName: "naturalPersonEdgeAppviewDomainItems",
      pluralDisplayName: "naturalPersonEdgeAppviewDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objXrpcRequest,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterCohort = defineCreateObjectAction({
  objectType: objCohortDefinition,
  apiName: "register-cohort",
  displayName: "Register Cohort",
  description: "Registers a new demographic cohort definition for natural-person population segmentation.",
  status: "active",
  parameterConfiguration: {
    cohortId: reqStr(),
    cohortLabel: reqStr(),
    populationSize: reqInt(),
    registeredAt: reqTs(),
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
  description: "Initiates a DID identity resolution attempt for a natural person entity.",
  status: "active",
  parameterConfiguration: {
    resolutionId: reqStr(),
    didIdentifier: reqStr(),
    resolved: reqBool(),
    resolvedAt: reqTs(),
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
  description: "Evaluates a jurisdictional rule against the current compliance posture.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    jurisdictionCode: reqStr(),
    complianceLevel: reqStr(),
    enforcedAt: reqTs(),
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
  description: "Deploys a ClojureScript worker bundle to the Cloudflare Worker runtime.",
  status: "active",
  parameterConfiguration: {
    deploymentId: reqStr(),
    bundleDigest: reqStr(),
    deployedAt: reqTs(),
    nanoid: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRelayXrpcRequest = defineCreateObjectAction({
  objectType: objXrpcRequest,
  apiName: "relay-xrpc-request",
  displayName: "Relay XRPC Request",
  description: "Relays an incoming XRPC request to the upstream MCP router at mcp.etzhayyim.com.",
  status: "active",
  parameterConfiguration: {
    requestId: reqStr(),
    method: reqStr(),
    payloadDigest: reqStr(),
    receivedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
