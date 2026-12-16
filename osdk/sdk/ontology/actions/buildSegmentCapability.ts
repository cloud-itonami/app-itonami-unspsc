import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace buildSegmentCapability {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    avgLatencyMs: {
      displayName: 'AvgLatencyMs';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    capabilityName: {
      displayName: 'CapabilityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    capabilityVersion: {
      displayName: 'CapabilityVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    invocationCount: {
      displayName: 'InvocationCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    isEnabled: {
      displayName: 'IsEnabled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastInvokedAt: {
      displayName: 'LastInvokedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Constructs or updates a segment-capability library entry for a given UNSPSC segment, defining the operations available to commodity actors in that segment.
   */
  export interface Params {
    readonly avgLatencyMs?: ActionParam.PrimitiveType<'double'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly capabilityName: ActionParam.PrimitiveType<'string'>;

    readonly capabilityVersion: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly invocationCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly isEnabled: ActionParam.PrimitiveType<'boolean'>;

    readonly lastInvokedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Constructs or updates a segment-capability library entry for a given UNSPSC segment, defining the operations available to commodity actors in that segment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: buildSegmentCapability.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<buildSegmentCapability.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Constructs or updates a segment-capability library entry for a given UNSPSC segment, defining the operations available to commodity actors in that segment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [avgLatencyMs]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} capabilityName
 * @param {ActionParam.PrimitiveType<"string">} capabilityVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [invocationCount]
 * @param {ActionParam.PrimitiveType<"boolean">} isEnabled
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInvokedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface buildSegmentCapability extends ActionDefinition<buildSegmentCapability.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'buildSegmentCapability';
    description: 'Constructs or updates a segment-capability library entry for a given UNSPSC segment, defining the operations available to commodity actors in that segment.';
    displayName: 'Build Segment Capability';
    modifiedEntities: {
      SegmentCapability: {
        created: true;
        modified: false;
      };
    };
    parameters: buildSegmentCapability.ParamsDefinition;
    rid: 'ri.action.build-segment-capability';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'build-segment-capability';

    signatures: buildSegmentCapability.Signatures;
  };
  apiName: 'buildSegmentCapability';
  type: 'action';
  unsanitizedApiName: 'build-segment-capability';
  osdkMetadata: typeof $osdkMetadata;
}

export const buildSegmentCapability: buildSegmentCapability = {
  apiName: 'buildSegmentCapability',
  type: 'action',
  unsanitizedApiName: 'build-segment-capability',
  osdkMetadata: $osdkMetadata,
};
