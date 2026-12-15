import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateFleetManifest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deployedActorCount: {
      displayName: 'DeployedActorCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    excludedSegmentCodes: {
      displayName: 'ExcludedSegmentCodes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generatedTimestamp: {
      displayName: 'GeneratedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    manifestVersion: {
      displayName: 'ManifestVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalActorCount: {
      displayName: 'TotalActorCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Generates a new fleet manifest enumerating all 18,342 commodity actors with their capability assignments and deployment status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deployedActorCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly excludedSegmentCodes?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly manifestVersion: ActionParam.PrimitiveType<'string'>;

    readonly totalActorCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates a new fleet manifest enumerating all 18,342 commodity actors with their capability assignments and deployment status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateFleetManifest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateFleetManifest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generates a new fleet manifest enumerating all 18,342 commodity actors with their capability assignments and deployment status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} deployedActorCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} [excludedSegmentCodes]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} manifestVersion
 * @param {ActionParam.PrimitiveType<"integer">} totalActorCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateFleetManifest extends ActionDefinition<generateFleetManifest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateFleetManifest';
    description: 'Generates a new fleet manifest enumerating all 18,342 commodity actors with their capability assignments and deployment status.';
    displayName: 'Generate Fleet Manifest';
    modifiedEntities: {
      FleetManifest: {
        created: true;
        modified: false;
      };
    };
    parameters: generateFleetManifest.ParamsDefinition;
    rid: 'ri.action.generate-fleet-manifest';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-fleet-manifest';

    signatures: generateFleetManifest.Signatures;
  };
  apiName: 'generateFleetManifest';
  type: 'action';
  unsanitizedApiName: 'generate-fleet-manifest';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateFleetManifest: generateFleetManifest = {
  apiName: 'generateFleetManifest',
  type: 'action',
  unsanitizedApiName: 'generate-fleet-manifest',
  osdkMetadata: $osdkMetadata,
};
