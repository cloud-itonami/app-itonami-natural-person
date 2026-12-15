import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace relayXrpcRequest {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRelayed: {
      displayName: 'IsRelayed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    method: {
      displayName: 'Method';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    payloadSizeBytes: {
      displayName: 'PayloadSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    receivedAt: {
      displayName: 'ReceivedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Forward an incoming XRPC request to the upstream MCP router endpoint.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRelayed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly method: ActionParam.PrimitiveType<'string'>;

    readonly payloadSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly receivedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Forward an incoming XRPC request to the upstream MCP router endpoint.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: relayXrpcRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<relayXrpcRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Forward an incoming XRPC request to the upstream MCP router endpoint.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRelayed]
 * @param {ActionParam.PrimitiveType<"string">} method
 * @param {ActionParam.PrimitiveType<"integer">} payloadSizeBytes
 * @param {ActionParam.PrimitiveType<"timestamp">} receivedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface relayXrpcRequest extends ActionDefinition<relayXrpcRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'relayXrpcRequest';
    description: 'Forward an incoming XRPC request to the upstream MCP router endpoint.';
    displayName: 'Relay XRPC Request';
    modifiedEntities: {
      XrpcRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: relayXrpcRequest.ParamsDefinition;
    rid: 'ri.action.relay-xrpc-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'relay-xrpc-request';

    signatures: relayXrpcRequest.Signatures;
  };
  apiName: 'relayXrpcRequest';
  type: 'action';
  unsanitizedApiName: 'relay-xrpc-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const relayXrpcRequest: relayXrpcRequest = {
  apiName: 'relayXrpcRequest',
  type: 'action',
  unsanitizedApiName: 'relay-xrpc-request',
  osdkMetadata: $osdkMetadata,
};
