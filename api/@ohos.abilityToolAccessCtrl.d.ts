/*
 * Copyright (c) 2021-2026 Huawei Device Co., Ltd.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
/**
 * @file Tool Access Control
 * @kit AbilityKit
 */

import { Permissions }  from './permissions';
import abilityAccessCtrl from './@ohos.abilityAccessCtrl';
/**
 * The tool access control module provides permission management capabilities for tools(CLI commands and APIs),
 * including permission query, user authorization, and remote authorization. This module interface is used to query the
 * permission status of CLI commands or APIs, authorize tool permissions, or manage remote devices.
 *
 * @syscap SystemCapability.Security.Asset
 * @FaAndStageModel
 * @since 26.0.0 dynamiconly
 */
declare namespace abilityToolAccessCtrl {
  /**
   * Command line interface (CLI) command information.
   *
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @since 26.0.0 dynamiconly
   */
  interface CliCmdInfo {
    /**
     * Specifies the name of a CLI command. Enter the CLI command name supported by the system, for example,
     * ohos-batteryManager. The value contains a maximum of 512 bytes and cannot be empty.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @since 26.0.0 dynamiconly
     */
    cliCmdName: string;

    /**
     * Specifies the name of a CLI subcommand. Enter the name of the subcommand supported by the specified CLI command,
     * for example,'total-energy'. The value contains a maximum of 512 bytes and can be an empty string.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @since 26.0.0 dynamiconly
     */
    subCliCmdName: string;
  }

  /**
   * Indicates the remote control interaction parameter.
   *
   * @syscap SystemCapability.Security.Asset
   * @systemapi
   * @FaAndStageModel
   * @since 26.0.1 dynamiconly
   */
  interface RemoteControlParams {
    /**
     * Anti-replay challenge value, which is used to prevent replay attacks. The valid challenge value is obtained
     * through the generateControlledDevicePackage interface. Default value: an empty string.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.1 dynamiconly
     */
    challenge?: string;
    /**
     * Remote control credential of a trusted device, which is used for authentication of trusted devices under the same
     * account in remote control scenarios. Default value: an empty string.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.1 dynamiconly
     */
    remoteControlTicket?: string;
    /**
     * Indicates the name of the controlled device. Default value: an empty string.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.1 dynamiconly
     */
    controlledDeviceName?: string;
    /**
     * Indicates the name of the master device. Default value: an empty string.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.1 dynamiconly
     */
    controllerDeviceName?: string;
    /**
     * Additional information required for signature authentication, such as the package name and module name of the
     * invoker. Default value: an empty string.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.1 dynamiconly
     */
    signVerifyMsg?: string;
  }
  /**
   * Indicates the permission query information.
   *
   * @syscap SystemCapability.Security.Asset
   * @systemapi
   * @FaAndStageModel
   * @since 26.0.0 dynamiconly
   */
  interface PermissionQuery {

    /**
     * Indicates the operation information list, which specifies the CLI command or API to be queried.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.0 dynamiconly
     */
    operationInfo: OperationInfo[];

    /**
     * Indicates whether to generate a ticket for local or remote authorization. The value true indicates that a ticket
     * needs to be generated, and the value false indicates that a ticket does not need to be generated. If this
     * parameter is set to true, ticket information is returned only when the query is successful. Default value: false.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.0 dynamiconly
     */
    needTicket?: boolean;

    /**
     * Ticket expiration time, in milliseconds. This parameter is valid only when needTicket is set to true. The value
     * ranges from 1 to 60000(60 seconds) in common authorization scenarios. The value ranges from 1 to 86400000(24
     * hours) in long-term remote authorization scenarios. If the value exceeds the maximum, the error code 24010000 is
     * returned. The default value is 10000.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.0 dynamiconly
     */
    ticketExpireTimeMs?: long;

    /**
     * Remote device information, including the device role, device ID, and domain ID. Used in remote authorization
     * scenarios.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.1 dynamiconly
     */
    remoteInfo?: RemoteInfo;

    /**
     * TokenId of the invoking process. To query or authorize other processes, you can specify the tokenId of the target
     * process. If this parameter is not transferred, the tokenId of the invoker process is obtained by default.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.0 dynamiconly
     */
    callerTokenId?: long;

    /**
     * Domain ID. If this parameter is not transferred, the current domain ID of the caller is used by default.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.0 dynamiconly
     */
    domainId?: string;

    /**
     * Task ID, which is used for task authentication of agent commands. You can run the generateTaskIdentity command to
     * obtain the value. Default value: null.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.1.0 dynamiconly
     */
    taskIdentity?: TaskIdentity;
  }

  /**
   * Indicates the information about the remote device.
   *
   * @syscap SystemCapability.Security.Asset
   * @systemapi
   * @FaAndStageModel
   * @since 26.0.1 dynamiconly
   */
  interface RemoteInfo {

    /**
     * Indicates whether a device is a master device or a controlled device.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.1 dynamiconly
     */
    role: Role;

    /**
     * Remote device ID, which uniquely identifies a remote device.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.1 dynamiconly
     */
    remoteId: string;

    /**
     * Domain ID.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.1 dynamiconly
     */
    domainId: string;

    /**
     * Interaction parameters in remote control, including the anti-replay challenge value and remote control
     * credential.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.1 dynamiconly
     */
    remoteControlParams?: RemoteControlParams;
  }

  /**
   * Indicates the operation information.
   *
   * @syscap SystemCapability.Security.Asset
   * @systemapi
   * @FaAndStageModel
   * @since 26.0.0 dynamiconly
   */
  interface OperationInfo {
    /**
     * Operation type, which indicates whether the operation is a CLI command or an API interface.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.0 dynamiconly
     */
    operationType: OperationType;

    /**
     * Operation details. When operationType is set to CLI, the value of info is CliCmdInfo. When operationType is set
     * to API, info indicates the permission name. If the value of operationType does not match the value of info, the
     * parameter is incorrect.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.0 dynamiconly
     */
    info: CliCmdInfo | Permissions;
  }

  /**
   * Indicates the permission information.
   *
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @since 26.0.0 dynamiconly
   */
  interface PermissionInfo {

    /**
     * Permission name. Valid permission names can be queried in the application permission list.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @since 26.0.0 dynamiconly
     */
    permission: string;

    /**
     * Permission status.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @since 26.0.0 dynamiconly
     */
    permissionStatus: abilityAccessCtrl.PermissionStatus;

    /**
     * Authorization status information. This parameter is used as an output parameter. When PermissionInfo is used as
     * an input parameter, this parameter does not need to be transferred. If PermissionInfo is transferred, it is
     * ignored. Default value: undefined.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.0 dynamiconly
     */
    authStatusInfo?: AuthStatusInfo;
  }

  /**
   * Indicates the authorization status.
   *
   * @syscap SystemCapability.Security.Asset
   * @systemapi
   * @FaAndStageModel
   * @since 26.0.0 dynamiconly
   */
  interface AuthStatusInfo {
    /**
     * Authorization status. When this parameter is used as an input parameter, this parameter does not need to be
     * transferred. If this parameter is transferred, it will be ignored. When used as an output parameter, this
     * parameter returns the actual authorization status, indicating the permission authorization result.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.0 dynamiconly
     */
    authStatus?: AuthStatus;

    /**
     * Authorization flag, which is used to identify the attributes(such as authorization type and authorization
     * persistence) related to permission authorization. This parameter does not need to be transferred when it is used
     * as an input parameter. If it is transferred, it will be ignored. The default value is 0. The actual authorization
     * flag is returned when it is used as an output parameter.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.0 dynamiconly
     */
    flag?: long;
  }

  /**
   * Indicates the permission query result.
   *
   * @syscap SystemCapability.Security.Asset
   * @systemapi
   * @FaAndStageModel
   * @since 26.0.0 dynamiconly
   */
  interface PermissionQueryResult {

    /**
     * Indicates whether a pop-up window is required. The value true indicates that a pop-up window is required to
     * request user authorization. The value false indicates that a pop-up window is not required.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.0 dynamiconly
     */
    needDialog: boolean;

    /**
     * Permission status result list.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.0 dynamiconly
     */
    permissionResults: PermissionInfo[];

    /**
     * Ticket information. When the input parameter permissionQuery.needTicket is set to true and the query is
     * successful, ticket information is returned.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.0 dynamiconly
     */
    ticket?: TicketInfo;
  }

  /**
   * Indicates the ticket information.
   *
   * @syscap SystemCapability.Security.Asset
   * @systemapi
   * @FaAndStageModel
   * @since 26.0.0 dynamiconly
   */
  interface TicketInfo {

    /**
     * Ticket message, which is used to transfer authorization information, prompt information, and status description.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.0 dynamiconly
     */
    message: string;

    /**
     * Challenge value, which is used to verify the validity of a ticket.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.0 dynamiconly
     */
    challenge: string;

    /**
     * Ticket character string, which is used for permission verification.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.0 dynamiconly
     */
    ticket: string;
  }

  /**
   * Indicates a remote authorization package.
   *
   * @syscap SystemCapability.Security.Asset
   * @systemapi
   * @FaAndStageModel
   * @since 26.0.1 dynamiconly
   */
  interface RemoteAuthPackage {

    /**
     * Remote message, which is used to transmit remote authorization information.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.1 dynamiconly
     */
    remoteMessage: string;

    /**
     * Anti-replay challenge value, which is used to verify the validity of a ticket.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.1 dynamiconly
     */
    challenge: string;

    /**
     * Ticket character string, which is used for permission verification.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.1 dynamiconly
     */
    ticket: string;
  }

  /**
   * Indicates the user authorization result.
   *
   * @syscap SystemCapability.Security.Asset
   * @systemapi
   * @FaAndStageModel
   * @since 26.0.0 dynamiconly
   */
  interface UserAuthResult {

    /**
     * Permission information list, including the permission name and authorization status.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.0 dynamiconly
     */
    permissionInfo: PermissionInfo[];

    /**
     * Permission query information.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.0 dynamiconly
     */
    permissionQuery: PermissionQuery;
  }

  /**
   * Indicates the authorization result of a remote user.
   *
   * @syscap SystemCapability.Security.Asset
   * @systemapi
   * @FaAndStageModel
   * @since 26.0.1 dynamiconly
   */
  interface RemoteUserAuthResults {

    /**
     * Authorization result list, including permission names and authorization results.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.1 dynamiconly
     */
    results: RemoteUserAuthItem[];

    /**
     * Permission query information, which is used to associate the authorization result with the query request.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.1 dynamiconly
     */
    permissionQuery: PermissionQuery;
  }

  /**
   * Indicates the remote user license.
   *
   * @syscap SystemCapability.Security.Asset
   * @systemapi
   * @FaAndStageModel
   * @since 26.0.1 dynamiconly
   */
  interface RemoteUserAuthItem {

    /**
     * Permission name. Valid permission names can be queried in the application permission list.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.1 dynamiconly
     */
    permission: string;

    /**
     * Authorization result, indicating the authorization status of the permission. The value can be DENIED(User Not
     * Authorized), GRATENED(Authorized), NOT_DETERMINED(Not Authorized), Invalid(Invalid Permission), or RESTRICTED(
     * Restricted).
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.1 dynamiconly
     */
    authResult: string;
  }

  /**
   * Indicates the parameter for generating a ticket. All fields are optional. Use the default values for the fields
   * that are not transferred.
   *
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @since 26.1.0 dynamiconly
   */
  interface TicketParams {

    /**
     * Ticket expiration time, in milliseconds. The value ranges from 1 to 60000(60 seconds). The default value is
     * 10000.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @since 26.1.0 dynamiconly
     */
    ticketExpireTimeMs?: long;
  }

  /**
   * Indicates the ticket query result.
   *
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @since 26.1.0 dynamiconly
   */
  interface TicketQueryResult {

    /**
     * Permission status result list. When the user has not granted the required permissions for the CLI tool, the list
     * of permissions that need to be granted and their status are returned.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @since 26.1.0 dynamiconly
     */
    permissionResults: PermissionInfo[];

    /**
     * Ticket character string, which is used for permission verification. When the user has granted all required
     * permissions, the authenticated ticket is returned. This item is an empty string when the user has not authorized
     * the ownership limit.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @since 26.1.0 dynamiconly
     */
    ticket: string;
  }

  /**
   * Enumerated authorization status.
   *
   * @syscap SystemCapability.Security.Asset
   * @systemapi
   * @FaAndStageModel
   * @since 26.0.0 dynamiconly
   */
  enum AuthStatus {
    /**
     * Requires authorization.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.0 dynamiconly
     */
    REQUIRE_AUTH = 0,

    /**
     * Authorization is prohibited.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.0 dynamiconly
     */
    FORBIDDEN = 1,

    /**
     * Authorized.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.0 dynamiconly
     */
    AUTHORIZED = 2,

    /**
     * The current authorization is denied due to system or policy restrictions.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.0 dynamiconly
     */
    RESTRICTED = 3,

    /**
     * Remote First, permissions cannot be granted in remote authorization scenarios.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.0 dynamiconly
     */
    REMOTE_RESTRICTED = 4
  }

  /**
   * Indicates the enumeration of device roles.
   *
   * @syscap SystemCapability.Security.Asset
   * @systemapi
   * @FaAndStageModel
   * @since 26.0.1 dynamiconly
   */
  enum Role {
    /**
     * Control device, which initiates remote control.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.1 dynamiconly
     */
    CONTROLLER = 0x01,

    /**
     * A controlled device that receives remote control instructions.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.1 dynamiconly
     */
    CONTROLLED = 0x02
  }

  /**
   * Indicates the operation type enumeration.
   *
   * @syscap SystemCapability.Security.Asset
   * @systemapi
   * @FaAndStageModel
   * @since 26.0.0 dynamiconly
   */
  enum OperationType {
    /**
     * Command-line interface (CLI) operation.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.0 dynamiconly
     */
    CLI = 0x01,

    /**
     * API operation.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.0 dynamiconly
     */
    API = 0x02
  }

  /**
   * Indicates the enumeration of the remote authorization status.
   *
   * @syscap SystemCapability.Security.Asset
   * @systemapi
   * @FaAndStageModel
   * @since 26.0.1 dynamiconly
   */
  enum RemoteGrantStatus {
    /**
     * Enable remote authorization to allow the device to grant permissions to the remote device.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.1 dynamiconly
     */
    ENABLE = 0x01,

    /**
     * Remote authorization is disabled. Remote authorization is not allowed.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.0.1 dynamiconly
     */
    DISABLE = 0x02
  }

  /**
   * Indicates the enumeration of application control permission status.
   *
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @since 26.1.0 dynamiconly
   */
  enum ControlAppStatus {
    /**
     * The control permission is granted.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @since 26.1.0 dynamiconly
     */
    ALLOW = 0x01,

    /**
     * Control permission is denied.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @since 26.1.0 dynamiconly
     */
    DENY = 0x02
  }

  /**
   * Task identity.
   *
   * @syscap SystemCapability.Security.Asset
   * @systemapi
   * @FaAndStageModel
   * @since 26.1.0 dynamiconly
   */
  interface TaskIdentity {
    /**
     * Task attribute, which is a JSON character string, including the taskId, taskExpireTime, executeType, and
     * allowScreenLockExecution fields.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.1.0 dynamiconly
     */
    taskAttributes: string;
    /**
     * Identity info of task attributes.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.1.0 dynamiconly
     */
    identity: string;

    /**
     * Challenge value.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.1.0 dynamiconly
     */
    challenge: string;
  }

  /**
   * Task execute type.
   *
   * @syscap SystemCapability.Security.Asset
   * @systemapi
   * @FaAndStageModel
   * @since 26.1.0 dynamiconly
   */
  enum ExecuteType {
    /**
     * Immediate task: The task is executed immediately.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.1.0 dynamiconly
     */
    INSTANT = 0x01,
    /**
     * Delayed task: The task is delayed when specified conditions are met.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.1.0 dynamiconly
     */
    DELAYED = 0x02
  }

  /**
   * Input parameter of the task ID, including the task ID, expiration time, and execution type. This parameter is used
   * to generate the challenge value or task ID.
   *
   * @syscap SystemCapability.Security.Asset
   * @systemapi
   * @FaAndStageModel
   * @since 26.1.0 dynamiconly
   */
  interface TaskIdentityInfo {
    /**
     * Task ID.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.1.0 dynamiconly
     */
    taskId: string;
    /**
     * Time when a task expires. The unit is second. Value range: -1 or a positive integer. - 1 indicates that there is
     * no expiration time.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.1.0 dynamiconly
     */
    taskExpireTime: number;
    /**
     * Task execute type.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.1.0 dynamiconly
     */
    executeType: ExecuteType;
    /**
     * Whether task is allowed to execute under screen locks.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.1.0 dynamiconly
     */
    allowScreenLockExecution: boolean;
    /**
     * Authentication credential for trusted holdings. The value contains a maximum of 4096 bytes. Default value: null.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.1.0 dynamiconly
     */
    authToken?: Uint8Array;
    /**
     * Validity period of the trusted possession authentication credential. The unit is millisecond. Value range:(0,
     * 86400000]. Default value: 600000.
     *
     * @syscap SystemCapability.Security.Asset
     * @systemapi
     * @FaAndStageModel
     * @since 26.1.0 dynamiconly
     */
    allowableDuration?: number;
  }

  /**
   * Indicates application information.
   *
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @since 26.1.0 dynamiconly
   */
  interface AppInfo {
    /**
     * Application package name, which uniquely identifies an application.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @since 26.1.0 dynamiconly
     */
    bundleName: string;
    /**
     * Application twin index. The value 0 indicates the main application, and a value greater than 0 indicates the
     * corresponding twin application.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @since 26.1.0 dynamiconly
     */
    index: number;
  }

  /**
   * Indicates the query result of the application control permission status.
   *
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @since 26.1.0 dynamiconly
   */
  interface ControlAppStatusResult {
    /**
     * Application information.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @since 26.1.0 dynamiconly
     */
    appInfo: AppInfo;

    /**
     * Control permission status.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @since 26.1.0 dynamiconly
     */
    status: ControlAppStatus;
  }

  /**
   * This interface is used to query tool permissions based on specified operations. Checks the permission status of the
   * CLI command or API specified in the operationInfo attribute of the input parameter permissionQuery, and returns the
   * permission status, authorization status, and whether a user pop-up window is required for each operation. When
   * permissionQuery.needTicket is set to true, a ticket is generated for remote authorization. Use Promise asynchronous
   * callbacks.
   *
   * @permission ohos.permission.QUERY_TOOL_PERMISSIONS
   * @param { PermissionQuery } permissionQuery - Permission query information, including the operation information
   *     list, whether to generate tickets, and remote device information.
   * @returns { Promise<PermissionQueryResult> }Promise object, which returns the permission query result, including
   *     whether a pop-up window is required, permission status information, and ticket information.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 24010000 - Invalid parameter. OperationType and operationInfo do not match,
   *     specified callerTokenId does not exist, ticketExpireTime exceeds 24h, etc.
   * @throws { BusinessError } 24010001 - Service is abnormal. Possible cause: IPC failed.
   * @throws { BusinessError } 24010002 - Common internal error. Possible cause: dependent service unavailable,
   *     resource access failure, etc.
   * @throws { BusinessError } 24010003 - The account is not logged in, network is unavailable, timeout, etc.
   * @throws { BusinessError } 24010006 - The requested operation is not allowed to be executed
   *     while the device is locked.
   * @syscap SystemCapability.Security.Asset
   * @systemapi
   * @FaAndStageModel
   * @since 26.0.0 dynamiconly
   */
  export function requestToolPermissions(permissionQuery: PermissionQuery): Promise<PermissionQueryResult>;

  /**
   * Grant permissions to tools(CLI commands or API interfaces) based on user authorization results. After the
   * authorization is successful, a ticket that can be used for permission verification is generated. Use Promise
   * asynchronous callback.
   *
   * @permission ohos.permission.MANAGE_TOOL_RUNTIME_PERMISSIONS
   * @param { UserAuthResult[] } userAuthResult - User authorization result list, including permission information
   *     and permission query information.
   * @returns { Promise<TicketInfo[]> }Promise object, which returns the ticket information list generated after
   *     successful authorization.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 24010000 - Invalid parameter. PermissionName exceeds 256 characters,
   *     permissionStatus is invalid, etc.
   * @throws { BusinessError } 24010001 - Service is abnormal. Possible cause: IPC failed.
   * @throws { BusinessError } 24010002 - Common internal error. Possible cause: dependent service unavailable,
   *     resource access failure, etc.
   * @throws { BusinessError } 24010003 - The account is not logged in, network is unavailable, timeout, etc.
   * @throws { BusinessError } 24010004 - Invalid permission. A permission in permissionInfo does not exist.
   * @throws { BusinessError } 24010005 - Grant permission failed. The application specified by the tokenID is not
   *     allowed to be granted with the specified permission, the specified permission cannot be granted by user, etc.
   * @syscap SystemCapability.Security.Asset
   * @systemapi
   * @FaAndStageModel
   * @since 26.0.0 dynamiconly
   */
  export function grantToolPermissionsByUser(userAuthResult: UserAuthResult[]): Promise<TicketInfo[]>;

  /**
   * On the control device, generate a remote authorization result package. The generated package can be sent to the
   * controlled device. After the integrity check is complete, the permission is granted. Use Promise asynchronous
   * callback.
   *
   * @permission ohos.permission.QUERY_TOOL_PERMISSIONS
   * @param { RemoteUserAuthResults[] } remoteUserAuthResult - List of remote user authorization results, including
   *     authorization results and permission information.
   * @returns { Promise<RemoteAuthPackage[]> }Promise object, which returns the list of remote authorization result
   *     packages.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 24010000 - Invalid parameter. OperationType and operationInfo do not match,
   *     specified callerTokenId does not exist, etc.
   * @throws { BusinessError } 24010001 - Service is abnormal. Possible cause: IPC failed.
   * @throws { BusinessError } 24010002 - Common internal error. Possible cause: dependent service unavailable,
   *     resource access failure, etc.
   * @throws { BusinessError } 24010003 - The account is not logged in, network is unavailable, timeout, etc.
   * @syscap SystemCapability.Security.Asset
   * @systemapi
   * @FaAndStageModel
   * @since 26.0.1 dynamiconly
   */
  export function generateControllerDevicePackage(remoteUserAuthResult: RemoteUserAuthResults[]):
    Promise<RemoteAuthPackage[]>;

  /**
   * The controlled device generates a remote authorization request packet according to the permission query list. The
   * generated package can be sent to the control device. After the integrity check is complete, the control device
   * initiates user authorization confirmation. Use Promise asynchronous callbacks.
   *
   * @permission ohos.permission.QUERY_TOOL_PERMISSIONS
   * @param { PermissionQuery[] } permissionQuery - Permission query list, including CLI and API operation
   *     information and remote authorization interaction information.
   * @returns { Promise<RemoteAuthPackage[]> }Promise object, which returns the list of remote authorization request
   *     packages.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 24010000 - Invalid parameter. Permission exceeds 256 characters,
   *     specified tokenId is invalid, etc.
   * @throws { BusinessError } 24010001 - Service is abnormal. Possible cause: IPC failed.
   * @throws { BusinessError } 24010002 - Common internal error. Possible cause: dependent service unavailable,
   *     resource access failure, etc.
   * @throws { BusinessError } 24010003 - The account is not logged in, network is unavailable, timeout, etc.
   * @syscap SystemCapability.Security.Asset
   * @systemapi
   * @FaAndStageModel
   * @since 26.0.1 dynamiconly
   */
  export function generateControlledDevicePackage(permissionQuery: PermissionQuery[]): Promise<RemoteAuthPackage[]>;

  /**
   * Verify the remote authorization result packet sent by the control device, and check the message credential and
   * remote device information to ensure that the authorization result is valid. Use Promise asynchronous callbacks.
   *
   * @permission ohos.permission.QUERY_TOOL_PERMISSIONS
   * @param { RemoteAuthPackage[] } ticketInfo - List of remote authorization result packages, including remote
   *     messages, anti-replay challenge values, and message integrity credentials.
   * @param { RemoteInfo } remoteInfo - Remote device information, including the device role, device ID, and domain ID.
   * @returns { Promise<boolean[]> }Promise object. If true is returned, the verification is successful. If false is
   *     returned, the verification fails.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 24010000 - Invalid parameter. Format of ticketInfo or remoteInfo is invalid.
   * @throws { BusinessError } 24010001 - Service is abnormal. Possible cause: IPC failed.
   * @throws { BusinessError } 24010002 - Common internal error. Possible cause: dependent service unavailable,
   *     resource access failure, etc.
   * @throws { BusinessError } 24010003 - The account is not logged in, network is unavailable, timeout, etc.
   * @syscap SystemCapability.Security.Asset
   * @systemapi
   * @FaAndStageModel
   * @since 26.0.1 dynamiconly
   */
  export function verifyControllerDevicePackage(ticketInfo: RemoteAuthPackage[], remoteInfo: RemoteInfo):
    Promise<boolean[]>;

  /**
   * Verify the authorization request packet sent by the controlled device and check the message credential to ensure
   * that the authorization request is valid. Use Promise asynchronous callbacks.
   *
   * @permission ohos.permission.QUERY_TOOL_PERMISSIONS
   * @param { RemoteAuthPackage[] } ticketInfo - List of remote authorization request packets, including remote
   *     messages, anti-replay challenge values, and message integrity credentials.
   * @returns { Promise<boolean[]> }Promise object. If true is returned, the verification is successful. If false is
   *     returned, the verification fails.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 24010000 - Invalid parameter. Format of ticketInfo is invalid.
   * @throws { BusinessError } 24010001 - Service is abnormal. Possible cause: IPC failed.
   * @throws { BusinessError } 24010002 - Common internal error. Possible cause: dependent service unavailable,
   *     resource access failure, etc.
   * @throws { BusinessError } 24010003 - The account is not logged in, network is unavailable, timeout, etc.
   * @syscap SystemCapability.Security.Asset
   * @systemapi
   * @FaAndStageModel
   * @since 26.0.1 dynamiconly
   */
  export function verifyControlledDevicePackage(ticketInfo: RemoteAuthPackage[]): Promise<boolean[]>;

  /**
   * Query the enabling status of the remote authorization function. When this function is enabled, the device can
   * initiate remote authorization. When this function is disabled, remote authorization is not allowed. Use Promise
   * asynchronous callbacks.
   *
   * @permission ohos.permission.QUERY_TOOL_PERMISSIONS
   * @returns { Promise<RemoteGrantStatus> }Promise object, which returns the status of the remote authorization switch.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 24010001 - Service is abnormal. Possible cause: IPC failed.
   * @throws { BusinessError } 24010002 - Common internal error. Possible cause: dependent service unavailable,
   *     resource access failure, etc.
   * @syscap SystemCapability.Security.Asset
   * @systemapi
   * @FaAndStageModel
   * @since 26.0.1 dynamiconly
   */
  export function getRemoteGrantStatus(): Promise<RemoteGrantStatus>;

  /**
   * Updates the status of the remote authorization function, and enables or disables the remote authorization function.
   * When this function is enabled, the device can initiate remote authorization. When this function is disabled, remote
   * authorization is not allowed. Use Promise asynchronous callbacks.
   *
   * @permission ohos.permission.MANAGE_TOOL_RUNTIME_PERMISSIONS
   * @param { RemoteGrantStatus } remoteGrantStatus - The remote authorization status to set.
   * @returns { Promise<void> }Promise object. No result is returned.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 24010000 - Invalid parameter. RemoteGrantStatus is invalid.
   * @throws { BusinessError } 24010001 - Service is abnormal. Possible cause: IPC failed.
   * @throws { BusinessError } 24010002 - Common internal error. Possible cause: dependent service unavailable,
   *     resource access failure, etc.
   * @syscap SystemCapability.Security.Asset
   * @systemapi
   * @FaAndStageModel
   * @since 26.0.1 dynamiconly
   */
  export function updateRemoteGrantStatus(remoteGrantStatus: RemoteGrantStatus): Promise<void>;

  /**
   * Obtain the execution authentication ticket of the CLI tool. Input the CLI command list. If the user has not
   * authorized the required permissions of the CLI tool, the list of permissions to be authorized and their status are
   * returned. If the user has granted all required permissions, the authenticated ticket is returned. Use Promise
   * asynchronous callbacks.
   *
   * @permission ohos.permission.EXEC_PUBLIC_CLI_TOOL
   * @param { CliCmdInfo[] } cliCmdInfos - Indicates the CLI command list, which specifies the CLI commands and
   *     subcommands that need to obtain the authentication ticket. The array contains a maximum of 300 characters.
   * @param { TicketParams } ticketParams - Optional parameter for generating a ticket, including the ticket
   *     expiration time.
   * @returns { Promise<TicketQueryResult> }Promise object, which returns the ticket query result, including the
   *     permission status information and ticket character string.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   * <br>1. The hardware does not support the capability.
   * <br>2. The chip does not support the capability.
   * <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 24010000 - Invalid parameter. TicketExpireTime exceeds 60s, etc.
   * @throws { BusinessError } 24010001 - Service is abnormal. Possible cause: IPC failed.
   * @throws { BusinessError } 24010002 - Common internal error. Possible cause: dependent service unavailable,
   *     resource access failure, etc.
   * @throws { BusinessError } 24010006 - The requested operation is not allowed to be executed while the device
   *     is locked.
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @since 26.1.0 dynamiconly
   */
  export function requestToolTicket(cliCmdInfos: CliCmdInfo[], ticketParams: TicketParams): Promise<TicketQueryResult>;

  /**
   * Generates a task ID for an agent command. The function generates the ID based on the identity of the caller and
   * basic task attributes, such as the task ID and task expiration time. Use Promise asynchronous callbacks.
   *
   * @permission ohos.permission.QUERY_TOOL_PERMISSIONS
   * @param { TaskIdentityInfo } taskIdentityInfo - Information about the task whose ID is to be generated.
   * @returns { Promise<TaskIdentity> }Promise object, which returns the generated task ID(TaskIdentity), including
   *     the task attributes, ID information, and challenge value.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 24010000 - Invalid parameter. TaskId is empty, etc.
   * @throws { BusinessError } 24010001 - Service is abnormal. Possible cause: IPC failed.
   * @throws { BusinessError } 24010002 - Common internal error. Possible cause: dependent service unavailable,
   *     resource access failure, etc.
   * @syscap SystemCapability.Security.Asset
   * @systemapi
   * @FaAndStageModel
   * @since 26.1.0 dynamiconly
   */
  export function generateTaskIdentity(taskIdentityInfo: TaskIdentityInfo): Promise<TaskIdentity>;

  /**
   * Task ID of the batch cancellation agent command and the local cache of task attributes are deleted. Use Promise
   * asynchronous callbacks.
   *
   * @permission ohos.permission.QUERY_TOOL_PERMISSIONS
   * @param { string[] } taskId - ID list of tasks to be canceled. The maximum length of the list is 100.
   * @returns { Promise<void> }Promise object. No result is returned.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 24010000 - Invalid parameter. Task ID is invalid, etc.
   * @throws { BusinessError } 24010001 - Service is abnormal. Possible cause: IPC failed.
   * @throws { BusinessError } 24010002 - Common internal error. Possible cause: dependent service unavailable,
   *     resource access failure, etc.
   * @syscap SystemCapability.Security.Asset
   * @systemapi
   * @FaAndStageModel
   * @since 26.1.0 dynamiconly
   */
  export function revokeTaskIdentity(taskId: string[]): Promise<void>;

  /**
   * This interface is used to query the control permission status of a specified application. Use Promise asynchronous
   * callback. Check whether each application in the input list is allowed or denied by an external tool. The result
   * list corresponds to the input list in one-to-one order. Use Promise asynchronous callback.
   *
   * @permission ohos.permission.CONTROL_DEVICE
   * @param { AppInfo[] } appInfo - Indicates the application information list, which specifies the application
   *     whose control permission status needs to be queried.
   * @returns { Promise<ControlAppStatusResult[]> }Promise object, which returns the result list of control
   *     permission status, which corresponds to the input list sequence.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 24010000 - Invalid parameter. AppInfo is empty, bundleName is invalid, etc.
   * @throws { BusinessError } 24010001 - Service is abnormal. Possible cause: IPC failed.
   * @throws { BusinessError } 24010002 - Common internal error. Possible cause: dependent service unavailable,
   *     resource access failure, etc.
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @since 26.1.0 dynamiconly
   */
  export function queryControlAppStatus(appInfo: AppInfo[]): Promise<ControlAppStatusResult[]>;

  /**
   * This interface is used to request the control permission of a specified application from a user. The user dialog
   * box is displayed to obtain the control authorization decision of the user for each application. The returned result
   * reflects the user's decision to allow or reject each application and corresponds to the sequence of the input list.
   * Use Promise asynchronous callbacks.
   *
   * @permission ohos.permission.CONTROL_DEVICE
   * @param { Context } context - Application context.
   * @param { AppInfo[] } appInfo - Indicates the application information list, which specifies the application for
   *     which the control permission needs to be requested.
   * @returns { Promise<ControlAppStatusResult[]> }Promise object, which returns the result list of control
   *     permission status, which corresponds to the input list sequence.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 24010000 - Invalid parameter. Context is invalid, appInfo is empty,
   *     bundleName is invalid, etc.
   * @throws { BusinessError } 24010001 - Service is abnormal. Possible cause: IPC failed.
   * @throws { BusinessError } 24010002 - Common internal error. Possible cause: dependent service unavailable,
   *     resource access failure, etc.
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @since 26.1.0 dynamiconly
   */
  export function requestControlAppPermissionFromUser(context: Context, appInfo: AppInfo[]):
    Promise<ControlAppStatusResult[]>;
  /**
   * Generate challenge values based on task identity information. Use Promise asynchronous callbacks.
   *
   * @permission ohos.permission.QUERY_TOOL_PERMISSIONS
   * @param { TaskIdentityInfo } taskIdentityInfo - Task identity info to generate challenge.
   * @returns { Promise<Uint8Array> }Promise object, which returns the challenge value in Uint8Array format.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 24010000 - Invalid parameter. TaskId is empty, etc.
   * @throws { BusinessError } 24010001 - Service is abnormal. Possible cause: IPC failed.
   * @throws { BusinessError } 24010002 - Common internal error. Possible cause: dependent service unavailable,
   *     resource access failure, etc.
   * @syscap SystemCapability.Security.Asset
   * @systemapi
   * @FaAndStageModel
   * @since 26.1.0 dynamiconly
   */
  export function generateTaskChallenge(taskIdentityInfo: TaskIdentityInfo): Promise<Uint8Array>;

  /**
   * Callback of the simulated click result of the deregistration control component. Releases callback resources when a
   * service ends.
   *
   * @permission ohos.permission.CONTROL_DEVICE
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 24010001 - Service is abnormal. Possible cause: IPC failed.
   * @throws { BusinessError } 24010002 - Common internal error. Possible cause: dependent service unavailable,
   *     resource access failure, etc.
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @since 26.1.0 dynamiconly
   */
  export function unregisterControlComponentResultCallback(): void;

  /**
   * Registers the control component to simulate the click result callback. After registration, the result of each
   * simulated click of the control component is returned through this callback. Only one callback can be registered in
   * a process. Repeated registration overwrites the previously registered callback.
   *
   * @permission ohos.permission.CONTROL_DEVICE
   * @param { ResultCallback } callback - Callback function for receiving the simulated click operation result.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 24010000 - Invalid parameter. Callback is invalid.
   * @throws { BusinessError } 24010001 - Service is abnormal. Possible cause: IPC failed.
   * @throws { BusinessError } 24010002 - Common internal error. Possible cause: dependent service unavailable,
   *     resource access failure, etc.
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @since 26.1.0 dynamiconly
   */
  export function registerControlComponentResultCallback(callback: ResultCallback): void;

  /**
   * Callback function type used to receive the result of each simulated click operation.
   *
   * @param { ControlComponentClickResult } result - This interface is used to call back the service party to
   *     simulate the click result.
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @since 26.1.0 dynamiconly
   */
  type ResultCallback = (result: ControlComponentClickResult) => void;

  /**
   * Simulates the operation result.
   *
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @since 26.1.0 dynamiconly
   */
  interface ControlComponentClickResult {
    /**
     * Result code of the simulated click operation. The value 0 indicates success, and other values indicate failure.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @since 26.1.0 dynamiconly
     */
    code: number;

    /**
     * Information about the target application that is simulated.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @since 26.1.0 dynamiconly
     */
    appInfo: AppInfo;

    /**
     * ID of the component that is simulated to be clicked.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @since 26.1.0 dynamiconly
     */
    componentId: string;

    /**
     * Indicates whether the simulated click is allowed. true: yes; false: no.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @since 26.1.0 dynamiconly
     */
    isAllowed: boolean;

    /**
     * Reason description of the simulated operation result.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @since 26.1.0 dynamiconly
     */
    reason: string;
  }
}

export default abilityToolAccessCtrl;