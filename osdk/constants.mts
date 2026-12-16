export const REPO_FULL_NAME = "cloud-itonami/app-itonami-unspsc" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-unspsc-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.unspsccommodityactor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiUnspsc" as const;
export const ONTOLOGY_DISPLAY_NAME = "UNSpsc Commodity Actor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Models the 18,342 UNSPSC commodity actors as living organisms composed of taxonomy nodes, segment capabilities, datom history, and fleet manifests within the kotodama organism runtime." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "unspscCommodityActorToRepositoryAnchor",
    "fromObject": "CommodityActor",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "unspscCommodityActorToCanonicalParent",
    "fromObject": "CommodityActor",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/unspsc-commodity-actor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CommodityActor": "entityId",
  "TaxonomyNode": "entityId",
  "SegmentCapability": "entityId",
  "DatomEntry": "entityId",
  "FleetManifest": "entityId",
  "OrganismRuntime": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "enrich-taxonomy-node": {
    "objectType": "TaxonomyNode",
    "primaryKey": "entityId"
  },
  "build-segment-capability": {
    "objectType": "SegmentCapability",
    "primaryKey": "entityId"
  },
  "generate-fleet-manifest": {
    "objectType": "FleetManifest",
    "primaryKey": "entityId"
  },
  "instantiate-commodity-actor": {
    "objectType": "CommodityActor",
    "primaryKey": "entityId"
  },
  "archive-datom-entry": {
    "objectType": "DatomEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
