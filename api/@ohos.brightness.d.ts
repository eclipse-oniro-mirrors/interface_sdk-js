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
 * @file Screen Brightness
 * @kit BasicServicesKit
 */

import { BusinessError, Callback } from './@ohos.base';

/**
 * The **brightness** module provides an API for setting the screen brightness.
 *
 * > **NOTE**
 * >
 * > - The APIs provided by this module are system APIs.
 *
 * @syscap SystemCapability.PowerManager.DisplayPowerManager
 * @systemapi
 * @since 7 dynamic
 * @since 23 static
 */
declare namespace brightness {
  /**
   * Sets the screen brightness.
   *
   * @param { int } value - Brightness value. Value range: 0 to 255. The value of this parameter must be a number.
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
   * Sets the screen brightness. This API is used for continuous brightness adjustment. To achieve a better performance,
   * set **continuous** to **true** when you start, and set it to **false** after you finish.
   *
   * @param { int } value - Brightness value. Value range: [0, 255]
   * @param { boolean } continuous - Whether the brightness adjustment is continuous. The value **true** indicates that
   *     the brightness adjustment is continuous; **false** indicates the opposite. Default value: **false**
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
   * Sets the screen brightness. This API is used for continuous brightness adjustment. To achieve a better performance,
   * set **continuous** to **true** when you start, and set it to **false** after you finish.
   *
   * @param { int } value - Brightness value.
   *     <br>Value range: [0, 255].
   * @param { boolean } continuous - Whether the brightness adjustment is continuous. The value **true** indicates that.
   *     <br>the brightness adjustment is continuous; **false** indicates the opposite.
   *     <br>Default value: false.
   * @param { int } displayId - ID of the display.
   *     <br>Value range: [0,10000].
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 4700101 - Failed to connect to the service.
   * @syscap SystemCapability.PowerManager.DisplayPowerManager
   * @systemapi
   * @stagemodelonly
   * @since 26.0.1 dynamic&static
   */
  function setValue(value: int, continuous: boolean, displayId: int): void;

  /**
   * Checks whether the device supports screen flash.
   *
   * @returns { boolean } Result of the query. The value **true** indicates that screen flash is supported,
   *     and **false** indicates the opposite.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 4700101 - Failed to connect to the service.
   * @syscap SystemCapability.PowerManager.DisplayPowerManager
   * @systemapi
   * @stagemodelonly
   * @since 26.0.1 dynamic&static
   */
  function isScreenFlashSupport(): boolean;

  /**
   * Sets whether to enable the automatic brightness adjustment mode for the screen with ID 0.
   *
   * @param { boolean } enable - Whether to enable the automatic brightness adjustment mode. The value **true** indicates
   *     that the automatic brightness adjustment mode is enabled, and **false** indicates the opposite.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 4700101 - Failed to connect to the service.
   * @syscap SystemCapability.PowerManager.DisplayPowerManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function setAutoModeEnabled(enable: boolean): void;

  /**
   * Sets whether to enable the automatic brightness adjustment mode for the specified screen.
   *
   * @param { boolean } enable - Whether to enable the automatic brightness adjustment mode. The value **true** indicates
   *     that the automatic brightness adjustment mode is enabled, and **false** indicates the opposite.
   * @param { int } displayId - ID of the display.
   *     <br>Value range: [0,10000].
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 4700101 - Failed to connect to the service.
   * @syscap SystemCapability.PowerManager.DisplayPowerManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function setAutoModeEnabled(enable: boolean, displayId: int): void;

  /**
   * Checks whether the automatic brightness adjustment mode is enabled for the screen with ID 0.
   *
   * @returns { boolean } Result of the query. The value **true** indicates that the automatic brightness adjustment mode
   *     is enabled, and **false** indicates the opposite.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 4700101 - Failed to connect to the service.
   * @syscap SystemCapability.PowerManager.DisplayPowerManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function getAutoModeEnabled(): boolean;

  /**
   * Checks whether the automatic brightness adjustment mode is enabled for the specified screen.
   *
   * @param { int } displayId - ID of the display.
   *     <br>Value range: [0,10000].
   * @returns { boolean } Result of the query. The value **true** indicates that the automatic brightness adjustment mode
   *     is enabled, and **false** indicates the opposite.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 4700101 - Failed to connect to the service.
   * @syscap SystemCapability.PowerManager.DisplayPowerManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function getAutoModeEnabled(displayId: int): boolean;

  /**
   * Subscribes to automatic brightness adjustment mode change events of the screen with ID 0.
   *
   * @param { Callback<boolean> } callback - Callback function. The value **true** indicates that the automatic brightness
   *     adjustment mode is enabled, and **false** indicates the opposite.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 4700101 - Failed to connect to the service.
   * @syscap SystemCapability.PowerManager.DisplayPowerManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function onAutoModeChange(callback: Callback<boolean>): void;

  /**
   * Unsubscribes from automatic brightness adjustment mode change events. If the callback is not registered,
   * no operation is performed.
   *
   * @param { Callback<boolean> } [callback] - Callback function to unregister.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 4700101 - Failed to connect to the service.
   * @syscap SystemCapability.PowerManager.DisplayPowerManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function offAutoModeChange(callback?: Callback<boolean>): void;

  /**
   * Subscribes to automatic brightness adjustment mode change events of the specified screen.
   *
   * @param { int } displayId - ID of the display.
   *     <br>Value range: [0,10000].
   * @param { Callback<boolean> } callback - Callback function. The value **true** indicates that the automatic brightness
   *     adjustment mode is enabled, and **false** indicates the opposite.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 4700101 - Failed to connect to the service.
   * @syscap SystemCapability.PowerManager.DisplayPowerManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function onAutoModeChangeByDisplayId(displayId: int, callback: Callback<boolean>): void;

  /**
   * Unsubscribes from automatic brightness adjustment mode change events. If the listener with the specified ID does not
   * exist, no operation is performed.
   *
   * @param { int } displayId - ID of the display.
   *     <br>Value range: [0,10000].
   * @param { Callback<boolean> } [callback] - Callback function to unregister.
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