// Generated from poorti service and rest definitions. Do not edit by hand.
export const restDefs = [
  {
    "method": "POST",
    "path": "poorti/createOrderFulfillmentWave",
    "serviceName": "co.hotwax.poorti.FulfillmentServices.create#OrderFulfillmentWave",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "POST",
    "path": "poorti/rejectOrderItems",
    "serviceName": "co.hotwax.oms.order.OrderServices.reject#OrderItems",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "POST",
    "path": "poorti/rejectOutstandingOrders",
    "serviceName": "co.hotwax.poorti.FulfillmentServices.reject#OutstandingOrders",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "POST",
    "path": "poorti/rejectInProgressOrders",
    "serviceName": "co.hotwax.poorti.FulfillmentServices.reject#InProgressOrders",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "GET",
    "path": "poorti/orderShipmentAndRouteSegments",
    "serviceName": null,
    "entityName": "co.hotwax.customerservice.order.OrderShipmentAndRouteSegment",
    "entityOperation": "list",
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "GET",
    "path": "poorti/orders/{orderId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.order.order.OrderHeader",
    "entityOperation": "one",
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "GET",
    "path": "poorti/picklists",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.shipment.picklist.Picklist",
    "entityOperation": "list",
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "POST",
    "path": "poorti/picklists",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.shipment.picklist.Picklist",
    "entityOperation": "create",
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "GET",
    "path": "poorti/picklists/{picklistId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.shipment.picklist.Picklist",
    "entityOperation": "one",
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "PUT",
    "path": "poorti/picklists/{picklistId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.shipment.picklist.Picklist",
    "entityOperation": "update",
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "GET",
    "path": "poorti/shipments",
    "serviceName": "co.hotwax.poorti.FulfillmentServices.get#Shipments",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "POST",
    "path": "poorti/shipments",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.shipment.shipment.Shipment",
    "entityOperation": "create",
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "PUT",
    "path": "poorti/shipments/{shipmentId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.shipment.shipment.Shipment",
    "entityOperation": "update",
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "POST",
    "path": "poorti/shipments/{shipmentId}/pack",
    "serviceName": "co.hotwax.poorti.FulfillmentServices.pack#Shipment",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "POST",
    "path": "poorti/shipments/{shipmentId}/unpack",
    "serviceName": "co.hotwax.poorti.FulfillmentServices.unpack#Shipment",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "POST",
    "path": "poorti/shipments/{shipmentId}/ship",
    "serviceName": "co.hotwax.poorti.FulfillmentServices.ship#Shipment",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "GET",
    "path": "poorti/shipments/{shipmentId}/shipmentPackages",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.shipment.shipment.ShipmentPackage",
    "entityOperation": "list",
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "POST",
    "path": "poorti/shipments/{shipmentId}/shipmentPackages",
    "serviceName": "co.hotwax.poorti.FulfillmentServices.create#ShipmentPackage",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "GET",
    "path": "poorti/shipments/{shipmentId}/shipmentPackages/{shipmentPackageSeqId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.shipment.shipment.ShipmentPackage",
    "entityOperation": "one",
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "PUT",
    "path": "poorti/shipments/{shipmentId}/shipmentPackages/{shipmentPackageSeqId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.shipment.shipment.ShipmentPackage",
    "entityOperation": "update",
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "POST",
    "path": "poorti/shipments/{shipmentId}/shippingLabels/void",
    "serviceName": "co.hotwax.poorti.shipping.ShippingServices.void#ShipmentLabel",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "POST",
    "path": "poorti/shipments/{shipmentId}/shipmentPackageContents",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.shipment.shipment.ShipmentPackageContent",
    "entityOperation": "create",
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "GET",
    "path": "poorti/shipments/{shipmentId}/shipmentPackageContents",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.shipment.shipment.ShipmentPackageContent",
    "entityOperation": "list",
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "POST",
    "path": "poorti/shipments/{shipmentId}/shipmentPackageRouteSegments",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.shipment.shipment.ShipmentPackageRouteSeg",
    "entityOperation": "create",
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "PUT",
    "path": "poorti/shipments/{shipmentId}/shipmentRouteSegment",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.shipment.shipment.ShipmentRouteSegment",
    "entityOperation": "update",
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "POST",
    "path": "poorti/shipments/bulkPack",
    "serviceName": "co.hotwax.poorti.FulfillmentServices.pack#Shipments",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "POST",
    "path": "poorti/shipments/bulkShip",
    "serviceName": "co.hotwax.poorti.FulfillmentServices.ship#Shipments",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "POST",
    "path": "poorti/shipments/retryShippingLabel",
    "serviceName": "co.hotwax.poorti.shipping.ShippingServices.retry#ShippingLabel",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "GET",
    "path": "poorti/shipmentPicklists",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.shipment.shipment.Shipment",
    "entityOperation": "list",
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "GET",
    "path": "poorti/shipmentFacets",
    "serviceName": "co.hotwax.poorti.FulfillmentServices.get#ShipmentFacets",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "GET",
    "path": "poorti/externalInventoryResets",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.inventory.ExternalInventoryReset",
    "entityOperation": "list",
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "POST",
    "path": "poorti/externalInventoryResets",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.inventory.ExternalInventoryReset",
    "entityOperation": "create",
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "GET",
    "path": "poorti/externalInventoryResets/{resetItemId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.inventory.ExternalInventoryReset",
    "entityOperation": "one",
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "DELETE",
    "path": "poorti/externalInventoryResets/{resetItemId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.inventory.ExternalInventoryReset",
    "entityOperation": "delete",
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "PUT",
    "path": "poorti/externalInventoryResets/{resetItemId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.inventory.ExternalInventoryReset",
    "entityOperation": "store",
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "GET",
    "path": "poorti/shipmentPackageRouteSegDetails",
    "serviceName": "co.hotwax.poorti.FulfillmentServices.get#ShipmentPackageRouteSegDetails",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "GET",
    "path": "poorti/Picklist.pdf",
    "serviceName": "co.hotwax.poorti.FulfillmentServices.print#Picklist",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "GET",
    "path": "poorti/Picklist.csv",
    "serviceName": "co.hotwax.poorti.FulfillmentServices.print#PicklistCsv",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "GET",
    "path": "poorti/PackingSlip.pdf",
    "serviceName": "co.hotwax.poorti.FulfillmentServices.print#PackingSlip",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "GET",
    "path": "poorti/Label.pdf",
    "serviceName": "co.hotwax.poorti.FulfillmentServices.print#Label",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "GET",
    "path": "poorti/PackingSlipAndLabel.pdf",
    "serviceName": "co.hotwax.poorti.FulfillmentServices.print#PackingSlipAndLabel",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "GET",
    "path": "poorti/Manifest.pdf",
    "serviceName": "co.hotwax.poorti.FulfillmentServices.print#Manifest",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "POST",
    "path": "poorti/generateManifest",
    "serviceName": "co.hotwax.poorti.shipping.OmsRestShippingServices.generate#Manifest",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "GET",
    "path": "poorti/giftCardFulfillments",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.accounting.payment.GiftCardFulfillment",
    "entityOperation": "list",
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "POST",
    "path": "poorti/giftCardFulfillments",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.accounting.payment.GiftCardFulfillment",
    "entityOperation": "create",
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "PUT",
    "path": "poorti/updateShipmentTracking",
    "serviceName": "co.hotwax.poorti.FulfillmentServices.update#ShipmentTracking",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "PUT",
    "path": "poorti/updateShipmentCarrierAndMethod",
    "serviceName": "co.hotwax.poorti.FulfillmentServices.update#ShipmentCarrierAndMethod",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "PUT",
    "path": "poorti/updateRouteShipmentCarrierAndMethod",
    "serviceName": "co.hotwax.poorti.FulfillmentServices.update#RouteShipmentCarrierAndMethod",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "GET",
    "path": "poorti/getInventoryAvailableByFacility",
    "serviceName": "co.hotwax.poorti.FulfillmentServices.get#InventoryAvailableByFacility",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "GET",
    "path": "poorti/transferShipments",
    "serviceName": "co.hotwax.poorti.TransferOrderFulfillmentServices.get#TransferOrderShipments",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "POST",
    "path": "poorti/transferShipments",
    "serviceName": "co.hotwax.poorti.TransferOrderFulfillmentServices.create#TransferOrderShipment",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "POST",
    "path": "poorti/transferShipments/{shipmentId}/ship",
    "serviceName": "co.hotwax.poorti.TransferOrderFulfillmentServices.ship#TransferOrderShipment",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "GET",
    "path": "poorti/transferShipments/orders",
    "serviceName": "co.hotwax.poorti.TransferOrderFulfillmentServices.get#TransferShipmentOrders",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "GET",
    "path": "poorti/transferShipments/packages",
    "serviceName": "co.hotwax.poorti.TransferOrderFulfillmentServices.get#TransferOrderShipmentPackage",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "GET",
    "path": "poorti/transferOrders/{orderId}/printPicklist",
    "serviceName": "co.hotwax.poorti.TransferOrderFulfillmentServices.print#TransferOrderPicklist",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "GET",
    "path": "poorti/transferOrders/{orderId}/receipts",
    "serviceName": null,
    "entityName": "co.hotwax.shipment.TransferOrderItemReceipt",
    "entityOperation": "list",
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "POST",
    "path": "poorti/transferOrders/{orderId}/receipts",
    "serviceName": "co.hotwax.poorti.TransferOrderFulfillmentServices.receive#TransferOrder",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "POST",
    "path": "poorti/transferOrders/{orderId}/receipts/old",
    "serviceName": "co.hotwax.poorti.TransferOrderFulfillmentServices.receive#TransferOrderOld",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "POST",
    "path": "poorti/transferOrders/{orderId}/reject",
    "serviceName": "co.hotwax.poorti.TransferOrderFulfillmentServices.reject#TransferOrder",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "POST",
    "path": "poorti/transferOrders/{orderId}/closeFulfillment",
    "serviceName": "co.hotwax.poorti.TransferOrderFulfillmentServices.close#TransferOrderItemFulfillment",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "GET",
    "path": "poorti/transferOrders/{orderId}/misShippedItems",
    "serviceName": null,
    "entityName": "co.hotwax.shipment.TransferOrderMisShippedReceipt",
    "entityOperation": "list",
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "GET",
    "path": "poorti/shipmentRequests",
    "serviceName": null,
    "entityName": "co.hotwax.warehouse.packing.ShipmentRequest",
    "entityOperation": "list",
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "GET",
    "path": "poorti/shippingRate",
    "serviceName": "co.hotwax.poorti.shipping.ShippingServices.get#ShippingRates",
    "entityName": null,
    "entityOperation": null,
    "description": "Poorti Fulfillment REST API / Poorti Fulfillment REST API"
  },
  {
    "method": "POST",
    "path": "inventory-cycle-count/login",
    "serviceName": "co.hotwax.auth.AuthServices.login#User",
    "entityName": null,
    "entityOperation": null,
    "description": "Directed Cycle Count / Directed Cycle Count / Deprecated (since maarg 4.4.0): Use admin/login"
  },
  {
    "method": "GET",
    "path": "inventory-cycle-count/user/{partyId}/facilities",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.facility.FacilityParty",
    "entityOperation": "list",
    "description": "Directed Cycle Count / Directed Cycle Count / Deprecated (since maarg 4.4.0): Use admin/user / Deprecated (since maarg 4.4.0): Use admin/user/${partyId}/facilities"
  },
  {
    "method": "GET",
    "path": "inventory-cycle-count/user/profile",
    "serviceName": "co.hotwax.util.UserServices.getUserProfile",
    "entityName": null,
    "entityOperation": null,
    "description": "Directed Cycle Count / Directed Cycle Count / Deprecated (since maarg 4.4.0): Use admin/user / Deprecated (since maarg 4.4.0): Use admin/user/profile"
  },
  {
    "method": "GET",
    "path": "inventory-cycle-count/productStores/{productStoreId}/settings",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.store.ProductStoreSetting",
    "entityOperation": "list",
    "description": "Directed Cycle Count / Directed Cycle Count / Deprecated (since maarg 4.4.0): Use admin/productStores / Deprecated (since maarg 4.4.0): Use admin/productStores/${productStoreId}/settings"
  },
  {
    "method": "POST",
    "path": "inventory-cycle-count/productStores/{productStoreId}/settings",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.store.ProductStoreSetting",
    "entityOperation": "store",
    "description": "Directed Cycle Count / Directed Cycle Count / Deprecated (since maarg 4.4.0): Use admin/productStores / Deprecated (since maarg 4.4.0): Use admin/productStores/${productStoreId}/settings"
  },
  {
    "method": "GET",
    "path": "inventory-cycle-count/facilities",
    "serviceName": null,
    "entityName": "co.hotwax.facility.FacilityAndType",
    "entityOperation": "list",
    "description": "Directed Cycle Count / Directed Cycle Count / Deprecated (since maarg 4.4.0): Use admin/facilities"
  },
  {
    "method": "GET",
    "path": "inventory-cycle-count/facilities/productStores",
    "serviceName": null,
    "entityName": "co.hotwax.product.store.ProductStoreFacilityDetail",
    "entityOperation": "list",
    "description": "Directed Cycle Count / Directed Cycle Count / Deprecated (since maarg 4.4.0): Use admin/facilities / Deprecated (since maarg 4.4.0): Use admin/productStores/${productStoreId}/facilities"
  },
  {
    "method": "GET",
    "path": "inventory-cycle-count/enums",
    "serviceName": null,
    "entityName": "co.hotwax.common.enum.EnumerationAndType",
    "entityOperation": "list",
    "description": "Directed Cycle Count / Directed Cycle Count / Deprecated (since maarg 4.4.0): Use admin/enums"
  },
  {
    "method": "GET",
    "path": "inventory-cycle-count/dataManagerMappings",
    "serviceName": null,
    "entityName": "co.hotwax.datamanager.DataManagerMapping",
    "entityOperation": "list",
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "POST",
    "path": "inventory-cycle-count/dataManagerMappings",
    "serviceName": null,
    "entityName": "co.hotwax.datamanager.DataManagerMapping",
    "entityOperation": "create",
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "GET",
    "path": "inventory-cycle-count/dataManagerMappings/{mappingPrefId}",
    "serviceName": null,
    "entityName": "co.hotwax.datamanager.DataManagerMapping",
    "entityOperation": "one",
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "POST",
    "path": "inventory-cycle-count/dataManagerMappings/{mappingPrefId}",
    "serviceName": null,
    "entityName": "co.hotwax.datamanager.DataManagerMapping",
    "entityOperation": "store",
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "DELETE",
    "path": "inventory-cycle-count/dataManagerMappings/{mappingPrefId}",
    "serviceName": null,
    "entityName": "co.hotwax.datamanager.DataManagerMapping",
    "entityOperation": "delete",
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "POST",
    "path": "inventory-cycle-count/cycleCounts/submit",
    "serviceName": "co.hotwax.cycleCount.InventoryCountServices.create#PhysicalInventory",
    "entityName": null,
    "entityOperation": null,
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "POST",
    "path": "inventory-cycle-count/cycleCounts/upload",
    "serviceName": "co.hotwax.cycleCount.InventoryCountServices.upload#InventoryCountImports",
    "entityName": null,
    "entityOperation": null,
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "GET",
    "path": "inventory-cycle-count/cycleCounts/systemMessages",
    "serviceName": null,
    "entityName": "moqui.service.message.SystemMessage",
    "entityOperation": "list",
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "POST",
    "path": "inventory-cycle-count/cycleCounts/systemMessages/{systemMessageId}",
    "serviceName": null,
    "entityName": "moqui.service.message.SystemMessage",
    "entityOperation": "store",
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "GET",
    "path": "inventory-cycle-count/cycleCounts/systemMessages/{systemMessageId}/downloadFile",
    "serviceName": "co.hotwax.cycleCount.InventoryCountServices.get#UploadedCsvFile",
    "entityName": null,
    "entityOperation": null,
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "GET",
    "path": "inventory-cycle-count/cycleCounts/systemMessages/{systemMessageId}/errors",
    "serviceName": null,
    "entityName": "moqui.service.message.SystemMessageError",
    "entityOperation": "list",
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "GET",
    "path": "inventory-cycle-count/cycleCounts/facilityLocations",
    "serviceName": null,
    "entityName": "co.hotwax.warehouse.FacilityAndLocationAndEnumeration",
    "entityOperation": "list",
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "POST",
    "path": "inventory-cycle-count/cycleCounts/workEfforts",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.workeffort.workeffort.WorkEffort",
    "entityOperation": "create",
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "GET",
    "path": "inventory-cycle-count/cycleCounts/workEfforts",
    "serviceName": "co.hotwax.cycleCount.InventoryCountServices.get#CycleCounts",
    "entityName": null,
    "entityOperation": null,
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "PUT",
    "path": "inventory-cycle-count/cycleCounts/workEfforts",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.workeffort.workeffort.WorkEffort",
    "entityOperation": "update",
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "PUT",
    "path": "inventory-cycle-count/cycleCounts/workEfforts/{workEffortId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.workeffort.workeffort.WorkEffort",
    "entityOperation": "update",
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "GET",
    "path": "inventory-cycle-count/cycleCounts/workEfforts/{workEffortId}",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.workeffort.workeffort.WorkEffort",
    "entityOperation": "one",
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "GET",
    "path": "inventory-cycle-count/cycleCounts/workEfforts/{workEffortId}/sessions",
    "serviceName": null,
    "entityName": "co.hotwax.warehouse.InventoryCountImport",
    "entityOperation": "list",
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "POST",
    "path": "inventory-cycle-count/cycleCounts/workEfforts/{workEffortId}/sessions",
    "serviceName": null,
    "entityName": "co.hotwax.warehouse.InventoryCountImport",
    "entityOperation": "create",
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "GET",
    "path": "inventory-cycle-count/cycleCounts/workEfforts/{workEffortId}/reviews",
    "serviceName": null,
    "entityName": "co.hotwax.warehouse.InventoryCountReview",
    "entityOperation": "list",
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "GET",
    "path": "inventory-cycle-count/cycleCounts/workEfforts/{workEffortId}/reviews/count",
    "serviceName": null,
    "entityName": "co.hotwax.warehouse.InventoryCountReview",
    "entityOperation": "count",
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "GET",
    "path": "inventory-cycle-count/cycleCounts/workEfforts/{workEffortId}/count",
    "serviceName": null,
    "entityName": "co.hotwax.warehouse.InventoryCountImportAndItem",
    "entityOperation": "list",
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "PUT",
    "path": "inventory-cycle-count/cycleCounts/sessions/{inventoryCountImportId}",
    "serviceName": null,
    "entityName": "co.hotwax.warehouse.InventoryCountImport",
    "entityOperation": "update",
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "GET",
    "path": "inventory-cycle-count/cycleCounts/sessions/{inventoryCountImportId}",
    "serviceName": null,
    "entityName": "co.hotwax.warehouse.InventoryCountImport",
    "entityOperation": "one",
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "PUT",
    "path": "inventory-cycle-count/cycleCounts/sessions/{inventoryCountImportId}/items",
    "serviceName": "co.hotwax.cycleCount.InventoryCountServices.store#InventoryCountImportItem",
    "entityName": null,
    "entityOperation": null,
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "GET",
    "path": "inventory-cycle-count/cycleCounts/sessions/{inventoryCountImportId}/items",
    "serviceName": null,
    "entityName": "co.hotwax.warehouse.InventoryCountImportItemAndInventory",
    "entityOperation": "list",
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "DELETE",
    "path": "inventory-cycle-count/cycleCounts/sessions/{inventoryCountImportId}/items",
    "serviceName": null,
    "entityName": "co.hotwax.warehouse.InventoryCountImportItem",
    "entityOperation": "delete",
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "GET",
    "path": "inventory-cycle-count/cycleCounts/sessions/{inventoryCountImportId}/items/count",
    "serviceName": null,
    "entityName": "co.hotwax.warehouse.InventoryCountImportItem",
    "entityOperation": "count",
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "POST",
    "path": "inventory-cycle-count/cycleCounts/sessions/{inventoryCountImportId}/cloneDirectedCount",
    "serviceName": "co.hotwax.cycleCount.InventoryCountServices.clone#DirectedCountImport",
    "entityName": null,
    "entityOperation": null,
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "GET",
    "path": "inventory-cycle-count/cycleCounts/sessions/{inventoryCountImportId}/lock",
    "serviceName": null,
    "entityName": "co.hotwax.warehouse.InventoryCountImportLock",
    "entityOperation": "list",
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "POST",
    "path": "inventory-cycle-count/cycleCounts/sessions/{inventoryCountImportId}/lock",
    "serviceName": "co.hotwax.cycleCount.InventoryCountServices.create#SessionLock",
    "entityName": null,
    "entityOperation": null,
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "PUT",
    "path": "inventory-cycle-count/cycleCounts/sessions/{inventoryCountImportId}/lock",
    "serviceName": null,
    "entityName": "co.hotwax.warehouse.InventoryCountImportLock",
    "entityOperation": "update",
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "PUT",
    "path": "inventory-cycle-count/cycleCounts/sessions/{inventoryCountImportId}/release",
    "serviceName": null,
    "entityName": "co.hotwax.warehouse.InventoryCountImportLock",
    "entityOperation": "update",
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "POST",
    "path": "inventory-cycle-count/cycleCounts/export",
    "serviceName": "co.hotwax.cycleCount.InventoryCountServices.queue#CycleCountsToExport",
    "entityName": null,
    "entityOperation": null,
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "GET",
    "path": "inventory-cycle-count/cycleCounts/export/{systemMessageId}",
    "serviceName": "co.hotwax.cycleCount.InventoryCountServices.get#ExportedCycleCounts",
    "entityName": null,
    "entityOperation": null,
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "GET",
    "path": "inventory-cycle-count/diagnostics",
    "serviceName": "co.hotwax.cycleCount.InventoryCountServices.check#CycleCount",
    "entityName": null,
    "entityOperation": null,
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "POST",
    "path": "inventory-cycle-count/runSolrQuery",
    "serviceName": "co.hotwax.search.SearchServices.run#SolrQuery",
    "entityName": null,
    "entityOperation": null,
    "description": "Directed Cycle Count / Directed Cycle Count"
  },
  {
    "method": "GET",
    "path": "inventory-cycle-count/products",
    "serviceName": "co.hotwax.atp.AtpServices.get#Products",
    "entityName": null,
    "entityOperation": null,
    "description": "Directed Cycle Count / Directed Cycle Count"
  }
] as const;
export const serviceDefs = [
  {
    "name": "co.hotwax.poorti.TestTransferOrderFulfillmentServices.testCreateToShipment#StoreFulfillToCompleteFulfillment",
    "description": "Test service to verify Create TO Shipment for the scenario of Store Fulfilled TO and all items all\n            quantity are included in the shipment.\n            Success Criteria for this scenario:\n            TO_SHIPMENT_CREATION_SUCCESSFUL, TO_SHIPMENT_STATUS_CHECK_SUCCESSFUL (SHIPMENT_PACKED), ORDER_SHIPMENT_COUNT_CHECK_SUCCESSFUL",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "shipmentId",
        "required": false,
        "type": null
      },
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
    "name": "co.hotwax.poorti.TestTransferOrderFulfillmentServices.testShipToShipment#ToFulfillOnlyCompleteFulfillment",
    "description": "Test service to verify Ship TO Shipment for the scenario of TO which is of type TO_Fulfill_Only and all\n            items all quantity have been included in the shipment creation.\n            Success Criteria for this scenario:\n            TO_SHIPMENT_STATUS_CHECK_SUCCESSFUL (SHIPMENT_SHIPPED), TO_SHIPMENT_TRACKING_NO_CHECK_SUCCESSFUL,\n            ORDER_ITEM_STATUS_COMPLETED_CHECK_SUCCESSFUL, ORDER_STATUS_COMPLETED_CHECK_SUCCESSFUL,\n            ORDER_ITEM_ISSUANCE_QUANTITY_CHECK_SUCCESSFUL",
    "inParams": [
      {
        "name": "shipmentId",
        "required": true,
        "type": null
      },
      {
        "name": "trackingIdNumber",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentRouteSegmentId",
        "required": true,
        "type": null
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
    "name": "co.hotwax.poorti.TestTransferOrderFulfillmentServices.testShipToShipment#ToFulfillAndReceiveCompleteFulfillment",
    "description": "Test service to verify Ship TO Shipment for the scenario of TO which is of type TO_Fulfill_And_Receive and\n            all items all quantity have been included in the shipment creation.\n            Success Criteria for this scenario:\n            TO_SHIPMENT_STATUS_CHECK_SUCCESSFUL (SHIPMENT_SHIPPED), TO_SHIPMENT_TRACKING_NO_CHECK_SUCCESSFUL,\n            ORDER_ITEM_STATUS_PENDING_RECEIPT_CHECK_SUCCESSFUL, ORDER_STATUS_APPROVED_CHECK_SUCCESSFUL,\n            ORDER_ITEM_ISSUANCE_QUANTITY_CHECK_SUCCESSFUL",
    "inParams": [
      {
        "name": "shipmentId",
        "required": true,
        "type": null
      },
      {
        "name": "trackingIdNumber",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentRouteSegmentId",
        "required": true,
        "type": null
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
    "name": "co.hotwax.poorti.TestTransferOrderFulfillmentServices.testCreateToShipment#StoreFulfillToPartialQtyFulfillment",
    "description": "Test service to verify Create TO Shipment for the scenario of Store Fulfilled TO partial fulfillment.\n            For the partial quantity scenario, we will create the shipment with shipment quantity = (orderItem.quantity - 1)\n            in this test service.\n            Success Criteria for this scenario:\n            TO_SHIPMENT_CREATION_SUCCESSFUL, TO_SHIPMENT_STATUS_CHECK_SUCCESSFUL (SHIPMENT_PACKED),\n            SHIPMENT_ORDER_ITEM_QUANTITY_CHECK_SUCCESSFUL",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "shipmentId",
        "required": false,
        "type": null
      },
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
    "name": "co.hotwax.poorti.TestTransferOrderFulfillmentServices.testShipToShipment#StoreFulfillToPartialQtyFulfillment",
    "description": "Test service to verify Ship TO Shipment for the scenario of Store Fulfilled TO partial fulfillment.\n            Success Criteria for this scenario:\n            TO_SHIPMENT_STATUS_CHECK_SUCCESSFUL (SHIPMENT_SHIPPED), TO_SHIPMENT_TRACKING_NO_CHECK_SUCCESSFUL,\n            ORDER_ITEM_PENDING_FULFILL_CHECK_SUCCESSFUL, ORDER_STATUS_APPROVED_CHECK_SUCCESSFUL,\n            ORDER_ITEM_ISSUANCE_QUANTITY_CHECK_SUCCESSFUL",
    "inParams": [
      {
        "name": "shipmentId",
        "required": true,
        "type": null
      },
      {
        "name": "trackingIdNumber",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentRouteSegmentId",
        "required": true,
        "type": null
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
    "name": "co.hotwax.poorti.TestTransferOrderFulfillmentServices.testFulfillTo#ToFulfillOnlyCompleteFulfillment",
    "description": "Test service to verify Fulfillment of TO for the scenario of TO_Fulfill_Only and all\n            items all quantity have been included in the shipment.\n            This is like an integration test service which will call below services.\n                1. testCreateToShipment#StoreFulfillToCompleteFulfillment\n                2. testShipToShipment#ToFulfillOnlyCompleteFulfillment",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "shipmentId",
        "required": false,
        "type": null
      },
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
    "name": "co.hotwax.poorti.TestTransferOrderFulfillmentServices.testFulfillTo#PartialFulfillment",
    "description": "Test service to verify Fulfillment of TO for the scenario of TO_Fulfill_Only or TO_Fulfill_And_Receive and\n            partial quantity (OrderItem.quantity - 1) have been included in the shipment.\n            This is like an integration test service which will call below services.\n                1. testCreateToShipment#StoreFulfillToPartialQtyFulfillment\n                2. testShipToShipment#StoreFulfillToPartialQtyFulfillment",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "shipmentId",
        "required": false,
        "type": null
      },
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
    "name": "co.hotwax.poorti.TestTransferOrderFulfillmentServices.testFulfillTo#ToFulfillAndReceiveCompleteFulfillment",
    "description": "Test service to verify Fulfillment of TO for the scenario of TO_Fulfill_And_Receive and all\n            items all quantity have been included in the shipment.\n            This is like an integration test service which will call below services.\n                1. testCreateToShipment#StoreFulfillToCompleteFulfillment\n                2. testShipToShipment#ToFulfillAndReceiveCompleteFulfillment",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "shipmentId",
        "required": false,
        "type": null
      },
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
    "name": "co.hotwax.poorti.TestTransferOrderFulfillmentServices.testReceiveTo#CompleteQuantity",
    "description": "Test service to verify Receive TO for the scenario where all items all quantity is being received.\n            To verify over-receiving, set the isOverReceive parameter to true.\n            Success Criteria for this scenario:\n            ORDER_ITEM_RECEIPT_QUANTITY_CHECK_SUCCESSFUL, ORDER_COMPLETED_CHECK_SUCCESSFUL,\n            ORDER_ITEM_COMPLETED_CHECK_SUCCESSFUL",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "isOverReceive",
        "required": false,
        "type": "Boolean"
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
    "name": "co.hotwax.poorti.TestTransferOrderFulfillmentServices.testReceiveTo#PartialQuantity",
    "description": "Test service to verify Receive TO for the scenario where all items partial quantity is being received.\n            For partial quantity receiving, we will set the receivedQty = (orderItem.quantity - 1).\n            To verify Receive And Close, set the isReceiveAndClose parameter to true.\n            Success Criteria for this scenario:\n            ORDER_ITEM_RECEIPT_QUANTITY_CHECK_SUCCESSFUL, ORDER_STATUS_CHECK_SUCCESSFUL,\n            ORDER_ITEM_STATUS_CHECK_SUCCESSFUL",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "isReceiveAndClose",
        "required": false,
        "type": "Boolean"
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
    "name": "co.hotwax.poorti.TestTransferOrderFulfillmentServices.testReceiveTo#NewProduct",
    "description": "Test service to verify Receive TO for the scenario to receive new product which is not part of the TO.\n            This service will receive a new product not in the TO with quantityAccepted = 3.\n            Success Criteria for this scenario:\n            TO_NEW_PRODUCT_RECEIPT_SUCCESSFUL",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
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
    "name": "co.hotwax.poorti.TestTransferOrderFulfillmentServices.testReject#TransferOrder",
    "description": "Test service to verify Reject TO.\n            Success Criteria for this scenario: REJECTED_ORDER_ITEM_CHECK_SUCCESSFUL, OISGIR_DELETED_CHECK_SUCCESSFUL",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "rejectionReasonId",
        "required": false,
        "type": null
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
    "name": "co.hotwax.poorti.TestTransferOrderFulfillmentServices.testCloseFulfillment#ToFulfillOnlyPartialQtyShipment",
    "description": "Test service to verify close fulfillment for Fulfill Only TO with partial fulfillment.\n            This is like an integration test service which will call below services first, and then verify close fulfillment.\n                1. testCreateToShipment#StoreFulfillToPartialQtyFulfillment\n                2. testShipToShipment#StoreFulfillToPartialQtyFulfillment\n            Success Criteria for this scenario: ORDER_ITEM_STATUS_AND_CANCEL_QTY_CHECK_SUCCESSFUL, ORDER_STATUS_CHECK_SUCCESSFUL",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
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
    "name": "co.hotwax.poorti.TestTransferOrderFulfillmentServices.testCloseFulfillment#ToFulfillAndReceivePartialQtyShipment",
    "description": "Test service to verify close fulfillment for Fulfill And Receive TO with partial fulfillment.\n            This is like an integration test service which will call below services first, and then verify close fulfillment.\n                1. testCreateToShipment#StoreFulfillToPartialQtyFulfillment\n                2. testShipToShipment#StoreFulfillToPartialQtyFulfillment\n            Success Criteria for this scenario:",
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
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
    "name": "co.hotwax.poorti.PoortiHelperServices.get#ReturnGrandTotal",
    "description": null,
    "inParams": [
      {
        "name": "returnId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "returnGrandTotal",
        "required": false,
        "type": "BigDecimal"
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.PoortiHelperServices.get#ShipmentTotal",
    "description": null,
    "inParams": [
      {
        "name": "shipmentId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "shipmentTotal",
        "required": false,
        "type": "BigDecimal"
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.PoortiHelperServices.convert#Uom",
    "description": null,
    "inParams": [
      {
        "name": "weight",
        "required": true,
        "type": "BigDecimal"
      },
      {
        "name": "fromUomId",
        "required": true,
        "type": null
      },
      {
        "name": "toUomId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "convertedWeight",
        "required": false,
        "type": "BigDecimal"
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.PoortiMigrationTransferOrderServices.migrate#TransferOrderHeaders",
    "description": "Migration of Transfer Orders to update the statusFlowId in Order Header.",
    "inParams": [
      {
        "name": "orderIds",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": [
      {
        "name": "transferOrdersCount",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "updatedTransferOrdersCount",
        "required": false,
        "type": "Integer"
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.PoortiMigrationTransferOrderServices.migrate#TransferOrderItems",
    "description": "Migration of Approved Transfer Order Items in ITEM_APPROVED status to update the OI Status to either\n            ITEM_PENDING_FULFILL or ITEM_PENDING_RECEIPT or ITEM_COMPLETED.",
    "inParams": [
      {
        "name": "orderIds",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": [
      {
        "name": "approvedTransferOrdersCount",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "updatedTransferOrderItemsCount",
        "required": false,
        "type": "Integer"
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.PoortiMigrationTransferOrderServices.update#TransferOrderItemStatus",
    "description": null,
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "statusFlowId",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "updatedTransferOrderItemsCount",
        "required": false,
        "type": "Integer"
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.PoortiMigrationTransferOrderServices.migrate#ShipmentReceipts",
    "description": "Migration of ShipmentReceipt to link with Order Item and create OrderShipment record.",
    "inParams": [
      {
        "name": "receiptIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "systemMessageTypeId",
        "required": false,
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
        "name": "shipmentReceiptsCount",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "updatedShipmentReceiptsCount",
        "required": false,
        "type": "Integer"
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.PoortiMigrationTransferOrderServices.link#ShipmentReceipt",
    "description": null,
    "inParams": [
      {
        "name": "receiptId",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "updatedShipmentReceiptsCount",
        "required": false,
        "type": "Integer"
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.PoortiMigrationTransferOrderServices.migrate#InTransferShipmentItems",
    "description": "Migration of IN_TRANSFER Shipment Items to link with Order i.e. create OrderShipment records.\n            This is only for IN_TRANSFER Shipments with status PURCH_SHIP_SHIPPED.",
    "inParams": [
      {
        "name": "shipmentIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "statusId",
        "required": false,
        "type": null
      },
      {
        "name": "systemMessageTypeId",
        "required": false,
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
        "name": "inTransferShipmentItemsCount",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "inTransferOrderShipmentsCreatedCount",
        "required": false,
        "type": "Integer"
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.PoortiMigrationTransferOrderServices.link#ShipmentItemAndOrder",
    "description": null,
    "inParams": [],
    "outParams": [
      {
        "name": "inTransferOrderShipmentsCreatedCount",
        "required": false,
        "type": "Integer"
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.PoortiMigrationTransferOrderServices.migrate#InTransferShipments",
    "description": "Migration of In Transfer Shipments to update the type to OUT_TRANSFER and status to SHIPMENT_SHIPPED.",
    "inParams": [
      {
        "name": "shipmentIds",
        "required": false,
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
        "name": "inTransferShipmentsCount",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "updatedInTransferShipmentsCount",
        "required": false,
        "type": "Integer"
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.PoortiMigrationTransferOrderServices.update#InTransferShipment",
    "description": null,
    "inParams": [
      {
        "name": "shipmentId",
        "required": true,
        "type": null
      },
      {
        "name": "shipmentTypeId",
        "required": false,
        "type": null
      },
      {
        "name": "statusId",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "updatedInTransferShipmentsCount",
        "required": false,
        "type": "Integer"
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.PoortiMigrationTransferOrderServices.migrate#OutTransferShipments",
    "description": "Migration of Out Transfer Shipments which are in Shipped Status and external ID is null, to delete the\n            OrderShipment record i.e. de-link the shipment and order. This is required to run after the\n            migrate#InTransferShipments is run, else multiple OUT_TRANSFER Shipments will exist and we need the\n            Shipment with external ID not null for the scenarios where TO integration with NetSuite.\n            IMP Run the old Transfer Order Fulfilled Order Items Feed so that all shipments shipped can be synced with\n            external system like NetSuite.",
    "inParams": [
      {
        "name": "shipmentIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "systemMessageTypeId",
        "required": false,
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
        "name": "outTransferShipmentsCount",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "deletedOutTransferOrderShipmentsCount",
        "required": false,
        "type": "Integer"
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.PoortiMigrationTransferOrderServices.delete#OutTransferOrderShipment",
    "description": null,
    "inParams": [
      {
        "name": "shipmentId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "deletedCount",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "csvRows",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.PoortiMigrationServices.migrate#InProgressShipment",
    "description": null,
    "inParams": [
      {
        "name": "shipmentId",
        "required": false,
        "type": null
      },
      {
        "name": "facilityId",
        "required": false,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.PoortiMigrationServices.migrate#LegacyFulfillmentAccess",
    "description": null,
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.TransferOrderFulfillmentServices.create#TransferOrderShipment",
    "description": "Creates Shipment of type OUT_TRANSFER for the Transfer Order Items to be fulfilled.",
    "inParams": [
      {
        "name": "payload",
        "required": true,
        "type": "Map"
      }
    ],
    "outParams": [
      {
        "name": "shipmentId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.TransferOrderFulfillmentServices.print#TransferOrderPicklist",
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
    "name": "co.hotwax.poorti.TransferOrderFulfillmentServices.ship#TransferOrderShipment",
    "description": "Ship a Transfer Order Shipment.\n            The service will update the trackingIdNumber, create Item Issuance, Inventory Item Detail and update the Shipment as SHIPMENT_SHIPPED.",
    "inParams": [
      {
        "name": "shipmentId",
        "required": true,
        "type": null
      },
      {
        "name": "trackingIdNumber",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentRouteSegmentId",
        "required": true,
        "type": null
      },
      {
        "name": "carrierPartyId",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentMethodTypeId",
        "required": false,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.TransferOrderFulfillmentServices.receive#TransferOrderOld",
    "description": "Service to receive Transfer Order Items.",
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
        "name": "receivedDateTime",
        "required": false,
        "type": "Timestamp"
      },
      {
        "name": "items",
        "required": true,
        "type": "List"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.TransferOrderFulfillmentServices.get#TransferOrderShipments",
    "description": "Service to get Transfer Order Shipments and its details.\n            This is being used to fetch all details for the Completed tab of transfer-order-details page and\n            transfer-shipment-review page in Fulfillment app.",
    "inParams": [
      {
        "name": "orderId",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentId",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentStatusId",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "shipments",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.TransferOrderFulfillmentServices.update#TransferOrderShipment",
    "description": "Updates Shipment for Transfer Order",
    "inParams": [
      {
        "name": "payload",
        "required": true,
        "type": "Map"
      }
    ],
    "outParams": [
      {
        "name": "shipmentId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.TransferOrderFulfillmentServices.reject#TransferOrder",
    "description": "Service to reject the Transfer Order.\n            The Transfer Order will be moved to REJECTED_ITM_PARKING facility and the reservations will be cancelled.\n            The Inventory Variance will be logged as per handling in reject#OrderItem oms service.",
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
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.TransferOrderFulfillmentServices.close#TransferOrderItemFulfillment",
    "description": "Service to close Transfer Order Item Fulfillment.\n            This will set the OrderItem.cancelQuantity for the remaining quantity to be fulfilled if any, cancel\n            the remaining reservations and set the item status to the next eligible Item Status based on the statusFlowId\n            associated with the Transfer Order i.e. either ITEM_COMPLETED or ITEM_PENDING_RECEIPT for TO_Fulfill_Only\n            and TO_Fulfill_And_Receive orders respectively.\n            If the item is not yet shipped i.e. 0 quantity fulfilled, the item will be Cancelled in that scenario.\n            The Order Status will be updated according to the item status change.",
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
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.TransferOrderFulfillmentServices.reconcile#TransferOrderReceipts",
    "description": "Reconcile Transfer Order Receipt records to link the receipt created against the Order Item with the Shipment.\n            Eg scenario - Wh to Store TO where TO is imported and receipts created against the order before the Shipment\n            is imported in OMS from external system like NetSuite.\n            For this, the assumption is that the record for OrderShipment for the TO item exists.",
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
      }
    ],
    "outParams": [
      {
        "name": "unReconciledReceiptsCount",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "updatedReconciledReceiptsCount",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "createdReconciledReceiptsCount",
        "required": false,
        "type": "Integer"
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.TransferOrderFulfillmentServices.reconcile#TransferOrderItemReceipt",
    "description": "Reconcile ShipmentReceipt records to link the receipt created against the Order Item with the Shipment.\n            for an order item.\n            Eg scenario - Wh to Store TO where TO is imported and receipts created against the order before the Shipment\n            is imported in OMS from external system like NetSuite.\n            For this, the assumption is that the record for OrderShipment for the TO item exists.",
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
        "name": "shipmentReceiptsCount",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "updatedShipmentReceiptsCount",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "createdShipmentReceiptsCount",
        "required": false,
        "type": "Integer"
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.TransferOrderFulfillmentServices.get#TransferShipmentOrders",
    "description": null,
    "inParams": [
      {
        "name": "orderId",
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
        "name": "orderName",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentStatusId",
        "required": false,
        "type": null
      },
      {
        "name": "fromShipmentShippedDate",
        "required": false,
        "type": null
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
    "name": "co.hotwax.poorti.TransferOrderFulfillmentServices.get#TransferOrderShipmentPackage",
    "description": "Service to get Transfer Order Shipment Packages.\n            This is being used to fetch the package level details for the Shipped TOs be able to search\n            by tracking number and order name in the Receiving app.",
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
        "name": "shipmentId",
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
        "name": "shipmentStatusId",
        "required": false,
        "type": null
      },
      {
        "name": "trackingNumber",
        "required": false,
        "type": null
      },
      {
        "name": "fromShipmentPackageCreatedDate",
        "required": false,
        "type": null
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
      }
    ],
    "outParams": [
      {
        "name": "shipmentPackagesCount",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "shipmentPackages",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.TransferOrderFulfillmentServices.receive#TransferOrder",
    "description": "Service to receive Transfer Order Items.\n            This will handle scenarios of receiving existing and/or new product in the Transfer Order.",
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
        "name": "receivedDateTime",
        "required": false,
        "type": "Timestamp"
      },
      {
        "name": "items",
        "required": true,
        "type": "List"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.FulfillmentServices.create#SalesOrderShipment",
    "description": null,
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "shipGroupSeqId",
        "required": true,
        "type": null
      },
      {
        "name": "orderItems",
        "required": false,
        "type": "List"
      },
      {
        "name": "packageName",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "shipmentId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.FulfillmentServices.create#OrderFulfillmentWave",
    "description": null,
    "inParams": [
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
        "name": "statusId",
        "required": false,
        "type": null
      },
      {
        "name": "pickers",
        "required": false,
        "type": "List"
      },
      {
        "name": "orderItems",
        "required": false,
        "type": "List"
      },
      {
        "name": "packageName",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "shipmentIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "picklistId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.FulfillmentServices.get#RatesAndShippingLabel",
    "description": "Service to do Rate Shopping and get Shipping Label, running after create OrderFulfillmentWave service",
    "inParams": [
      {
        "name": "facilityId",
        "required": true,
        "type": null
      },
      {
        "name": "shipmentIds",
        "required": true,
        "type": "List"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.FulfillmentServices.reinitialize#Shipment",
    "description": null,
    "inParams": [
      {
        "name": "shipmentId",
        "required": false,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.FulfillmentServices.pack#Shipments",
    "description": "Pack shipments",
    "inParams": [
      {
        "name": "shipments",
        "required": true,
        "type": "List"
      }
    ],
    "outParams": [
      {
        "name": "packedShipmentIds",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.FulfillmentServices.pack#Shipment",
    "description": "Packs a shipment, updates its status, and marks related picklist items as picked.",
    "inParams": [
      {
        "name": "shipmentId",
        "required": true,
        "type": null
      },
      {
        "name": "facilityId",
        "required": true,
        "type": null
      },
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "shipmentPackageContents",
        "required": false,
        "type": "List"
      },
      {
        "name": "rejectedOrderItems",
        "required": false,
        "type": "List"
      },
      {
        "name": "trackingCode",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "packedShipmentId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.FulfillmentServices.unpack#Shipment",
    "description": "Unpack a shipment, updates its status to approved and change fulfillment status to InProgress on SOLR .",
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
    "name": "co.hotwax.poorti.FulfillmentServices.create#ExternalInventoryReset",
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
    "name": "co.hotwax.poorti.FulfillmentServices.receive#ShipmentItem",
    "description": null,
    "inParams": [
      {
        "name": "facilityId",
        "required": true,
        "type": null
      },
      {
        "name": "productId",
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
        "name": "reasonEnumId",
        "required": false,
        "type": null
      },
      {
        "name": "quantityAccepted",
        "required": true,
        "type": "BigDecimal"
      },
      {
        "name": "quantityRejected",
        "required": false,
        "type": "BigDecimal"
      },
      {
        "name": "receivedByUserLoginId",
        "required": false,
        "type": null
      },
      {
        "name": "receivedDateTime",
        "required": false,
        "type": "Timestamp"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.FulfillmentServices.receive#PurchaseShipment",
    "description": null,
    "inParams": [
      {
        "name": "shipmentId",
        "required": true,
        "type": null
      },
      {
        "name": "statusId",
        "required": true,
        "type": null
      },
      {
        "name": "destinationFacilityId",
        "required": true,
        "type": null
      },
      {
        "name": "shipmentItems",
        "required": true,
        "type": "List"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.FulfillmentServices.create#PhysicalInventory",
    "description": null,
    "inParams": [
      {
        "name": "physicalInventoryDate",
        "required": false,
        "type": "Timestamp"
      },
      {
        "name": "partyId",
        "required": false,
        "type": null
      },
      {
        "name": "generalComments",
        "required": false,
        "type": null
      },
      {
        "name": "inventoryItemVariances",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.FulfillmentServices.approve#Shipment",
    "description": null,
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
    "name": "co.hotwax.poorti.FulfillmentServices.ship#Shipments",
    "description": "Pack shipments",
    "inParams": [
      {
        "name": "shipmentIds",
        "required": true,
        "type": "List"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.FulfillmentServices.ship#Shipment",
    "description": null,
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
    "name": "co.hotwax.poorti.FulfillmentServices.quickShip#OrderShipGroup",
    "description": null,
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "orderItems",
        "required": true,
        "type": "List"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.FulfillmentServices.update#OrderItemFulfillmentStatus",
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
        "name": "fulfillmentStatus",
        "required": true,
        "type": null
      },
      {
        "name": "facilityId",
        "required": false,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.FulfillmentServices.get#Shipments",
    "description": "Service to get Inventory Count Import Item details.",
    "inParams": [
      {
        "name": "productStoreId",
        "required": false,
        "type": null
      },
      {
        "name": "keyword",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentId",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentMethodTypeIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "carrierPartyId",
        "required": false,
        "type": null
      },
      {
        "name": "orderId",
        "required": false,
        "type": null
      },
      {
        "name": "picklistId",
        "required": false,
        "type": null
      },
      {
        "name": "statusId",
        "required": false,
        "type": "List"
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
        "name": "shippedDateFrom",
        "required": false,
        "type": "Timestamp"
      },
      {
        "name": "originFacilityId",
        "required": false,
        "type": null
      },
      {
        "name": "orderBy",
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
      },
      {
        "name": "customParametersMap",
        "required": false,
        "type": "Map"
      }
    ],
    "outParams": [
      {
        "name": "shipments",
        "required": false,
        "type": "List"
      },
      {
        "name": "shipmentCount",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.FulfillmentServices.get#ShipmentPackageRouteSegDetails",
    "description": null,
    "inParams": [
      {
        "name": "shipmentId",
        "required": true,
        "type": null
      },
      {
        "name": "pageIndex",
        "required": false,
        "type": null
      },
      {
        "name": "pageSize",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "shipmentPackageRouteSegDetails",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.FulfillmentServices.get#ShipmentFacets",
    "description": "Service to get Carriers and shipment methods facets from shipments.",
    "inParams": [
      {
        "name": "productStoreId",
        "required": false,
        "type": null
      },
      {
        "name": "originFacilityId",
        "required": true,
        "type": null
      },
      {
        "name": "keyword",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentId",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentMethodTypeIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "carrierPartyId",
        "required": false,
        "type": null
      },
      {
        "name": "orderId",
        "required": false,
        "type": null
      },
      {
        "name": "picklistId",
        "required": false,
        "type": null
      },
      {
        "name": "statusId",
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
        "name": "shippedDateFrom",
        "required": false,
        "type": "Timestamp"
      },
      {
        "name": "customParametersMap",
        "required": false,
        "type": "Map"
      }
    ],
    "outParams": [
      {
        "name": "carrierPartyIds",
        "required": false,
        "type": "List"
      },
      {
        "name": "shipmentMethodTypeIds",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.FulfillmentServices.print#Picklist",
    "description": null,
    "inParams": [
      {
        "name": "picklistId",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.FulfillmentServices.print#PicklistCsv",
    "description": null,
    "inParams": [
      {
        "name": "picklistId",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.FulfillmentServices.print#Label",
    "description": null,
    "inParams": [
      {
        "name": "shipmentId",
        "required": true,
        "type": "List"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.FulfillmentServices.print#Manifest",
    "description": null,
    "inParams": [
      {
        "name": "facilityId",
        "required": true,
        "type": null
      },
      {
        "name": "carrierPartyId",
        "required": true,
        "type": null
      },
      {
        "name": "manifestContentId",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.FulfillmentServices.print#PackingSlip",
    "description": null,
    "inParams": [
      {
        "name": "shipmentId",
        "required": true,
        "type": "List"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.FulfillmentServices.print#PackingSlipAndLabel",
    "description": null,
    "inParams": [
      {
        "name": "shipmentId",
        "required": true,
        "type": "List"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.FulfillmentServices.update#ShipmentTracking",
    "description": null,
    "inParams": [
      {
        "name": "shipmentId",
        "required": true,
        "type": null
      },
      {
        "name": "trackingIdNumber",
        "required": true,
        "type": null
      },
      {
        "name": "shipmentRouteSegmentId",
        "required": true,
        "type": null
      },
      {
        "name": "shipmentPackageSeqId",
        "required": false,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.FulfillmentServices.update#ShipmentCarrierAndMethod",
    "description": null,
    "inParams": [
      {
        "name": "orderId",
        "required": false,
        "type": null
      },
      {
        "name": "shipGroupSeqId",
        "required": false,
        "type": null
      },
      {
        "name": "shippingEstimateAmount",
        "required": false,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.FulfillmentServices.update#RouteShipmentCarrierAndMethod",
    "description": null,
    "inParams": [
      {
        "name": "orderId",
        "required": false,
        "type": null
      },
      {
        "name": "shipGroupSeqId",
        "required": false,
        "type": null
      },
      {
        "name": "shippingEstimateAmount",
        "required": false,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.FulfillmentServices.get#InventoryAvailableByFacility",
    "description": null,
    "inParams": [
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
        "type": null
      },
      {
        "name": "qoh",
        "required": false,
        "type": null
      },
      {
        "name": "minimumStock",
        "required": false,
        "type": null
      },
      {
        "name": "computedAtp",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.FulfillmentServices.reject#OutstandingOrders",
    "description": null,
    "inParams": [
      {
        "name": "facilityId",
        "required": true,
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
        "name": "rejectComments",
        "required": false,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.FulfillmentServices.reject#InProgressOrders",
    "description": null,
    "inParams": [
      {
        "name": "facilityId",
        "required": true,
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
        "name": "rejectComments",
        "required": false,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.FulfillmentServices.encode#Base64",
    "description": null,
    "inParams": [
      {
        "name": "shipmentId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "labels",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.FulfillmentServices.create#ShipmentPackage",
    "description": null,
    "inParams": [],
    "outParams": [
      {
        "name": "shipmentId",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentPackageSeqId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.FulfillmentServices.delete#OrderShipmentPackageAndItem",
    "description": null,
    "inParams": [
      {
        "name": "shipmentId",
        "required": true,
        "type": null
      },
      {
        "name": "shipmentItemSeqId",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.oms.connector.OrderServices.update#TOItemStatusAndReservation",
    "description": "Update/Delete order item reservation on Shipment Shipped for Transfer Orders using SECA rule, and\n            update the Order Item status for all the items in the Transfer Shipment to the next eligible Item Status based\n            on the statusFlowId associated with the Transfer Order.",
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
    "name": "co.hotwax.poorti.picking.PickProfileServices.create#PickList",
    "description": null,
    "inParams": [
      {
        "name": "orders",
        "required": true,
        "type": "List"
      }
    ],
    "outParams": [
      {
        "name": "picklistId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.picking.PickProfileServices.get#PickProfileGroupSchedule",
    "description": null,
    "inParams": [
      {
        "name": "profileGroupId",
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
    "name": "co.hotwax.poorti.picking.PickProfileServices.store#PickProfileSchedule",
    "description": null,
    "inParams": [
      {
        "name": "profileGroupId",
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
  },
  {
    "name": "co.hotwax.poorti.picking.PickProfileServices.scheduleNow#PickProfileGroup",
    "description": "This service schedules the pick profile process for an Pick Profile Group.\n            If the profile group schedule is not configured, the service will first create a schedule with a \"pause\" status (i.e., pause = \"Y\"),\n            then service will trigger the framework to schedule the pick profile group for immediate processing.\n            The service utilizes the ScheduleJob functionality to initiate the process.\n            Parameters for this execution are retrieved from the ServiceJobParameter.\n            It's important to note that this service is designed to handle Pick Profile Groups and not intended for scheduling individual orders.",
    "inParams": [
      {
        "name": "profileGroupId",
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
    "name": "co.hotwax.poorti.picking.PickProfileServices.run#PickProfileGroup",
    "description": "The action initiates the processing or execution sequence for an PickProfile within the system.\n            This procedure is crucial for managing and directing orders through the appropriate fulfillment pathways based on predefined criteria and rules set within the PickProfile Group.\n            This service is designed to retrieve active pick profiles for a specified PickProfileGroup based on their sequence number.\n            It aims to prioritize and organize pick process efficiently, ensuring that orders are picked according to pre-established sequences.",
    "inParams": [
      {
        "name": "profileGroupId",
        "required": true,
        "type": null
      },
      {
        "name": "profileId",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "picklistCount",
        "required": false,
        "type": "Long"
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.picking.PickProfileServices.run#PickProfile",
    "description": null,
    "inParams": [
      {
        "name": "profileId",
        "required": true,
        "type": null
      },
      {
        "name": "maxItemCount",
        "required": false,
        "type": "Integer"
      }
    ],
    "outParams": [
      {
        "name": "picklistCount",
        "required": false,
        "type": "Long"
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.shipping.OmsRestShippingServices.do#RateShopping",
    "description": "Do Rate Shopping from Third Party Shipping Services",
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
    "name": "co.hotwax.poorti.shipping.OmsRestShippingServices.void#ShipmentLabel",
    "description": "Void shipping label from Third Party Shipping Services",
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
    "name": "co.hotwax.poorti.shipping.OmsRestShippingServices.retry#ShippingLabel",
    "description": "Retry Shipping Label, this would handle do rate shopping and accept shipment accordingly",
    "inParams": [
      {
        "name": "forceRateShop",
        "required": false,
        "type": null
      },
      {
        "name": "generateLabel",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentIds",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.shipping.OmsRestShippingServices.generate#Manifest",
    "description": "Generate manifest for carrier from Third Party Shipping Services",
    "inParams": [
      {
        "name": "facilityId",
        "required": true,
        "type": null
      },
      {
        "name": "carrierPartyId",
        "required": true,
        "type": null
      },
      {
        "name": "manifestGenerateServiceName",
        "required": false,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.shipping.OmsRestShippingServices.get#ShippingRates",
    "description": "Get Shipping Rates From Third Party Shipping Services",
    "inParams": [
      {
        "name": "shipmentId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "shippingRates",
        "required": true,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.shipping.ShippingServices.do#RateShopping",
    "description": null,
    "inParams": [
      {
        "name": "shipmentId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "bestRate",
        "required": false,
        "type": "Map"
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.shipping.ShippingServices.call#RateRequest",
    "description": null,
    "inParams": [
      {
        "name": "requestMap",
        "required": true,
        "type": "Map"
      },
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "shippingRates",
        "required": false,
        "type": "List"
      },
      {
        "name": "isRateShoppingSupported",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "error",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.shipping.ShippingServices.prepare#RateRequestMap",
    "description": null,
    "inParams": [
      {
        "name": "shipmentId",
        "required": true,
        "type": null
      },
      {
        "name": "carrierPartyId",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "rateRequestOutMap",
        "required": false,
        "type": "Map"
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.shipping.ShippingServices.get#ShippingLabel",
    "description": "Prepare data for shipping label request.",
    "inParams": [
      {
        "name": "shipmentId",
        "required": true,
        "type": null
      },
      {
        "name": "carrierPartyId",
        "required": false,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.shipping.ShippingServices.void#ShipmentLabel",
    "description": "Voids the shipment package label by nullifying its fields",
    "inParams": [
      {
        "name": "shipmentId",
        "required": true,
        "type": null
      },
      {
        "name": "shipmentRouteSegmentId",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.shipping.ShippingServices.retry#ShippingLabel",
    "description": "Retry Shipping Label, this would handle do rate shopping and accept shipment accordingly",
    "inParams": [
      {
        "name": "forceRateShop",
        "required": false,
        "type": null
      },
      {
        "name": "generateLabel",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentIds",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.poorti.shipping.ShippingServices.get#ShippingRates",
    "description": "Service to get the all the shipping rates for the shipmentId.",
    "inParams": [
      {
        "name": "shipmentId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "shippingRates",
        "required": false,
        "type": "List"
      },
      {
        "name": "isRateShoppingSupported",
        "required": false,
        "type": "Boolean"
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.shipping.ShippingServices.check#UnigateEnabled",
    "description": null,
    "inParams": [
      {
        "name": "shipmentId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "unigateEnabled",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.poorti.shipping.ShippingServices.get#BillingAccountNumber",
    "description": null,
    "inParams": [
      {
        "name": "productStoreId",
        "required": true,
        "type": null
      },
      {
        "name": "carrierPartyId",
        "required": true,
        "type": null
      },
      {
        "name": "facilityId",
        "required": false,
        "type": null
      },
      {
        "name": "salesChannelEnumId",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "billingAccountNumber",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.cycleCount.InventoryCountServices.add#InventoryCountImportItems",
    "description": null,
    "inParams": [
      {
        "name": "inventoryCountImportId",
        "required": true,
        "type": null
      },
      {
        "name": "itemList",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": [
      {
        "name": "itemList",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.cycleCount.InventoryCountServices.upload#InventoryCountImports",
    "description": null,
    "inParams": [
      {
        "name": "uploadedFile",
        "required": true,
        "type": "org.apache.commons.fileupload.FileItem"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.cycleCount.InventoryCountServices.consume#InventoryCountImportCsv",
    "description": null,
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
    "name": "co.hotwax.cycleCount.InventoryCountServices.import#InventoryCount",
    "description": null,
    "inParams": [
      {
        "name": "countImportName",
        "required": true,
        "type": null
      },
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
        "name": "purposeType",
        "required": false,
        "type": null
      },
      {
        "name": "estimatedCompletionDate",
        "required": false,
        "type": null
      },
      {
        "name": "productId",
        "required": false,
        "type": null
      },
      {
        "name": "idType",
        "required": false,
        "type": null
      },
      {
        "name": "idValue",
        "required": false,
        "type": null
      },
      {
        "name": "estimatedStartDate",
        "required": false,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.cycleCount.InventoryCountServices.validate#InventoryCount",
    "description": null,
    "inParams": [],
    "outParams": [
      {
        "name": "errorList",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.cycleCount.InventoryCountServices.get#UploadedCsvFile",
    "description": null,
    "inParams": [
      {
        "name": "systemMessageId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "csvData",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.cycleCount.InventoryCountServices.findOrCreate#RejectedItemCycleCount",
    "description": null,
    "inParams": [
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
        "name": "inventoryCountImportItem",
        "required": false,
        "type": "Map"
      }
    ]
  },
  {
    "name": "co.hotwax.cycleCount.InventoryCountServices.approve#InventoryCountImport",
    "description": null,
    "inParams": [
      {
        "name": "countTypeEnumId",
        "required": false,
        "type": null
      },
      {
        "name": "productStoreId",
        "required": false,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.cycleCount.InventoryCountServices.store#InventoryCountImportItem",
    "description": null,
    "inParams": [
      {
        "name": "workEffortId",
        "required": false,
        "type": null
      },
      {
        "name": "inventoryCountImportId",
        "required": true,
        "type": null
      },
      {
        "name": "items",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.cycleCount.InventoryCountServices.create#PhysicalInventory",
    "description": "Creates an Inventory Variance Decision Reason entry.\n            If the decisionOutcomeEnumId = 'APPLIED', it also creates PhysicalInventory and InventoryItemVariance records.",
    "inParams": [
      {
        "name": "inventoryCountProductsList",
        "required": true,
        "type": "List"
      }
    ],
    "outParams": [
      {
        "name": "physicalInventoryId",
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
    "name": "co.hotwax.cycleCount.InventoryCountServices.clone#DirectedCountImport",
    "description": null,
    "inParams": [
      {
        "name": "inventoryCountImportId",
        "required": true,
        "type": null
      },
      {
        "name": "facilityAreaId",
        "required": false,
        "type": null
      },
      {
        "name": "countImportName",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "inventoryCountImportId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.cycleCount.InventoryCountServices.create#SessionLock",
    "description": null,
    "inParams": [
      {
        "name": "inventoryCountImportId",
        "required": true,
        "type": null
      },
      {
        "name": "deviceId",
        "required": false,
        "type": null
      },
      {
        "name": "userId",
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
      }
    ],
    "outParams": [
      {
        "name": "inventoryCountImportId",
        "required": false,
        "type": null
      },
      {
        "name": "fromDate",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.cycleCount.InventoryCountServices.get#CycleCounts",
    "description": null,
    "inParams": [
      {
        "name": "countType",
        "required": false,
        "type": null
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
        "name": "keyword",
        "required": false,
        "type": null
      },
      {
        "name": "createdDateFrom",
        "required": false,
        "type": null
      },
      {
        "name": "createdDateTo",
        "required": false,
        "type": null
      },
      {
        "name": "closedDate",
        "required": false,
        "type": null
      },
      {
        "name": "closedDateTo",
        "required": false,
        "type": null
      },
      {
        "name": "facilityId",
        "required": false,
        "type": null
      },
      {
        "name": "facilityId_op",
        "required": false,
        "type": null
      },
      {
        "name": "userId",
        "required": false,
        "type": null
      },
      {
        "name": "deviceId",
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
        "name": "cycleCounts",
        "required": false,
        "type": null
      },
      {
        "name": "cycleCountsCount",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.cycleCount.InventoryCountServices.queue#CycleCountsToExport",
    "description": null,
    "inParams": [
      {
        "name": "countType",
        "required": false,
        "type": null
      },
      {
        "name": "facilityId",
        "required": false,
        "type": null
      },
      {
        "name": "facilityId_op",
        "required": false,
        "type": null
      },
      {
        "name": "createdDateFrom",
        "required": false,
        "type": null
      },
      {
        "name": "createdDateTo",
        "required": false,
        "type": null
      },
      {
        "name": "closedDate",
        "required": false,
        "type": null
      },
      {
        "name": "closedDateTo",
        "required": false,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.cycleCount.InventoryCountServices.export#CycleCounts",
    "description": "Exports a CSV of all the filtered cycle counts. Filters are stored in the SystemMessage.messageText field.\n            The produced file will be kept at SystemMessage.receivePath.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.cycleCount.InventoryCountServices.get#ExportedCycleCounts",
    "description": null,
    "inParams": [
      {
        "name": "systemMessageId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "csvData",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.cycleCount.InventoryCountServices.check#CycleCount",
    "description": null,
    "inParams": [],
    "outParams": [
      {
        "name": "isStatusConfigured",
        "required": false,
        "type": null
      },
      {
        "name": "isWorkEffortStatusFlowConfigured",
        "required": false,
        "type": null
      },
      {
        "name": "isSessionStatusFlowConfigured",
        "required": false,
        "type": null
      },
      {
        "name": "isAllProductFacDataDocPresent",
        "required": false,
        "type": null
      },
      {
        "name": "isSecurityGroupAndPermissionDocPresent",
        "required": false,
        "type": null
      },
      {
        "name": "isSessionLockDataDocPresent",
        "required": false,
        "type": null
      },
      {
        "name": "isWorkEffortRelatedWithTypeEnum",
        "required": false,
        "type": null
      },
      {
        "name": "isWorkEffortRelatedWithPurposeTypeEnum",
        "required": false,
        "type": null
      },
      {
        "name": "isImportItemRelatedToProduct",
        "required": false,
        "type": null
      },
      {
        "name": "isWorkEffortRelatedToInventoryCountImport",
        "required": false,
        "type": null
      },
      {
        "name": "areAllPermissionConfigured",
        "required": false,
        "type": null
      },
      {
        "name": "permissionsChecked",
        "required": false,
        "type": null
      },
      {
        "name": "missingPermissions",
        "required": false,
        "type": null
      },
      {
        "name": "areDecisionOutcomesConfigured",
        "required": false,
        "type": null
      },
      {
        "name": "decisionsOutcomeEnums",
        "required": false,
        "type": null
      },
      {
        "name": "areDecisionReasonsConfigured",
        "required": false,
        "type": null
      },
      {
        "name": "decisionsReasonEnums",
        "required": false,
        "type": null
      },
      {
        "name": "areImportExportSystemMessageTypeConfigured",
        "required": false,
        "type": null
      },
      {
        "name": "cycleCountImportAndExportSystemMessages",
        "required": false,
        "type": null
      },
      {
        "name": "facilityCountWithNoTimeZoneSet",
        "required": false,
        "type": null
      },
      {
        "name": "messageList",
        "required": false,
        "type": null
      }
    ]
  }
] as const;
