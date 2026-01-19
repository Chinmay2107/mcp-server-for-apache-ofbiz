// Generated from OrderRouting service and rest definitions. Do not edit by hand.
export const restDefs = [
  {
    "method": "POST",
    "path": "order-routing/login",
    "serviceName": "co.hotwax.auth.AuthServices.login#User",
    "entityName": null,
    "entityOperation": null,
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Deprecated (since maarg 4.4.0): Use admin/login"
  },
  {
    "method": "GET",
    "path": "order-routing/user/profile",
    "serviceName": "co.hotwax.util.UserServices.getUserProfile",
    "entityName": null,
    "entityOperation": null,
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Deprecated (since maarg 4.4.0): Use admin/user / Deprecated (since maarg 4.4.0): Use admin/user/profile"
  },
  {
    "method": "GET",
    "path": "order-routing/user/getAvailableTimeZones",
    "serviceName": "co.hotwax.util.UtilityServices.get#AvailableTimeZones",
    "entityName": null,
    "entityOperation": null,
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Deprecated (since maarg 4.4.0): Use admin/user / Deprecated (since maarg 4.4.0): Use admin/user/getAvailableTimeZones"
  },
  {
    "method": "GET",
    "path": "order-routing/user/productStore",
    "serviceName": null,
    "entityName": "org.apache.ofbiz.product.store.ProductStore",
    "entityOperation": "list",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Deprecated (since maarg 4.4.0): Use admin/user / Deprecated (since maarg 4.4.0): Use admin/user/productStore"
  },
  {
    "method": "POST",
    "path": "order-routing/user/sessions",
    "serviceName": null,
    "entityName": "co.hotwax.user.UserSession",
    "entityOperation": "create",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Deprecated (since maarg 4.4.0): Use admin/user / Deprecated (since maarg 4.4.0): Use admin/user/sessions"
  },
  {
    "method": "GET",
    "path": "order-routing/user/sessions",
    "serviceName": null,
    "entityName": "co.hotwax.user.UserSession",
    "entityOperation": "list",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Deprecated (since maarg 4.4.0): Use admin/user / Deprecated (since maarg 4.4.0): Use admin/user/sessions"
  },
  {
    "method": "PUT",
    "path": "order-routing/user/sessions/{userSessionId}",
    "serviceName": null,
    "entityName": "co.hotwax.user.UserSession",
    "entityOperation": "update",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Deprecated (since maarg 4.4.0): Use admin/user / Deprecated (since maarg 4.4.0): Use admin/user/sessions"
  },
  {
    "method": "GET",
    "path": "order-routing/productStores/{productStoreId}/shippingMethods",
    "serviceName": null,
    "entityName": "co.hotwax.product.store.ProductStoreShipmentMethView",
    "entityOperation": "list",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Deprecated (since maarg 4.4.0): Use admin/productStores / Deprecated (since maarg 4.4.0): Use admin/productStores/${productStoreId}/shippingMethods"
  },
  {
    "method": "GET",
    "path": "order-routing/productStores/{productStoreId}/facilityGroups",
    "serviceName": null,
    "entityName": "co.hotwax.facility.ProductStoreAndFacilityGroup",
    "entityOperation": "list",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Deprecated (since maarg 4.4.0): Use admin/productStores / Deprecated (since maarg 4.4.0): Use admin/productStores/${productStoreId}/facilityGroups"
  },
  {
    "method": "GET",
    "path": "order-routing/status",
    "serviceName": null,
    "entityName": "co.hotwax.common.status.StatusItemAndType",
    "entityOperation": "list",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Deprecated (since maarg 4.4.0): Use admin/status"
  },
  {
    "method": "GET",
    "path": "order-routing/enums",
    "serviceName": null,
    "entityName": "moqui.basic.EnumerationAndType",
    "entityOperation": "list",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Deprecated (since maarg 4.4.0): Use admin/enums"
  },
  {
    "method": "GET",
    "path": "order-routing/enums/{enumId}",
    "serviceName": null,
    "entityName": "moqui.basic.EnumerationAndType",
    "entityOperation": "one",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Deprecated (since maarg 4.4.0): Use admin/enums"
  },
  {
    "method": "GET",
    "path": "order-routing/omsenums",
    "serviceName": null,
    "entityName": "co.hotwax.common.enum.EnumerationAndType",
    "entityOperation": "list",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Deprecated (since maarg 4.4.0): Use admin/enums"
  },
  {
    "method": "GET",
    "path": "order-routing/omsenums/{enumId}",
    "serviceName": null,
    "entityName": "co.hotwax.common.enum.EnumerationAndType",
    "entityOperation": "one",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Deprecated (since maarg 4.4.0): Use admin/enums"
  },
  {
    "method": "GET",
    "path": "order-routing/facilities",
    "serviceName": null,
    "entityName": "co.hotwax.facility.FacilityAndType",
    "entityOperation": "list",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Deprecated (since maarg 4.4.0): Use admin/facilities"
  },
  {
    "method": "GET",
    "path": "order-routing/facilities/{facilityId}",
    "serviceName": null,
    "entityName": "co.hotwax.facility.FacilityAndType",
    "entityOperation": "one",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Deprecated (since maarg 4.4.0): Use admin/facilities"
  },
  {
    "method": "GET",
    "path": "order-routing/checkOmsConnection",
    "serviceName": "co.hotwax.util.UtilityServices.check#OmsConnection",
    "entityName": null,
    "entityOperation": null,
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Deprecated (since maarg 4.4.0): Use admin/oms/healthCheck"
  },
  {
    "method": "GET",
    "path": "order-routing/serviceJobRuns/{jobName}",
    "serviceName": null,
    "entityName": "moqui.service.job.ServiceJobRun",
    "entityOperation": "list",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Deprecated (since maarg 4.4.0): Use admin/serviceJobs"
  },
  {
    "method": "GET",
    "path": "order-routing/serviceJobRuns/{jobName}/{jobRunId}",
    "serviceName": null,
    "entityName": "moqui.service.job.ServiceJobRun",
    "entityOperation": "one",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Deprecated (since maarg 4.4.0): Use admin/serviceJobs"
  },
  {
    "method": "GET",
    "path": "order-routing/serviceJobRuns/{jobName}/activeJobRun",
    "serviceName": null,
    "entityName": "moqui.service.job.ServiceJobRunLock",
    "entityOperation": "one",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Deprecated (since maarg 4.4.0): Use admin/serviceJobs / Deprecated (since maarg 4.4.0): Use admin/serviceJobs/${jobName}/runs/activeJobRun"
  },
  {
    "method": "GET",
    "path": "order-routing/groups",
    "serviceName": null,
    "entityName": "co.hotwax.order.routing.OrderRoutingGroup",
    "entityOperation": "list",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "POST",
    "path": "order-routing/groups",
    "serviceName": null,
    "entityName": "co.hotwax.order.routing.OrderRoutingGroup",
    "entityOperation": "store",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "GET",
    "path": "order-routing/groups/{routingGroupId}",
    "serviceName": null,
    "entityName": "co.hotwax.order.routing.OrderRoutingGroup",
    "entityOperation": "one",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "POST",
    "path": "order-routing/groups/{routingGroupId}",
    "serviceName": null,
    "entityName": "co.hotwax.order.routing.OrderRoutingGroup",
    "entityOperation": "store",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "DELETE",
    "path": "order-routing/groups/{routingGroupId}",
    "serviceName": "co.hotwax.order.routing.CommonServices.delete#OrderRoutingGroup",
    "entityName": null,
    "entityOperation": null,
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "POST",
    "path": "order-routing/groups/{routingGroupId}/runNow",
    "serviceName": "co.hotwax.order.routing.OrderRoutingServices.scheduleNow#OrderRoutingGroup",
    "entityName": null,
    "entityOperation": null,
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "POST",
    "path": "order-routing/groups/{routingGroupId}/run",
    "serviceName": "co.hotwax.order.routing.OrderRoutingServices.run#OrderRoutingGroup",
    "entityName": null,
    "entityOperation": null,
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Invoke the order routing service. This method does not trigger the scheduled job. The endpoint is created for testing a single order."
  },
  {
    "method": "GET",
    "path": "order-routing/groups/{routingGroupId}/schedule",
    "serviceName": "co.hotwax.order.routing.OrderRoutingServices.get#OrderRoutingGroupSchedule",
    "entityName": null,
    "entityOperation": null,
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "POST",
    "path": "order-routing/groups/{routingGroupId}/schedule",
    "serviceName": "co.hotwax.order.routing.OrderRoutingServices.store#OrderRoutingGroupSchedule",
    "entityName": null,
    "entityOperation": null,
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "POST",
    "path": "order-routing/groups/{routingGroupId}/clone",
    "serviceName": "co.hotwax.order.routing.CommonServices.clone#OrderRoutingGroup",
    "entityName": null,
    "entityOperation": null,
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "GET",
    "path": "order-routing/groups/{routingGroupId}/routings",
    "serviceName": null,
    "entityName": "co.hotwax.order.routing.OrderRouting",
    "entityOperation": "list",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "GET",
    "path": "order-routing/groups/{routingGroupId}/routingRuns",
    "serviceName": null,
    "entityName": "co.hotwax.order.routing.OrderRoutingRun",
    "entityOperation": "list",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "GET",
    "path": "order-routing/groups/{routingGroupId}/raw",
    "serviceName": null,
    "entityName": "co.hotwax.order.routing.OrderRoutingGroup",
    "entityOperation": "one",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "POST",
    "path": "order-routing/routings",
    "serviceName": null,
    "entityName": "co.hotwax.order.routing.OrderRouting",
    "entityOperation": "store",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "GET",
    "path": "order-routing/routings/{orderRoutingId}",
    "serviceName": null,
    "entityName": "co.hotwax.order.routing.OrderRouting",
    "entityOperation": "one",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "POST",
    "path": "order-routing/routings/{orderRoutingId}",
    "serviceName": null,
    "entityName": "co.hotwax.order.routing.OrderRouting",
    "entityOperation": "store",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "GET",
    "path": "order-routing/routings/{orderRoutingId}/rules",
    "serviceName": null,
    "entityName": "co.hotwax.order.routing.OrderRoutingRule",
    "entityOperation": "list",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "GET",
    "path": "order-routing/routings/{orderRoutingId}/orderFilters",
    "serviceName": null,
    "entityName": "co.hotwax.order.routing.OrderFilterCondition",
    "entityOperation": "list",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "POST",
    "path": "order-routing/routings/{orderRoutingId}/orderFilters",
    "serviceName": null,
    "entityName": "co.hotwax.order.routing.OrderFilterCondition",
    "entityOperation": "store",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "DELETE",
    "path": "order-routing/routings/{orderRoutingId}/orderFilters",
    "serviceName": null,
    "entityName": "co.hotwax.order.routing.OrderFilterCondition",
    "entityOperation": "delete",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "GET",
    "path": "order-routing/routings/{orderRoutingId}/routingRuns",
    "serviceName": null,
    "entityName": "co.hotwax.order.routing.OrderRoutingRun",
    "entityOperation": "list",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "POST",
    "path": "order-routing/routings/{orderRoutingId}/clone",
    "serviceName": "co.hotwax.order.routing.CommonServices.clone#OrderRouting",
    "entityName": null,
    "entityOperation": null,
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "GET",
    "path": "order-routing/routings/{orderRoutingId}/sql",
    "serviceName": "co.hotwax.order.routing.OrderRoutingServices.get#OrderFilterSql",
    "entityName": null,
    "entityOperation": null,
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "GET",
    "path": "order-routing/routings/{orderRoutingId}/orderCount",
    "serviceName": "co.hotwax.order.routing.OrderRoutingServices.get#RoutingOrderCount",
    "entityName": null,
    "entityOperation": null,
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "POST",
    "path": "order-routing/rules",
    "serviceName": null,
    "entityName": "co.hotwax.order.routing.OrderRoutingRule",
    "entityOperation": "store",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "GET",
    "path": "order-routing/rules/{routingRuleId}",
    "serviceName": null,
    "entityName": "co.hotwax.order.routing.OrderRoutingRule",
    "entityOperation": "one",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "POST",
    "path": "order-routing/rules/{routingRuleId}",
    "serviceName": null,
    "entityName": "co.hotwax.order.routing.OrderRoutingRule",
    "entityOperation": "store",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "GET",
    "path": "order-routing/rules/{routingRuleId}/inventoryFilters",
    "serviceName": null,
    "entityName": "co.hotwax.order.routing.OrderRoutingRuleInvCond",
    "entityOperation": "list",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "POST",
    "path": "order-routing/rules/{routingRuleId}/inventoryFilters",
    "serviceName": null,
    "entityName": "co.hotwax.order.routing.OrderRoutingRuleInvCond",
    "entityOperation": "store",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "DELETE",
    "path": "order-routing/rules/{routingRuleId}/inventoryFilters",
    "serviceName": null,
    "entityName": "co.hotwax.order.routing.OrderRoutingRuleInvCond",
    "entityOperation": "delete",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "GET",
    "path": "order-routing/rules/{routingRuleId}/actions",
    "serviceName": null,
    "entityName": "co.hotwax.order.routing.OrderRoutingRuleAction",
    "entityOperation": "list",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "POST",
    "path": "order-routing/rules/{routingRuleId}/actions",
    "serviceName": null,
    "entityName": "co.hotwax.order.routing.OrderRoutingRuleAction",
    "entityOperation": "store",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "DELETE",
    "path": "order-routing/rules/{routingRuleId}/actions",
    "serviceName": null,
    "entityName": "co.hotwax.order.routing.OrderRoutingRuleAction",
    "entityOperation": "delete",
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "POST",
    "path": "order-routing/rules/{routingRuleId}/clone",
    "serviceName": "co.hotwax.order.routing.CommonServices.clone#OrderRoutingRule",
    "entityName": null,
    "entityOperation": null,
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "GET",
    "path": "order-routing/rules/{routingRuleId}/sql",
    "serviceName": "co.hotwax.order.routing.OrderRoutingServices.get#OrderRoutingRuleSql",
    "entityName": null,
    "entityOperation": null,
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "POST",
    "path": "order-routing/orders/{orderId}/reject",
    "serviceName": "co.hotwax.order.routing.OrderRoutingServices.reject#OrderItems",
    "entityName": null,
    "entityOperation": null,
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  },
  {
    "method": "GET",
    "path": "order-routing/orders/{orderId}/routing-history/recent",
    "serviceName": "co.hotwax.order.routing.OrderRoutingServices.get#RecentRoutingHistory",
    "entityName": null,
    "entityOperation": null,
    "description": "Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times. / Directing customer orders to the appropriate fulfillment center or           location for processing and shipment.           It involves determining the most efficient and cost-effective way to fulfill customer orders based on various factors such as inventory levels, location of the products, shipping costs, and delivery times."
  }
] as const;
export const serviceDefs = [
  {
    "name": "co.hotwax.order.routing.CommonServices.clone#OrderRoutingGroup",
    "description": null,
    "inParams": [
      {
        "name": "routingGroupId",
        "required": true,
        "type": null
      },
      {
        "name": "newGroupName",
        "required": false,
        "type": null
      },
      {
        "name": "sequenceNum",
        "required": false,
        "type": null
      },
      {
        "name": "copyOrderRoutings",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "copyOrderRoutingRules",
        "required": false,
        "type": "Boolean"
      }
    ],
    "outParams": [
      {
        "name": "newRoutingGroupId",
        "required": true,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.order.routing.CommonServices.clone#OrderRouting",
    "description": null,
    "inParams": [
      {
        "name": "orderRoutingId",
        "required": true,
        "type": null
      },
      {
        "name": "newRoutingGroupId",
        "required": true,
        "type": null
      },
      {
        "name": "copyOrderRoutingRules",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "newRoutingName",
        "required": false,
        "type": null
      },
      {
        "name": "sequenceNum",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "newOrderRoutingId",
        "required": true,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.order.routing.CommonServices.clone#OrderRoutingRule",
    "description": null,
    "inParams": [
      {
        "name": "routingRuleId",
        "required": true,
        "type": null
      },
      {
        "name": "newOrderRoutingId",
        "required": true,
        "type": null
      },
      {
        "name": "newRuleName",
        "required": false,
        "type": null
      },
      {
        "name": "sequenceNum",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "newRoutingRuleId",
        "required": true,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.order.routing.CommonServices.delete#OrderRoutingGroup",
    "description": null,
    "inParams": [
      {
        "name": "routingGroupId",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.order.routing.CommonServices.delete#OrderRouting",
    "description": null,
    "inParams": [
      {
        "name": "orderRoutingId",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.order.routing.CommonServices.delete#OrderRoutingRule",
    "description": null,
    "inParams": [
      {
        "name": "routingRuleId",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.order.routing.InventoryReservationServices.run#FacilityAllocation",
    "description": null,
    "inParams": [
      {
        "name": "facilityAllocation",
        "required": false,
        "type": "List"
      },
      {
        "name": "orderId",
        "required": false,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.order.routing.InventoryReservationServices.reject#OmsOrderItems",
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
        "name": "rejectedItemsList",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.order.routing.OrderRoutingServices.clean#OrderRoutingRun",
    "description": "Deletes OrderRoutingRun records older than a specified number of days.",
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
    "name": "co.hotwax.order.routing.OrderRoutingServices.scheduleNow#OrderRoutingGroup",
    "description": "This service schedules the routing process for an Order Routing Group.\n            If the routing group schedule is not configured, the service will first create a schedule with a \"pause\" status (i.e., pause = \"Y\"),\n            then service will trigger the framework to schedule the order routing group for immediate processing.\n            The service utilizes the ScheduleJob functionality to initiate the process.\n            Parameters for this execution are retrieved from the ServiceJobParameter.\n            It's important to note that this service is designed to handle Order Routing Groups and not intended for scheduling individual orders.",
    "inParams": [
      {
        "name": "routingGroupId",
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
    "name": "co.hotwax.order.routing.OrderRoutingServices.run#OrderRoutingGroup",
    "description": "The action initiates the processing or execution sequence for an Order Routing within the system.\n            This procedure is crucial for managing and directing orders through the appropriate fulfillment pathways based on predefined criteria and rules set within the Order Routing Group.\n            This service is designed to retrieve active order routings for a specified OrderRoutingGroup based on their sequence number.\n            It aims to prioritize and organize order processing efficiently, ensuring that orders are routed and fulfilled according to pre-established sequences that optimize logistics, delivery times, and resource allocation.",
    "inParams": [
      {
        "name": "routingGroupId",
        "required": true,
        "type": null
      },
      {
        "name": "orderRoutingId",
        "required": false,
        "type": null
      },
      {
        "name": "routingRuleId",
        "required": false,
        "type": null
      },
      {
        "name": "productStoreId",
        "required": true,
        "type": null
      },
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
        "name": "changeReasonEnumId",
        "required": false,
        "type": null
      },
      {
        "name": "testDriveSessionId",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "attemptedItemCount",
        "required": false,
        "type": "Long"
      },
      {
        "name": "brokeredItemCount",
        "required": false,
        "type": "Long"
      }
    ]
  },
  {
    "name": "co.hotwax.order.routing.OrderRoutingServices.run#OrderRouting",
    "description": "The service is to streamline the fulfillment process by intelligently routing orders through the system based on predefined conditions and rules.\n            This service aims to optimize inventory distribution and order fulfillment efficiency by dynamically applying routing rules to each order's ship group,\n            ensuring that inventory allocation and subsequent actions are aligned with business logistics and inventory management strategies.",
    "inParams": [
      {
        "name": "orderRoutingId",
        "required": true,
        "type": null
      },
      {
        "name": "routingRuleId",
        "required": false,
        "type": null
      },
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
        "name": "changeReasonEnumId",
        "required": false,
        "type": null
      },
      {
        "name": "routingRunId",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "attemptedItemCount",
        "required": false,
        "type": "Long"
      },
      {
        "name": "brokeredItemCount",
        "required": false,
        "type": "Long"
      }
    ]
  },
  {
    "name": "co.hotwax.order.routing.OrderRoutingServices.run#OrderRoutingRule",
    "description": "To dynamically fetch and allocate inventory for order fulfillment based on specific routing rule configurations.\n            These rules can encompass various criteria such as geographic location, inventory levels, delivery times, and cost efficiency.",
    "inParams": [
      {
        "name": "routingRuleId",
        "required": true,
        "type": null
      },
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
        "name": "orderItemSeqId",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "suggestedFulfillmentLocations",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.order.routing.OrderRoutingServices.eval#OrderRoutingActions",
    "description": "To dynamically evaluate and apply actions dictated by order routing rules, ensuring that orders are fulfilled in the most efficient and effective manner.\n            This evaluation process determines the optimal steps for order fulfillment based on predefined criteria and actions associated with routing rules.",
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
        "name": "orderItemSeqId",
        "required": false,
        "type": null
      },
      {
        "name": "changeReasonEnumId",
        "required": false,
        "type": null
      },
      {
        "name": "routingRunId",
        "required": false,
        "type": null
      },
      {
        "name": "routingRuleId",
        "required": true,
        "type": null
      },
      {
        "name": "suggestedFulfillmentLocations",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": [
      {
        "name": "runNextRule",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "brokeredItemCount",
        "required": false,
        "type": "Long"
      }
    ]
  },
  {
    "name": "co.hotwax.order.routing.OrderRoutingServices.get#OrderRoutingGroupSchedule",
    "description": null,
    "inParams": [
      {
        "name": "routingGroupId",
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
    "name": "co.hotwax.order.routing.OrderRoutingServices.store#OrderRoutingGroupSchedule",
    "description": null,
    "inParams": [
      {
        "name": "routingGroupId",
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
    "name": "co.hotwax.order.routing.OrderRoutingServices.get#RoutingOrderCount",
    "description": "Return the eligible order item count for the Order Routing",
    "inParams": [
      {
        "name": "orderRoutingId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "orderItemCount",
        "required": false,
        "type": "Long"
      }
    ]
  },
  {
    "name": "co.hotwax.order.routing.OrderRoutingServices.get#OrderFilterSql",
    "description": "This service will return the eligible orders sql for order routing",
    "inParams": [
      {
        "name": "orderRoutingId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "statusId",
        "required": false,
        "type": null
      },
      {
        "name": "sql",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.order.routing.OrderRoutingServices.get#OrderRoutingRuleSql",
    "description": "The Routing Rule ID SQL Query Service is designed to generate SQL queries that fetch inventory allocation based on specific routing rule IDs.\n            This service helps in retrieving accurate inventory data by applying predefined routing rules.",
    "inParams": [
      {
        "name": "routingRuleId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "statusId",
        "required": false,
        "type": null
      },
      {
        "name": "sql",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.order.routing.OrderRoutingServices.calculate#ItemSubtotal",
    "description": null,
    "inParams": [
      {
        "name": "orderItems",
        "required": true,
        "type": "List"
      },
      {
        "name": "orderAdjustments",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": [
      {
        "name": "subTotal",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.order.routing.OrderRoutingServices.get#SuggestedShippingMethod",
    "description": null,
    "inParams": [
      {
        "name": "measurementSystem",
        "required": false,
        "type": null
      },
      {
        "name": "orderShipmentMethodTypeId",
        "required": true,
        "type": null
      },
      {
        "name": "suggestedFulfillmentLocations",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": [
      {
        "name": "suggestedShipMethods",
        "required": true,
        "type": "Map"
      }
    ]
  },
  {
    "name": "co.hotwax.order.routing.OrderRoutingServices.reject#OrderItems",
    "description": null,
    "inParams": [
      {
        "name": "orderId",
        "required": true,
        "type": null
      },
      {
        "name": "notify",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "items",
        "required": true,
        "type": "List"
      }
    ],
    "outParams": [
      {
        "name": "rejectedItemsList",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.order.routing.OrderRoutingServices.get#RecentRoutingHistory",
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
        "name": "routingHistoryList",
        "required": false,
        "type": "List"
      }
    ]
  }
] as const;
