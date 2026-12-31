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
 * @file notificationExtensionSubscription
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
 * This module provides the capabilities for managing notification extensions, including opening the notification 
 * extension subscription settings page, subscribing to and unsubscribing from notification extensions, and obtaining 
 * and setting the 
 * [notification authorization](docroot://notification/notification-glossary.md#notification-authorization) status.
 *
 * > **NOTE**
 * >
 * > Notification extension events subscribed through this module are not delivered through the callbacks of this module
 * > 's APIs. Instead, they are delivered through the callbacks (such as **onReceiveMessage**) of 
 * > [NotificationSubscriberExtensionAbility]{@link @ohos.application.NotificationSubscriberExtensionAbility:NotificationSubscriberExtensionAbility},
 * > and these callbacks are executed on the main thread of the **ExtensionAbility** instance.
 *
 * @syscap SystemCapability.Notification.Notification
 * @since 22 dynamic
 * @since 23 static
 */
declare namespace notificationExtensionSubscription {

  /**
   * Opens the settings screen of notification extension subscription in a semi-modal dialog box. On this screen, the 
   * user can toggle on the **Allow access to notifications on this device** switch and grant access to notifications 
   * for specified applications. This API uses a promise to return the result.
   *
   * @permission ohos.permission.SUBSCRIBE_NOTIFICATION
   * @param { UIAbilityContext } context - Context of the ability bound to the
   *     [notification setting](docroot://notification/notification-glossary.md#notification-setting) page.
   * @returns { Promise<void> } Promise that returns no value.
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
   * Opens the settings screen of notification extension subscription in a semi-modal dialog box. On this screen, the 
   * user can toggle on the **Allow access to notifications on this device** switch and grant access to notifications 
   * for specified applications. This API uses a promise to return the result. When the semi-modal window is closed, the
   * user-defined authorization result is returned.
   *
   * @permission ohos.permission.SUBSCRIBE_NOTIFICATION
   * @param { UIAbilityContext } context - Context of the ability bound to the
   *     [notification setting](docroot://notification/notification-glossary.md#notification-setting) page.
   * @returns { Promise<UserGrantSetting> } Promise used to return the result of the authorization set by the user.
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
   * Subscribes to the notification extension. You can subscribe to the notification extension only after obtaining the 
   * unique address of the Bluetooth device by calling the APIs related to the 
   * [Bluetooth modules](docroot://connectivity/connectivity-kit-intro.md#bluetooth). This API uses a promise to return 
   * the result.
   *
   * @permission ohos.permission.SUBSCRIBE_NOTIFICATION
   * @param { NotificationExtensionSubscriptionInfo[] } info - List of subscribed notifications (in array).
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 1600001 - Internal error.
   * @throws { BusinessError } 1600003 - Failed to connect to the service.
   * @throws { BusinessError } 1600023 - The application does not implement the NotificationSubscriberExtensionAbility.
   * @syscap SystemCapability.Notification.Notification
   * @since 22 dynamic
   * @since 23 static
   * @see [unsubscribe]{@link notificationExtensionSubscription#unsubscribe()} unsubscribes from the notification extension.
   * @see [getSubscribeInfo]{@link notificationExtensionSubscription#getSubscribeInfo()}
   *     obtains the subscription information about the notification extension of this application.
   */
  function subscribe(info: NotificationExtensionSubscriptionInfo[]): Promise<void>;

  /**
   * Unsubscribes from the notification extension. This API uses a promise to return the result.
   *
   * @permission ohos.permission.SUBSCRIBE_NOTIFICATION
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 1600001 - Internal error.
   * @throws { BusinessError } 1600003 - Failed to connect to the service.
   * @syscap SystemCapability.Notification.Notification
   * @since 22 dynamic
   * @since 23 static
   * @see [subscribe]{@link notificationExtensionSubscription#subscribe(info: NotificationExtensionSubscriptionInfo[])}
   *     subscribes to the notification extension.
   */
  function unsubscribe(): Promise<void>;

  /**
   * Obtains the subscription information about the notification extension of this application. This API uses a promise 
   * to return the result.
   *
   * @permission ohos.permission.SUBSCRIBE_NOTIFICATION
   * @returns { Promise<NotificationExtensionSubscriptionInfo[]> } Promise used to return the
   *     [NotificationExtensionSubscriptionInfo[]]{@link ./notification/NotificationExtensionSubscriptionInfo:NotificationExtensionSubscriptionInfo}
   *     array.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 1600001 - Internal error.
   * @throws { BusinessError } 1600003 - Failed to connect to the service.
   * @syscap SystemCapability.Notification.Notification
   * @since 22 dynamic
   * @since 23 static
   * @see [subscribe]{@link notificationExtensionSubscription#subscribe(info: NotificationExtensionSubscriptionInfo[])}
   *     subscribes to the notification extension.
   */
  function getSubscribeInfo(): Promise<NotificationExtensionSubscriptionInfo[]>;

  /**
   * Obtains all applications that have the 
   * [ohos.permission.SUBSCRIBE_NOTIFICATION](docroot://security/AccessToken/restricted-permissions.md#ohospermissionsubscribe_notification)
   * permission and have implemented 
   * [NotificationSubscriberExtensionAbility]{@link @ohos.application.NotificationSubscriberExtensionAbility:NotificationSubscriberExtensionAbility}.
   * This API uses a promise to return the result.
   *
   * @permission ohos.permission.NOTIFICATION_CONTROLLER
   * @returns { Promise<BundleOption[]> } Promise used to return the applications that have the
   *     [ohos.permission.SUBSCRIBE_NOTIFICATION](docroot://security/AccessToken/restricted-permissions.md#ohospermissionsubscribe_notification)
   *     permission and have implemented
   *     [NotificationSubscriberExtensionAbility]{@link @ohos.application.NotificationSubscriberExtensionAbility:NotificationSubscriberExtensionAbility}.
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
   * Checks whether the **Allow access to notifications on this device** switch is toggled on. This API uses a promise 
   * to return the result.
   *
   * @permission ohos.permission.SUBSCRIBE_NOTIFICATION
   * @returns { Promise<boolean> } Promise used to return the result. The value **true** indicates that this feature is
   *     enabled, and **false** indicates the opposite.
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
   * Obtains the enabling state of the **Allow access to notifications on this device** switch of a specified 
   * application. This API uses a promise to return the result.
   *
   * @permission ohos.permission.NOTIFICATION_CONTROLLER
   * @param { BundleOption } targetBundle - Information about the target application. The application must have
   *     requested the
   *     [ohos.permission.SUBSCRIBE_NOTIFICATION](docroot://security/AccessToken/restricted-permissions.md#ohospermissionsubscribe_notification)
   *     permission and have implemented
   *     [NotificationSubscriberExtensionAbility]{@link @ohos.application.NotificationSubscriberExtensionAbility:NotificationSubscriberExtensionAbility}.
   *     Otherwise, error code 1600022 is returned.
   * @returns { Promise<boolean> } Promise used to return the result. The value **true** indicates that the device
   *     notification access is enabled, and **false** indicates the opposite.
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
   * Sets the enabling state of the **Allow access to notifications on this device** switch for a specified application.
   * This API uses a promise to return the result.
   *
   * @permission ohos.permission.NOTIFICATION_CONTROLLER
   * @param { BundleOption } targetBundle - Information about the target application. The application must have
   *     requested the
   *     [ohos.permission.SUBSCRIBE_NOTIFICATION](docroot://security/AccessToken/restricted-permissions.md#ohospermissionsubscribe_notification)
   *     permission and have implemented
   *     [NotificationSubscriberExtensionAbility]{@link @ohos.application.NotificationSubscriberExtensionAbility:NotificationSubscriberExtensionAbility}.
   *     Otherwise, error code 1600022 is returned.
   * @param { boolean } enabled - Whether to enable the device notification access. The value **true** indicates that
   *     this functionality is enabled, and **false** indicates the opposite.
   * @returns { Promise<void> } Promise that returns no value.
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
   * Obtains the applications that are allowed to access device notifications. This API uses a promise to return the 
   * result.
   *
   * @permission ohos.permission.NOTIFICATION_CONTROLLER
   * @param { BundleOption } targetBundle - Information about the target application to query. The application must have
   *     requested the
   *     [ohos.permission.SUBSCRIBE_NOTIFICATION](docroot://security/AccessToken/restricted-permissions.md#ohospermissionsubscribe_notification)
   *     permission and have implemented
   *     [NotificationSubscriberExtensionAbility]{@link @ohos.application.NotificationSubscriberExtensionAbility:NotificationSubscriberExtensionAbility}.
   *     Otherwise, error code 1600022 is returned.
   * @returns { Promise<BundleOption[]> } Promise used to return the applications obtained.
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
   * Obtains the applications that are allowed to access device notifications for the current application. This API uses
   * a promise to return the result.
   *
   * @permission ohos.permission.SUBSCRIBE_NOTIFICATION
   * @returns { Promise<GrantedBundleInfo[]> } Promise used to return the list of applications that are allowed to
   *     access device notifications for the current application.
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
   * Sets the enabling state of device notification access for the specified application. This API uses a promise to 
   * return the result.
   *
   * @permission ohos.permission.NOTIFICATION_CONTROLLER
   * @param { BundleOption } targetBundle - Information about the target application to set. The application must have
   *     the
   *     [ohos.permission.SUBSCRIBE_NOTIFICATION](docroot://security/AccessToken/restricted-permissions.md#ohospermissionsubscribe_notification)
   *     permission and implement
   *     [NotificationSubscriberExtensionAbility]{@link @ohos.application.NotificationSubscriberExtensionAbility:NotificationSubscriberExtensionAbility};
   *     otherwise, error code 1600022 is returned.
   * @param { BundleOption[] } enabledBundles - Authorized applications.
   * @param { boolean } enabled - Whether the device notification access for the specified application is enabled. The
   *     value **true** indicates that this functionality is enabled, and **false** indicates the opposite.
   * @returns { Promise<void> } Promise that returns no value.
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
   * Queries the icons of apps whose switch is turned on in the list of obtained local notifications in this app.
   * This API uses a promise to return the result.
   *
   * @permission ohos.permission.SUBSCRIBE_NOTIFICATION
   * @param { string } bundleName - Bundle name.
   * @returns { Promise<image.PixelMap> } Promise used to return the application icon.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 1600001 - Internal error. Possible cause: 1.IPC communication failed.
   *     2.Memory operation error. 3.Failed to obtain or decode the application icon.
   * @throws { BusinessError } 1600003 - Failed to connect to the service.
   * @throws { BusinessError } 1600022 - The specified bundle is invalid. Possible cause: 1.The application is not in the list.
   *     2.The application is disabled.
   * @syscap SystemCapability.Notification.Notification
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function getUserGrantedBundleIcon(bundleName: string): Promise<image.PixelMap>;

  /**
   * Disables the switch status of a specified app in the list of obtained local notifications in this app.
   * This API uses a promise to return the result.
   *
   * @permission ohos.permission.SUBSCRIBE_NOTIFICATION
   * @param { GrantedBundleInfo } bundle - Describes the bundle information of the authorized application.
   * @returns { Promise<void> } Promise that returns no value.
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
   *     Obtains the list of apps for which the **Allow access to notifications on this device** switch is turned on.
   */
  function disableUserGrantedByBundle(bundle: GrantedBundleInfo): Promise<void>;

  /**
   * Describes the type that enables notification extension subscription.
   *
   * @syscap SystemCapability.Notification.Notification
   * @since 22 dynamic
   * @since 23 static
   */
  export enum SubscribeType {
    /**
     * Bluetooth.
     *
     * @syscap SystemCapability.Notification.Notification
     * @since 22 dynamic
     * @since 23 static
     */
    BLUETOOTH = 0
  }

  /**
   * Describes the bundle information of an application.
   *
   * @syscap SystemCapability.Notification.Notification
   * @since 22 dynamic
   * @since 23 static
   */
  export type BundleOption = _BundleOption;

  /**
   * Describes the bundle information of the authorized application.
   *
   * @syscap SystemCapability.Notification.Notification
   * @since 22 dynamic
   * @since 23 static
   */
  export type GrantedBundleInfo = _GrantedBundleInfo;

  /**
   * Describes the user authorization settings.
   *
   * @syscap SystemCapability.Notification.Notification
   * @stagemodelonly
   * @since 26.0.0 dynamic&static
   */
  export type UserGrantSetting = _UserGrantSetting;

  /**
   * Describes the information about the notification extension subscription.
   *
   * @syscap SystemCapability.Notification.Notification
   * @since 22 dynamic
   * @since 23 static
   */
  export type NotificationExtensionSubscriptionInfo = _NotificationExtensionSubscriptionInfo;

  /**
   * Defines the notification information in the 
   * [onReceiveMessage]{@link @ohos.application.NotificationSubscriberExtensionAbility:NotificationSubscriberExtensionAbility#onReceiveMessage}
   * callback of the 
   * [notification subscription](docroot://notification/notification-glossary.md#notification-subscription) extension 
   * ability.
   *
   * @syscap SystemCapability.Notification.Notification
   * @since 22 dynamic
   * @since 23 static
   */
  export type NotificationInfo = _NotificationInfo;
}

export default notificationExtensionSubscription;