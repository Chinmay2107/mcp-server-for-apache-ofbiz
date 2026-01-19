// Generated from artifactLifeCycle service and rest definitions. Do not edit by hand.
export const restDefs = [
  {
    "method": "POST",
    "path": "artifact-life-cycle/artifactLogs",
    "serviceName": "co.hotwax.alc.ArtifactLifeCycleServices.create#ArtifactLog",
    "entityName": null,
    "entityOperation": null,
    "description": "Services and entity operations for Artifact Life Cycle / Services and entity operations for Artifact Life Cycle"
  }
] as const;
export const serviceDefs = [
  {
    "name": "co.hotwax.alc.SearchServices.search#ArtifactLogDocuments",
    "description": "This is interface service for searching Artifact Logs",
    "inParams": [
      {
        "name": "queryString",
        "required": true,
        "type": null
      },
      {
        "name": "additionalQueryMap",
        "required": false,
        "type": "Map"
      },
      {
        "name": "pageSize",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "pageIndex",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "pageNoLimit",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "orderByFields",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": [
      {
        "name": "documentList",
        "required": false,
        "type": "List"
      },
      {
        "name": "documentListCount",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "documentListPageIndex",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "documentListPageSize",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "documentListPageMaxIndex",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "documentListPageRangeLow",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "documentListPageRangeHigh",
        "required": false,
        "type": "Integer"
      }
    ]
  },
  {
    "name": "co.hotwax.alc.SearchServices.search#ArtifactLogIndexes",
    "description": "Search for ArtifactLogIndex",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.alc.SearchServices.search#RecentArtifactLogs",
    "description": null,
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.alc.TenantServices.get#TenantUserGroupIds",
    "description": "Returns the set of user group ids [tenant group type] for the current logged in tenant.",
    "inParams": [],
    "outParams": [
      {
        "name": "tenantGroupId",
        "required": false,
        "type": "Set"
      }
    ]
  },
  {
    "name": "co.hotwax.alc.ArtifactLifeCycleServices.create#ArtifactLogIndexes",
    "description": "This service indexes each artifact log by calling the core service. It only process logs after the 'sinceDate', If not specified, it defaults to the last run time of the job.",
    "inParams": [
      {
        "name": "sinceDate",
        "required": false,
        "type": "Timestamp"
      },
      {
        "name": "jobName",
        "required": false,
        "type": "String"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.alc.ArtifactLifeCycleServices.create#ArtifactLogIndex",
    "description": "This service processes the provided Artifact Log and creates an index on OpenSearch.",
    "inParams": [
      {
        "name": "artifactEventId",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.alc.ArtifactLifeCycleServices.create#ArtifactLog",
    "description": null,
    "inParams": [
      {
        "name": "uploadedFile",
        "required": true,
        "type": "org.apache.commons.fileupload.FileItem"
      }
    ],
    "outParams": [
      {
        "name": "filePath",
        "required": false,
        "type": null
      },
      {
        "name": "artifactEventId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.alc.ArtifactLifeCycleServices.update#ArtifactLogIndex",
    "description": null,
    "inParams": [
      {
        "name": "artifactEventId",
        "required": true,
        "type": null
      },
      {
        "name": "statusId",
        "required": false,
        "type": null
      }
    ],
    "outParams": []
  }
] as const;
