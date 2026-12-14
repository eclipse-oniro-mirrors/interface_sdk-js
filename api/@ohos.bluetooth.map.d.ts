/*
 * Copyright (C) 2023 Huawei Device Co., Ltd.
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
 * @file Bluetooth MAP Module
 * @kit ConnectivityKit
 */

import type baseProfile from './@ohos.bluetooth.baseProfile';
import type constant from './@ohos.bluetooth.constant';

/**
 * This module provides Bluetooth message access capability based on
 * [Message Access Profile (MAP)](docroot://connectivity/bluetooth/terminology.md#map), and supports functions such as
 * creating MSE instances and obtaining and subscribing to the Bluetooth message service connection status between
 * devices. This module is applicable to scenarios where the Bluetooth protocol is used for message access and
 * connection management.
 *
 * @syscap SystemCapability.Communication.Bluetooth.Core
 * @since 11 dynamic
 * @since 26.1.0 static
 */
declare namespace map {
  /**
   * **BaseProfile** class, which provides public capabilities such as obtaining the connection status and listening for
   * connection status changes.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 11 dynamic
   * @since 26.1.0 static
   */
  type BaseProfile = baseProfile.BaseProfile;

  /**
   * Indicate the phone book access authorization.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @since 11 dynamic
   * @since 26.1.0 static
   */
  type AccessAuthorization = constant.AccessAuthorization;

  /**
   * Creates a [Message Server Equipment (MSE)](docroot://connectivity/bluetooth/terminology.md#mse) instance. Through
   * this instance, you can use API provided when the local device is used as the MSE and implement functions such as
   * obtaining the Bluetooth message service connection status of the local device. This API is applicable to scenarios
   * such as Bluetooth message synchronization and viewing messages of the Bluetooth car kit.
   *
   * @returns { MapMseProfile } **MapMseProfile** instance. This instance can be used by the local device as an MSE to
   *     access Bluetooth messages.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     1. The hardware does not support the capability;
   *     2. The chip does not support the capability;
   *     3. A dependent service feature is not supported.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 11 dynamic
   * @since 26.1.0 static
   */
  function createMapMseProfile(): MapMseProfile;

  /**
   * Represents the [MSE](docroot://connectivity/bluetooth/terminology.md#mse) role in MAP.
   *
   * <br>- The **MapMseProfile** class is inherited from [BaseProfile]{@link @ohos.bluetooth.baseProfile:baseProfile.BaseProfile}. Therefore, you can use the
   * APIs in its parent class.
   * <br>- Before using the APIs of this class, you need to construct an MSE instance by calling
   * [createMapMseProfile]{@link map.createMapMseProfile}.
   * <br>- The counterpart of the MSE role is the [MCE](docroot://connectivity/bluetooth/terminology.md#mce) role.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 11 dynamic
   * @since 26.1.0 static
   */
  interface MapMseProfile extends BaseProfile {
    /**
     * Disconnects the MAP service for a device. This method is applicable to scenarios such as switchover, connection
     * recovery, and termination of Bluetooth message synchronization initiated by the user.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter types;
     *     3. Parameter verification failed.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     1. The hardware does not support the capability;
     *     2. The chip does not support the capability;
     *     3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 11 dynamic
     * @since 26.1.0 static
     */
    disconnect(deviceId: string): void;

    /**
     * Sets the message access authorization for a device. This API uses a promise to return the result. This API is
     * applicable to scenarios where permissions to access messages are granted or revoked before Bluetooth message
     * synchronization, for example, when the user manages permissions to read Bluetooth messages on vehicle-mounted
     * devices or wearables.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @param { AccessAuthorization } authorization - Authorization status of message access permissions, for example,
     *     **ACCESS_ALLOWED** or **ACCESS_DENIED**. For details about the enumerated values and their meanings, see
     *     [AccessAuthorization]{@link @ohos.bluetooth.constant:constant.AccessAuthorization}.
     * @returns { Promise<void> } Promise that returns no value.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter types;
     *     3. Parameter verification failed.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     1. The hardware does not support the capability;
     *     2. The chip does not support the capability;
     *     3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 11 dynamic
     * @since 26.1.0 static
     */
    setMessageAccessAuthorization(deviceId: string, authorization: AccessAuthorization): Promise<void>;

    /**
     * Obtains the message access authorization of a device. This API uses a promise to return the result. This API can
     * be used to check whether the device has been granted permissions to read messages before Bluetooth message
     * synchronization.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @returns { Promise<AccessAuthorization> } Promise used to return the access authorization.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter types;
     *     3. Parameter verification failed.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     1. The hardware does not support the capability;
     *     2. The chip does not support the capability;
     *     3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 11 dynamic
     * @since 26.1.0 static
     */
    getMessageAccessAuthorization(deviceId: string): Promise<AccessAuthorization>;
  }
}

export default map;