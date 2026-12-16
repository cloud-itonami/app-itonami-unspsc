<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-unspsc — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-unspsc-v1`
- **Display Name**: UNSpsc Commodity Actor Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `unspscCommodityActorToRepositoryAnchor` -> `gov.RepositoryAnchor`, `unspscCommodityActorToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CommodityActor` (PK: `entityId`) — A concrete UNSPSC commodity actor — the generic kotodama organism runtime injected with a per-code data table and segment-capability library. Each of the 18,342 UNSPSC codes instan
- `TaxonomyNode` (PK: `entityId`) — A node in the UNSPSC hierarchical taxonomy tree, representing a segment, class, class family, or class item with its metadata and parentage.
- `SegmentCapability` (PK: `entityId`) — A capability entry in the segment-capability library that defines what operations a commodity actor can perform for its UNSPSC segment.
- `DatomEntry` (PK: `entityId`) — A single datom (e/d/a/v/t) record in the kotoba Datom log, providing as-of temporal persistence for commodity actor state.
- `FleetManifest` (PK: `entityId`) — A generated manifest describing the state and composition of a fleet of commodity actors, used for deployment and reconciliation.
- `OrganismRuntime` (PK: `entityId`) — The generic kotodama organism runtime instance that provides life-cycle management, organism graph traversal, and ReAct reasoning for commodity actors.
