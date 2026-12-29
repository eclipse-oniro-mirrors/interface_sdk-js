/*
 * Copyright (c) 2026 Huawei Device Co., Ltd.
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
 * @file 设备管理
 * @kit DistributedServiceKit
 */

import type { AsyncCallback, Callback } from './@ohos.base';

/**
 * 本模块提供分布式设备管理能力，包括设备的发现、认证、状态监听和信息查询等功能。设备管理基于设备信任模型，
 * 通过发现周边设备并进行认证绑定来建立可信连接，已认证的可信设备可用于分布式业务。
 * 
 * 应用可调用接口实现如下功能：
 * 
 * - 注册和解除注册设备状态变化、设备名称变更、服务死亡等监听。
 * - 发现周边设备。
 * - 认证和取消认证设备。
 * - 查询可信设备列表。
 * - 查询本地设备信息，包括设备名称、设备类型和设备标识等。
 * 
 * > **说明：**
 * >
 * > 本模块首批接口从API version 10开始支持。后续版本的新增接口，采用上角标单独标记接口的起始版本。
 *
 * @syscap SystemCapability.DistributedHardware.DeviceManager
 * @since 10 dynamic
 * @since 23 static
 */
declare namespace distributedDeviceManager {

  /**
   * 分布式设备基本信息。
   *
   * @syscap SystemCapability.DistributedHardware.DeviceManager
   * @since 10 dynamic
   * @since 23 static
   */
  interface DeviceBasicInfo {
    /**
     * 设备标识符。实际值为udid-hash与appid和盐值基于sha256方式进行混淆后的值。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 10 dynamic
     * @since 23 static
     */
    deviceId: string;

    /**
     * 设备名称。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 10 dynamic
     * @since 23 static
     */
    deviceName: string;

    /**
     * [设备类型]{@link distributedDeviceManager.DeviceManager.getDeviceType}。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 10 dynamic
     * @since 23 static
     */
    deviceType: string;

    /**
     * 设备网络标识。未提供时默认为空字符串。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 10 dynamic
     * @since 23 static
     */
    networkId?: string;
  }

  /**
   * 表示设备状态。
   *
   * @syscap SystemCapability.DistributedHardware.DeviceManager
   * @since 10 dynamic
   * @since 23 static
   */
  enum DeviceStateChange {
    /**
     * 设备物理上线，此时状态未知，在状态更改为可用之前，分布式业务无法使用。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 10 dynamic
     * @since 23 static
     */
    UNKNOWN = 0,

    /**
     * 设备可用状态，表示设备间信息已在分布式数据中同步完成，可以运行分布式业务。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 10 dynamic
     * @since 23 static
     */
    AVAILABLE = 1,

    /**
     * 设备物理下线，此时状态未知。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 10 dynamic
     * @since 23 static
     */
    UNAVAILABLE = 2,
  }

  /**
   * 设备状态改变结果信息。
   *
   * @syscap SystemCapability.DistributedHardware.DeviceManager
   * @since 23 static
   */
  interface DeviceStateChangeResult {
    /**
     * 设备状态信息。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 23 static
     */
    action: DeviceStateChange;
    /**
     * 分布式设备基本信息。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 23 static
     */
    device: DeviceBasicInfo;
  }

  /**
   * 设备名字改变结果信息。
   *
   * @syscap SystemCapability.DistributedHardware.DeviceManager
   * @since 23 static
   */
  interface DeviceNameChangeResult {
    /**
     * 设备名字。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 23 static
     */
    deviceName: string;
  }

  /**
   * 设备发现失败原因。
   *
   * @syscap SystemCapability.DistributedHardware.DeviceManager
   * @since 23 static
   */
  interface DiscoveryFailureResult {
    /**
     * 失败错误号。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 23 static
     */
    reason: int;
  }

  /**
   * 设备发现成功，发现的设备信息。
   *
   * @syscap SystemCapability.DistributedHardware.DeviceManager
   * @since 23 static
   */
  interface DiscoverySuccessResult {
    /**
     * 分布式设备基本信息。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 23 static
     */
    device: DeviceBasicInfo;
  }

  /**
   * 分布式设备基本信息。
   *
   * @syscap SystemCapability.DistributedHardware.DeviceManager
   * @systemapi
   * @since 23 static
   */
  interface ReplyResult {
    /**
     * 认证用户界面状态改变信息。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 23 static
     */
    param: string;
  }

  /**
   * DeviceManager 服务进程退出信息。
   *
   * @syscap SystemCapability.DistributedHardware.DeviceManager
   * @since 23 static
   */
  interface ServiceDieData {}

  /**
   * 认证设备结果信息。
   *
   * @interface BindTargetResult
   * @syscap SystemCapability.DistributedHardware.DeviceManager
   * @since 23 static
   */
  interface BindTargetResult {
    /**
     * 设备Id。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 23 static
     */
    deviceId: string;
  }

  /**
   * 设备信息过滤器选项。
   *
   * @syscap SystemCapability.DistributedHardware.DeviceManager
   * @systemapi
   * @since 15 dynamic
   * @since 23 static
   */
  interface DeviceProfileInfoFilterOptions {
    /**
     * 表示是否需要实时从云端获取设备列表。
     * 
     * - false：表示从设备获取。
     * - true：表示从云端获取。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    isCloud : boolean;
    /**
     * 表示获取指定deviceId的设备信息，deviceId一般为设备的UDID，如设备无UDID，则取其MAC或SN作为deviceId。默认为空。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    deviceIdList?: Array<string>;
  }

  /**
   * 服务配置信息。根据云端返回的数据填充。
   *
   * @syscap SystemCapability.DistributedHardware.DeviceManager
   * @systemapi
   * @since 15 dynamic
   * @since 23 static
   */
  interface ServiceProfileInfo {
    /**
     * 设备ID。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    deviceId: string;

    /**
     * 服务ID。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    serviceId: string;

    /**
     * 服务类型。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    serviceType: string;

    /**
     * 服务数据。字符长度不超过1000个字符。默认为空。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    data?: string;
  }

  /**
   * 设备信息。
   *
   * @syscap SystemCapability.DistributedHardware.DeviceManager
   * @systemapi
   * @since 15 dynamic
   * @since 23 static
   */
  interface DeviceProfileInfo {
    /**
     * 设备ID。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    deviceId: string;

    /**
     * 设备序列号。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    deviceSn: string;

    /**
     * MAC地址。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    mac: string;

    /**
     * 设备型号。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    model: string;

    /**
     * 设备类型。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    deviceType: string;

    /**
     * 制造商。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    manufacturer: string;

    /**
     * 设备名称。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    deviceName: string;

    /**
     * 设备所属产品ID。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    productId: string;

    /**
     * 设备所属产品子ID。默认为空。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    subProductId?: string;

    /**
     * SDK版本。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    sdkVersion: string;

    /**
     * 蓝牙BLE的MAC地址。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    bleMac: string;

    /**
     * 蓝牙BR的MAC地址。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    brMac: string;

    /**
     * Starflash的MAC地址。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    sleMac: string;

    /**
     * 固件版本。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    firmwareVersion: string;

    /**
     * 硬件版本。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    hardwareVersion: string;

    /**
     * 软件版本。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    softwareVersion: string;

    /**
     * 协议类型。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    protocolType: int;

    /**
     * 设置类型。
     * 取值限定为整数。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    setupType: int;

    /**
     * 已注册设备标识。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    wiseDeviceId: string;

    /**
     * 已注册用户标识。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    wiseUserId: string;

    /**
     * 注册时间。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    registerTime: string;

    /**
     * 修改时间。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    modifyTime: string;

    /**
     * 分享时间。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    shareTime: string;

    /**
     * 是否为本地设备。
     * 
     * - false：表示非本地设备，即被查询的其他设备。
     * - true：表示本地设备，即当前正在使用该接口的设备。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    isLocalDevice: boolean;

    /**
     * 服务配置信息列表。默认为空。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    services?: Array<ServiceProfileInfo>;

    /**
     * 设备所属的产品名称。默认为空。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 18 dynamic
     * @since 23 static
     */
    productName?: string;

    /**
     * 设备所属产品的内部型号。默认为空。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 18 dynamic
     * @since 23 static
     */
    internalModel?: string;
  }

  /**
   * 设备图标信息过滤选项。
   *
   * @syscap SystemCapability.DistributedHardware.DeviceManager
   * @systemapi
   * @since 18 dynamic
   * @since 23 static
   */
  interface DeviceIconInfoFilterOptions {
    /**
     * 设备所属产品ID。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 18 dynamic
     * @since 23 static
     */
    productId: string;

    /**
     * 设备所属产品子ID。默认为空。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 18 dynamic
     * @since 23 static
     */
    subProductId?: string;

    /**
     * 图片类型。固定值为"ID"，表示产品实物图。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 18 dynamic
     * @since 23 static
     */
    imageType: string;

    /**
     * 图片规格名称。取值范围：
     * - lg：大图（尺寸：1008×1008像素）
     * - sm：小图（尺寸：256×256像素）。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 18 dynamic
     * @since 23 static
     */
    specName: string;

    /**
     * 设备所属产品的内部型号。默认为空。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 18 dynamic
     * @since 23 static
     */
    internalModel?: string;
  }

  /**
   * 设备图标信息。
   *
   * @syscap SystemCapability.DistributedHardware.DeviceManager
   * @systemapi
   * @since 18 dynamic
   * @since 23 static
   */
  interface DeviceIconInfo {
    /**
     * 设备所属产品ID。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 18 dynamic
     * @since 23 static
     */
    productId: string;

    /**
     * 设备所属产品子ID。默认为空。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 18 dynamic
     * @since 23 static
     */
    subProductId?: string;

    /**
     * 图片类型。固定值为"ID"，表示产品实物图。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 18 dynamic
     * @since 23 static
     */
    imageType: string;

    /**
     * 图片规格名称。取值范围：
     * - lg：大图（尺寸：1008×1008像素）
     * - sm：小图（尺寸：256×256像素）。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 18 dynamic
     * @since 23 static
     */
    specName: string;

    /**
     * URL。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 18 dynamic
     * @since 23 static
     */
    url: string;

    /**
     * 图标。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 18 dynamic
     * @since 23 static
     */
    icon: ArrayBuffer;

    /**
     * 设备所属产品的内部型号。默认为空。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 18 dynamic
     * @since 23 static
     */
    internalModel?: string;
  }

  /**
   * 表示心跳广播策略。
   *
   * @syscap SystemCapability.DistributedHardware.DeviceManager
   * @systemapi
   * @since 15 dynamic
   * @since 23 static
   */
  enum StrategyForHeartbeat {
    /**
     * 临时停止心跳广播，超时后自动恢复。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    TEMP_STOP_HEARTBEAT = 100,
    /**
     * 开始心跳广播。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    START_HEARTBEAT = 101,
  }

  /**
   * 设备网络ID过滤器选项。
   *
   * @syscap SystemCapability.DistributedHardware.DeviceManager
   * @systemapi
   * @since 18 dynamic
   * @since 23 static
   */
  interface NetworkIdQueryFilter {
    /**
     * 已注册设备标识。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 18 dynamic
     * @since 23 static
     */
    wiseDeviceId : string;

    /**
     * 设备在线状态，包括
     * 
     * - 0：表示设备处于离线状态。
     * - 1：表示设备处于在线状态。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 18 dynamic
     * @since 23 static
     */
    onlineStatus : int,
  }

  /**
   * 用于分布式设备识别的结构体。
   *
   * @syscap SystemCapability.DistributedHardware.DeviceManager
   * @systemapi
   * @stagemodelonly
   * @since 24 dynamic&static
   */
  interface DeviceIdentification {
    /**
     * 应用获取的匿名化设备ID。
     *
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @stagemodelonly
     * @since 24 dynamic&static
     */
    deviceId: string;

    /**
     * 设备唯一标识。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC and ohos.permission.ACCESS_SERVICE_DM and
     *     ohos.permission.sec.ACCESS_UDID
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @stagemodelonly
     * @since 24 dynamic&static
     */
    udid: string;
  }

  /**
   * 创建一个设备管理实例，是分布式设备管理方法的调用入口。该实例用于获取可信设备列表以及本地设备的名称、
   * 类型、标识和网络标识等信息。当设备管理实例不再使用时，应调用releaseDeviceManager释放该实例，避免资源泄漏。
   *
   * @param { string } bundleName - 指示应用的Bundle名称。长度范围1~255字符，超出范围时返回错误码401。
   * @returns { DeviceManager } 返回设备管理器对象实例，用于获取可信设备列表以及本地设备的名称、类型、标识和网络标识等信息。
   * @throws { BusinessError } 401 - Parameter error. Possible causes:
   *     1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter type;
   *     3. Parameter verification failed.
   * @throws { BusinessError } 11600101 - Failed to execute the function.
   * @throws { BusinessError } 11600102 - Failed to obtain the service.
   * @syscap SystemCapability.DistributedHardware.DeviceManager
   * @since 10 dynamic
   * @since 23 static
   */
  function createDeviceManager(bundleName: string): DeviceManager;

  /**
   * 设备管理实例不再使用后，通过该方法释放DeviceManager实例。
   *
   * @param { DeviceManager } deviceManager - 通过createDeviceManager创建的设备管理器对象实例。
   * @throws { BusinessError } 401 - Parameter error. Possible causes:
   *     1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types;
   *     3. Parameter verification failed.
   * @throws { BusinessError } 11600101 - Failed to execute the function.
   * @syscap SystemCapability.DistributedHardware.DeviceManager
   * @since 10 dynamic
   * @since 23 static
   */
  function releaseDeviceManager(deviceManager: DeviceManager): void;

  /**
   * 设备管理实例，是分布式设备管理方法的调用入口，提供设备发现、设备认证、状态监听和信息查询等能力。
   * 在调用DeviceManager的方法前，需要先通过createDeviceManager构建一个DeviceManager实例dmInstance。
   *
   * @syscap SystemCapability.DistributedHardware.DeviceManager
   * @since 10 dynamic
   * @since 23 static
   */
  interface DeviceManager {

    /**
     * 同步获取所有在线可信设备。调用前需先通过createDeviceManager创建DeviceManager实例。
     * 与getAvailableDeviceList的区别在于：本方法为同步调用，直接返回结果；getAvailableDeviceList为异步调用，通过callback
     * 或Promise返回结果。建议在需要阻塞等待结果的场景使用本方法，在不希望阻塞线程的场景使用getAvailableDeviceList。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @returns { Array<DeviceBasicInfo> } 返回可信设备列表，包含设备标识、名称、类型和网络标识等信息。
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 11600101 - Failed to execute the function.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 10 dynamic
     * @since 23 static
     */
    getAvailableDeviceListSync(): Array<DeviceBasicInfo>;

    /**
     * 获取所有在线可信设备。调用前需先通过createDeviceManager创建DeviceManager实例。使用callback异步回调。
     * 与getAvailableDeviceListSync的区别在于：本方法为异步调用，通过callback返回结果；getAvailableDeviceListSync为同步调用，
     * 直接返回结果。建议在不希望阻塞线程的场景使用本方法，在需要阻塞等待结果的场景使用getAvailableDeviceListSync。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @param { AsyncCallback<Array<DeviceBasicInfo>> } callback - 回调函数。当获取可信设备列表成功时，err为undefined，
     *     data为获取到的可信设备列表；失败时，err为错误对象。
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 11600101 - Failed to execute the function.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 10 dynamic
     * @since 23 static
     */
    getAvailableDeviceList(callback: AsyncCallback<Array<DeviceBasicInfo>>): void;

    /**
     * 获取所有在线可信设备。调用前需先通过createDeviceManager创建DeviceManager实例。使用Promise异步回调。
     * 与getAvailableDeviceListSync的区别在于：本方法为异步调用，通过Promise返回结果；getAvailableDeviceListSync为同步调用，
     * 直接返回结果。建议在不希望阻塞线程的场景使用本方法，在需要阻塞等待结果的场景使用getAvailableDeviceListSync。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @returns { Promise<Array<DeviceBasicInfo>> } Promise对象，resolve时返回分布式设备基本信息列表，reject时返回错误信息。
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 11600101 - Failed to execute the function.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 10 dynamic
     * @since 23 static
     */
    getAvailableDeviceList(): Promise<Array<DeviceBasicInfo>>;

    /**
     * 获取本地设备网络标识。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @returns { string } 返回本地设备网络标识，即设备在分布式网络中的唯一标识字符串。
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 11600101 - Failed to execute the function.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 10 dynamic
     * @since 23 static
     */
    getLocalDeviceNetworkId(): string;

    /**
     * 获取本地设备名称。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @returns { string } 返回本地设备名称，可用于设备的展示与识别。
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 11600101 - Failed to execute the function.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 10 dynamic
     * @since 23 static
     */
    getLocalDeviceName(): string;

    /**
     * 获取本地设备类型。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @returns { int } <!--RP1-->返回本地设备类型。<!--RP1End-->
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 11600101 - Failed to execute the function.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 10 dynamic
     * @since 23 static
     */
    getLocalDeviceType(): int;

    /**
     * 获取本地设备id，实际值为udid-hash与appid和盐值基于sha256方式进行混淆后的值。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @returns { string } 返回本地设备ID，实际值为udid-hash与appid和盐值基于sha256方式进行混淆后的值。
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 11600101 - Failed to execute the function.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 10 dynamic
     * @since 23 static
     */
    getLocalDeviceId(): string;

    /**
     * 通过指定设备的网络标识获取该设备名称。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @param { string } networkId - 设备的网络标识，可从可信设备列表（getAvailableDeviceListSync或
     *     getAvailableDeviceList返回的DeviceBasicInfo）中获取。注意：若获取到的networkId为空字符串，不可用于本接口调用。
     *     长度范围1~255字符，超出范围时返回错误码401。
     * @returns { string } 返回指定设备名称，可用于设备的展示与识别。
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter type;
     *     3. Parameter verification failed;
     *     4. The size of specified networkId is greater than 255.
     * @throws { BusinessError } 11600101 - Failed to execute the function.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 10 dynamic
     * @since 23 static
     */
    getDeviceName(networkId: string): string;

    /**
     * 通过指定设备的网络标识获取该设备类型。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @param { string } networkId - 设备的网络标识，可从可信设备列表（getAvailableDeviceListSync或
     *     getAvailableDeviceList返回的DeviceBasicInfo）中获取。注意：若获取到的networkId为空字符串，不可用于本接口调用。
     *     长度范围1~255字符，超出范围时返回错误码401。
     * @returns { int } <!--RP2-->返回指定设备类型。<!--RP2End-->
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter type;
     *     3. Parameter verification failed;
     *     4. The size of specified networkId is greater than 255.
     * @throws { BusinessError } 11600101 - Failed to execute the function.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 10 dynamic
     * @since 23 static
     */
    getDeviceType(networkId: string): int;

    /**
     * 发现周边设备，用于在需要建立分布式连接前搜索可用设备。发现状态持续两分钟，超时后自动停止，最大发现数量为99个。使用WiFi进行
     * 设备发现时，要求发现方与被发现方处于同一局域网内。调用本方法前，需先通过on('discoverSuccess')注册设备发现成功回调以接收
     * 发现的设备信息，并通过on('discoverFailure')注册设备发现失败回调以接收失败通知。发现完成后可调用stopDiscovering停止发现。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @param { object } discoverParam - 发现配置参数。用于指定发现的目标类型。
     *     <br>discoverTargetType: 发现目标类型，取值为1，表示设备类型。传入其他值时不生效。
     * @param { object } [filterOptions] - 发现设备过滤信息。可选。默认值为undefined，表示发现未上线的设备。
     *     会携带以下key值（不传入某个key时，表示不按该维度进行筛选）：
     *     <br>availableStatus(0-1)：筛选发现设备的可用状态，传入超出范围的值时不生效。
     *     <br />-0：设备离线，客户端需要通过调用bindTarget绑定设备。
     *     <br />-1：设备已在线，客户端可以进行连接。
     *     <br>discoverDistance(0-100)：根据传入的距离值，发现本地周围指定距离内的设备，
     *     单位为cm。传入超出范围的值时不生效。使用WiFi进行设备发现时不支持该参数，若传入则不生效。
     *     <br>authenticationStatus(0-1)：根据不同的认证状态发现设备，传入超出范围的值时不生效：
     *     <br />-0：设备未认证，客户端需要通过调用bindTarget进行认证绑定。
     *     <br />-1：设备已认证，可用于分布式业务。
     *     <br>authorizationType(0-2)：根据不同的授权类型发现设备，传入超出范围的值时不生效：
     *     <br />-0：根据临时协商的会话密钥认证的设备。
     *     <br />-1：基于同账号密钥进行身份验证的设备。
     *     <br />-2：基于不同账号凭据密钥认证的设备。
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter type;
     *     3. Parameter verification failed.
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 11600104 - Discovery unavailable.
     * @throws { BusinessError } 11600101 - Failed to execute the function.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 10 dynamic
     */
    startDiscovering(discoverParam: { [key: string]: Object; }, filterOptions?: { [key: string]: Object; }): void;

    /**
     * 发现周边设备，用于在需要建立分布式连接前搜索可用设备。发现状态持续两分钟，超时后自动停止，最大发现数量为99个。使用WiFi进行
     * 设备发现时，要求发现方与被发现方处于同一局域网内。调用本方法前，需先通过on('discoverSuccess')注册设备发现成功回调以接收
     * 发现的设备信息，并通过on('discoverFailure')注册设备发现失败回调以接收失败通知。发现完成后可调用stopDiscovering停止发现。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @param { Record<string, int | string> } discoverParam - 发现配置参数。用于指定发现的目标类型。
     *     <br>discoverTargetType: 发现目标类型，取值为1，表示设备类型。传入其他值时不生效。
     * @param { Record<string, int | string> } [filterOptions] - 发现设备过滤信息。可选。
     *     默认值为undefined，表示发现未上线的设备。会携带以下key值（不传入某个key时，
     *     表示不按该维度进行筛选）：
     *     <br>availableStatus(0-1)：筛选发现设备的可用状态，传入超出范围的值时不生效。
     *     <br />-0：设备离线，客户端需要通过调用bindTarget绑定设备。
     *     <br />-1：设备已在线，客户端可以进行连接。
     *     <br>discoverDistance(0-100)：根据传入的距离值，发现本地周围指定距离内的设备，
     *     单位为cm。传入超出范围的值时不生效。使用WiFi进行设备发现时不支持该参数，若传入则不生效。
     *     <br>authenticationStatus(0-1)：根据不同的认证状态发现设备，传入超出范围的值时不生效：
     *     <br />-0：设备未认证，客户端需要通过调用bindTarget进行认证绑定。
     *     <br />-1：设备已认证，可用于分布式业务。
     *     <br>authorizationType(0-2)：根据不同的授权类型发现设备，传入超出范围的值时不生效：
     *     <br />-0：根据临时协商的会话密钥认证的设备。
     *     <br />-1：基于同账号密钥进行身份验证的设备。
     *     <br />-2：基于不同账号凭据密钥认证的设备。
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 11600104 - Discovery unavailable.
     * @throws { BusinessError } 11600101 - Failed to execute the function.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 23 static
     */
    startDiscovering(discoverParam: Record<string, int | string>, filterOptions?: Record<string, int | string>): void;

    /**
     * 停止发现周边设备。与startDiscovering方法配合使用，用于在发现超时（两分钟）前手动停止设备发现。
     * 需在调用startDiscovering之后调用。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission required to
     *     call the API.
     * @throws { BusinessError } 11600101 - Failed to execute the function.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 10 dynamic
     * @since 23 static
     */
    stopDiscovering(): void;

    /**
     * 认证设备，将发现的不可信设备通过认证流程绑定为可信设备<!--RP3--><!--RP3End-->。认证过程中，系统会根据bindParam中指定的认证类型发起认证请求，
     * 认证成功后设备将加入可信设备列表，可通过getAvailableDeviceListSync查询。当不再需要与目标设备进行分布式业务时，
     * 可调用unbindTarget解除绑定。使用callback异步回调。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @param { string } deviceId - 设备标识，可从设备发现结果（startDiscovering的discoverSuccess回调返回的
     *     DeviceBasicInfo）中获取。长度范围1~255字符，超出范围时返回错误码401。
     * @param { object } bindParam - 认证参数。支持传入以下key值：
     *     <br>bindType（number，必填）：绑定的类型，取值为1，表示PIN码认证。传入其他值时返回参数错误。
     *     <br>targetPkgName（string，可选）：绑定目标的包名，不传入时默认使用调用方应用的Bundle名称。
     *     <br>appName（string，可选）：尝试绑定目标的应用名称，用于在认证界面展示发起绑定的应用名称，不传入时不展示。
     *     <br>appOperation（string，可选）：应用要绑定目标的原因，用于向用户展示绑定目的，不传入时不展示。
     *     <br>customDescription（string，可选）：绑定操作的详细补充说明，用于向用户展示更具体的操作描述，不传入时不展示。
     * @param { AsyncCallback<BindTargetResult> } callback - 认证结果回调。当认证成功时，
     *     err为undefined，data为包含deviceId的对象；当认证失败时，err为错误对象。
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter type;
     *     3. Parameter verification failed;
     *     4. The size of specified deviceId is greater than 255.
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 11600101 - Failed to execute the function.
     * @throws { BusinessError } 11600103 - Authentication unavailable.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 10 dynamic
     */
    bindTarget(deviceId: string, bindParam: { [key: string]: Object; }, callback: AsyncCallback<{deviceId: string;}>): void;

    /**
     * 认证设备，将发现的不可信设备通过认证流程绑定为可信设备<!--RP3--><!--RP3End-->。认证过程中，系统会根据bindParam中指定的认证类型发起认证请求，
     * 认证成功后设备将加入可信设备列表，可通过getAvailableDeviceListSync查询。当不再需要与目标设备进行分布式业务时，
     * 可调用unbindTarget解除绑定。使用callback异步回调。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @param { string } deviceId - 设备标识，可从设备发现结果（startDiscovering的discoverSuccess回调返回的
     *     DeviceBasicInfo）中获取。长度范围1~255字符，超出范围时返回错误码401。
     * @param { Record<string, int | string> } bindParam - 认证参数。支持传入以下key值：
     *     <br>bindType（number，必填）：绑定的类型，取值为1，表示PIN码认证。传入其他值时返回参数错误。
     *     <br>targetPkgName（string，可选）：绑定目标的包名，不传入时默认使用调用方应用的Bundle名称。
     *     <br>appName（string，可选）：尝试绑定目标的应用名称，用于在认证界面展示发起绑定的应用名称，不传入时不展示。
     *     <br>appOperation（string，可选）：应用要绑定目标的原因，用于向用户展示绑定目的，不传入时不展示。
     *     <br>customDescription（string，可选）：绑定操作的详细补充说明，用于向用户展示更具体的操作描述，不传入时不展示。
     * @param { AsyncCallback<BindTargetResult> } callback - 认证结果回调。当认证成功时，
     *     err为undefined，data为包含deviceId的对象；当认证失败时，err为错误对象。
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 11600101 - Failed to execute the function.
     * @throws { BusinessError } 11600103 - Authentication unavailable.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 23 static
     */
    bindTarget(deviceId: string, bindParam: Record<string, int | string>, callback: AsyncCallback<BindTargetResult>): void;

    /**
     * 解除认证设备，用于在不再需要与目标设备进行分布式业务时，解除与该设备的认证关系<!--RP4--><!--RP4End-->。与bindTarget方法配合使用，
     * 仅能解除已通过bindTarget认证绑定的可信设备。解除后设备将从可信设备列表中移除，
     * 可通过getAvailableDeviceListSync或getAvailableDeviceList查询确认。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @param { string } deviceId - 设备标识，仅支持已通过bindTarget认证绑定的可信设备，可从可信设备列表
     *     （getAvailableDeviceListSync或getAvailableDeviceList返回的DeviceBasicInfo）中获取。
     *     长度范围1~255字符，超出范围时返回错误码401。
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter type;
     *     3. Parameter verification failed;
     *     4. The size of specified deviceId is greater than 255.
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 11600101 - Failed to execute the function.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 10 dynamic
     * @since 23 static
     */
    unbindTarget(deviceId: string): void;

    /**
     * 回复用户UI操作行为。此接口只能被devicemanager的PIN码hap使用。
     *
     * @permission ohos.permission.ACCESS_SERVICE_DM
     * @param { int } action - 用户操作动作。
     *     <br />- 0：允许授权。
     *     <br />- 1：取消授权。
     *     <br />- 2：授权框用户操作超时。
     *     <br />- 3：取消pin码框展示。
     *     <br />- 4：取消pin码输入框展示。
     *     <br />- 5：pin码输入框确定操作。
     * @param { string } actionResult - 表示用户操作结果，长度范围1~255字符。
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter type;
     *     3. Parameter verification failed;
     *     4. The size of specified actionResult is greater than 255.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi this method can be used only by system applications.
     * @since 10 dynamic
     * @since 23 static
     */
    replyUiAction(action: int, actionResult: string): void;

    /**
     * 注册设备状态回调，以便在设备状态发生变化时通知应用。使用callback异步回调。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @param { 'deviceStateChange' } type - 注册设备状态回调，固定为deviceStateChange。
     * @param { Callback<{ action: DeviceStateChange; device: DeviceBasicInfo; }> } callback - 指示要注册的设备状态回调，
     *     返回设备状态和设备信息。
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter type;
     *     3. Parameter verification failed;
     *     4. The size of specified type is greater than 255.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 10 dynamic
     */
    on(type: 'deviceStateChange', callback: Callback<{ action: DeviceStateChange; device: DeviceBasicInfo; }>): void;

    /**
     * 注册设备状态回调，以便在设备状态发生变化时通知应用。使用callback异步回调。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @param { Callback<DeviceStateChangeResult> } callback
     *     指示要注册的设备状态回调，返回设备状态和设备信息。
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 23 static
     */
    onDeviceStateChange(callback: Callback<DeviceStateChangeResult>): void;

    /**
     * 取消注册设备状态回调。使用callback异步回调。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @param { 'deviceStateChange' } type - 取消注册设备状态回调，固定为deviceStateChange。
     * @param { Callback<{ action: DeviceStateChange; device: DeviceBasicInfo; }> } callback - 指示要取消注册的设备
     *     状态回调，返回设备状态和设备信息。如果指定该参数则取消对应callback，否则取消所有已注册的deviceStateChange回调。
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter type;
     *     3. Parameter verification failed;
     *     4. The size of specified type is greater than 255.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 10 dynamic
     */
    off(type: 'deviceStateChange', callback?: Callback<{ action: DeviceStateChange; device: DeviceBasicInfo; }>): void;

    /**
     * 取消注册设备状态回调。使用callback异步回调。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @param { Callback<DeviceStateChangeResult> } [callback] - 指示要取消注册的设备状态回调，返回设备状态和设备信息。
     *     如果指定该参数则取消对应callback，否则取消所有已注册的deviceStateChange回调。
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 23 static
     */
    offDeviceStateChange(callback?: Callback<DeviceStateChangeResult>): void;

    /**
     * 注册发现设备成功回调。使用callback异步回调。此回调在调用startDiscovering发现到周边设备时触发，
     * 返回发现的设备信息（DeviceBasicInfo）。需在调用startDiscovering之前注册此回调。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @param { 'discoverSuccess' } type - 注册设备发现回调，以便在发现周边设备时通知应用，固定为discoverSuccess。
     * @param { Callback<{ device: DeviceBasicInfo; }> } callback - 注册设备发现的回调方法，返回发现的设备信息（DeviceBasicInfo）。
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter type;
     *     3. Parameter verification failed;
     *     4. The size of specified type is greater than 255.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 10 dynamic
     */
    on(type: 'discoverSuccess', callback: Callback<{ device: DeviceBasicInfo; }>): void;

    /**
     * 注册发现设备成功回调。使用callback异步回调。此回调在调用startDiscovering发现到周边设备时触发，
     * 返回发现的设备信息（DeviceBasicInfo）。需在调用startDiscovering之前注册此回调。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @param { Callback<DiscoverySuccessResult> } callback - 注册设备发现的回调方法。
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 23 static
     */
    onDiscoverSuccess(callback: Callback<DiscoverySuccessResult>): void;

    /**
     * 取消注册设备发现成功回调。使用callback异步回调。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @param { 'discoverSuccess' } type - 取消注册设备发现回调，固定为discoverSuccess。
     * @param { Callback<{ device: DeviceBasicInfo; }> } callback - 指示要取消注册的设备发现回调，返回
     *     发现的设备信息。如果指定该参数则取消对应callback，否则取消所有已注册的discoverSuccess回调。
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter type;
     *     3. Parameter verification failed;
     *     4. The size of specified type is greater than 255.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 10 dynamic
     */
    off(type: 'discoverSuccess', callback?: Callback<{ device: DeviceBasicInfo; }>): void;

    /**
     * 取消注册设备发现成功回调。使用callback异步回调。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @param { Callback<DiscoverySuccessResult> } [callback] - 指示要取消注册的设备发现回调，返回设备状态和设备信息。
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 23 static
     */
    offDiscoverSuccess(callback?: Callback<DiscoverySuccessResult>): void;

    /**
     * 注册设备名称变更回调，以便在设备名称改变时通知应用。使用callback异步回调。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @param { 'deviceNameChange' } type - 注册设备名称改变回调，以便在设备名称改变时通知应用程序，固定为deviceNameChange。
     * @param { Callback<{ deviceName: string; }> } callback - 注册设备名称改变的回调方法，返回变更后的设备名称。
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter type;
     *     3. Parameter verification failed;
     *     4. The size of specified type is greater than 255.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 10 dynamic
     */
    on(type: 'deviceNameChange', callback: Callback<{ deviceName: string; }>): void;

    /**
     * 注册设备名称变更回调，以便在设备名称改变时通知应用。使用callback异步回调。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @param { Callback<DeviceNameChangeResult> } callback - 注册设备名称改变的回调方法，返回变更后的设备名称。
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 23 static
     */
    onDeviceNameChange(callback: Callback<DeviceNameChangeResult>): void;

    /**
     * 取消注册设备名称变更回调监听。使用callback异步回调。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @param { 'deviceNameChange' } type - 取消注册设备名称改变回调，固定为deviceNameChange。
     * @param { Callback<{ deviceName: string; }> } callback - 指示要取消注册设备名称改变的回调方法。
     *     如果指定该参数则取消对应callback，否则取消所有已注册的deviceNameChange回调。
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter type;
     *     3. Parameter verification failed;
     *     4. The size of specified type is greater than 255.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 10 dynamic
     */
    off(type: 'deviceNameChange', callback?: Callback<{ deviceName: string; }>): void;

    /**
     * 取消注册设备名称变更回调监听。使用callback异步回调。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @param { Callback<DeviceNameChangeResult> } [callback] - 指示要取消注册设备名称改变的回调方法。
     *     如果指定该参数则取消对应callback，否则取消所有已注册的deviceNameChange回调。
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 23 static
     */
    offDeviceNameChange(callback?: Callback<DeviceNameChangeResult>): void;

    /**
     * 注册设备发现失败回调。使用callback异步回调。此回调在调用startDiscovering发现设备失败时触发，
     * 返回失败原因。需在调用startDiscovering之前注册此回调。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @param { 'discoverFailure' } type - 注册设备发现失败回调，以便在发现周边设备失败时通知应用，固定为discoverFailure。
     * @param { Callback<{ reason: int; }> } callback - 注册设备发现失败的回调方法，返回设备发现失败
     *     的原因。回调参数reason为整数类型，表示发现失败的错误原因码，具体取值可参见
     *     [设备管理错误码](docroot://reference/apis-distributedservice-kit/errorcode-device-manager.md)。
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter type;
     *     3. Parameter verification failed;
     *     4. The size of specified type is greater than 255.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 10 dynamic
     */
    on(type: 'discoverFailure', callback: Callback<{ reason: int; }>): void;

    /**
     * 注册设备发现失败回调。使用callback异步回调。此回调在调用startDiscovering发现设备失败时触发，
     * 返回失败原因。需在调用startDiscovering之前注册此回调。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @param { Callback<DiscoveryFailureResult> } callback
     *     注册设备发现失败的回调方法。
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 23 static
     */
    onDiscoverFailure(callback: Callback<DiscoveryFailureResult>): void;

    /**
     * 取消注册设备发现失败回调。使用callback异步回调。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @param { 'discoverFailure' } type - 取消注册设备发现失败回调，固定为discoverFailure。
     * @param { Callback<{ reason: int; }> } callback - 指示要取消注册的设备发现失败回调。如果指定该参数则取消对应callback，
     *     否则取消所有已注册的discoverFailure回调。
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter type;
     *     3. Parameter verification failed;
     *     4. The size of specified type is greater than 255.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 10 dynamic
     */
    off(type: 'discoverFailure', callback?: Callback<{ reason: int; }>): void;

    /**
     * 取消注册设备发现失败回调。使用callback异步回调。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @param { Callback<DiscoveryFailureResult> } [callback] - 指示要取消注册的设备发现失败回调。如果指定该参数则取消
     *     对应callback，否则取消所有已注册的discoverFailure回调。
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 23 static
     */
    offDiscoverFailure(callback?: Callback<DiscoveryFailureResult>): void;

    /**
     * 注册设备管理服务死亡回调，以便在服务死亡时通知应用程序。使用callback异步回调。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @param { 'serviceDie' } type - 注册serviceDie回调，以便在devicemanager服务异常终止时通知应用程序，固定为serviceDie。
     * @param { Callback<{}> } [callback] - 注册serviceDie的回调方法，如果不传入该参数，无法收到死亡回调通知。
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter type;
     *     3. Parameter verification failed;
     *     4. The size of specified type is greater than 255.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 10 dynamic
     */
    on(type: 'serviceDie', callback?: Callback<{}>): void;

    /**
     * 注册设备管理服务死亡回调，以便在服务死亡时通知应用。使用callback异步回调。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @param { Callback<ServiceDieData> } callback - 注册serviceDie的回调方法，当设备管理服务异常终止时触发该回调通知应用。
     *     如果不传入callback参数，则不会注册回调。
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 23 static
     */
    onServiceDie(callback: Callback<ServiceDieData>): void;

    /**
     * 取消注册设备管理服务死亡回调。使用callback异步回调。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @param { 'serviceDie' } type - 取消注册serviceDie回调，固定为serviceDie。
     * @param { Callback<{}> } callback - 指示要取消注册的serviceDie回调。如果指定该参数则取消对应callback，
     *     否则取消所有已注册的serviceDie回调。
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter type;
     *     3. Parameter verification failed;
     *     4. The size of specified type is greater than 255.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 10 dynamic
     */
    off(type: 'serviceDie', callback?: Callback<{}>): void;

    /**
     * 取消注册设备管理服务死亡回调。使用callback异步回调。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC
     * @param { Callback<ServiceDieData> } [callback] - 指示要取消注册的serviceDie回调。如果指定该参数则取消对应callback，
     *     否则取消所有已注册的serviceDie回调。
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @since 23 static
     */
    offServiceDie(callback?: Callback<ServiceDieData>): void;

    /**
     * 回复UI操作结果回调。使用callback异步回调。
     *
     * @permission ohos.permission.ACCESS_SERVICE_DM
     * @param { 'replyResult' } type - 注册的设备管理器 UI 状态回调，以便在状态改变时通知应用，固定为replyResult。
     * @param { Callback<{ param: string; }> } callback - 指示要注册的设备管理器 UI 状态回调，返回UI状态。
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter type;
     *     3. Parameter verification failed;
     *     4. The size of specified type is greater than 255.
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi this method can be used only by system applications.
     * @since 10 dynamic
     */
    on(type: 'replyResult', callback: Callback<{ param: string; }>): void;

    /**
     * 回复UI操作结果回调。使用callback异步回调。
     *
     * @permission ohos.permission.ACCESS_SERVICE_DM
     * @param { Callback<ReplyResult> } callback - 指示要注册的设备管理器 UI 状态回调，返回UI状态。
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi this method can be used only by system applications.
     * @since 23 static
     */
    onReplyResult(callback: Callback<ReplyResult>): void;

    /**
     * 取消回复UI操作结果回调。使用callback异步回调。
     *
     * @permission ohos.permission.ACCESS_SERVICE_DM
     * @param { 'replyResult' } type - 取消注册的设备管理器 UI 状态回调，固定为replyResult。
     * @param { Callback<{ param: string; }> } callback - 指示要取消注册的设备管理器 UI 状态，返回UI状态。
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter type;
     *     3. Parameter verification failed;
     *     4. The size of specified type is greater than 255.
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi this method can be used only by system applications.
     * @since 10 dynamic
     */
    off(type: 'replyResult', callback?: Callback<{ param: string; }>): void;

    /**
     * 取消回复UI操作结果回调。使用callback异步回调。
     *
     * @permission ohos.permission.ACCESS_SERVICE_DM
     * @param { Callback<ReplyResult> } [callback] - 指示要取消注册的设备管理器 UI 状态，返回UI状态。
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi this method can be used only by system applications.
     * @since 23 static
     */
    offReplyResult(callback?: Callback<ReplyResult>): void;

    /**
     * 获取同账号下全部的设备列表，使用Promise异步回调。
     *
     * @permission ohos.permission.ACCESS_SERVICE_DM
     * @param { DeviceProfileInfoFilterOptions } filterOptions - 查询过程中使用的过滤条件。
     * @returns { Promise<Array<DeviceProfileInfo>> } Promise实例，返回设备列表。
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter type;
     *     3. Parameter verification failed;
     *     4. The size of specified type is greater than 500.
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 11600102 - Failed to obtain service.
     * @throws { BusinessError } 11600106 - Get data from cloud fail.
     * @throws { BusinessError } 11600107 - A login account is required.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    getDeviceProfileInfoList(filterOptions: DeviceProfileInfoFilterOptions): Promise<Array<DeviceProfileInfo>>;

    /**
     * 业务调用更新设备列表，使用Promise异步回调。
     *
     * @permission ohos.permission.ACCESS_SERVICE_DM
     * @param { Array<DeviceProfileInfo> } deviceProfileInfoList - 需要更新的设备列表。
     * @returns { Promise<int> } 操作结果，0表示本次调用成功。
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter type;
     *     3. Parameter verification failed;
     *     4. The size of specified type is greater than 500.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 11600102 - Failed to obtain service.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 18 dynamic
     * @since 23 static
     */
    putDeviceProfileInfoList(deviceProfileInfoList: Array<DeviceProfileInfo>): Promise<int>;

    /**
     * 获取设备图标，使用Promise异步回调。
     *
     * @permission ohos.permission.ACCESS_SERVICE_DM
     * @param { DeviceIconInfoFilterOptions } filterOptions - 查询过程中使用的过滤条件。
     * @returns { Promise<DeviceIconInfo> } Promise实例，返回设备图标信息。
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter type;
     *     3. Parameter verification failed;
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 11600101 - Failed to execute the function.
     * @throws { BusinessError } 11600102 - Failed to obtain service.
     * @throws { BusinessError } 11600106 - Get data from cloud fail.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 18 dynamic
     * @since 23 static
     */
    getDeviceIconInfo(filterOptions: DeviceIconInfoFilterOptions): Promise<DeviceIconInfo>;

    /**
     * 获取本机指定长度（字节数）的显示名，使用Promise异步回调。
     *
     * @permission ohos.permission.ACCESS_SERVICE_DM
     * @param { int } maxNameLength - 可显示的设备名称长度（字节数），取值范围为[18，100]，为0时表示不限制。
     * @returns { Promise<string> } 本机设备显示名，长度不超过maxNameLength指定的字节数。
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter type;
     *     3. Parameter verification failed;
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 11600102 - Failed to obtain service.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 18 dynamic
     * @since 23 static
     */
    getLocalDisplayDeviceName(maxNameLength: int): Promise<string>;

    /**
     * 修改本机设备名称，使用Promise异步回调。
     *
     * @permission ohos.permission.ACCESS_SERVICE_DM
     * @param { string } deviceName - 自定义设备名称。字符串长度范围1~255。
     * @returns { Promise<int> } 操作结果，0表示本次调用成功。
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter type;
     *     3. Parameter verification failed;
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 11600102 - Failed to obtain service.
     * @throws { BusinessError } 11600106 - Failed to get data from the cloud.
     * @throws { BusinessError } 11600107 - A login account is required.
     * @throws { BusinessError } 11600108 - The device name contains non-compliant content.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 18 dynamic
     * @since 23 static
     */
    setLocalDeviceName(deviceName: string): Promise<int>;

    /**
     * 设置配件设备名称，使用Promise异步回调。
     *
     * @permission ohos.permission.ACCESS_SERVICE_DM
     * @param { string } deviceId - 配件设备的UDID，没有UDID的设备取MAC或SN，优先取SN。
     * @param { string } deviceName - 自定义设备名称。字符串长度范围1~255。
     * @returns { Promise<int> } 操作结果，0表示本次调用成功。
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter type;
     *     3. Parameter verification failed;
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 11600101 - Failed to execute the function.
     * @throws { BusinessError } 11600102 - Failed to obtain service.
     * @throws { BusinessError } 11600106 - Failed to get data from the cloud.
     * @throws { BusinessError } 11600107 - A login account is required.
     * @throws { BusinessError } 11600108 - The device name contains non-compliant content.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 18 dynamic
     * @since 23 static
     */
    setRemoteDeviceName(deviceId: string, deviceName: string): Promise<int>;

    /**
     * 设置心跳广播策略。
     *
     * @permission ohos.permission.ACCESS_SERVICE_DM
     * @param { StrategyForHeartbeat } policy - 心跳广播策略。
     * @param { int } delayTime - 临时关闭心跳广播的时长，单位为：ms，取值范围1000ms到15000ms。
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter types;
     *     3. Parameter verification failed.
     * @throws { BusinessError } 11600102 - Failed to obtain service.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 15 dynamic
     * @since 23 static
     */
    setHeartbeatPolicy(policy: StrategyForHeartbeat, delayTime: int): void;

    /**
     * 系统重置还原网络设置时，还原本机设备名。
     *
     * @permission ohos.permission.ACCESS_SERVICE_DM
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 11600102 - Failed to obtain the service.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 18 dynamic
     * @since 23 static
     * @deprecated since 24
     * @useinstead distributedDeviceManager.DeviceManager.restoreLocalDeviceName
     */
    restoreLocalDeivceName(): void;

    /**
     * 获取符合条件的网络设备ID列表。使用Promise异步回调。
     *
     * @permission ohos.permission.ACCESS_SERVICE_DM
     * @param { NetworkIdQueryFilter } filterOptions - 查询过程中使用的过滤条件。
     * @returns { Promise<Array<string>> } Promise实例，返回设备网络ID的列表。
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Parameter verification failed;
     * @throws { BusinessError } 11600102 - Failed to obtain service.
     * @throws { BusinessError } 11600107 - A login account is required.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @since 18 dynamic
     * @since 23 static
     */
    getDeviceNetworkIdList(filterOptions: NetworkIdQueryFilter): Promise<Array<string>>;

    /**
     * 根据设备ID查询设备标识。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC and ohos.permission.ACCESS_SERVICE_DM and
     *     ohos.permission.sec.ACCESS_UDID
     * @param { Array<string> } deviceIds - 应用程序可以获取的设备ID列表。
     * @returns { Array<DeviceIdentification> } DeviceIdentification列表。
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
     *     required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter types;
     *     3. Parameter verification failed.
     * @throws { BusinessError } 11600101 - Failed to execute the function.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @stagemodelonly
     * @since 24 dynamic&static
     */
    getIdentificationByDeviceIds(deviceIds: Array<string>): Array<DeviceIdentification>;

    /**
     * 系统重置还原网络设置时，还原本机设备名。
     *
     * @permission ohos.permission.ACCESS_SERVICE_DM
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 11600102 - Failed to obtain the service.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @stagemodelonly
     * @since 24 dynamic&static
     */
    restoreLocalDeviceName(): void;

    /**
     * 根据设备网络ID查询设备操作系统类型。
     *
     * @permission ohos.permission.DISTRIBUTED_DATASYNC and ohos.permission.ACCESS_SERVICE_DM
     * @param { string } networkId - 设备网络ID。
     * @returns { int } - 设备操作系统类型。
     *     - 10：基于OpenHarmony的操作系统。
     *     - 11：非基于OpenHarmony的操作系统。
     *     - -1：未知。
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 11600102 - Failed to obtain service.
     * @throws { BusinessError } 11600110 - Invalid network ID.
     * @syscap SystemCapability.DistributedHardware.DeviceManager
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    getOsTypeByNetworkId(networkId: string): int;
  }
}

export default distributedDeviceManager;