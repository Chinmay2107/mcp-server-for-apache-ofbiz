// Generated from oms service and rest definitions. Do not edit by hand.
export const restDefs = [
  {
    "method": "GET",
    "path": "oms/orders",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.order.order.OrderHeader",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/orders",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.order.order.OrderHeader",
    "entityOperation": "create",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/orders/shipToStore",
    "serviceName": "co.hotwax.orderledger.order.ShipToStoreServices.get#ShipToStoreOrders",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/orders/{orderId}",
    "serviceName": "co.hotwax.orderledger.order.OrderServices.get#SalesOrder",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "PUT",
    "path": "oms/orders/{orderId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.order.order.OrderHeader",
    "entityOperation": "update",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "DELETE",
    "path": "oms/orders/{orderId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.order.order.OrderHeader",
    "entityOperation": "delete",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/orders/{orderId}/items",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.order.order.OrderItem",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/orders/{orderId}/items",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.order.order.OrderItem",
    "entityOperation": "create",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/orders/{orderId}/items/{orderItemSeqId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.order.order.OrderItem",
    "entityOperation": "one",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "DELETE",
    "path": "oms/orders/{orderId}/items/{orderItemSeqId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.order.order.OrderItem",
    "entityOperation": "delete",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "PUT",
    "path": "oms/orders/{orderId}/items/{orderItemSeqId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.order.order.OrderItem",
    "entityOperation": "update",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/orders/{orderId}/items/{orderItemSeqId}/cancel",
    "serviceName": "co.hotwax.orderledger.order.OrderServices.cancel#SalesOrderItem",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "DELETE",
    "path": "oms/orders/{orderId}/items/{orderItemSeqId}/reservation",
    "serviceName": "co.hotwax.oms.impl.OrderReservationServices.cancel#OrderItemInventoryReservation",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/orders/{orderId}/items/{orderItemSeqId}/reservation",
    "serviceName": "co.hotwax.oms.impl.OrderReservationServices.create#OrderItemInventoryReservation",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/orders/{orderId}/items/{orderItemSeqId}/allocation",
    "serviceName": "co.hotwax.oms.impl.OrderReservationServices.process#OrderItemAllocation",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/orders/{orderId}/items/{orderItemSeqId}/reject",
    "serviceName": "co.hotwax.oms.order.OrderServices.reject#OrderItem",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/orders/{orderId}/items/cancel",
    "serviceName": "co.hotwax.orderledger.order.OrderServices.cancel#SalesOrderItems",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/orders/{orderId}/shipGroups",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.order.order.OrderItemShipGroup",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "PUT",
    "path": "oms/orders/{orderId}/shipGroups/{shipGroupSeqId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.order.order.OrderItemShipGroup",
    "entityOperation": "update",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/orders/{orderId}/allocation",
    "serviceName": "co.hotwax.oms.impl.OrderReservationServices.process#OrderFacilityAllocation",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/orders/{orderId}/reject",
    "serviceName": "co.hotwax.oms.order.OrderServices.reject#OrderItems",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/orders/{orderId}/soft-allocations/reserve-inventory",
    "serviceName": "co.hotwax.oms.impl.OrderReservationServices.reserve#SoftAllocatedInventory",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/orders/{orderId}/facilityChange",
    "serviceName": null,
    "entityName": "co.hotwax.facility.OrderFacilityChange",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/orders/{orderId}/shipToStore",
    "serviceName": "co.hotwax.orderledger.order.ShipToStoreServices.convert#BopisToShipToStore",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/orders/{orderId}/status",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.order.order.OrderStatus",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api / OrderStatus associated with an Order."
  },
  {
    "method": "POST",
    "path": "oms/orders/pickupScheduledNotification",
    "serviceName": "co.hotwax.orderledger.order.email.EmailServices.send#EmailOnOrderEvents",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/orders/pickup",
    "serviceName": "co.hotwax.orderledger.order.OrderServices.get#PickupOrders",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/orders/pickup/{orderId}/notification",
    "serviceName": "co.hotwax.oms.order.OrderNotificationServices.send#BopisOrderReceivedNotification",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/returns",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.order.return.ReturnHeader",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/returns",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.order.return.ReturnHeader",
    "entityOperation": "create",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/productStores",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.store.ProductStore",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api / Deprecated (since maarg 4.4.0): Use admin/productStores"
  },
  {
    "method": "POST",
    "path": "oms/productStores",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.store.ProductStore",
    "entityOperation": "create",
    "description": "OMS REST api / OMS REST api / Deprecated (since maarg 4.4.0): Use admin/productStores"
  },
  {
    "method": "GET",
    "path": "oms/productStores/{productStoreId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.store.ProductStore",
    "entityOperation": "one",
    "description": "OMS REST api / OMS REST api / Deprecated (since maarg 4.4.0): Use admin/productStores"
  },
  {
    "method": "PUT",
    "path": "oms/productStores/{productStoreId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.store.ProductStore",
    "entityOperation": "update",
    "description": "OMS REST api / OMS REST api / Deprecated (since maarg 4.4.0): Use admin/productStores"
  },
  {
    "method": "GET",
    "path": "oms/productStores/{productStoreId}/settings",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.store.ProductStoreSetting",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api / Deprecated (since maarg 4.4.0): Use admin/productStores / Deprecated (since maarg 4.4.0): Use admin/productStores/${productStoreId}/settings"
  },
  {
    "method": "POST",
    "path": "oms/productStores/{productStoreId}/settings",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.store.ProductStoreSetting",
    "entityOperation": "store",
    "description": "OMS REST api / OMS REST api / Deprecated (since maarg 4.4.0): Use admin/productStores / Deprecated (since maarg 4.4.0): Use admin/productStores/${productStoreId}/settings"
  },
  {
    "method": "GET",
    "path": "oms/productStores/{productStoreId}/shipmentMethods",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.store.ProductStoreShipmentMethDetail",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api / Deprecated (since maarg 4.4.0): Use admin/productStores"
  },
  {
    "method": "POST",
    "path": "oms/productStores/{productStoreId}/shipmentMethods",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.store.ProductStoreShipmentMeth",
    "entityOperation": "create",
    "description": "OMS REST api / OMS REST api / Deprecated (since maarg 4.4.0): Use admin/productStores"
  },
  {
    "method": "PUT",
    "path": "oms/productStores/{productStoreId}/shipmentMethods",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.store.ProductStoreShipmentMeth",
    "entityOperation": "update",
    "description": "OMS REST api / OMS REST api / Deprecated (since maarg 4.4.0): Use admin/productStores"
  },
  {
    "method": "DELETE",
    "path": "oms/productStores/{productStoreId}/shipmentMethods",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.store.ProductStoreShipmentMeth",
    "entityOperation": "delete",
    "description": "OMS REST api / OMS REST api / Deprecated (since maarg 4.4.0): Use admin/productStores"
  },
  {
    "method": "GET",
    "path": "oms/productStores/{productStoreId}/facilities",
    "serviceName": null,
    "entityName": "co.hotwax.product.store.ProductStoreFacilityDetail",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api / Deprecated (since maarg 4.4.0): Use admin/productStores"
  },
  {
    "method": "POST",
    "path": "oms/productStores/{productStoreId}/facilities",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.store.ProductStoreFacility",
    "entityOperation": "store",
    "description": "OMS REST api / OMS REST api / Deprecated (since maarg 4.4.0): Use admin/productStores"
  },
  {
    "method": "GET",
    "path": "oms/productStores/{productStoreId}/facilities/counts",
    "serviceName": null,
    "entityName": "co.hotwax.product.store.ProductStoreFacilityCount",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api / Deprecated (since maarg 4.4.0): Use admin/productStores"
  },
  {
    "method": "GET",
    "path": "oms/productStores/{productStoreId}/facilityGroups",
    "serviceName": null,
    "entityName": "co.hotwax.facility.ProductStoreFacilityGroup",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api / Deprecated (since maarg 4.4.0): Use admin/productStores"
  },
  {
    "method": "POST",
    "path": "oms/productStores/{productStoreId}/facilityGroups",
    "serviceName": null,
    "entityName": "co.hotwax.facility.ProductStoreFacilityGroup",
    "entityOperation": "store",
    "description": "OMS REST api / OMS REST api / Deprecated (since maarg 4.4.0): Use admin/productStores"
  },
  {
    "method": "GET",
    "path": "oms/productStores/{productStoreId}/facilityGroups/counts",
    "serviceName": null,
    "entityName": "co.hotwax.facility.ProductStoreFacilityGroup",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api / Deprecated (since maarg 4.4.0): Use admin/productStores"
  },
  {
    "method": "GET",
    "path": "oms/productStores/shipmentMethods/counts",
    "serviceName": null,
    "entityName": "co.hotwax.product.store.ProductStoreShipmentMethCount",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api / Deprecated (since maarg 4.4.0): Use admin/productStores"
  },
  {
    "method": "GET",
    "path": "oms/groupProductStores",
    "serviceName": null,
    "entityName": "co.hotwax.facility.ProductStoreFacilityGroup",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api / ProductStores associated with facility group"
  },
  {
    "method": "GET",
    "path": "oms/facilities",
    "serviceName": null,
    "entityName": "co.hotwax.facility.FacilityAndType",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/facilities",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.Facility",
    "entityOperation": "create",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/facilities/{facilityId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.Facility",
    "entityOperation": "one",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "PUT",
    "path": "oms/facilities/{facilityId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.Facility",
    "entityOperation": "update",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "DELETE",
    "path": "oms/facilities/{facilityId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.Facility",
    "entityOperation": "delete",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/facilities/{facilityId}/locations",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.FacilityLocation",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/facilities/{facilityId}/locations",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.FacilityLocation",
    "entityOperation": "store",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/facilities/{facilityId}/identifications",
    "serviceName": null,
    "entityName": "co.hotwax.facility.FacilityIdentification",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/facilities/{facilityId}/identifications",
    "serviceName": null,
    "entityName": "co.hotwax.facility.FacilityIdentification",
    "entityOperation": "store",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/facilities/{facilityId}/groups",
    "serviceName": null,
    "entityName": "co.hotwax.facility.FacilityGroupAndMember",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/facilities/{facilityId}/groups",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.FacilityGroupMember",
    "entityOperation": "store",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/facilities/{facilityId}/productStores",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.store.ProductStoreFacility",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/facilities/{facilityId}/productStores",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.store.ProductStoreFacility",
    "entityOperation": "store",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/facilities/{facilityId}/parties",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.FacilityPartyNameDetail",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/facilities/{facilityId}/parties",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.FacilityParty",
    "entityOperation": "create",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "PUT",
    "path": "oms/facilities/{facilityId}/parties",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.FacilityParty",
    "entityOperation": "update",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "DELETE",
    "path": "oms/facilities/{facilityId}/parties",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.FacilityParty",
    "entityOperation": "delete",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/facilities/{facilityId}/calendars",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.FacilityCalendar",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/facilities/{facilityId}/calendars",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.FacilityCalendar",
    "entityOperation": "store",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/facilities/identifications",
    "serviceName": null,
    "entityName": "co.hotwax.facility.FacilityIdentification",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/facilities/facilityOrderCounts",
    "serviceName": null,
    "entityName": "co.hotwax.facility.FacilityOrderCount",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api / Facility order count"
  },
  {
    "method": "GET",
    "path": "oms/facilityContactMechs",
    "serviceName": "co.hotwax.oms.contact.ContactMechServices.get#FacilityContactMechs",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/facilityContactMechs/facilityPhone",
    "serviceName": "co.hotwax.oms.contact.ContactMechServices.create#FacilityPhone",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "PUT",
    "path": "oms/facilityContactMechs/facilityPhone",
    "serviceName": "co.hotwax.oms.contact.ContactMechServices.update#FacilityPhone",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/facilityContactMechs/facilityAddress",
    "serviceName": "co.hotwax.oms.contact.ContactMechServices.create#FacilityAddress",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "PUT",
    "path": "oms/facilityContactMechs/facilityAddress",
    "serviceName": "co.hotwax.oms.contact.ContactMechServices.update#FacilityAddress",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/facilityContactMechs/facilityEmail",
    "serviceName": "co.hotwax.oms.contact.ContactMechServices.create#FacilityEmail",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "PUT",
    "path": "oms/facilityContactMechs/facilityEmail",
    "serviceName": "co.hotwax.oms.contact.ContactMechServices.update#FacilityEmail",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/facilityGroups",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.FacilityGroup",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api / Get the facility groups"
  },
  {
    "method": "POST",
    "path": "oms/facilityGroups",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.FacilityGroup",
    "entityOperation": "create",
    "description": "OMS REST api / OMS REST api / Get the facility groups"
  },
  {
    "method": "GET",
    "path": "oms/facilityGroups/{facilityGroupId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.FacilityGroup",
    "entityOperation": "one",
    "description": "OMS REST api / OMS REST api / Get the facility groups"
  },
  {
    "method": "PUT",
    "path": "oms/facilityGroups/{facilityGroupId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.FacilityGroup",
    "entityOperation": "update",
    "description": "OMS REST api / OMS REST api / Get the facility groups"
  },
  {
    "method": "DELETE",
    "path": "oms/facilityGroups/{facilityGroupId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.FacilityGroup",
    "entityOperation": "delete",
    "description": "OMS REST api / OMS REST api / Get the facility groups"
  },
  {
    "method": "GET",
    "path": "oms/groupFacilities",
    "serviceName": null,
    "entityName": "co.hotwax.facility.FacilityGroupAndMember",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api / Facilities associated with facility group"
  },
  {
    "method": "GET",
    "path": "oms/shopifyShops/shops",
    "serviceName": null,
    "entityName": "co.hotwax.shopify.ShopifyShop",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api / Get the Shopify Shops details "
  },
  {
    "method": "POST",
    "path": "oms/shopifyShops/shops",
    "serviceName": null,
    "entityName": "co.hotwax.shopify.ShopifyShop",
    "entityOperation": "create",
    "description": "OMS REST api / OMS REST api / Get the Shopify Shops details "
  },
  {
    "method": "GET",
    "path": "oms/shopifyShops/shops/{shopId}",
    "serviceName": null,
    "entityName": "co.hotwax.shopify.ShopifyShop",
    "entityOperation": "one",
    "description": "OMS REST api / OMS REST api / Get the Shopify Shops details "
  },
  {
    "method": "PUT",
    "path": "oms/shopifyShops/shops/{shopId}",
    "serviceName": null,
    "entityName": "co.hotwax.shopify.ShopifyShop",
    "entityOperation": "update",
    "description": "OMS REST api / OMS REST api / Get the Shopify Shops details "
  },
  {
    "method": "GET",
    "path": "oms/shopifyShops/locations",
    "serviceName": null,
    "entityName": "co.hotwax.shopify.ShopifyShopLocation",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api / Get the Shopify Shops details "
  },
  {
    "method": "POST",
    "path": "oms/shopifyShops/locations",
    "serviceName": null,
    "entityName": "co.hotwax.shopify.ShopifyShopLocation",
    "entityOperation": "store",
    "description": "OMS REST api / OMS REST api / Get the Shopify Shops details "
  },
  {
    "method": "GET",
    "path": "oms/shopifyShops/carrierShipments",
    "serviceName": null,
    "entityName": "co.hotwax.shopify.ShopifyShopCarrierShipment",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api / Get the Shopify Shops details "
  },
  {
    "method": "POST",
    "path": "oms/shopifyShops/carrierShipments",
    "serviceName": null,
    "entityName": "co.hotwax.shopify.ShopifyShopCarrierShipment",
    "entityOperation": "create",
    "description": "OMS REST api / OMS REST api / Get the Shopify Shops details "
  },
  {
    "method": "GET",
    "path": "oms/shopifyShops/mappingTypes",
    "serviceName": null,
    "entityName": "moqui.basic.Enumeration",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api / Get the Shopify Shops details "
  },
  {
    "method": "POST",
    "path": "oms/shopifyShops/mappingTypes",
    "serviceName": null,
    "entityName": "moqui.basic.Enumeration",
    "entityOperation": "store",
    "description": "OMS REST api / OMS REST api / Get the Shopify Shops details "
  },
  {
    "method": "GET",
    "path": "oms/shopifyShops/typeMappings",
    "serviceName": null,
    "entityName": "co.hotwax.shopify.ShopifyShopTypeMapping",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api / Get the Shopify Shops details "
  },
  {
    "method": "POST",
    "path": "oms/shopifyShops/typeMappings",
    "serviceName": null,
    "entityName": "co.hotwax.shopify.ShopifyShopTypeMapping",
    "entityOperation": "store",
    "description": "OMS REST api / OMS REST api / Get the Shopify Shops details "
  },
  {
    "method": "GET",
    "path": "oms/ShopFacilityMappings",
    "serviceName": null,
    "entityName": "co.hotwax.shopify.ShopifyShopLocationView",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/parties",
    "serviceName": null,
    "entityName": "co.hotwax.party.party.PartyNameDetail",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/parties",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.party.party.Party",
    "entityOperation": "create",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/parties/{partyId}",
    "serviceName": null,
    "entityName": "co.hotwax.party.party.PartyNameDetail",
    "entityOperation": "one",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "DELETE",
    "path": "oms/parties/{partyId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.party.party.Party",
    "entityOperation": "delete",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "PUT",
    "path": "oms/parties/{partyId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.party.party.Party",
    "entityOperation": "update",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/parties/{partyId}/partyGroup",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.party.party.PartyGroup",
    "entityOperation": "create",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "DELETE",
    "path": "oms/parties/{partyId}/partyGroup/{partyId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.party.party.PartyGroup",
    "entityOperation": "delete",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/partyContactMechs",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.party.party.PartyContactMechDetails",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/shippingGateways/carrierParties",
    "serviceName": null,
    "entityName": "co.hotwax.party.party.PartyNameAndRoleDetail",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/shippingGateways/carrierParties",
    "serviceName": "co.hotwax.oms.carrier.CarrierServices.create#Carrier",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/shippingGateways/carrierParties/{partyId}/facilities",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.FacilityPartyNameDetail",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/shippingGateways/carrierParties/{partyId}/productStoreShipmentMethods",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.store.ProductStoreShipmentMethDetail",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/shippingGateways/carrierParties/{partyId}/shipmentMethods",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.shipment.shipment.CarrierShipmentMethod",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/shippingGateways/shipmentMethodTypes",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.shipment.shipment.ShipmentMethodType",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/shippingGateways/shipmentMethodTypes",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.shipment.shipment.ShipmentMethodType",
    "entityOperation": "create",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "PUT",
    "path": "oms/shippingGateways/shipmentMethodTypes/{shipmentMethodTypeId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.shipment.shipment.ShipmentMethodType",
    "entityOperation": "update",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "DELETE",
    "path": "oms/shippingGateways/shipmentMethodTypes/{shipmentMethodTypeId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.shipment.shipment.ShipmentMethodType",
    "entityOperation": "delete",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/shippingGateways/carrierShipmentMethods",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.shipment.shipment.CarrierShipmentMethod",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/shippingGateways/carrierShipmentMethods",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.shipment.shipment.CarrierShipmentMethod",
    "entityOperation": "create",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "DELETE",
    "path": "oms/shippingGateways/carrierShipmentMethods",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.shipment.shipment.CarrierShipmentMethod",
    "entityOperation": "delete",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "PUT",
    "path": "oms/shippingGateways/carrierShipmentMethods",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.shipment.shipment.CarrierShipmentMethod",
    "entityOperation": "store",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/shippingGateways/carrierShipmentMethods/counts",
    "serviceName": null,
    "entityName": "co.hotwax.shipment.CarrierShipmentMethodCount",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/shippingGateways/shipmentBoxTypes",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.shipment.shipment.ShipmentBoxType",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/shippingGateways/shipmentBoxTypes",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.shipment.shipment.ShipmentBoxType",
    "entityOperation": "create",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/shippingGateways/orderAdjustmentTypes",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.order.order.OrderAdjustmentType",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/shippingGateways/orderAdjustmentTypes/{orderAdjustmentTypeId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.order.order.OrderAdjustmentType",
    "entityOperation": "one",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/shippingGateways/carrierShipmentBoxTypes",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.shipment.shipment.CarrierShipmentBoxType",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/shippingGateways/carrierShipmentBoxTypes",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.shipment.shipment.CarrierShipmentBoxType",
    "entityOperation": "create",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/shippingGateways/shopifyShopCarrierShipments",
    "serviceName": null,
    "entityName": "co.hotwax.shopify.ShopifyShopCarrierShipment",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/shippingGateways/shopifyShopCarrierShipments",
    "serviceName": null,
    "entityName": "co.hotwax.shopify.ShopifyShopCarrierShipment",
    "entityOperation": "create",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/paymentMethodTypes",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.accounting.payment.PaymentMethodType",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/statuses",
    "serviceName": null,
    "entityName": "co.hotwax.common.status.StatusItemAndType",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api / Get the status items"
  },
  {
    "method": "GET",
    "path": "oms/products",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.product.Product",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/products/{productId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.product.Product",
    "entityOperation": "one",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/products/{productId}/variants",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.product.ProductAssoc",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/products/averageCosts",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.accounting.ledger.ProductAverageCost",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/goodIdentificationTypes",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.product.GoodIdentificationType",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/systemMessageRemotes",
    "serviceName": null,
    "entityName": "moqui.service.message.SystemMessageRemote",
    "entityOperation": "list",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/systemMessageRemotes",
    "serviceName": null,
    "entityName": "moqui.service.message.SystemMessageRemote",
    "entityOperation": "create",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "PUT",
    "path": "oms/systemMessageRemotes/{systemMessageRemote}",
    "serviceName": null,
    "entityName": "moqui.service.message.SystemMessageRemote",
    "entityOperation": "update",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "DELETE",
    "path": "oms/systemMessageRemotes/{systemMessageRemote}",
    "serviceName": null,
    "entityName": "moqui.service.message.SystemMessageRemote",
    "entityOperation": "delete",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/transferOrders",
    "serviceName": "co.hotwax.orderledger.order.TransferOrderServices.get#TransferOrders",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/transferOrders",
    "serviceName": "co.hotwax.orderledger.order.TransferOrderServices.create#TransferOrder",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/transferOrders/{orderId}",
    "serviceName": "co.hotwax.orderledger.order.TransferOrderServices.get#TransferOrder",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/transferOrders/{orderId}/approve",
    "serviceName": "co.hotwax.orderledger.order.TransferOrderServices.approve#StoreFulfillTransferOrder",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api / Approve Store Fulfill Transfer Order"
  },
  {
    "method": "POST",
    "path": "oms/transferOrders/{orderId}/cancel",
    "serviceName": "co.hotwax.orderledger.order.TransferOrderServices.cancel#TransferOrder",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/transferOrders/{orderId}/approveWhFulfill",
    "serviceName": "co.hotwax.orderledger.order.TransferOrderServices.approve#WhFulfillTransferOrder",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api / Approve WH Fulfill Transfer Order"
  },
  {
    "method": "GET",
    "path": "oms/transferOrders/grouped",
    "serviceName": "co.hotwax.orderledger.order.TransferOrderServices.get#TransferOrderGroups",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api / Get Transfer Orders based on grouping, filters and sorting."
  },
  {
    "method": "GET",
    "path": "oms/transferOrders/items",
    "serviceName": "co.hotwax.orderledger.order.TransferOrderServices.get#TransferOrderItems",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api / Get Transfer Order Item details based on grouping, filtering and sorting criteria."
  },
  {
    "method": "PUT",
    "path": "oms/transferOrders/orderItem",
    "serviceName": "co.hotwax.orderledger.order.TransferOrderServices.update#TransferOrderItem",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/transferOrders/orderItem",
    "serviceName": "co.hotwax.orderledger.order.TransferOrderServices.add#TransferOrderItem",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/entityData",
    "serviceName": "co.hotwax.oms.common.CommonServices.get#EntityData",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/dataDocumentView",
    "serviceName": "co.hotwax.oms.common.CommonServices.get#DataDocumentView",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/productVariant",
    "serviceName": "co.hotwax.orderledger.product.ProductServices.create#ProductVariant",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "PUT",
    "path": "oms/productVariant",
    "serviceName": "co.hotwax.orderledger.product.ProductServices.update#ProductVariant",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "oms/communicationEvents",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.party.communication.CommunicationEvent",
    "entityOperation": "create",
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "GET",
    "path": "oms/getProductOnlineAtp",
    "serviceName": "co.hotwax.oms.product.InventoryServices.get#ProductOnlineAtp",
    "entityName": null,
    "entityOperation": null,
    "description": "OMS REST api / OMS REST api"
  },
  {
    "method": "POST",
    "path": "available-to-promise/login",
    "serviceName": "co.hotwax.auth.AuthServices.login#User",
    "entityName": null,
    "entityOperation": null,
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API / Deprecated (since maarg 4.4.0): Use admin/login"
  },
  {
    "method": "GET",
    "path": "available-to-promise/user/profile",
    "serviceName": "co.hotwax.util.UserServices.getUserProfile",
    "entityName": null,
    "entityOperation": null,
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API / Deprecated (since maarg 4.4.0): Use admin/user / Deprecated (since maarg 4.4.0): Use admin/user/profile"
  },
  {
    "method": "GET",
    "path": "available-to-promise/user/getAvailableTimeZones",
    "serviceName": "co.hotwax.util.UtilityServices.get#AvailableTimeZones",
    "entityName": null,
    "entityOperation": null,
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API / Deprecated (since maarg 4.4.0): Use admin/user / Deprecated (since maarg 4.4.0): Use admin/user/getAvailableTimeZones"
  },
  {
    "method": "GET",
    "path": "available-to-promise/user/productStore",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.store.ProductStore",
    "entityOperation": "list",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API / Deprecated (since maarg 4.4.0): Use admin/user / Deprecated (since maarg 4.4.0): Use admin/user/productStore"
  },
  {
    "method": "GET",
    "path": "available-to-promise/productStores/{productStoreId}/facilityGroups",
    "serviceName": null,
    "entityName": "co.hotwax.facility.ProductStoreAndFacilityGroup",
    "entityOperation": "list",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API / Deprecated (since maarg 4.4.0): Use admin/productStores / Deprecated (since maarg 4.4.0): Use admin/productStores/${productStoreId}/facilityGroups"
  },
  {
    "method": "POST",
    "path": "available-to-promise/productStores/{productStoreId}/facilityGroups/{facilityGroupId}/association",
    "serviceName": null,
    "entityName": "co.hotwax.facility.ProductStoreFacilityGroup",
    "entityOperation": "store",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API / Deprecated (since maarg 4.4.0): Use admin/productStores / Deprecated (since maarg 4.4.0): Use admin/productStores/${productStoreId}/facilityGroups"
  },
  {
    "method": "GET",
    "path": "available-to-promise/productStores/{productStoreId}/facilities",
    "serviceName": null,
    "entityName": "co.hotwax.product.store.ProductStoreFacilityDetail",
    "entityOperation": "list",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API / Deprecated (since maarg 4.4.0): Use admin/productStores / Deprecated (since maarg 4.4.0): Use admin/productStores/${productStoreId}/facilities"
  },
  {
    "method": "POST",
    "path": "available-to-promise/productStores/{productStoreId}/facilities/{facilityId}/association",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.store.ProductStoreFacility",
    "entityOperation": "store",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API / Deprecated (since maarg 4.4.0): Use admin/productStores / Deprecated (since maarg 4.4.0): Use admin/productStores/${productStoreId}/facilities"
  },
  {
    "method": "GET",
    "path": "available-to-promise/shopifyShops",
    "serviceName": null,
    "entityName": "co.hotwax.shopify.ShopifyShopAndConfig",
    "entityOperation": "list",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API / Deprecated (since maarg 4.4.0): Use admin/shopifyShops"
  },
  {
    "method": "GET",
    "path": "available-to-promise/status",
    "serviceName": null,
    "entityName": "co.hotwax.common.status.StatusItemAndType",
    "entityOperation": "list",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API / Deprecated (since maarg 4.4.0): Use admin/status"
  },
  {
    "method": "GET",
    "path": "available-to-promise/enums",
    "serviceName": null,
    "entityName": "moqui.basic.EnumerationAndType",
    "entityOperation": "list",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API / Deprecated (since maarg 4.4.0): Use admin/enums"
  },
  {
    "method": "GET",
    "path": "available-to-promise/enums/{enumId}",
    "serviceName": null,
    "entityName": "moqui.basic.EnumerationAndType",
    "entityOperation": "one",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API / Deprecated (since maarg 4.4.0): Use admin/enums"
  },
  {
    "method": "POST",
    "path": "available-to-promise/facilities",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.Facility",
    "entityOperation": "create",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API / Deprecated (since maarg 4.4.0): Use admin/facilities"
  },
  {
    "method": "GET",
    "path": "available-to-promise/facilities",
    "serviceName": null,
    "entityName": "co.hotwax.facility.FacilityAndType",
    "entityOperation": "list",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API / Deprecated (since maarg 4.4.0): Use admin/facilities"
  },
  {
    "method": "PUT",
    "path": "available-to-promise/facilities/{facilityId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.Facility",
    "entityOperation": "update",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API / Deprecated (since maarg 4.4.0): Use admin/facilities"
  },
  {
    "method": "GET",
    "path": "available-to-promise/facilities/{facilityId}",
    "serviceName": null,
    "entityName": "co.hotwax.facility.FacilityAndType",
    "entityOperation": "one",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API / Deprecated (since maarg 4.4.0): Use admin/facilities"
  },
  {
    "method": "GET",
    "path": "available-to-promise/facilities/orderCount",
    "serviceName": null,
    "entityName": "co.hotwax.facility.FacilityOrderCount",
    "entityOperation": "list",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API / Deprecated (since maarg 4.4.0): Use admin/facilities / Deprecated (since maarg 4.4.0): Use admin/facilities/orderCount"
  },
  {
    "method": "POST",
    "path": "available-to-promise/facilityGroups",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.FacilityGroup",
    "entityOperation": "create",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API / Deprecated (since maarg 4.4.0): Use admin/facilityGroups"
  },
  {
    "method": "GET",
    "path": "available-to-promise/facilityGroups",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.FacilityGroup",
    "entityOperation": "list",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API / Deprecated (since maarg 4.4.0): Use admin/facilityGroups"
  },
  {
    "method": "GET",
    "path": "available-to-promise/facilityGroups/{facilityGroupId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.FacilityGroup",
    "entityOperation": "one",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API / Deprecated (since maarg 4.4.0): Use admin/facilityGroups"
  },
  {
    "method": "PUT",
    "path": "available-to-promise/facilityGroups/{facilityGroupId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.FacilityGroup",
    "entityOperation": "update",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API / Deprecated (since maarg 4.4.0): Use admin/facilityGroups"
  },
  {
    "method": "GET",
    "path": "available-to-promise/facilityGroups/{facilityGroupId}/facilities",
    "serviceName": null,
    "entityName": "co.hotwax.facility.FacilityGroupAndMember",
    "entityOperation": "list",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API / Deprecated (since maarg 4.4.0): Use admin/facilityGroups"
  },
  {
    "method": "POST",
    "path": "available-to-promise/facilityGroups/{facilityGroupId}/facilities/{facilityId}/association",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.FacilityGroupMember",
    "entityOperation": "store",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API / Deprecated (since maarg 4.4.0): Use admin/facilityGroups"
  },
  {
    "method": "GET",
    "path": "available-to-promise/solrFacets",
    "serviceName": "co.hotwax.search.SearchServices.autoComplete#SolrFacet",
    "entityName": null,
    "entityOperation": null,
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API"
  },
  {
    "method": "GET",
    "path": "available-to-promise/checkOmsConnection",
    "serviceName": "co.hotwax.util.UtilityServices.check#OmsConnection",
    "entityName": null,
    "entityOperation": null,
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API / Deprecated (since maarg 4.4.0): Use admin/oms/healthCheck"
  },
  {
    "method": "GET",
    "path": "available-to-promise/serviceJobRuns/{jobName}",
    "serviceName": null,
    "entityName": "moqui.service.job.ServiceJobRun",
    "entityOperation": "list",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API / Deprecated (since maarg 4.4.0): Use admin/serviceJobs"
  },
  {
    "method": "GET",
    "path": "available-to-promise/serviceJobRuns/{jobName}/{jobRunId}",
    "serviceName": null,
    "entityName": "moqui.service.job.ServiceJobRun",
    "entityOperation": "one",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API / Deprecated (since maarg 4.4.0): Use admin/serviceJobs"
  },
  {
    "method": "GET",
    "path": "available-to-promise/serviceJobRuns/{jobName}/activeJobRun",
    "serviceName": null,
    "entityName": "moqui.service.job.ServiceJobRunLock",
    "entityOperation": "one",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API / Deprecated (since maarg 4.4.0): Use admin/serviceJobs / Deprecated (since maarg 4.4.0): Use admin/serviceJobRuns/${jobName}/runs/activeJobRun"
  },
  {
    "method": "POST",
    "path": "available-to-promise/ruleGroups",
    "serviceName": null,
    "entityName": "co.hotwax.rule.RuleGroup",
    "entityOperation": "store",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API"
  },
  {
    "method": "GET",
    "path": "available-to-promise/ruleGroups",
    "serviceName": null,
    "entityName": "co.hotwax.rule.RuleGroup",
    "entityOperation": "list",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API"
  },
  {
    "method": "GET",
    "path": "available-to-promise/ruleGroups/{ruleGroupId}",
    "serviceName": null,
    "entityName": "co.hotwax.rule.RuleGroup",
    "entityOperation": "one",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API"
  },
  {
    "method": "POST",
    "path": "available-to-promise/ruleGroups/{ruleGroupId}",
    "serviceName": null,
    "entityName": "co.hotwax.rule.RuleGroup",
    "entityOperation": "store",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API"
  },
  {
    "method": "GET",
    "path": "available-to-promise/ruleGroups/{ruleGroupId}/rules",
    "serviceName": null,
    "entityName": "co.hotwax.rule.DecisionRule",
    "entityOperation": "list",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API"
  },
  {
    "method": "POST",
    "path": "available-to-promise/ruleGroups/{ruleGroupId}/runNow",
    "serviceName": "co.hotwax.rule.DecisionRuleServices.scheduleNow#RuleGroup",
    "entityName": null,
    "entityOperation": null,
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API"
  },
  {
    "method": "GET",
    "path": "available-to-promise/ruleGroups/{ruleGroupId}/schedule",
    "serviceName": "co.hotwax.rule.DecisionRuleServices.get#RuleGroupSchedule",
    "entityName": null,
    "entityOperation": null,
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API"
  },
  {
    "method": "POST",
    "path": "available-to-promise/ruleGroups/{ruleGroupId}/schedule",
    "serviceName": "co.hotwax.rule.DecisionRuleServices.store#RuleGroupSchedule",
    "entityName": null,
    "entityOperation": null,
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API"
  },
  {
    "method": "GET",
    "path": "available-to-promise/ruleGroups/{ruleGroupId}/ruleGroupRuns",
    "serviceName": null,
    "entityName": "co.hotwax.rule.RuleGroupRun",
    "entityOperation": "list",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API"
  },
  {
    "method": "POST",
    "path": "available-to-promise/decisionRules",
    "serviceName": null,
    "entityName": "co.hotwax.rule.DecisionRule",
    "entityOperation": "store",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API"
  },
  {
    "method": "GET",
    "path": "available-to-promise/decisionRules",
    "serviceName": null,
    "entityName": "co.hotwax.rule.DecisionRule",
    "entityOperation": "list",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API"
  },
  {
    "method": "GET",
    "path": "available-to-promise/decisionRules/{ruleId}",
    "serviceName": null,
    "entityName": "co.hotwax.rule.DecisionRule",
    "entityOperation": "one",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API"
  },
  {
    "method": "POST",
    "path": "available-to-promise/decisionRules/{ruleId}",
    "serviceName": null,
    "entityName": "co.hotwax.rule.DecisionRule",
    "entityOperation": "store",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API"
  },
  {
    "method": "DELETE",
    "path": "available-to-promise/decisionRules/{ruleId}/conditions",
    "serviceName": null,
    "entityName": "co.hotwax.rule.RuleCondition",
    "entityOperation": "delete",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API"
  },
  {
    "method": "DELETE",
    "path": "available-to-promise/decisionRules/{ruleId}/actions",
    "serviceName": null,
    "entityName": "co.hotwax.rule.RuleAction",
    "entityOperation": "delete",
    "description": "Commerce Available to Promise REST API / Commerce Available to Promise REST API"
  }
] as const;
export const serviceDefs = [
  {
    "name": "co.hotwax.oms.impl.OrderReservationServices.create#OrderItemInventoryReservation",
    "description": "This service creates an InventoryItemDetail record only for the specified order and item with the given quantity at the specified facility.\n            It also creates OrderItemShipGrpInvRes records but does not perform any additional inventory adjustments or processing.\n\n            Additionally, this service handles marketing package item reservations. In the case of a marketing package,\n            the system creates reservation records for both the package and its components.\n            The component quantity is determined by multiplying the reservation quantity with the component\u2019s required quantity,\n            and the corresponding OrderItemShipGrpInvRes records are created accordingly.",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "orderItemSeqId",
        "required": true,
        "type": null
      },
      {
        "name": "quantity",
        "required": true,
        "type": "BigDecimal"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.oms.impl.OrderReservationServices.cancel#OrderItemInventoryReservation",
    "description": "This service cancels inventory reservations for an order item.\n            It handles both finished goods and marketing package items.\n\n            For finished goods: Deletes the OrderItemShipGrpInvRes records. Increases the available-to-promise (ATP) inventory accordingly.\n            For marketing packages: Deletes the OrderItemShipGrpInvRes records for both the package and its components. Increases the ATP inventory for the respective inventory items.",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "orderItemSeqId",
        "required": true,
        "type": null
      },
      {
        "name": "cancelQuantity",
        "required": true,
        "type": "BigDecimal"
      }
    ],
    "outParams": [
      {
        "name": "cancelledReservations",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.oms.impl.OrderReservationServices.increase#FacilityOrderCount",
    "description": "This service increases the order count for a specific facility on a given date.\n            It either updates an existing record for the facility's order count or creates a new record if none exists for the current date.",
    "inParams": [
      {
        "name": "facilityId",
        "required": true,
        "type": null
      },
      {
        "name": "count",
        "required": false,
        "type": "Long"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.oms.impl.OrderReservationServices.process#OrderFacilityAllocation",
    "description": null,
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "facilityAllocation",
        "required": true,
        "type": "List"
      }
    ],
    "outParams": [
      {
        "name": "allocatedFacilityList",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.oms.impl.OrderReservationServices.process#OrderItemAllocation",
    "description": null,
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "orderItemSeqId",
        "required": true,
        "type": null
      },
      {
        "name": "quantity",
        "required": false,
        "type": "BigDecimal"
      },
      {
        "name": "facilityId",
        "required": true,
        "type": null
      },
      {
        "name": "autoCancelDate",
        "required": false,
        "type": "Timestamp"
      },
      {
        "name": "clearAutoCancelDate",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "toShipGroupSeqId",
        "required": false,
        "type": null
      },
      {
        "name": "orderFacilityChange",
        "required": false,
        "type": "Map"
      }
    ],
    "outParams": [
      {
        "name": "allocatedShipGroupSeqId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.oms.impl.OrderReservationServices.reserve#SoftAllocatedInventory",
    "description": null,
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.oms.impl.FulfillmentOrderServices.create#FulfillmentOrderIssuance",
    "description": null,
    "inParams": [
      {
        "name": "payload",
        "required": true,
        "type": "Map"
      }
    ],
    "outParams": [
      {
        "name": "issuedOrderItems",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.oms.impl.FulfillmentOrderServices.process#OrderItemFacilityChange",
    "description": null,
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "orderItemSeqId",
        "required": true,
        "type": null
      },
      {
        "name": "facilityId",
        "required": true,
        "type": null
      },
      {
        "name": "quantity",
        "required": false,
        "type": "BigDecimal"
      },
      {
        "name": "changeReasonEnumId",
        "required": false,
        "type": null
      },
      {
        "name": "comments",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "shipGroupSeqId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.oms.order.OrderServices.get#OrderItemSalesTaxTotal",
    "description": "Get the sales tax total for an order item",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "orderItemSeqId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "itemTaxTotal",
        "required": true,
        "type": "BigDecimal"
      }
    ]
  },
  {
    "name": "co.hotwax.oms.order.OrderServices.change#OrderItemStatus",
    "description": "Change the status of a sales order item",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "orderItemSeqId",
        "required": true,
        "type": null
      },
      {
        "name": "statusId",
        "required": true,
        "type": null
      },
      {
        "name": "changeReason",
        "required": false,
        "type": null
      },
      {
        "name": "statusDateTime",
        "required": false,
        "type": null
      },
      {
        "name": "checkCancelCompleteOrder",
        "required": false,
        "type": "Boolean"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.oms.order.OrderServices.checkCancelComplete#Order",
    "description": "This service checks if we need to completely cancel or complete a sales order.",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "changeReason",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "oldStatusId",
        "required": false,
        "type": null
      },
      {
        "name": "statusChanged",
        "required": false,
        "type": "Boolean"
      }
    ]
  },
  {
    "name": "co.hotwax.oms.order.OrderServices.change#OrderStatus",
    "description": "This service validates and then changes the status of a sales order",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "statusId",
        "required": true,
        "type": null
      },
      {
        "name": "changeReason",
        "required": false,
        "type": null
      },
      {
        "name": "setItemStatus",
        "required": false,
        "type": "Boolean"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.oms.order.OrderServices.find#OrderItemShipGroup",
    "description": null,
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "facilityId",
        "required": true,
        "type": null
      },
      {
        "name": "shipmentMethodTypeId",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "shipGroupSeqId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.oms.order.OrderServices.reject#OrderItems",
    "description": "The rejectOrderItems service processes a rejection request for one or more items in an order.\n            The rejection logic is driven by two key flags: maySplit and cascadeRejectByProduct, which determine the scope of the rejection.\n            Rejection Logic:\n            - maySplit = Y, cascadeRejectByProduct = N\n              - Reject only the specific item included in the request.\n            - maySplit = N, cascadeRejectByProduct = N\n              - Reject all items in the same ship group as the specified item.\n            - maySplit = Y, cascadeRejectByProduct = Y\n              - Reject items with the same productId in the same facility and match the rejection criteria (e.g., shipment not yet packed or shipped).\n            - maySplit = N, cascadeRejectByProduct = Y\n              - Reject entire ship groups across all orders that contain the specified productId in the same facility, provided the shipment is not yet packed or shipped.",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "rejectToFacilityId",
        "required": false,
        "type": null
      },
      {
        "name": "items",
        "required": true,
        "type": "List"
      }
    ],
    "outParams": [
      {
        "name": "cancelledReservations",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.oms.order.OrderServices.reject#OrderItem",
    "description": "Service to reject an order item with various identification methods and record variance details.",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "orderItemSeqId",
        "required": true,
        "type": null
      },
      {
        "name": "rejectToFacilityId",
        "required": false,
        "type": null
      },
      {
        "name": "updateQOH",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "rejectionReasonId",
        "required": true,
        "type": null
      },
      {
        "name": "comments",
        "required": false,
        "type": null
      },
      {
        "name": "excludeOrderFacilityDuration",
        "required": false,
        "type": null
      },
      {
        "name": "kitComponents",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": [
      {
        "name": "cancelledReservations",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.oms.order.OrderServices.delete#OrderItemReservations",
    "description": "Delete order item reservation on item completion using seca rule. As we removed logic to delete reservation on item issuance.",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "orderItemSeqId",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.oms.order.OrderServices.complete#SalesOrderItemByShipment",
    "description": "Update the Order Item status to ITEM_COMPLETED for all the items of the Sales Order Shipment.",
    "inParams": [
      {
        "name": "shipmentId",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.oms.order.OrderServices.send#OrderWebhook",
    "description": "Send order related webhook to remote url",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "topicEnumId",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.oms.order.OrderNotificationServices.send#BopisOrderReceivedNotification",
    "description": null,
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.oms.order.OrderNotificationServices.send#OrderNotification",
    "description": null,
    "inParams": [
      {
        "name": "topicEnumId",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.oms.order.OrderNotificationServices.build#TopicName",
    "description": null,
    "inParams": [
      {
        "name": "facilityId",
        "required": true,
        "type": null
      },
      {
        "name": "topicEnumId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "topicName",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.oms.contact.ContactMechServices.create#PostalAddress",
    "description": null,
    "inParams": [],
    "outParams": [
      {
        "name": "contactMechId",
        "required": true,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.oms.contact.ContactMechServices.create#TelecomNumber",
    "description": null,
    "inParams": [],
    "outParams": [
      {
        "name": "contactMechId",
        "required": true,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.oms.contact.ContactMechServices.create#FacilityAddress",
    "description": null,
    "inParams": [
      {
        "name": "facilityId",
        "required": true,
        "type": null
      },
      {
        "name": "contactMechPurposeTypeId",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "contactMechId",
        "required": true,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.oms.contact.ContactMechServices.create#FacilityPhone",
    "description": null,
    "inParams": [
      {
        "name": "facilityId",
        "required": true,
        "type": null
      },
      {
        "name": "contactMechPurposeTypeId",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "contactMechId",
        "required": true,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.oms.contact.ContactMechServices.create#FacilityEmail",
    "description": null,
    "inParams": [
      {
        "name": "facilityId",
        "required": true,
        "type": null
      },
      {
        "name": "contactMechPurposeTypeId",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "contactMechId",
        "required": true,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.oms.contact.ContactMechServices.update#FacilityAddress",
    "description": null,
    "inParams": [
      {
        "name": "facilityId",
        "required": true,
        "type": null
      },
      {
        "name": "contactMechId",
        "required": true,
        "type": null
      },
      {
        "name": "contactMechPurposeTypeId",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "contactMechId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.oms.contact.ContactMechServices.update#FacilityPhone",
    "description": null,
    "inParams": [
      {
        "name": "facilityId",
        "required": true,
        "type": null
      },
      {
        "name": "contactMechId",
        "required": true,
        "type": null
      },
      {
        "name": "contactMechPurposeTypeId",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "contactMechId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.oms.contact.ContactMechServices.update#FacilityEmail",
    "description": null,
    "inParams": [
      {
        "name": "facilityId",
        "required": true,
        "type": null
      },
      {
        "name": "contactMechId",
        "required": true,
        "type": null
      },
      {
        "name": "contactMechPurposeTypeId",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "contactMechId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.oms.contact.ContactMechServices.get#FacilityContactMechs",
    "description": null,
    "inParams": [
      {
        "name": "facilityId",
        "required": true,
        "type": null
      },
      {
        "name": "contactMechId",
        "required": false,
        "type": null
      },
      {
        "name": "contactMechTypeId",
        "required": false,
        "type": null
      },
      {
        "name": "contactMechPurposeTypeId",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": [
      {
        "name": "facilityContactMechs",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.oms.party.PartyServices.store#Picker",
    "description": "Translated from the legacy Ofbiz pickerDataSetup. Creates or re-enables a picker (person) by externalPartyId,\n            validates status/facility, manages PartyRole, and links the party to a facility.",
    "inParams": [
      {
        "name": "partyId",
        "required": false,
        "type": null
      },
      {
        "name": "externalPartyId",
        "required": false,
        "type": null
      },
      {
        "name": "deleteExternalId",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "firstName",
        "required": true,
        "type": null
      },
      {
        "name": "lastName",
        "required": false,
        "type": null
      },
      {
        "name": "emailAddress",
        "required": false,
        "type": null
      },
      {
        "name": "contactNumber",
        "required": false,
        "type": null
      },
      {
        "name": "externalFacilityId",
        "required": false,
        "type": null
      },
      {
        "name": "facilityId",
        "required": false,
        "type": null
      },
      {
        "name": "roleTypeId",
        "required": false,
        "type": null
      },
      {
        "name": "status",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "partyId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.oms.product.InventoryServices.create#InventoryItemDetail",
    "description": null,
    "inParams": [],
    "outParams": [
      {
        "name": "inventoryItemDetailSeqId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.oms.product.InventoryServices.update#InventoryItemFromDetail",
    "description": "Called by EECA rule to update InventoryItem quantities when an InventoryItemDetail record is created.",
    "inParams": [
      {
        "name": "inventoryItemId",
        "required": true,
        "type": null
      },
      {
        "name": "availableToPromiseDiff",
        "required": false,
        "type": "BigDecimal"
      },
      {
        "name": "quantityOnHandDiff",
        "required": false,
        "type": "BigDecimal"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.oms.product.InventoryServices.get#ProductOnlineAtp",
    "description": null,
    "inParams": [
      {
        "name": "productStoreId",
        "required": true,
        "type": null
      },
      {
        "name": "facilityGroupId",
        "required": false,
        "type": null
      },
      {
        "name": "productId",
        "required": false,
        "type": "List"
      },
      {
        "name": "sku",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": [
      {
        "name": "productOnlineAtp",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.oms.product.InventoryServices.create#ExternalInventoryReset",
    "description": null,
    "inParams": [
      {
        "name": "resetDateResourceId",
        "required": true,
        "type": null
      },
      {
        "name": "externalFacilityId",
        "required": true,
        "type": null
      },
      {
        "name": "productIdentType",
        "required": true,
        "type": null
      },
      {
        "name": "productIdentValue",
        "required": true,
        "type": null
      },
      {
        "name": "externalATP",
        "required": true,
        "type": "BigDecimal"
      },
      {
        "name": "externalQOH",
        "required": true,
        "type": "BigDecimal"
      },
      {
        "name": "unitCost",
        "required": true,
        "type": "BigDecimal"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.oms.product.ProductServices.findOrCreate#FacilityInventoryItem",
    "description": "This service finds or creates an inventory item for a given product and facility.\n            It ensures that the ProductFacility record exist before associating them with an inventory item.",
    "inParams": [
      {
        "name": "facilityId",
        "required": false,
        "type": null
      },
      {
        "name": "externalFacilityId",
        "required": false,
        "type": null
      },
      {
        "name": "productId",
        "required": false,
        "type": null
      },
      {
        "name": "productIdentType",
        "required": false,
        "type": null
      },
      {
        "name": "productIdentValue",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "productId",
        "required": false,
        "type": null
      },
      {
        "name": "facilityId",
        "required": false,
        "type": null
      },
      {
        "name": "inventoryItemId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.oms.product.ProductServices.update#ProductFacility",
    "description": null,
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.oms.search.SearchServices.index#ProductSolr",
    "description": null,
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.oms.search.SearchServices.call#CreateProductIndex",
    "description": "Call OMS CreateProductIndex service.",
    "inParams": [
      {
        "name": "productId",
        "required": true,
        "type": null
      },
      {
        "name": "indexVariants",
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
    "name": "co.hotwax.oms.search.SearchServices.index#OrderItem",
    "description": "Create order index",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "orderItemSeqId",
        "required": true,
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
    "name": "co.hotwax.oms.search.SearchServices.index#OrderHeader",
    "description": "Create order index",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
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
    "name": "co.hotwax.oms.search.SearchServices.index#OrderItemShipGrpInvRes",
    "description": "Create order index",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "orderItemSeqId",
        "required": true,
        "type": null
      },
      {
        "name": "shipGroupSeqId",
        "required": true,
        "type": null
      },
      {
        "name": "inventoryItemId",
        "required": true,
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
    "name": "co.hotwax.oms.search.SearchServices.update#OISGIRIFulfillmentStatus",
    "description": "Create order index",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "orderItemSeqId",
        "required": true,
        "type": null
      },
      {
        "name": "shipGroupSeqId",
        "required": true,
        "type": null
      },
      {
        "name": "inventoryItemId",
        "required": true,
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
    "name": "co.hotwax.oms.search.SearchServices.index#Reservation",
    "description": "Create order item ship group inventory index",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "orderItemSeqId",
        "required": true,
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
    "name": "co.hotwax.oms.common.CommonServices.get#EntityData",
    "description": "This service used when we have to fetch filtered data by date from entity.\n            This is a common service to fetch data from entity on the basis of given params.",
    "inParams": [
      {
        "name": "selectedEntity",
        "required": true,
        "type": null
      },
      {
        "name": "filterByDate",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "customParametersMap",
        "required": false,
        "type": "Map"
      }
    ],
    "outParams": [
      {
        "name": "entityValueList",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.oms.common.CommonServices.get#DataDocumentView",
    "description": "Service to fetch data from the Data Document View from existing DataDocument.\n            Example payload:\n            {\n            \"dataDocumentId\": \"TEST\",\n            \"pageIndex\": 0,\n            \"pageSize\": 20,\n            \"customParametersMap\": {\"orderByField\":\"-^orderId\"},\n            \"filterByDate\": false\n            }",
    "inParams": [
      {
        "name": "dataDocumentId",
        "required": true,
        "type": null
      },
      {
        "name": "pageIndex",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "pageSize",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "customParametersMap",
        "required": false,
        "type": "Map"
      },
      {
        "name": "filterByDate",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "fieldsToSelect",
        "required": false,
        "type": null
      },
      {
        "name": "distinct",
        "required": false,
        "type": "Boolean"
      }
    ],
    "outParams": [
      {
        "name": "entityValueList",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.oms.carrier.CarrierServices.create#Carrier",
    "description": null,
    "inParams": [
      {
        "name": "partyId",
        "required": false,
        "type": null
      },
      {
        "name": "groupName",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "partyId",
        "required": true,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.orderledger.order.TransferOrderServices.get#TransferOrders",
    "description": "Service to get all Transfer Orders.\n            By default, the service will return orders with status ORDER_APPROVED.\n            This supports filtering on the basis of parameters orderId, orderName, orderStatusId, itemStatusId,\n            originFacilityId, destinationFacilityId and keyword(orderId or orderName).",
    "inParams": [
      {
        "name": "orderId",
        "required": false,
        "type": null
      },
      {
        "name": "orderStatusId",
        "required": false,
        "type": null
      },
      {
        "name": "itemStatusId",
        "required": false,
        "type": null
      },
      {
        "name": "originFacilityId",
        "required": false,
        "type": null
      },
      {
        "name": "destinationFacilityId",
        "required": false,
        "type": null
      },
      {
        "name": "excludeOriginFacilityIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "orderName",
        "required": false,
        "type": null
      },
      {
        "name": "statusFlowId",
        "required": false,
        "type": "List"
      },
      {
        "name": "pageIndex",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "limit",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "keyword",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "orders",
        "required": false,
        "type": "List"
      },
      {
        "name": "ordersCount",
        "required": false,
        "type": "Integer"
      }
    ]
  },
  {
    "name": "co.hotwax.orderledger.order.TransferOrderServices.get#TransferOrder",
    "description": "Service to get Transfer Order Details.",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "order",
        "required": false,
        "type": "Map"
      }
    ]
  },
  {
    "name": "co.hotwax.orderledger.order.TransferOrderServices.create#TransferOrder",
    "description": "Create a Transfer Order",
    "inParams": [
      {
        "name": "payload",
        "required": true,
        "type": "Map"
      }
    ],
    "outParams": [
      {
        "name": "orderId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.orderledger.order.TransferOrderServices.bulkApprove#StoreFulfillTransferOrders",
    "description": "Service to bulk approve transfer orders where fulfillment is done by OMS i.e. Store to Store and Store to Warehouse Transfer Orders.\n            The Order will be updated to ORDER_APPROVED status. The Items will be updated to the next eligible Item\n            Status based on the statusFlowId associated with the Transfer Order i.e. ITEM_PENDING_FULFILL.",
    "inParams": [
      {
        "name": "orderIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "bufferTime",
        "required": false,
        "type": "Integer"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.orderledger.order.TransferOrderServices.get#PendingApproveTransferOrders",
    "description": null,
    "inParams": [
      {
        "name": "orderIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "statusFlowIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "bufferTime",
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
    "name": "co.hotwax.orderledger.order.TransferOrderServices.approve#StoreFulfillTransferOrder",
    "description": "Service to approve transfer orders where fulfillment is done by OMS i.e. Store to Store and Store to Warehouse Transfer Orders.\n            The Order will be updated to ORDER_APPROVED status. The Items will be updated to the next eligible Item\n            Status based on the statusFlowId associated with the Transfer Order i.e. ITEM_PENDING_FULFILL.",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.orderledger.order.TransferOrderServices.bulkApprove#WhFulfillTransferOrders",
    "description": "Service to bulk approve transfer orders where fulfillment is done by third party i.e. Warehouse to Store Transfer Orders.\n            The Order will be updated to ORDER_APPROVED status. The Items will be updated to the next eligible Item\n            Status based on the statusFlowId associated with the Transfer Order i.e. ITEM_PENDING_RECEIPT.",
    "inParams": [
      {
        "name": "orderIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "bufferTime",
        "required": false,
        "type": "Integer"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.orderledger.order.TransferOrderServices.approve#WhFulfillTransferOrder",
    "description": "Service to bulk approve transfer orders where fulfillment is done by third party i.e. Warehouse to Store Transfer Orders.\n            The Order will be updated to ORDER_APPROVED status. The Items will be updated to the next eligible Item\n            Status based on the statusFlowId associated with the Transfer Order i.e. ITEM_PENDING_RECEIPT.",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.orderledger.order.TransferOrderServices.cancel#TransferOrder",
    "description": "Service to cancel Transfer Order.",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.orderledger.order.TransferOrderServices.get#TransferOrderGroups",
    "description": null,
    "inParams": [
      {
        "name": "orderName",
        "required": false,
        "type": null
      },
      {
        "name": "productStoreId",
        "required": false,
        "type": null
      },
      {
        "name": "facilityId",
        "required": false,
        "type": null
      },
      {
        "name": "orderFacilityId",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentMethodTypeId",
        "required": false,
        "type": null
      },
      {
        "name": "carrierPartyId",
        "required": false,
        "type": null
      },
      {
        "name": "orderStatusId",
        "required": false,
        "type": null
      },
      {
        "name": "fieldsToSelect",
        "required": false,
        "type": null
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
        "name": "orderByField",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "ordersCount",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "orders",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.orderledger.order.TransferOrderServices.get#TransferOrderItems",
    "description": null,
    "inParams": [
      {
        "name": "orderName",
        "required": false,
        "type": null
      },
      {
        "name": "orderId",
        "required": false,
        "type": null
      },
      {
        "name": "facilityId",
        "required": false,
        "type": null
      },
      {
        "name": "orderFacilityId",
        "required": false,
        "type": null
      },
      {
        "name": "productId",
        "required": false,
        "type": null
      },
      {
        "name": "productStoreId",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentMethodTypeId",
        "required": false,
        "type": null
      },
      {
        "name": "carrierPartyId",
        "required": false,
        "type": null
      },
      {
        "name": "orderStatusId",
        "required": false,
        "type": null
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
        "name": "orderByField",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "transferOrderItems",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.orderledger.order.TransferOrderServices.update#TransferOrderItem",
    "description": "Service to update the Transfer Order Item Quantity.",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "orderItemSeqId",
        "required": true,
        "type": null
      },
      {
        "name": "quantity",
        "required": true,
        "type": "Integer"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.orderledger.order.TransferOrderServices.add#TransferOrderItem",
    "description": null,
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "productId",
        "required": true,
        "type": null
      },
      {
        "name": "quantity",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "shipGroupSeqId",
        "required": true,
        "type": null
      },
      {
        "name": "unitPrice",
        "required": true,
        "type": "BigDecimal"
      }
    ],
    "outParams": [
      {
        "name": "orderId",
        "required": false,
        "type": null
      },
      {
        "name": "orderItemSeqId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.orderledger.order.ShipToStoreServices.convert#BopisToShipToStore",
    "description": "Convert BOPIS order to Ship-to-Store when item is unavailable at pickup location.\n            Processes ALL items in the specified ship group.",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": "String"
      },
      {
        "name": "shipGroupSeqId",
        "required": true,
        "type": "String"
      }
    ],
    "outParams": [
      {
        "name": "message",
        "required": false,
        "type": "String"
      },
      {
        "name": "pickupFacilityId",
        "required": false,
        "type": "String"
      },
      {
        "name": "itemsProcessed",
        "required": false,
        "type": "Integer"
      }
    ]
  },
  {
    "name": "co.hotwax.orderledger.order.ShipToStoreServices.get#ShipToStoreOrders",
    "description": "Service to get Ship-to-Store Orders,based on provided conditions.\n            By default, returns orders with ORDER_APPROVED status and SHIP_TO_STORE shipment method.",
    "inParams": [
      {
        "name": "orderId",
        "required": false,
        "type": null
      },
      {
        "name": "orderStatusId",
        "required": false,
        "type": "List"
      },
      {
        "name": "statusId",
        "required": false,
        "type": "List"
      },
      {
        "name": "statusId_op",
        "required": false,
        "type": null
      },
      {
        "name": "statusId_not",
        "required": false,
        "type": null
      },
      {
        "name": "orderFacilityId",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentMethodTypeId",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentMethodTypeId_op",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentStatusId",
        "required": false,
        "type": "List"
      },
      {
        "name": "shipmentStatusId_op",
        "required": false,
        "type": null
      },
      {
        "name": "keyword",
        "required": false,
        "type": null
      },
      {
        "name": "pageIndex",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "pageSize",
        "required": false,
        "type": "Integer"
      }
    ],
    "outParams": [
      {
        "name": "orders",
        "required": false,
        "type": "List"
      },
      {
        "name": "ordersCount",
        "required": false,
        "type": "Integer"
      }
    ]
  },
  {
    "name": "co.hotwax.orderledger.order.TestTransferOrderServices.generate#TestTransferOrdersWhToStore",
    "description": "Service to generate Test Transfer Orders for Warehouse to Store type transfers.",
    "inParams": [
      {
        "name": "productStoreId",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentMethodTypeId",
        "required": false,
        "type": null
      },
      {
        "name": "carrierPartyId",
        "required": false,
        "type": null
      },
      {
        "name": "sourceFacilityIdList",
        "required": false,
        "type": "List"
      },
      {
        "name": "destinationFacilityIdList",
        "required": false,
        "type": "List"
      },
      {
        "name": "orderCount",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "maxItems",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "maxQuantity",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "maxDaysPast",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "thruDate",
        "required": false,
        "type": "Date"
      }
    ],
    "outParams": [
      {
        "name": "orderIds",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.orderledger.order.TestTransferOrderServices.generate#TestTransferOrdersStoreToWh",
    "description": "Service to generate Test Transfer Orders for Store to Warehouse type transfers.",
    "inParams": [
      {
        "name": "productStoreId",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentMethodTypeId",
        "required": false,
        "type": null
      },
      {
        "name": "carrierPartyId",
        "required": false,
        "type": null
      },
      {
        "name": "sourceFacilityIdList",
        "required": false,
        "type": "List"
      },
      {
        "name": "destinationFacilityIdList",
        "required": false,
        "type": "List"
      },
      {
        "name": "orderCount",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "maxItems",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "maxQuantity",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "maxDaysPast",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "thruDate",
        "required": false,
        "type": "Date"
      }
    ],
    "outParams": [
      {
        "name": "orderIds",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.orderledger.order.TestTransferOrderServices.generate#TestTransferOrdersStoreToStore",
    "description": "Service to generate Test Transfer Orders for Store to Store type transfers.",
    "inParams": [
      {
        "name": "productStoreId",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentMethodTypeId",
        "required": false,
        "type": null
      },
      {
        "name": "carrierPartyId",
        "required": false,
        "type": null
      },
      {
        "name": "sourceFacilityIdList",
        "required": false,
        "type": "List"
      },
      {
        "name": "destinationFacilityIdList",
        "required": false,
        "type": "List"
      },
      {
        "name": "orderCount",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "maxItems",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "maxQuantity",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "maxDaysPast",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "thruDate",
        "required": false,
        "type": "Date"
      }
    ],
    "outParams": [
      {
        "name": "orderIds",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.orderledger.order.TestTransferOrderServices.test#BulkApproveWhFulfillTransferOrders",
    "description": "Test service to verify Bulk Approve Wh Fulfill TOs.\n            Success Criteria for this scenario: APPROVED_ORDER_COUNT_CHECK_SUCCESSFUL, PENDING_RECEIPT_ORDER_ITEM_COUNT_CHECK_SUCCESSFUL",
    "inParams": [
      {
        "name": "orderIds",
        "required": true,
        "type": "List"
      }
    ],
    "outParams": [
      {
        "name": "isPassed",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "passCriteriaList",
        "required": false,
        "type": "List"
      },
      {
        "name": "failCriteriaList",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.orderledger.order.TestTransferOrderServices.test#BulkApproveStoreFulfillTransferOrders",
    "description": "Test service to verify Bulk Approve Store Fulfill TOs.\n            Success Criteria for this scenario: APPROVED_ORDER_COUNT_CHECK_SUCCESSFUL,\n            PENDING_FULFILL_ORDER_ITEM_COUNT_CHECK_SUCCESSFUL, RESERVED_ORDER_ITEM_COUNT_CHECK_SUCCESSFUL",
    "inParams": [
      {
        "name": "orderIds",
        "required": true,
        "type": "List"
      }
    ],
    "outParams": [
      {
        "name": "isPassed",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "passCriteriaList",
        "required": false,
        "type": "List"
      },
      {
        "name": "failCriteriaList",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.orderledger.order.OrderServices.cancel#SalesOrderItems",
    "description": "Cancels multiple sales order items by calling cancel#SalesOrderItem in a loop",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "items",
        "required": true,
        "type": "List"
      }
    ],
    "outParams": [
      {
        "name": "cancelledItems",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.orderledger.order.OrderServices.cancel#SalesOrderItem",
    "description": "Cancels a sales order item",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "orderItemSeqId",
        "required": true,
        "type": null
      },
      {
        "name": "shipGroupSeqId",
        "required": true,
        "type": null
      },
      {
        "name": "reason",
        "required": false,
        "type": null
      },
      {
        "name": "comment",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "cancelledItems",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.orderledger.order.OrderServices.get#PickupOrders",
    "description": "Service to get BOPIS Orders primarily.\n            By default, the service will return orders with status ORDER_APPROVED.",
    "inParams": [
      {
        "name": "orderId",
        "required": false,
        "type": null
      },
      {
        "name": "orderStatusId",
        "required": false,
        "type": null
      },
      {
        "name": "statusId",
        "required": false,
        "type": null
      },
      {
        "name": "statusId_op",
        "required": false,
        "type": null
      },
      {
        "name": "statusId_not",
        "required": false,
        "type": null
      },
      {
        "name": "facilityId",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentMethodTypeId",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentMethodTypeId_op",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentMethodTypeId_not",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentStatusId",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentStatusId_op",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentStatusId_not",
        "required": false,
        "type": null
      },
      {
        "name": "keyword",
        "required": false,
        "type": null
      },
      {
        "name": "pageIndex",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "pageSize",
        "required": false,
        "type": "Integer"
      }
    ],
    "outParams": [
      {
        "name": "orders",
        "required": false,
        "type": "List"
      },
      {
        "name": "ordersCount",
        "required": false,
        "type": "Integer"
      }
    ]
  },
  {
    "name": "co.hotwax.orderledger.order.OrderServices.get#SalesOrder",
    "description": null,
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "orderDetail",
        "required": false,
        "type": "Map"
      }
    ]
  },
  {
    "name": "co.hotwax.orderledger.order.email.EmailServices.send#EmailOnOrderEvents",
    "description": null,
    "inParams": [
      {
        "name": "orderId",
        "required": false,
        "type": null
      },
      {
        "name": "orderItems",
        "required": false,
        "type": "List"
      },
      {
        "name": "orderItemSeqId",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentId",
        "required": false,
        "type": null
      },
      {
        "name": "emailType",
        "required": true,
        "type": null
      },
      {
        "name": "additionalFields",
        "required": false,
        "type": "Map"
      },
      {
        "name": "emailAddress",
        "required": false,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.orderledger.order.email.EmailServices.send#EmailRequest",
    "description": null,
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.orderledger.order.email.EmailServices.generate#OrderUpdateUrl",
    "description": null,
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "orderUpdateUrlPropertyName",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "orderUpdateUrl",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.orderledger.order.email.EmailServices.get#ProductDetails",
    "description": null,
    "inParams": [
      {
        "name": "orderItems",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": [
      {
        "name": "orderItemsList",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.orderledger.order.email.EmailServices.send#BopisStoreCloseNotification",
    "description": "Service to send store close notification email for BOPIS orders created or approved, if orderDate is within store operating hours.",
    "inParams": [
      {
        "name": "orderIds",
        "required": false,
        "type": null
      },
      {
        "name": "productStoreId",
        "required": true,
        "type": null
      },
      {
        "name": "emailType",
        "required": false,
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
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.orderledger.order.email.EmailServices.send#NewBopisOrderNotif",
    "description": "Service to send notification email for approved BOPIS orders.",
    "inParams": [
      {
        "name": "orderIds",
        "required": false,
        "type": null
      },
      {
        "name": "productStoreId",
        "required": true,
        "type": null
      },
      {
        "name": "emailType",
        "required": false,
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
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.orderledger.order.email.EmailServices.send#PickupReminderAtRegularInterval",
    "description": "Service to send reminder emails for packed shipments with STOREPICKUP method at regular intervals. This service should be scheduled to run once in a day.",
    "inParams": [
      {
        "name": "emailType",
        "required": false,
        "type": null
      },
      {
        "name": "productStoreId",
        "required": true,
        "type": null
      },
      {
        "name": "intervalDays",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "maxOccurrences",
        "required": false,
        "type": "Integer"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.orderledger.product.ProductServices.create#ProductAndVariants",
    "description": "Service to create the virtual and variant products.",
    "inParams": [
      {
        "name": "payload",
        "required": true,
        "type": "Map"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.orderledger.product.ProductServices.create#VirtualProduct",
    "description": "Service to create virtual product and its shopify shop product record.",
    "inParams": [
      {
        "name": "productJson",
        "required": true,
        "type": "Map"
      }
    ],
    "outParams": [
      {
        "name": "productId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.orderledger.product.ProductServices.create#ProductVariant",
    "description": "Service to create Product Variant.",
    "inParams": [
      {
        "name": "productVariantJson",
        "required": true,
        "type": "Map"
      },
      {
        "name": "parentProductId",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "productId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.orderledger.product.ProductServices.prepare#ProductCreate",
    "description": "Service to create the json map required for creating the product and its related records.",
    "inParams": [
      {
        "name": "productJson",
        "required": true,
        "type": "Map"
      }
    ],
    "outParams": [
      {
        "name": "productJson",
        "required": false,
        "type": "Map"
      }
    ]
  },
  {
    "name": "co.hotwax.orderledger.product.ProductServices.update#ProductAndVariants",
    "description": "This service will update product and create new variants",
    "inParams": [
      {
        "name": "payload",
        "required": true,
        "type": "Map"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.orderledger.product.ProductServices.prepare#ProductUpdate",
    "description": null,
    "inParams": [
      {
        "name": "productJson",
        "required": true,
        "type": "Map"
      }
    ],
    "outParams": [
      {
        "name": "productJson",
        "required": true,
        "type": "Map"
      },
      {
        "name": "deleteProductFeatureAppls",
        "required": false,
        "type": "List"
      },
      {
        "name": "deleteProductKeywords",
        "required": false,
        "type": "List"
      },
      {
        "name": "updatedInfo",
        "required": false,
        "type": "Map"
      }
    ]
  },
  {
    "name": "co.hotwax.orderledger.product.ProductServices.update#VirtualProduct",
    "description": null,
    "inParams": [
      {
        "name": "productJson",
        "required": true,
        "type": "Map"
      }
    ],
    "outParams": [
      {
        "name": "productId",
        "required": false,
        "type": null
      },
      {
        "name": "keywords",
        "required": false,
        "type": null
      },
      {
        "name": "featureAppls",
        "required": false,
        "type": null
      },
      {
        "name": "deleteProductKeywords",
        "required": false,
        "type": null
      },
      {
        "name": "deleteProductFeatureAppls",
        "required": false,
        "type": null
      },
      {
        "name": "updatedInfo",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.orderledger.product.ProductServices.update#ProductVariant",
    "description": "This service will update a product variant",
    "inParams": [
      {
        "name": "productVariantJson",
        "required": true,
        "type": "Map"
      },
      {
        "name": "parentProductId",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "productId",
        "required": false,
        "type": null
      },
      {
        "name": "updatedInfo",
        "required": false,
        "type": null
      },
      {
        "name": "featureAppls",
        "required": false,
        "type": null
      },
      {
        "name": "deleteProductFeatureAppls",
        "required": false,
        "type": null
      },
      {
        "name": "identifications",
        "required": false,
        "type": null
      },
      {
        "name": "prices",
        "required": false,
        "type": null
      },
      {
        "name": "assocs",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.orderledger.product.ProductServices.update#ExternalProductVariant",
    "description": "Updates an existing variant product from variant JSON input and creates related features and identifiers.",
    "inParams": [],
    "outParams": [
      {
        "name": "productId",
        "required": false,
        "type": "String"
      }
    ]
  },
  {
    "name": "co.hotwax.orderledger.product.ProductServices.store#ProductAverageCost",
    "description": "Creates ProductAverageCost record by calculating the Weighted Average Cost of a product, expires old ProductAverageCost records, and updates InventoryItem.unitCost.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.orderledger.product.ProductServices.compare#VirtualProduct",
    "description": null,
    "inParams": [
      {
        "name": "productJson",
        "required": true,
        "type": "Map"
      },
      {
        "name": "systemMessageId",
        "required": false,
        "type": null
      },
      {
        "name": "shopId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "forCreate",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "virtualProductId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.orderledger.product.ProductServices.compare#VariantProduct",
    "description": null,
    "inParams": [
      {
        "name": "variantJson",
        "required": true,
        "type": "Map"
      },
      {
        "name": "systemMessageId",
        "required": false,
        "type": null
      },
      {
        "name": "shopId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "variantProductId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.orderledger.system.FeedServices.consume#OMSFeed",
    "description": null,
    "inParams": [
      {
        "name": "systemMessageId",
        "required": true,
        "type": "String"
      }
    ],
    "outParams": [
      {
        "name": "sendSmrId",
        "required": false,
        "type": "String"
      }
    ]
  },
  {
    "name": "co.hotwax.orderledger.system.FeedServices.transform#JsonLToJsonForUpdatedProducts",
    "description": "This service transforms JSON Lines into a nested JSON object for Shopify Products,\n            using an input path to read the JSONL file and an output path to write the resulting\n            JSON maps and forwards the products eligble for update.",
    "inParams": [
      {
        "name": "inputPath",
        "required": true,
        "type": null
      },
      {
        "name": "additionalParameters",
        "required": false,
        "type": "Map"
      },
      {
        "name": "systemMessageId",
        "required": true,
        "type": null
      },
      {
        "name": "shopId",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.orderledger.system.FeedServices.consume#UpdatedProductHistories",
    "description": "Orchestrates processing of product updates by iterating over ProductUpdateHistory entries\n            and delegating each to the worker service in a new transaction.",
    "inParams": [
      {
        "name": "systemMessageId",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.orderledger.system.FeedServices.consume#ProductUpdateWorker",
    "description": "Processes a single ProductUpdateHistory entry for a shop, applying changes\n            such as creating/updating products, features, associations, and Shopify records.",
    "inParams": [
      {
        "name": "productUpdateHistory",
        "required": true,
        "type": "Map"
      },
      {
        "name": "shopId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "productId",
        "required": false,
        "type": null
      },
      {
        "name": "isVirtual",
        "required": false,
        "type": null
      },
      {
        "name": "hasUpdate",
        "required": false,
        "type": "Boolean"
      }
    ]
  },
  {
    "name": "co.hotwax.atp.AtpServices.run#ExportProductFacilityDetail",
    "description": "Executes product facility rules.",
    "inParams": [
      {
        "name": "ruleGroupId",
        "required": true,
        "type": "String"
      },
      {
        "name": "productStoreId",
        "required": true,
        "type": "String"
      },
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": "String"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.atp.AtpServices.prepare#ProductFacilityCsv",
    "description": "Prepare product facility csv.",
    "inParams": [
      {
        "name": "products",
        "required": true,
        "type": "List"
      },
      {
        "name": "csvFilePath",
        "required": false,
        "type": "String"
      },
      {
        "name": "systemMessageTypeId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "csvFilePath",
        "required": true,
        "type": "String"
      }
    ]
  },
  {
    "name": "co.hotwax.atp.AtpServices.get#Products",
    "description": "Get products",
    "inParams": [
      {
        "name": "query",
        "required": false,
        "type": null
      },
      {
        "name": "fieldsToSelect",
        "required": false,
        "type": null
      },
      {
        "name": "filter",
        "required": false,
        "type": null
      },
      {
        "name": "resultGroupingField",
        "required": false,
        "type": null
      },
      {
        "name": "groupLimit",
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
        "name": "productDetail",
        "required": false,
        "type": "Map"
      }
    ]
  },
  {
    "name": "co.hotwax.atp.AtpServices.build#RuleTemplate",
    "description": null,
    "inParams": [
      {
        "name": "ruleGroupId",
        "required": true,
        "type": "String"
      }
    ],
    "outParams": [
      {
        "name": "ruleTemplateBytes",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.atp.AtpServices.upload#ProductFacilityCsvToFtp",
    "description": "Upload product facility csv.",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "filePath",
        "required": true,
        "type": "String"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.rule.DecisionRuleServices.clean#RuleGroupRun",
    "description": "Deletes RuleGroupRun records older than a specified number of days.",
    "inParams": [
      {
        "name": "daysToKeep",
        "required": false,
        "type": "Integer"
      }
    ],
    "outParams": [
      {
        "name": "recordsRemoved",
        "required": false,
        "type": "Long"
      }
    ]
  },
  {
    "name": "co.hotwax.rule.DecisionRuleServices.scheduleNow#RuleGroup",
    "description": null,
    "inParams": [
      {
        "name": "ruleGroupId",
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
    "name": "co.hotwax.rule.DecisionRuleServices.run#RuleGroup",
    "description": "The action initiates the processing or execution sequence for a Rule Group within the system.",
    "inParams": [
      {
        "name": "ruleGroupId",
        "required": true,
        "type": null
      },
      {
        "name": "productStoreId",
        "required": true,
        "type": null
      },
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.rule.DecisionRuleServices.get#RuleGroupSchedule",
    "description": null,
    "inParams": [
      {
        "name": "ruleGroupId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "schedule",
        "required": false,
        "type": "Map"
      }
    ]
  },
  {
    "name": "co.hotwax.rule.DecisionRuleServices.store#RuleGroupSchedule",
    "description": null,
    "inParams": [
      {
        "name": "ruleGroupId",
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
        "name": "jobName",
        "required": false,
        "type": null
      }
    ]
  }
] as const;
