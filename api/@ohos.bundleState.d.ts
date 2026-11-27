/*
 * Copyright (c) 2022-2026  Huawei Device Co., Ltd.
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
 * This module provides APIs for collecting statistics on device usage.
 * 
 * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
 * @since 7 dynamiconly
 * @deprecated since 9
 */
declare namespace bundleState {
  /**
   * Provides the usage duration information of an application.
   *
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @since 7 dynamiconly
   * @deprecated since 9
   */
  interface BundleStateInfo {
    /**
     * User ID.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    id: number;
    /**
     * Total time that the application runs in the foreground, in milliseconds.
     * <br> Unit:ms
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    abilityInFgTotalTime?: number;
    /**
     * Last time when the application was used, in milliseconds.
     * <br> Unit:ms
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    abilityPrevAccessTime?: number;
    /**
     * Last time when the application was visible in the foreground, in milliseconds.
     * <br> Unit:ms
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    abilityPrevSeenTime?: number;
    /**
     * Total time that the application is visible in the foreground, in milliseconds.
     * <br> Unit:ms
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    abilitySeenTotalTime?: number;
    /**
     * Bundle name of the application.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    bundleName?: string;
    /**
     * Total time that the application accesses the foreground, in milliseconds.
     * <br> Unit:ms
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    fgAbilityAccessTotalTime?: number;
    /**
     * Last time when the application accessed the foreground, in milliseconds.
     * <br> Unit:ms
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    fgAbilityPrevAccessTime?: number;
    /**
     * Time logged in the first application usage record in the **BundleActiveInfo** object, in milliseconds.
     * <br> Unit:ms
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    infosBeginTime?: number;
    /**
     * Time logged in the last application usage record in the **BundleActiveInfo** object, in milliseconds.
     * <br> Unit:ms
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    infosEndTime?: number;

    /**
     * Merges the device usage statistics of applications with the same bundle name.
     *
     * @param { BundleStateInfo } toMerge Device usage statistics to merge.
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    merge(toMerge: BundleStateInfo): void;
  }

  /**
   * Provides information about an application event.
   *
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @since 7 dynamiconly
   * @deprecated since 9
   */
  interface BundleActiveState {
    /**
     * Group of the application by usage priority.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    appUsagePriorityGroup?: number;
    /**
     * Bundle name of the application.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    bundleName?: string;
    /**
     * Shortcut ID.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    indexOfLink?: string;
    /**
     * Class name.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    nameOfClass?: string;
    /**
     * Timestamp when the application event occurs, in milliseconds.
     * <br> Unit:ms
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    stateOccurredTime?: number;
    /**
     * Application event type.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    stateType?: number;
  }

  /**
   * Checks whether the application specified by **bundleName** is in the idle state. A third-party application can only
   * check the idle state of itself. A system application can check the idle state of other applications only when it is
   * granted with the ohos.permission.BUNDLE_ACTIVE_INFO permission. This API uses an asynchronous callback to return 
   * the result.
   *
   * @param { string } bundleName - Bundle name of an application.
   * @param { AsyncCallback<boolean> } callback - Callback used to return the result. If the specified **bundleName** is
   *     valid, the idle state of the application is returned; otherwise, **null** is returned.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
   * @since 7 dynamiconly
   * @deprecated since 9
   */
  function isIdleState(bundleName: string, callback: AsyncCallback<boolean>): void;

  /**
   * Checks whether the application specified by **bundleName** is in the idle state. A third-party application can only
   * check the idle state of itself. A system application can check the idle state of other applications only when it is
   * granted with the ohos.permission.BUNDLE_ACTIVE_INFO permission. This API uses a promise to return the result.
   *
   * @param { string } bundleName - Bundle name of an application.
   * @returns { Promise<boolean> } Promise used to return the result. If the specified **bundleName** is valid, the idle
   *     state of the application is returned; otherwise, **null** is returned.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
   * @since 7 dynamiconly
   * @deprecated since 9
   */
  function isIdleState(bundleName: string): Promise<boolean>;

  /**
   * Queries the priority group of this application. This API uses an asynchronous callback to return the result.
   *
   * @param { AsyncCallback<number> } callback - Callback used to return the queried application group.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
   * @since 7 dynamiconly
   * @deprecated since 9
   */
  function queryAppUsagePriorityGroup(callback: AsyncCallback<number>): void;

  /**
   * Queries the priority group of this application. This API uses a promise to return the result.
   *
   * @returns { Promise<number> } Promise used to return the priority group.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
   * @since 7 dynamiconly
   * @deprecated since 9
   */
  function queryAppUsagePriorityGroup(): Promise<number>;

  /**
   * Provides the usage duration information of an application.
   *
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @since 7 dynamiconly
   * @deprecated since 9
   */
  interface BundleActiveInfoResponse {
    /**
     * Usage duration information by application.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    [key: string]: BundleStateInfo;
  }

  /**
   * Queries the application usage duration statistics based on the specified start time and end time.
   * This API uses an asynchronous callback to return the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { number } begin Start time, in milliseconds.
   *     <br> Unit:ms
   * @param { number } end End time, in milliseconds.
   *     <br> Unit:ms
   * @param { AsyncCallback<BundleActiveInfoResponse> } callback - Callback used to return the application usage duration statistics.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 7 dynamiconly
   * @deprecated since 9
   */
  function queryBundleStateInfos(begin: number, end: number, callback: AsyncCallback<BundleActiveInfoResponse>): void;

  /**
   * Queries the application usage duration statistics based on the specified start time and end time.
   * This API uses a promise to return the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { number } begin Start time, in milliseconds.
   *     <br> Unit:ms
   * @param { number } end End time, in milliseconds.
   *     <br> Unit:ms
   * @returns { Promise<BundleActiveInfoResponse> } Promise used to return the result. return the application usage duration statistics.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 7 dynamiconly
   * @deprecated since 9
   */
  function queryBundleStateInfos(begin: number, end: number): Promise<BundleActiveInfoResponse>;

  /**
   * Enumerates the interval types for querying the application usage duration.
   *
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @since 7 dynamiconly
   * @deprecated since 9
   */
  export enum IntervalType {
    /**
     * The system obtains the application usage duration statistics in the specified time frame at
     * the interval the system deems appropriate.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    BY_OPTIMIZED = 0,

    /**
     * The system queries the application usage duration statistics in the specified time frame on
     * a daily basis.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    BY_DAILY = 1,

    /**
     * The system queries the application usage duration statistics in the specified time frame on
     * a weekly basis.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    BY_WEEKLY = 2,

    /**
     * The system queries the application usage duration statistics in the specified time frame on
     * a monthly basis.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    BY_MONTHLY = 3,

    /**
     * The system queries the application usage duration statistics in the specified time frame on
     * an annual basis.
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    BY_ANNUALLY = 4
  }

  /**
   * Queries the application usage duration statistics in the specified time frame at the specified
   * interval (daily, weekly, monthly, or annually). This API uses an asynchronous callback to return
   * the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { IntervalType } byInterval Type of information to be queried.
   * @param { number } begin Start time, in milliseconds.
   *     <br> Unit:ms
   * @param { number } end End time, in milliseconds.
   *     <br> Unit:ms
   * @param { AsyncCallback<Array<BundleStateInfo>> } callback - Callback used to return the application usage duration statistics.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 7 dynamiconly
   * @deprecated since 9
   */
  function queryBundleStateInfoByInterval(
    byInterval: IntervalType,
    begin: number,
    end: number,
    callback: AsyncCallback<Array<BundleStateInfo>>
  ): void;

  /**
   * Queries the application usage duration statistics in the specified time frame at the specified
   * interval (daily, weekly, monthly, or annually). This API uses a promise to return the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { IntervalType } byInterval Type of information to be queried.
   * @param { number } begin Start time, in milliseconds.
   *     <br> Unit:ms
   * @param { number } end End time, in milliseconds.
   *     <br> Unit:ms
   * @returns { Promise<Array<BundleStateInfo>> } Promise used to return the result. return the application usage duration statistics.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 7 dynamiconly
   * @deprecated since 9
   */
  function queryBundleStateInfoByInterval(
    byInterval: IntervalType,
    begin: number,
    end: number
  ): Promise<Array<BundleStateInfo>>;

  /**
   * Queries events of all applications based on the specified start time and end time. This API uses
   * an asynchronous callback to return the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { number } begin Start time, in milliseconds.
   *     <br> Unit:ms
   * @param { number } end End time, in milliseconds.
   *     <br> Unit:ms
   * @param { AsyncCallback<Array<BundleActiveState>> } callback - Callback used to return the events obtained.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 7 dynamiconly
   * @deprecated since 9
   */
  function queryBundleActiveStates(begin: number, end: number, callback: AsyncCallback<Array<BundleActiveState>>): void;

  /**
   * Queries events of all applications based on the specified start time and end time. This API uses
   * a promise to return the result.
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { number } begin Start time, in milliseconds.
   *     <br> Unit:ms
   * @param { number } end End time, in milliseconds.
   *     <br> Unit:ms
   * @returns { Promise<Array<BundleActiveState>> } Promise used to return the result. return the events obtained.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 7 dynamiconly
   * @deprecated since 9
   */
  function queryBundleActiveStates(begin: number, end: number): Promise<Array<BundleActiveState>>;

  /**
   * Queries events of this application based on the specified start time and end time. This API uses
   * an asynchronous callback to return the result.
   *
   * @param { number } begin Start time, in milliseconds.
   *     <br> Unit:ms
   * @param { number } end End time, in milliseconds.
   *     <br> Unit:ms
   * @param { AsyncCallback<Array<BundleActiveState>> } callback - Callback used to return the events.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @since 7 dynamiconly
   * @deprecated since 9
   */
  function queryCurrentBundleActiveStates(
    begin: number,
    end: number,
    callback: AsyncCallback<Array<BundleActiveState>>
  ): void;

  /**
   * Queries events of this application based on the specified start time and end time. This API uses
   * a promise to return the result.
   *
   * @param { number } begin Start time, in milliseconds.
   *     <br> Unit:ms
   * @param { number } end End time, in milliseconds.
   *     <br> Unit:ms
   * @returns { Promise<Array<BundleActiveState>> } Promise used to return the events.
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @since 7 dynamiconly
   * @deprecated since 9
   */
  function queryCurrentBundleActiveStates(begin: number, end: number): Promise<Array<BundleActiveState>>;
}

export default bundleState;
