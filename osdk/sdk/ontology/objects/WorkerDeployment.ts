import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RouteHandler } from './RouteHandler.js';
import type { JurisdictionalRule } from './JurisdictionalRule.js';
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

export namespace WorkerDeployment {
  export type PropertyKeys =
    | 'bundleDigest'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'deployedAt'
    | 'deploymentId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'nanoid'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'ruleId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governingRule: $SingleLinkAccessor<JurisdictionalRule>;
    readonly routeHandlers: RouteHandler.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BundleDigest'
     */
    readonly bundleDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeployedAt'
     */
    readonly deployedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeploymentId'
     */
    readonly deploymentId: $PropType['string'];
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
     *   display name: 'Nanoid'
     */
    readonly nanoid: $PropType['string'] | undefined;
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
     *   display name: 'RuleId'
     */
    readonly ruleId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<WorkerDeployment, WorkerDeployment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WorkerDeployment.Props = keyof WorkerDeployment.Props,
  > = $Osdk.Instance<WorkerDeployment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WorkerDeployment.Props = keyof WorkerDeployment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WorkerDeployment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WorkerDeployment';
  primaryKeyApiName: 'deploymentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WorkerDeployment.ObjectSet;
    props: WorkerDeployment.Props;
    linksType: WorkerDeployment.Links;
    strictProps: WorkerDeployment.StrictProps;
    requiredProps: 'deploymentId';
    apiName: 'WorkerDeployment';
    description: 'A Cloudflare Worker deployment artifact for the ClojureScript edge appview.';
    displayName: 'Worker Deployment';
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
      governingRule: $ObjectMetadata.Link<JurisdictionalRule, false>;
      routeHandlers: $ObjectMetadata.Link<RouteHandler, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'deploymentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BundleDigest'
       */
      bundleDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeployedAt'
       */
      deployedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeploymentId'
       */
      deploymentId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'Nanoid'
       */
      nanoid: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'RuleId'
       */
      ruleId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.WorkerDeployment';
    status: 'ACTIVE';
    titleProperty: 'deploymentId';
    type: 'object';
    visibility: undefined;
  };
}

export const WorkerDeployment = {
  type: 'object',
  apiName: 'WorkerDeployment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'deploymentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WorkerDeployment',
  },
} satisfies WorkerDeployment & { internalDoNotUseMetadata: { rid: string } } as WorkerDeployment;
