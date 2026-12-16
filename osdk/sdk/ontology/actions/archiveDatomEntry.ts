import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace archiveDatomEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attributeName: {
      displayName: 'AttributeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isValid: {
      displayName: 'IsValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    subjectDid: {
      displayName: 'SubjectDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    txTime: {
      displayName: 'TxTime';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    valueDigest: {
      displayName: 'ValueDigest';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    valueType: {
      displayName: 'ValueType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks a datom entry as retracted (isValid=false) in the kotoba Datom log, preserving the as-of temporal history while deactivating the record.
   */
  export interface Params {
    readonly attributeName: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly subjectDid: ActionParam.PrimitiveType<'string'>;

    readonly txTime?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly valueDigest?: ActionParam.PrimitiveType<'string'> | null;

    readonly valueType: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a datom entry as retracted (isValid=false) in the kotoba Datom log, preserving the as-of temporal history while deactivating the record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: archiveDatomEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<archiveDatomEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a datom entry as retracted (isValid=false) in the kotoba Datom log, preserving the as-of temporal history while deactivating the record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attributeName
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isValid]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} subjectDid
 * @param {ActionParam.PrimitiveType<"timestamp">} [txTime]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [valueDigest]
 * @param {ActionParam.PrimitiveType<"string">} valueType
 */
export interface archiveDatomEntry extends ActionDefinition<archiveDatomEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'archiveDatomEntry';
    description: 'Marks a datom entry as retracted (isValid=false) in the kotoba Datom log, preserving the as-of temporal history while deactivating the record.';
    displayName: 'Archive Datom Entry';
    modifiedEntities: {
      DatomEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: archiveDatomEntry.ParamsDefinition;
    rid: 'ri.action.archive-datom-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'archive-datom-entry';

    signatures: archiveDatomEntry.Signatures;
  };
  apiName: 'archiveDatomEntry';
  type: 'action';
  unsanitizedApiName: 'archive-datom-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const archiveDatomEntry: archiveDatomEntry = {
  apiName: 'archiveDatomEntry',
  type: 'action',
  unsanitizedApiName: 'archive-datom-entry',
  osdkMetadata: $osdkMetadata,
};
