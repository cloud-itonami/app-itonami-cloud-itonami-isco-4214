export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-4214" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-421-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.debtcollectionrecovery" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco4214" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Debt Collection & Recovery Practice" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 4214 (Debt Collectors and Related Workers): models the correspondence robot, governor-gated actor pipeline, collection records, and audit ledger of a forkable OSS debt collection" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/debt-collection-recovery-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CollectionRecord": "entityId",
  "CorrespondenceNotice": "entityId",
  "GovernorPolicy": "entityId",
  "AuditLedgerEntry": "entityId",
  "CollectionAdvisor": "entityId",
  "PracticeProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "dispatch-collection-notice": {
    "objectType": "CorrespondenceNotice",
    "primaryKey": "entityId"
  },
  "escalate-for-approval": {
    "objectType": "CollectionRecord",
    "primaryKey": "entityId"
  },
  "commit-collection-decision": {
    "objectType": "CollectionRecord",
    "primaryKey": "entityId"
  },
  "hold-collection-record": {
    "objectType": "CollectionRecord",
    "primaryKey": "entityId"
  },
  "activate-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
