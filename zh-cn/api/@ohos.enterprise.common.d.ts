/*
 * Copyright (c) 2025 Huawei Device Co., Ltd.
 * Licensed under the Apache License, Version 2.0 (the "License"),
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
 * @file Enterprise公共模块
 * @kit MDMKit
 */

import * as _EnterpriseAdminExtensionContext from './application/EnterpriseAdminExtensionContext';

/**
 * 本模块提供MDM Kit中常用公共能力的纯类型定义，包含枚举类型和数据结构。本模块仅导出类型声明，不包含具体实现逻辑或可执行代码。
 *
 * **使用场景**：
 * 在企业设备管理应用开发中，当需要配置设备管控策略、管理应用实例、处理应用安装结果、监听策略变更等场景时，会使用本模块定义的类型。这些类型为MDM Kit中各子模块的接口提供统一的参数和返回值标准。
 *
 * **收益**：
 * 通过标准化的类型定义，可以简化企业设备管理应用的开发流程，提高代码的可维护性和类型安全性，降低类型相关的运行时错误。
 *
 * @syscap SystemCapability.Customization.EnterpriseDeviceManager
 * @stagemodelonly
 * @since 22
 */
declare namespace common {
  /**
   * 应用的实例数据。
   *
   * 该接口目前在[addUserNonStopApps]{@link @ohos.enterprise.applicationManager:applicationManager.addUserNonStopApps}、
   * [removeUserNonStopApps]{@link @ohos.enterprise.applicationManager:applicationManager.removeUserNonStopApps}、
   * [addFreezeExemptedApps]{@link @ohos.enterprise.applicationManager:applicationManager.addFreezeExemptedApps}、
   * [removeFreezeExemptedApps]{@link @ohos.enterprise.applicationManager:applicationManager.removeFreezeExemptedApps}接口
   * 中作为入参使用。
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 22
   */
  export interface ApplicationInstance {
    /**
     * 应用[唯一标识符]{@link ./bundleManager/BundleInfo:SignatureInfo}，可以通过接口
     * [bundleManager.getBundleInfo]{@link @ohos.bundle.bundleManager:bundleManager.getBundleInfo}获取
     * bundleInfo.signatureInfo.appIdentifier。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 22
     */
    appIdentifier: string;

    /**
     * 用户ID。取值范围：大于等于0的整数。
     * accountId可以通过[getOsAccountLocalId]{@link @ohos.account.osAccount:osAccount.AccountManager.getOsAccountLocalId()}接
     * 口获取。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 22
     */
    accountId: number;

    /**
     * 应用分身索引。取值范围：大于等于0的整数。
     *
     * appIndex可以通过[getAppCloneIdentity]{@link @ohos.bundle.bundleManager:bundleManager.getAppCloneIdentity}接口获取。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 22
     */
    appIndex: number;
  }

  /**
   * 企业设备管控策略。
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 22
   */
  export enum ManagedPolicy {
    /**
     * 默认，无管控策略。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 22
     */
    DEFAULT = 0,

    /**
     * 禁用。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 22
     */
    DISALLOW = 1,

    /**
     * 强制开启。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 22
     */
    FORCE_OPEN = 2
  }

  /**
   * 应用安装结果码。
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 22
   */
  export enum Result {
    /**
     * 应用安装成功。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 22
     */
    SUCCESS = 0,

    /**
     * 应用安装失败。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 22
     */
    FAIL = -1
  }

  /**
   * 应用安装结果。
   *
   * 该对象目前在
   * [EnterpriseAdminExtensionAbility.onMarketAppInstallResult]{@link @ohos.enterprise.EnterpriseAdminExtensionAbility:EnterpriseAdminExtensionAbility#onMarketAppInstallResult}
   * 作为回调入参使用。
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 22
   */
  export interface InstallationResult {
    /**
     * 应用安装结果码。SUCCESS表示应用安装成功，应用可正常使用；FAIL表示应用安装失败，应用不可用。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 22
     */
    result: Result;

    /**
     * 应用安装结果消息。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 22
     */
    message: string;
  }

  /**
   * 开机向导完成场景。端侧系统在首次切换子用户完成（仅限PC）、OTA升级完成、首次开机完成开机向导时会通过
   * [onStartupGuideCompleted]{@link @ohos.enterprise.EnterpriseAdminExtensionAbility:EnterpriseAdminExtensionAbility#onStartupGuideCompleted}
   * 回调接口通知设备管理应用。
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 24
   */
  export enum StartupScene {
    /**
     * 子用户被首次切换并完成其开机向导场景（仅限PC）。后续再次切换该子用户不会触发回调。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    USER_SETUP = 0,

    /**
     * OTA升级完成场景。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    OTA = 1,

    /**
     * 首次开机完成开机向导场景。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    DEVICE_PROVISION = 2
  }

  /**
   * 策略变更事件。
   *
   * 该接口目前在
   * [onAdminPolicyChanged]{@link @ohos.enterprise.EnterpriseAdminExtensionAbility:EnterpriseAdminExtensionAbility#onAdminPolicyChanged}
   * 接口中作为回调入参使用。
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.0.0
   */
  export interface PolicyChangedEvent {
    /**
     * 应用包名。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.0
     */
    bundleName: string;

    /**
     * 接口名称。例如调用[setPasswordPolicy]{@link @ohos.enterprise.securityManager:securityManager.setPasswordPolicy}接口时，该字段返回值为
     * setPasswordPolicy。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.0
     */
    functionName: string;

    /**
     * 调用接口时传入的参数值（不包含admin参数），JSON格式字符串。例如调用
     * [setPasswordPolicy]{@link @ohos.enterprise.securityManager:securityManager.setPasswordPolicy}接口，该字段返回值为{"policy":
     * {"complexityRegex":"^(?=.*[a-zA-Z])(?=.*\\d).{8},$","validityPeriod":1808309786000,"additionalDescription":"至少8个字
     * 符，且包含数字和字母。"}}。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.0
     */
    parameters: string;

    /**
     * 调用接口的时间戳，单位：ms。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.0
     */
    time: number;
  }

  /**
   * 磁盘类型
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.0.1
   */
  export enum DiskType {
    /**
     * SD卡类型。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    SD_CARD = 1,
 
    /**
     * U盘类型。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    USB_FLASH = 2,
 
    /**
     * CD类型。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    CD_DVD_BD = 3
  }
 
  /**
   * 外置存储设备信息。
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.0.1
   */
  export interface ExternalStorageDeviceInfo {
    /**
     * 设备类型。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    type: DiskType;
 
    /**
     * 设备路径。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    devicePath: string;
 
    /**
     * 卷ID。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    volumeId: string;
 
    /**
     * 挂载状态。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    mountStatus: boolean;
 
    /**
     * 厂商ID。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    vendorId: number;
 
    /**
     * 产品ID。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    productId: number;
 
    /**
     * 序列号。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    serial: string;
  }

  /**
   * 查询企业设备管理策略
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.0.1
   */
  export enum QueryPolicy {
    /**
     * 自己设置的策略。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    SELF = 0,

    /**
     * 所有管理员设置的策略。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    ALL = 1
  }

  /**
   * 管控特性。
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.0.1
   */
  export enum ManagedFeature {
    /**
     * 本地Hota域名
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    LOCAL_HOTA_DOMAIN = 0,

    /**
     * 可信持有物认证
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    USER_EXTEND_CREDENTIAL = 1,

    /**
     * 设置设备安全等级
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    DEVICE_SECURITY_LEVEL = 2,

    /**
     * 设置打印机IP策略特性
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    PRINTER_IP_ADDRESS_POLICY = 3,

    /**
     * 光驱刻录
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    OPTICAL_DISC_DRIVE_BURN = 4,

    /**
     * 精确定时器
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    EXACT_TIMER = 5,

    /**
     * 资源豁免
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    EXEMPTION_RESOURCE = 6,

    /**
     * x键
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    X_KEY = 7,

    /**
     * 系统回退
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    SYSTEM_ROLLBACK = 8,

    /**
     * 超级隐私模式
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    SUPER_PRIVACY = 9,
    /**
     * 增强信息能力
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    ADVANCED_MESSAGE = 10
  }

  /**
   * 查询是否支持某个管控特性
   *
   * @param { ManagedFeature } feature - 管控特性。
   * @returns { boolean } true表示支持该特性，fasle表示不支持该特性。
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.0.1
   */
  function isFeatureSupported(feature: ManagedFeature): boolean;

  /**
   * EnterpriseAdminExtensionContext是
   * [EnterpriseAdminExtensionAbility]{@link @ohos.enterprise.EnterpriseAdminExtensionAbility:EnterpriseAdminExtensionAbility}
   * 的上下文环境，继承自[ExtensionContext]{@link ./application/ExtensionContext:ExtensionContext}。
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 23
   */
  export type EnterpriseAdminExtensionContext = _EnterpriseAdminExtensionContext.default;

  /**
   * 短信接收信息。
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  export interface SmsReceiveInfo {
    /**
     * SIM卡槽号。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    slotId: number;
 
    /**
     * 电话号码。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    telephoneNumber: string;
 
    /**
     * 短信条数。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    count: number;
 
    /**
     * 短信内容。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    content: string;
  }

  /**
   * 枚举网络接口状态。
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  export enum NetworkInterfaceState {
    /**
     * 网络接口已启动且处于活动状态。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    UP = 0,

    /**
     * 网络接口已关闭且处于非活动状态。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    DOWN = 1
  }

  /**
   * USB设备配置信息。
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  export interface USBDeviceConfigInfo {
    /**
     * 总线地址。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    busNum: number;

    /**
     * 设备地址。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    devAddress: number;

    /**
     * 配置唯一标识。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    configId?: number;

    /**
     * 接口唯一标识。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    interfaceId?: number;
  }

  /**
   * USB接口信息。
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  export interface USBInterfaceInfo {
    /**
     * 接口ID。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    id: number;

    /**
     * 接口协议。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    protocol: number;

    /**
     * 设备类别。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    clazz: number;

    /**
     * 设备子类。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    subClass: number;

    /**
     * 接口名称。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    name: string;

    /**
     * 接口状态。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    isMount: boolean;
  }

  /**
   * USB配置信息。
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  export interface USBConfigurationInfo {
    /**
     * 配置ID。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    id: number;

    /**
     * 配置名称。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    name: string;

    /**
     * 配置状态。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    isMount: boolean;

    /**
     * USB接口信息列表。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    interfaces: Array<USBInterfaceInfo>;
  }

  /**
   * USB设备信息。
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  export interface UsbDeviceInfo {
    /**
     * 总线编号。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    busNum: number;

    /**
     * 设备地址。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    devAddress: number;

    /**
     * 序列号。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    serial: string;

    /**
     * 设备名称。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    name: string;

    /**
     * 生产厂家名称。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    manufacturerName: string;

    /**
     * 产品名称。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    productName: string;

    /**
     * 设备版本。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    version: string;

    /**
     * 厂商ID。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    vendorId: number;

    /**
     * 产品ID。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    productId: number;

    /**
     * 设备类别。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    clazz: number;

    /**
     * 设备子类。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    subClass: number;

    /**
     * 设备协议。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    protocol: number;

    /**
     * 设备状态。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    isMount: boolean;

    /**
     * USB配置信息列表。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    configs: Array<USBConfigurationInfo>;
  }

  /**
   * 通知类型。
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  export enum NotificationType {
    /**
     * 普通通知。非实况窗通知均为该值，包含发布方未声明通知渠道类型的通知。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    NORMAL = 0,

    /**
     * 实况窗通知。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    LIVE_VIEW = 1
  }


  /**
   * 通知信息。
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  export interface NotificationInfo {
    /**
     * 通知的唯一标识符。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    hashCode: string;

    /**
     * 通知归属应用的包名。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    bundleName: string;

    /**
     * 应用克隆的索引。
     * 取值应≥0。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    appIndex: number;

    /**
     * 应用名称。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    appName: string;

    /**
     * 通知类型。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    notificationType: NotificationType;
  }
}

export default common;
