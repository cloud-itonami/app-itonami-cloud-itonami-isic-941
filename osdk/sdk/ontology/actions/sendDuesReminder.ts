import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sendDuesReminder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    amountDue: {
      displayName: 'AmountDue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dueDate: {
      displayName: 'DueDate';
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
    lastReminderSent: {
      displayName: 'LastReminderSent';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    memberRef: {
      displayName: 'MemberRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    paymentReceived: {
      displayName: 'PaymentReceived';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Sends a payment reminder notification for an overdue dues record; does not alter the amount due.
   */
  export interface Params {
    readonly amountDue: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dueDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastReminderSent?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly memberRef: ActionParam.PrimitiveType<'string'>;

    readonly paymentReceived?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sends a payment reminder notification for an overdue dues record; does not alter the amount due.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sendDuesReminder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sendDuesReminder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sends a payment reminder notification for an overdue dues record; does not alter the amount due.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} amountDue
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} dueDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastReminderSent]
 * @param {ActionParam.PrimitiveType<"string">} memberRef
 * @param {ActionParam.PrimitiveType<"boolean">} [paymentReceived]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface sendDuesReminder extends ActionDefinition<sendDuesReminder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sendDuesReminder';
    description: 'Sends a payment reminder notification for an overdue dues record; does not alter the amount due.';
    displayName: 'Send Dues Reminder';
    modifiedEntities: {
      DuesTracking: {
        created: true;
        modified: false;
      };
    };
    parameters: sendDuesReminder.ParamsDefinition;
    rid: 'ri.action.send-dues-reminder';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'send-dues-reminder';

    signatures: sendDuesReminder.Signatures;
  };
  apiName: 'sendDuesReminder';
  type: 'action';
  unsanitizedApiName: 'send-dues-reminder';
  osdkMetadata: typeof $osdkMetadata;
}

export const sendDuesReminder: sendDuesReminder = {
  apiName: 'sendDuesReminder',
  type: 'action',
  unsanitizedApiName: 'send-dues-reminder',
  osdkMetadata: $osdkMetadata,
};
