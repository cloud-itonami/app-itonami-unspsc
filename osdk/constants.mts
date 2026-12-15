export const REPO_FULL_NAME = "cloud-itonami/app-itonami-unspsc" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-unspsc-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.unspsccommodityactor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiUnspsc" as const;
export const ONTOLOGY_DISPLAY_NAME = "UNSpsc Commodity Actor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Models the 18,342 UNSPSC commodity actors as living organisms composed of the kotodama runtime, per-code data tables, and segment-capability libraries, governed by the kotoba Datom log." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "SegmentCapability": "entityId",
  "TaxonomyNode": "entityId",
  "OrganismRuntime": "entityId",
  "DatomEntry": "entityId",
  "FleetManifest": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "instantiate-commodity-actor": {
    "objectType": "CommodityActor",
    "primaryKey": "entityId"
  },
  "build-segment-capability": {
    "objectType": "SegmentCapability",
    "primaryKey": "entityId"
  },
  "enrich-taxonomy-node": {
    "objectType": "TaxonomyNode",
    "primaryKey": "entityId"
  },
  "archive-datom-entry": {
    "objectType": "DatomEntry",
    "primaryKey": "entityId"
  },
  "generate-fleet-manifest": {
    "objectType": "FleetManifest",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
