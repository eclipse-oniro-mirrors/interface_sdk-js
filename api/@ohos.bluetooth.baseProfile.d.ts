/*
 * Copyright (c) 2023-2024 Huawei Device Co., Ltd.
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
 * @file Bluetooth baseProfile Module
 * @kit ConnectivityKit
 */

import type { AsyncCallback, Callback } from './@ohos.base';
import type constant from './@ohos.bluetooth.constant';

/**
 * This module provides the basic common methods for different Bluetooth technology protocols. It offers common
 * capabilities such as querying the connection status, subscribing to connection status updates, and unsubscribing from
 * connection status updates for Bluetooth [profiles](docroot://connectivity/bluetooth/terminology.md#profile) such as
 * [A2DP](docroot://connectivity/bluetooth/terminology.md#a2dp),
 * [HFP](docroot://connectivity/bluetooth/terminology.md#hfp) and
 * [PAN](docroot://connectivity/bluetooth/terminology.md#pan). This module is suitable for scenarios where the
 * connection status of multiple Bluetooth profiles needs to be managed in a unified manner within an app.
 *
 * @syscap SystemCapability.Communication.Bluetooth.Core
 * @stagemodelonly
 * @crossplatform [since 13]
 * @since 10 dynamic
 * @since 23 static
 */
declare namespace baseProfile {
  /**
   * Represents the profile connection status between the local and peer Bluetooth devices.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @since 10 dynamic
   * @since 23 static
   */
  type ProfileConnectionState = constant.ProfileConnectionState;

  /**
   * Enumerates the profile connection strategies.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 10 dynamic
   * @since 23 static
   */
  export enum ConnectionStrategy {
    /**
     * Default connection strategy to use when the device is not paired.
     *
     * This API is a system API.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 10 dynamic
     * @since 23 static
     */
    CONNECTION_STRATEGY_UNSUPPORTED = 0,
    /**
     * Connection strategy to use when the device is allowed to accept or initiate pairing.
     *
     * This API is a system API.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 10 dynamic
     * @since 23 static
     */
    CONNECTION_STRATEGY_ALLOWED = 1,
    /**
     * Connection strategy to use when the device is not allowed to accept or initiate pairing.
     *
     * This API is a system API.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 10 dynamic
     * @since 23 static
     */
    CONNECTION_STRATEGY_FORBIDDEN = 2
  }

  /**
   * Enumerates the reasons of profile disconnection.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @since 12 dynamic
   * @since 23 static
   */
  enum DisconnectCause {
    /**
     * The user proactively disconnects the connection.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @since 12 dynamic
     * @since 23 static
     */
    USER_DISCONNECT = 0,
    /**
     * The connection request needs to be initiated from the keyboard.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    CONNECT_FROM_KEYBOARD = 1,
    /**
     * The connection request needs to be initiated from the mouse.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    CONNECT_FROM_MOUSE = 2,
    /**
     * The connection request needs to be initiated from the head unit.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    CONNECT_FROM_CAR = 3,
    /**
     * The number of connections exceeds the limit.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    TOO_MANY_CONNECTED_DEVICES = 4,
    /**
     * Internal error.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    CONNECT_FAIL_INTERNAL = 5
  }

  /**
   * Defines the parameters for the profile connection status change between the local and peer Bluetooth devices.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @since 10 dynamic
   * @since 23 static
   */
  export interface StateChangeParam {
    /**
     * Address of the peer device, for example, XX:XX:XX:XX:XX:XX.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    deviceId: string;

    /**
     * Profile connection status.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    state: ProfileConnectionState;

    /**
     * Reason of profile disconnection.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @since 12 dynamic
     * @since 23 static
     */
    cause: DisconnectCause;

    /**
     * [PAN](docroot://connectivity/bluetooth/terminology.md#pan) role of the current peer device. This field is
     * returned only when the PAN profile connection status changes. It does not exist in non-PAN scenarios.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    role?: PanRole;
  }

  /**
   * Enumerates the PAN roles.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 26.0.0 dynamic
   * @since 26.1.0 static
   */
  enum PanRole {
    /**
     * [NAP](docroot://connectivity/bluetooth/terminology.md#nap) role.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    ROLE_PANNAP = 0,
    /**
     * [PANU](docroot://connectivity/bluetooth/terminology.md#panu) role.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    ROLE_PANU = 1
  }

  /**
   * **BaseProfile** class, which provides common capabilities such as obtaining the connection status and listening for
   * connection status changes. For example, profiles such as
   * [A2dpSourceProfile]{@link @ohos.bluetooth.a2dp:a2dp.A2dpSourceProfile} and
   * [HandsFreeAudioGatewayProfile]{@link @ohos.bluetooth.hfp:hfp.HandsFreeAudioGatewayProfile} are inherited from this
   * class.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @since 10 dynamic
   * @since 23 static
   */
  export interface BaseProfile {
    /**
     * Sets the profile connection strategy for this device. This API uses a promise to return the result. For example,
     * when managing Bluetooth devices, you can call this API to set the connection strategy for a specific device to
     * allow or prevent it from automatically initiating or accepting pairing requests.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { string } deviceId - Address of the device to pair, for example, XX:XX:XX:XX:XX:XX.
     * @param { ConnectionStrategy } strategy - Profile connection strategy to set.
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
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 10 dynamic
     * @since 23 static
     */
    setConnectionStrategy(deviceId: string, strategy: ConnectionStrategy): Promise<void>;

    /**
     * Sets the profile connection strategy for this device. This API uses an asynchronous callback to return the
     * result. For example, when managing Bluetooth devices, you can call this API to set the connection strategy for a
     * specific device to allow or prevent it from automatically initiating or accepting pairing requests.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { string } deviceId - Address of the device to pair, for example, XX:XX:XX:XX:XX:XX.
     * @param { ConnectionStrategy } strategy - Profile connection strategy to set.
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
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 10 dynamic
     * @since 23 static
     */
    setConnectionStrategy(deviceId: string, strategy: ConnectionStrategy, callback: AsyncCallback<void>): void;

    /**
     * Obtains the profile connection strategy. This API uses an asynchronous callback to return the result. For
     * example, in Bluetooth device management, you can call this API to query the connection strategy of the current
     * device to display the strategy status or determine subsequent connection operations.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { string } deviceId - Address of the device to pair, for example, XX:XX:XX:XX:XX:XX.
     * @param { AsyncCallback<ConnectionStrategy> } callback - Callback used to return the result. If the connection
     *     strategy is obtained successfully, **err** is **undefined** and **data** is the connection strategy obtained.
     *     Otherwise, **err** is an error object.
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
     * @since 23 static
     */
    getConnectionStrategy(deviceId: string, callback: AsyncCallback<ConnectionStrategy>): void;

    /**
     * Obtains the profile connection strategy. This API uses a promise to return the result. For example, in Bluetooth
     * device management, you can call this API to query the connection strategy of the current device to display the
     * strategy status or determine subsequent connection operations.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { string } deviceId - Address of the device to pair, for example, XX:XX:XX:XX:XX:XX.
     * @returns { Promise<ConnectionStrategy> } Promise used to return the connection strategy obtained.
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
     * @since 23 static
     */
    getConnectionStrategy(deviceId: string): Promise<ConnectionStrategy>;

    /**
     * Obtains the list of peer devices that have connected to the profile of the local device. For example, in a
     * Bluetooth audio playback app, you can use this method to obtain the list of connected A2DP audio devices for
     * device display or management.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @returns { Array<string> } List of peer devices that have connected to the profile of the local device.
     *     <br>For security purposes, the device addresses obtained are virtual MAC addresses.
     *     <br>- The virtual address of a paired Bluetooth device will not change.
     *     <br>- If Bluetooth is disabled and then enabled again, the virtual address will change immediately.
     *     <br>- If the pairing is canceled, the Bluetooth subsystem will determine when to change the address based on
     *     the actual usage of the address. If the address is being used by another application, the address will not
     *     change immediately.
     *     <br>- To persistently save the address, call
     *     [access.addPersistentDeviceId]{@link @ohos.bluetooth.access:access.addPersistentDeviceId}.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    getConnectedDevices(): Array<string>;

    /**
     * Obtains the profile connection status between the local and peer devices. For example, in a Bluetooth app, you
     * can use this API to determine whether a device is connected, and then decide whether to initiate data transfer or
     * update the device connection status.
     *
     * <br>- Starting from API version 21, this API can be used to obtain the profile connection status by using the actual
     * MAC address of the peer device.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - Address of the peer device, for example, XX:XX:XX:XX:XX:XX.
     * @returns { ProfileConnectionState } Profile connection status.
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
     * @stagemodelonly
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    getConnectionState(deviceId: string): ProfileConnectionState;

    /**
     * Subscribes to profile connection status change events. This API uses an asynchronous callback to return the
     * result. For example, in a Bluetooth audio app, when the earphones are connected or disconnected, the playback
     * screen status is updated in real time or a message is displayed to notify the user.
     * In API version 26.0.0 and later, if the application uses the **ohos.permission.GET_BLUETOOTH_PEERS_MAC**
     * permission, the address type of the remote device is real. Otherwise, the address type of the remote
     * device is virtual.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { 'connectionStateChange' } type - Event type. The value **connectionStateChange** indicates a profile
     *     connection status change event.
     *     <br>This event is triggered when the profile connection status changes.
     * @param { Callback<StateChangeParam> } callback - Callback used to return the profile connection status.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
     *     <br>1. Mandatory parameters are left unspecified;
     *     <br>2. Incorrect parameter types;
     *     <br>3. Parameter verification failed. [since 10 - 24]
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @since 10 dynamic
     */
    on(type: 'connectionStateChange', callback: Callback<StateChangeParam>): void;

    /**
     * Subscribe the event reported when the profile connection state changes .
     * This API uses an asynchronous callback to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<StateChangeParam> } callback - Callback used to listen for event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 23]
     * @since 23 static
     */
    onConnectionStateChange(callback: Callback<StateChangeParam>): void;
    /**
     * Unsubscribes from profile connection status change events.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { 'connectionStateChange' } type - Event type. The value **connectionStateChange** indicates a profile
     *     connection status change event.
     * @param { Callback<StateChangeParam> } [callback] - Callback to unregister.
     *     <br>If this parameter is specified, it must be the same as the callback in
     *     [BaseProfile.on('connectionStateChange')]{@link @ohos.bluetooth.baseProfile:baseProfile.BaseProfile.on(type: 'connectionStateChange', callback: Callback<StateChangeParam>)}.
     *     In this case, the callback is canceled. If the passed callback is different from the registered callback, the
     *     subscription cannot be canceled. If no parameter is passed, all callbacks of the specified type are
     *     unregistered.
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
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @since 10 dynamic
     */
    off(type: 'connectionStateChange', callback?: Callback<StateChangeParam>): void;

    /**
     * Unsubscribe the event reported when the profile connection state changes .
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<StateChangeParam> } [callback] - Callback used to listen for event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @since 23 static
     */
    offConnectionStateChange(callback?: Callback<StateChangeParam>): void;
  }
}

export default baseProfile;