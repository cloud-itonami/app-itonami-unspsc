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
    buildTimestamp: {
      displayName: 'BuildTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    capabilityNamespace: {
      displayName: 'CapabilityNamespace';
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
    isBespoke: {
      displayName: 'IsBespoke';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    isCharterClean: {
      displayName: 'IsCharterClean';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    segmentCode: {
      displayName: 'SegmentCode';
      multiplicity: false;
      nullable: false;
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
   * Compiles or rebuilds the segment-capability library for a given UNSPSC segment, validating charter-clean compliance.
   */
  export interface Params {
    readonly buildTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly capabilityNamespace: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBespoke?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly isCharterClean: ActionParam.PrimitiveType<'boolean'>;

    readonly segmentCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Compiles or rebuilds the segment-capability library for a given UNSPSC segment, validating charter-clean compliance.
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
 * Compiles or rebuilds the segment-capability library for a given UNSPSC segment, validating charter-clean compliance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [buildTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} capabilityNamespace
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isBespoke]
 * @param {ActionParam.PrimitiveType<"boolean">} isCharterClean
 * @param {ActionParam.PrimitiveType<"string">} segmentCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface buildSegmentCapability extends ActionDefinition<buildSegmentCapability.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'buildSegmentCapability';
    description: 'Compiles or rebuilds the segment-capability library for a given UNSPSC segment, validating charter-clean compliance.';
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
