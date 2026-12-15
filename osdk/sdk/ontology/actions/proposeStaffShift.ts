import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeStaffShift {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalStatus: {
      displayName: 'ApprovalStatus';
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
    isBinding: {
      displayName: 'IsBinding';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proposedEndDate: {
      displayName: 'ProposedEndDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    proposedStartDate: {
      displayName: 'ProposedStartDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    staffMemberRef: {
      displayName: 'StaffMemberRef';
      multiplicity: false;
      nullable: false;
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
   * Generates an administrative shift proposal that is never binding and requires human approval.
   */
  export interface Params {
    readonly approvalStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBinding?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposedEndDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly proposedStartDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly staffMemberRef: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates an administrative shift proposal that is never binding and requires human approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeStaffShift.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeStaffShift.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generates an administrative shift proposal that is never binding and requires human approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [approvalStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isBinding]
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedEndDate
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedStartDate
 * @param {ActionParam.PrimitiveType<"string">} staffMemberRef
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeStaffShift extends ActionDefinition<proposeStaffShift.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeStaffShift';
    description: 'Generates an administrative shift proposal that is never binding and requires human approval.';
    displayName: 'Propose Staff Shift';
    modifiedEntities: {
      StaffShiftProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeStaffShift.ParamsDefinition;
    rid: 'ri.action.propose-staff-shift';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-staff-shift';

    signatures: proposeStaffShift.Signatures;
  };
  apiName: 'proposeStaffShift';
  type: 'action';
  unsanitizedApiName: 'propose-staff-shift';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeStaffShift: proposeStaffShift = {
  apiName: 'proposeStaffShift',
  type: 'action',
  unsanitizedApiName: 'propose-staff-shift',
  osdkMetadata: $osdkMetadata,
};
