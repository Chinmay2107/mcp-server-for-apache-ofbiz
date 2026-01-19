// Generated from unigate service and rest definitions. Do not edit by hand.
export const restDefs = [
  {
    "method": "POST",
    "path": "unigate/communication/email",
    "serviceName": "co.hotwax.unigate.CommunicationServices.send#EmailCommunication",
    "entityName": null,
    "entityOperation": null,
    "description": "Communication Gateway Uniform API / Communication Gateway Uniform API / communication"
  },
  {
    "method": "POST",
    "path": "unigate/communication/event",
    "serviceName": "co.hotwax.unigate.CommunicationServices.create#WorkflowEvent",
    "entityName": null,
    "entityOperation": null,
    "description": "Communication Gateway Uniform API / Communication Gateway Uniform API / communication"
  },
  {
    "method": "POST",
    "path": "unigate/shipment/{rate}",
    "serviceName": "co.hotwax.unigate.ShippingServices.get#ShippingRate",
    "entityName": null,
    "entityOperation": null,
    "description": "Communication Gateway Uniform API / Communication Gateway Uniform API / Shipment"
  },
  {
    "method": "POST",
    "path": "unigate/shipment/label",
    "serviceName": "co.hotwax.unigate.ShippingServices.request#ShippingLabels",
    "entityName": null,
    "entityOperation": null,
    "description": "Communication Gateway Uniform API / Communication Gateway Uniform API / Shipment"
  },
  {
    "method": "POST",
    "path": "unigate/shipment/label/refund",
    "serviceName": "co.hotwax.unigate.ShippingServices.refund#ShippingLabels",
    "entityName": null,
    "entityOperation": null,
    "description": "Communication Gateway Uniform API / Communication Gateway Uniform API / Shipment"
  }
] as const;
export const serviceDefs = [
  {
    "name": "co.hotwax.mayur.MayurServices.send#EmailCommunication",
    "description": null,
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.mayur.common.MayurServices.send#MayurRequest",
    "description": "This is a generic service to send API requests to Mayur and return the response map.",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "endPoint",
        "required": true,
        "type": null
      },
      {
        "name": "requestType",
        "required": false,
        "type": null
      },
      {
        "name": "contentType",
        "required": false,
        "type": null
      },
      {
        "name": "requestBody",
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
    "name": "co.hotwax.klaviyo.KlaviyoServices.send#EmailCommunication",
    "description": null,
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.klaviyo.KlaviyoServices.create#WorkflowEvent",
    "description": null,
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.klaviyo.common.KlaviyoServices.send#KlaviyoRequest",
    "description": "This is a generic service to send API requests to Klaviyo and return the response map.",
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": true,
        "type": null
      },
      {
        "name": "endPoint",
        "required": true,
        "type": null
      },
      {
        "name": "requestType",
        "required": false,
        "type": null
      },
      {
        "name": "contentType",
        "required": false,
        "type": null
      },
      {
        "name": "requestBody",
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
    "name": "co.hotwax.shipping.fedex.FedexServices.get#OAuthToken",
    "description": null,
    "inParams": [
      {
        "name": "shippingGatewayConfigId",
        "required": false,
        "type": "String"
      },
      {
        "name": "tenantPartyId",
        "required": false,
        "type": "String"
      },
      {
        "name": "carrierPartyId",
        "required": false,
        "type": "String"
      },
      {
        "name": "clientId",
        "required": false,
        "type": null
      },
      {
        "name": "clientSecret",
        "required": false,
        "type": null
      },
      {
        "name": "sendUrl",
        "required": false,
        "type": null
      }
    ],
    "outParams": [
      {
        "name": "accessToken",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.shipping.fedex.FedexServices.get#ShippingRate",
    "description": "Calculate shipping rate",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shipping.fedex.FedexServices.request#ShippingLabels",
    "description": "Request a shipping label from the configured carrier",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shipping.fedex.FedexServices.refund#ShippingLabels",
    "description": "Cancel or refund a shipping label",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shipping.purolator.PurolatorServices.get#ShippingRate",
    "description": "Normalize Purolator rate response.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shipping.purolator.PurolatorServices.get#PurolatorShippingRate",
    "description": "Calculate shipping rate",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shipping.purolator.PurolatorServices.request#PurolatorShippingLabel",
    "description": "Request a shipping label from the configured carrier",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shipping.purolator.PurolatorServices.refund#PurolatorShippingLabel",
    "description": "Cancel or refund a shipping label",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shipping.shiphawk.ShiphawkServices.get#ShippingRate",
    "description": "Normalize Shiphawk rate response.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shipping.shiphawk.ShiphawkServices.get#ShiphawkShippingRate",
    "description": "Calculate shipping rate",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shipping.shiphawk.ShiphawkServices.request#ShiphawkShippingLabel",
    "description": "Request a shipping label from the configured carrier",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shipping.shiphawk.ShiphawkServices.refund#ShiphawkShippingLabel",
    "description": "Cancel or refund a shipping label",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shipping.canadapost.CanadaPostServices.get#ShippingRate",
    "description": "Normalize Canada Post rate response.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shipping.canadapost.CanadaPostServices.get#CanadaPostShippingRate",
    "description": "Calculate shipping rate",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shipping.canadapost.CanadaPostServices.request#CanadaPostShippingLabel",
    "description": "Request a shipping label from the canada-post",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.shipping.canadapost.CanadaPostServices.refund#CanadaPostShippingLabel",
    "description": "Void Shipping Label",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.unigate.CommunicationServices.send#EmailCommunication",
    "description": null,
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.unigate.CommunicationServices.create#WorkflowEvent",
    "description": null,
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.unigate.ApiInterfaceServices.send#EmailCommunication",
    "description": null,
    "inParams": [
      {
        "name": "tenantPartyId",
        "required": true,
        "type": "String"
      },
      {
        "name": "commGatewayConfigId",
        "required": true,
        "type": "String"
      },
      {
        "name": "emailType",
        "required": true,
        "type": "String"
      },
      {
        "name": "subject",
        "required": false,
        "type": "String"
      },
      {
        "name": "emailAddress",
        "required": true,
        "type": "String"
      },
      {
        "name": "messageData",
        "required": true,
        "type": "Map"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.unigate.ApiInterfaceServices.create#WorkflowEvent",
    "description": null,
    "inParams": [
      {
        "name": "tenantPartyId",
        "required": true,
        "type": "String"
      },
      {
        "name": "commGatewayConfigId",
        "required": true,
        "type": "String"
      },
      {
        "name": "eventType",
        "required": true,
        "type": "String"
      },
      {
        "name": "messageData",
        "required": true,
        "type": "Map"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.unigate.ApiInterfaceServices.get#ShippingRate",
    "description": "Calculate shipping rate",
    "inParams": [
      {
        "name": "tenantPartyId",
        "required": false,
        "type": "String"
      },
      {
        "name": "shippingGatewayConfigId",
        "required": false,
        "type": "String"
      },
      {
        "name": "carrierPartyId",
        "required": false,
        "type": "String"
      },
      {
        "name": "dateOfSale",
        "required": false,
        "type": "String"
      },
      {
        "name": "accessAccountNbr",
        "required": false,
        "type": "String"
      },
      {
        "name": "customerNumber",
        "required": false,
        "type": "String"
      },
      {
        "name": "originAddress",
        "required": false,
        "type": "Map"
      },
      {
        "name": "destAddress",
        "required": false,
        "type": "Map"
      },
      {
        "name": "parcels",
        "required": false,
        "type": "List"
      },
      {
        "name": "countryId",
        "required": false,
        "type": "String"
      },
      {
        "name": "currencyUomId",
        "required": false,
        "type": "String"
      },
      {
        "name": "shipmentMethod",
        "required": false,
        "type": "String"
      },
      {
        "name": "pickupType",
        "required": false,
        "type": "String"
      },
      {
        "name": "packagingType",
        "required": false,
        "type": "String"
      },
      {
        "name": "weightUnit",
        "required": false,
        "type": "String"
      },
      {
        "name": "weightValue",
        "required": false,
        "type": "String"
      },
      {
        "name": "facilityIdentification",
        "required": false,
        "type": "Map"
      },
      {
        "name": "deliveryDays",
        "required": false,
        "type": "String"
      }
    ],
    "outParams": [
      {
        "name": "success",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "errorMessages",
        "required": false,
        "type": null
      },
      {
        "name": "isRateShoppingSupported",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "statusCode",
        "required": false,
        "type": "Integer"
      },
      {
        "name": "shippingRates",
        "required": false,
        "type": "List"
      },
      {
        "name": "shippingEstimateAmount",
        "required": false,
        "type": null
      },
      {
        "name": "shipmentMethod",
        "required": false,
        "type": null
      },
      {
        "name": "carrierPartyId",
        "required": false,
        "type": null
      },
      {
        "name": "carrierService",
        "required": false,
        "type": null
      },
      {
        "name": "gatewayRateId",
        "required": false,
        "type": null
      },
      {
        "name": "actualCarrierCode",
        "required": false,
        "type": null
      }
    ]
  },
  {
    "name": "co.hotwax.unigate.ApiInterfaceServices.request#ShippingLabels",
    "description": "Request a shipping label from the configured carrier",
    "inParams": [
      {
        "name": "tenantPartyId",
        "required": false,
        "type": "String"
      },
      {
        "name": "shippingGatewayConfigId",
        "required": false,
        "type": "String"
      },
      {
        "name": "carrierPartyId",
        "required": false,
        "type": "String"
      },
      {
        "name": "dateOfSale",
        "required": false,
        "type": "String"
      },
      {
        "name": "primaryOrderId",
        "required": false,
        "type": null
      },
      {
        "name": "carrierCode",
        "required": false,
        "type": null
      },
      {
        "name": "accessAccountNbr",
        "required": false,
        "type": null
      },
      {
        "name": "billingAccountNbr",
        "required": false,
        "type": null
      },
      {
        "name": "customerNumber",
        "required": false,
        "type": null
      },
      {
        "name": "originAddress",
        "required": false,
        "type": "Map"
      },
      {
        "name": "payorAddress",
        "required": false,
        "type": "Map"
      },
      {
        "name": "destAddress",
        "required": false,
        "type": "Map"
      },
      {
        "name": "parcels",
        "required": false,
        "type": "List"
      },
      {
        "name": "commodities",
        "required": false,
        "type": "List"
      },
      {
        "name": "countryId",
        "required": false,
        "type": "String"
      },
      {
        "name": "localeString",
        "required": false,
        "type": "String"
      },
      {
        "name": "countPieces",
        "required": false,
        "type": "String"
      },
      {
        "name": "currencyUomId",
        "required": false,
        "type": "String"
      },
      {
        "name": "shipmentMethod",
        "required": false,
        "type": "String"
      },
      {
        "name": "packagingType",
        "required": false,
        "type": "String"
      },
      {
        "name": "cod",
        "required": false,
        "type": "String"
      },
      {
        "name": "collected",
        "required": false,
        "type": "String"
      },
      {
        "name": "shipmentTotal",
        "required": false,
        "type": "String"
      },
      {
        "name": "pickupType",
        "required": false,
        "type": "String"
      },
      {
        "name": "labelImageType",
        "required": false,
        "type": "String"
      },
      {
        "name": "labelSize",
        "required": false,
        "type": "String"
      },
      {
        "name": "weightUnit",
        "required": false,
        "type": "String"
      },
      {
        "name": "weightValue",
        "required": false,
        "type": "String"
      },
      {
        "name": "locationId",
        "required": false,
        "type": "String"
      },
      {
        "name": "barCode",
        "required": false,
        "type": "String"
      },
      {
        "name": "identification",
        "required": false,
        "type": "String"
      },
      {
        "name": "transactionNumber",
        "required": false,
        "type": "String"
      },
      {
        "name": "facilityIdentification",
        "required": false,
        "type": "Map"
      },
      {
        "name": "paymentStatusId",
        "required": false,
        "type": "String"
      },
      {
        "name": "orderDate",
        "required": false,
        "type": "String"
      },
      {
        "name": "orderName",
        "required": false,
        "type": "String"
      },
      {
        "name": "customAttributes",
        "required": false,
        "type": "Map"
      },
      {
        "name": "productStoreCompanyName",
        "required": false,
        "type": "String"
      },
      {
        "name": "smartPostHubId",
        "required": false,
        "type": "String"
      }
    ],
    "outParams": [
      {
        "name": "success",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "errorMessages",
        "required": false,
        "type": "String"
      },
      {
        "name": "shippingLabelMap",
        "required": false,
        "type": "Map"
      }
    ]
  },
  {
    "name": "co.hotwax.unigate.ApiInterfaceServices.refund#ShippingLabels",
    "description": "Cancel or refund a shipping label",
    "inParams": [
      {
        "name": "tenantPartyId",
        "required": false,
        "type": "String"
      },
      {
        "name": "shippingGatewayConfigId",
        "required": false,
        "type": "String"
      },
      {
        "name": "carrierPartyId",
        "required": false,
        "type": "String"
      },
      {
        "name": "trackingNumber",
        "required": false,
        "type": "String"
      },
      {
        "name": "accessAccountNbr",
        "required": false,
        "type": null
      },
      {
        "name": "customerNumber",
        "required": false,
        "type": null
      },
      {
        "name": "trackingIds",
        "required": false,
        "type": "List"
      }
    ],
    "outParams": [
      {
        "name": "success",
        "required": false,
        "type": "Boolean"
      },
      {
        "name": "errorMessages",
        "required": false,
        "type": "String"
      }
    ]
  },
  {
    "name": "co.hotwax.unigate.UnigateTenantServices.create#UnigateTenant",
    "description": null,
    "inParams": [
      {
        "name": "organizationName",
        "required": false,
        "type": "String"
      },
      {
        "name": "partyId",
        "required": false,
        "type": "String"
      }
    ],
    "outParams": [
      {
        "name": "partyId",
        "required": false,
        "type": "String"
      }
    ]
  },
  {
    "name": "co.hotwax.unigate.UnigateTenantServices.create#UserLoginKey",
    "description": null,
    "inParams": [
      {
        "name": "userLoginId",
        "required": true,
        "type": "String"
      }
    ],
    "outParams": [
      {
        "name": "loginKey",
        "required": false,
        "type": "String"
      }
    ]
  },
  {
    "name": "co.hotwax.unigate.UnigateTenantServices.create#CommGatewayAuth",
    "description": null,
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": false,
        "type": "String"
      },
      {
        "name": "tenantPartyId",
        "required": false,
        "type": "String"
      },
      {
        "name": "commGatewayConfigId",
        "required": false,
        "type": "String"
      }
    ],
    "outParams": [
      {
        "name": "commGatewayConfigId",
        "required": false,
        "type": "String"
      }
    ]
  },
  {
    "name": "co.hotwax.unigate.UnigateTenantServices.create#ShippingGatewayAuth",
    "description": null,
    "inParams": [
      {
        "name": "systemMessageRemoteId",
        "required": false,
        "type": "String"
      },
      {
        "name": "tenantPartyId",
        "required": false,
        "type": "String"
      },
      {
        "name": "shippingGatewayConfigId",
        "required": false,
        "type": "String"
      }
    ],
    "outParams": [
      {
        "name": "shippingGatewayConfigId",
        "required": false,
        "type": "String"
      }
    ]
  },
  {
    "name": "co.hotwax.unigate.ShippingServices.get#ShippingRate",
    "description": "Top-level shipping rate API for tenants. Authenticates tenant, routes to carrier service, and returns normalized rates.",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.unigate.ShippingServices.request#ShippingLabels",
    "description": "Request a shipping label from the configured carrier",
    "inParams": [],
    "outParams": []
  },
  {
    "name": "co.hotwax.unigate.ShippingServices.refund#ShippingLabels",
    "description": "Cancel or refund a shipping label",
    "inParams": [],
    "outParams": []
  }
] as const;
