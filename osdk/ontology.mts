import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objCollectionRecord = defineObject({
  apiName: "CollectionRecord",
  displayName: "Collection Record",
  pluralDisplayName: "Collection Records",
  description: "A single debt collection case tracked through the actor pipeline from intake to commit or hold.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    debtorReference: str(),
    outstandingAmount: dbl(),
    pipelineState: str(),
    lastTransitionTimestamp: ts(),
    isEscalated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCorrespondenceNotice = defineObject({
  apiName: "CorrespondenceNotice",
  displayName: "Collection Notice",
  pluralDisplayName: "Collection Notices",
  description: "A dispatched collection notice or letter prepared by the correspondence handling robot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    noticeType: str(),
    dispatchTimestamp: ts(),
    channel: str(),
    templateVersion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A policy rule enforced by the DebtCollectionGovernor to gate actor decisions and ensure fair debt practice.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    severity: str(),
    isActive: bool(),
    maxContactFrequency: int(),
    effectiveFrom: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable entry in the audit ledger recording every actor decision, governor verdict, and human approval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventTimestamp: ts(),
    eventType: str(),
    actorId: str(),
    payloadHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCollectionAdvisor = defineObject({
  apiName: "CollectionAdvisor",
  displayName: "Collection Advisor",
  pluralDisplayName: "Collection Advisors",
  description: "The advisor component that evaluates collection records and produces recommendations before governor review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    advisorVersion: str(),
    recommendationScore: dbl(),
    lastRunTimestamp: ts(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPracticeProfile = defineObject({
  apiName: "PracticeProfile",
  displayName: "Practice Profile",
  pluralDisplayName: "Practice Profiles",
  description: "Configuration and identity of the independent debt collection practice instance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    practiceName: str(),
    iscoCode: str(),
    licenseType: str(),
    foundedTimestamp: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCollectionRecordHasNotice = defineLink({
  apiName: "collectionRecordHasNotice",
  one: {
    object: objCollectionRecord,
    metadata: {
      apiName: "collectionRecord",
      displayName: "collectionRecord",
      pluralDisplayName: "collectionRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCorrespondenceNotice,
    metadata: {
      apiName: "notices",
      displayName: "notices",
      pluralDisplayName: "notices",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorPolicyGovernsRecord = defineLink({
  apiName: "governorPolicyGovernsRecord",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "governorPolicy",
      displayName: "governorPolicy",
      pluralDisplayName: "governorPolicy",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionRecord,
    metadata: {
      apiName: "governedRecords",
      displayName: "governedRecords",
      pluralDisplayName: "governedRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCollectionRecordHasLedgerEntry = defineLink({
  apiName: "collectionRecordHasLedgerEntry",
  one: {
    object: objCollectionRecord,
    metadata: {
      apiName: "collectionRecordViaCollectionRecordHasLedgerEntry",
      displayName: "collectionRecordViaCollectionRecordHasLedgerEntry",
      pluralDisplayName: "collectionRecordViaCollectionRecordHasLedgerEntry",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdvisorRecommendsForRecord = defineLink({
  apiName: "advisorRecommendsForRecord",
  one: {
    object: objCollectionAdvisor,
    metadata: {
      apiName: "collectionAdvisor",
      displayName: "collectionAdvisor",
      pluralDisplayName: "collectionAdvisor",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionRecord,
    metadata: {
      apiName: "recommendedRecords",
      displayName: "recommendedRecords",
      pluralDisplayName: "recommendedRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPracticeProfileContainsRecord = defineLink({
  apiName: "practiceProfileContainsRecord",
  one: {
    object: objPracticeProfile,
    metadata: {
      apiName: "practiceProfile",
      displayName: "practiceProfile",
      pluralDisplayName: "practiceProfile",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionRecord,
    metadata: {
      apiName: "practiceRecords",
      displayName: "practiceRecords",
      pluralDisplayName: "practiceRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionDispatchCollectionNotice = defineCreateObjectAction({
  objectType: objCorrespondenceNotice,
  apiName: "dispatch-collection-notice",
  displayName: "Dispatch Collection Notice",
  description: "Creates and dispatches a new collection notice for a given collection record, respecting governor policy constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    noticeType: reqStr(),
    dispatchTimestamp: reqTs(),
    channel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateForApproval = defineCreateObjectAction({
  objectType: objCollectionRecord,
  apiName: "escalate-for-approval",
  displayName: "Escalate for Human Approval",
  description: "Moves a collection record into the request-approval state, pausing automated processing and requiring human-in-the-loop intervention.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    debtorReference: reqStr(),
    outstandingAmount: reqDbl(),
    pipelineState: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitCollectionDecision = defineCreateObjectAction({
  objectType: objCollectionRecord,
  apiName: "commit-collection-decision",
  displayName: "Commit Collection Decision",
  description: "Finalises a collection record by committing the decision after governor approval, writing an audit ledger entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    debtorReference: reqStr(),
    outstandingAmount: reqDbl(),
    pipelineState: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionHoldCollectionRecord = defineCreateObjectAction({
  objectType: objCollectionRecord,
  apiName: "hold-collection-record",
  displayName: "Hold Collection Record",
  description: "Places a collection record on hold when a hard governor policy violation is detected, blocking further automated actions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    debtorReference: reqStr(),
    outstandingAmount: reqDbl(),
    pipelineState: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "activate-governor-policy",
  displayName: "Activate Governor Policy",
  description: "Enables a governor policy rule so it is enforced against all incoming collection records.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    severity: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
