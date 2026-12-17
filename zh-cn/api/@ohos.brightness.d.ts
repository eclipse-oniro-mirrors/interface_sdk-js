/*
 * Copyright (c) 2021-2022 Huawei Device Co., Ltd.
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
 * @file 屏幕亮度
 * @kit BasicServicesKit
 */

import { BusinessError, Callback } from './@ohos.base';

/**
 * 该模块提供屏幕亮度的设置接口，支持设置指定亮度值及连续调节亮度，适用于需要在应用中动态控制屏幕亮度的场景，可实现屏幕亮度的精细化管理。
 * 
 * > **说明：**
 * >
 * > - 本模块接口为系统接口。
 *
 * @syscap SystemCapability.PowerManager.DisplayPowerManager
 * @systemapi
 * @since 7 dynamic
 * @since 23 static
 */
declare namespace brightness {
  /**
   * 设置系统的屏幕亮度。适用于需要固定屏幕亮度的场景，例如阅读应用、视频播放应用、夜间模式等。若需要连续调节亮度，建议使用setValue(value: number, continuous: boolean)接口。
   *
   * @param { int } value - 亮度的值。范围：0~255；该参数必须为数字类型。
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1.Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types;
   * @throws { BusinessError } 4700101 - Failed to connect to the service.
   * @syscap SystemCapability.PowerManager.DisplayPowerManager
   * @systemapi
   * @since 7 dynamic
   * @since 23 static
   */
  function setValue(value: int): void;

  /**
   * 设置系统的屏幕亮度。用于连续调节亮度的场景，在连续调节亮度过程中，设置continuous为true可减少不必要的系统亮度刷新，结束时设置continuous为false恢复正常刷新模式，从而提升连续调节时的流畅度。
   *
   * @param { int } value - 亮度的值。范围：0~255。
   * @param { boolean } continuous - 亮度调节是否连续。true表示亮度调节连续，false表示亮度调节不连续。
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1.Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types;
   * @throws { BusinessError } 4700101 - Failed to connect to the service.
   * @syscap SystemCapability.PowerManager.DisplayPowerManager
   * @systemapi
   * @since 11 dynamic
   * @since 23 static
   */
  function setValue(value: int, continuous: boolean): void;

  /**
   * 设置指定屏幕的亮度。用于连续调节亮度的场景，在连续调节亮度过程中，设置continuous为true可减少不必要的系统亮度刷新，结束时设置continuous为false恢复正常刷新模式，从而提升连续调节时的流畅度。
   *
   * @param { int } value - 亮度的值。
   *     <br>取值范围：[0,255]。
   * @param { boolean } continuous - 亮度调节是否连续。true表示亮度调节连续，false表示亮度调节不连续。
   * @param { int } displayId - 屏幕ID。
   *     <br>取值范围：[0,10000]。
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 4700101 - Failed to connect to the service.
   * @syscap SystemCapability.PowerManager.DisplayPowerManager
   * @systemapi
   * @stagemodelonly
   * @since 26.0.1 dynamic&static
   */
  function setValue(value: int, continuous: boolean, displayId: int): void;

  /**
   * 检查当前设备是否支持屏幕闪烁。
   *
   * @returns { boolean } 查询结果：如果支持屏幕闪烁，则为**true**；否则为**false**。
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 4700101 - Failed to connect to the service.
   * @syscap SystemCapability.PowerManager.DisplayPowerManager
   * @systemapi
   * @stagemodelonly
   * @since 26.0.1 dynamic&static
   */
  function isScreenFlashSupport(): boolean;

  /**
   * 设置屏幕ID为0的屏幕是否使能自动亮度调节模式。
   *
   * @param { boolean } enable - 是否使能自动亮度调节模式。true表示使能自动亮度调节模式，false表示不使能。
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 4700101 - Failed to connect to the service.
   * @syscap SystemCapability.PowerManager.DisplayPowerManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function setAutoModeEnabled(enable: boolean): void;

  /**
   * 设置指定屏幕是否使能自动亮度调节模式。
   *
   * @param { boolean } enable - 是否使能自动亮度调节模式。true表示使能自动亮度调节模式，false表示不使能。
   * @param { int } displayId - 屏幕ID。
   *     <br>取值范围：[0,10000]。
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 4700101 - Failed to connect to the service.
   * @syscap SystemCapability.PowerManager.DisplayPowerManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function setAutoModeEnabled(enable: boolean, displayId: int): void;

  /**
   * 查询屏幕ID为0的屏幕是否使能自动亮度调节模式。
   *
   * @returns { boolean } 查询结果：如果使能自动亮度调节模式，则为**true**；否则为**false**。
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 4700101 - Failed to connect to the service.
   * @syscap SystemCapability.PowerManager.DisplayPowerManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function getAutoModeEnabled(): boolean;

  /**
   * 查询指定屏幕是否使能自动亮度调节模式。
   *
   * @param { int } displayId - 屏幕ID。
   *     <br>取值范围：[0,10000]。
   * @returns { boolean } 查询结果：如果使能自动亮度调节模式，则为**true**；否则为**false**。
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 4700101 - Failed to connect to the service.
   * @syscap SystemCapability.PowerManager.DisplayPowerManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function getAutoModeEnabled(displayId: int): boolean;

  /**
   * 注册屏幕ID为0的屏幕自动亮度调节模式变化事件的监听器。
   *
   * @param { Callback<boolean> } callback - 回调函数。返回true表示自动亮度调节模式已开启；返回false表示自动亮度调节模式已关闭。
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 4700101 - Failed to connect to the service.
   * @syscap SystemCapability.PowerManager.DisplayPowerManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function onAutoModeChange(callback: Callback<boolean>): void;

  /**
   * 注销自动亮度调节模式变化事件的监听器。如果该回调函数未注册，则不做任何操作。
   *
   * @param { Callback<boolean> } [callback] - 需要取消事件注册的回调函数。
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 4700101 - Failed to connect to the service.
   * @syscap SystemCapability.PowerManager.DisplayPowerManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function offAutoModeChange(callback?: Callback<boolean>): void;

  /**
   * 注册指定屏幕自动亮度调节模式变化事件的监听器。
   *
   * @param { int } displayId - 屏幕ID。
   *     <br>取值范围：[0,10000]。
   * @param { Callback<boolean> } callback - 回调函数。返回true表示自动亮度调节模式已开启；返回false表示自动亮度调节模式已关闭。
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 4700101 - Failed to connect to the service.
   * @syscap SystemCapability.PowerManager.DisplayPowerManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function onAutoModeChangeByDisplayId(displayId: int, callback: Callback<boolean>): void;

  /**
   * 注销自动亮度调节模式变化事件的监听器。如果指定ID的监听器不存在，则不做任何操作。
   *
   * @param { int } displayId - 屏幕ID。
   *     <br>取值范围：[0,10000]。
   * @param { Callback<boolean> } [callback] - 需要取消事件注册的回调函数。
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 4700101 - Failed to connect to the service.
   * @syscap SystemCapability.PowerManager.DisplayPowerManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function offAutoModeChangeByDisplayId(displayId: int, callback?: Callback<boolean>): void;
}

export default brightness;