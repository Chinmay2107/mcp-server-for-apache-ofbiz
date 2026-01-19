// Generated from mantle-shopify-connector service and rest definitions. Do not edit by hand.
export const restDefs = [
  {
    "method": "POST",
    "path": "shopify/webhook/payload",
    "serviceName": "co.hotwax.shopify.webhook.ShopifyWebhookServices.receive#WebhookPayload",
    "entityName": null,
    "entityOperation": null,
    "description": "Shopify integration REST api / Shopify integration REST api"
  },
  {
    "method": "GET",
    "path": "shopify/order/count",
    "serviceName": "co.hotwax.shopify.order.ShopifyOrderServices.get#OrderCount",
    "entityName": null,
    "entityOperation": null,
    "description": "Shopify integration REST api / Shopify integration REST api"
  },
  {
    "method": "GET",
    "path": "shopify/order/details",
    "serviceName": "co.hotwax.shopify.order.ShopifyOrderServices.get#OrderDetails",
    "entityName": null,
    "entityOperation": null,
    "description": "Shopify integration REST api / Shopify integration REST api"
  },
  {
    "method": "GET",
    "path": "shopify/return/refund",
    "serviceName": "co.hotwax.shopify.return.ShopifyReturnServices.get#RefundDetails",
    "entityName": null,
    "entityOperation": null,
    "description": "Shopify integration REST api / Shopify integration REST api"
  },
  {
    "method": "POST",
    "path": "shopify/bulk/query",
    "serviceName": "co.hotwax.shopify.system.ShopifySystemMessageServices.queue#BulkQuerySystemMessage",
    "entityName": null,
    "entityOperation": null,
    "description": "Shopify integration REST api / Shopify integration REST api"
  },
  {
    "method": "GET",
    "path": "shopify/customer/get",
    "serviceName": "co.hotwax.shopify.customer.ShopifyCustomerServices.get#CustomerInShopify",
    "entityName": null,
    "entityOperation": null,
    "description": "Shopify integration REST api / Shopify integration REST api"
  },
  {
    "method": "POST",
    "path": "shopify/customer/create",
    "serviceName": "co.hotwax.shopify.customer.ShopifyCustomerServices.create#CustomerInShopify",
    "entityName": null,
    "entityOperation": null,
    "description": "Shopify integration REST api / Shopify integration REST api"
  }
] as const;
export const serviceDefs = [
  {
    "name": "co.hotwax.impl.SystemMessageServices.purge#OldSystemMessages",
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
  },
  {
    "name": "co.hotwax.impl.SystemMessageServices.delete#SystemMessage",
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
    "name": "co.hotwax.shopify.webhook.ShopifyWebhookServices.create#WebhookSubscription",
    "description": "Subscribe to shopify webhook topic with a callbackUrl (end point).",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "topic",
        "required": true,
        "type": null
      },
      {
        "name": "endPoint",
        "required": false,
        "type": null
      },
      {
        "name": "templateLocation",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "webhookSubscriptionId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.webhook.ShopifyWebhookServices.get#WebhookSubscriptions",
    "description": "Get a list of all subscribed webhooks filtered by query parameters.",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "queryParams",
        "required": false,
        "type": "Map"
      },
      {
        "name": "templateLocation",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "webhookList",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.webhook.ShopifyWebhookServices.delete#WebhookSubscription",
    "description": "Unsubscribe a specific webhook topic.",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "webhookSubscriptionId",
        "required": true,
        "type": null
      },
      {
        "name": "templateLocation",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "deletedWebhookSubscriptionId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.webhook.ShopifyWebhookServices.verify#Hmac",
    "description": "Verify hmac for the received webhook payload.",
    "inParams": [
      {
        "name": "message",
        "required": true,
        "type": null
      },
      {
        "name": "hmac",
        "required": true,
        "type": null
      },
      {
        "name": "sharedSecret",
        "required": true,
        "type": null
      },
      {
        "name": "digest",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "isValidWebhook",
        "required": false,
        "type": "Boolean"
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.webhook.ShopifyWebhookServices.receive#WebhookPayload",
    "description": "Receive webhook payload in an incoming SystemMessage of the webhook topics SystemMessageType.",
    "inParams": [
      {
        "name": "payload",
        "required": true,
        "type": "Map"
      },
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "webhookTopic",
        "required": true,
        "type": null
      },
      {
        "name": "webhookId",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.webhook.ShopifyWebhookServices.queue#WebhookSubscriptionSystemMessage",
    "description": "Service to initiate webhook subscription of a specific type by creating a system message.",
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
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.webhook.ShopifyWebhookServices.send#WebhookSubscriptionSystemMessage",
    "description": "Send service to invoke Create Webhook Subscription API for the System Message.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.webhook.ShopifyWebhookServices.queue#WebhookSubscriptionDeleteSystemMessage",
    "description": "Service to initiate delete webhook subscription of a specific type by creating a system message.",
    "inParams": [
      {
        "name": "systemMessageTypeId",
        "required": true,
        "type": null
      },
      {
        "name": "webhookSystemMessageTypeId",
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
    "name": "co.hotwax.shopify.webhook.ShopifyWebhookServices.send#WebhookSubscriptionDeleteSystemMessage",
    "description": "Send service to invoke Delete Webhook Subscription API for the System Message.\n            This service first get the webhookSubscriptionId for specified webhook topic and registered callbackUrl and the invokes Delete Webhook Subscription API for the webhookSubscriptionId.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.webhook.ShopifyWebhookServices.consume#WebhookPayloadSystemMessage",
    "description": "Generic service to consume shopify webhook payload and generate multiple incoming or outgoing system messages for further processing.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.order.ShopifyOrderReconciliationServices.generate#OrderReconciliationReport",
    "description": "Reconcile Shopify and OMS orders for a date window and produce a CSV report of real mismatches.",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "sftpSystemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "systemMessageTypeId",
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
        "name": "timeZoneId",
        "required": false,
        "type": null
      },
      {
        "name": "shopId",
        "required": false,
        "type": null
      },
      {
        "name": "additionalSearchFilters",
        "required": false,
        "type": null
      },
      {
        "name": "additionalDbFilters",
        "required": false,
        "type": null
      },
      {
        "name": "outputLocation",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "reportLocation",
        "required": false,
        "type": null
      },
      {
        "name": "missingInOMSCount",
        "required": false,
        "type": "Integer"
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.order.ShopifyOrderServices.get#OrderCount",
    "description": "Get Shopify Order Count on given parameters",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "createdFromDate",
        "required": false,
        "type": null
      },
      {
        "name": "createdThruDate",
        "required": false,
        "type": null
      },
      {
        "name": "updatedFromDate",
        "required": false,
        "type": null
      },
      {
        "name": "updatedThruDate",
        "required": false,
        "type": null
      },
      {
        "name": "status",
        "required": false,
        "type": null
      },
      {
        "name": "financialStatus",
        "required": false,
        "type": null
      },
      {
        "name": "fulfilmentStatus",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "orderCount",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.order.ShopifyOrderServices.send#OrderUpdatedAtToQueue",
    "description": null,
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.order.ShopifyOrderServices.get#OrderMetafields",
    "description": "Get metafields for a given shopify orderId and namespace (optional).",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "shopifyOrderId",
        "required": true,
        "type": null
      },
      {
        "name": "namespace",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "orderMetafields",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.order.ShopifyOrderServices.get#OrderDetails",
    "description": "Get order details for a given shopify orderId",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "shopifyOrderId",
        "required": true,
        "type": null
      },
      {
        "name": "includeLineItems",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "includeFulfillmentOrders",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "includeShippingLines",
        "required": false,
        "type": "Boolean"
      }
    ],
    "outParams": [
      {
        "name": "orderDetail",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.order.ShopifyOrderServices.get#OrderAgreements",
    "description": null,
    "inParams": [
      {
        "name": "shopifyOrderId",
        "required": true,
        "type": null
      },
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "queryParams",
        "required": false,
        "type": "Map"
      }
    ],
    "outParams": [
      {
        "name": "agreements",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.fulfillment.ShopifyFulfillmentServices.get#FulfillmentOrders",
    "description": "Get Fulfillment Orders for a given shopifyOrderId.",
    "inParams": [
      {
        "name": "shopifyOrderId",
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
        "name": "fulfillmentOrders",
        "required": true,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.fulfillment.ShopifyFulfillmentServices.create#Fulfillment",
    "description": "Create a shopify fulfillment for given shopify line items and tracking number.",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "shopifyOrderId",
        "required": true,
        "type": null
      },
      {
        "name": "lineItems",
        "required": true,
        "type": "List"
      },
      {
        "name": "trackingNumber",
        "required": false,
        "type": null
      },
      {
        "name": "trackingUrl",
        "required": false,
        "type": null
      },
      {
        "name": "carrier",
        "required": false,
        "type": null
      },
      {
        "name": "notifyCustomer",
        "required": false,
        "type": "Boolean"
      }
    ],
    "outParams": [
      {
        "name": "shopifyFulfillmentId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.fulfillment.ShopifyFulfillmentServices.generate#ShopifyFulfillmentAckFeed",
    "description": "Service to generate shopify fulfillment acknowledgement from successfully sent System Messages\n            of type \"CreateShopifyFulfillment\".",
    "inParams": [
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
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.fulfillment.ShopifyFulfillmentServices.generate#ShopifyFulfillmentAckFeedV2",
    "description": "Service to generate shopify fulfillment acknowledgement from successfully sent System Messages\n            of type \"CreateShopifyFulfillment\".",
    "inParams": [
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
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.fulfillment.ShopifyFulfillmentServices.get#FulfillmentOrderDetails",
    "description": "Get fulfillment details for the given fulfillmentOrderId",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "fulfillmentOrderId",
        "required": true,
        "type": null
      },
      {
        "name": "includeFulfillmentLineItems",
        "required": false,
        "type": "Boolean"
      }
    ],
    "outParams": [
      {
        "name": "fulfillmentOrderDetail",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.fulfillment.ShopifyFulfillmentServices.get#FulfillmentOrdersByOrderId",
    "description": "Get all fulfillment order details for a given shopify order Id",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "shopifyOrderId",
        "required": true,
        "type": null
      },
      {
        "name": "includeFulfillmentLineItems",
        "required": false,
        "type": "Boolean"
      }
    ],
    "outParams": [
      {
        "name": "fulfillmentOrdersByOrderId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.return.ShopifyReturnServices.get#RefundLineItems",
    "description": "Integrates with Shopify GraphQL Refund API to get associated refund line items.",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "shopifyRefundId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "refundLineItems",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.return.ShopifyReturnServices.get#RefundShippingLines",
    "description": "Integrates with Shopify GraphQL Refund API to get associated refund shipping lines.",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "shopifyRefundId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "refundShippingLines",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.return.ShopifyReturnServices.get#ReturnLineItemsByRefund",
    "description": "Integrates with Shopify GraphQL Refund API to return a list of return line items associated with.",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "shopifyRefundId",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "refundDetail",
        "required": false,
        "type": "Map"
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.return.ShopifyReturnServices.get#RefundTransactions",
    "description": "Integrates with Shopify GraphQL Refund API to get associated transactions.",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "shopifyRefundId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "refundTransactions",
        "required": false,
        "type": "Map"
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.return.ShopifyReturnServices.get#RefundOrderAdjustments",
    "description": "Integrates with Shopify Rest Refund API to get associated order adjustments.",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "shopifyRefundId",
        "required": true,
        "type": null
      },
      {
        "name": "shopifyOrderId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "refundDetail",
        "required": false,
        "type": "Map"
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.return.ShopifyReturnServices.get#RefundsByReturnId",
    "description": "Get Shopify Refund Details",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "returnId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "refundDetails",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.return.ShopifyReturnServices.get#ReverseFulfillmentOrders",
    "description": "Get reverse fulfillment orders for a given Return Id",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "returnId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "reverseFulfillmentOrders",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.return.ShopifyReturnServices.get#ReturnDetails",
    "description": "Get return details for a given Return Id",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "returnId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "returnDetail",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.return.ShopifyReturnServices.get#RefundDetails",
    "description": "Get refund details for a given Return Id",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "refundId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "refundDetail",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.return.ShopifyReturnServices.get#ReturnsByOrderId",
    "description": "Get all returns detail for a given shopify orderId",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "shopifyOrderId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "orderReturns",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.return.ShopifyReturnServices.get#RefundsByOrderId",
    "description": "Get all returns detail for a given shopify orderId",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "shopifyOrderId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "orderRefunds",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.return.ShopifyReturnServices.get#ExchangesByOrderId",
    "description": "Get all exchanges detail for a given shopify orderId",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "shopifyOrderId",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "orderExchanges",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.product.ShopifyProductServices.get#ProductDetails",
    "description": "Get product details for a given shopify productId",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "shopifyProductId",
        "required": true,
        "type": null
      },
      {
        "name": "namespaces",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": [
      {
        "name": "productDetail",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.product.ShopifyProductServices.get#ProductMetafields",
    "description": "Service to get Product Metafields for a productId and namespace.",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "shopifyProductId",
        "required": true,
        "type": null
      },
      {
        "name": "namespace",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "productMetafields",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.product.ShopifyProductServices.generate#ShopifyProductIdsFeed",
    "description": "Service to generate feed file for specific Shopify Product Ids.",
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
        "name": "shopifyProductIds",
        "required": true,
        "type": "List"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.consume#FulfillmentFeed",
    "description": "Consume Fulfillment Feed JSON System Message and produce 'CreateShopifyFulfillment' System Message for each record.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.send#ShopifyFulfillmentSystemMessage",
    "description": "Send service to invoke Create Shopify Fulfillment API for the System Message.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.send#ShopifyFulfillmentSystemMessageV2",
    "description": "Send service to invoke Create Shopify Fulfillment API for the System Message.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.consume#GraphQLBulkImportFeed",
    "description": "Consume Bulk Import Feed System Message, upload bulk import feed to Shopify's staged upload url\n            and produce corresponding shopify bulk mutation system message.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.send#BulkMutationSystemMessage",
    "description": "Send service to invoke Run Shopify Bulk Operation Mutation API for the System Message.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.send#ProducedBulkOperationSystemMessage",
    "description": "Scheduled service to send next bulk operation in the queue.",
    "inParams": [
      {
        "name": "parentSystemMessageTypeId",
        "required": true,
        "type": null
      },
      {
        "name": "retryLimit",
        "required": false,
        "type": "Integer"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.process#BulkOperationResult",
    "description": "Fetch and process the bulk operations result for a sent system message and create respective incoming\n            system message for further processing the result file link.",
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
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.consume#BulkOperationResult",
    "description": "Consume service to download and store result file for received bulk operation result system message.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.poll#BulkOperationResult",
    "description": "Polling service to fetch and process bulk operation result for a sent bulk mutation or query system message.",
    "inParams": [
      {
        "name": "parentSystemMessageTypeId",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.queue#BulkQuerySystemMessage",
    "description": "Scheduled service to queue a bulk query system message of a specific SystemMessageType.",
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
        "name": "filterQuery",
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
        "name": "fromDateLabel",
        "required": false,
        "type": null
      },
      {
        "name": "thruDateLabel",
        "required": false,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.send#BulkQuerySystemMessage",
    "description": "Send service to invoke Run Shopify Bulk Operation Query API for the System Message.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.consume#BulkOperationsFinishWebhookPayload",
    "description": "Consume service to process bulk_operations/finish wehbook payload",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.consume#SyncedRefundsFeed",
    "description": "Consume Synced Refunds Feed JSON System Message, get return reasons from shopify for each refund and send return reason feed to SFTP.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.consume#OrderIdsFeed",
    "description": "Consume orderIds JSON feed and queue GenerateOrderMetafields system message.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.generate#OrderMetafieldsFeed",
    "description": "Generate order metafields json feed for the give orderIds feed, send to SFTP if configured.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.queue#ReturnedOrderIdsFeed",
    "description": null,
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
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.generate#ReturnedOrderIdsFeed",
    "description": "Generate returned orderIds feed.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.generate#RefundIdsFeed",
    "description": "Generate Refund Ids feed.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.generate#RefundsFeed",
    "description": null,
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.generate#ReturnsAndExchangeFeed",
    "description": null,
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.queue#OrderIdsByTagFeed",
    "description": null,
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
        "name": "tag",
        "required": true,
        "type": null
      },
      {
        "name": "tagNot",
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
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.generate#OrderIdsByTagFeed",
    "description": "Generate orderIds by tag feed.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.generate#OrderRestJsonFeed",
    "description": null,
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.queue#FeedSystemMessage",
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
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.generate#UpdatedOrderIdsFeed",
    "description": "Generate updated orderIds feed.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.generate#OrderUpdatesFeed",
    "description": null,
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.generate#CreatedProductIdsFeed",
    "description": "Generate created productIds feed.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.generate#CreatedProductsFeed",
    "description": null,
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.generate#UpdatedProductIdsFeed",
    "description": "Generate updated productIds feed.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.generate#ProductUpdatesFeed",
    "description": null,
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.generate#NewOrderIdsFeed",
    "description": "Generate new orderIds feed.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.generate#NewOrdersFeed",
    "description": null,
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.generate#UpdatedAgreementOrderIdsFeed",
    "description": "Generate updated agreement orderIds feed.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.generate#OrderAgreementUpdatesFeed",
    "description": null,
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.generate#FulfillmentOrderIdsFeed",
    "description": "Generate the Fulfillment Order Ids Feed",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.generate#FulfillmentOrdersFeed",
    "description": null,
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.system.ShopifySystemMessageServices.generate#ProductVariantUpdatesFeed",
    "description": "Generate Product Variant Updates Feed.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.common.ShopifyHelperServices.send#ShopifyRequest",
    "description": "This is a generic service which will be used to make all types of Shopify REST API calls.",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "endPoint",
        "required": false,
        "type": null
      },
      {
        "name": "requestType",
        "required": true,
        "type": null
      },
      {
        "name": "contentType",
        "required": true,
        "type": null
      },
      {
        "name": "requestBody",
        "required": false,
        "type": "Map"
      },
      {
        "name": "parameters",
        "required": false,
        "type": "Map"
      },
      {
        "name": "url",
        "required": false,
        "type": null
      },
      {
        "name": "limit",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "statusCode",
        "required": true,
        "type": "Integer"
      },
      {
        "name": "response",
        "required": false,
        "type": "Map"
      },
      {
        "name": "nextLink",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.common.ShopifyHelperServices.send#ShopifyGraphqlRequest",
    "description": "This is a generic service which will be used to make all types of Shopify GraphQL API calls.",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "queryText",
        "required": true,
        "type": null
      },
      {
        "name": "variables",
        "required": false,
        "type": "Map"
      }
    ],
    "outParams": [
      {
        "name": "statusCode",
        "required": true,
        "type": "Integer"
      },
      {
        "name": "response",
        "required": false,
        "type": "Map"
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.common.ShopifyHelperServices.create#ShopifySqsQueue",
    "description": null,
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "queueNamePrefix",
        "required": false,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.common.ShopifyHelperServices.verify#Hmac",
    "description": "Verify hmac for the received webhook payload.",
    "inParams": [
      {
        "name": "message",
        "required": true,
        "type": null
      },
      {
        "name": "hmac",
        "required": true,
        "type": null
      },
      {
        "name": "sharedSecret",
        "required": true,
        "type": null
      },
      {
        "name": "digest",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "isValidRequest",
        "required": false,
        "type": "Boolean"
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.graphQL.ShopifyBulkImportServices.get#JsonlStagedUploadUrl",
    "description": "Get staged upload url for jsonl file.",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "fileName",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "stagedUploadUrlMap",
        "required": false,
        "type": "Map"
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.graphQL.ShopifyBulkImportServices.upload#JsonlFileToShopify",
    "description": "Upload Jsonl file to shopify at staged upload url returned by get#JsonlStagedUploadUrl service.",
    "inParams": [
      {
        "name": "stagedUploadUrlMap",
        "required": true,
        "type": "Map"
      },
      {
        "name": "fileLocation",
        "required": true,
        "type": null
      },
      {
        "name": "fileName",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "stagedUploadPath",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.graphQL.ShopifyBulkImportServices.run#BulkOperationMutation",
    "description": "Run the mutation defined in 'mutationTemplateLocation' on the jsonl file uploaded at Shopify's 'stageUploadPath'.",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "mutationTemplateLocation",
        "required": true,
        "type": null
      },
      {
        "name": "stagedUploadPath",
        "required": true,
        "type": null
      },
      {
        "name": "namespaces",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "shopifyBulkOperationId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.graphQL.ShopifyBulkImportServices.get#BulkOperationResult",
    "description": "Run bulk operation result query to retrieve the result of a Shopify bulk operation.",
    "inParams": [
      {
        "name": "shopifyBulkOperationId",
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
        "name": "response",
        "required": false,
        "type": "Map"
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.graphQL.ShopifyBulkImportServices.store#BulkOperationResultFile",
    "description": "Download and store bulk operation result file locally, 'downloadUrl' is returned by bulk operation result query.",
    "inParams": [
      {
        "name": "downloadUrl",
        "required": true,
        "type": null
      },
      {
        "name": "fileLocation",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.graphQL.ShopifyBulkImportServices.run#BulkOperationQuery",
    "description": "Run the bulk query defined in 'queryTemplateLocation' with optional filter query.",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "queryTemplateLocation",
        "required": true,
        "type": null
      },
      {
        "name": "queryParams",
        "required": false,
        "type": "Map"
      }
    ],
    "outParams": [
      {
        "name": "shopifyBulkOperationId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.customer.ShopifyCustomerServices.get#CustomerInShopify",
    "description": "Get Shopify customer by email or phone number.",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "email",
        "required": false,
        "type": null
      },
      {
        "name": "phoneNumber",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "id",
        "required": false,
        "type": null
      },
      {
        "name": "tags",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.customer.ShopifyCustomerServices.create#CustomerInShopify",
    "description": "Create a customer on Shopify using GraphQL mutation.",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "email",
        "required": true,
        "type": null
      },
      {
        "name": "phoneNumber",
        "required": false,
        "type": null
      },
      {
        "name": "firstName",
        "required": false,
        "type": null
      },
      {
        "name": "marketingState",
        "required": false,
        "type": null
      },
      {
        "name": "tags",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": [
      {
        "name": "customerId",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.customer.ShopifyCustomerServices.update#CustomerTagsInShopify",
    "description": "Add or remove tags for a Shopify customer using GraphQL mutations.",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "customerId",
        "required": true,
        "type": null
      },
      {
        "name": "tagsToAdd",
        "required": false,
        "type": null
      },
      {
        "name": "tagsToRemove",
        "required": false,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.shopify.customer.ShopifyCustomerServices.issue#GiftCardInShopify",
    "description": "Issue a gift card to a Shopify customer using the giftCardCreate GraphQL mutation.",
    "inParams": [
      {
        "name": "shopifyConfigId",
        "required": true,
        "type": null
      },
      {
        "name": "customerId",
        "required": true,
        "type": null
      },
      {
        "name": "initialValue",
        "required": true,
        "type": null
      },
      {
        "name": "note",
        "required": false,
        "type": null
      },
      {
        "name": "expiresOn",
        "required": false,
        "type": null
      }
    ],
    "outParams": []
  }
] as const;
