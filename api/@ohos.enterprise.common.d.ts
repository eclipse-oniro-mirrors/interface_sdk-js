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
 * @file Common Module
 * @kit MDMKit
 */

import * as _EnterpriseAdminExtensionContext from './application/EnterpriseAdminExtensionContext';

/**
 * The module provides pure type definitions for common capabilities within MDM Kit, including enum types and data
 * structs. It exports type declarations only and does not include any implementation logic or executable code.
 *
 * **Use cases:**
 * In enterprise device administrator application development, the types defined in this module are used in scenarios
 * such as configuring device management and control policies, managing application instances, handling application
 * installation results, and listening for policy changes. These types provide unified parameter and return value
 * standards for the APIs of various sub-modules within MDM Kit.
 *
 * **Benefits:**
 * Standardized type definitions simplify the development process of enterprise device administrator applications,
 * improve code maintainability and type safety, and reduce type-related runtime errors.
 *
 * @syscap SystemCapability.Customization.EnterpriseDeviceManager
 * @stagemodelonly
 * @since 22
 */
declare namespace common {
  /**
   * Defines application instance data.
   *
   * It is used as an input parameter in the
   * [addUserNonStopApps]{@link @ohos.enterprise.applicationManager:applicationManager.addUserNonStopApps},
   * [removeUserNonStopApps]{@link @ohos.enterprise.applicationManager:applicationManager.removeUserNonStopApps},
   * [addFreezeExemptedApps]{@link @ohos.enterprise.applicationManager:applicationManager.addFreezeExemptedApps}, and
   * [removeFreezeExemptedApps]{@link @ohos.enterprise.applicationManager:applicationManager.removeFreezeExemptedApps}
   * APIs.
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 22
   */
  export interface ApplicationInstance {
    /**
     * [Unique identifier]{@link ./bundleManager/BundleInfo:SignatureInfo} of an application. You can call the
     * [bundleManager.getBundleInfo]{@link @ohos.bundle.bundleManager:bundleManager.getBundleInfo} API to obtain
     * **bundleInfo.signatureInfo.appIdentifier**.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 22
     */
    appIdentifier: string;

    /**
     * Account ID. The value is an integer greater than or equal to 0.
     * You can obtain the account ID by calling the
     * [getOsAccountLocalId]{@link @ohos.account.osAccount:osAccount.AccountManager.getOsAccountLocalId()} API.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 22
     */
    accountId: number;

    /**
     * Index of the application clone. The value is an integer greater than or equal to 0.
     *
     * You can obtain the index by calling the
     * [getAppCloneIdentity]{@link @ohos.bundle.bundleManager:bundleManager.getAppCloneIdentity} API.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 22
     */
    appIndex: number;
  }

  /**
   * Enumerates enterprise device management policies.
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 22
   */
  export enum ManagedPolicy {
    /**
     * Default policy with no restrictions applied.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 22
     */
    DEFAULT = 0,

    /**
     * Policy that disallows extensions from external sources to run.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 22
     */
    DISALLOW = 1,

    /**
     * Policy that forcibly enables extensions from external sources to run.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 22
     */
    FORCE_OPEN = 2
  }

  /**
   * Enumerates application installation results.
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 22
   */
  export enum Result {
    /**
     * The application is installed successfully.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 22
     */
    SUCCESS = 0,

    /**
     * The application fails to be installed.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 22
     */
    FAIL = -1
  }

  /**
   * An object that holds the application installation result.
   *
   * This object is used as a callback parameter in
   * [EnterpriseAdminExtensionAbility.onMarketAppInstallResult]{@link @ohos.enterprise.EnterpriseAdminExtensionAbility:EnterpriseAdminExtensionAbility#onMarketAppInstallResult}.
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 22
   */
  export interface InstallationResult {
    /**
     * Application installation result. **SUCCESS** indicates that the application is successfully installed and can be
     * properly used. **FAIL** indicates that the application fails to be installed and is unavailable.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 22
     */
    result: Result;

    /**
     * Application installation result message.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 22
     */
    message: string;
  }

  /**
   * Startup wizard completion scenario. When the initial switch to a sub-user (only on PCs), OTA upgrade, and first-
   * time startup wizard are complete, the device system calls the
   * [onStartupGuideCompleted]{@link @ohos.enterprise.EnterpriseAdminExtensionAbility:EnterpriseAdminExtensionAbility#onStartupGuideCompleted}
   * API to notify the device administrator application.
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 24
   */
  export enum StartupScene {
    /**
     * A sub-user is switched to for the first time and the startup wizard for the sub-user is complete (only on PCs).
     * The callback will not be triggered when the sub-user is switched again.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    USER_SETUP = 0,

    /**
     * The OTA upgrade is complete.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    OTA = 1,

    /**
     * The initial startup wizard is complete.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    DEVICE_PROVISION = 2
  }

  /**
   * Defines the policy change event.
   *
   * This API is used as a callback input parameter of
   * [onAdminPolicyChanged]{@link @ohos.enterprise.EnterpriseAdminExtensionAbility:EnterpriseAdminExtensionAbility#onAdminPolicyChanged}.
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.0.0
   */
  export interface PolicyChangedEvent {
    /**
     * App bundle name.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.0
     */
    bundleName: string;

    /**
     * API name. For example, if the
     * [setPasswordPolicy]{@link @ohos.enterprise.securityManager:securityManager.setPasswordPolicy} API is called, the
     * value of this parameter is **setPasswordPolicy**.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.0
     */
    functionName: string;

    /**
     * Input parameter value (excluding the **admin** parameter) when an API is called. The value is a JSON string. For
     * example, if the [setPasswordPolicy]{@link @ohos.enterprise.securityManager:securityManager.setPasswordPolicy} API
     * is called, the return value of this parameter is
     * **{"policy":{"complexityRegex":"^(?=.*[a-zA-Z])(?=.*\\d).{8},$","validityPeriod":1808309786000,
     * "additionalDescription":"It must contain at least eight characters, including digits and letters."}}**.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.0
     */
    parameters: string;

    /**
     * Timestamp when an API is called, in milliseconds.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.0
     */
    time: number;
  }

  /**
   * Disk type.
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.0.1
   */
  export enum DiskType {
    /**
     * SD card type.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    SD_CARD = 1,
 
    /**
     * USB flash drive type.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    USB_FLASH = 2,
 
    /**
     * CD type.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    CD_DVD_BD = 3
  }
 
  /**
   * External storage device information.
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.0.1
   */
  export interface ExternalStorageDeviceInfo {
    /**
     * Device type.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    type: DiskType;
 
    /**
     * Device path.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    devicePath: string;
 
    /**
     * Volume ID.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    volumeId: string;
 
    /**
     * Mount status.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    mountStatus: boolean;
 
    /**
     * Vendor ID.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    vendorId: number;
 
    /**
     * Product ID.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    productId: number;
 
    /**
     * Serial Number.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    serial: string;
  }

  /**
   * The policy of query enterprise device management policy.
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.0.1
   */
  export enum QueryPolicy {
    /**
     * Query the policy set by self.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    SELF = 0,

    /**
     * Query the policy set by all administrators.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    ALL = 1
  }

  /**
   * The managed feature.
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.0.1
   */
  export enum ManagedFeature {
    /**
     * The feature of local hota domain.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    LOCAL_HOTA_DOMAIN = 0,

    /**
     * The feature of add user extend credential.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    USER_EXTEND_CREDENTIAL = 1,

    /**
     * The feature of set device security level.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    DEVICE_SECURITY_LEVEL = 2,

    /**
     * The feature of set printer ip address policy.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    PRINTER_IP_ADDRESS_POLICY = 3,

    /**
     * The feature of optical disc drive burn.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    OPTICAL_DISC_DRIVE_BURN = 4,

    /**
     * The feature of exact timer.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    EXACT_TIMER = 5,

    /**
     * The feature of exemption resource.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    EXEMPTION_RESOURCE = 6,

    /**
     * The feature of x key.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    X_KEY = 7,

    /**
     * The feature of system rollback.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    SYSTEM_ROLLBACK = 8,

    /**
     * The feature of super privacy.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.1
     */
    SUPER_PRIVACY = 9,

    /**
     * Enhanced information capacity
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    ADVANCED_MESSAGE = 10
  }

  /**
   * Checks whether a specified feature is supported.
   *
   * @param { ManagedFeature } feature - The feature of enterprise device management.
   * @returns { boolean } The value **true** indicates that the specified feature is supported, and the
   *     value **false** indicates the opposite.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.0.1
   */
  function isFeatureSupported(feature: ManagedFeature): boolean;

  /**
   * **EnterpriseAdminExtensionContext** is the context of
   * [EnterpriseAdminExtensionAbility]{@link @ohos.enterprise.EnterpriseAdminExtensionAbility:EnterpriseAdminExtensionAbility}
   * and inherits from [ExtensionContext]{@link ./application/ExtensionContext:ExtensionContext}.
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 23
   */
  export type EnterpriseAdminExtensionContext = _EnterpriseAdminExtensionContext.default;

  /**
   * SMS received information.
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  export interface SmsReceiveInfo {
    /**
     * SIM card slot ID.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    slotId: number;
 
    /**
     * Telephone number.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    telephoneNumber: string;
 
    /**
     * Number of SMS messages.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    count: number;
 
    /**
     * SMS content.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    content: string;
  }

  /**
   * Enumerates network interface states.
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  export enum NetworkInterfaceState {
    /**
     * The network interface is up and active.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    UP = 0,

    /**
     * The network interface is down and inactive.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    DOWN = 1
  }

  /**
   * Indicates the USB device configuration information.
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  export interface USBDeviceConfigInfo {
    /**
     * Bus number.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    busNum: number;

    /**
     * Device address.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    devAddress: number;

    /**
     * Configuration unique identifier.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    configId?: number;

    /**
     * Interface unique identifier.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    interfaceId?: number;
  }

  /**
   * Indicates the USB interface information.
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  export interface USBInterfaceInfo {
    /**
     * Interface ID.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    id: number;

    /**
     * Interface protocol.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    protocol: number;

    /**
     * Device class.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    clazz: number;

    /**
     * Device subclass.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    subClass: number;

    /**
     * Interface name.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    name: string;

    /**
     * Interface state.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    isMount: boolean;
  }

  /**
   * Indicates the USB configuration information.
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  export interface USBConfigurationInfo {
    /**
     * Configuration ID.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    id: number;

    /**
     * Configuration name.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    name: string;

    /**
     * Configuration state.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    isMount: boolean;

    /**
     * USB interface information list.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    interfaces: Array<USBInterfaceInfo>;
  }

  /**
   * Indicates the USB device information.
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  export interface UsbDeviceInfo {
    /**
     * Bus number.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    busNum: number;

    /**
     * Device address.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    devAddress: number;

    /**
     * Serial number.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    serial: string;

    /**
     * Device name.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    name: string;

    /**
     * Manufacturer name.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    manufacturerName: string;

    /**
     * Product name.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    productName: string;

    /**
     * Device version.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    version: string;

    /**
     * Vendor ID.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    vendorId: number;

    /**
     * Product ID.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    productId: number;

    /**
     * Device class.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    clazz: number;

    /**
     * Device subclass.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    subClass: number;

    /**
     * Device protocol.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    protocol: number;

    /**
     * Device state.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    isMount: boolean;

    /**
     * USB configuration information list.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    configs: Array<USBConfigurationInfo>;
  }

  /**
   * Notification type.
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  export enum NotificationType {
    /**
     * Normal notification. Notifications that are not live view notifications use this value, including notifications whose slot type is not declared by the publishing application.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    NORMAL = 0,

    /**
     * Live view notification.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    LIVE_VIEW = 1
  }


  /**
   * Notification information.
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  export interface NotificationInfo {
    /**
     * Unique identifier.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    hashCode: string;

    /**
     * Application bundle name.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    bundleName: string;

    /**
     * Application clone index.
     * The value must be greater than or equal to 0.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    appIndex: number;

    /**
     * Application name.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    appName: string;

    /**
     * Notification type.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    notificationType: NotificationType;
  }
}

export default common;
