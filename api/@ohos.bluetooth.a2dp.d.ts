/*
 * Copyright (C) 2023-2024 Huawei Device Co., Ltd.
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
 * @file Bluetooth A2DP Module
 * @kit ConnectivityKit
 */

import type { AsyncCallback } from './@ohos.base';
import type baseProfile from './@ohos.bluetooth.baseProfile';

/**
 * The **a2dp** module provides Bluetooth media audio capabilities based on the Advanced Audio Distribution Profile (
 * [A2DP](docroot://connectivity/bluetooth/terminology.md#a2dp)), such as obtaining the media playback status and
 * connection status.
 *
 * @syscap SystemCapability.Communication.Bluetooth.Core
 * @crossplatform [since 13]
 * @since 10 dynamic
 * @since 23 static
 */
declare namespace a2dp {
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
   * Creates an [A2DP Source](docroot://connectivity/bluetooth/terminology.md#a2dp-source) instance. Through this
   * instance, you can use the methods provided by the local device when it functions as the A2DP Source device, such as
   * obtaining the audio playback state based on the Bluetooth protocol between the local device and other devices.
   *
   * @returns { A2dpSourceProfile } **A2dpSourceProfile** instance.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @crossplatform [since 13]
   * @since 10 dynamic
   * @since 23 static
   */
  function createA2dpSrcProfile(): A2dpSourceProfile;

  /**
   * Creates an [A2DP Sink](docroot://connectivity/bluetooth/terminology.md#a2dp-sink) instance. Through this instance,
   * you can call the methods required when the local device functions as an A2DP Sink device.
   *
   * @returns { A2dpSinkProfile } **A2dpSinkProfile** instance.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 26.0.1 dynamic
   * @since 26.1.0 static
   */
  function createA2dpSnkProfile(): A2dpSinkProfile;

  /**
   * Represents the [A2DP Source](docroot://connectivity/bluetooth/terminology.md#a2dp-source) role in A2DP.
   *
   * <br>- The **A2dpSourceProfile** class is inherited from [BaseProfile]{@link @ohos.bluetooth.baseProfile:baseProfile.BaseProfile}. Therefore, you can use
   * the APIs in its parent class.
   * <br>- Before using the APIs of this class, you need to construct an **A2dpSourceProfile** instance by calling
   * [createA2dpSrcProfile]{@link a2dp.createA2dpSrcProfile}.
   * <br>- The counterpart of the A2DP Source role is the
   * [A2DP Sink](docroot://connectivity/bluetooth/terminology.md#a2dp-sink) role.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @crossplatform [since 13]
   * @since 10 dynamic
   * @since 23 static
   */
  interface A2dpSourceProfile extends BaseProfile {
    /**
     * Connects to an A2DP device.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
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
     * Disconnects from an A2DP device.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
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

    /**
     * Obtains the media audio playback status between the local and peer devices. For example, in a music player app,
     * this API can be used to check whether Bluetooth audio is being played, so that the play/pause button status on
     * the UI can be updated accordingly.
     *
     * <br>- Starting from API version 21, this API can be used to obtain the media audio playback status by using the
     * actual MAC address of the peer device.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - Address of the peer device, for example, **XX:XX:XX:XX:XX:XX**.
     * @returns { PlayingState } Bluetooth media audio playback status.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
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
     * @since 10 dynamic
     * @since 23 static
     */
    getPlayingState(deviceId: string): PlayingState;

    /**
     * Checks whether a device supports the absolute volume capability. This API uses a promise to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @returns { Promise<boolean> } Promise used to return the result. The value **true** indicates that the device
     *     supports absolute volume, and the value **false** indicates the opposite.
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
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 11 dynamic
     * @since 23 static
     */
    isAbsoluteVolumeSupported(deviceId: string): Promise<boolean>;

    /**
     * Checks whether a device supports the absolute volume capability. This API uses an asynchronous callback to return
     * the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @param { AsyncCallback<boolean> } callback - Callback used to return the result. If the operation is successful,
     *     **err** is **undefined** and **data** is the result indicating the support for absolute volume. If the
     *     operation fails, **err** is an error object.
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
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 11 dynamic
     * @since 23 static
     */
    isAbsoluteVolumeSupported(deviceId: string, callback: AsyncCallback<boolean>): void;

    /**
     * Checks whether the absolute volume capability is enabled for a device. Before using this API, use
     * [isAbsoluteVolumeSupported]{@link a2dp.A2dpSourceProfile.isAbsoluteVolumeSupported(deviceId: string, callback: AsyncCallback<boolean>)}
     * to check whether the device supports the absolute volume capability. This API uses a promise to return the
     * result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @returns { Promise<boolean> } Promise used to return the result. The value **true** indicates that the absolute
     *     volume capability is enabled, and the value **false** indicates the opposite.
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
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 11 dynamic
     * @since 23 static
     */
    isAbsoluteVolumeEnabled(deviceId: string): Promise<boolean>;

    /**
     * Checks whether the absolute volume capability is enabled for a device. Before using this API, use
     * [isAbsoluteVolumeSupported]{@link a2dp.A2dpSourceProfile.isAbsoluteVolumeSupported(deviceId: string, callback: AsyncCallback<boolean>)}
     * to check whether the device supports the absolute volume capability. This API uses an asynchronous callback to
     * return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @param { AsyncCallback<boolean> } callback - Callback used to return the result. If the operation is successful,
     *     **err** is **undefined** and **data** is the result indicating whether the absolute volume capability is
     *     enabled. If the operation fails, **err** is an error object.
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
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 11 dynamic
     * @since 23 static
     */
    isAbsoluteVolumeEnabled(deviceId: string, callback: AsyncCallback<boolean>): void;

    /**
     * Enables the absolute volume capability for a device. Before using this API, use
     * [isAbsoluteVolumeSupported]{@link a2dp.A2dpSourceProfile.isAbsoluteVolumeSupported(deviceId: string, callback: AsyncCallback<boolean>)}
     * to check whether the device supports the absolute volume capability. This API uses a promise to return the
     * result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @returns { Promise<void> } Promise that returns no value.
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
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 11 dynamic
     * @since 23 static
     */
    enableAbsoluteVolume(deviceId: string): Promise<void>;

    /**
     * Enables the absolute volume capability for a device. Before using this API, use
     * [isAbsoluteVolumeSupported]{@link a2dp.A2dpSourceProfile.isAbsoluteVolumeSupported(deviceId: string, callback: AsyncCallback<boolean>)}
     * to check whether the device supports the absolute volume capability. This API uses an asynchronous callback to
     * return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @param { AsyncCallback<void> } callback - Callback used to return the result. If the operation is successful,
     *     **err** is **undefined**. Otherwise, **err** is an error object.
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
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 11 dynamic
     * @since 23 static
     */
    enableAbsoluteVolume(deviceId: string, callback: AsyncCallback<void>): void;

    /**
     * Disables the absolute volume capability for a device. Before using this API, use
     * [isAbsoluteVolumeSupported]{@link a2dp.A2dpSourceProfile.isAbsoluteVolumeSupported(deviceId: string, callback: AsyncCallback<boolean>)}
     * to check whether the device supports the absolute volume capability. This API uses a promise to return the
     * result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @returns { Promise<void> } Promise that returns no value.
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
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 11 dynamic
     * @since 23 static
     */
    disableAbsoluteVolume(deviceId: string): Promise<void>;

    /**
     * Disables the absolute volume capability for a device. Before using this API, use
     * [isAbsoluteVolumeSupported]{@link a2dp.A2dpSourceProfile.isAbsoluteVolumeSupported(deviceId: string, callback: AsyncCallback<boolean>)}
     * to check whether the device supports the absolute volume capability. This API uses an asynchronous callback to
     * return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @param { AsyncCallback<void> } callback - Callback used to return the result. If the operation is successful,
     *     **err** is **undefined**. Otherwise, **err** is an error object.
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
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 11 dynamic
     * @since 23 static
     */
    disableAbsoluteVolume(deviceId: string, callback: AsyncCallback<void>): void;

    /**
     * Obtains the full list of codecs supported by the device.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - Address of the peer device, for example, XX:XX:XX:XX:XX:XX.
     * @returns { CodecInfoList[] } Full list of codecs supported by the device.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2902008 - Current device is not an active device.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 19 dynamic
     * @since 26.1.0 static
     */
    getCurrentFullCodecInfo(deviceId: string): CodecInfoList[];

    /**
     * Obtains the current codec information.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @returns { CodecInfo } Codec information obtained.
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
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 11 dynamic
     * @since 23 static
     */
    getCurrentCodecInfo(deviceId: string): CodecInfo;

    /**
     * Sets the current codec information.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @param { CodecInfo } codecInfo - Codec information to set.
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
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 11 dynamic
     * @since 23 static
     */
    setCurrentCodecInfo(deviceId: string, codecInfo: CodecInfo): void;

    /**
     * Disables auto play of music for the specified duration after a device is connected. This API uses a promise to
     * return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @param { int } duration - Interception duration, in milliseconds. The value range is [3000, 20000].
     * @returns { Promise<void> } Promise that returns no value.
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
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 12 dynamic
     * @since 23 static
     */
    disableAutoPlay(deviceId: string, duration: int): Promise<void>;

    /**
     * Enables auto play of music after a device is connected. This API uses a promise to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @returns { Promise<void> } Promise that returns no value.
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
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 12 dynamic
     * @since 23 static
     */
    enableAutoPlay(deviceId: string): Promise<void>;

    /**
     * Obtains the auto-play disabled duration or auto play switch. This API uses a promise to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @returns { Promise<int> } Promise used to return the interception duration, in milliseconds. If -1 is returned, the device is allowed to automatically play music after being connected.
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
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 12 dynamic
     * @since 23 static
     */
    getAutoPlayDisabledDuration(deviceId: string): Promise<int>;
  }

  /**
   * Represents the [A2DP Sink](docroot://connectivity/bluetooth/terminology.md#a2dp-sink) role in A2DP.
   *
   * <br>- The **A2dpSinkProfile** class is inherited from [BaseProfile]{@link @ohos.bluetooth.baseProfile:baseProfile.BaseProfile}. Therefore, you can use the
   * APIs in its parent class.
   * <br>- Before using the APIs of this class, you need to construct an **A2dpSinkProfile** instance by calling
   * [createA2dpSnkProfile]{@link @ohos.bluetooth.a2dp:a2dp.createA2dpSnkProfile}.
   * <br>- The counterpart of the A2DP Sink role is the
   * [A2DP Source](docroot://connectivity/bluetooth/terminology.md#a2dp-source) role.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 26.0.1 dynamic
   * @since 26.1.0 static
   */
  interface A2dpSinkProfile extends BaseProfile {
    /**
     * Connects to the A2DP Sink service of a remote device.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @throws { BusinessError } 2900099 - Internal system error. For example, IPC error.
     *     Detailed error messages can be used to assist in locating the problem.
     * @throws { BusinessError } 2904000 - The a2dp sink service is not running.
     * @throws { BusinessError } 2904002 - The connection is rejected due to the connection policy.
     *     For example connection limit restrictions.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic
     * @since 26.1.0 static
     */
    connect(deviceId: string): void;

    /**
     * Disconnects the A2DP Sink connection of a remote device.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @throws { BusinessError } 2900099 - Internal system error. For example, IPC error.
     *     Detailed error messages can be used to assist in locating the problem.
     * @throws { BusinessError } 2904000 - The a2dp sink service is not running.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic
     * @since 26.1.0 static
     */
    disconnect(deviceId: string): void;

    /**
     * Obtains the playback state of a device.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @returns { PlayingState } Playback state.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @throws { BusinessError } 2900099 - Internal system error. For example, IPC error.
     *     Detailed error messages can be used to assist in locating the problem.
     * @throws { BusinessError } 2904001 - The a2dp sink not connected.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic
     * @since 26.1.0 static
     */
    getPlayingState(deviceId: string): PlayingState;
  }

  /**
   * Defines the codec used by the Bluetooth media audio.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 11 dynamic
   * @since 23 static
   */
  interface CodecInfo {
    /**
     * Codec type. The default value is **CODEC_TYPE_SBC**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 11 dynamic
     * @since 23 static
     */
    codecType: CodecType;
    /**
     * Bit depth of each sampling point. The default value is **CODEC_BITS_PER_SAMPLE_NONE**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 11 dynamic
     * @since 23 static
     */
    codecBitsPerSample: CodecBitsPerSample;
    /**
     * Channel mode of the codec. The default value is **CODEC_CHANNEL_MODE_NONE**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 11 dynamic
     * @since 23 static
     */
    codecChannelMode: CodecChannelMode;
    /**
     * Sampling rate of the codec. The default value is **CODEC_SAMPLE_RATE_NONE**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 11 dynamic
     * @since 23 static
     */
    codecSampleRate: CodecSampleRate;
    /**
     * Bit rate of the codec. The default value is **CODEC_BIT_RATE_ABR**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 19 dynamic
     * @since 26.1.0 static
     */
    codecBitRate?: CodecBitRate;
    /**
     * Frame length of the codec. The default value is **CODEC_FRAME_LENGTH_10MS**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 19 dynamic
     * @since 26.1.0 static
     */
    codecFrameLength?: CodecFrameLength;
  }

  /**
   * Defines the capabilities supported by the Bluetooth media audio codec. The bit depth, channel mode, sampling rate,
   * bit rate, and frame length supported by different codecs are related to the capabilities of the audio receiver
   * device.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 19 dynamic
   * @since 26.1.0 static
   */
  interface CodecInfoList {
    /**
     * Codec type.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 19 dynamic
     * @since 26.1.0 static
     */
    codecType: CodecType;
    /**
     * Bit depth capability set supported by the codec.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 19 dynamic
     * @since 26.1.0 static
     */
    codecBitsPerSampleArray: CodecBitsPerSample[];
    /**
     * Audio channel mode capabilities supported by the codec.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 19 dynamic
     * @since 26.1.0 static
     */
    codecChannelModeArray: CodecChannelMode[];
    /**
     * Sampling rate capabilities supported by the codec.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 19 dynamic
     * @since 26.1.0 static
     */
    codecSampleRateArray: CodecSampleRate[];
    /**
     * Bit rate capabilities supported by the codec.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 19 dynamic
     * @since 26.1.0 static
     */
    codecBitRateArray: CodecBitRate[];
    /**
     * Frame length capabilities supported by the codec.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 19 dynamic
     * @since 26.1.0 static
     */
    codecFrameLengthArray: CodecFrameLength[];
  }

  /**
   * Enumerates the Bluetooth media audio playback states.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 10 dynamic
   * @since 23 static
   */
  enum PlayingState {
    /**
     * Media audio is not played.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    STATE_NOT_PLAYING = 0,
    /**
     * Media audio is being played.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    STATE_PLAYING = 1
  }

  /**
   * Enumerates the Bluetooth media audio codec types.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 11 dynamic
   * @since 23 static
   */
  enum CodecType {
    /**
     * Codec type unknown.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 11 dynamic
     * @since 23 static
     */
    CODEC_TYPE_INVALID = -1,
    /**
     * SBC - Sub-band Coding.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 11 dynamic
     * @since 23 static
     */
    CODEC_TYPE_SBC = 0,
    /**
     * AAC - Advanced Audio Coding.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 11 dynamic
     * @since 23 static
     */
    CODEC_TYPE_AAC = 1,
    /**
     * L2HC - Low Latency High-definition Codec.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 11 dynamic
     * @since 23 static
     */
    CODEC_TYPE_L2HC = 2,
    /**
     * L2HCST - Low Latency High-definition Codec Standard.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 13 dynamic
     * @since 23 static
     */
    CODEC_TYPE_L2HCST = 3,
    /**
     * LDAC - Low Delay Audio Codec.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 13 dynamic
     * @since 23 static
     */
    CODEC_TYPE_LDAC = 4
  }

  /**
   * Enumerates the audio channel modes of Bluetooth media audio codec. A channel mode indicates the number of
   * independent spatial signal paths during audio playback. It affects the stereo effect and spatial positioning of the
   * audio.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 11 dynamic
   * @since 23 static
   */
  enum CodecChannelMode {
    /**
     * Channel unknown.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 11 dynamic
     * @since 23 static
     */
    CODEC_CHANNEL_MODE_NONE = 0,
    /**
     * Mono.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 11 dynamic
     * @since 23 static
     */
    CODEC_CHANNEL_MODE_MONO = 1,
    /**
     * Stereo.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 11 dynamic
     * @since 23 static
     */
    CODEC_CHANNEL_MODE_STEREO = 2
  }

  /**
   * Enumerates the bit depths of the Bluetooth media codec. A bit depth indicates the number of bits used by the
   * Bluetooth audio signal in the digital representation, in units of bit. It determines the dynamic range and
   * precision that can be represented by each sampling point.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 11 dynamic
   * @since 23 static
   */
  enum CodecBitsPerSample {
    /**
     * Bit depth unknown.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 11 dynamic
     * @since 23 static
     */
    CODEC_BITS_PER_SAMPLE_NONE = 0,
    /**
     * 16bit
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 11 dynamic
     * @since 23 static
     */
    CODEC_BITS_PER_SAMPLE_16 = 1,
    /**
     * 24bit
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 11 dynamic
     * @since 23 static
     */
    CODEC_BITS_PER_SAMPLE_24 = 2,
    /**
     * 32bit
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 11 dynamic
     * @since 23 static
     */
    CODEC_BITS_PER_SAMPLE_32 = 3
  }

  /**
   * Enumerates the sampling rates of the Bluetooth media audio codec. A sampling rate indicates the number of times
   * that Bluetooth audio is sampled per second, in units of Hz. It affects the audio quality and transmission
   * efficiency.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 11 dynamic
   * @since 23 static
   */
  enum CodecSampleRate {
    /**
     * Sampling rate unknown.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 11 dynamic
     * @since 23 static
     */
    CODEC_SAMPLE_RATE_NONE = 0,
    /**
     * 44.1kHz
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 11 dynamic
     * @since 23 static
     */
    CODEC_SAMPLE_RATE_44100 = 1,
    /**
     * 48kHz
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 11 dynamic
     * @since 23 static
     */
    CODEC_SAMPLE_RATE_48000 = 2,
    /**
     * 88.2kHz
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 11 dynamic
     * @since 23 static
     */
    CODEC_SAMPLE_RATE_88200 = 3,
    /**
     * 96kHz
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 11 dynamic
     * @since 23 static
     */
    CODEC_SAMPLE_RATE_96000 = 4,
    /**
     * 176.4kHz
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 11 dynamic
     * @since 23 static
     */
    CODEC_SAMPLE_RATE_176400 = 5,
    /**
     * 192kHz
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 11 dynamic
     * @since 23 static
     */
    CODEC_SAMPLE_RATE_192000 = 6
  }

  /**
   * Enumerates the bit rates of the Bluetooth media audio codec. A bit rate indicates the amount of audio data
   * transmitted per unit time, in units of kbit/s. The bit rate affects the audio quality and transmission bandwidth.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 19 dynamic
   * @since 26.1.0 static
   */
  enum CodecBitRate {
    /**
     * 96kbps
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 19 dynamic
     * @since 26.1.0 static
     */
    CODEC_BIT_RATE_96000 = 0,
    /**
     * 128kbps
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 19 dynamic
     * @since 26.1.0 static
     */
    CODEC_BIT_RATE_128000 = 1,
    /**
     * 192kbps
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 19 dynamic
     * @since 26.1.0 static
     */
    CODEC_BIT_RATE_192000 = 2,
    /**
     * 256kbps
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 19 dynamic
     * @since 26.1.0 static
     */
    CODEC_BIT_RATE_256000 = 3,
    /**
     * 320kbps
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 19 dynamic
     * @since 26.1.0 static
     */
    CODEC_BIT_RATE_320000 = 4,
    /**
     * 480kbps
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 19 dynamic
     * @since 26.1.0 static
     */
    CODEC_BIT_RATE_480000 = 5,
    /**
     * 640kbps
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 19 dynamic
     * @since 26.1.0 static
     */
    CODEC_BIT_RATE_640000 = 6,
    /**
     * 960kbps
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 19 dynamic
     * @since 26.1.0 static
     */
    CODEC_BIT_RATE_960000 = 7,
    /**
     * Adaptive bit rate (automatically adjusted based on Bluetooth link quality).
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 19 dynamic
     * @since 26.1.0 static
     */
    CODEC_BIT_RATE_ABR = 8,
    /**
     * 1500kbps
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 21 dynamic
     * @since 26.1.0 static
     */
    CODEC_BIT_RATE_1500000 = 9,
    /**
     * 2300kbps
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 21 dynamic
     * @since 26.1.0 static
     */
    CODEC_BIT_RATE_2300000 = 10
  }

  /**
   * Enumerates frame lengths of the Bluetooth media audio codec. A frame length indicates the playback duration of an
   * audio frame, in ms. The frame length affects the audio transmission delay and efficiency.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 19 dynamic
   * @since 26.1.0 static
   */
  enum CodecFrameLength {
    /**
     * 5 ms
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 19 dynamic
     * @since 26.1.0 static
     */
    CODEC_FRAME_LENGTH_5MS = 0,
    /**
     * 10 ms
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 19 dynamic
     * @since 26.1.0 static
     */
    CODEC_FRAME_LENGTH_10MS = 1
  }
}

export default a2dp;