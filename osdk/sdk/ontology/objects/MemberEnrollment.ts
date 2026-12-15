import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DuesTracking } from './DuesTracking.js';
import type { EventSchedule } from './EventSchedule.js';
import type { StaffShiftProposal } from './StaffShiftProposal.js';
import type { SafetyConcernFlag } from './SafetyConcernFlag.js';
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

export namespace MemberEnrollment {
  export type PropertyKeys =
    | 'applicantName'
    | 'createdAt'
    | 'egressPermitted'
    | 'enrollmentDate'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'membershipTier'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationStatus';

  export interface Links {
    readonly concernFlag: $SingleLinkAccessor<SafetyConcernFlag>;
    readonly duesRecords: DuesTracking.ObjectSet;
    readonly eventSchedule: $SingleLinkAccessor<EventSchedule>;
    readonly shiftProposal: $SingleLinkAccessor<StaffShiftProposal>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApplicantName'
     */
    readonly applicantName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnrollmentDate'
     */
    readonly enrollmentDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MembershipTier'
     */
    readonly membershipTier: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VerificationStatus'
     */
    readonly verificationStatus: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MemberEnrollment, MemberEnrollment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MemberEnrollment.Props = keyof MemberEnrollment.Props,
  > = $Osdk.Instance<MemberEnrollment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MemberEnrollment.Props = keyof MemberEnrollment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MemberEnrollment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MemberEnrollment';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MemberEnrollment.ObjectSet;
    props: MemberEnrollment.Props;
    linksType: MemberEnrollment.Links;
    strictProps: MemberEnrollment.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MemberEnrollment';
    description: 'Tracks the lifecycle of a membership application from intake through verification and active status.';
    displayName: 'Member Enrollment Record';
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
      concernFlag: $ObjectMetadata.Link<SafetyConcernFlag, false>;
      duesRecords: $ObjectMetadata.Link<DuesTracking, true>;
      eventSchedule: $ObjectMetadata.Link<EventSchedule, false>;
      shiftProposal: $ObjectMetadata.Link<StaffShiftProposal, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApplicantName'
       */
      applicantName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnrollmentDate'
       */
      enrollmentDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MembershipTier'
       */
      membershipTier: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VerificationStatus'
       */
      verificationStatus: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MemberEnrollment';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MemberEnrollment = {
  type: 'object',
  apiName: 'MemberEnrollment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MemberEnrollment',
  },
} satisfies MemberEnrollment & { internalDoNotUseMetadata: { rid: string } } as MemberEnrollment;
