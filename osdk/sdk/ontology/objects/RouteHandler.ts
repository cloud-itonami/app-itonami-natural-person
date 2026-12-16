import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WorkerDeployment } from './WorkerDeployment.js';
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

export namespace RouteHandler {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'deploymentId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'handlerId'
    | 'handlerName'
    | 'ontologyVerificationState'
    | 'priority'
    | 'repositoryAnchorId'
    | 'routePattern'
    | 'testCoverage'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly deployedWorker: $SingleLinkAccessor<WorkerDeployment>;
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
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeploymentId'
     */
    readonly deploymentId: $PropType['string'] | undefined;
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
     *   display name: 'HandlerId'
     */
    readonly handlerId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'HandlerName'
     */
    readonly handlerName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Priority'
     */
    readonly priority: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RoutePattern'
     */
    readonly routePattern: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TestCoverage'
     */
    readonly testCoverage: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RouteHandler, RouteHandler.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RouteHandler.Props = keyof RouteHandler.Props,
  > = $Osdk.Instance<RouteHandler, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RouteHandler.Props = keyof RouteHandler.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RouteHandler extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RouteHandler';
  primaryKeyApiName: 'handlerId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RouteHandler.ObjectSet;
    props: RouteHandler.Props;
    linksType: RouteHandler.Links;
    strictProps: RouteHandler.StrictProps;
    requiredProps: 'handlerId';
    apiName: 'RouteHandler';
    description: 'A route handler definition within the ClojureScript routing layer (src/natural_person/route.cljk).';
    displayName: 'Route Handler';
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
      deployedWorker: $ObjectMetadata.Link<WorkerDeployment, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'handlerId';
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
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeploymentId'
       */
      deploymentId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'HandlerId'
       */
      handlerId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HandlerName'
       */
      handlerName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Priority'
       */
      priority: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RoutePattern'
       */
      routePattern: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TestCoverage'
       */
      testCoverage: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.RouteHandler';
    status: 'ACTIVE';
    titleProperty: 'handlerId';
    type: 'object';
    visibility: undefined;
  };
}

export const RouteHandler = {
  type: 'object',
  apiName: 'RouteHandler',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'handlerId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RouteHandler',
  },
} satisfies RouteHandler & { internalDoNotUseMetadata: { rid: string } } as RouteHandler;
