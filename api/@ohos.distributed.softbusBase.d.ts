/*
 * Copyright (c) 2026 Huawei Device Co., Ltd.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

/**
 * @file This module provides the capabilities for device perception and near-field cross-device data transmission.
 * @kit DistributedServiceKit
 * @since 26.0.1 dynamic&static
 */

import type { Callback } from './@ohos.base';

/**
 * The **softbusBase** module provides APIs for device perception, including starting and stopping perception
 * advertising, starting and stopping perception scanning, switching an advertiser to high frequency, and obtaining
 * the list of discovered devices. With these APIs, a system application can carry a custom payload in perception
 * advertising to wake up surrounding collaborative devices, and scan to discover surrounding perception devices.
 * The module also provides APIs for near-field cross-device data transmission. After devices are successfully
 * connected (using the same account and with Bluetooth enabled), system applications can establish connections
 * between devices through Wi-Fi, Bluetooth, or other communication modes to implement cross-device data (in bytes)
 * transmission.
 *
 * @syscap SystemCapability.Communication.SoftBus.Core
 * @systemapi this method can be used only by system applications.
 * @stagemodelonly
 * @since 26.0.1 dynamic&static
 */
declare namespace softbusBase {

  /**
   * Defines the perception service type.
   *
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.0.1 dynamic&static
   */
  export enum PerceptionType {
    /**
     * Collaborative wake. The perception advertising or scanning of this type is used for cross-device collaborative
     * wakeup.
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    PERCEPTION_TYPE_COLLABORATIVE_WAKE = 0
  }

  /**
   * Defines the keepalive cycle level for perception scanning. A higher level indicates a shorter keepalive cycle.
   *
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.0.1 dynamic&static
   */
  export enum PerceptionCycle {
    /**
     * Low cycle.
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    PERCEPTION_CYCLE_LOW = 0,

    /**
     * Medium cycle.
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    PERCEPTION_CYCLE_MEDIUM = 1,

    /**
     * High cycle.
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    PERCEPTION_CYCLE_HIGH = 2
  }

  /**
   * Defines the device information discovered by perception scanning, including the device type, device ID, and custom
   * data carried in the advertising.
   *
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.0.1 dynamic&static
   */
  export interface PerceptionDeviceInfo {
    /**
     * Device type. The specific value is subject to the system definition.
     * The value should be an integer.
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    deviceType: int;

    /**
     * Device ID, which is binary data in **ArrayBuffer** format. The bytes are in network byte order (big-endian).
     * The maximum length is 6 bytes.
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    deviceId: ArrayBuffer;

    /**
     * Custom data carried in the advertising, which is binary data in ArrayBuffer format. The length is the same as
     * the length of the custom data carried in the advertising of the discovered device.
     * The maximum length is 5 bytes.
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    customData: ArrayBuffer;
  }

  /**
   * Transfer data type.
   *
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export enum TransDataType {
    /**
     * Bytes
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    DATA_TYPE_BYTES = 2
  }

  /**
   * Quality of Service (QoS) Types.
   *
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export enum QosType {
    /**
     * Minimum bandwidth
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    QOS_TYPE_MIN_BW = 0,

    /**
     * Maximum timeout of transmission
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    QOS_TYPE_MAX_WAIT_TIMEOUT = 1,

    /**
     * Minimum latency
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    QOS_TYPE_MIN_LATENCY = 2,

    /**
     * Maximum idle time
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    QOS_TYPE_MAX_IDLE_TIMEOUT = 6,

    /**
     * Reuse lane, if no existing connections, connection failed
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    QOS_TYPE_REUSE_BE = 9
  }

  /**
   * Session Information.
   *
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export interface SocketInfo {
    /**
     * My socket name. The value is a string of 1 to 255 bytes.
     * The maximum length is 255 and cannot be empty.
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    name: string;

    /**
     * Peer socket name. The value is a string of 1 to 255 bytes.
     * The maximum length is 255 and cannot be empty.
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    peerName: string;

    /**
     * Peer network ID (equal to peerDeviceId). The value is a string of 1 to 64 bytes. If options is NULL, it can
     * only be used for listening.
     * The maximum length is 64 and cannot be empty. Default value: undefined.
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    peerNetworkId?: string;

    /**
     * Package name. The value is a string of 1 to 255 bytes.
     * The maximum length is 255 and cannot be empty.
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    packageName: string;

    /**
     * Data type.
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    dataType: TransDataType;
  }

  /**
   * Event Callback Information.
   *
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export interface EventCallbackInfo {
    /**
     * The socket ID triggering the event.
     * The value should be an integer.
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    socketId: int;

    /**
     * The information of the peer socket.
     * Default value: undefined.
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    peerSocketInfo?: PeerSocketInfo;

    /**
     * The received data.
     * Default value: undefined.
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    data?: ArrayBuffer;
  }

  /**
   * Peer socket Information.
   *
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export interface PeerSocketInfo {
    /**
     * Peer socket name. The value is a string of 1 to 255 bytes.
     * The maximum length is 255 and cannot be empty.
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    name: string;

    /**
     * Peer network ID. The value is a string of 1 to 64 bytes.
     * The maximum length is 64 and cannot be empty.
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    networkId: string;

    /**
     * Peer package name. The value is a string of 1 to 64 bytes.
     * The maximum length is 64 and cannot be empty.
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    packageName: string;

    /**
     * Data type of peer socket.
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    dataType: TransDataType;
  }

  /**
   * Connection Options Type-Value pair.
   *
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export interface ConnectionConfig {
    /**
     * QoS type.
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    qos: QosType;

    /**
     * Value of QoS type.
     * The value should be an integer.
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    value: int;
  }

  /**
   * Starts perception advertising or updates the custom payload carried in the advertising of the current owner. After
   * the advertising is started, surrounding devices that are scanning can discover the current device.
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP and ohos.permission.DISTRIBUTED_DATASYNC
   * @param { PerceptionType } type - Perception service type. For details, see {@link PerceptionType}.
   * @param { ArrayBuffer } [customData] - Custom payload carried in the advertising. The data structure is defined by
   *     the application layer protocol. If the length exceeds 5 bytes, an error is thrown.
   *     <br>The maximum length is 5 bytes. Default value: An empty ArrayBuffer.
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 201 - Permission denied, need to acquire ohos.permission.ACCESS_SOFTBUS_SYS_HAP and
   *     ohos.permission.DISTRIBUTED_DATASYNC.
   * @throws { BusinessError } 202 - Permission denied, A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device
   *     capabilities.
   * @throws { BusinessError } 2000001 - Internal error. An unexpected system error occurred.
   * @throws { BusinessError } 2000003 - Temporary error. The request failed due to a temporary error and can be
   *     retried.
   * @throws { BusinessError } 2006001 - Underlying module error. The request failed due to an error in another
   *     underlying module and can be retried after a period of time.
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.0.1 dynamic&static
   */
  function startPerceptionAdv(type: PerceptionType, customData?: ArrayBuffer): Promise<void>;

  /**
   * Switches an active perception advertiser to high frequency for 10 seconds. After the high-frequency period
   * expires, the advertising automatically restores to the previous frequency. The custom payload can be updated at the
   * same time.
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP and ohos.permission.DISTRIBUTED_DATASYNC
   * @param { PerceptionType } type - Perception service type. For details, see {@link PerceptionType}.
   * @param { ArrayBuffer } [customData] - Custom payload carried in the advertising. The data structure is defined by
   *     the application layer protocol. If the length exceeds 5 bytes, an error is thrown.
   *     <br>The maximum length is 5 bytes. Default value: An empty ArrayBuffer.
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 201 - Permission denied, need to acquire ohos.permission.ACCESS_SOFTBUS_SYS_HAP and
   *     ohos.permission.DISTRIBUTED_DATASYNC.
   * @throws { BusinessError } 202 - Permission denied, A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device
   *     capabilities.
   * @throws { BusinessError } 2000001 - Internal error. An unexpected system error occurred.
   * @throws { BusinessError } 2000003 - Temporary error. The request failed due to a temporary error and can be
   *     retried.
   * @throws { BusinessError } 2006001 - Underlying module error. The request failed due to an error in another
   *     underlying module and can be retried after a period of time.
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.0.1 dynamic&static
   */
  function setPerceptionAdvHighFreq(type: PerceptionType, customData?: ArrayBuffer): Promise<void>;

  /**
   * Stops perception advertising of the current owner. After the advertising is stopped, surrounding devices can no
   * longer discover the current device through scanning.
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP and ohos.permission.DISTRIBUTED_DATASYNC
   * @param { PerceptionType } type - Perception service type. For details, see {@link PerceptionType}.
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 201 - Permission denied, need to acquire ohos.permission.ACCESS_SOFTBUS_SYS_HAP and
   *     ohos.permission.DISTRIBUTED_DATASYNC.
   * @throws { BusinessError } 202 - Permission denied, A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device
   *     capabilities.
   * @throws { BusinessError } 2000001 - Internal error. An unexpected system error occurred.
   * @throws { BusinessError } 2000003 - Temporary error. The request failed due to a temporary error and can be
   *     retried.
   * @throws { BusinessError } 2006001 - Underlying module error. The request failed due to an error in another
   *     underlying module and can be retried after a period of time.
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.0.1 dynamic&static
   */
  function stopPerceptionAdv(type: PerceptionType): Promise<void>;

  /**
   * Starts perception scanning for the current owner. After the scanning is started, surrounding devices that are
   * advertising can be discovered. The discovered devices can be obtained by calling
   * [getPerceptionDeviceList]{@link softbusBase.getPerceptionDeviceList}.
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP and ohos.permission.DISTRIBUTED_DATASYNC
   * @param { PerceptionType } type - Perception service type. For details, see {@link PerceptionType}.
   * @param { PerceptionCycle } cycle - Keepalive cycle level. A higher level indicates a shorter keepalive cycle.
   *     For details, see {@link PerceptionCycle}.
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 201 - Permission denied, need to acquire ohos.permission.ACCESS_SOFTBUS_SYS_HAP and
   *     ohos.permission.DISTRIBUTED_DATASYNC.
   * @throws { BusinessError } 202 - Permission denied, A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device
   *     capabilities.
   * @throws { BusinessError } 2000001 - Internal error. An unexpected system error occurred.
   * @throws { BusinessError } 2000003 - Temporary error. The request failed due to a temporary error and can be
   *     retried.
   * @throws { BusinessError } 2006001 - Underlying module error. The request failed due to an error in another
   *     underlying module and can be retried after a period of time.
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.0.1 dynamic&static
   */
  function startPerceptionScan(type: PerceptionType, cycle: PerceptionCycle): Promise<void>;

  /**
   * Stops perception scanning and clears the discovered device list of the current owner. After the scanning is
   * stopped, the previously discovered device list is cleared and can no longer be obtained by calling
   * [getPerceptionDeviceList]{@link softbusBase.getPerceptionDeviceList}.
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP and ohos.permission.DISTRIBUTED_DATASYNC
   * @param { PerceptionType } type - Perception service type. For details, see {@link PerceptionType}.
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 201 - Permission denied, need to acquire ohos.permission.ACCESS_SOFTBUS_SYS_HAP and
   *     ohos.permission.DISTRIBUTED_DATASYNC.
   * @throws { BusinessError } 202 - Permission denied, A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device
   *     capabilities.
   * @throws { BusinessError } 2000001 - Internal error. An unexpected system error occurred.
   * @throws { BusinessError } 2000003 - Temporary error. The request failed due to a temporary error and can be
   *     retried.
   * @throws { BusinessError } 2006001 - Underlying module error. The request failed due to an error in another
   *     underlying module and can be retried after a period of time.
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.0.1 dynamic&static
   */
  function stopPerceptionScan(type: PerceptionType): Promise<void>;

  /**
   * Obtains the list of devices discovered by perception scanning. Before calling this API, call
   * [startPerceptionScan]{@link softbusBase.startPerceptionScan} to start scanning. After the scanning is stopped by
   * calling [stopPerceptionScan]{@link softbusBase.stopPerceptionScan}, the discovered device list is cleared.
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP and ohos.permission.DISTRIBUTED_DATASYNC
   * @param { PerceptionType } type - Perception service type. For details, see {@link PerceptionType}.
   * @returns { Promise<PerceptionDeviceInfo[]> } Promise used to return the list of devices discovered by perception
   *     scanning. Returns an empty array if no devices are discovered or before calling
   *     [startPerceptionScan]{@link softbusBase.startPerceptionScan}.
   * @throws { BusinessError } 201 - Permission denied, need to acquire ohos.permission.ACCESS_SOFTBUS_SYS_HAP and
   *     ohos.permission.DISTRIBUTED_DATASYNC.
   * @throws { BusinessError } 202 - Permission denied, A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device
   *     capabilities.
   * @throws { BusinessError } 2000001 - Internal error. An unexpected system error occurred.
   * @throws { BusinessError } 2000002 - Caller error. The caller did not call the API in the specified order.
   * @throws { BusinessError } 2000003 - Temporary error. The request failed due to a temporary error and can be
   *     retried.
   * @throws { BusinessError } 2006001 - Underlying module error. The request failed due to an error in another
   *     underlying module and can be retried after a period of time.
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.0.1 dynamic&static
   */
  function getPerceptionDeviceList(type: PerceptionType): Promise<PerceptionDeviceInfo[]>;

  /**
   * Initialize the connection socket based on the provided information.
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP and ohos.permission.DISTRIBUTED_DATASYNC
   * @param { SocketInfo } info - The socket information containing local network details.
   * @returns { int } Returns the socket ID if initialized successfully; otherwise returns an error code.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2000001 - Internal error.
   * @throws { BusinessError } 2000002 - Caller error.
   * @throws { BusinessError } 2000004 - socket resource out of limit, max allowance = 20.
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function createSocket(info: SocketInfo): int;

  /**
   * Connect to another device via socket with the specified connection options.
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP and ohos.permission.DISTRIBUTED_DATASYNC
   * @param { int } socketId - The socket ID to connect.
   *     <br>The value should be an integer.
   * @param { ConnectionConfig[] } connectionConfig - The connection options containing QoS type and value.
   * @param { ArrayBuffer } [userData] - The user data to be sent during connection. If userData is null, the data in
   *     EventCallbackInfo will be null.
   *     <br>The maximum length is 255 and cannot be empty. Default value: This parameter is optional and contains a
   *     maximum of 255 characters.
   * @returns { Promise<int> } Promise used to return the connection result.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 203 - This function is prohibited by enterprise management policies.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2000001 - Internal error.
   * @throws { BusinessError } 2000002 - Caller error.
   * @throws { BusinessError } 2000003 - Temporary error, can retry.
   * @throws { BusinessError } 2005001 - Remote socket not created, do not retry.
   * @throws { BusinessError } 2005002 - Operation cancelled by user.
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function connect(socketId: int, connectionConfig: ConnectionConfig[], userData?: ArrayBuffer): Promise<int>;

  /**
   * Accept connection request and prepare the connection environment.
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP and ohos.permission.DISTRIBUTED_DATASYNC
   * @param { int } socketId - The socket ID to listen.
   *     <br>The value should be an integer.
   * @param { ConnectionConfig[] } connectionConfig - The connection options containing QoS type and value.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 203 - This function is prohibited by enterprise management policies.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2000001 - Internal error.
   * @throws { BusinessError } 2000002 - Caller error.
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function listen(socketId: int, connectionConfig: ConnectionConfig[]): void;

  /**
   * Send byte data through the specified socket.
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP and ohos.permission.DISTRIBUTED_DATASYNC
   * @param { int } socketId - The socket ID.
   *     <br>Unit: Bytes. The value should be an integer.
   * @param { ArrayBuffer } data - The byte data to be sent.
   *     <br>The maximum length is 4194304 and cannot be empty.
   * @returns { Promise<int> } Promise used to return the result of byte sending.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 203 - This function is prohibited by enterprise management policies.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2000001 - Internal error.
   * @throws { BusinessError } 2005003 - Data too long.
   * @throws { BusinessError } 2005004 - Send failed.
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function sendBytes(socketId: int, data: ArrayBuffer): Promise<int>;

  /**
   * Disconnect with the specified socket.
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP and ohos.permission.DISTRIBUTED_DATASYNC
   * @param { int } socketId - The socket ID to shutdown.
   *     <br>The value should be an integer.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function close(socketId: int): void;

  /**
   * Register a callback for connection events.
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP and ohos.permission.DISTRIBUTED_DATASYNC
   * @param { int } socket - The socket ID.
   *     <br>The value should be an integer.
   * @param { Callback<EventCallbackInfo> } callback - The callback to be invoked when a connection event occurs.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2000001 - Internal error.
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function onConnect(socket: int, callback: Callback<EventCallbackInfo>): void;

  /**
   * Unregister the callback for connection events.
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP and ohos.permission.DISTRIBUTED_DATASYNC
   * @param { int } socket - The socket ID.
   *     <br>The value should be an integer.
   * @param { Callback<EventCallbackInfo> } [callback] - The callback to be unregistered. If not specified, all
   *     callbacks for the given type and socket are unregistered.
   *     <br>Default value: Default behavior: Clear all subscriptions of the connect event.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2000001 - Internal error.
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function offConnect(socket: int, callback?: Callback<EventCallbackInfo>): void;

  /**
   * Register a callback for receiving byte data events.
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP
   * @param { int } socket - The socket ID.
   *     <br>The value should be an integer.
   * @param { Callback<EventCallbackInfo> } callback - The callback to be invoked when byte data is received.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2000001 - Internal error.
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function onReceiveBytes(socket: int, callback: Callback<EventCallbackInfo>): void;

  /**
   * Unregister the callback for receiving byte data events.
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP
   * @param { int } socket - The socket ID.
   *     <br>The value should be an integer.
   * @param { Callback<EventCallbackInfo> } [callback] - The callback to be unregistered. If not specified, all
   *     callbacks for the given type and socket are unregistered.
   *     <br>Default value: The default behavior clears all subscriptions to the bytes event.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2000001 - Internal error.
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function offReceiveBytes(socket: int, callback?: Callback<EventCallbackInfo>): void;

  /**
   * Register a callback for disconnection events.
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP and ohos.permission.DISTRIBUTED_DATASYNC
   * @param { int } socket - The socket ID.
   *     <br>The value should be an integer.
   * @param { Callback<EventCallbackInfo> } callback - The callback to be invoked when the socket is disconnected.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2000001 - Internal error.
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function onClose(socket: int, callback: Callback<EventCallbackInfo>): void;

  /**
   * Unregister the callback for disconnection events.
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP and ohos.permission.DISTRIBUTED_DATASYNC
   * @param { int } socket - The socket ID.
   *     <br>The value should be an integer.
   * @param { Callback<EventCallbackInfo> } [callback] - The callback to be unregistered. If not specified, all
   *     callbacks for the given type and socket are unregistered.
   *     <br>Default value: Default behavior: Clear all subscriptions of the close event.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2000001 - Internal error.
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function offClose(socket: int, callback?: Callback<EventCallbackInfo>): void;
}
export default softbusBase;