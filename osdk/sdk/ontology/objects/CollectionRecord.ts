import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CorrespondenceNotice } from './CorrespondenceNotice.js';
import type { GovernorPolicy } from './GovernorPolicy.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
import type { CollectionAdvisor } from './CollectionAdvisor.js';
import type { PracticeProfile } from './PracticeProfile.js';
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

export namespace CollectionRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'debtorReference'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isEscalated'
    | 'lastTransitionTimestamp'
    | 'outstandingAmount'
    | 'pipelineState'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly collectionRecord: CorrespondenceNotice.ObjectSet;
    readonly collectionRecordViaCollectionRecordHasLedgerEntry: AuditLedgerEntry.ObjectSet;
    readonly governedRecords: $SingleLinkAccessor<GovernorPolicy>;
    readonly practiceRecords: $SingleLinkAccessor<PracticeProfile>;
    readonly recommendedRecords: $SingleLinkAccessor<CollectionAdvisor>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DebtorReference'
     */
    readonly debtorReference: $PropType['string'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsEscalated'
     */
    readonly isEscalated: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastTransitionTimestamp'
     */
    readonly lastTransitionTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OutstandingAmount'
     */
    readonly outstandingAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PipelineState'
     */
    readonly pipelineState: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CollectionRecord, CollectionRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CollectionRecord.Props = keyof CollectionRecord.Props,
  > = $Osdk.Instance<CollectionRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CollectionRecord.Props = keyof CollectionRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CollectionRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CollectionRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CollectionRecord.ObjectSet;
    props: CollectionRecord.Props;
    linksType: CollectionRecord.Links;
    strictProps: CollectionRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CollectionRecord';
    description: 'A single debt collection case tracked through the actor pipeline from intake to commit or hold.';
    displayName: 'Collection Record';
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
      collectionRecord: $ObjectMetadata.Link<CorrespondenceNotice, true>;
      collectionRecordViaCollectionRecordHasLedgerEntry: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      governedRecords: $ObjectMetadata.Link<GovernorPolicy, false>;
      practiceRecords: $ObjectMetadata.Link<PracticeProfile, false>;
      recommendedRecords: $ObjectMetadata.Link<CollectionAdvisor, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DebtorReference'
       */
      debtorReference: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsEscalated'
       */
      isEscalated: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastTransitionTimestamp'
       */
      lastTransitionTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OutstandingAmount'
       */
      outstandingAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PipelineState'
       */
      pipelineState: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CollectionRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CollectionRecord = {
  type: 'object',
  apiName: 'CollectionRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CollectionRecord',
  },
} satisfies CollectionRecord & { internalDoNotUseMetadata: { rid: string } } as CollectionRecord;
