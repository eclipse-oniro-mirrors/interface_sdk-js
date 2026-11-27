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
 * @file 设备使用信息统计
 * @kit BackgroundTasksKit
 */

import { AsyncCallback, Callback } from './@ohos.base';

/**
 * 本模块提供设备使用信息统计能力。
 * 
 * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
 * @since 7 dynamiconly
 * @deprecated since 9
 */
declare namespace bundleState {
  /**
   * 提供应用使用时长的具体信息。
   *
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @since 7 dynamiconly
   * @deprecated since 9
   */
  interface BundleStateInfo {
    /**
     * 用户id。
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    id: number;
    /**
     * 应用在前台使用的总时间，单位：ms。
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    abilityInFgTotalTime?: number;
    /**
     * 应用最后一次使用的时间，单位：ms。
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    abilityPrevAccessTime?: number;
    /**
     * 应用最后一次在前台可见的时间，单位：ms。
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    abilityPrevSeenTime?: number;
    /**
     * 应用在前台可见的总时间，单位：ms。
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    abilitySeenTotalTime?: number;
    /**
     * 应用包名。
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    bundleName?: string;
    /**
     * 应用访问前台的总时间，单位：ms。
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    fgAbilityAccessTotalTime?: number;
    /**
     * 应用最后一次访问前台的时间，单位：ms。
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    fgAbilityPrevAccessTime?: number;
    /**
     * BundleActiveInfo对象中第一条应用使用统计的记录时间，单位：ms。
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    infosBeginTime?: number;
    /**
     * BundleActiveInfo对象中最后一条应用使用统计的记录时间，单位：ms。
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    infosEndTime?: number;

    /**
     * 合并相同包名的应用使用信息。
     *
     * @param { BundleStateInfo } toMerge 相同包名的应用使用统计信息。
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    merge(toMerge: BundleStateInfo): void;
  }

  /**
   * 提供应用事件的具体信息。
   *
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @since 7 dynamiconly
   * @deprecated since 9
   */
  interface BundleActiveState {
    /**
     * 应用程序的使用优先级组。
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    appUsagePriorityGroup?: number;
    /**
     * 应用包名。
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    bundleName?: string;
    /**
     * 快捷方式id。
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    indexOfLink?: string;
    /**
     * 类名。
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    nameOfClass?: string;
    /**
     * 应用事件发生的时间戳，单位：ms。
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    stateOccurredTime?: number;
    /**
     * 应用事件类型。
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    stateType?: number;
  }

  /**
   * 判断指定bundleName的应用当前是否是空闲状态，三方应用只能查询自身的空闲状态。系统应用支持查询其他应用的空闲状态，查询前需要申请权限ohos.permission.BUNDLE_ACTIVE_INFO。使用Callback
   * 异步回调。
   *
   * @param { string } bundleName - 应用的bundleName。
   * @param { AsyncCallback<boolean> } callback - 指定的callback回调方法。如果指定的bundleName有效，则返回指定bundleName的应用当前是否是空闲状态；否则返回null。
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
   * @since 7 dynamiconly
   * @deprecated since 9
   */
  function isIdleState(bundleName: string, callback: AsyncCallback<boolean>): void;

  /**
   * 判断指定bundleName的应用当前是否是空闲状态，三方应用只能查询自身的空闲状态。系统应用支持查询其他应用的空闲状态，查询前需要申请权限ohos.permission.BUNDLE_ACTIVE_INFO，使用Promise异
   * 步回调。
   *
   * @param { string } bundleName - 应用的bundleName。
   * @returns { Promise<boolean> } 指定的Promise回调方法。如果指定的bundleName有效，则返回指定bundleName的应用当前是否是空闲状态；否则返回null。
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
   * @since 7 dynamiconly
   * @deprecated since 9
   */
  function isIdleState(bundleName: string): Promise<boolean>;

  /**
   * 查询当前应用的优先级分组。使用callback异步回调。
   *
   * @param { AsyncCallback<number> } callback - Callback回调方法。返回查询的应用分组。
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
   * @since 7 dynamiconly
   * @deprecated since 9
   */
  function queryAppUsagePriorityGroup(callback: AsyncCallback<number>): void;

  /**
   * 查询当前应用的优先级分组。使用Promise异步回调。
   *
   * @returns { Promise<number> } Promise回调方法。返回查询的应用分组结果。
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.AppGroup
   * @since 7 dynamiconly
   * @deprecated since 9
   */
  function queryAppUsagePriorityGroup(): Promise<number>;

  /**
   * 提供应用使用时长的具体信息。
   *
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @since 7 dynamiconly
   * @deprecated since 9
   */
  interface BundleActiveInfoResponse {
    /**
     * 不同应用的使用时长统计信息。
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    [key: string]: BundleStateInfo;
  }

  /**
   * 通过指定起始和结束时间查询应用使用时长统计信息，使用Callback形式返回。
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { number } begin 起始时间，单位：ms。
   * @param { number } end 结束时间，单位：ms。
   * @param { AsyncCallback<BundleActiveInfoResponse> } callback - 指定的callback回调方法。返回指定起始和结束时间内应用使用时长统计信息。
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 7 dynamiconly
   * @deprecated since 9
   */
  function queryBundleStateInfos(begin: number, end: number, callback: AsyncCallback<BundleActiveInfoResponse>): void;

  /**
   * 通过指定起始和结束时间查询应用使用时长统计信息，使用Promise形式返回。
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { number } begin 起始时间，单位：ms。
   * @param { number } end 结束时间，单位：ms。
   * @returns { Promise<BundleActiveInfoResponse> } 指定的Promise回调方法。返回指定起始和结束时间内应用使用时长统计信息。
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 7 dynamiconly
   * @deprecated since 9
   */
  function queryBundleStateInfos(begin: number, end: number): Promise<BundleActiveInfoResponse>;

  /**
   * 提供应用使用时长的查询类型。
   *
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @since 7 dynamiconly
   * @deprecated since 9
   */
  export enum IntervalType {
    /**
     * 表示系统自行判断最合适的查询类型（天、周、月、年）去查询指定时间段间隔的应用使用时长信息。
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    BY_OPTIMIZED = 0,

    /**
     * 表示系统按照天去查询指定时间段间隔的应用使用时长信息。
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    BY_DAILY = 1,

    /**
     * 表示系统按照周去查询指定时间段间隔的应用使用时长信息。
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    BY_WEEKLY = 2,

    /**
     * 表示系统按照月去查询指定时间段间隔的应用使用时长信息。
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    BY_MONTHLY = 3,

    /**
     * 表示系统按照年去查询指定时间段间隔的应用使用时长信息。
     *
     * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
     * @since 7 dynamiconly
     * @deprecated since 9
     */
    BY_ANNUALLY = 4
  }

  /**
   * 通过指定时间段间隔（天、周、月、年）查询应用使用时长统计信息，使用Callback形式返回。
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { IntervalType } byInterval 查询类型。
   * @param { number } begin 起始时间，单位：ms。
   * @param { number } end 结束时间，单位：ms。
   * @param { AsyncCallback<Array<BundleStateInfo>> } callback - 指定的callback回调方法。返回指定时间段间隔（天、周、月、年）查询应用使用时长统计信息。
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
   * 通过指定时间段间隔（天、周、月、年）查询应用使用时长统计信息，使用Promise形式返回。
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { IntervalType } byInterval 查询类型。
   * @param { number } begin 起始时间，单位：ms。
   * @param { number } end 结束时间，单位：ms。
   * @returns { Promise<Array<BundleStateInfo>> } 指定的Promise回调方法。返回指定时间段间隔（天、周、月、年）查询应用使用时长统计信息。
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
   * 通过指定起始和结束时间查询所有应用的事件集合，使用Callback形式返回。
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { number } begin 起始时间，单位：ms。
   * @param { number } end 结束时间，单位：ms。
   * @param { AsyncCallback<Array<BundleActiveState>> } callback - 指定的callback回调方法。返回指定起始和结束时间查询所有应用的事件集合。
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 7 dynamiconly
   * @deprecated since 9
   */
  function queryBundleActiveStates(begin: number, end: number, callback: AsyncCallback<Array<BundleActiveState>>): void;

  /**
   * 通过指定起始和结束时间查询所有应用的事件集合，使用Promise形式返回。
   *
   * @permission ohos.permission.BUNDLE_ACTIVE_INFO
   * @param { number } begin 起始时间，单位：ms。
   * @param { number } end 结束时间，单位：ms。
   * @returns { Promise<Array<BundleActiveState>> } 指定的Promise回调方法。返回指定起始和结束时间查询所有应用的事件集合。
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @systemapi Hide this for inner system use.
   * @since 7 dynamiconly
   * @deprecated since 9
   */
  function queryBundleActiveStates(begin: number, end: number): Promise<Array<BundleActiveState>>;

  /**
   * 通过指定起始和结束时间查询当前应用的事件集合，使用Callback异步回调。
   *
   * @param { number } begin 起始时间，单位：ms。
   * @param { number } end 结束时间，单位：ms。
   * @param { AsyncCallback<Array<BundleActiveState>> } callback - callback回调方法。返回当前应用在指定起始和结束时间内的事件集合。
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
   * 通过指定起始和结束时间查询当前应用的事件集合，使用Promise异步回调。
   *
   * @param { number } begin 起始时间，单位：ms。
   * @param { number } end 结束时间，单位：ms。
   * @returns { Promise<Array<BundleActiveState>> } Promise回调方法。返回指定起始和结束时间查询当前应用的事件集合。
   * @syscap SystemCapability.ResourceSchedule.UsageStatistics.App
   * @since 7 dynamiconly
   * @deprecated since 9
   */
  function queryCurrentBundleActiveStates(begin: number, end: number): Promise<Array<BundleActiveState>>;
}

export default bundleState;