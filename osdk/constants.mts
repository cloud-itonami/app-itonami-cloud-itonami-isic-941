export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-941" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-941-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.membershipassociationcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic941" as const;
export const ONTOLOGY_DISPLAY_NAME = "Membership Association Administrative Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC 941 membership organizations covering enrollment, dues tracking, event scheduling, supply coordination, and staff shift proposals under permanent governor-enforced scope exclusions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/membership-association-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MemberEnrollment": "entityId",
  "DuesTracking": "entityId",
  "EventSchedule": "entityId",
  "SupplyOrder": "entityId",
  "StaffShiftProposal": "entityId",
  "SafetyConcernFlag": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-member-enrollment": {
    "objectType": "MemberEnrollment",
    "primaryKey": "entityId"
  },
  "send-dues-reminder": {
    "objectType": "DuesTracking",
    "primaryKey": "entityId"
  },
  "schedule-association-event": {
    "objectType": "EventSchedule",
    "primaryKey": "entityId"
  },
  "submit-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "propose-staff-shift": {
    "objectType": "StaffShiftProposal",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
