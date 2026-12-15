import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enrollMemberOrganization {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    annualDues: {
      displayName: 'AnnualDues';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    complianceStatus: {
      displayName: 'ComplianceStatus';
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
    joinDate: {
      displayName: 'JoinDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    memberName: {
      displayName: 'MemberName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    membershipTier: {
      displayName: 'MembershipTier';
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
   * Enroll a business entity as a member of an industry association at a specified membership tier.
   */
  export interface Params {
    readonly annualDues?: ActionParam.PrimitiveType<'double'> | null;

    readonly complianceStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly joinDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly memberName: ActionParam.PrimitiveType<'string'>;

    readonly membershipTier: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enroll a business entity as a member of an industry association at a specified membership tier.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enrollMemberOrganization.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enrollMemberOrganization.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enroll a business entity as a member of an industry association at a specified membership tier.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [annualDues]
 * @param {ActionParam.PrimitiveType<"string">} [complianceStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} joinDate
 * @param {ActionParam.PrimitiveType<"string">} memberName
 * @param {ActionParam.PrimitiveType<"string">} membershipTier
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enrollMemberOrganization extends ActionDefinition<enrollMemberOrganization.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enrollMemberOrganization';
    description: 'Enroll a business entity as a member of an industry association at a specified membership tier.';
    displayName: 'Enroll Member Organization';
    modifiedEntities: {
      MemberOrganization: {
        created: true;
        modified: false;
      };
    };
    parameters: enrollMemberOrganization.ParamsDefinition;
    rid: 'ri.action.enroll-member-organization';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enroll-member-organization';

    signatures: enrollMemberOrganization.Signatures;
  };
  apiName: 'enrollMemberOrganization';
  type: 'action';
  unsanitizedApiName: 'enroll-member-organization';
  osdkMetadata: typeof $osdkMetadata;
}

export const enrollMemberOrganization: enrollMemberOrganization = {
  apiName: 'enrollMemberOrganization',
  type: 'action',
  unsanitizedApiName: 'enroll-member-organization',
  osdkMetadata: $osdkMetadata,
};
