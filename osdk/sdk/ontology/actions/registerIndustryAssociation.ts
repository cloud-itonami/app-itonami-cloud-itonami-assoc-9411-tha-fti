import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerIndustryAssociation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    foundingDate: {
      displayName: 'FoundingDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isicCode: {
      displayName: 'IsicCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    iso3166Code: {
      displayName: 'Iso3166Code';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    membershipCount: {
      displayName: 'MembershipCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    officialName: {
      displayName: 'OfficialName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    romajiName: {
      displayName: 'RomajiName';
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
   * Create a new industry association record in the catalog with ISIC and ISO 3166 classification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly foundingDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicCode: ActionParam.PrimitiveType<'string'>;

    readonly iso3166Code?: ActionParam.PrimitiveType<'string'> | null;

    readonly membershipCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly officialName: ActionParam.PrimitiveType<'string'>;

    readonly romajiName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new industry association record in the catalog with ISIC and ISO 3166 classification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerIndustryAssociation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerIndustryAssociation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new industry association record in the catalog with ISIC and ISO 3166 classification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [foundingDate]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} isicCode
 * @param {ActionParam.PrimitiveType<"string">} [iso3166Code]
 * @param {ActionParam.PrimitiveType<"integer">} [membershipCount]
 * @param {ActionParam.PrimitiveType<"string">} officialName
 * @param {ActionParam.PrimitiveType<"string">} romajiName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerIndustryAssociation extends ActionDefinition<registerIndustryAssociation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerIndustryAssociation';
    description: 'Create a new industry association record in the catalog with ISIC and ISO 3166 classification.';
    displayName: 'Register Industry Association';
    modifiedEntities: {
      IndustryAssociation: {
        created: true;
        modified: false;
      };
    };
    parameters: registerIndustryAssociation.ParamsDefinition;
    rid: 'ri.action.register-industry-association';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-industry-association';

    signatures: registerIndustryAssociation.Signatures;
  };
  apiName: 'registerIndustryAssociation';
  type: 'action';
  unsanitizedApiName: 'register-industry-association';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerIndustryAssociation: registerIndustryAssociation = {
  apiName: 'registerIndustryAssociation',
  type: 'action',
  unsanitizedApiName: 'register-industry-association',
  osdkMetadata: $osdkMetadata,
};
