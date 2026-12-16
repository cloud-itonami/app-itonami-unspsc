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

export const objCommodityActor = defineObject({
  apiName: "CommodityActor",
  displayName: "Commodity Actor",
  pluralDisplayName: "Commodity Actors",
  description: "A concrete UNSPSC commodity actor — the generic kotodama organism runtime injected with a per-code data table and segment-capability library. Each of the 18,342 UNSPSC codes instan",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unspscCode: str(),
    commodityName: str(),
    segmentLevel: int(),
    isLiving: bool(),
    lastEnrichedAt: ts(),
    organismRuntimeRef: str(),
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

export const objTaxonomyNode = defineObject({
  apiName: "TaxonomyNode",
  displayName: "Taxonomy Node",
  pluralDisplayName: "Taxonomy Nodes",
  description: "A node in the UNSPSC hierarchical taxonomy tree, representing a segment, class, class family, or class item with its metadata and parentage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeCode: str(),
    nodeLabel: str(),
    nodeLevel: int(),
    parentCode: str(),
    isLeaf: bool(),
    enrichedAt: ts(),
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

export const objSegmentCapability = defineObject({
  apiName: "SegmentCapability",
  displayName: "Segment Capability",
  pluralDisplayName: "Segment Capabilitys",
  description: "A capability entry in the segment-capability library that defines what operations a commodity actor can perform for its UNSPSC segment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    capabilityName: str(),
    capabilityVersion: str(),
    isEnabled: bool(),
    invocationCount: int(),
    lastInvokedAt: ts(),
    avgLatencyMs: dbl(),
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

export const objDatomEntry = defineObject({
  apiName: "DatomEntry",
  displayName: "Datom Entry",
  pluralDisplayName: "Datom Entrys",
  description: "A single datom (e/d/a/v/t) record in the kotoba Datom log, providing as-of temporal persistence for commodity actor state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subjectDid: str(),
    attributeName: str(),
    valueType: str(),
    valueDigest: str(),
    txTime: ts(),
    isValid: bool(),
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

export const objFleetManifest = defineObject({
  apiName: "FleetManifest",
  displayName: "Fleet Manifest",
  pluralDisplayName: "Fleet Manifests",
  description: "A generated manifest describing the state and composition of a fleet of commodity actors, used for deployment and reconciliation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestVersion: str(),
    actorCount: int(),
    generatedAt: ts(),
    coverageRatio: dbl(),
    isApproved: bool(),
    checksum: str(),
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

export const objOrganismRuntime = defineObject({
  apiName: "OrganismRuntime",
  displayName: "Organism Runtime",
  pluralDisplayName: "Organism Runtimes",
  description: "The generic kotodama organism runtime instance that provides life-cycle management, organism graph traversal, and ReAct reasoning for commodity actors.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runtimeVersion: str(),
    activeActorCount: int(),
    reactCycleCount: int(),
    lastHeartbeatAt: ts(),
    isHealthy: bool(),
    memoryPressure: dbl(),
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

export const linkCommodityActorHasTaxonomyNode = defineLink({
  apiName: "commodityActorHasTaxonomyNode",
  one: {
    object: objCommodityActor,
    metadata: {
      apiName: "taxonomyNodes",
      displayName: "taxonomyNodes",
      pluralDisplayName: "taxonomyNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxonomyNode,
    metadata: {
      apiName: "commodityActors",
      displayName: "commodityActors",
      pluralDisplayName: "commodityActors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCommodityActorHasSegmentCapability = defineLink({
  apiName: "commodityActorHasSegmentCapability",
  one: {
    object: objCommodityActor,
    metadata: {
      apiName: "segmentCapabilities",
      displayName: "segmentCapabilities",
      pluralDisplayName: "segmentCapabilities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSegmentCapability,
    metadata: {
      apiName: "commodityActors",
      displayName: "commodityActors",
      pluralDisplayName: "commodityActors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCommodityActorHasDatomHistory = defineLink({
  apiName: "commodityActorHasDatomHistory",
  one: {
    object: objCommodityActor,
    metadata: {
      apiName: "datomEntries",
      displayName: "datomEntries",
      pluralDisplayName: "datomEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomEntry,
    metadata: {
      apiName: "commodityActors",
      displayName: "commodityActors",
      pluralDisplayName: "commodityActors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFleetManifestCoversCommodityActors = defineLink({
  apiName: "fleetManifestCoversCommodityActors",
  one: {
    object: objFleetManifest,
    metadata: {
      apiName: "coveredActors",
      displayName: "coveredActors",
      pluralDisplayName: "coveredActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommodityActor,
    metadata: {
      apiName: "fleetManifests",
      displayName: "fleetManifests",
      pluralDisplayName: "fleetManifests",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrganismRuntimeHostsCommodityActors = defineLink({
  apiName: "organismRuntimeHostsCommodityActors",
  one: {
    object: objOrganismRuntime,
    metadata: {
      apiName: "hostedActors",
      displayName: "hostedActors",
      pluralDisplayName: "hostedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommodityActor,
    metadata: {
      apiName: "organismRuntimes",
      displayName: "organismRuntimes",
      pluralDisplayName: "organismRuntimes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "unspscCommodityActorToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "unspscCommodityActorGovernedRecords",
      displayName: "unspscCommodityActorGovernedRecords",
      pluralDisplayName: "unspscCommodityActorGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommodityActor,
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
  apiName: "unspscCommodityActorToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "unspscCommodityActorDomainItems",
      displayName: "unspscCommodityActorDomainItems",
      pluralDisplayName: "unspscCommodityActorDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommodityActor,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionEnrichTaxonomyNode = defineCreateObjectAction({
  objectType: objTaxonomyNode,
  apiName: "enrich-taxonomy-node",
  displayName: "Enrich Taxonomy Node",
  description: "Applies the enrichment pipeline to a taxonomy node, updating its label, enrichment score, and enrichedAt timestamp based on the UNSPSC source catalog.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeCode: reqStr(),
    nodeLabel: reqStr(),
    nodeLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionBuildSegmentCapability = defineCreateObjectAction({
  objectType: objSegmentCapability,
  apiName: "build-segment-capability",
  displayName: "Build Segment Capability",
  description: "Constructs or updates a segment-capability library entry for a given UNSPSC segment, defining the operations available to commodity actors in that segment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    capabilityName: reqStr(),
    capabilityVersion: reqStr(),
    isEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateFleetManifest = defineCreateObjectAction({
  objectType: objFleetManifest,
  apiName: "generate-fleet-manifest",
  displayName: "Generate Fleet Manifest",
  description: "Generates a new fleet manifest by scanning all living commodity actors, computing coverage ratio, and producing a deployment-ready manifest with checksum.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manifestVersion: reqStr(),
    actorCount: reqInt(),
    generatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInstantiateCommodityActor = defineCreateObjectAction({
  objectType: objCommodityActor,
  apiName: "instantiate-commodity-actor",
  displayName: "Instantiate Commodity Actor",
  description: "Creates a new commodity actor instance for a given UNSPSC code by binding the kotodama organism runtime with the per-code data table and segment-capability library.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    unspscCode: reqStr(),
    commodityName: reqStr(),
    segmentLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveDatomEntry = defineCreateObjectAction({
  objectType: objDatomEntry,
  apiName: "archive-datom-entry",
  displayName: "Archive Datom Entry",
  description: "Marks a datom entry as retracted (isValid=false) in the kotoba Datom log, preserving the as-of temporal history while deactivating the record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subjectDid: reqStr(),
    attributeName: reqStr(),
    valueType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
