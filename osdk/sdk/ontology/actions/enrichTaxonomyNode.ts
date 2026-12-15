import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enrichTaxonomyNode {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isLeaf: {
      displayName: 'IsLeaf';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    nodeCode: {
      displayName: 'NodeCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nodeLevel: {
      displayName: 'NodeLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    nodeName: {
      displayName: 'NodeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    parentCode: {
      displayName: 'ParentCode';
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
   * Updates a taxonomy node with enriched metadata from the canonical UNSPSC taxonomy EDN resource.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLeaf?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly nodeCode: ActionParam.PrimitiveType<'string'>;

    readonly nodeLevel: ActionParam.PrimitiveType<'integer'>;

    readonly nodeName: ActionParam.PrimitiveType<'string'>;

    readonly parentCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates a taxonomy node with enriched metadata from the canonical UNSPSC taxonomy EDN resource.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enrichTaxonomyNode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enrichTaxonomyNode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates a taxonomy node with enriched metadata from the canonical UNSPSC taxonomy EDN resource.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isLeaf]
 * @param {ActionParam.PrimitiveType<"string">} nodeCode
 * @param {ActionParam.PrimitiveType<"integer">} nodeLevel
 * @param {ActionParam.PrimitiveType<"string">} nodeName
 * @param {ActionParam.PrimitiveType<"string">} [parentCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enrichTaxonomyNode extends ActionDefinition<enrichTaxonomyNode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enrichTaxonomyNode';
    description: 'Updates a taxonomy node with enriched metadata from the canonical UNSPSC taxonomy EDN resource.';
    displayName: 'Enrich Taxonomy Node';
    modifiedEntities: {
      TaxonomyNode: {
        created: true;
        modified: false;
      };
    };
    parameters: enrichTaxonomyNode.ParamsDefinition;
    rid: 'ri.action.enrich-taxonomy-node';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enrich-taxonomy-node';

    signatures: enrichTaxonomyNode.Signatures;
  };
  apiName: 'enrichTaxonomyNode';
  type: 'action';
  unsanitizedApiName: 'enrich-taxonomy-node';
  osdkMetadata: typeof $osdkMetadata;
}

export const enrichTaxonomyNode: enrichTaxonomyNode = {
  apiName: 'enrichTaxonomyNode',
  type: 'action',
  unsanitizedApiName: 'enrich-taxonomy-node',
  osdkMetadata: $osdkMetadata,
};
