// Generated from shopify-delivery-rate service and rest definitions. Do not edit by hand.
export const restDefs = [
  {
    "method": "POST",
    "path": "shopify-delivery/carrier/rate",
    "serviceName": "co.hotwax.shopify.inventory.InventoryServices.get#ShopifyShippingRates",
    "entityName": null,
    "entityOperation": null,
    "description": "Commerce Shopify shipping rate REST API / Commerce Shopify shipping rate REST API"
  }
] as const;
export const serviceDefs = [
  {
    "name": "co.hotwax.shopify.inventory.InventoryServices.get#ShopifyShippingRates",
    "description": "A carrier service (also known as a carrier calculated service or shipping service) provides real-time shipping rates to Shopify.\n            The term carrier is often used interchangeably with the terms shipping company and rate provider.",
    "inParams": [
      {
        "name": "routingGroupId",
        "required": true,
        "type": null
      },
      {
        "name": "carrierPartyId",
        "required": false,
        "type": null
      },
      {
        "name": "timeZone",
        "required": false,
        "type": null
      },
      {
        "name": "rate",
        "required": false,
        "type": "Map"
      }
    ],
    "outParams": [
      {
        "name": "rates",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.inventory.InventoryServices.run#InventoryRouting",
    "description": null,
    "inParams": [
      {
        "name": "orderRoutingId",
        "required": true,
        "type": null
      },
      {
        "name": "items",
        "required": true,
        "type": "List"
      },
      {
        "name": "latitude",
        "required": false,
        "type": null
      },
      {
        "name": "longitude",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "assignedItems",
        "required": false,
        "type": "List"
      },
      {
        "name": "runNextRouting",
        "required": false,
        "type": "Boolean"
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.inventory.InventoryServices.run#InventoryRoutingRule",
    "description": "To dynamically fetch inventory for cart items based on specific routing rule configurations.\n            These rules can encompass various criteria such as geographic location, inventory levels, delivery times, and cost efficiency.",
    "inParams": [
      {
        "name": "routingRuleId",
        "required": true,
        "type": null
      },
      {
        "name": "productStoreId",
        "required": true,
        "type": null
      },
      {
        "name": "items",
        "required": true,
        "type": "List"
      },
      {
        "name": "latitude",
        "required": false,
        "type": null
      },
      {
        "name": "longitude",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "suggestedFulfillmentLocations",
        "required": false,
        "type": "List"
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.inventory.InventoryServices.prepare#ShipmentMethodRates",
    "description": null,
    "inParams": [
      {
        "name": "mixedCart",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "mixedCartSuffix",
        "required": false,
        "type": null
      },
      {
        "name": "productStoreId",
        "required": false,
        "type": null
      },
      {
        "name": "carrierPartyId",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentMethodTypeId",
        "required": true,
        "type": null
      },
      {
        "name": "currency",
        "required": false,
        "type": null
      },
      {
        "name": "assignedItems",
        "required": false,
        "type": "List"
      },
      {
        "name": "timeZone",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "rate",
        "required": false,
        "type": "Map"
      }
    ]
  },
  {
    "name": "co.hotwax.shopify.inventory.InventoryServices.get#GeoPointForPostalCode",
    "description": null,
    "inParams": [
      {
        "name": "postalCode",
        "required": true,
        "type": null
      },
      {
        "name": "countryCode",
        "required": true,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "geoPoint",
        "required": false,
        "type": "Map"
      },
      {
        "name": "cacheKey",
        "required": false,
        "type": "String"
      }
    ]
  }
] as const;
