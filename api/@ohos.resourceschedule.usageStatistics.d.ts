/*
 * Copyright (c) 2023-2026  Huawei Device Co., Ltd.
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
 * @file Device Usage Statistics
 * @kit BackgroundTasksKit
 */

import { AsyncCallback, Callback } from './@ohos.base';

/**
 * The **usageStatistics** module provides APIs for collecting statistics on device usage. For example, you can
 * use the APIs to query whether an application is commonly used and an application's priority group, usage
 * duration, system events (hibernation, wakeup, unlocking, and screen locking), application events (foreground,
 * background, and start and end of continuous tasks), and the number of notifications.
 *
 * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
 * @since 9 dynamic
 * @since 23 static
 */
declare namespace usageStatistics {
  /**
   * Provides the usage duration information of an application.
   *
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  interface BundleStatsInfo {
    /**
     * User ID.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    id: int;

    /**
     * Total time that the application runs in the foreground, in milliseconds.
     * <br> Unit:ms
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    abilityInFgTotalTime?: long;

    /**
     * Last time when the application was used, in milliseconds.
     * <br> Unit:ms
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    abilityPrevAccessTime?: long;

    /**
     * Last time when the application was visible in the foreground, in milliseconds.
     * <br> Unit:ms
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    abilityPrevSeenTime?: long;

    /**
     * Total time that the application is visible in the foreground, in milliseconds.
     * <br> Unit:ms
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    abilitySeenTotalTime?: long;

    /**
     * Bundle name of the application.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    bundleName?: string;

    /**
     * Total time that the application accesses the foreground, in milliseconds.
     * <br> Unit:ms
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    fgAbilityAccessTotalTime?: long;

    /**
     * Last time when the application accessed the foreground, in milliseconds.
     * <br> Unit:ms
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    fgAbilityPrevAccessTime?: long;

    /**
     * Time logged in the first application usage record in the **BundleActiveInfo** object,
     * in milliseconds.
     * <br> Unit:ms
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    infosBeginTime?: long;

    /**
     * Time logged in the last application usage record in the **BundleActiveInfo** object,
     * in milliseconds.
     * <br> Unit:ms
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    infosEndTime?: long;

    /**
     * Application index.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 15 dynamic
     * @since 23 static
     */
    appIndex?: int;
  }

  /**
   * Defines the information about the usage record of FA widgets.
   *
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  interface HapFormInfo {
    /**
     * Widget name.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    formName: string;

    /**
     * Widget dimensions.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    formDimension: int;

    /**
     * Widget ID.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    formId: long;

    /**
     * Last time when the widget was clicked, in milliseconds.
     * <br> Unit:ms
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    formLastUsedTime: long;

    /**
     * Number of clicks on the widget.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    count: int;
  }

  /**
   * Defines the information about the usage record in the FA model.
   *
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  interface HapModuleInfo {
    /**
     * Device ID.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    deviceId?: string;

    /**
     * Bundle name.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    bundleName: string;

    /**
     * Name of the module to which the FA belongs.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    moduleName: string;

    /**
     * **MainAbility** name of the FA.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    abilityName?: string;

    /**
     * Application label ID of the FA.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    appLabelId?: long;

    /**
     * Label ID of the module to which the FA belongs.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    labelId?: long;

    /**
     * Description ID of the application to which the FA belongs.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    descriptionId?: long;

    /**
     * **MainAbility** label ID of the FA.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    abilityLableId?: long;

    /**
     * **MainAbility** description ID of the FA.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    abilityDescriptionId?: long;

    /**
     * **MainAbility** icon ID of the FA.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    abilityIconId?: long;

    /**
     * Number of FA startup times.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    launchedCount: int;

    /**
     * Last time when the FA was used, in milliseconds.
     * <br> Unit:ms
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    lastModuleUsedTime: long;

    /**
     * Array of widget usage records in the FA.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    formRecords: Array<HapFormInfo>;
  }

  /**
   * Provides statistics about notifications and system events.
   *
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  interface DeviceEventStats {
    /**
     * Bundle name of the notification sending application or system event name.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    name: string;

    /**
     * Type of the notification or system event.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    eventId: int;

    /**
     * Number of application notifications or system event triggering times.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    count: int;
  }

  /**
   * Provides information about an application event.
   *
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  interface BundleEvents {
    /**
     * Group of the application by usage priority.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    appGroup?: int;

    /**
     * Bundle name of the application.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    bundleName?: string;

    /**
     * Shortcut ID.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    indexOfLink?: string;

    /**
     * Class name.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    nameOfClass?: string;

    /**
     * Timestamp when the application event occurs, in milliseconds.
     * <br> Unit:ms
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    eventOccurredTime?: long;

    /**
     * Application event type.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    eventId?: int;
  }

  /**
   * Provides the application group changes returned through a callback.
   *
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  interface AppGroupCallbackInfo {
    /**
     * Application group before the change.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    appOldGroup: int;

    /**
     * Application group after the change.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    appNewGroup: int;

    /**
     * User ID.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    userId: int;

    /**
     * Reason for the group change.<br>- 256 (default): A record is initially created.<br>- 512: An exception occurs
     * when the priority group is calculated.<br>- 768: The usage duration changes.<br>- 1024: Another application
     * forcibly sets a priority group for the current application.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    changeReason: long;

    /**
     * Bundle name.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    bundleName: string;
  }

  /**
   * Checks whether an application is commonly used (with the value of **GroupType** being less than or equal to 30).
   * This API uses an asynchronous callback to return the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { string } bundleName - Bundle name of the application.
   * @param { AsyncCallback<boolean> } callback - Callback used to return the result.<br>If the application is
   *     commonly used, **true** is returned. If the application is not commonly used or **bundleName** is invalid,
   *     **false** is returned.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  function isIdleState(bundleName: string, callback: AsyncCallback<boolean>): void;

  /**
   * Checks whether an application is commonly used (with the value of **GroupType** being less than or equal to 30).
   * This API uses a promise to return the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { string } bundleName - Bundle name of the application.
   * @returns { Promise<boolean> } Promise used to return the result.<br>If the application is commonly used, **true**
   *     is returned. If the application is not commonly used or **bundleName** is invalid, **false** is returned.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  function isIdleState(bundleName: string): Promise<boolean>;

  /**
   * Checks whether an application is commonly used (with the value of **GroupType** being less than or equal to 30).
   * This API returns the result synchronously.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { string } bundleName - Bundle name of the application.
   * @returns { boolean } If the application is commonly used, **true** is returned. If the application is not
   *     commonly used or **bundleName** is invalid, **false** is returned.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
   * @systemapi Hide this for inner system use.
   * @since 10 dynamic
   * @since 23 static
   */
  function isIdleStateSync(bundleName: string): boolean;

  /**
   * Queries the priority group of this application. This API uses an asynchronous callback to return the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { AsyncCallback<int> } callback - Callback used to return the priority group. A smaller value indicates
   *     a higher priority.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000005 - Application is not installed.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @throws { BusinessError } 10100002 - Failed to get the application group information.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  function queryAppGroup(callback: AsyncCallback<int>): void;

  /**
   * Queries the priority group of this application. This API uses a promise to return the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @returns { Promise<int> } Promise used to return the priority group. A smaller value indicates a higher priority.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000005 - Application is not installed.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @throws { BusinessError } 10100002 - Failed to get the application group information.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  function queryAppGroup(): Promise<int>;

  /**
   * Queries the priority group of this application. This API returns the result synchronously.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @returns { int } Priority group. A smaller value indicates a higher priority.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000005 - Application is not installed.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @throws { BusinessError } 10100002 - Failed to get the application group information.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
   * @systemapi Hide this for inner system use.
   * @since 10 dynamic
   * @since 23 static
   */
  function queryAppGroupSync(): int;

  /**
   * Queries the priority group of the application specified by **bundleName**. This API uses an asynchronous callback
   * to return the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { string } bundleName - Bundle name of the application.
   * @param { AsyncCallback<int> } callback - Callback used to return the priority group. A smaller value indicates
   *     a higher priority.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000005 - Application is not installed.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @throws { BusinessError } 10100002 - Failed to get the application group information.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  function queryAppGroup(bundleName: string, callback: AsyncCallback<int>): void;

  /**
   * Queries the priority group of the application specified by **bundleName**. This API uses a promise to return
   * the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { string } bundleName - Bundle name of the application.
   * @returns { Promise<int> } Promise used to return the priority group. A smaller value indicates a higher priority.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000005 - Application is not installed.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @throws { BusinessError } 10100002 - Failed to get the application group information.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  function queryAppGroup(bundleName: string): Promise<int>;

  /**
   * Queries the priority group of the application specified by **bundleName**. This API returns the result
   * synchronously.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { string } bundleName - Bundle name of the application.
   * @returns { int } Priority group. A smaller value indicates a higher priority.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000005 - Application is not installed.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @throws { BusinessError } 10100002 - Failed to get the application group information.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
   * @systemapi Hide this for inner system use.
   * @since 10 dynamic
   * @since 23 static
   */
  function queryAppGroupSync(bundleName: string): int;

  /**
   * Provides the usage duration information of an application.
   *
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  type BundleStatsMap = Record<string, BundleStatsInfo>;

  /**
   * Queries the application usage duration statistics based on the specified start time and end time, with the
   * minimum granularity of a day. This API uses an asynchronous callback to return the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { long } begin - Start time, in milliseconds.
   *     <br> Unit:ms
   * @param { long } end - End time, in milliseconds.
   *     <br> Unit:ms
   * @param { AsyncCallback<BundleStatsMap> } callback - Callback used to return the application usage duration
   *     statistics.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @throws { BusinessError } 10000007 - Failed to get the system time.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  function queryBundleStatsInfos(begin: long, end: long, callback: AsyncCallback<BundleStatsMap>): void;

  /**
   * Queries the application usage duration statistics based on the specified start time and end time, with the
   * minimum granularity of a day. This API uses a promise to return the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { long } begin - Start time, in milliseconds.
   *     <br> Unit:ms
   * @param { long } end - End time, in milliseconds.
   *     <br> Unit:ms
   * @returns { Promise<BundleStatsMap> } Promise used to return the application usage duration statistics.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @throws { BusinessError } 10000007 - Failed to get the system time.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  function queryBundleStatsInfos(begin: long, end: long): Promise<BundleStatsMap>;

  /**
   * Provides the detailed usage information of an application (including application clones).
   *
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 15 dynamic
   * @since 23 static
   */
  type AppStatsMap = Record<string, Array<BundleStatsInfo>>;

  /**
   * Queries the usage duration of an application (including cloned applications) based on the specified start time
   * and end time, with the minimum granularity of a day. This API uses a promise to return the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { long } begin - Start time, in milliseconds.
   *     <br> Unit:ms
   * @param { long } end - End time, in milliseconds.
   *     <br> Unit:ms
   * @returns { Promise<AppStatsMap> } Promise used to return the application usage details in a specified period.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @throws { BusinessError } 10000007 - Failed to get the system time.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 15 dynamic
   * @since 23 static
   */
  function queryAppStatsInfos(begin: long, end: long): Promise<AppStatsMap>;

  /**
   * Queries application usage details based on the specified bundle name and application index. The minimum
   * granularity is day. This API uses a promise to return the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { Record<string, Array<long>> } appInfo - The parameter is in the map structure. The key is the bundle
   *     name, and the value is the index of the queried application. Multiple indexes can be transferred through
   *     the array.
   * @returns { Promise<AppStatsMap> } Promise used to return the detailed information about the application with
   *     the specified bundle name and index.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @throws { BusinessError } 10000007 - Failed to get the system time.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 15 dynamic
   * @since 23 static
   */
  function queryLastUseTime(appInfo: Record<string, Array<long>>): Promise<AppStatsMap>;

  /**
   * Enumerates the interval types for querying the application usage duration.
   *
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  export enum IntervalType {
    /**
     * The system queries the application usage duration statistics in the specified time frame at the interval the
     * system deems appropriate.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    BY_OPTIMIZED = 0,

    /**
     * The system queries the application usage duration statistics in the specified time frame on a daily basis.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    BY_DAILY = 1,

    /**
     * The system queries the application usage duration statistics in the specified time frame on a weekly basis.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    BY_WEEKLY = 2,

    /**
     * The system queries the application usage duration statistics in the specified time frame on a monthly basis.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    BY_MONTHLY = 3,

    /**
     * The system queries the application usage duration statistics in the specified time frame on an annual basis.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    BY_ANNUALLY = 4
  }

  /**
   * Queries the application usage duration statistics in the specified time frame at the specified interval (daily,
   * weekly, monthly, or annually). This API uses an asynchronous callback to return the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { IntervalType } byInterval - Type of information to be queried.
   * @param { long } begin - Start time, in milliseconds.
   *     <br> Unit:ms
   * @param { long } end - End time, in milliseconds.
   *     <br> Unit:ms
   * @param { AsyncCallback<Array<BundleStatsInfo>> } callback - Callback used to return the application usage
   *     duration statistics.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @throws { BusinessError } 10000007 - Failed to get the system time.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  function queryBundleStatsInfoByInterval(
    byInterval: IntervalType,
    begin: long,
    end: long,
    callback: AsyncCallback<Array<BundleStatsInfo>>
  ): void;

  /**
   * Queries the application usage duration statistics in the specified time frame at the specified interval (daily,
   * weekly, monthly, or annually). This API uses a promise to return the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { IntervalType } byInterval - Type of information to be queried.
   * @param { long } begin - Start time, in milliseconds.
   *     <br> Unit:ms
   * @param { long } end - End time, in milliseconds.
   *     <br> Unit:ms
   * @returns { Promise<Array<BundleStatsInfo>> } Promise used to return the application usage duration statistics.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @throws { BusinessError } 10000007 - Failed to get the system time.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  function queryBundleStatsInfoByInterval(
    byInterval: IntervalType,
    begin: long,
    end: long
  ): Promise<Array<BundleStatsInfo>>;

  /**
   * Queries events of all applications based on the specified start time and end time. This API uses an asynchronous
   * callback to return the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { long } begin - Start time, in milliseconds.
   *     <br> Unit:ms
   * @param { long } end - End time, in milliseconds.
   *     <br> Unit:ms
   * @param { AsyncCallback<Array<BundleEvents>> } callback - Callback used to return the events.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @throws { BusinessError } 10000007 - Failed to get the system time.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  function queryBundleEvents(begin: long, end: long, callback: AsyncCallback<Array<BundleEvents>>): void;

  /**
   * Queries events of all applications based on the specified start time and end time. This API uses a promise to
   * return the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { long } begin - Start time, in milliseconds.
   *     <br> Unit:ms
   * @param { long } end - End time, in milliseconds.
   *     <br> Unit:ms
   * @returns { Promise<Array<BundleEvents>> } Promise used to return the events obtained.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @throws { BusinessError } 10000007 - Failed to get the system time.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  function queryBundleEvents(begin: long, end: long): Promise<Array<BundleEvents>>;

  /**
   * Queries events of all applications in a specified period based on the specified start time, end time, and
   * maximum number of events to be returned. If the number of events is greater than the value of **maxNum**, the
   * events are sorted in descending order of occurrence time and the first **maxNum** events are returned. Otherwise,
   * all events are returned. This API uses a promise to return the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { long } begin - Start time.<br>Unit: ms
   * @param { long } end - End time.<br>Unit: ms
   * @param { int } maxNum - Number of returned events.<br>The value ranges from 1 to 1000.
   * @returns { Promise<Array<BundleEvents>> } Promise used to return the events obtained.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @throws { BusinessError } 10000007 - Failed to get the system time.
   * @throws { BusinessError } 10000008 - Parameter error. Possible cause: 1. Mandatory parameters are left
   *     unspecified;
   *     <br> 2. Incorrect parameters types; 3. Parameter verification failed.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @stagemodelonly
   * @since 26.0.0 dynamic&static
   */
  function queryBundleEvents(begin: long, end: long, maxNum: int): Promise<Array<BundleEvents>>;

  /**
   * Queries events of this application based on the specified start time and end time. This API uses an asynchronous
   * callback to return the result.
   *
   * @param { long } begin - Start time, in milliseconds.
   *     <br> Unit:ms
   * @param { long } end - End time, in milliseconds.
   *     <br> Unit:ms
   * @param { AsyncCallback<Array<BundleEvents>> } callback - Callback used to return the events.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @throws { BusinessError } 10000007 - Failed to get the system time.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  function queryCurrentBundleEvents(begin: long, end: long, callback: AsyncCallback<Array<BundleEvents>>): void;

  /**
   * Queries events of this app based on the specified start time and end time. This API uses a promise to return
   * the result.
   *
   * @param { long } begin - Start time, in milliseconds.
   *     <br> Unit:ms
   * @param { long } end - End time, in milliseconds.
   *     <br> Unit:ms
   * @returns { Promise<Array<BundleEvents>> } Promise used to return the events obtained.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @throws { BusinessError } 10000007 - Failed to get the system time.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  function queryCurrentBundleEvents(begin: long, end: long): Promise<Array<BundleEvents>>;

  /**
   * Queries events of all applications in a specified period based on the specified start time, end time, and
   * maximum number of events to be returned. If the number of events is greater than the value of **maxNum**, the
   * events are sorted in descending order of occurrence time and the first **maxNum** events are returned. Otherwise,
   * all events are returned. This API uses a promise to return the result.
   *
   * @param { long } begin - Start time.<br>Unit: ms
   * @param { long } end - End time.<br>Unit: ms
   * @param { int } maxNum - Number of returned events.<br>Value range: 1–1000
   * @returns { Promise<Array<BundleEvents>> } Promise used to return the events obtained.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @throws { BusinessError } 10000007 - Failed to get the system time.
   * @throws { BusinessError } 10000008 - Parameter error. Possible cause: 1. Mandatory parameters are left unspecified;
   *     <br> 2. Incorrect parameters types; 3. Parameter verification failed.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @stagemodelonly
   * @since 26.0.0 dynamic&static
   */
  function queryCurrentBundleEvents(begin: long, end: long, maxNum: int): Promise<Array<BundleEvents>>;

  /**
   * Queries a given number of usage records of different HAP files for each app in the FA model based on **maxNum**.
   * If the HAP file contains FA widgets, the usage records also contain the widget information. This API uses an
   * asynchronous callback to return the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { int } maxNum - Number of usage records, in the range [1, 1000].
   * @param { AsyncCallback<Array<HapModuleInfo>> } callback - Callback used to return the usage records of different
   *     HAP packages of each app in the FA model, with no more than **maxNum** records.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @throws { BusinessError } 10000007 - Failed to get the system time.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  function queryModuleUsageRecords(maxNum: int, callback: AsyncCallback<Array<HapModuleInfo>>): void;

  /**
   * Queries a given number of usage records of different HAP files for each app in the FA model based on **maxNum**.
   * If the HAP file contains FA widgets, the usage records also contain the widget information. This API uses a
   * promise to return the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { int } maxNum - Number of usage records, in the range [1, 1000].
   * @returns { Promise<Array<HapModuleInfo>> } Promise object used to return the usage records of different HAP
   *     packages of each app in the FA model, with no more than **maxNum** records.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @throws { BusinessError } 10000007 - Failed to get the system time.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  function queryModuleUsageRecords(maxNum: int): Promise<Array<HapModuleInfo>>;

  /**
   * Queries the usage records of different HAP files for each app in the FA model (no more than 1000 records). If the
   * HAP file contains FA widgets, the usage records also contain the widget information. This API uses an
   * asynchronous callback to return the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { AsyncCallback<Array<HapModuleInfo>> } callback - Callback used to return the usage records of different
   *     HAP packages of each app in the FA model (no more than 1000 records).
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @throws { BusinessError } 10000007 - Failed to get the system time.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  function queryModuleUsageRecords(callback: AsyncCallback<Array<HapModuleInfo>>): void;

  /**
   * Queries the usage records of different HAP files for each app in the FA model (no more than 1000 records). If the
   * HAP file contains FA widgets, the usage records also contain the widget information. This API uses a promise to
   * return the result.
   *
   * This API uses a promise to return a maximum of 1000 FA usage records sorted by time (most recent first).
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @returns { Promise<Array<HapModuleInfo>> } Promise object. Returns the usage records of different HAP packages of
   *     each application in the FA model (no more than 1000 records).
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @throws { BusinessError } 10000007 - Failed to get the system time.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  function queryModuleUsageRecords(): Promise<Array<HapModuleInfo>>;

  /**
   * Enumerates the application group types.
   *
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  export enum GroupType {
    /**
     * Group of active applications.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    ALIVE_GROUP = 10,

    /**
     * Group of frequently used applications that are not in the active state.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    DAILY_GROUP = 20,

    /**
     * Group of applications that are used periodically but not every day.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    FIXED_GROUP = 30,

    /**
     * Group of rarely used applications.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    RARE_GROUP = 40,

    /**
     * Group of restricted applications.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    LIMITED_GROUP = 50,

    /**
     * Group of applications that have been installed but never run.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    NEVER_GROUP = 60
  }

  /**
   * Sets a new group for the app specified by **bundleName**. This API uses an asynchronous callback to return the
   * result. It can be called only by the current app.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { string } bundleName - Bundle name of the application.
   * @param { GroupType } newGroup - Type of the new group.
   * @param { AsyncCallback<void> } callback - Callback used to return the result.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @throws { BusinessError } 10100001 - Repeated operation on the application group.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  function setAppGroup(bundleName: string, newGroup: GroupType, callback: AsyncCallback<void>): void;

  /**
   * Sets a new group for the application specified by **bundleName**. This API uses a promise to return the result.
   * It can be called only by the current application.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { string } bundleName - Bundle name of the application.
   * @param { GroupType } newGroup - Type of the new group.
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @throws { BusinessError } 10100001 - Repeated operation on the application group.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  function setAppGroup(bundleName: string, newGroup: GroupType): Promise<void>;

  /**
   * Registers a callback for application group changes. When an application group of the user changes, an
   * {@link AppGroupCallbackInfo} instance is returned to all applications that have registered the callback. This
   * API uses an asynchronous callback to return the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { Callback<AppGroupCallbackInfo> } groupCallback - Application group change information.
   * @param { AsyncCallback<void> } callback - Callback used to return the result.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10100001 - Repeated operation on the application group.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  function registerAppGroupCallBack(groupCallback: Callback<AppGroupCallbackInfo>, callback: AsyncCallback<void>): void;

  /**
   * Registers a callback for application group changes. When an application group of the user changes, an
   * {@link AppGroupCallbackInfo} instance is returned to all applications that have registered the callback. This
   * API uses a promise to return the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { Callback<AppGroupCallbackInfo> } groupCallback - Application group change information.
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10100001 - Repeated operation on the application group.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  function registerAppGroupCallBack(groupCallback: Callback<AppGroupCallbackInfo>): Promise<void>;

  /**
   * Unregisters the callback for app group changes. This API uses an asynchronous callback to return the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { AsyncCallback<void> } callback - Callback used to return the result.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10100001 - Repeated operation on the application group.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  function unregisterAppGroupCallBack(callback: AsyncCallback<void>): void;

  /**
   * Unregisters the callback for application group changes. This API uses a promise to return the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10100001 - Repeated operation on the application group.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  function unregisterAppGroupCallBack(): Promise<void>;

  /**
   * Queries statistics about system events (hibernation, wakeup, unlocking, and locking) that occur between the
   * specified start time and end time. This API uses an asynchronous callback to return the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { long } begin - Start time, in milliseconds.
   *     <br> Unit:ms
   * @param { long } end - End time, in milliseconds.
   *     <br> Unit:ms
   * @param { AsyncCallback<Array<DeviceEventStats>> } callback - Callback used to return the statistics about system
   *     events.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @throws { BusinessError } 10000007 - Failed to get the system time.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  function queryDeviceEventStats(begin: long, end: long, callback: AsyncCallback<Array<DeviceEventStats>>): void;

  /**
   * Queries statistics about system events (hibernation, wakeup, unlocking, and locking) that occur between the
   * specified start time and end time. This API uses a promise to return the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { long } begin - Start time, in milliseconds.
   *     <br> Unit:ms
   * @param { long } end - End time, in milliseconds.
   *     <br> Unit:ms
   * @returns { Promise<Array<DeviceEventStats>> } Promise used to return the statistics about system events.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @throws { BusinessError } 10000007 - Failed to get the system time.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  function queryDeviceEventStats(begin: long, end: long): Promise<Array<DeviceEventStats>>;

  /**
   * Queries the number of notifications from all applications based on the specified start time and end time. This
   * API uses an asynchronous callback to return the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { long } begin - Start time, in milliseconds.
   *     <br> Unit:ms
   * @param { long } end - End time, in milliseconds.
   *     <br> Unit:ms
   * @param { AsyncCallback<Array<DeviceEventStats>> } callback - Callback used to return the number of
   *     notifications.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @throws { BusinessError } 10000007 - Failed to get the system time.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  function queryNotificationEventStats(
    begin: long,
    end: long,
    callback: AsyncCallback<Array<DeviceEventStats>>
  ): void;

  /**
   * Queries the number of notifications from all applications based on the specified start time and end time. This
   * API uses a promise to return the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { long } begin - Start time, in milliseconds.
   *     <br> Unit:ms
   * @param { long } end - End time, in milliseconds.
   *     <br> Unit:ms
   * @returns { Promise<Array<DeviceEventStats>> } Promise used to return the number of notifications.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Failed to call the API due to limited device capabilities.
   * @throws { BusinessError } 10000001 - Memory operation failed.
   * @throws { BusinessError } 10000002 - Failed to write data into parcel. Possible reasons: 1. Invalid parameters;
   *     <br> 2. Failed to apply for memory.
   * @throws { BusinessError } 10000003 - Failed to get system ability manager.
   * @throws { BusinessError } 10000004 - Failed to access the device usage service.
   * @throws { BusinessError } 10000006 - Failed to get the application information.
   * @throws { BusinessError } 10000007 - Failed to get the system time.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  function queryNotificationEventStats(begin: long, end: long): Promise<Array<DeviceEventStats>>;
}

export default usageStatistics;
