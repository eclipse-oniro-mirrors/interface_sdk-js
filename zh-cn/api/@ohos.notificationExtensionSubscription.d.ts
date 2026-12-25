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
 * @file notificationExtensionSubscription模块
 * @kit NotificationKit
 */

import type UIAbilityContext from './application/UIAbilityContext';
import { BundleOption as _BundleOption,
  GrantedBundleInfo as _GrantedBundleInfo,
  UserGrantSetting as _UserGrantSetting } from './notification/NotificationCommonDef';
import {
  NotificationExtensionSubscriptionInfo as _NotificationExtensionSubscriptionInfo
} from './notification/NotificationExtensionSubscriptionInfo';
import { NotificationInfo as _NotificationInfo } from './notification/NotificationInfo';
import image from './@ohos.multimedia.image';

/**
 * 本模块提供管理通知扩展的能力，具体包括：打开通知扩展订阅设置界面、订阅和取消订阅通知扩展、获取和设置
 * [通知授权](docroot://notification/notification-glossary.md#notification-authorization通知授权)状态。
 *
 * > **说明：**
 * >
 * > 通过本模块订阅的通知扩展事件不通过本模块的接口回调投递，而是通过
 * > [NotificationSubscriberExtensionAbility]{@link @ohos.application.NotificationSubscriberExtensionAbility:NotificationSubscriberExtensionAbility}
 * > 的回调（如onReceiveMessage）投递，相关回调在该ExtensionAbility实例的主线程上执行。
 *
 * @syscap SystemCapability.Notification.Notification
 * @since 22 dynamic
 * @since 23 static
 */
declare namespace notificationExtensionSubscription {

  /**
   * 打开应用的通知扩展订阅授权页面，以半模态弹窗形式显示。用户可在该页面授权“允许获取本机通知”开关与“已获取的本机通知”应用开关。使用Promise异步回调。
   *
   * @permission ohos.permission.SUBSCRIBE_NOTIFICATION
   * @param { UIAbilityContext } context -
   *     [通知设置](docroot://notification/notification-glossary.md#notification-setting通知设置)页面绑定Ability的上下文。
   * @returns { Promise<void> } Promise对象，无返回结果。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 1600001 - Internal error.
   * @throws { BusinessError } 1600018 - The notification settings window is already displayed.
   * @throws { BusinessError } 1600023 - The application does not implement the NotificationSubscriberExtensionAbility.
   * @syscap SystemCapability.Notification.Notification
   * @since 22 dynamic
   * @since 23 static
   */
  function openSubscriptionSettings(context: UIAbilityContext): Promise<void>;

  /**
   * 打开应用的通知扩展订阅授权页面，以半模态弹窗形式显示。用户可在该页面授权“允许获取本机通知”开关与“已获取的本机通知”应用开关。使用Promise异步回调，当半模态窗口关闭时返回用户设置的授权结果。
   *
   * @permission ohos.permission.SUBSCRIBE_NOTIFICATION
   * @param { UIAbilityContext } context -
   *     [通知设置](docroot://notification/notification-glossary.md#notification-setting通知设置)页面绑定Ability的上下文。
   * @returns { Promise<UserGrantSetting> } Promise对象，返回用户设置的授权结果。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 1600001 - Internal error.
   * @throws { BusinessError } 1600018 - The notification settings window is already displayed.
   * @throws { BusinessError } 1600023 - The application does not implement the NotificationSubscriberExtensionAbility.
   * @syscap SystemCapability.Notification.Notification
   * @stagemodelonly
   * @since 26.0.0 dynamic&static
   */
  function openSubscriptionSettingsWithResult(context: UIAbilityContext): Promise<UserGrantSetting>;

  /**
   * 订阅通知扩展。使用[蓝牙模块](docroot://connectivity/connectivity-kit-intro.md#蓝牙简介)相关接口获取蓝牙设备的唯一地址后方可订阅。使用Promise异步回调。
   *
   * @permission ohos.permission.SUBSCRIBE_NOTIFICATION
   * @param { NotificationExtensionSubscriptionInfo[] } info - 订阅的信息列表（数组）。
   * @returns { Promise<void> } Promise对象，无返回结果。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 1600001 - Internal error.
   * @throws { BusinessError } 1600003 - Failed to connect to the service.
   * @throws { BusinessError } 1600023 - The application does not implement the NotificationSubscriberExtensionAbility.
   * @syscap SystemCapability.Notification.Notification
   * @since 22 dynamic
   * @since 23 static
   * @see [unsubscribe]{@link notificationExtensionSubscription#unsubscribe()} 取消通知扩展的订阅。
   * @see [getSubscribeInfo]{@link notificationExtensionSubscription#getSubscribeInfo()} 获取当前应用的通知扩展订阅信息。
   */
  function subscribe(info: NotificationExtensionSubscriptionInfo[]): Promise<void>;

  /**
   * 取消通知扩展的订阅。使用Promise异步回调。
   *
   * @permission ohos.permission.SUBSCRIBE_NOTIFICATION
   * @returns { Promise<void> } Promise对象，无返回结果。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 1600001 - Internal error.
   * @throws { BusinessError } 1600003 - Failed to connect to the service.
   * @syscap SystemCapability.Notification.Notification
   * @since 22 dynamic
   * @since 23 static
   * @see [subscribe]{@link notificationExtensionSubscription#subscribe(info: NotificationExtensionSubscriptionInfo[])} 订阅通知扩展。
   */
  function unsubscribe(): Promise<void>;

  /**
   * 获取当前应用的通知扩展订阅信息。使用Promise异步回调。
   *
   * @permission ohos.permission.SUBSCRIBE_NOTIFICATION
   * @returns { Promise<NotificationExtensionSubscriptionInfo[]> } Promise对象，返回一个
   *     [NotificationExtensionSubscriptionInfo[]]{@link ./notification/NotificationExtensionSubscriptionInfo:NotificationExtensionSubscriptionInfo}
   *     对象数组，表示应用的订阅信息。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 1600001 - Internal error.
   * @throws { BusinessError } 1600003 - Failed to connect to the service.
   * @syscap SystemCapability.Notification.Notification
   * @since 22 dynamic
   * @since 23 static
   * @see [subscribe]{@link notificationExtensionSubscription#subscribe(info: NotificationExtensionSubscriptionInfo[])} 订阅通知扩展。
   */
  function getSubscribeInfo(): Promise<NotificationExtensionSubscriptionInfo[]>;

  /**
   * 获取所有具有
   * [ohos.permission.SUBSCRIBE_NOTIFICATION](docroot://security/AccessToken/restricted-permissions.md#ohospermissionsubscribe_notification)
   * 权限并且实现了
   * [NotificationSubscriberExtensionAbility]{@link @ohos.application.NotificationSubscriberExtensionAbility:NotificationSubscriberExtensionAbility}
   * 的应用列表。使用Promise异步回调。
   *
   * @permission ohos.permission.NOTIFICATION_CONTROLLER
   * @returns { Promise<BundleOption[]> } Promise对象，返回所有具有
   *     [ohos.permission.SUBSCRIBE_NOTIFICATION](docroot://security/AccessToken/restricted-permissions.md#ohospermissionsubscribe_notification)
   *     权限并且实现了
   *     [NotificationSubscriberExtensionAbility]{@link @ohos.application.NotificationSubscriberExtensionAbility:NotificationSubscriberExtensionAbility}
   *     的应用列表。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 1600001 - Internal error.
   * @throws { BusinessError } 1600003 - Failed to connect to the service.
   * @syscap SystemCapability.Notification.Notification
   * @systemapi
   * @since 22 dynamic
   * @since 23 static
   */
  function getAllSubscriptionBundles(): Promise<BundleOption[]>;

  /**
   * 查询“允许获取本机通知”的开关状态。使用Promise异步回调。
   *
   * @permission ohos.permission.SUBSCRIBE_NOTIFICATION
   * @returns { Promise<boolean> } Promise对象。返回true表示功能已启用；返回false表示功能未启用。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 1600001 - Internal error.
   * @throws { BusinessError } 1600003 - Failed to connect to the service.
   * @syscap SystemCapability.Notification.Notification
   * @since 22 dynamic
   * @since 23 static
   */
  function isUserGranted(): Promise<boolean>;

  /**
   * 查询指定应用的“允许获取本机通知”的开关状态。使用Promise异步回调。
   *
   * @permission ohos.permission.NOTIFICATION_CONTROLLER
   * @param { BundleOption } targetBundle - 需要查询的目标应用信息。应用需要具有
   *     [ohos.permission.SUBSCRIBE_NOTIFICATION](docroot://security/AccessToken/restricted-permissions.md#ohospermissionsubscribe_notification)
   *     权限，并且实现
   *     [NotificationSubscriberExtensionAbility]{@link @ohos.application.NotificationSubscriberExtensionAbility:NotificationSubscriberExtensionAbility}
   *     ，否则返回1600022错误码。
   * @returns { Promise<boolean> } Promise对象，返回true表示目标应用的“允许获取本机通知”状态已启用；返回false表示目标应用的“允许获取本机通知”状态未启用。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 1600001 - Internal error.
   * @throws { BusinessError } 1600003 - Failed to connect to the service.
   * @throws { BusinessError } 1600022 - The specified bundle is invalid.
   * @syscap SystemCapability.Notification.Notification
   * @systemapi
   * @since 22 dynamic
   * @since 23 static
   */
  function getUserGrantedState(targetBundle: BundleOption): Promise<boolean>;

  /**
   * 设置指定应用的“允许获取本机通知”的开关状态。使用Promise异步回调。
   *
   * @permission ohos.permission.NOTIFICATION_CONTROLLER
   * @param { BundleOption } targetBundle - 需要设置的目标应用信息。应用需要具有
   *     [ohos.permission.SUBSCRIBE_NOTIFICATION](docroot://security/AccessToken/restricted-permissions.md#ohospermissionsubscribe_notification)
   *     权限，并且实现
   *     [NotificationSubscriberExtensionAbility]{@link @ohos.application.NotificationSubscriberExtensionAbility:NotificationSubscriberExtensionAbility}
   *     ，否则返回1600022错误码
   * @param { boolean } enabled - 表示应用的“允许获取本机通知”的开关状态，true表示启用，false表示未启用。
   * @returns { Promise<void> } Promise对象，无返回结果。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 1600001 - Internal error.
   * @throws { BusinessError } 1600003 - Failed to connect to the service.
   * @throws { BusinessError } 1600022 - The specified bundle is invalid.
   * @syscap SystemCapability.Notification.Notification
   * @systemapi
   * @since 22 dynamic
   * @since 23 static
   */
  function setUserGrantedState(targetBundle: BundleOption, enabled: boolean): Promise<void>;

  /**
   * 获取指定应用中“已获取的本机通知”通知开关开启的应用列表。使用Promise异步回调。
   *
   * @permission ohos.permission.NOTIFICATION_CONTROLLER
   * @param { BundleOption } targetBundle - 需要查询的目标应用信息。应用需要具有
   *     [ohos.permission.SUBSCRIBE_NOTIFICATION](docroot://security/AccessToken/restricted-permissions.md#ohospermissionsubscribe_notification)
   *     权限，并且实现
   *     [NotificationSubscriberExtensionAbility]{@link @ohos.application.NotificationSubscriberExtensionAbility:NotificationSubscriberExtensionAbility}
   *     ，否则返回1600022错误码。
   * @returns { Promise<BundleOption[]> } Promise对象，返回指定应用中“已获取的本机通知”通知开关开启的应用列表。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 1600001 - Internal error.
   * @throws { BusinessError } 1600003 - Failed to connect to the service.
   * @throws { BusinessError } 1600022 - The specified bundle is invalid.
   * @syscap SystemCapability.Notification.Notification
   * @systemapi
   * @since 22 dynamic
   * @since 23 static
   */
  function getUserGrantedEnabledBundles(targetBundle: BundleOption): Promise<BundleOption[]>;

  /**
   * 获取本应用中“已获取的本机通知”通知开关开启的应用列表。使用Promise异步回调。
   *
   * @permission ohos.permission.SUBSCRIBE_NOTIFICATION
   * @returns { Promise<GrantedBundleInfo[]> } Promise对象，返回本应用中“已获取的本机通知”通知开关开启的应用列表。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 1600001 - Internal error.
   * @throws { BusinessError } 1600003 - Failed to connect to the service.
   * @syscap SystemCapability.Notification.Notification
   * @since 22 dynamic
   * @since 23 static
   */
  function getUserGrantedEnabledBundles(): Promise<GrantedBundleInfo[]>;

  /**
   * 设置指定应用中“已获取的本机通知”的应用通知开关状态。使用Promise异步回调。
   *
   * @permission ohos.permission.NOTIFICATION_CONTROLLER
   * @param { BundleOption } targetBundle - 需要设置的目标应用信息。应用需要具有
   *     [ohos.permission.SUBSCRIBE_NOTIFICATION](docroot://security/AccessToken/restricted-permissions.md#ohospermissionsubscribe_notification)
   *     权限，并且实现
   *     [NotificationSubscriberExtensionAbility]{@link @ohos.application.NotificationSubscriberExtensionAbility:NotificationSubscriberExtensionAbility}
   *     ，否则返回1600022错误码。
   * @param { BundleOption[] } enabledBundles - 被授权的应用信息列表。
   * @param { boolean } enabled - 表示“已获取的本机通知”的应用授权状态是否启用，true表示已启用，false表示未启用。
   * @returns { Promise<void> } Promise对象，无返回结果。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 1600001 - Internal error.
   * @throws { BusinessError } 1600003 - Failed to connect to the service.
   * @throws { BusinessError } 1600022 - The specified bundle is invalid.
   * @syscap SystemCapability.Notification.Notification
   * @systemapi
   * @since 22 dynamic
   * @since 23 static
   */
  function setUserGrantedBundleState(targetBundle: BundleOption,
    enabledBundles: BundleOption[], enabled: boolean): Promise<void>;

  /**
   * Subscribes to notifications based on the priority strategy. This API uses a promise to return the result.
   *
   * @permission ohos.permission.NOTIFICATION_SYSTEM_SUBSCRIBER
   * @param { int } [priorityStrategy] - Priority strategy for filtering the notifications. This parameter is obtained
   *     by performing a bitwise OR operation on the enums of
   *     PriorityStrategyStatus. After an application subscribes to a specific priority strategy, the system
   *     returns only notifications matching the corresponding strategy when the application publishes
   *     notifications. Subscribing to the default priority strategy **STATUS_SYSTEM_DEFAULT** means subscribing
   *     simultaneously to the following strategies: **STATUS_SYSTEM_RULE**, **STATUS_INTELLIGENT**,
   *     **STATUS_USER_DEFINED**, and **STATUS_APPLICATION_DEFINED**. When **priorityStrategy** is set to **0**,
   *     no priority strategy is applied, and all notifications published by the application can be received.
   *     <br>The value should be an integer. Default value: 0.
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 1600001 - Internal error. Possible cause: 1.IPC communication failed.
   *     2.Memory operation error. 3.The user does not exist.
   * @throws { BusinessError } 1600002 - Marshalling or unmarshalling error.
   * @throws { BusinessError } 1600003 - Failed to connect to the service.
   * @throws { BusinessError } 1600023 - The application does not implement the
   *     NotificationSubscriberExtensionAbility.
   * @syscap SystemCapability.Notification.Notification
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function subscribeNotification(priorityStrategy?: int): Promise<void>;

  /**
   * 查询本应用中“已获取的本机通知”列表中开关状态为开的应用图标。使用Promise异步回调。
   *
   * @permission ohos.permission.SUBSCRIBE_NOTIFICATION
   * @param { string } bundleName - 包名。
   * @returns { Promise<image.PixelMap> } Promise对象，返回应用图标。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 1600001 - Internal error. Possible cause: 1.IPC communication failed.
   *     2.Memory operation error. 3.Failed to obtain or decode the application icon.
   * @throws { BusinessError } 1600003 - Failed to connect to the service.
   * @throws { BusinessError } 1600022 - The specified bundle is invalid. Possible cause: 1.The application is not in the list. 2.The application is disabled.
   * @syscap SystemCapability.Notification.Notification
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function getUserGrantedBundleIcon(bundleName: string): Promise<image.PixelMap>;

  /**
   * 关闭本应用中“已获取的本机通知”列表中指定应用的开关状态。使用promise异步回调。
   *
   * @permission ohos.permission.SUBSCRIBE_NOTIFICATION
   * @param { GrantedBundleInfo } bundle - 应用的包信息。
   * @returns { Promise<void> } Promise对象，无返回结果。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 1600001 - Internal error. Possible cause: 1.IPC communication failed.
   *     2.Memory operation error. 3.Database operation failed.
   * @throws { BusinessError } 1600003 - Failed to connect to the service.
   * @throws { BusinessError } 1600022 - The specified bundle is invalid.
   * @syscap SystemCapability.Notification.Notification
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   * @see [getUserGrantedEnabledBundles] {@link notificationExtensionSubscription#getUserGrantedEnabledBundles()}
   *     获取本应用中“已获取的本机通知”通知开关开启的应用列表。
   */
  function disableUserGrantedByBundle(bundle: GrantedBundleInfo): Promise<void>;

  /**
   * 表示通知扩展订阅的类型。
   *
   * @syscap SystemCapability.Notification.Notification
   * @since 22 dynamic
   * @since 23 static
   */
  export enum SubscribeType {
    /**
     * 通过蓝牙订阅通知。
     *
     * @syscap SystemCapability.Notification.Notification
     * @since 22 dynamic
     * @since 23 static
     */
    BLUETOOTH = 0
  }

  /**
   * 指定应用的包信息。
   *
   * @syscap SystemCapability.Notification.Notification
   * @since 22 dynamic
   * @since 23 static
   */
  export type BundleOption = _BundleOption;

  /**
   * 授权应用的包信息。
   *
   * @syscap SystemCapability.Notification.Notification
   * @since 22 dynamic
   * @since 23 static
   */
  export type GrantedBundleInfo = _GrantedBundleInfo;

  /**
   * 用户授权的设置信息。
   *
   * @syscap SystemCapability.Notification.Notification
   * @stagemodelonly
   * @since 26.0.0 dynamic&static
   */
  export type UserGrantSetting = _UserGrantSetting;

  /**
   * 用于描述通知扩展订阅的信息。
   *
   * @syscap SystemCapability.Notification.Notification
   * @since 22 dynamic
   * @since 23 static
   */
  export type NotificationExtensionSubscriptionInfo = _NotificationExtensionSubscriptionInfo;

  /**
   * [通知订阅](docroot://notification/notification-glossary.md#notification-subscription通知订阅)扩展能力中
   * [onReceiveMessage]{@link @ohos.application.NotificationSubscriberExtensionAbility:NotificationSubscriberExtensionAbility#onReceiveMessage}
   * 回调的通知信息。
   *
   * @syscap SystemCapability.Notification.Notification
   * @since 22 dynamic
   * @since 23 static
   */
  export type NotificationInfo = _NotificationInfo;
}

export default notificationExtensionSubscription;