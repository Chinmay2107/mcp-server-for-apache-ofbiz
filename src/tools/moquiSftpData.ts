// Generated from moqui-sftp service and rest definitions. Do not edit by hand.
export const restDefs = [] as const;
export const serviceDefs = [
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
  }
] as const;
