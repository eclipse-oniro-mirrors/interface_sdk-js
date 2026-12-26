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
 * @file Bluetooth PAN Module
 * @kit ConnectivityKit
 */

import type baseProfile from './@ohos.bluetooth.baseProfile';

/**
 * This module implements Bluetooth-based network sharing through the
 * [Personal Area Networking (PAN)](docroot://connectivity/bluetooth/terminology.md#pan). It allows the local device to
 * function as an [NAP](docroot://connectivity/bluetooth/terminology.md#nap) or
 * [PANU](docroot://connectivity/bluetooth/terminology.md#panu) device to query the PAN support status, network sharing
 * status, and connection status. This module is applicable to scenarios where Bluetooth is used for PAN sharing.
 *
 * @syscap SystemCapability.Communication.Bluetooth.Core
 * @stagemodelonly
 * @since 10 dynamic
 * @since 26.1.0 static
 */
declare namespace pan {
  /**
   * **BaseProfile** class, which provides public capabilities such as obtaining the connection status and listening for
   * connection status changes.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 10 dynamic
   * @since 26.1.0 static
   */
  type BaseProfile = baseProfile.BaseProfile;

  /**
   * Creates a Bluetooth [PAN](docroot://connectivity/bluetooth/terminology.md#pan) instance. Through this instance, you
   * can use the local devices as the [NAP](docroot://connectivity/bluetooth/terminology.md#nap) and
   * [PANU](docroot://connectivity/bluetooth/terminology.md#panu) and implement functions such as obtaining the PAN
   * service connection status.
   *
   * @returns { PanProfile } PAN instance. The **PanProfile** class is inherited from
   *     [BaseProfile]{@link @ohos.bluetooth.baseProfile:baseProfile.BaseProfile}. Therefore, you can use the APIs in its parent class.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 10 dynamic
   * @since 26.1.0 static
   */
  function createPanProfile(): PanProfile;

  /**
   * Represents a Bluetooth PAN communication instance. It provides capabilities such as querying the PAN support status
   * and network sharing status of the local device. This class is applicable to Bluetooth PAN sharing scenarios.
   *
   * <br>- Before using any API of **PanProfile**, you need to create an instance of this class by using
   * [createPanProfile]{@link pan.createPanProfile}.
   * <br>- This class is inherited from [BaseProfile]{@link @ohos.bluetooth.baseProfile:baseProfile.BaseProfile}. Therefore, you can use the APIs in its parent
   * class.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 10 dynamic
   * @since 26.1.0 static
   */
  interface PanProfile extends BaseProfile {
    /**
     * Sends a PAN service connection request to a specified device when the local device acts as a PANU. Ensure that
     * the peer device has enabled the network access point (NAP) capability. This method is applicable when the local
     * device needs to connect to a remote NAP device through the Bluetooth PAN to access the network. For example,
     * devices share an Internet connection via Bluetooth.
     *
     * <br>- You can call
     * [on('connectionStateChange')]{@link @ohos.bluetooth.baseProfile:baseProfile.BaseProfile.on(type: 'connectionStateChange', callback: Callback<StateChangeParam>)}
     * to subscribe to connection status change events.
     * <br>- If the connection is no longer needed, call [disconnect]{@link pan.PanProfile.disconnect} for disconnection.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - MAC address of the remote device. For example: "XX:XX:XX:XX:XX:XX".
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Remote Device profile not supported.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    connect(deviceId: string): void;

    /**
     * Disconnects from the PAN service of the currently connected device and releases related resources when the local
     * device acts as a PANU. This method is applicable when you need to disconnect from the Bluetooth PAN when network
     * services are no longer needed to be obtained through the Bluetooth PAN.
     *
     * <br>- You can call
     * [on('connectionStateChange')]{@link @ohos.bluetooth.baseProfile:baseProfile.BaseProfile.on(type: 'connectionStateChange', callback: Callback<StateChangeParam>)}
     * to subscribe to connection status change events and check whether the disconnection is successful.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - Address of the peer device, for example, "XX:XX:XX:XX:XX:XX".
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
     *     <br>1. Mandatory parameters are left unspecified;
     *     <br>2. Incorrect parameter types;
     *     <br>3. Parameter verification failed.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 10 dynamic
     * @since 26.1.0 static
     */
    disconnect(deviceId: string): void;

    /**
     * Sets the tethering status when the local device is used as the network access point (NAP).
     *
     * <br>- When tethering is not enabled for the local device, the PAN service of the local device cannot be connected by
     * using the peer device as the PANU.
     * <br>- Before calling this API, you are advised to call [isTetheringOn]{@link pan.PanProfile.isTetheringOn} to check
     * the current tethering status.
     * <br>- After tethering is enabled, you can subscribe to the
     * [on('connectionStateChange')]{@link @ohos.bluetooth.baseProfile:baseProfile.BaseProfile.on(type: 'connectionStateChange', callback: Callback<StateChangeParam>)}
     * event to detect the connection of the peer device as the PANU.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { boolean } enable - Whether to enable network sharing. The value **true** means to enable network
     *     sharing, and **false** means the opposite.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 10 dynamic
     * @since 26.1.0 static
     */
    setTethering(enable: boolean): void;

    /**
     * Obtains the tethering status when the local device is used as the NAP.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @returns { boolean } Whether tethering is available over a Bluetooth PAN. The value **true** indicates it is
     *     available, and **false** indicates otherwise.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed.
     *     A non-system application calls a system API. [since 10 - 24]
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi [since 10 - 24]
     * @publicapi [since 26.0.0]
     * @stagemodelonly
     * @since 10 dynamic
     * @since 26.1.0 static
     */
    isTetheringOn(): boolean;

    /**
     * Checks whether the local device supports PAN when it is used as the NAP.
     *
     * @returns { boolean } Whether the PAN is supported on the device. The value **true** indicates it is supported,
     *     and **false** indicates otherwise.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    isPanSupported(): boolean;
  }
}

export default pan;