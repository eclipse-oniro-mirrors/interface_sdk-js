/*
 * Copyright (c) 2023 Huawei Device Co., Ltd.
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
 * @file 热管理
 * @kit BasicServicesKit
 */

import { AsyncCallback, BusinessError, Callback } from './@ohos.base';

/**
 * 该模块提供热管理相关的接口，包括热档位查询及注册回调等功能。系统根据设备温度阈值将热状态划分为多个档位层级（参见[ThermalLevel]{@link thermal.ThermalLevel}），
 * 当设备温度跨越档位阈值时触发回调通知，开发者可根据档位等级执行相应的业务降级策略。
 *
 * @syscap SystemCapability.PowerManager.ThermalManager
 * @since 8 dynamic
 * @since 23 static
 */
declare namespace thermal {
  /**
   * 热档位信息。热档位从COOL到ESCAPE逐级递进，各级别对应的设备状态与业务动作建议如下表所示。
   *
   * @syscap SystemCapability.PowerManager.ThermalManager
   * @since 8 dynamic
   * @since 23 static
   */
  export enum ThermalLevel {
    /**
     * 表明设备处于清凉状态，业务执行不受热控的限制。
     *
     * @syscap SystemCapability.PowerManager.ThermalManager
     * @since 8 dynamic
     * @since 23 static
     */
    COOL = 0,
    /**
     * 表明设备温度正常，但邻近温热状态，无感知业务应降低规格和负载。
     *
     * @syscap SystemCapability.PowerManager.ThermalManager
     * @since 8 dynamic
     * @since 23 static
     */
    NORMAL = 1,
    /**
     * 表明设备进入温热状态，无感知业务应暂停或延迟运行。
     *
     * @syscap SystemCapability.PowerManager.ThermalManager
     * @since 8 dynamic
     * @since 23 static
     */
    WARM = 2,
    /**
     * 表明设备发热明显，无感知业务应停止，非关键业务应降低规格及负载。
     *
     * @syscap SystemCapability.PowerManager.ThermalManager
     * @since 8 dynamic
     * @since 23 static
     */
    HOT = 3,
    /**
     * 表明设备发热严重，无感知业务与非关键业务应停止，前台关键业务应降低规格及负载。
     *
     * @syscap SystemCapability.PowerManager.ThermalManager
     * @since 8 dynamic
     * @since 23 static
     */
    OVERHEATED = 4,
    /**
     * 表明设备过热即将进入紧急状态，整机资源供给大幅降低，停止所有非关键业务，前台关键业务应降低至最低规格。
     *
     * @syscap SystemCapability.PowerManager.ThermalManager
     * @since 8 dynamic
     * @since 23 static
     */
    WARNING = 5,
    /**
     * 表明设备已经进入过热紧急状态，整机资源供给降至最低，设备功能受限，仅保留基础功能可用。
     *
     * @syscap SystemCapability.PowerManager.ThermalManager
     * @since 8 dynamic
     * @since 23 static
     */
    EMERGENCY = 6,
    /**
     * 表明设备即将进入热逃生状态，所有业务将被强制停止，业务需做好逃生措施，例如保存重要数据等。 
     * 
     * **说明**: 从API version 11开始支持。
     *
     * @syscap SystemCapability.PowerManager.ThermalManager
     * @since 11 dynamic
     * @since 23 static
     */
    ESCAPE = 7
  }

  /**
   * 订阅热档位变化时的回调提醒。使用callback异步回调。此方法需与thermal.unsubscribeThermalLevel配对使用，在不再需要监听时取消订阅。
   *
   * @param { AsyncCallback<ThermalLevel> } callback - 回调函数，返回变化后的热档位。
   * @syscap SystemCapability.PowerManager.ThermalManager
   * @since 8 dynamiconly
   * @deprecated since 9
   * @useinstead thermal.registerThermalLevelCallback
   */
  function subscribeThermalLevel(callback: AsyncCallback<ThermalLevel>): void;

  /**
   * 订阅热档位变化时的回调提醒。使用callback异步回调。
   * 当设备温度跨越档位阈值导致热档位发生变化时，系统自动触发回调通知，通过callback返回变化后的热档位等级。
   * 此方法与[thermal.unregisterThermalLevelCallback]{@link thermal.unregisterThermalLevelCallback}配对使用，
   * 用于取消先前注册的热档位回调。
   *
   * - 每个进程仅支持订阅一个回调，重复订阅将覆盖。
   * - 回调函数应尽快返回，不可执行耗时操作（如同步文件 I/O），否则可能阻塞系统热档位通知投递。
   * - 当热管理服务异常重启后，已注册的回调将自动失效且不会收到通知。开发者需重新调用 registerThermalLevelCallback 恢复订阅。
   * - 当热管理服务不可用时，订阅可能静默失败且不抛出异常。开发者无法从返回值判断订阅是否成功。建议在订阅后通过[thermal.getLevel]{@link thermal.getLevel}验证服务是否可用
   * （若[thermal.getLevel]{@link thermal.getLevel}返回COOL且设备明显发热，则服务可能不可用）。
   *
   * @param { Callback<ThermalLevel> } callback - 回调函数，返回变化后的热档位。
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   * 2. Incorrect parameter types.
   * @syscap SystemCapability.PowerManager.ThermalManager
   * @since 9 dynamic
   * @since 23 static
   */
  function registerThermalLevelCallback(callback: Callback<ThermalLevel>): void;

  /**
   * 取消订阅热档位变化时的回调提醒。使用callback异步回调。此方法与thermal.subscribeThermalLevel配对使用，用于取消先前订阅的热档位回调。
   *
   * @param { AsyncCallback<void> } [callback] - 回调函数，用来执行取消热档位变化回调后的资源回收等操作，无返回值。
   * @syscap SystemCapability.PowerManager.ThermalManager
   * @since 8 dynamiconly
   * @deprecated since 9
   * @useinstead thermal.unregisterThermalLevelCallback
   */
  function unsubscribeThermalLevel(callback?: AsyncCallback<void>): void;

  /**
   * 取消订阅热档位变化时的回调提醒。使用callback异步回调。此方法与thermal.registerThermalLevelCallback配对使用，用于取消先前注册的热档位回调。取消订阅未注册的回调不会报错，视为无操作。
   *
   * @param { Callback<void> } [callback] - 回调函数。反注册完成后的通知回调，无返回值。该参数仅用于接收取消订阅完成的通知，取消订阅成功后会调用该回调函数。
   *     不传入此参数时，取消订阅仍生效，但不会触发回调通知。
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Incorrect parameter types.
   * @syscap SystemCapability.PowerManager.ThermalManager
   * @since 9 dynamic
   * @since 23 static
   */
  function unregisterThermalLevelCallback(callback?: Callback<void>): void;

  /**
   * 获取当前热档位信息。
   *
   * @returns { ThermalLevel } 当前设备的热档位等级，反映设备的温度状态，可用于指导业务的热控策略调整。
   * @syscap SystemCapability.PowerManager.ThermalManager
   * @since 8 dynamiconly
   * @deprecated since 9
   * @useinstead thermal.getLevel
   */
  function getThermalLevel(): ThermalLevel;

  /**
   * 获取当前热档位信息。系统根据设备温度实时判定当前所处的热档位层级并返回对应等级，开发者可据此执行相应的业务降级策略。
   *
   * @returns { ThermalLevel } 当前设备的热档位等级，反映设备的温度状态，可用于指导业务的热控策略调整。返回枚举值以外的值时表示获取当前设备的热档位失败。
   * @syscap SystemCapability.PowerManager.ThermalManager
   * @since 9 dynamic
   * @since 23 static
   */
  function getLevel(): ThermalLevel;
}

export default thermal;