import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { XrpcRequest } from './XrpcRequest.js';
import type { JurisdictionalRule } from './JurisdictionalRule.js';
import type { CohortDefinition } from './CohortDefinition.js';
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

export namespace IdentityResolution {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'cohortId'
    | 'confidenceScore'
    | 'createdAt'
    | 'didIdentifier'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'requestId'
    | 'resolutionId'
    | 'resolved'
    | 'resolvedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly cohortMembership: $SingleLinkAccessor<CohortDefinition>;
    readonly jurisdictionalRules: JurisdictionalRule.ObjectSet;
    readonly sourceRequests: $SingleLinkAccessor<XrpcRequest>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CohortId'
     */
    readonly cohortId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConfidenceScore'
     */
    readonly confidenceScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DidIdentifier'
     */
    readonly didIdentifier: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestId'
     */
    readonly requestId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResolutionId'
     */
    readonly resolutionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Resolved'
     */
    readonly resolved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResolvedAt'
     */
    readonly resolvedAt: $PropType['timestamp'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<IdentityResolution, IdentityResolution.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IdentityResolution.Props = keyof IdentityResolution.Props,
  > = $Osdk.Instance<IdentityResolution, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IdentityResolution.Props = keyof IdentityResolution.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IdentityResolution extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IdentityResolution';
  primaryKeyApiName: 'resolutionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IdentityResolution.ObjectSet;
    props: IdentityResolution.Props;
    linksType: IdentityResolution.Links;
    strictProps: IdentityResolution.StrictProps;
    requiredProps: 'resolutionId';
    apiName: 'IdentityResolution';
    description: 'A DID identity resolution record for a natural person entity.';
    displayName: 'Identity Resolution';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      cohortMembership: $ObjectMetadata.Link<CohortDefinition, false>;
      jurisdictionalRules: $ObjectMetadata.Link<JurisdictionalRule, true>;
      sourceRequests: $ObjectMetadata.Link<XrpcRequest, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'resolutionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CohortId'
       */
      cohortId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConfidenceScore'
       */
      confidenceScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DidIdentifier'
       */
      didIdentifier: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestId'
       */
      requestId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResolutionId'
       */
      resolutionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Resolved'
       */
      resolved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResolvedAt'
       */
      resolvedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    };
    rid: 'ri.IdentityResolution';
    status: 'ACTIVE';
    titleProperty: 'resolutionId';
    type: 'object';
    visibility: undefined;
  };
}

export const IdentityResolution = {
  type: 'object',
  apiName: 'IdentityResolution',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'resolutionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IdentityResolution',
  },
} satisfies IdentityResolution & { internalDoNotUseMetadata: { rid: string } } as IdentityResolution;
