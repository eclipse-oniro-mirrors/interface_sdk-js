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
 * **softbusBase**模块提供设备感知的API，包括启动感知和停止感知广播、启动和停止感知扫描、
 * 广告主切换到高频、获取发现的设备列表。
 * 通过这些API，系统应用程序可以在感知广告中携带自定义负载以唤醒周围的协作设备，
 * 也可以通过扫描发现周围的感知设备。
 * 该模块还提供近场跨设备数据传输的API。
 * 设备成功连接后（使用同一账号并开启蓝牙），系统应用程序可以通过Wi-Fi、蓝牙或其他通信模式
 * 在设备之间建立连接，实现跨设备数据（字节）传输。
 *
 * @syscap SystemCapability.Communication.SoftBus.Core
 * @systemapi this method can be used only by system applications.
 * @stagemodelonly
 * @since 26.0.1 dynamic&static
 */
declare namespace softbusBase {

  /**
   * 定义感知业务类型。
   *
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.0.1 dynamic&static
   */
  export enum PerceptionType {
    /**
     * 协作唤醒。该类型的感知广告或扫描用于跨设备协同唤醒。
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    PERCEPTION_TYPE_COLLABORATIVE_WAKE = 0
  }

  /**
   * 定义感知扫描的保活周期级别。级别越高，保活周期越短。
   *
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.0.1 dynamic&static
   */
  export enum PerceptionCycle {
    /**
     * 低周期。
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    PERCEPTION_CYCLE_LOW = 0,

    /**
     * 中周期。
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    PERCEPTION_CYCLE_MEDIUM = 1,

    /**
     * 高周期。
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    PERCEPTION_CYCLE_HIGH = 2
  }

  /**
   * 定义感知扫描发现的设备信息，包括设备类型、设备ID、自定义广告中携带的数据。
   *
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.0.1 dynamic&static
   */
  export interface PerceptionDeviceInfo {
    /**
     * 设备类型。整数形式。具体值以系统定义为准。
     * 取值限定为整数。
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    deviceType: int;

    /**
     * 设备ID，二进制数据，格式为**ArrayBuffer**。长度为6字节。
     * 字节。字节是以网络字节序(big-endian)。
     * 最大长度为6。
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    deviceId: ArrayBuffer;

    /**
     * 广告中携带的自定义数据，为ArrayBuffer格式的二进制数据。
     * 长度与发现设备的广告中携带的自定义数据的长度相同。
     * 最大长度为5个字节。
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    customData: ArrayBuffer;
  }

  /**
   * 传输数据类型。
   *
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export enum TransDataType {
    /**
     * 字节数据。
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    DATA_TYPE_BYTES = 2
  }

  /**
   * 服务质量（QoS）类型。
   *
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export enum QosType {
    /**
     * 最小带宽。
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    QOS_TYPE_MIN_BW = 0,

    /**
     * 传输的最大超时时间。
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    QOS_TYPE_MAX_WAIT_TIMEOUT = 1,

    /**
     * 最小延迟。
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    QOS_TYPE_MIN_LATENCY = 2,

    /**
     * 最大空闲时间。
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    QOS_TYPE_MAX_IDLE_TIMEOUT = 6,

    /**
     * 复用通道，如果不存在现有连接，则连接失败。
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    QOS_TYPE_REUSE_BE = 9
  }

  /**
   * 会话信息。
   *
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export interface SocketInfo {
    /**
     * 本端socket名称。值为1到255字节的字符串。
     * 最大长度为255且不能为空。
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    name: string;

    /**
     * 对端socket名称。值为1到255字节的字符串。
     * 最大长度为255且不能为空。
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    peerName: string;

    /**
     * 对端网络ID（等于peerDeviceId）。值为1到64字节的字符串。
     * 最大长度为64且不能为空。取值约束：如果options为NULL，则只能用于监听。
     * 默认值为undefined。
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    peerNetworkId?: string;

    /**
     * 包名。值为1到64字节的字符串。
     * 最大长度为255且不能为空。
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    packageName: string;

    /**
     * 数据类型。
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    dataType: TransDataType;
  }

  /**
   * 事件回调信息。
   *
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export interface EventCallbackInfo {
    /**
     * 触发事件的socket ID。
     * 取值限定为整数。
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    socketId: int;

    /**
     * 对端socket的信息。
     * 默认值：默认值为undefined。
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    peerSocketInfo?: PeerSocketInfo;

    /**
     * 接收到的数据。
     * 默认值：默认值为undefined。
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    data?: ArrayBuffer;
  }

  /**
   * 对端socket信息。
   *
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export interface PeerSocketInfo {
    /**
     * 对端socket名称。值为1到255字节的字符串。
     * 最大长度为255且不能为空。
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    name: string;

    /**
     * 对端网络ID。值为1到64字节的字符串。
     * 最大长度为64且不能为空。
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    networkId: string;

    /**
     * 对端包名。值为1到64字节的字符串。
     * 最大长度为64且不能为空。
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    packageName: string;

    /**
     * 对端socket的数据类型。
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    dataType: TransDataType;
  }

  /**
   * 连接选项键值对。
   *
   * @syscap SystemCapability.Communication.SoftBus.Core
   * @systemapi this method can be used only by system applications.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export interface ConnectionConfig {
    /**
     * QoS类型。
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    qos: QosType;

    /**
     * QoS类型的值。
     * 取值限定为整数。
     *
     * @syscap SystemCapability.Communication.SoftBus.Core
     * @systemapi this method can be used only by system applications.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    value: int;
  }

  /**
   * 启动感知广播或更新当前所有者的广告中携带的自定义负载。
   * 广播开始，周围正在扫描的设备可以发现当前设备。
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP and ohos.permission.DISTRIBUTED_DATASYNC
   * @param { PerceptionType } type - 感知业务类型。详细信息请参见{@link PerceptionType}。
   * @param { ArrayBuffer } [customData] - 广播中携带的自定义负载，最多为5个字节，一次携带。
   *     该数据结构由应用层协议定义。如果长度超过5个字节，则抛出错误。默认为空的ArrayBuffer。
   *     <br>最大长度为5。默认值：默认为空的ArrayBuffer。
   * @returns { Promise<void> } 不返回任何值的Promise。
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
   * 将活跃感知广播切换为高频，持续10s。高频期到期后，广播会自动恢复到之前的频率。
   * 自定义负载可以同时更新。
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP and ohos.permission.DISTRIBUTED_DATASYNC
   * @param { PerceptionType } type - 感知业务类型。详细信息请参见{@link PerceptionType}。
   * @param { ArrayBuffer } [customData] - 广告中携带的自定义负载，其数据结构由
   *     应用层协议定义。如果长度超过5字节，则会抛出错误。
   *     <br>最大长度为5。默认值：一个空的ArrayBuffer。
   *     <br>The maximum length is 5. Default value: An empty ArrayBuffer.
   * @returns { Promise<void> } 不返回任何值的Promise。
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
   * 停止当前所有者的感知广播。
   * 停止广播后，周边设备将无法通过扫描发现当前设备。
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP and ohos.permission.DISTRIBUTED_DATASYNC
   * @param { PerceptionType } type - 感知业务类型。详细信息请参见{@link PerceptionType}。
   * @returns { Promise<void> } 不返回任何值的Promise。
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
   * 开始对当前owner进行感知扫描。启动扫描后，周围广播的设备可以被发现。
   * 发现的设备可以通过调用[getPerceptionDeviceList]{@link softbusBase.getPerceptionDeviceList}获取。
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP and ohos.permission.DISTRIBUTED_DATASYNC
   * @param { PerceptionType } type - 感知业务类型。详细信息请参见{@link PerceptionType}。
   * @param { PerceptionCycle } cycle - 保活周期级别。级别越高，保活周期越短。
   *     详细信息请参见{@link PerceptionCycle}。
   * @returns { Promise<void> } 不返回任何值的Promise。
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
   * 停止感知扫描，清除当前所有者的已发现设备列表。
   * 停止扫描后，以前发现的设备列表将被清除，并且无法再通过调用
   * [getPerceptionDeviceList]{@link softbusBase.getPerceptionDeviceList}获取。
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP and ohos.permission.DISTRIBUTED_DATASYNC
   * @param { PerceptionType } type - 感知业务类型。详细信息请参见{@link PerceptionType}。
   * @returns { Promise<void> } 不返回任何值的Promise。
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
   * 获取感知扫描发现的设备列表。
   * 在调用该接口之前，请先调用[startPerceptionScan]{@link softbusBase.startPerceptionScan}开始扫描。
   * 调用[stopPerceptionScan]{@link softbusBase.stopPerceptionScan}停止扫描后，已发现设备列表将被清除。
   * 如果未发现任何设备，或在调用[startPerceptionScan]{@link softbusBase.startPerceptionScan}之前，返回空数组。
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP and ohos.permission.DISTRIBUTED_DATASYNC
   * @param { PerceptionType } type - 感知业务类型。详细信息请参见{@link PerceptionType}。
   * @returns { Promise<PerceptionDeviceInfo[]> } Promise用于返回感知扫描发现的设备列表。
   *     如果未发现任何设备，或在调用[startPerceptionScan]{@link softbusBase.startPerceptionScan}之前，返回空数组。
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
   * 根据提供的信息初始化连接socket。
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP and ohos.permission.DISTRIBUTED_DATASYNC
   * @param { SocketInfo } info - 包含本地网络信息的socket信息。
   * @returns { int } 初始化成功时返回socket ID；否则返回错误码。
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
   * 使用指定的连接选项通过socket连接到另一台设备。
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP and ohos.permission.DISTRIBUTED_DATASYNC
   * @param { int } socketId - 要连接的socket ID。
   *     <br>取值限定为整数。
   * @param { ConnectionConfig[] } connectionConfig - 包含QoS类型和值的连接选项。
   * @param { ArrayBuffer } [userData] - 连接过程中要发送的用户数据。如果userData为null，则
   *     EventCallbackInfo中的数据为null。
   *     <br>最大长度为255且不能为空。默认值：该参数为可选参数，最多包含255个
   *     字符。
   *     <br>。
   *     <br>最大长度为255。默认值：该参数为可选参数，最多包含255个
   *     字符。
   * @returns { Promise<int> } Promise对象，返回连接结果。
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
   * 接受连接请求并准备连接环境。
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP and ohos.permission.DISTRIBUTED_DATASYNC
   * @param { int } socketId - 要监听的socket ID。
   *     <br>取值限定为整数。
   * @param { ConnectionConfig[] } connectionConfig - 包含QoS类型和值的连接选项。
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
   * 通过指定的socket发送字节数据。
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP and ohos.permission.DISTRIBUTED_DATASYNC
   * @param { int } socketId - socket ID。
   *     <br>单位：字节。取值限定为整数。
   * @param { ArrayBuffer } data - 要发送的字节数据。
   *     <br>最大长度为4194304且不能为空。
   * @returns { Promise<int> } Promise对象，返回字节发送结果。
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
   * 断开与指定socket的连接。
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP and ohos.permission.DISTRIBUTED_DATASYNC
   * @param { int } socketId - 要关闭的socket ID。
   *     <br>取值限定为整数。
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
   * 注册连接事件的回调。
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP and ohos.permission.DISTRIBUTED_DATASYNC
   * @param { int } socket - socket ID。
   *     <br>取值限定为整数。
   * @param { Callback<EventCallbackInfo> } callback - 连接事件发生时调用的回调。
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
   * 取消注册连接事件的回调。
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP and ohos.permission.DISTRIBUTED_DATASYNC
   * @param { int } socket - socket ID。
   *     <br>取值限定为整数。
   * @param { Callback<EventCallbackInfo> } [callback] - 要取消注册的回调。如果未指定，则取消注册
   *     给定类型和socket的所有回调。
   *     <br>默认值：默认行为：清除连接事件的所有订阅。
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
   * 注册接收字节数据事件的回调。
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP
   * @param { int } socket - socket ID。
   *     <br>取值限定为整数。
   * @param { Callback<EventCallbackInfo> } callback - 接收到字节数据时调用的回调。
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
   * 取消注册接收字节数据事件的回调。
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP
   * @param { int } socket - socket ID。
   *     <br>取值限定为整数。
   * @param { Callback<EventCallbackInfo> } [callback] - 要取消注册的回调。如果未指定，则取消注册
   *     给定类型和socket的所有回调。
   *     <br>默认值：默认行为清除字节事件的所有订阅。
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
   * 注册断开连接事件的回调。
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP and ohos.permission.DISTRIBUTED_DATASYNC
   * @param { int } socket - socket ID。
   *     <br>取值限定为整数。
   * @param { Callback<EventCallbackInfo> } callback - socket断开连接时调用的回调。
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
   * 取消注册断开连接事件的回调。
   *
   * @permission ohos.permission.ACCESS_SOFTBUS_SYS_HAP and ohos.permission.DISTRIBUTED_DATASYNC
   * @param { int } socket - socket ID。
   *     <br>取值限定为整数。
   * @param { Callback<EventCallbackInfo> } [callback] - 要取消注册的回调。如果未指定，则取消注册
   *     给定类型和socket的所有回调。
   *     <br>默认值：默认行为：清除关闭事件的所有订阅。
   *     <br>默认行为：清除关闭事件的所有订阅。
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
