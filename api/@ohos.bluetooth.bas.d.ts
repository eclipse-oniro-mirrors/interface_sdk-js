/*
 * Copyright (c) 2026 Huawei Device Co., Ltd.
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
 * @file Bluetooth BAS Module
 * @kit ConnectivityKit
 */

import type { AsyncCallback, Callback } from './@ohos.base';
import type common from './@ohos.bluetooth.common';

/**
 * The BAS module provides APIs for battery services, including reading the battery level and listening for changes in
 * the battery level of a peer device.
 *
 * @syscap SystemCapability.Communication.Bluetooth.Core
 * @systemapi
 * @stagemodelonly
 * @since 26.0.0 dynamic
 * @since 26.1.0 static
 */
declare namespace bas {
  /**
   * Bluetooth device address.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   * @since 26.1.0 static
   */
  type BluetoothAddress = common.BluetoothAddress;
  /**
   * Checks whether the local device can obtain the battery level of a peer device.
   *
   * @returns { boolean } The value **true** indicates that the local device supports obtaining the battery level of a
   *     remote device. The value **false** indicates otherwise.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   * @since 26.1.0 static
   */
  function isBasSupported(): boolean;
  /**
   * Queries the battery level of a peer device. This API uses a promise to return the result.
   *
   * <br>- Before using this API, you are advised to use [isBasSupported]{@link bas.isBasSupported} to check whether the
   * local device supports obtaining the battery level of a peer device.
   * <br>- Only BLE peripheral devices that support the battery service (with UUID of
   * **0000180F-0000-1000-8000-00805F9B34FB**) defined by the Bluetooth protocol can obtain the battery level.
   * <br>- You can obtain the battery level of the peer Bluetooth device from the callback of
   * [onBatteryChange]{@link bas.onBatteryChange}.
   * <br>- This API can be used to obtain the battery level of the peer Bluetooth device based on the actual and random MAC
   * addresses of the peer device.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { BluetoothAddress } deviceId - Address of the peer device.
   *     <br>- **address**, **addressType**, and **rawAddressType** in **BluetoothAddress** are mandatory.
   * @returns { Promise<BatteryInfo> } Promise used to return the battery level of the peer device.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @throws { BusinessError } 2900004 - Remote Device profile not supported.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @throws { BusinessError } 2901003 - Connection not established.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   * @since 26.1.0 static
   */
  function getRemoteDeviceBatteryInfo(deviceId: BluetoothAddress): Promise<BatteryInfo>;

  /**
   * Subscribes to battery level change events of a peer device.
   * This API uses an asynchronous callback to return the result.
   *
   * <br>- Only BLE peripheral devices that support the battery service (with UUID of
   * **0000180F-0000-1000-8000-00805F9B34FB**) defined by the Bluetooth protocol can report the battery level. This API
   * cannot be used together with
   * [connection.on('batteryChange')]{@link @ohos.bluetooth.connection:connection.on(type: 'batteryChange', callback: Callback<BatteryInfo>)}.
   * <br>- When this API is called, the latest valid battery level of the device connected to the battery service is
   * reported immediately. Subsequently, the battery level is reported only when it changes on the peer device.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { Callback<BatteryInfo> } callback - Callback used to return the battery level.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   * @since 26.1.0 static
   */
  function onBatteryChange(callback: Callback<BatteryInfo>): void;

  /**
   * Unsubscribes from battery level change events of a peer device.
   *
   * This API cannot be used together with
   * [connection.off('batteryChange')]{@link @ohos.bluetooth.connection:connection.off(type: 'batteryChange', callback?: Callback<BatteryInfo>)}.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { Callback<BatteryInfo> } [callback] - Callback used to return the result.
   *     <br>If this parameter is specified, it must be the same as the callback in [bas.onBatteryChange]{@link bas.onBatteryChange}.
   *     If this parameter is not specified, all callbacks for battery level changes are unregistered.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   * @since 26.1.0 static
   */
  function offBatteryChange(callback?: Callback<BatteryInfo>): void;

  /**
   * Describes the battery information of a device.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   * @since 26.1.0 static
   */
  interface BatteryInfo {
    /**
     * Address of the peer device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    deviceId: BluetoothAddress;
    /**
     * Battery level. The value range is [–1, 100], in percentage. The value **–1** indicates that there is no battery
     * level information.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    batteryLevel: int;
  }
}

export default bas;