// Generated from moqui-firebase service and rest definitions. Do not edit by hand.
export const restDefs = [
  {
    "method": "POST",
    "path": "firebase/topic",
    "serviceName": "co.hotwax.firebase.FirebaseServices.subscribe#Topic",
    "entityName": null,
    "entityOperation": null,
    "description": "Firebase REST APIs for subscription, token generation and removal / Firebase REST APIs for subscription, token generation and removal"
  },
  {
    "method": "DELETE",
    "path": "firebase/topic",
    "serviceName": "co.hotwax.firebase.FirebaseServices.unsubscribe#Topic",
    "entityName": null,
    "entityOperation": null,
    "description": "Firebase REST APIs for subscription, token generation and removal / Firebase REST APIs for subscription, token generation and removal"
  },
  {
    "method": "POST",
    "path": "firebase/token",
    "serviceName": "co.hotwax.firebase.FirebaseServices.store#ClientRegistrationToken",
    "entityName": null,
    "entityOperation": null,
    "description": "Firebase REST APIs for subscription, token generation and removal / Firebase REST APIs for subscription, token generation and removal"
  },
  {
    "method": "DELETE",
    "path": "firebase/token",
    "serviceName": "co.hotwax.firebase.FirebaseServices.delete#ClientRegistrationToken",
    "entityName": null,
    "entityOperation": null,
    "description": "Firebase REST APIs for subscription, token generation and removal / Firebase REST APIs for subscription, token generation and removal"
  },
  {
    "method": "GET",
    "path": "firebase/user/notificationtopic",
    "serviceName": null,
    "entityName": "co.hotwax.firebase.NotificationTopicAndUser",
    "entityOperation": "list",
    "description": "Firebase REST APIs for subscription, token generation and removal / Firebase REST APIs for subscription, token generation and removal"
  }
] as const;
export const serviceDefs = [
  {
    "name": "co.hotwax.firebase.FirebaseServices.store#ClientRegistrationToken",
    "description": "Stores the client registration token and subscribes user to topics",
    "inParams": [
      {
        "name": "registrationToken",
        "required": true,
        "type": "String"
      },
      {
        "name": "applicationId",
        "required": true,
        "type": "String"
      },
      {
        "name": "deviceId",
        "required": true,
        "type": "String"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.firebase.FirebaseServices.delete#ClientRegistrationToken",
    "description": "Deletes the client registration token and unsubscribes user from topics",
    "inParams": [
      {
        "name": "applicationId",
        "required": true,
        "type": "String"
      },
      {
        "name": "deviceId",
        "required": true,
        "type": "String"
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.firebase.FirebaseServices.subscribe#Topic",
    "description": null,
    "inParams": [
      {
        "name": "topicName",
        "required": true,
        "type": null
      },
      {
        "name": "applicationId",
        "required": true,
        "type": null
      },
      {
        "name": "description",
        "required": false,
        "type": null
      }
    ],
    "outParams": []
  },
  {
    "name": "co.hotwax.firebase.FirebaseServices.unsubscribe#Topic",
    "description": null,
    "inParams": [
      {
        "name": "topicName",
        "required": true,
        "type": null
      },
      {
        "name": "applicationId",
        "required": true,
        "type": null
      }
    ],
    "outParams": []
  }
] as const;
