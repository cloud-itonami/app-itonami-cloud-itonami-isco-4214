import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchCollectionNotice {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    channel: {
      displayName: 'Channel';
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
    dispatchTimestamp: {
      displayName: 'DispatchTimestamp';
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
    noticeType: {
      displayName: 'NoticeType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    templateVersion: {
      displayName: 'TemplateVersion';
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
   * Creates and dispatches a new collection notice for a given collection record, respecting governor policy constraints.
   */
  export interface Params {
    readonly channel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly noticeType: ActionParam.PrimitiveType<'string'>;

    readonly templateVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates and dispatches a new collection notice for a given collection record, respecting governor policy constraints.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchCollectionNotice.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchCollectionNotice.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates and dispatches a new collection notice for a given collection record, respecting governor policy constraints.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} channel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} dispatchTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} noticeType
 * @param {ActionParam.PrimitiveType<"string">} [templateVersion]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchCollectionNotice extends ActionDefinition<dispatchCollectionNotice.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchCollectionNotice';
    description: 'Creates and dispatches a new collection notice for a given collection record, respecting governor policy constraints.';
    displayName: 'Dispatch Collection Notice';
    modifiedEntities: {
      CorrespondenceNotice: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchCollectionNotice.ParamsDefinition;
    rid: 'ri.action.dispatch-collection-notice';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-collection-notice';

    signatures: dispatchCollectionNotice.Signatures;
  };
  apiName: 'dispatchCollectionNotice';
  type: 'action';
  unsanitizedApiName: 'dispatch-collection-notice';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchCollectionNotice: dispatchCollectionNotice = {
  apiName: 'dispatchCollectionNotice',
  type: 'action',
  unsanitizedApiName: 'dispatch-collection-notice',
  osdkMetadata: $osdkMetadata,
};
