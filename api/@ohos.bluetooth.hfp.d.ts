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
 * @file Bluetooth HFP Module
 * @kit ConnectivityKit
 */

import type baseProfile from './@ohos.bluetooth.baseProfile';

/**
 * This module provides the Bluetooth call audio capability based on the
 * [Hands-Free Profile (HFP)](docroot://connectivity/bluetooth/terminology.md#hfp), such as creating
 * [HFP AG](docroot://connectivity/bluetooth/terminology.md#hfp-ag) and
 * [HF](docroot://connectivity/bluetooth/terminology.md#hf) instances and obtaining the call audio connection status.
 * This module is applicable to scenarios where Bluetooth call audio connection management and call audio connection
 * status monitoring need to be implemented.
 *
 * @syscap SystemCapability.Communication.Bluetooth.Core
 * @since 10 dynamic
 * @since 23 static
 */
declare namespace hfp {
  /**
   * **BaseProfile** class, which provides public capabilities such as obtaining the connection status and listening for
   * connection status changes.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 10 dynamic
   * @since 23 static
   */
  type BaseProfile = baseProfile.BaseProfile;

  /**
   * Creates an [HFP AG](docroot://connectivity/bluetooth/terminology.md#hfp-ag) instance. Through this instance, you
   * can use the local device as the HFP AG and implement functions such as obtaining the Bluetooth call audio
   * connection status. Typical use scenarios include the Bluetooth call function of the in-vehicle infotainment (IVI)
   * system. The local device functions as the audio gateway (AG) to manage the call audio route.
   *
   * @returns { HandsFreeAudioGatewayProfile } HFP AG instance, which can be used to obtain the Bluetooth call audio
   *     connection status with other devices.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 10 dynamic
   * @since 23 static
   */
  function createHfpAgProfile(): HandsFreeAudioGatewayProfile;

  /**
   * Creates an [HF](docroot://connectivity/bluetooth/terminology.md#hf) instance. Through this instance, you can use
   * the local device as the HF and implement functions such as obtaining the Bluetooth call audio connection status.
   * Typical use scenarios include the hands-free call function of Bluetooth earphones and the in-vehicle hands-free
   * call system. The local device functions as the hands-free (HF) role to receive and process call audio.
   *
   * @returns { HandsFreeHfProfile } HF instance, which can be used to obtain the Bluetooth call audio connection status
   *     with other devices.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 26.0.0 dynamic
   * @since 26.1.0 static
   */
  function createHfpHfProfile(): HandsFreeHfProfile;

  /**
   * Represents the [HFP AG](docroot://connectivity/bluetooth/terminology.md#hfp-ag) role in Bluetooth call audio.
   *
   * <br>- The **HandsFreeAudioGatewayProfile** class is inherited from [BaseProfile]{@link @ohos.bluetooth.baseProfile:baseProfile.BaseProfile}. Therefore, you
   * can use the APIs in its parent class.
   * <br>- Before using the APIs of this class, you need to construct an HFP AG instance by calling
   * [createHfpAgProfile]{@link hfp.createHfpAgProfile}.
   * <br>- The counterpart of the HFP AG role is the [HF](docroot://connectivity/bluetooth/terminology.md#hf) role.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 10 dynamic
   * @since 23 static
   */
  interface HandsFreeAudioGatewayProfile extends BaseProfile {
    /**
     * Connects to the HFP service of a device. For example, in hands-free call scenarios such as in-vehicle calls and
     * calls using Bluetooth earphones, this API can be used to proactively establish an HFP connection with the remote
     * device.
     *
     * You need to register the callback using the
     * [BaseProfile.on('connectionStateChange')]{@link @ohos.bluetooth.baseProfile:baseProfile.BaseProfile.on(type: 'connectionStateChange', callback: Callback<StateChangeParam>)}
     * API to detect the connection status change of the HFP profile of the device.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - MAC address of the remote device, for example, "XX:XX:XX:XX:XX:XX".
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
     * @since 10 dynamic
     * @since 23 static
     */
    connect(deviceId: string): void;

    /**
     * Disconnects the HFP connection of a device. For example, this API is used when a user proactively disconnects a
     * hands-free call using Bluetooth earphones or an in-vehicle hands-free call.
     *
     * You need to register the callback using the
     * [BaseProfile.on('connectionStateChange')]{@link @ohos.bluetooth.baseProfile:baseProfile.BaseProfile.on(type: 'connectionStateChange', callback: Callback<StateChangeParam>)}
     * API to detect the connection status change of the HFP profile of the device.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - MAC address of the remote device, for example, "XX:XX:XX:XX:XX:XX".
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
     * @since 10 dynamic
     * @since 23 static
     */
    disconnect(deviceId: string): void;
  }

  /**
   * Represents the [HF](docroot://connectivity/bluetooth/terminology.md#hf) role in Bluetooth call audio.
   *
   * <br>- This class is inherited from [BaseProfile]{@link @ohos.bluetooth.baseProfile:baseProfile.BaseProfile}. Therefore, you can use the APIs in its parent
   * class.
   * <br>- Before using the APIs of this class, you need to construct an instance of this class by calling
   * [createHfpHfProfile]{@link hfp.createHfpHfProfile}.
   * <br>- The counterpart of the HF role is the [HFP AG](docroot://connectivity/bluetooth/terminology.md#hfp-ag) role.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 26.0.0 dynamic
   * @since 26.1.0 static
   */
  interface HandsFreeHfProfile extends BaseProfile {

    /**
     * Connects to the HFP service of a device. For example, this API is used when you need to proactively connect
     * Bluetooth earphones or an in-vehicle device to a phone for a hands-free call.
     *
     * You need to register the callback using the
     * [BaseProfile.on('connectionStateChange')]{@link @ohos.bluetooth.baseProfile:baseProfile.BaseProfile.on(type: 'connectionStateChange', callback: Callback<StateChangeParam>)}
     * API to detect the connection status change of the HFP profile of the device.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - MAC address of the remote device, for example, "XX:XX:XX:XX:XX:XX".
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
     * @throws { BusinessError } 2900099 - Internal system error. For example, IPC error.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    connect(deviceId: string): void;

    /**
     * Disconnects the HFP connection of a device.
     *
     * You need to register the callback using the
     * [BaseProfile.on('connectionStateChange')]{@link @ohos.bluetooth.baseProfile:baseProfile.BaseProfile.on(type: 'connectionStateChange', callback: Callback<StateChangeParam>)}
     * API to detect the connection status change of the HFP profile of the device.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - MAC address of the remote device, for example, "XX:XX:XX:XX:XX:XX".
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
     * @throws { BusinessError } 2900099 - Internal system error. For example, IPC error.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    disconnect(deviceId: string): void;
  }
}

export default hfp;