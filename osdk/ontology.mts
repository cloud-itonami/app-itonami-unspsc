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
  description: "Common governed interface for cloud-itonami/app-itonami-unspsc under ADR-2608130100 and ADR-0093.",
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

export const objCommodityActor = defineObject({
  apiName: "CommodityActor",
  displayName: "UNSpsc Commodity Actor",
  pluralDisplayName: "UNSpsc Commodity Actors",
  description: "A single UNSPSC commodity actor — one of 18,342 living actors formed by injecting a per-code data table and segment-capability library into the kotodama organism runtime.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unspscCode: str(),
    segmentCode: str(),
    familyCode: str(),
    classCode: str(),
    commodityName: str(),
    isLiving: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSegmentCapability = defineObject({
  apiName: "SegmentCapability",
  displayName: "Segment Capability Library",
  pluralDisplayName: "Segment Capability Librarys",
  description: "A bespoke capability library for a UNSPSC segment (33 of 36 segments have bespoke libraries; 33/33 charter-clean; 15/20/46 excluded by domain rules).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    segmentCode: str(),
    capabilityNamespace: str(),
    isCharterClean: bool(),
    isBespoke: bool(),
    buildTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxonomyNode = defineObject({
  apiName: "TaxonomyNode",
  displayName: "UNSpsc Taxonomy Node",
  pluralDisplayName: "UNSpsc Taxonomy Nodes",
  description: "A node in the UNSPSC taxonomy tree — segment, family, class, or commodity — derived from the canonical taxonomy EDN resource.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeCode: str(),
    nodeLevel: int(),
    nodeName: str(),
    parentCode: str(),
    isLeaf: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOrganismRuntime = defineObject({
  apiName: "OrganismRuntime",
  displayName: "Kotodama Organism Runtime",
  pluralDisplayName: "Kotodama Organism Runtimes",
  description: "The generic organism runtime (life cycle, organism graph, ReAct loop) provided by com-junkawasaki/kotodama, injected with UNSPSC domain data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runtimeVersion: str(),
    reactLoopEnabled: bool(),
    organismGraphNodeId: str(),
    lifeState: str(),
    lastHeartbeat: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatomEntry = defineObject({
  apiName: "DatomEntry",
  displayName: "Kotoba Datom Log Entry",
  pluralDisplayName: "Kotoba Datom Log Entrys",
  description: "An immutable entry in the kotoba Datom log, recording as-of state for commodity actors and their capabilities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subjectDid: str(),
    attribute: str(),
    value: str(),
    asOfTimestamp: ts(),
    isValid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFleetManifest = defineObject({
  apiName: "FleetManifest",
  displayName: "Fleet Manifest",
  pluralDisplayName: "Fleet Manifests",
  description: "A manifest describing the full fleet of 18,342 commodity actors, their capability assignments, and deployment status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestVersion: str(),
    totalActorCount: int(),
    deployedActorCount: int(),
    excludedSegmentCodes: str(),
    generatedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasSegmentCapability = defineLink({
  apiName: "hasSegmentCapability",
  one: {
    object: objCommodityActor,
    metadata: {
      apiName: "actorCapabilities",
      displayName: "actorCapabilities",
      pluralDisplayName: "actorCapabilities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSegmentCapability,
    metadata: {
      apiName: "capabilityActors",
      displayName: "capabilityActors",
      pluralDisplayName: "capabilityActors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasTaxonomyNode = defineLink({
  apiName: "hasTaxonomyNode",
  one: {
    object: objCommodityActor,
    metadata: {
      apiName: "actorTaxonomyNodes",
      displayName: "actorTaxonomyNodes",
      pluralDisplayName: "actorTaxonomyNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxonomyNode,
    metadata: {
      apiName: "taxonomyActors",
      displayName: "taxonomyActors",
      pluralDisplayName: "taxonomyActors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRunsOnRuntime = defineLink({
  apiName: "runsOnRuntime",
  one: {
    object: objCommodityActor,
    metadata: {
      apiName: "actorRuntimes",
      displayName: "actorRuntimes",
      pluralDisplayName: "actorRuntimes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrganismRuntime,
    metadata: {
      apiName: "runtimeActors",
      displayName: "runtimeActors",
      pluralDisplayName: "runtimeActors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRecordedInDatom = defineLink({
  apiName: "recordedInDatom",
  one: {
    object: objCommodityActor,
    metadata: {
      apiName: "actorDatomEntries",
      displayName: "actorDatomEntries",
      pluralDisplayName: "actorDatomEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomEntry,
    metadata: {
      apiName: "datomSubjects",
      displayName: "datomSubjects",
      pluralDisplayName: "datomSubjects",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkListsActorInFleet = defineLink({
  apiName: "listsActorInFleet",
  one: {
    object: objFleetManifest,
    metadata: {
      apiName: "manifestActors",
      displayName: "manifestActors",
      pluralDisplayName: "manifestActors",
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

export const actionInstantiateCommodityActor = defineCreateObjectAction({
  objectType: objCommodityActor,
  apiName: "instantiate-commodity-actor",
  displayName: "Instantiate Commodity Actor",
  description: "Creates a new commodity actor by injecting a per-code data table and segment-capability library into the kotodama organism runtime, marking it as living.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    unspscCode: reqStr(),
    segmentCode: reqStr(),
    familyCode: reqStr(),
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
  description: "Compiles or rebuilds the segment-capability library for a given UNSPSC segment, validating charter-clean compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    segmentCode: reqStr(),
    capabilityNamespace: reqStr(),
    isCharterClean: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnrichTaxonomyNode = defineCreateObjectAction({
  objectType: objTaxonomyNode,
  apiName: "enrich-taxonomy-node",
  displayName: "Enrich Taxonomy Node",
  description: "Updates a taxonomy node with enriched metadata from the canonical UNSPSC taxonomy EDN resource.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeCode: reqStr(),
    nodeLevel: reqInt(),
    nodeName: reqStr(),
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
  description: "Retracts a Datom log entry by setting isValid to false, preserving the as-of history.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subjectDid: reqStr(),
    attribute: reqStr(),
    value: reqStr(),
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
  description: "Generates a new fleet manifest enumerating all 18,342 commodity actors with their capability assignments and deployment status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manifestVersion: reqStr(),
    totalActorCount: reqInt(),
    deployedActorCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
