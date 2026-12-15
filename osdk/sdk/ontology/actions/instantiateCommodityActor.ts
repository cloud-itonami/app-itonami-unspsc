import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace instantiateCommodityActor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    classCode: {
      displayName: 'ClassCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    commodityName: {
      displayName: 'CommodityName';
      multiplicity: false;
      nullable: true;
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
    familyCode: {
      displayName: 'FamilyCode';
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
    isLiving: {
      displayName: 'IsLiving';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    segmentCode: {
      displayName: 'SegmentCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unspscCode: {
      displayName: 'UnspscCode';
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
   * Creates a new commodity actor by injecting a per-code data table and segment-capability library into the kotodama organism runtime, marking it as living.
   */
  export interface Params {
    readonly classCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly commodityName?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly familyCode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLiving?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly segmentCode: ActionParam.PrimitiveType<'string'>;

    readonly unspscCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new commodity actor by injecting a per-code data table and segment-capability library into the kotodama organism runtime, marking it as living.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: instantiateCommodityActor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<instantiateCommodityActor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new commodity actor by injecting a per-code data table and segment-capability library into the kotodama organism runtime, marking it as living.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [classCode]
 * @param {ActionParam.PrimitiveType<"string">} [commodityName]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} familyCode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isLiving]
 * @param {ActionParam.PrimitiveType<"string">} segmentCode
 * @param {ActionParam.PrimitiveType<"string">} unspscCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface instantiateCommodityActor extends ActionDefinition<instantiateCommodityActor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'instantiateCommodityActor';
    description: 'Creates a new commodity actor by injecting a per-code data table and segment-capability library into the kotodama organism runtime, marking it as living.';
    displayName: 'Instantiate Commodity Actor';
    modifiedEntities: {
      CommodityActor: {
        created: true;
        modified: false;
      };
    };
    parameters: instantiateCommodityActor.ParamsDefinition;
    rid: 'ri.action.instantiate-commodity-actor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'instantiate-commodity-actor';

    signatures: instantiateCommodityActor.Signatures;
  };
  apiName: 'instantiateCommodityActor';
  type: 'action';
  unsanitizedApiName: 'instantiate-commodity-actor';
  osdkMetadata: typeof $osdkMetadata;
}

export const instantiateCommodityActor: instantiateCommodityActor = {
  apiName: 'instantiateCommodityActor',
  type: 'action',
  unsanitizedApiName: 'instantiate-commodity-actor',
  osdkMetadata: $osdkMetadata,
};
