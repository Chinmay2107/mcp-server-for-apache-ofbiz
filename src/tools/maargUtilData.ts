// Generated from maarg-util service and rest definitions. Do not edit by hand.
export const restDefs = [
  {
    "method": "POST",
    "path": "admin/login",
    "serviceName": "co.hotwax.auth.AuthServices.login#User",
    "entityName": null,
    "entityOperation": null,
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "GET",
    "path": "admin/checkLoginOptions",
    "serviceName": "co.hotwax.auth.AuthServices.check#LoginOptions",
    "entityName": null,
    "entityOperation": null,
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "GET",
    "path": "admin/user/{partyId}/facilities",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.FacilityParty",
    "entityOperation": "list",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "GET",
    "path": "admin/user/profile",
    "serviceName": "co.hotwax.util.UserServices.get#UserProfile",
    "entityName": null,
    "entityOperation": null,
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "POST",
    "path": "admin/user/profile",
    "serviceName": "co.hotwax.util.UserServices.update#UserAccount",
    "entityName": null,
    "entityOperation": null,
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "GET",
    "path": "admin/user/productStore",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.store.ProductStore",
    "entityOperation": "list",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "GET",
    "path": "admin/user/getAvailableTimeZones",
    "serviceName": "co.hotwax.util.UtilityServices.get#AvailableTimeZones",
    "entityName": null,
    "entityOperation": null,
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "GET",
    "path": "admin/user/preferences",
    "serviceName": null,
    "entityName": "moqui.security.UserPreference",
    "entityOperation": "list",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "POST",
    "path": "admin/user/preferences",
    "serviceName": null,
    "entityName": "moqui.security.UserPreference",
    "entityOperation": "create",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "PUT",
    "path": "admin/user/preferences",
    "serviceName": null,
    "entityName": "moqui.security.UserPreference",
    "entityOperation": "store",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "POST",
    "path": "admin/user/sessions",
    "serviceName": null,
    "entityName": "co.hotwax.user.UserSession",
    "entityOperation": "create",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "GET",
    "path": "admin/user/sessions",
    "serviceName": null,
    "entityName": "co.hotwax.user.UserSession",
    "entityOperation": "list",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "PUT",
    "path": "admin/user/sessions/{userSessionId}",
    "serviceName": null,
    "entityName": "co.hotwax.user.UserSession",
    "entityOperation": "update",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "GET",
    "path": "admin/organizations",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.party.party.PartyRole",
    "entityOperation": "list",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "GET",
    "path": "admin/organizations/{partyId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.party.party.PartyGroup",
    "entityOperation": "one",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "POST",
    "path": "admin/organizations/{partyId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.party.party.PartyGroup",
    "entityOperation": "store",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "GET",
    "path": "admin/geos",
    "serviceName": null,
    "entityName": "moqui.basic.Geo",
    "entityOperation": "list",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "GET",
    "path": "admin/geos/assocs",
    "serviceName": null,
    "entityName": "moqui.basic.GeoAssoc",
    "entityOperation": "list",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "POST",
    "path": "admin/geos/assocs",
    "serviceName": null,
    "entityName": "moqui.basic.GeoAssoc",
    "entityOperation": "create",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "PUT",
    "path": "admin/geos/assocs",
    "serviceName": null,
    "entityName": "moqui.basic.GeoAssoc",
    "entityOperation": "store",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "GET",
    "path": "admin/paymentMethodTypes",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.accounting.payment.PaymentMethodType",
    "entityOperation": "list",
    "description": "Commerce Admin REST API / Commerce Admin REST API / Get the payment method types"
  },
  {
    "method": "GET",
    "path": "admin/systemProperties",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.common.property.SystemProperty",
    "entityOperation": "list",
    "description": "Commerce Admin REST API / Commerce Admin REST API / Get the system properties"
  },
  {
    "method": "GET",
    "path": "admin/enumTypes",
    "serviceName": null,
    "entityName": "moqui.basic.EnumerationType",
    "entityOperation": "list",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "GET",
    "path": "admin/enums",
    "serviceName": null,
    "entityName": "co.hotwax.common.enum.EnumerationAndType",
    "entityOperation": "list",
    "description": "Commerce Admin REST API / Commerce Admin REST API / Get the enumerations"
  },
  {
    "method": "POST",
    "path": "admin/enums",
    "serviceName": null,
    "entityName": "moqui.basic.Enumeration",
    "entityOperation": "create",
    "description": "Commerce Admin REST API / Commerce Admin REST API / Get the enumerations"
  },
  {
    "method": "PUT",
    "path": "admin/enums/{enumId}",
    "serviceName": null,
    "entityName": "moqui.basic.Enumeration",
    "entityOperation": "update",
    "description": "Commerce Admin REST API / Commerce Admin REST API / Get the enumerations"
  },
  {
    "method": "DELETE",
    "path": "admin/enums/{enumId}",
    "serviceName": null,
    "entityName": "moqui.basic.Enumeration",
    "entityOperation": "delete",
    "description": "Commerce Admin REST API / Commerce Admin REST API / Get the enumerations"
  },
  {
    "method": "GET",
    "path": "admin/enumGroups/{enumerationGroupId}/members",
    "serviceName": null,
    "entityName": "co.hotwax.common.enum.EnumerationGroupAndMember",
    "entityOperation": "list",
    "description": "Commerce Admin REST API / Commerce Admin REST API / Get the enumerations"
  },
  {
    "method": "POST",
    "path": "admin/enumGroups/{enumerationGroupId}/members",
    "serviceName": null,
    "entityName": "co.hotwax.common.enum.EnumerationGroupMember",
    "entityOperation": "store",
    "description": "Commerce Admin REST API / Commerce Admin REST API / Get the enumerations"
  },
  {
    "method": "GET",
    "path": "admin/integrationTypeMappings",
    "serviceName": null,
    "entityName": "co.hotwax.integration.IntegrationTypeMapping",
    "entityOperation": "list",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "POST",
    "path": "admin/integrationTypeMappings",
    "serviceName": null,
    "entityName": "co.hotwax.integration.IntegrationTypeMapping",
    "entityOperation": "create",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "GET",
    "path": "admin/integrationTypeMappings/{integrationMappingId}",
    "serviceName": null,
    "entityName": "co.hotwax.integration.IntegrationTypeMapping",
    "entityOperation": "one",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "POST",
    "path": "admin/integrationTypeMappings/{integrationMappingId}",
    "serviceName": null,
    "entityName": "co.hotwax.integration.IntegrationTypeMapping",
    "entityOperation": "store",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "DELETE",
    "path": "admin/integrationTypeMappings/{integrationMappingId}",
    "serviceName": null,
    "entityName": "co.hotwax.integration.IntegrationTypeMapping",
    "entityOperation": "delete",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "POST",
    "path": "admin/dataManagerMapping",
    "serviceName": null,
    "entityName": "co.hotwax.datamanager.DataManagerMapping",
    "entityOperation": "create",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "DELETE",
    "path": "admin/dataManagerMapping/{mappingPrefId}",
    "serviceName": null,
    "entityName": "co.hotwax.datamanager.DataManagerMapping",
    "entityOperation": "delete",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "GET",
    "path": "admin/serviceJobs",
    "serviceName": null,
    "entityName": "moqui.service.job.ServiceJobAndProduct",
    "entityOperation": "list",
    "description": "Commerce Admin REST API / Commerce Admin REST API / Service Jobs"
  },
  {
    "method": "POST",
    "path": "admin/serviceJobs",
    "serviceName": null,
    "entityName": "moqui.service.job.ServiceJob",
    "entityOperation": "create",
    "description": "Commerce Admin REST API / Commerce Admin REST API / Service Jobs"
  },
  {
    "method": "GET",
    "path": "admin/serviceJobs/{jobName}",
    "serviceName": "co.hotwax.ofbiz.JobServices.get#ServiceJobDetail",
    "entityName": null,
    "entityOperation": null,
    "description": "Commerce Admin REST API / Commerce Admin REST API / Service Jobs"
  },
  {
    "method": "PUT",
    "path": "admin/serviceJobs/{jobName}",
    "serviceName": "co.hotwax.ofbiz.JobServices.update#ServiceJob",
    "entityName": null,
    "entityOperation": null,
    "description": "Commerce Admin REST API / Commerce Admin REST API / Service Jobs"
  },
  {
    "method": "POST",
    "path": "admin/serviceJobs/{jobName}/runNow",
    "serviceName": "co.hotwax.ofbiz.JobServices.run#ServiceJob",
    "entityName": null,
    "entityOperation": null,
    "description": "Commerce Admin REST API / Commerce Admin REST API / Service Jobs"
  },
  {
    "method": "GET",
    "path": "admin/serviceJobs/{jobName}/runs",
    "serviceName": null,
    "entityName": "moqui.service.job.ServiceJobRun",
    "entityOperation": "list",
    "description": "Commerce Admin REST API / Commerce Admin REST API / Service Jobs"
  },
  {
    "method": "GET",
    "path": "admin/serviceJobs/{jobName}/runs/{jobRunId}",
    "serviceName": null,
    "entityName": "moqui.service.job.ServiceJobRun",
    "entityOperation": "one",
    "description": "Commerce Admin REST API / Commerce Admin REST API / Service Jobs"
  },
  {
    "method": "GET",
    "path": "admin/serviceJobs/{jobName}/runs/activeJobRun",
    "serviceName": null,
    "entityName": "moqui.service.job.ServiceJobRunLock",
    "entityOperation": "one",
    "description": "Commerce Admin REST API / Commerce Admin REST API / Service Jobs"
  },
  {
    "method": "POST",
    "path": "admin/serviceJobs/{jobName}/clone",
    "serviceName": "co.hotwax.ofbiz.UtilityServices.clone#ServiceJob",
    "entityName": null,
    "entityOperation": null,
    "description": "Commerce Admin REST API / Commerce Admin REST API / Service Jobs"
  },
  {
    "method": "GET",
    "path": "admin/productStores",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.store.ProductStore",
    "entityOperation": "list",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "POST",
    "path": "admin/productStores",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.store.ProductStore",
    "entityOperation": "create",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "GET",
    "path": "admin/productStores/{productStoreId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.store.ProductStore",
    "entityOperation": "one",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "PUT",
    "path": "admin/productStores/{productStoreId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.store.ProductStore",
    "entityOperation": "update",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "GET",
    "path": "admin/productStores/{productStoreId}/settings",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.store.ProductStoreSetting",
    "entityOperation": "list",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "POST",
    "path": "admin/productStores/{productStoreId}/settings",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.store.ProductStoreSetting",
    "entityOperation": "store",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "GET",
    "path": "admin/productStores/{productStoreId}/facilityGroups",
    "serviceName": null,
    "entityName": "co.hotwax.facility.ProductStoreAndFacilityGroup",
    "entityOperation": "list",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "POST",
    "path": "admin/productStores/{productStoreId}/facilityGroups/{facilityGroupId}/association",
    "serviceName": null,
    "entityName": "co.hotwax.facility.ProductStoreFacilityGroup",
    "entityOperation": "store",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "GET",
    "path": "admin/productStores/{productStoreId}/facilities",
    "serviceName": null,
    "entityName": "co.hotwax.product.store.ProductStoreFacilityDetail",
    "entityOperation": "list",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "POST",
    "path": "admin/productStores/{productStoreId}/facilities/{facilityId}/association",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.store.ProductStoreFacility",
    "entityOperation": "store",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "GET",
    "path": "admin/productStores/{productStoreId}/shippingMethods",
    "serviceName": null,
    "entityName": "co.hotwax.product.store.ProductStoreShipmentMethView",
    "entityOperation": "list",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "GET",
    "path": "admin/shopifyShops",
    "serviceName": null,
    "entityName": "co.hotwax.shopify.ShopifyShopAndConfig",
    "entityOperation": "list",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "GET",
    "path": "admin/status",
    "serviceName": null,
    "entityName": "co.hotwax.common.status.StatusItemAndType",
    "entityOperation": "list",
    "description": "Commerce Admin REST API / Commerce Admin REST API / Get the status items"
  },
  {
    "method": "GET",
    "path": "admin/solrFacets",
    "serviceName": "co.hotwax.search.SearchServices.autoComplete#SolrFacet",
    "entityName": null,
    "entityOperation": null,
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "GET",
    "path": "admin/oms/healthCheck",
    "serviceName": "co.hotwax.util.UtilityServices.check#OmsConnection",
    "entityName": null,
    "entityOperation": null,
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "GET",
    "path": "admin/facilities",
    "serviceName": null,
    "entityName": "co.hotwax.facility.FacilityAndType",
    "entityOperation": "list",
    "description": "Commerce Admin REST API / Commerce Admin REST API / Get the facilities"
  },
  {
    "method": "POST",
    "path": "admin/facilities",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.Facility",
    "entityOperation": "create",
    "description": "Commerce Admin REST API / Commerce Admin REST API / Get the facilities"
  },
  {
    "method": "PUT",
    "path": "admin/facilities/{facilityId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.Facility",
    "entityOperation": "update",
    "description": "Commerce Admin REST API / Commerce Admin REST API / Get the facilities"
  },
  {
    "method": "GET",
    "path": "admin/facilities/{facilityId}",
    "serviceName": null,
    "entityName": "co.hotwax.facility.FacilityAndType",
    "entityOperation": "one",
    "description": "Commerce Admin REST API / Commerce Admin REST API / Get the facilities"
  },
  {
    "method": "GET",
    "path": "admin/facilities/orderCount",
    "serviceName": null,
    "entityName": "co.hotwax.facility.FacilityOrderCount",
    "entityOperation": "list",
    "description": "Commerce Admin REST API / Commerce Admin REST API / Get the facilities"
  },
  {
    "method": "POST",
    "path": "admin/facilityGroups",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.FacilityGroup",
    "entityOperation": "create",
    "description": "Commerce Admin REST API / Commerce Admin REST API / Get facility groups"
  },
  {
    "method": "GET",
    "path": "admin/facilityGroups",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.FacilityGroup",
    "entityOperation": "list",
    "description": "Commerce Admin REST API / Commerce Admin REST API / Get facility groups"
  },
  {
    "method": "GET",
    "path": "admin/facilityGroups/{facilityGroupId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.FacilityGroup",
    "entityOperation": "one",
    "description": "Commerce Admin REST API / Commerce Admin REST API / Get facility groups"
  },
  {
    "method": "PUT",
    "path": "admin/facilityGroups/{facilityGroupId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.FacilityGroup",
    "entityOperation": "update",
    "description": "Commerce Admin REST API / Commerce Admin REST API / Get facility groups"
  },
  {
    "method": "GET",
    "path": "admin/facilityGroups/{facilityGroupId}/facilities",
    "serviceName": null,
    "entityName": "co.hotwax.facility.FacilityGroupAndMember",
    "entityOperation": "list",
    "description": "Commerce Admin REST API / Commerce Admin REST API / Get facility groups"
  },
  {
    "method": "POST",
    "path": "admin/facilityGroups/{facilityGroupId}/facilities/{facilityId}/association",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.FacilityGroupMember",
    "entityOperation": "store",
    "description": "Commerce Admin REST API / Commerce Admin REST API / Get facility groups"
  },
  {
    "method": "POST",
    "path": "admin/uploadDataManagerFile",
    "serviceName": "co.hotwax.util.UtilityServices.upload#DataManagerFile",
    "entityName": null,
    "entityOperation": null,
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "GET",
    "path": "admin/groups",
    "serviceName": null,
    "entityName": "co.hotwax.security.SecurityGroupAndPermission",
    "entityOperation": "list",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "POST",
    "path": "admin/groups/{groupId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.security.securitygroup.SecurityGroup",
    "entityOperation": "create",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "PUT",
    "path": "admin/groups/{groupId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.security.securitygroup.SecurityGroup",
    "entityOperation": "update",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "GET",
    "path": "admin/permissions",
    "serviceName": null,
    "entityName": "co.hotwax.security.SecurityPermission",
    "entityOperation": "list",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "POST",
    "path": "admin/permissions/{permissionId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.security.securitygroup.SecurityGroupPermission",
    "entityOperation": "create",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "PUT",
    "path": "admin/permissions/{permissionId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.security.securitygroup.SecurityGroupPermission",
    "entityOperation": "update",
    "description": "Commerce Admin REST API / Commerce Admin REST API"
  },
  {
    "method": "POST",
    "path": "api/stores",
    "serviceName": "co.hotwax.search.SearchServices.lookup#Stores",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS Public REST api / OMS Public REST api"
  },
  {
    "method": "POST",
    "path": "api/geocode",
    "serviceName": "co.hotwax.search.SearchServices.lookup#PostalCode",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS Public REST api / OMS Public REST api"
  }
] as const;
export const serviceDefs = [
  {
    "name": "org.moqui.impl.ServerServices.clean#ArtifactData",
    "description": "Service to clean historical artifact history data",
    "inParams": [
      {
        "name": "daysToKeep",
        "required": false,
        "type": "Integer"
      }
    ],
    "outParams": [
      {
        "name": "artifactHitsRemoved",
        "required": false,
        "type": "Long"
      },
      {
        "name": "artifactHitBinsRemoved",
        "required": false,
        "type": "Long"
      }
    ]
  },
  {
    "name": "org.moqui.sftp.SftpMessageServices.send#SystemMessageSftp",
    "description": "Send message by dropping a file on a SFTP server for messages of a specific type to a specific remote server.\n\n            Configuration for SFTP server access is on the SystemMessageRemote entity:\n            - sendUrl (hostname; may include a colon separated port number)\n            - username\n            - password OR publicKey/privateKey\n\n            Configuration for path and filename pattern is in the sendPath field on the SystemMessageType entity.\n\n            The remoteMessageId will be used as the filename on the SFTP server if the sendPath expression evaluates to a directory\n            or if it evaluates to a filename (directory does not exist) then that will be the filename on the remote server.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "org.moqui.sftp.SftpMessageServices.poll#SystemMessageSftp",
    "description": "Poll an SFTP server for messages of a specific type from a specific remote server.\n\n            Configuration for SFTP server access is in the receiveUrl (hostname), username,\n            and password OR publicKey/privateKey fields on the SystemMessageRemote entity.\n\n            Configuration for path and filename pattern is in the receivePath field on the SystemMessageType entity.\n\n            The filename on the SFTP server will be used as the remoteMessageId.",
    "inParams": [
      {
        "name": "systemMessageTypeId",
        "required": true,
        "type": null
      },
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "fileCountLimit",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "consumeSmrId",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "fileCount",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.util.UtilityServices.get#AvailableTimeZones",
    "description": null,
    "inParams": [],
    "outParams": [
      {
        "name": "timeZones",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.util.UtilityServices.transform#JsonLToJson",
    "description": "This service transforms JSON Lines into a nested JSON object with up to three levels,\n            using an input path to read the JSONL file and an output path to write the resulting JSON maps.",
    "inParams": [
      {
        "name": "inputPath",
        "required": true,
        "type": null
      },
      {
        "name": "outputPath",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.util.UtilityServices.queue#FeedSystemMessage",
    "description": "This is a generic service to queue a feed generation system message.\n            Default behaviour is to generate an ad-hoc feed (runAsBatch=false) as needed with additionalParameters map containing any additional filter parameters.\n            To generate the feed as a batch process create a ServiceJob with systemMessageTypeId, systemMessageRemoteId and runAsBatch=true.",
    "inParams": [
      {
        "name": "systemMessageTypeId",
        "required": true,
        "type": null
      },
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "fromDate",
        "required": false,
        "type": null
      },
      {
        "name": "thruDate",
        "required": false,
        "type": null
      },
      {
        "name": "fromDateLabel",
        "required": false,
        "type": null
      },
      {
        "name": "thruDateLabel",
        "required": false,
        "type": null
      },
      {
        "name": "additionalParameters",
        "required": false,
        "type": "Map"
      },
      {
        "name": "runAsBatch",
        "required": false,
        "type": "Boolean"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.util.UtilityServices.release#ServiceJobRunLock",
    "description": null,
    "inParams": [
      {
        "name": "jobName",
        "required": true,
        "type": null
      },
      {
        "name": "jobRunId",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.util.UtilityServices.upload#File",
    "description": null,
    "inParams": [
      {
        "name": "contentPath",
        "required": false,
        "type": null
      },
      {
        "name": "contentFile",
        "required": true,
        "type": "org.apache.commons.fileupload.FileItem"
      }
    ],
    "outParams": [
      {
        "name": "fileName",
        "required": true,
        "type": null
      },
      {
        "name": "contentLocation",
        "required": true,
        "type": null
      },
      {
        "name": "fileSize",
        "required": false,
        "type": "Long"
      }
    ]
  },
  {
    "name": "co.hotwax.util.UtilityServices.upload#DataManagerFile",
    "description": null,
    "inParams": [
      {
        "name": "parameters",
        "required": false,
        "type": "List"
      },
      {
        "name": "logTypeEnumId",
        "required": false,
        "type": null
      },
      {
        "name": "configId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "logId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.util.UtilityServices.remove#DataManagerLog",
    "description": null,
    "inParams": [
      {
        "name": "logId",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.util.UtilityServices.import#OmsDataFile",
    "description": "Call the upload and import file service",
    "inParams": [
      {
        "name": "configId",
        "required": true,
        "type": null
      },
      {
        "name": "parameters",
        "required": false,
        "type": "Map"
      },
      {
        "name": "fileProcessingDelay",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "continueOnError",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "scheduleNow",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "createdByJobId",
        "required": false,
        "type": null
      },
      {
        "name": "uploadedFile",
        "required": true,
        "type": "org.apache.commons.fileupload.FileItem"
      }
    ],
    "outParams": [
      {
        "name": "configId",
        "required": false,
        "type": null
      },
      {
        "name": "filePath",
        "required": false,
        "type": null
      },
      {
        "name": "uploadFileContentId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.util.UtilityServices.notify#ServerRestarted",
    "description": null,
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.util.UtilityServices.send#GoogleChatMessage",
    "description": "Send the notification to configured GCHAT",
    "inParams": [
      {
        "name": "webhookUrl",
        "required": true,
        "type": null
      },
      {
        "name": "messageText",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.util.UtilityServices.index#DeploymentData",
    "description": null,
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.util.UtilityServices.check#OmsConnection",
    "description": null,
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.util.UtilityServices.run#ComponentUpgrades",
    "description": "This service retrieves all installed components using ecfi.getComponentInfoList(),\n            reads each component\u2019s name, version, and file location, and then calls upgradeComponent for each one.\n            It ensures that any pending upgrade steps (present in upgrade/v* folders, and not yet applied) are executed in order.\n\n            This service load the UpgradeData.xml file only, in future it may run upgrade sql as well.\n            Use this service during application startup or deployment to automatically run incremental upgrades across all components.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.util.UtilityServices.run#ComponentUpgrade",
    "description": "This service compares the current component version with the last recorded version in the\n            ComponentUpgrade entity and loads all matching upgrade steps found in upgrade/v* folders (e.g., upgrade/v1.2.0/UpgradeData.xml).\n\n            It applies upgrade data files sequentially using entity data loader and logs the results to the ComponentUpgradeStep entity.\n            On success, it updates the ComponentUpgrade entity with the new version and timestamp.",
    "inParams": [
      {
        "name": "upgradeId",
        "required": true,
        "type": null
      },
      {
        "name": "componentName",
        "required": true,
        "type": null
      },
      {
        "name": "componentVersion",
        "required": true,
        "type": null
      },
      {
        "name": "componentLocation",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.util.UtilityServices.get#DataManagerFileFromSftp",
    "description": null,
    "inParams": [
      {
        "name": "parameters",
        "required": false,
        "type": "Map"
      },
      {
        "name": "logTypeEnumId",
        "required": false,
        "type": null
      },
      {
        "name": "configId",
        "required": true,
        "type": null
      },
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "logIds",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.util.UtilityServices.get#FileFromSftp",
    "description": null,
    "inParams": [
      {
        "name": "configId",
        "required": true,
        "type": null
      },
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "fileLimit",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "fileAction",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "fileCount",
        "required": false,
        "type": null
      },
      {
        "name": "fileDetailList",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.util.UserServices.get#UserProfile",
    "description": null,
    "inParams": [],
    "outParams": [
      {
        "name": "userId",
        "required": false,
        "type": null
      },
      {
        "name": "username",
        "required": false,
        "type": null
      },
      {
        "name": "userFullName",
        "required": false,
        "type": null
      },
      {
        "name": "timeZone",
        "required": false,
        "type": null
      },
      {
        "name": "locale",
        "required": false,
        "type": null
      },
      {
        "name": "emailAddress",
        "required": false,
        "type": null
      },
      {
        "name": "preferences",
        "required": false,
        "type": "Map"
      },
      {
        "name": "partyId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.util.UserServices.update#UserAccount",
    "description": "Update user account name, locale and timezone",
    "inParams": [
      {
        "name": "userId",
        "required": true,
        "type": null
      },
      {
        "name": "firstName",
        "required": false,
        "type": null
      },
      {
        "name": "lastName",
        "required": false,
        "type": null
      },
      {
        "name": "disabled",
        "required": false,
        "type": null
      },
      {
        "name": "requirePasswordChange",
        "required": false,
        "type": null
      },
      {
        "name": "locale",
        "required": false,
        "type": null
      },
      {
        "name": "timeZone",
        "required": false,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.util.UserServices.increment#UserLoginFailedLogins",
    "description": null,
    "inParams": [
      {
        "name": "userId",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.auth.AuthServices.check#LoginOptions",
    "description": "Check for login options",
    "inParams": [],
    "outParams": [
      {
        "name": "loginAuthType",
        "required": true,
        "type": null
      },
      {
        "name": "loginAuthUrl",
        "required": false,
        "type": null
      },
      {
        "name": "omsInstanceUrl",
        "required": false,
        "type": null
      },
      {
        "name": "omsInstanceName",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.auth.AuthServices.login#User",
    "description": null,
    "inParams": [
      {
        "name": "username",
        "required": false,
        "type": null
      },
      {
        "name": "password",
        "required": false,
        "type": null
      },
      {
        "name": "token",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "token",
        "required": false,
        "type": null
      },
      {
        "name": "expirationTime",
        "required": false,
        "type": "long"
      },
      {
        "name": "api_key",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.search.SearchServices.autoComplete#SolrFacet",
    "description": null,
    "inParams": [
      {
        "name": "facetToSelect",
        "required": false,
        "type": null
      },
      {
        "name": "coreName",
        "required": false,
        "type": null
      },
      {
        "name": "docType",
        "required": false,
        "type": null
      },
      {
        "name": "searchfield",
        "required": false,
        "type": null
      },
      {
        "name": "jsonQuery",
        "required": false,
        "type": null
      },
      {
        "name": "noConditionFind",
        "required": false,
        "type": null
      },
      {
        "name": "limit",
        "required": false,
        "type": null
      },
      {
        "name": "q",
        "required": false,
        "type": null
      },
      {
        "name": "term",
        "required": false,
        "type": null
      },
      {
        "name": "offset",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "response",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.search.SearchServices.run#SolrQuery",
    "description": null,
    "inParams": [
      {
        "name": "json",
        "required": false,
        "type": "Map"
      }
    ],
    "outParams": [
      {
        "name": "response",
        "required": false,
        "type": "Map"
      },
      {
        "name": "grouped",
        "required": false,
        "type": "Map"
      }
    ]
  },
  {
    "name": "co.hotwax.search.SearchServices.index#SolrDoc",
    "description": "Service to index data to Solr using HC Solr API.",
    "inParams": [
      {
        "name": "data",
        "required": false,
        "type": "List"
      },
      {
        "name": "updateHandler",
        "required": false,
        "type": null
      },
      {
        "name": "coreName",
        "required": false,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.search.SearchServices.lookup#Stores",
    "description": "Public api to perform store lookup",
    "inParams": [
      {
        "name": "documentId",
        "required": false,
        "type": null
      },
      {
        "name": "viewSize",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "viewIndex",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "filters",
        "required": false,
        "type": "List"
      },
      {
        "name": "fieldsToSelect",
        "required": false,
        "type": "List"
      },
      {
        "name": "queryFields",
        "required": false,
        "type": "List"
      },
      {
        "name": "distance",
        "required": false,
        "type": "Double"
      },
      {
        "name": "documentId",
        "required": false,
        "type": null
      },
      {
        "name": "point",
        "required": false,
        "type": null
      },
      {
        "name": "keyword",
        "required": false,
        "type": null
      },
      {
        "name": "sortBy",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "response",
        "required": false,
        "type": "Map"
      }
    ]
  },
  {
    "name": "co.hotwax.search.SearchServices.lookup#PostalCode",
    "description": "Public api to perform store lookup",
    "inParams": [
      {
        "name": "json",
        "required": false,
        "type": "Map"
      }
    ],
    "outParams": [
      {
        "name": "response",
        "required": false,
        "type": "Map"
      }
    ]
  },
  {
    "name": "co.hotwax.common.CommonServices.queue#FeedSystemMessage",
    "description": "This is a generic service to queue a feed generation system message.\n            Default behaviour is to generate an ad-hoc feed (runAsBatch=false) as needed with additionalParameters map containing any additional filter parameters.\n            To generate the feed as a batch process create a ServiceJob with systemMessageTypeId, systemMessageRemoteId and runAsBatch=true.",
    "inParams": [
      {
        "name": "systemMessageTypeId",
        "required": true,
        "type": null
      },
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "fromDate",
        "required": false,
        "type": null
      },
      {
        "name": "thruDate",
        "required": false,
        "type": null
      },
      {
        "name": "fromDateLabel",
        "required": false,
        "type": null
      },
      {
        "name": "thruDateLabel",
        "required": false,
        "type": null
      },
      {
        "name": "additionalParameters",
        "required": false,
        "type": "Map"
      },
      {
        "name": "runAsBatch",
        "required": false,
        "type": "Boolean"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.common.CommonServices.clean#SystemMessage",
    "description": "Purge all old system message and related entities. Not adding any status condition as ideally\n            any produced or received messages should have been moved SmsgError status if not sent or consumed\n            after max retries.",
    "inParams": [
      {
        "name": "purgeDays",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "systemMessageTypeId",
        "required": false,
        "type": null
      },
      {
        "name": "parentSystemMessageTypeId",
        "required": false,
        "type": null
      }
    ],
    "outParams": []
  }
] as const;
