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

export const objMemberEnrollment = defineObject({
  apiName: "MemberEnrollment",
  displayName: "Member Enrollment Record",
  pluralDisplayName: "Member Enrollment Records",
  description: "Tracks the lifecycle of a membership application from intake through verification and active status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicantName: str(),
    enrollmentDate: ts(),
    verificationStatus: str(),
    membershipTier: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDuesTracking = defineObject({
  apiName: "DuesTracking",
  displayName: "Dues Tracking Record",
  pluralDisplayName: "Dues Tracking Records",
  description: "Manages dues payment reminders, tracking, and status for each member without making fee-waiver decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberRef: str(),
    dueDate: ts(),
    amountDue: dbl(),
    paymentReceived: bool(),
    lastReminderSent: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEventSchedule = defineObject({
  apiName: "EventSchedule",
  displayName: "Event Schedule Entry",
  pluralDisplayName: "Event Schedule Entrys",
  description: "Schedules and tracks association events, meetings, and gatherings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventName: str(),
    scheduledDate: ts(),
    venueDescription: str(),
    expectedAttendance: int(),
    isConfirmed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Coordination Order",
  pluralDisplayName: "Supply Coordination Orders",
  description: "Tracks non-content consumable supply orders for association operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemDescription: str(),
    quantityRequested: int(),
    orderDate: ts(),
    fulfillmentStatus: str(),
    isUrgent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStaffShiftProposal = defineObject({
  apiName: "StaffShiftProposal",
  displayName: "Staff Shift Proposal",
  pluralDisplayName: "Staff Shift Proposals",
  description: "Administrative-only shift scheduling proposals that are never binding and require human approval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    staffMemberRef: str(),
    proposedStartDate: ts(),
    proposedEndDate: ts(),
    approvalStatus: str(),
    isBinding: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcernFlag = defineObject({
  apiName: "SafetyConcernFlag",
  displayName: "Safety Concern Flag",
  pluralDisplayName: "Safety Concern Flags",
  description: "Flags safety or conduct concerns that escalate to human review; never resolved autonomously.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernType: str(),
    reportedDate: ts(),
    severityLevel: str(),
    escalatedToHuman: bool(),
    resolutionNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberDuesRecord = defineLink({
  apiName: "memberDuesRecord",
  one: {
    object: objMemberEnrollment,
    metadata: {
      apiName: "duesRecords",
      displayName: "duesRecords",
      pluralDisplayName: "duesRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDuesTracking,
    metadata: {
      apiName: "memberEnrollment",
      displayName: "memberEnrollment",
      pluralDisplayName: "memberEnrollment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEventAttendanceMember = defineLink({
  apiName: "eventAttendanceMember",
  one: {
    object: objEventSchedule,
    metadata: {
      apiName: "attendingMembers",
      displayName: "attendingMembers",
      pluralDisplayName: "attendingMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberEnrollment,
    metadata: {
      apiName: "eventSchedule",
      displayName: "eventSchedule",
      pluralDisplayName: "eventSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShiftProposalStaff = defineLink({
  apiName: "shiftProposalStaff",
  one: {
    object: objStaffShiftProposal,
    metadata: {
      apiName: "proposedForMembers",
      displayName: "proposedForMembers",
      pluralDisplayName: "proposedForMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberEnrollment,
    metadata: {
      apiName: "shiftProposal",
      displayName: "shiftProposal",
      pluralDisplayName: "shiftProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplyOrderEvent = defineLink({
  apiName: "supplyOrderEvent",
  one: {
    object: objSupplyOrder,
    metadata: {
      apiName: "relatedEvents",
      displayName: "relatedEvents",
      pluralDisplayName: "relatedEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEventSchedule,
    metadata: {
      apiName: "supplyOrder",
      displayName: "supplyOrder",
      pluralDisplayName: "supplyOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConcernFlagMember = defineLink({
  apiName: "concernFlagMember",
  one: {
    object: objSafetyConcernFlag,
    metadata: {
      apiName: "flaggedMembers",
      displayName: "flaggedMembers",
      pluralDisplayName: "flaggedMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberEnrollment,
    metadata: {
      apiName: "concernFlag",
      displayName: "concernFlag",
      pluralDisplayName: "concernFlag",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterMemberEnrollment = defineCreateObjectAction({
  objectType: objMemberEnrollment,
  apiName: "register-member-enrollment",
  displayName: "Register Member Enrollment",
  description: "Creates a new member enrollment record from intake data, triggering the governor's member-unverified check.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicantName: reqStr(),
    enrollmentDate: reqTs(),
    verificationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSendDuesReminder = defineCreateObjectAction({
  objectType: objDuesTracking,
  apiName: "send-dues-reminder",
  displayName: "Send Dues Reminder",
  description: "Sends a payment reminder notification for an overdue dues record; does not alter the amount due.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberRef: reqStr(),
    dueDate: reqTs(),
    amountDue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleAssociationEvent = defineCreateObjectAction({
  objectType: objEventSchedule,
  apiName: "schedule-association-event",
  displayName: "Schedule Association Event",
  description: "Creates a new event schedule entry with proposed date, venue, and expected attendance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventName: reqStr(),
    scheduledDate: reqTs(),
    venueDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "submit-supply-order",
  displayName: "Submit Supply Order",
  description: "Places a new non-content consumable supply order with quantity and urgency classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemDescription: reqStr(),
    quantityRequested: reqInt(),
    orderDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeStaffShift = defineCreateObjectAction({
  objectType: objStaffShiftProposal,
  apiName: "propose-staff-shift",
  displayName: "Propose Staff Shift",
  description: "Generates an administrative shift proposal that is never binding and requires human approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    staffMemberRef: reqStr(),
    proposedStartDate: reqTs(),
    proposedEndDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcernFlag,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Creates a safety or conduct concern flag that automatically escalates to human review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    reportedDate: reqTs(),
    severityLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
