import { z } from 'zod';
import express from 'express';

import type { ServerConfig, ToolDefinition } from '../lib/config/types.js';
import { restDefs as maargUtilRestDefs, serviceDefs as maargUtilServiceDefs } from './maargUtilData.js';
import {
  restDefs as orderRoutingRestDefs,
  serviceDefs as orderRoutingServiceDefs
} from './orderRoutingData.js';
import {
  restDefs as poortiRestDefs,
  serviceDefs as poortiServiceDefs
} from './poortiData.js';
import { restDefs as omsRestDefs, serviceDefs as omsServiceDefs } from './omsData.js';
import {
  restDefs as mantleShopifyRestDefs,
  serviceDefs as mantleShopifyServiceDefs
} from './mantleShopifyConnectorData.js';
import {
  restDefs as artifactLifeCycleRestDefs,
  serviceDefs as artifactLifeCycleServiceDefs
} from './artifactLifeCycleData.js';
import { restDefs as moquiFirebaseRestDefs, serviceDefs as moquiFirebaseServiceDefs } from './moquiFirebaseData.js';
import { restDefs as moquiSftpRestDefs, serviceDefs as moquiSftpServiceDefs } from './moquiSftpData.js';
import { restDefs as ofbizOmsUdmRestDefs, serviceDefs as ofbizOmsUdmServiceDefs } from './ofbizOmsUdmData.js';
import { restDefs as ofbizOmsUslRestDefs, serviceDefs as ofbizOmsUslServiceDefs } from './ofbizOmsUslData.js';
import {
  restDefs as shopifyDeliveryRateRestDefs,
  serviceDefs as shopifyDeliveryRateServiceDefs
} from './shopifyDeliveryRateData.js';
import { restDefs as unigateRestDefs, serviceDefs as unigateServiceDefs } from './unigateData.js';

type ServiceParam = {
  name: string;
  required: boolean;
  type?: string;
};

type ServiceDef = {
  name: string;
  description?: string;
  inParams: ServiceParam[];
  outParams: ServiceParam[];
};

type RestMethodDef = {
  method: string;
  path: string;
  serviceName?: string;
  entityName?: string;
  entityOperation?: string;
  description?: string;
};

type ComponentDefs = {
  label: string;
  restDefs: RestMethodDef[];
  serviceDefs: ServiceDef[];
};

function normalizeToolName(value: string): string {
  return value.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_+|_+$/g, '');
}

function fillPath(pathTemplate: string, pathParams?: Record<string, unknown>): string {
  return pathTemplate.replace(/\{([^}]+)\}/g, (_, key) => {
    if (!pathParams || pathParams[key] === undefined || pathParams[key] === null) {
      throw new Error(`Missing path parameter: ${key}`);
    }
    return encodeURIComponent(String(pathParams[key]));
  });
}

function buildRequestHeaders(serverConfig: ServerConfig, request: express.Request): Record<string, string> {
  const headers: Record<string, string> = {
    'User-Agent': serverConfig.BACKEND_USER_AGENT || '',
    Accept: 'application/json'
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const downstreamToken = (request as any).authInfo?.downstreamToken;
  if (downstreamToken) {
    headers.Authorization = `Bearer ${downstreamToken}`;
  } else if (serverConfig.BACKEND_ACCESS_TOKEN) {
    headers.Authorization = `Bearer ${serverConfig.BACKEND_ACCESS_TOKEN}`;
  }

  return headers;
}

async function fetchJsonOrText(response: { text: () => Promise<string> }): Promise<unknown> {
  const text = await response.text();
  if (!text) {
    return null;
  }
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function buildRestTool(def: RestMethodDef, serverConfig: ServerConfig): ToolDefinition {
  const method = def.method.toUpperCase();
  const toolName = normalizeToolName(`rest_${def.path}_${method}`);
  const targetDescriptionParts = [
    def.description,
    `REST ${method} /${def.path}`,
    def.serviceName ? `service: ${def.serviceName}` : undefined,
    def.entityName
      ? `entity: ${def.entityName}${def.entityOperation ? ` (${def.entityOperation})` : ''}`
      : undefined
  ].filter(Boolean);

  return {
    name: toolName,
    metadata: {
      title: `REST ${method} /${def.path}`,
      description: targetDescriptionParts.join(' | '),
      inputSchema: {
        pathParams: z
          .record(z.string(), z.any())
          .optional()
          .describe('Path parameters for any {id} segments in the REST path.'),
        queryParams: z
          .record(z.string(), z.any())
          .optional()
          .describe('Query parameters appended to the REST URL.'),
        body: z.any().optional().describe('Request body for non-GET methods.')
      },
      outputSchema: {
        data: z.any().describe('Response payload.')
      }
    },
    handler: async (
      {
        pathParams,
        queryParams,
        body
      }: { pathParams?: Record<string, unknown>; queryParams?: Record<string, unknown>; body?: unknown },
      request: express.Request
    ) => {
      try {
        const restPath = fillPath(def.path, pathParams);
        const baseUrl = serverConfig.BACKEND_API_BASE.replace(/\/$/, '');
        const url = new URL(`${baseUrl}/${restPath}`);
        if (queryParams) {
          for (const [key, value] of Object.entries(queryParams)) {
            if (value === undefined || value === null) {
              continue;
            }
            url.searchParams.set(key, String(value));
          }
        }

        const headers = buildRequestHeaders(serverConfig, request);
        const requestOptions: { method: string; headers: Record<string, string>; body?: string } = {
          method,
          headers
        };
        if (method !== 'GET' && method !== 'HEAD') {
          headers['Content-Type'] = 'application/json';
          if (body !== undefined) {
            requestOptions.body = JSON.stringify(body);
          }
        }

        const response = await fetch(url.toString(), requestOptions);
        const payload = await fetchJsonOrText(response);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status} ${response.statusText}`);
        }

        return {
          content: [{ type: 'text', text: JSON.stringify(payload ?? null) }],
          structuredContent: payload ?? null
        };
      } catch (error) {
        console.error('Error making backend request:', error);
        return {
          content: [
            {
              type: 'text',
              text: `Error calling REST endpoint: ${error instanceof Error ? error.message : 'Unknown error'}`
            }
          ],
          isError: true
        };
      }
    }
  };
}

function buildServiceTool(
  def: ServiceDef,
  restMap: Map<string, RestMethodDef>,
  serverConfig: ServerConfig,
  componentLabel: string
): ToolDefinition {
  const restDef = restMap.get(def.name);
  const toolName = normalizeToolName(`service_${def.name}`);
  const descriptionParts = [`Service ${def.name}`];
  if (def.description) {
    descriptionParts.push(def.description);
  }
  if (restDef) {
    if (restDef.description) {
      descriptionParts.push(restDef.description);
    }
    descriptionParts.push(`REST ${restDef.method} /${restDef.path}`);
  } else {
    descriptionParts.push(`No REST resource mapping found in ${componentLabel}.`);
  }

  const inputSchema: Record<string, z.ZodTypeAny> = {
    pathParams: z
      .record(z.string(), z.any())
      .optional()
      .describe('Path parameters for REST resource IDs, if required by a mapped REST path.')
  };
  for (const param of def.inParams) {
    let schema: z.ZodTypeAny = z
      .any()
      .describe(param.type ? `Type: ${param.type}` : 'Service input parameter.');
    if (!param.required) {
      schema = schema.optional();
    }
    inputSchema[param.name] = schema;
  }

  return {
    name: toolName,
    metadata: {
      title: def.name,
      description: descriptionParts.join(' | '),
      inputSchema,
      outputSchema: {
        data: z.any().describe('Response payload.')
      }
    },
    handler: async (params: Record<string, unknown>, request: express.Request) => {
      try {
        if (!restDef) {
          throw new Error('No REST resource mapping found for this service.');
        }

        const { pathParams, ...serviceParams } = params || {};
        const restPath = fillPath(restDef.path, pathParams as Record<string, unknown> | undefined);
        const baseUrl = serverConfig.BACKEND_API_BASE.replace(/\/$/, '');
        const url = new URL(`${baseUrl}/${restPath}`);

        const method = restDef.method.toUpperCase();
        const headers = buildRequestHeaders(serverConfig, request);
        const requestOptions: { method: string; headers: Record<string, string>; body?: string } = {
          method,
          headers
        };
        if (method === 'GET' || method === 'HEAD') {
          for (const [key, value] of Object.entries(serviceParams)) {
            if (value === undefined || value === null) {
              continue;
            }
            url.searchParams.set(key, String(value));
          }
        } else {
          headers['Content-Type'] = 'application/json';
          requestOptions.body = JSON.stringify(serviceParams);
        }

        const response = await fetch(url.toString(), requestOptions);
        const payload = await fetchJsonOrText(response);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status} ${response.statusText}`);
        }

        return {
          content: [{ type: 'text', text: JSON.stringify(payload ?? null) }],
          structuredContent: payload ?? null
        };
      } catch (error) {
        console.error('Error making backend request:', error);
        return {
          content: [
            {
              type: 'text',
              text: `Error calling service: ${error instanceof Error ? error.message : 'Unknown error'}`
            }
          ],
          isError: true
        };
      }
    }
  };
}

function buildToolsForComponent(defs: ComponentDefs, serverConfig: ServerConfig): ToolDefinition[] {
  const restTools = defs.restDefs.map((def) => buildRestTool(def, serverConfig));

  const uniqueServiceDefs = new Map<string, ServiceDef>();
  for (const def of defs.serviceDefs) {
    if (!uniqueServiceDefs.has(def.name)) {
      uniqueServiceDefs.set(def.name, def);
    }
  }

  const restMap = new Map<string, RestMethodDef>();
  for (const def of defs.restDefs) {
    if (def.serviceName && !restMap.has(def.serviceName)) {
      restMap.set(def.serviceName, def);
    }
  }

  const serviceTools = Array.from(uniqueServiceDefs.values()).map((def) =>
    buildServiceTool(def, restMap, serverConfig, defs.label)
  );

  return [...restTools, ...serviceTools];
}

export default function (serverConfig: ServerConfig): ToolDefinition[] {
  const components: ComponentDefs[] = [
    {
      label: 'maarg-util',
      restDefs: maargUtilRestDefs as unknown as RestMethodDef[],
      serviceDefs: maargUtilServiceDefs as unknown as ServiceDef[]
    },
    {
      label: 'order-routing',
      restDefs: orderRoutingRestDefs as unknown as RestMethodDef[],
      serviceDefs: orderRoutingServiceDefs as unknown as ServiceDef[]
    },
    {
      label: 'poorti',
      restDefs: poortiRestDefs as unknown as RestMethodDef[],
      serviceDefs: poortiServiceDefs as unknown as ServiceDef[]
    },
    {
      label: 'oms',
      restDefs: omsRestDefs as unknown as RestMethodDef[],
      serviceDefs: omsServiceDefs as unknown as ServiceDef[]
    },
    {
      label: 'mantle-shopify-connector',
      restDefs: mantleShopifyRestDefs as unknown as RestMethodDef[],
      serviceDefs: mantleShopifyServiceDefs as unknown as ServiceDef[]
    },
    {
      label: 'artifact-life-cycle',
      restDefs: artifactLifeCycleRestDefs as unknown as RestMethodDef[],
      serviceDefs: artifactLifeCycleServiceDefs as unknown as ServiceDef[]
    },
    {
      label: 'moqui-firebase',
      restDefs: moquiFirebaseRestDefs as unknown as RestMethodDef[],
      serviceDefs: moquiFirebaseServiceDefs as unknown as ServiceDef[]
    },
    {
      label: 'moqui-sftp',
      restDefs: moquiSftpRestDefs as unknown as RestMethodDef[],
      serviceDefs: moquiSftpServiceDefs as unknown as ServiceDef[]
    },
    {
      label: 'ofbiz-oms-udm',
      restDefs: ofbizOmsUdmRestDefs as unknown as RestMethodDef[],
      serviceDefs: ofbizOmsUdmServiceDefs as unknown as ServiceDef[]
    },
    {
      label: 'ofbiz-oms-usl',
      restDefs: ofbizOmsUslRestDefs as unknown as RestMethodDef[],
      serviceDefs: ofbizOmsUslServiceDefs as unknown as ServiceDef[]
    },
    {
      label: 'shopify-delivery-rate',
      restDefs: shopifyDeliveryRateRestDefs as unknown as RestMethodDef[],
      serviceDefs: shopifyDeliveryRateServiceDefs as unknown as ServiceDef[]
    },
    {
      label: 'unigate',
      restDefs: unigateRestDefs as unknown as RestMethodDef[],
      serviceDefs: unigateServiceDefs as unknown as ServiceDef[]
    }
  ];

  return components.flatMap((component) => buildToolsForComponent(component, serverConfig));
}
