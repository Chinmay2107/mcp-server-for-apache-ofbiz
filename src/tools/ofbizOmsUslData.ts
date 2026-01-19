// Generated from ofbiz-oms-usl service and rest definitions. Do not edit by hand.
export const restDefs = [
  {
    "method": "GET",
    "path": "ofbiz-oms-usl/checkBopisInventory",
    "serviceName": "co.hotwax.ofbiz.InventoryServices.check#BopisInventory",
    "entityName": null,
    "entityOperation": null,
    "description": "Services and entity operations for OFBiz OMS. / Services and entity operations for OFBiz OMS."
  },
  {
    "method": "POST",
    "path": "ofbiz-oms-usl/checkBopisInventory",
    "serviceName": "co.hotwax.ofbiz.InventoryServices.check#BopisInventory",
    "entityName": null,
    "entityOperation": null,
    "description": "Services and entity operations for OFBiz OMS. / Services and entity operations for OFBiz OMS."
  },
  {
    "method": "GET",
    "path": "ofbiz-oms-usl/checkShippingInventory",
    "serviceName": "co.hotwax.ofbiz.InventoryServices.check#ShippingInventory",
    "entityName": null,
    "entityOperation": null,
    "description": "Services and entity operations for OFBiz OMS. / Services and entity operations for OFBiz OMS."
  },
  {
    "method": "POST",
    "path": "ofbiz-oms-usl/checkShippingInventory",
    "serviceName": "co.hotwax.ofbiz.InventoryServices.check#ShippingInventory",
    "entityName": null,
    "entityOperation": null,
    "description": "Services and entity operations for OFBiz OMS. / Services and entity operations for OFBiz OMS."
  },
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
    "method": "POST",
    "path": "admin/user/settings",
    "serviceName": "co.hotwax.common.UserServices.update#UserTimeZoneOrLocale",
    "entityName": null,
    "entityOperation": null,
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
  }
] as const;
export const serviceDefs = [
  {
    "name": "org.moqui.impl.SystemMessageServices.receive#SystemMessage",
    "description": null,
    "inParams": [
      {
        "name": "systemMessageTypeId",
        "required": true,
        "type": null
      },
      {
        "name": "messageText",
        "required": true,
        "type": null
      },
      {
        "name": "systemMessageRemoteId",
        "required": false,
        "type": null
      },
      {
        "name": "remoteMessageId",
        "required": false,
        "type": null
      },
      {
        "name": "productStoreId",
        "required": false,
        "type": null
      },
      {
        "name": "consumeSmrId",
        "required": false,
        "type": null
      },
      {
        "name": "parentMessageId",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "systemMessageIdList",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "org.moqui.impl.SystemMessageServices.queue#SystemMessage",
    "description": "Queue an outgoing message. Creates a SystemMessage record for the outgoing message in the\n            Produced status. If sendNow=true (default) will attempt to send it immediately, synchronously or asynchronously),\n            otherwise the message will be picked up the next time the send#ProducedSystemMessages service runs.",
    "inParams": [
      {
        "name": "systemMessageId",
        "required": false,
        "type": null
      },
      {
        "name": "systemMessageTypeId",
        "required": true,
        "type": null
      },
      {
        "name": "messageText",
        "required": true,
        "type": null
      },
      {
        "name": "systemMessageRemoteId",
        "required": false,
        "type": null
      },
      {
        "name": "statusId",
        "required": false,
        "type": null
      },
      {
        "name": "isOutgoing",
        "required": false,
        "type": null
      },
      {
        "name": "initDate",
        "required": false,
        "type": "Timestamp"
      },
      {
        "name": "sendNow",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "mode",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "systemMessageId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "org.moqui.impl.SystemMessageServices.send#AllProducedSystemMessages",
    "description": "Meant to be run scheduled, this service tries to send outgoing (isOutgoing=Y) messages in the\n            SmsgProduced status. After retryLimit attempts will change the status to SmsgError.",
    "inParams": [
      {
        "name": "retryMinutes",
        "required": false,
        "type": "BigDecimal"
      },
      {
        "name": "retryLimit",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "systemMessageTypeIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "mode",
        "required": false,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "org.moqui.impl.SystemMessageServices.consume#AllReceivedSystemMessages",
    "description": "Consume incoming (isOutgoing=N) SystemMessage records not already consumed (in the SmsgReceived\n            status). Messages in this state will normally have had an error in consuming. After retryLimit attempts\n            will change the status to SmsgError.",
    "inParams": [
      {
        "name": "retryMinutes",
        "required": false,
        "type": "BigDecimal"
      },
      {
        "name": "retryLimit",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "systemMessageTypeIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "mode",
        "required": false,
        "type": null
      },
      {
        "name": "limit",
        "required": false,
        "type": "Integer"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.ofbiz.MigrationServices.migrate#InventoryCycleCountFeed",
    "description": "Service to update the name of the \"inventoryCountItemStatusId\" parameter in the template_generate_InventoryCycleCountVarianceFeed service jobs.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.ofbiz.MigrationServices.migrate#ReturnsFinancialFeed",
    "description": "Service to add the \"statusIds\" parameter in the generate_ReturnsFinancialFeed service jobs and other clone jobs.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.ofbiz.MigrationServices.migrate#SequenceValueItem",
    "description": "Migrate the OMS sequence to moqui sequence value item entity",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.ofbiz.MigrationServices.load#OmsMigratedData",
    "description": "Service to load the migrated data from oms to moqui",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.ofbiz.UtilityServices.clone#ServiceJob",
    "description": "Service to clone existing Service Job.The new Service Job will be created in the Paused state and\n            will have the reference of Service Job it was created from in parentJobName field.\n            All the Service Job Parameters will be copied to the new job, as the default value of copyParameters is set to true.",
    "inParams": [
      {
        "name": "jobName",
        "required": true,
        "type": null
      },
      {
        "name": "newJobName",
        "required": true,
        "type": null
      },
      {
        "name": "copyParameters",
        "required": false,
        "type": "Boolean"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.ofbiz.OrderServices.generate#BrokeredOrderItemsFeedOld",
    "description": "WARNING: This is deprecated, use generate#BrokeredOrderItemsFeed service to generate Brokered Order Items Feed.",
    "inParams": [
      {
        "name": "orderId",
        "required": false,
        "type": null
      },
      {
        "name": "orderItemSeqId",
        "required": false,
        "type": null
      },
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
        "name": "parentFacilityTypeIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "productStoreIds",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.ofbiz.OrderServices.get#BrokeredOrders",
    "description": "Service to fetch the Brokered Orders and Items to prepare the feed, which can take in a limit\n            parameter to include a fixed number of orders in the Feed File.\n            Eg. If the brokeredOrdersCountPerFeed parameter is set to 1000, so it will fetch 1000 eligible\n            orders from the BrokeredOrderItemsSyncQueue view, and prepare the feed file. If more\n            eligible orders are still available, the service will fetch the next 1000 records and\n            create a new feed file and so on till the available eligible orders for the Brokered Feed.\n            This way multiple feed files will be created instead of a single bulk file if large data\n            set, to avoid any issues.",
    "inParams": [
      {
        "name": "brokeredOrdersCountPerFeed",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "orderId",
        "required": false,
        "type": null
      },
      {
        "name": "orderItemSeqId",
        "required": false,
        "type": null
      },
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
        "name": "parentFacilityTypeIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "productStoreIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "skipOrderAdjHistoryCreation",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "facilityGroupIds",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.ofbiz.OrderServices.generate#BrokeredOrderItemsFeed",
    "description": "Service to generate Brokered Order Items Feed, which can take in a limit parameter\n            to include a specific number of records in the Feed File.\n            If no limit is set, default-value of limit parameter will be considered to fetch the\n            eligible orders for the feed.",
    "inParams": [
      {
        "name": "brokeredOrdersCountPerFeed",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "orderId",
        "required": false,
        "type": null
      },
      {
        "name": "orderItemSeqId",
        "required": false,
        "type": null
      },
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
        "name": "parentFacilityTypeIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "productStoreIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "skipOrderAdjHistoryCreation",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "facilityGroupIds",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": [
      {
        "name": "brokeredFeedOrdersCount",
        "required": false,
        "type": "Integer"
      }
    ]
  },
  {
    "name": "co.hotwax.ofbiz.OrderServices.generate#FulfilledOrderItemsFeedOld",
    "description": "WARNING: This is deprecated, use generate#FulfilledOrderItemsFeed service.\n            This service generates Fulfilled Order Items feed item wise.",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "orderId",
        "required": false,
        "type": null
      },
      {
        "name": "orderItemSeqId",
        "required": false,
        "type": null
      },
      {
        "name": "sinceDate",
        "required": false,
        "type": null
      },
      {
        "name": "systemMessageTypeId",
        "required": true,
        "type": null
      },
      {
        "name": "parentFacilityTypeId",
        "required": true,
        "type": null
      },
      {
        "name": "productStoreIds",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.ofbiz.OrderServices.generate#FulfilledOrderItemsFeed",
    "description": "Service to generate Fulfilled Order Items Feed JSON order wise, each order containing shipments\n            list which is generated by grouping order by trackingIdNumber, carrierPartyId,\n            shipmentMethodTypeId and shipToContactMechId, each shipment containing its completed items.",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "systemMessageTypeId",
        "required": true,
        "type": null
      },
      {
        "name": "orderId",
        "required": false,
        "type": null
      },
      {
        "name": "orderItemSeqId",
        "required": false,
        "type": null
      },
      {
        "name": "orderStatusId",
        "required": false,
        "type": null
      },
      {
        "name": "orderTypeId",
        "required": false,
        "type": null
      },
      {
        "name": "sinceDate",
        "required": false,
        "type": null
      },
      {
        "name": "parentFacilityTypeIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "productTypeIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "productStoreIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "isPhysical",
        "required": false,
        "type": null
      },
      {
        "name": "includeSalesChannel",
        "required": false,
        "type": "List"
      },
      {
        "name": "excludeSalesChannel",
        "required": false,
        "type": "List"
      },
      {
        "name": "customParametersMap",
        "required": false,
        "type": "Map"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.ofbiz.OrderServices.generate#TransferOrderFulfilledItemsFeed",
    "description": "Service to generate Transfer Order Fulfilled Items Feed JSON order wise, each order containing shipments\n            list which is generated by grouping order by trackingIdNumber, carrierPartyId,\n            shipmentMethodTypeId and shipToContactMechId, each shipment containing its completed items.",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "systemMessageTypeId",
        "required": true,
        "type": null
      },
      {
        "name": "orderId",
        "required": false,
        "type": null
      },
      {
        "name": "orderItemSeqId",
        "required": false,
        "type": null
      },
      {
        "name": "orderStatusId",
        "required": false,
        "type": null
      },
      {
        "name": "orderTypeId",
        "required": false,
        "type": null
      },
      {
        "name": "sinceDate",
        "required": false,
        "type": null
      },
      {
        "name": "parentFacilityTypeIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "productTypeIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "productStoreIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "isPhysical",
        "required": false,
        "type": null
      },
      {
        "name": "includeSalesChannel",
        "required": false,
        "type": "List"
      },
      {
        "name": "excludeSalesChannel",
        "required": false,
        "type": "List"
      },
      {
        "name": "customParametersMap",
        "required": false,
        "type": "Map"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.ofbiz.OrderServices.check#IsResidentialAddress",
    "description": "Service to check if the address is residential or not.\n            If Contact Mech Purpose Type Id with value 'WORK_LOCATION' exists, then the service returns 'N'.\n            Else the service returns 'Y'.",
    "inParams": [
      {
        "name": "contactMechId",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "isResidentialAddress",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.ofbiz.OrderServices.get#Orders",
    "description": "Service to get the Order Details from HC.",
    "inParams": [
      {
        "name": "orderId",
        "required": false,
        "type": null
      },
      {
        "name": "orderName",
        "required": false,
        "type": null
      },
      {
        "name": "viewIndex",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "viewSize",
        "required": false,
        "type": "Integer"
      }
    ],
    "outParams": [
      {
        "name": "orders",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.ofbiz.OrderServices.search#Orders",
    "description": "Service to search the Order Details from HC.",
    "inParams": [
      {
        "name": "responseMap",
        "required": false,
        "type": "Map"
      }
    ],
    "outParams": [
      {
        "name": "response",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.ofbiz.OrderServices.generate#FulfilledOrderItemsFeedForErp",
    "description": "Service to generate Fulfilled Order Items Feed for ERP. The feed format is a JSON.\n            The JSON includes information order-wise with each order containing shipments\n            list which is generated by grouping order by trackingIdNumber, carrierPartyId,\n            shipmentMethodTypeId and shipToContactMechId, each shipment containing its completed items.\n            This history entity used for the feed is OrderFulfillmentErpHistory which will contain records\n            for the order items sent as part of this feed so that items are not sent multiple times\n            to the external system.",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "systemMessageTypeId",
        "required": true,
        "type": null
      },
      {
        "name": "orderStatusId",
        "required": false,
        "type": null
      },
      {
        "name": "orderId",
        "required": false,
        "type": null
      },
      {
        "name": "orderItemSeqId",
        "required": false,
        "type": null
      },
      {
        "name": "orderTypeId",
        "required": false,
        "type": null
      },
      {
        "name": "sinceDate",
        "required": false,
        "type": null
      },
      {
        "name": "parentFacilityTypeIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "productTypeIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "productStoreIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "isPhysical",
        "required": false,
        "type": null
      },
      {
        "name": "includeSalesChannel",
        "required": false,
        "type": "List"
      },
      {
        "name": "excludeSalesChannel",
        "required": false,
        "type": "List"
      },
      {
        "name": "customParametersMap",
        "required": false,
        "type": "Map"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.ofbiz.OrderServices.get#OrderItems",
    "description": "Service to prepare Order Item details as a list.\n            This service requires an orderId, and optionally a orderItemSeqIds list to prepare the list\n            of order items.\n            NOTE This service is being used as a core service to get the order items list in a specific\n            HotWax schema to prepare the fulfilled order items feed to be sent to Shopify and/or ERP.",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "orderItemSeqIds",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": [
      {
        "name": "orderItems",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.ofbiz.OrderServices.generate#FulfilledOrderItemsFeedForShopify",
    "description": "Service to generate Fulfilled Order Items Feed for Shopify. The feed format is a JSON.\n            The JSON includes information order-wise with each order containing shipments\n            list which is generated by grouping order by trackingIdNumber, carrierPartyId,\n            shipmentMethodTypeId and shipToContactMechId, each shipment containing  its completed items.\n\n            This history entity used for the feed is OrderFulfillmentHistory which will contain records\n            for the order items sent as part of this feed so that items are not sent multiple times\n            to the external system.",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "systemMessageTypeId",
        "required": true,
        "type": null
      },
      {
        "name": "orderId",
        "required": false,
        "type": null
      },
      {
        "name": "orderItemSeqId",
        "required": false,
        "type": null
      },
      {
        "name": "orderTypeId",
        "required": false,
        "type": null
      },
      {
        "name": "sinceDate",
        "required": false,
        "type": null
      },
      {
        "name": "parentFacilityTypeIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "productTypeIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "productStoreIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "isPhysical",
        "required": false,
        "type": null
      },
      {
        "name": "customParametersMap",
        "required": false,
        "type": "Map"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.ofbiz.InventoryServices.generate#ShopifyInventoryFeed",
    "description": "Service to generate Shopify Inventory Feed from HotWax.",
    "inParams": [
      {
        "name": "productStoreIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "productId",
        "required": false,
        "type": null
      },
      {
        "name": "sinceDate",
        "required": false,
        "type": null
      },
      {
        "name": "jobName",
        "required": false,
        "type": null
      },
      {
        "name": "skipLastRunTimeUpdate",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "facilityGroupId",
        "required": true,
        "type": null
      },
      {
        "name": "systemMessageTypeId",
        "required": true,
        "type": null
      },
      {
        "name": "fieldsToSelect",
        "required": false,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.ofbiz.InventoryServices.generate#InventoryDeltaFeed",
    "description": "Service to generate Inventory Delta feed from HotWax.",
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
        "name": "jobName",
        "required": false,
        "type": null
      },
      {
        "name": "sinceDate",
        "required": false,
        "type": null
      },
      {
        "name": "skipLastRunTimeUpdate",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "eventTypeEnumId",
        "required": false,
        "type": null
      },
      {
        "name": "facilityTypeId",
        "required": false,
        "type": null
      },
      {
        "name": "productStoreIds",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.ofbiz.InventoryServices.get#InventoryItemVariance",
    "description": "Service to prepare the required parameters for fetching the eligible records for\n            the Inventory Item Variance Feed. The HotWax JSON will be Variance wise.",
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
        "name": "reasonEnumIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "parentFacilityTypeIds",
        "required": false,
        "type": "List"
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
        "name": "jobName",
        "required": false,
        "type": null
      },
      {
        "name": "skipLastRunTimeUpdate",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "daysBefore",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "customParametersMap",
        "required": false,
        "type": "Map"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.ofbiz.InventoryServices.generate#InventoryItemVarianceFeed",
    "description": "Service to generate Inventory Variance Feed.",
    "inParams": [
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
        "name": "reasonEnumIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "parentFacilityTypeIds",
        "required": false,
        "type": "List"
      },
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
        "name": "jobName",
        "required": false,
        "type": null
      },
      {
        "name": "skipLastRunTimeUpdate",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "customParametersMap",
        "required": false,
        "type": "Map"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.ofbiz.InventoryServices.get#InventoryCycleCountVariance",
    "description": "Service to prepare the required parameters for fetching the eligible records for\n            the Inventory Cycle Count Variance Feed. The HotWax JSON will be Variance wise.",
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
        "name": "productStoreIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "inventoryCountImportId",
        "required": false,
        "type": null
      },
      {
        "name": "productId",
        "required": false,
        "type": null
      },
      {
        "name": "statusId",
        "required": false,
        "type": null
      },
      {
        "name": "inventoryCountItemStatusId",
        "required": false,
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
        "name": "jobName",
        "required": false,
        "type": null
      },
      {
        "name": "skipLastRunTimeUpdate",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "daysBefore",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "customParametersMap",
        "required": false,
        "type": "Map"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.ofbiz.InventoryServices.generate#InventoryCycleCountVarianceFeed",
    "description": "Service to generate the Feed for Inventory Cycle Count Variance. The HotWax JSON will be Variance wise.",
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
        "name": "productStoreIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "inventoryCountImportId",
        "required": false,
        "type": null
      },
      {
        "name": "productId",
        "required": false,
        "type": null
      },
      {
        "name": "statusId",
        "required": false,
        "type": null
      },
      {
        "name": "inventoryCountItemStatusId",
        "required": false,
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
        "name": "jobName",
        "required": false,
        "type": null
      },
      {
        "name": "skipLastRunTimeUpdate",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "customParametersMap",
        "required": false,
        "type": "Map"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.ofbiz.InventoryServices.check#BopisInventory",
    "description": "Service to return BOPIS inventory for the products at specific locations.\n            This requires productStoreId, inventoryGroupId (channel), facilityIds and either one of\n            productIds or internalNames.",
    "inParams": [
      {
        "name": "productStoreId",
        "required": true,
        "type": null
      },
      {
        "name": "inventoryGroupId",
        "required": true,
        "type": null
      },
      {
        "name": "productIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "internalNames",
        "required": false,
        "type": "List"
      },
      {
        "name": "facilityIds",
        "required": true,
        "type": "List"
      }
    ],
    "outParams": [
      {
        "name": "resultList",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.ofbiz.InventoryServices.get#BopisInventory",
    "description": "Core Service to return BOPIS inventory for the product at a specific location.\n            This requires productStoreId, inventoryGroupId (channel), productId and facilityId.",
    "inParams": [
      {
        "name": "productStoreId",
        "required": true,
        "type": null
      },
      {
        "name": "inventoryGroupId",
        "required": true,
        "type": null
      },
      {
        "name": "productId",
        "required": true,
        "type": null
      },
      {
        "name": "facilityId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "atp",
        "required": false,
        "type": "BigDecimal"
      },
      {
        "name": "safetyStock",
        "required": false,
        "type": "BigDecimal"
      },
      {
        "name": "computedAtp",
        "required": false,
        "type": "BigDecimal"
      },
      {
        "name": "decisionReason",
        "required": false,
        "type": null
      },
      {
        "name": "decisionReasonDesc",
        "required": false,
        "type": null
      },
      {
        "name": "productId",
        "required": false,
        "type": null
      },
      {
        "name": "facilityId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.ofbiz.InventoryServices.check#ShippingInventory",
    "description": "Service to check product inventory availability at a facility for shipping.\n            Requires parameters: productStoreId, either productIds or internalNames, and optionally inventoryGroupId (channel) or facilityIds.",
    "inParams": [
      {
        "name": "productStoreId",
        "required": true,
        "type": "String"
      },
      {
        "name": "inventoryGroupId",
        "required": false,
        "type": "String"
      },
      {
        "name": "productIds",
        "required": false,
        "type": "Set"
      },
      {
        "name": "internalNames",
        "required": false,
        "type": "Set"
      },
      {
        "name": "facilityIds",
        "required": false,
        "type": "Set"
      }
    ],
    "outParams": [
      {
        "name": "resultList",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.ofbiz.InventoryServices.get#ShippingInventory",
    "description": "This is the Core service to get the shipping inventory of a product at a facility.",
    "inParams": [
      {
        "name": "productStoreId",
        "required": true,
        "type": "String"
      },
      {
        "name": "inventoryGroupId",
        "required": false,
        "type": "String"
      },
      {
        "name": "productId",
        "required": true,
        "type": "String"
      },
      {
        "name": "facilityId",
        "required": true,
        "type": "String"
      }
    ],
    "outParams": [
      {
        "name": "facilityId",
        "required": false,
        "type": "String"
      },
      {
        "name": "atp",
        "required": false,
        "type": "BigDecimal"
      },
      {
        "name": "computedAtp",
        "required": false,
        "type": "BigDecimal"
      },
      {
        "name": "safetyStock",
        "required": false,
        "type": "BigDecimal"
      },
      {
        "name": "facilityOrderCapacity",
        "required": false,
        "type": "BigDecimal"
      },
      {
        "name": "facilityRemainingOrderCapacity",
        "required": false,
        "type": "BigDecimal"
      },
      {
        "name": "decisionReason",
        "required": false,
        "type": "String"
      },
      {
        "name": "decisionReasonDesc",
        "required": false,
        "type": "String"
      }
    ]
  },
  {
    "name": "co.hotwax.ofbiz.SystemMessageServices.consume#HotWaxFeedSystemMessage",
    "description": "Service to consume the System Message that queues the file path to send to the remote system as per the sendServiceName configured in the SystemMessageType.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.ofbiz.SystemMessageServices.send#SystemMessageFileSftp",
    "description": "Send message by dropping a file on a SFTP server for messages of a specific type to a specific remote server.\n\n            Configuration for SFTP server access is on the SystemMessageRemote entity:\n            - sendUrl (hostname; may include a colon separated port number)\n            - username\n            - password OR publicKey/privateKey\n\n            Configuration for path and filename pattern is in the sendPath field on the SystemMessageType entity.\n\n            The remoteMessageId will be used as the filename on the SFTP server if the sendPath expression evaluates to a directory\n            or if it evaluates to a filename (directory does not exist) then that will be the filename on the remote server.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.ofbiz.SystemMessageServices.poll#SystemMessageFileSftp",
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
    "name": "co.hotwax.ofbiz.ShipmentServices.generate#ReturnsShipmentFeed",
    "description": null,
    "inParams": [
      {
        "name": "shipmentId",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentItemSeqId",
        "required": false,
        "type": null
      },
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "systemMessageTypeId",
        "required": true,
        "type": null
      },
      {
        "name": "createdDate",
        "required": false,
        "type": null
      },
      {
        "name": "productStoreIds",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.ofbiz.ShipmentServices.generate#PurchaseOrdersReceiptFeed",
    "description": "Service to generate Purchase Orders Receipt Feed. The HotWax JSON will be order wise\n            with each order containing information about its purchase order items and its receipt\n            details.",
    "inParams": [
      {
        "name": "orderId",
        "required": false,
        "type": null
      },
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "systemMessageTypeId",
        "required": true,
        "type": null
      },
      {
        "name": "productStoreIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "shipmentTypeId",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentStatusId",
        "required": false,
        "type": null
      },
      {
        "name": "sinceReceivedDate",
        "required": false,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.ofbiz.ShipmentServices.generate#ShipmentsReceiptFeed",
    "description": "Service to generate Shipments Receipt Feed. The HotWax JSON will be shipment wise with each\n            shipment containing information about its Shipment items and its receipt details.",
    "inParams": [
      {
        "name": "shipmentId",
        "required": false,
        "type": null
      },
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "systemMessageTypeId",
        "required": true,
        "type": null
      },
      {
        "name": "sinceReceivedDate",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentTypeId",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentStatusId",
        "required": false,
        "type": null
      },
      {
        "name": "productStoreIds",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.ofbiz.JobServices.run#ServiceJob",
    "description": "Run a service job.",
    "inParams": [
      {
        "name": "jobName",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "jobRunId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.ofbiz.JobServices.get#ServiceJobDetail",
    "description": "Get service job detail.",
    "inParams": [
      {
        "name": "jobName",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "jobDetail",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.ofbiz.JobServices.update#ServiceJob",
    "description": "Update a service job.",
    "inParams": [
      {
        "name": "serviceJobParameters",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": [
      {
        "name": "jobName",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.ofbiz.FinancialFeedServices.generate#AppeasementsFinancialFeed",
    "description": null,
    "inParams": [
      {
        "name": "orderId",
        "required": false,
        "type": null
      },
      {
        "name": "returnId",
        "required": false,
        "type": null
      },
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "systemMessageTypeId",
        "required": true,
        "type": null
      },
      {
        "name": "sinceReturnDate",
        "required": false,
        "type": null
      },
      {
        "name": "sinceEntryDate",
        "required": false,
        "type": null
      },
      {
        "name": "productStoreIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "facilityGroupIds",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.ofbiz.FinancialFeedServices.generate#ReturnsFinancialFeedOld",
    "description": "WARNING: This is deprecated, use generate#ReturnsFinancialFeed service to generate Returns Financial Feed.",
    "inParams": [
      {
        "name": "returnId",
        "required": false,
        "type": null
      },
      {
        "name": "orderId",
        "required": false,
        "type": null
      },
      {
        "name": "statusIds",
        "required": false,
        "type": "List"
      },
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
        "name": "sinceDate",
        "required": false,
        "type": null
      },
      {
        "name": "productStoreIds",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.ofbiz.FinancialFeedServices.generate#SalesFinancialFeed",
    "description": null,
    "inParams": [
      {
        "name": "orderId",
        "required": false,
        "type": null
      },
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "systemMessageTypeId",
        "required": true,
        "type": null
      },
      {
        "name": "sinceDate",
        "required": false,
        "type": null
      },
      {
        "name": "productStoreIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "isPhysical",
        "required": false,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.ofbiz.FinancialFeedServices.calculate#OrderTenderAmount",
    "description": "Service to get the tender amount of an Order.\n            The tender amount is (unitPrice * quantity) +  Item level adjustments for all the order items for an order.",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "orderItemSeqIdList",
        "required": true,
        "type": "List"
      },
      {
        "name": "statusId",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "amount",
        "required": false,
        "type": "BigDecimal"
      }
    ]
  },
  {
    "name": "co.hotwax.ofbiz.FinancialFeedServices.calculate#ReturnsTenderAmount",
    "description": "Service to calculate Tender Amount for a Return.\n            Tender Amount is ReturnItemTotal (returnPrice * returnQuantity) + ReturnItemAdjustments for all\n            the given Return Items for a particular Return Status.",
    "inParams": [
      {
        "name": "returnId",
        "required": true,
        "type": null
      },
      {
        "name": "returnItemSeqIdList",
        "required": true,
        "type": "List"
      },
      {
        "name": "statusIds",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": [
      {
        "name": "amount",
        "required": false,
        "type": "BigDecimal"
      }
    ]
  },
  {
    "name": "co.hotwax.ofbiz.FinancialFeedServices.calculate#OrderReturnsTenderAmount",
    "description": null,
    "inParams": [
      {
        "name": "orderId",
        "required": false,
        "type": null
      },
      {
        "name": "statusIds",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": [
      {
        "name": "totalAmount",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.ofbiz.FinancialFeedServices.generate#ReturnsFinancialFeed",
    "description": "Service to generate Returns Financial Feed. The feed will be generated Return Header wise, with each return containing \n            the list of items returned.",
    "inParams": [
      {
        "name": "returnId",
        "required": false,
        "type": null
      },
      {
        "name": "statusIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "orderId",
        "required": false,
        "type": null
      },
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
        "name": "sinceReturnDate",
        "required": false,
        "type": null
      },
      {
        "name": "sinceReturnCompletedDate",
        "required": false,
        "type": null
      },
      {
        "name": "sinceEntryDate",
        "required": false,
        "type": null
      },
      {
        "name": "productStoreIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "returnChannelEnumId",
        "required": false,
        "type": null
      },
      {
        "name": "customParametersMap",
        "required": false,
        "type": "Map"
      },
      {
        "name": "facilityGroupIds",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": []
  }
] as const;
