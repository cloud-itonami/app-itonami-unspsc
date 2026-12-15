import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SegmentCapability } from './SegmentCapability.js';
import type { TaxonomyNode } from './TaxonomyNode.js';
import type { OrganismRuntime } from './OrganismRuntime.js';
import type { DatomEntry } from './DatomEntry.js';
import type { FleetManifest } from './FleetManifest.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CommodityActor {
  export type PropertyKeys =
    | 'classCode'
    | 'commodityName'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'familyCode'
    | 'governanceStatus'
    | 'isLiving'
    | 'segmentCode'
    | 'unspscCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly actorCapabilities: SegmentCapability.ObjectSet;
    readonly actorDatomEntries: DatomEntry.ObjectSet;
    readonly actorRuntimes: OrganismRuntime.ObjectSet;
    readonly actorTaxonomyNodes: TaxonomyNode.ObjectSet;
    readonly fleetManifests: $SingleLinkAccessor<FleetManifest>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ClassCode'
     */
    readonly classCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CommodityName'
     */
    readonly commodityName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FamilyCode'
     */
    readonly familyCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsLiving'
     */
    readonly isLiving: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SegmentCode'
     */
    readonly segmentCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnspscCode'
     */
    readonly unspscCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CommodityActor, CommodityActor.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CommodityActor.Props = keyof CommodityActor.Props,
  > = $Osdk.Instance<CommodityActor, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CommodityActor.Props = keyof CommodityActor.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CommodityActor extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CommodityActor';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CommodityActor.ObjectSet;
    props: CommodityActor.Props;
    linksType: CommodityActor.Links;
    strictProps: CommodityActor.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CommodityActor';
    description: 'A single UNSPSC commodity actor — one of 18,342 living actors formed by injecting a per-code data table and segment-capability library into the kotodama organism runtime.';
    displayName: 'UNSpsc Commodity Actor';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      actorCapabilities: $ObjectMetadata.Link<SegmentCapability, true>;
      actorDatomEntries: $ObjectMetadata.Link<DatomEntry, true>;
      actorRuntimes: $ObjectMetadata.Link<OrganismRuntime, true>;
      actorTaxonomyNodes: $ObjectMetadata.Link<TaxonomyNode, true>;
      fleetManifests: $ObjectMetadata.Link<FleetManifest, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ClassCode'
       */
      classCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CommodityName'
       */
      commodityName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FamilyCode'
       */
      familyCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsLiving'
       */
      isLiving: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SegmentCode'
       */
      segmentCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnspscCode'
       */
      unspscCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CommodityActor';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CommodityActor = {
  type: 'object',
  apiName: 'CommodityActor',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CommodityActor',
  },
} satisfies CommodityActor & { internalDoNotUseMetadata: { rid: string } } as CommodityActor;
