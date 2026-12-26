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
 * @file Bluetooth Connection Module
 * @kit ConnectivityKit
 */

import type { AsyncCallback, Callback } from './@ohos.base';
import type constant from './@ohos.bluetooth.constant';
import type common from './@ohos.bluetooth.common';

/**
 * The **connection** module provides capabilities such as Bluetooth device pairing, connection, status query, device
 * scanning and discovery, scanning mode setting, battery level information obtaining, and event subscription. It is
 * applicable to scenarios where Bluetooth device discovery, pairing, connection, and information query need to be
 * implemented in an app.
 *
 * @syscap SystemCapability.Communication.Bluetooth.Core
 * @stagemodelonly
 * @crossplatform [since 13]
 * @atomicservice [since 12]
 * @since 10 dynamic
 * @since 23 static
 */
declare namespace connection {
  /**
   * Connection state of the Profile protocol of a Bluetooth device. The Profile protocols include A2DP (Advanced Audio
   * Distribution Profile), HFP (Hands-Free Profile), and HID (Human Interface Device).
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @since 10 dynamic
   * @since 23 static
   */
  type ProfileConnectionState = constant.ProfileConnectionState;

  /**
   * Enumerates the Bluetooth profile protocols.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @since 10 dynamic
   * @since 23 static
   */
  type ProfileId = constant.ProfileId;

  /**
   * UUID of the Bluetooth Profile protocol.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi [since 10 - 11]
   * @publicapi [since 12]
   * @stagemodelonly
   * @crossplatform [since 13]
   * @since 10 dynamic
   * @since 23 static
   */
  type ProfileUuids = constant.ProfileUuids;

  /**
   * Enumerates the types of Bluetooth devices. This is a standard field in the Bluetooth protocol.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @since 10 dynamic
   * @since 23 static
   */
  type MajorClass = constant.MajorClass;

  /**
   * Subtype of the Bluetooth device, further classified based on
   * [MajorClass]{@link @ohos.bluetooth.constant:constant.MajorClass}. A standard Bluetooth protocol field.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @since 10 dynamic
   * @since 23 static
   */
  type MajorMinorClass = constant.MajorMinorClass;

  /**
   * Defines the address information of a Bluetooth device, including the address and address type.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 21 dynamic
   * @since 26.1.0 static
   */
  type BluetoothAddress = common.BluetoothAddress;

  /**
   * Obtains the connection state of a Bluetooth profile. The parameter ProfileId is optional.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { ProfileId } [profileId] - Enum value of the profile. If ProfileId is carried, the connection state of the
   *     specified profile is returned. If ProfileId is not carried, the connection states of all supported profiles are
   *     checked and returned in the following priority order:
   *     <br>- If a connected profile exists,
   *     [STATE_CONNECTED]{@link @ohos.bluetooth.constant:constant.ProfileConnectionState} is returned.
   *     <br>- If a connecting profile exists,
   *     [STATE_CONNECTING]{@link @ohos.bluetooth.constant:constant.ProfileConnectionState} is returned.
   *     <br>- If a disconnecting profile exists,
   *     [STATE_DISCONNECTING]{@link @ohos.bluetooth.constant:constant.ProfileConnectionState} is returned.
   *     <br>- If none of the preceding conditions is met,
   *     [STATE_DISCONNECTED]{@link @ohos.bluetooth.constant:constant.ProfileConnectionState} is returned.
   * @returns { ProfileConnectionState } Connection state of the profile.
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
  function getProfileConnectionState(profileId?: ProfileId): ProfileConnectionState;

  /**
   * Initiates the pairing process with a peer Bluetooth device. This API uses an asynchronous callback to return the
   * result.
   *
   * <br>- If the developer does not know the [address type]{@link @ohos.bluetooth.common:common.BluetoothAddressType} of
   * the target device, it is recommended to call this API to initiate pairing.
   * <br>- The Bluetooth pairing state is obtained through the callback result of
   * [on('bondStateChange')]{@link @ohos.bluetooth.connection:connection.on(type: 'bondStateChange', callback: Callback<BondStateParam>)}.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { string } deviceId - Address of the peer Bluetooth device to be paired, for example, "XX:XX:XX:XX:XX:XX".
   * @param { AsyncCallback<void> } callback - Callback used to return the result. If pairing is successful, **err** is
   *     **undefined**. Otherwise, **err** is an error object.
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
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  function pairDevice(deviceId: string, callback: AsyncCallback<void>): void;

  /**
   * Initiates the pairing process with a peer Bluetooth device. This API uses a promise to return the result
   * asynchronously.
   *
   * <br>- If the developer does not know the [address type]{@link @ohos.bluetooth.common:common.BluetoothAddressType} of
   * the target device, it is recommended to call this API to initiate pairing.
   * <br>- The Bluetooth pairing state is obtained through the callback result of
   * [on('bondStateChange')]{@link @ohos.bluetooth.connection:connection.on(type: 'bondStateChange', callback: Callback<BondStateParam>)}.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { string } deviceId - Address of the peer Bluetooth device to be paired, for example, "XX:XX:XX:XX:XX:XX".
   * @returns { Promise<void> } Promise that returns no value.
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
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  function pairDevice(deviceId: string): Promise<void>;

  /**
   * Initiates the pairing process with a peer Bluetooth device. This API uses a promise to return the result
   * asynchronously.
   *
   * <br>- If the developer knows the MAC address and
   * [address type]{@link @ohos.bluetooth.common:common.BluetoothAddressType} of the target device, it is recommended to
   * call this API to initiate pairing.
   * <br>- The Bluetooth pairing state is obtained through the callback result of
   * [on('bondStateChange')]{@link @ohos.bluetooth.connection:connection.on(type: 'bondStateChange', callback: Callback<BondStateParam>)}.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { BluetoothAddress } deviceId - Address information of the peer Bluetooth device to be paired, including the
   *     address and address type.
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform
   * @since 21 dynamic
   * @since 26.1.0 static
   */
  function pairDevice(deviceId: BluetoothAddress): Promise<void>;

  /**
   * Pairs a trusted device whose address is obtained in a non-Bluetooth scan mode (such as using NFC). This API uses an
   * asynchronous callback to return the result. You can obtain the Bluetooth pairing status from the callback of
   * [on('bondStateChange')]{@link @ohos.bluetooth.connection:connection.on(type: 'bondStateChange', callback: Callback<BondStateParam>)}.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
   * @param { string } deviceId - Address of the remote device to pair, for example, XX:XX:XX:XX:XX:XX.
   * @param { BluetoothTransport } transport - Transport mode used for pairing with a remote device.
   *     <br>- If the Bluetooth Classic (BR/EDR) or Bluetooth Low Energy (BLE) mode is used, pass in
   *     **TRANSPORT_BR_EDR** or **TRANSPORT_LE**.
   *     <br>- If you are not sure which transport mode is used, pass in **TRANSPORT_DUAL**<sup>20+</sup> or
   *     **TRANSPORT_UNKNOWN**<sup>20+</sup>. The Bluetooth subsystem will decide the transport mode based on the actual
   *     situation.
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
   * @stagemodelonly
   * @since 10 dynamic
   * @since 23 static
   */
  function pairCredibleDevice(deviceId: string, transport: BluetoothTransport, callback: AsyncCallback<void>): void;

  /**
   * Pairs a trusted device whose address is obtained in a non-Bluetooth scan mode (such as using NFC). This API uses a
   * promise to return the result. You can obtain the Bluetooth pairing status from the callback of
   * [on('bondStateChange')]{@link @ohos.bluetooth.connection:connection.on(type: 'bondStateChange', callback: Callback<BondStateParam>)}.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
   * @param { string } deviceId - Address of the remote device to pair, for example, XX:XX:XX:XX:XX:XX.
   * @param { BluetoothTransport } transport - Transport mode used for pairing with a remote device.
   *     <br>- If the Bluetooth Classic (BR/EDR) or Bluetooth Low Energy (BLE) mode is used, pass in
   *     **TRANSPORT_BR_EDR** or **TRANSPORT_LE**.
   *     <br>- If you are not sure which transport mode is used, pass in **TRANSPORT_DUAL**<sup>20+</sup> or
   *     **TRANSPORT_UNKNOWN**<sup>20+</sup>. The Bluetooth subsystem will decide the transport mode based on the actual
   *     situation.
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
   * @stagemodelonly
   * @since 10 dynamic
   * @since 23 static
   */
  function pairCredibleDevice(deviceId: string, transport: BluetoothTransport): Promise<void>;

  /**
   * Initiates pairing with the peer Bluetooth device through the out-of-band (
   * [OOB](docroot://connectivity/bluetooth/terminology.md#oob)) communication mechanism. The OOB data required by this
   * API can be generated by [generateLocalOobData]{@link connection.generateLocalOobData} and transmitted to the local
   * end through the out-of-band channel. This API uses a promise to return the result.
   *
   * <br>- You can obtain the Bluetooth pairing status from the callback of
   * [on('bondStateChange')]{@link @ohos.bluetooth.connection:connection.on(type: 'bondStateChange', callback: Callback<BondStateParam>)}.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { BluetoothTransport } transport - Transport mode used for pairing with a peer device.
   *     <br>- If BR/EDR is used, pass **TRANSPORT_BR_EDR**. If BLE is used, pass **TRANSPORT_LE**. Other
   *     [BluetoothTransport]{@link connection.BluetoothTransport} types are not supported.
   * @param { OobData | null } p192Data - OOB data used during pairing. P-192 is an elliptic curve algorithm with a 192-
   *     bit key length. It was widely used in legacy pairing schemes of Bluetooth 4.1 and earlier versions.
   *     <br>- If this value is not used, pass null.
   *     <br>- At least one of **p192Data** and **p256Data** must be passed. If both of them are passed, **p256Data**
   *     takes effect whereas **p192Data** does not.
   * @param { OobData | null } p256Data - OOB data used during pairing. P-256 is an elliptic curve algorithm with a 256-
   *     bit key length. It has been the core of secure connections since Bluetooth 4.2. Compared with P-192 OOB data, P
   *     -256 OOB data has stronger anti-attack capability and confidentiality. **p256Data** is recommended unless the
   *     device needs to be compatible with Bluetooth 4.1 or earlier.
   *     <br>- If this value is not used, pass null.
   *     <br>- At least one of **p192Data** and **p256Data** must be passed. If both of them are passed, **p256Data**
   *     takes effect whereas **p192Data** does not.
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 23 dynamic
   * @since 26.1.0 static
   */
  function pairDeviceOutOfBand(transport: BluetoothTransport, p192Data: OobData | null,
    p256Data: OobData | null): Promise<void>;

  /**
   * Starts pairing with the specific remote Bluetooth device using the Out Of Band mechanism.
   * This function is asynchronous, and the pairing status is obtained by listening to the bondStateChange event.
   * If both p192Data and p256Data are not used, the function call will fail.
   * If both p192Data and p256Data are used simultaneously, p256Data takes effect.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { string } deviceId - Indicates device ID. For example, "11:22:33:AA:BB:FF".
   * @param { BluetoothTransport } transport - Indicates the transport of a remote Bluetooth device.
   * @param { OobData } [p192Data] - The out-of-band data (P192).
   * @param { OobData } [p256Data] - The out-of-band data (P256).
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   * @since 26.1.0 static
   */
  function startPairOutOfBand(deviceId: string, transport: BluetoothTransport, p192Data?: OobData,
    p256Data?: OobData): Promise<void>;

  /**
   * Removes a paired remote device. This API uses an asynchronous callback to return the result.
   *
   * From API version 26.1.0, when a third-party application calls this API, a system confirmation dialog box is
   * displayed before the paired device is deleted. The pairing is removed only after the user confirms in the
   * dialog box.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { string } deviceId - MAC address of the remote device to cancel, consisting of 12 hexadecimal characters and 5 colons (:), for example, 11:22:33:AA:BB:FF.
   * @param { AsyncCallback<void> } callback - Callback used to return the result. If the operation is successful,
   *     **err** is **undefined**. Otherwise, **err** is an error object.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API. [since 10 - 26.0.1]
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
   * @throws { BusinessError } 2900013 - The user did not respond. [since 26.1.0]
   * @throws { BusinessError } 2900014 - The user refused the action. [since 26.1.0]
   * @throws { BusinessError } 2900016 - Device unpaired. [since 26.1.0]
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi [since 10 - 26.0.1]
   * @publicapi [since 26.1.0]
   * @stagemodelonly
   * @since 10 dynamic
   * @since 23 static
   */
  function cancelPairedDevice(deviceId: string, callback: AsyncCallback<void>): void;

  /**
   * Removes a paired remote device. This API uses a promise to return the result.
   *
   * From API version 26.1.0, when a third-party application calls this API, a system confirmation dialog box is
   * displayed before the paired device is deleted. The pairing is removed only after the user confirms in the
   * dialog box.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { string } deviceId - MAC address of the remote device to cancel, consisting of 12 hexadecimal characters and 5 colons (:), for example, 11:22:33:AA:BB:FF.
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed.
   *     A non-system application calls a system API. [since 10 - 26.0.1]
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
   * @throws { BusinessError } 2900013 - The user did not respond. [since 26.1.0]
   * @throws { BusinessError } 2900014 - The user refused the action. [since 26.1.0]
   * @throws { BusinessError } 2900016 - Device unpaired. [since 26.1.0]
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi [since 10 - 26.0.1]
   * @publicapi [since 26.1.0]
   * @stagemodelonly
   * @since 10 dynamic
   * @since 23 static
   */
  function cancelPairedDevice(deviceId: string): Promise<void>;

  /**
   * Cancels the pairing of a device. Unlike **cancelPairedDevice** which is used to delete a paired device, this API is
   * used to cancel an ongoing pairing process. This API uses an asynchronous callback to return the result.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { string } deviceId - MAC address of the remote device to cancel, consisting of 12 hexadecimal characters and 5 colons (:), for example, XX:XX:XX:XX:XX:XX.
   * @param { AsyncCallback<void> } callback - Callback used to return the result. If the operation is successful,
   *     **err** is **undefined**. Otherwise, **err** is an error object.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed.
   *     A non-system application calls a system API. [since 10 - 26.0.1]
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
   * @throws { BusinessError } 2900018 - The pairing is initiated by another application and cannot be
   *     cancelled. [since 26.1.0]
   * @throws { BusinessError } 2900019 - The device is not in the pairing state. [since 26.1.0]
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi [since 10 - 26.0.1]
   * @publicapi [since 26.1.0]
   * @stagemodelonly
   * @since 10 dynamic
   * @since 23 static
   */
  function cancelPairingDevice(deviceId: string, callback: AsyncCallback<void>): void;

  /**
   * Cancels the pairing of a device. Unlike **cancelPairedDevice** which is used to delete a paired device, this API is
   * used to cancel an ongoing pairing process. This API uses a promise to return the result.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { string } deviceId - MAC address of the remote device to cancel, consisting of 12 hexadecimal characters and 5 colons (:), for example, XX:XX:XX:XX:XX:XX.
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed.
   *     A non-system application calls a system API. [since 10 - 26.0.1]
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
   * @throws { BusinessError } 2900018 - The pairing is initiated by another application and cannot be
   *     cancelled. [since 26.1.0]
   * @throws { BusinessError } 2900019 - The device is not in the pairing state. [since 26.1.0]
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi [since 10 - 26.0.1]
   * @publicapi [since 26.1.0]
   * @stagemodelonly
   * @since 10 dynamic
   * @since 23 static
   */
  function cancelPairingDevice(deviceId: string): Promise<void>;

  /**
   * Obtains the name of the peer Bluetooth device.
   *
   * <br>- Starting from API version 21, this API can be used to obtain the device name by using the actual MAC address of
   * the peer device.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { string } deviceId - Address of the peer device, for example, "XX:XX:XX:XX:XX:XX".
   * @returns { string } Device name returned as a string.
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
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   */
  function getRemoteDeviceName(deviceId: string): string;

  /**
   * Obtains the name of the peer Bluetooth device, where alias is an optional parameter.
   *
   * <br>- Starting from API version 21, this API can be used to obtain the device name by using the actual MAC address of
   * the peer device.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { string } deviceId - Address of the peer device, for example, "XX:XX:XX:XX:XX:XX".
   * @param { boolean } [alias] - Whether to obtain the alias of the peer Bluetooth device.
   *     <br>- If alias is carried, whether to obtain the alias of the peer Bluetooth device is determined by alias:
   *     true indicates obtaining the alias of the peer Bluetooth device, and false indicates obtaining the original
   *     name of the peer Bluetooth device.
   *     <br>- If alias is not carried, the default value is true, and the alias of the peer Bluetooth device is
   *     returned.
   * @returns { string } Device name returned in string format.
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
   * @throws { BusinessError } 2900099 - Failed to obtain the name or alias of the peer Bluetooth device.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @atomicservice
   * @since 16 dynamic
   * @since 23 static
   */
  function getRemoteDeviceName(deviceId: string, alias?: boolean): string;

  /**
   * Obtains the class of the peer Bluetooth device.
   *
   * <br>- Starting from API version 18, this API no longer verifies the ohos.permission.ACCESS_BLUETOOTH permission.
   * <br>- Starting from API version 21, this API can be used to obtain the device class information by using the actual MAC
   * address of the peer device.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH [since 10 - 17]
   * @param { string } deviceId - Address of the peer device, for example, "XX:XX:XX:XX:XX:XX".
   * @returns { DeviceClass } Class of the peer device.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API. [since 10 - 17]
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
   * @stagemodelonly
   * @crossplatform [since 13]
   * @since 10 dynamic
   * @since 23 static
   */
  function getRemoteDeviceClass(deviceId: string): DeviceClass;

  /**
   * Obtains the transport type of the peer Bluetooth device.
   *
   * <br>- Starting from API version 21, this API can be used to obtain the transport type of the device by using the actual
   * MAC address of the peer device.
   *
   * @param { string } deviceId - Address of the peer device, for example, "XX:XX:XX:XX:XX:XX".
   * @returns { BluetoothTransport } Transport type of the peer device.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @throws { BusinessError } 2900099 - Get transport failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 20 dynamic
   * @since 26.1.0 static
   */
  function getRemoteDeviceTransport(deviceId: string): BluetoothTransport;

  /**
   * Obtains the name of the local Bluetooth device.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @returns { string } Name of the local Bluetooth device.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @since 10 dynamic
   * @since 23 static
   */
  function getLocalName(): string;

  /**
   * Obtains the address set of paired Bluetooth devices.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @returns { Array<string> } Address set of paired Bluetooth devices.
   *     <br>For information security purposes, the device address obtained here is a virtual MAC address.
   *     <br>- The address of a paired device does not change.
   *     <br>- If Bluetooth is restarted on the device, the virtual address obtained again changes immediately.
   *     <br>- If pairing is canceled, the Bluetooth subsystem determines when to change the address based on its actual
   *     usage. If another application is using the address, it will not be changed immediately.
   *     <br>- To persist the address, use the
   *     [access.addPersistentDeviceId]{@link @ohos.bluetooth.access:access.addPersistentDeviceId} method.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  function getPairedDevices(): Array<string>;

  /**
   * Obtains the pairing state of the peer Bluetooth device.
   *
   * <br>- Starting from API version 21, this API can be used to obtain the pairing state by using the actual MAC address of
   * the peer device.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { string } deviceId - Address of the peer device, for example, "XX:XX:XX:XX:XX:XX".
   * @returns { BondState } Bluetooth pairing state of the device.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 11 dynamic
   * @since 23 static
   */
  function getPairState(deviceId: string): BondState;

  /**
   * Confirms the result of a pairing request after receiving the pairing request event from the peer Bluetooth device.
   *
   * <br>- The pairing request from the peer Bluetooth device is obtained through the callback result of
   * [on('pinRequired')]{@link connection.on(type: 'pinRequired', callback: Callback<PinRequiredParam>)}.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
   * @param { string } deviceId - Address of the peer device, for example, "XX:XX:XX:XX:XX:XX".
   * @param { boolean } accept - Whether to accept the pairing request from the peer device. The value true means to
   *     accept the request, and false means the opposite.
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
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 10 dynamic
   * @since 23 static
   */
  function setDevicePairingConfirmation(deviceId: string, accept: boolean): void;

  /**
   * During Bluetooth pairing, a dialog box prompts the user to enter a personal identification number (PIN). Call this
   * API to set the PIN and complete Bluetooth pairing. This API uses an asynchronous callback to return the result.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { string } deviceId - MAC address of the peer device, for example, "XX:XX:XX:XX:XX:XX".
   * @param { string } code - PIN entered by the user. The number of characters ranges from (0, 16], for example, "12345
   *     ".
   * @param { AsyncCallback<void> } callback - Callback used to return the result. If the PIN is set successfully,
   *     **err** is **undefined**. Otherwise, **err** is an error object.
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
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 10 dynamic
   * @since 23 static
   */
  function setDevicePinCode(deviceId: string, code: string, callback: AsyncCallback<void>): void;

  /**
   * Sets the PIN used to complete Bluetooth pairing. This API uses a promise to return the result.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { string } deviceId - MAC address of the peer device, for example, "XX:XX:XX:XX:XX:XX".
   * @param { string } code - PIN entered by the user. The number of characters ranges from (0, 16], for example, "12345
   *     ".
   * @returns { Promise<void> } Promise that returns no value.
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
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 10 dynamic
   * @since 23 static
   */
  function setDevicePinCode(deviceId: string, code: string): Promise<void>;

  /**
   * Sets the name of the local Bluetooth device. The name cannot be an empty string; otherwise, the operation fails.
   *
   * > **NOTE**
   *
   * > This API is supported since API version 10 and deprecated since API version 12 for security and sensitive
   * > information concerns. No substitute is provided. To change the Bluetooth device name of the local device, you can
   * > do so in the system settings.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { string } name - Bluetooth name to set. The name length ranges from (0, 248], in bytes.
   * @throws { BusinessError } 201 - Permission denied.
   * @throws { BusinessError } 401 - Invalid parameter. Possible causes: 1. Mandatory parameters are left unspecified.
   *     <br>2. Incorrect parameter types. 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 10 dynamic
   * @since 26.0.1 static
   * @deprecated since 12
   */
  function setLocalName(name: string): void;

  /**
   * Sets the Bluetooth scan mode to determine whether the local device can be connected or discovered. Used together
   * with [onScanModeChange]{@link connection.onScanModeChange(callback: Callback<ScanMode>)}, this API allows real-time
   * listening for Bluetooth scan mode change events.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { ScanMode } mode - Bluetooth scan mode to set. If the scan times out (**duration** is not **0**) when the
   *     scan mode is **SCAN_MODE_GENERAL_DISCOVERABLE**, the scan mode will be reset to **SCAN_MODE_CONNECTABLE**.
   * @param { int } duration - Duration during which the device can be discovered, in milliseconds. If the value is set
   *     to **0**, the device can be discovered permanently.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 10 dynamic
   * @since 23 static
   */
  function setBluetoothScanMode(mode: ScanMode, duration: int): void;

  /**
   * Obtains the Bluetooth scan mode. Used together with
   * [onScanModeChange]{@link connection.onScanModeChange(callback: Callback<ScanMode>)}, this API can listen for
   * Bluetooth scan mode change events in real time.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @returns { ScanMode } Bluetooth scan mode.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @since 10 dynamic
   * @since 23 static
   */
  function getBluetoothScanMode(): ScanMode;

  /**
   * Starts Bluetooth scanning to discover peer Bluetooth devices.
   *
   * <br>- This API supports discovering both classic Bluetooth devices and Bluetooth Low Energy devices. The entire
   * Bluetooth scanning process lasts about 12 seconds.
   * <br>- The scan results can be obtained through the callback function of
   * [connection.on('bluetoothDeviceFind')]{@link connection.on(type: 'bluetoothDeviceFind', callback: Callback<Array<string>>)},
   * supported since API version 10, or
   * [connection.on('discoveryResult')]{@link connection.on(type: 'discoveryResult', callback: Callback<Array<DiscoveryResult>>)},
   * supported since API version 18. It is recommended to use
   * [connection.on('discoveryResult')]{@link connection.on(type: 'discoveryResult', callback: Callback<Array<DiscoveryResult>>)},
   * which can obtain more device information.
   * <br>- Do not call this API repeatedly during scanning. You can use
   * [connection.isBluetoothDiscovering]{@link connection.isBluetoothDiscovering} to check whether Bluetooth is
   * currently scanning.
   * <br>- Calling [connection.stopBluetoothDiscovery]{@link connection.stopBluetoothDiscovery} stops the scanning process
   * started by this API. Only after scanning stops can the next Bluetooth scan be started.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  function startBluetoothDiscovery(): void;

  /**
   * Stops Bluetooth scanning.
   *
   * <br>- The scanning to be stopped is triggered by
   * [connection.startBluetoothDiscovery]{@link connection.startBluetoothDiscovery}.
   * <br>- When an application no longer needs to scan for devices, it must proactively call this method to stop scanning.
   * <br>- If scanning is not in progress, do not call this method repeatedly. (You can use
   * [connection.isBluetoothDiscovering]{@link connection.isBluetoothDiscovering} to check whether Bluetooth is
   * currently scanning.)
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  function stopBluetoothDiscovery(): void;

  /**
   * Checks whether the local Bluetooth device is in the Device Scan state.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @returns { boolean } Whether Bluetooth discovery is enabled. The value **true** indicates that a Device Scan is
   *     being initiated, and **false** indicates that no Device Scan is being initiated.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @since 11 dynamic
   * @since 23 static
   */
  function isBluetoothDiscovering(): boolean;

  /**
   * Obtains the profile UUIDs of the local device. This API uses an asynchronous callback to return the result.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { AsyncCallback<Array<ProfileUuids>> } callback - Callback used to return the result. If the operation is
   *     successful, **err** is **undefined**, and **data** is the set of profile protocol capabilities obtained.
   *     Otherwise, **err** is an error object.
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
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 10 dynamic
   * @since 23 static
   */
  function getLocalProfileUuids(callback: AsyncCallback<Array<ProfileUuids>>): void;

  /**
   * Obtains the profile UUIDs of the local device. This API uses a promise to return the result.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @returns { Promise<Array<ProfileUuids>> } Promise used to return the **ProfileUuids** array of the local device.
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
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 10 dynamic
   * @since 23 static
   */
  function getLocalProfileUuids(): Promise<Array<ProfileUuids>>;

  /**
   * Obtains the profile protocol capabilities of the peer Bluetooth device, distinguished by UUID. This API uses an
   * asynchronous callback to return the result.
   *
   * <br>- It is recommended that this method be called only for paired devices.
   * <br>- Starting from API version 21, this API can be used to obtain the profile protocol capabilities by using the
   * actual MAC address of the peer device.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { string } deviceId - Address of the peer device, for example, "XX:XX:XX:XX:XX:XX".
   * @param { AsyncCallback<Array<ProfileUuids>> } callback - Callback used to return the result. If the UUIDs are
   *     obtained successfully, **err** is **undefined** and the returned value is the set of profile protocol
   *     capabilities; otherwise, **err** is an error object.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed.
   *     A non-system application calls a system API. [since 10 - 11]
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
   * @systemapi [since 10 - 11]
   * @publicapi [since 12]
   * @stagemodelonly
   * @crossplatform [since 13]
   * @since 10 dynamic
   * @since 23 static
   */
  function getRemoteProfileUuids(deviceId: string, callback: AsyncCallback<Array<ProfileUuids>>): void;

  /**
   * Obtains the profile protocol capabilities of the peer Bluetooth device, which are distinguished by UUID. This API
   * uses a promise to return the result.
   *
   * <br>- It is recommended that this method be called only for paired devices.
   * <br>- Starting from API version 21, this API can be used to obtain the profile protocol capabilities by using the
   * actual MAC address of the peer device.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { string } deviceId - Address of the peer device, for example, "XX:XX:XX:XX:XX:XX".
   * @returns { Promise<Array<ProfileUuids>> } Promise object used to return the set of supported profile protocol
   *     capabilities.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed.
   *     A non-system application calls a system API. [since 10 - 11]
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
   * @systemapi [since 10 - 11]
   * @publicapi [since 12]
   * @stagemodelonly
   * @crossplatform [since 13]
   * @since 10 dynamic
   * @since 23 static
   */
  function getRemoteProfileUuids(deviceId: string): Promise<Array<ProfileUuids>>;

  /**
   * Connects to the profiles (including A2DP, HFP, HID, and PAN) supported by the peer device. The Bluetooth subsystem
   * identifies the profile types supported by the peer device. This API uses an asynchronous callback to return the
   * result.
   *
   * <br>- For versions earlier than API version 26.0.0, call [connection.pairDevice]{@link connection.pairDevice} to
   * initiate pairing first. This API can be called only once within 30 seconds after each pairing is initiated.
   * <br>- Starting from API version 26.0.0, there is no time limit for calling this API for A2DP and HFP. You can call this
   * API at any time after calling [connection.pairDevice]{@link connection.pairDevice} to initiate pairing. For HID,
   * this API still needs to be called within 30 seconds after each pairing is initiated.
   * <br>- Upon successful pairing, you are advised to call [getRemoteProfileUuids]{@link connection.getRemoteProfileUuids}
   * to query the profiles supported by the target device. This API is called only if the target device supports the
   * profile required by the application.
   * <br>- This API must be used together with
   * [connection.disconnectAllowedProfiles]{@link connection.disconnectAllowedProfiles}.
   * <br>- Starting from API version 21, this API can be used to perform profile connection using the actual MAC address of
   * the peer device.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH [since 11 - 15]
   * @permission ohos.permission.ACCESS_BLUETOOTH [since 16]
   * @param { string } deviceId - MAC address of the peer device to connect, for example, "XX:XX:XX:XX:XX:XX".
   * @param { AsyncCallback<void> } callback - Callback used to return the result. If the connection is initiated
   *     successfully, **err** is **undefined**. Otherwise, **err** is an error object.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed.
   *     A non-system application calls a system API. [since 11 - 15]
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
   * @systemapi [since 11 - 15]
   * @publicapi [since 16]
   * @stagemodelonly
   * @since 11 dynamic
   * @since 23 static
   */
  function connectAllowedProfiles(deviceId: string, callback: AsyncCallback<void>): void;

  /**
   * Connects to the profiles (including A2DP, HFP, HID, and PAN) supported by the peer device. The Bluetooth subsystem
   * identifies the profile types supported by the peer device. This API uses a promise to return the result.
   *
   * <br>- For versions earlier than API version 26.0.0, call [connection.pairDevice]{@link connection.pairDevice} to
   * initiate pairing first. This API can be called only once within 30 seconds after each pairing is initiated.
   * <br>- Starting from API version 26.0.0, there is no time limit for calling this API for A2DP and HFP. You can call this
   * API at any time after calling [connection.pairDevice]{@link connection.pairDevice} to initiate pairing. For HID,
   * this API still needs to be called within 30 seconds after each pairing is initiated.
   * <br>- Upon successful pairing, you are advised to call [getRemoteProfileUuids]{@link connection.getRemoteProfileUuids}
   * to query the profiles supported by the target device. This API is called only if the target device supports the
   * profile required by the application.
   * <br>- This API must be used together with
   * [connection.disconnectAllowedProfiles]{@link connection.disconnectAllowedProfiles}.
   * <br>- Starting from API version 21, this API can be used to perform profile connection using the actual MAC address of
   * the peer device.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH [since 11 - 15]
   * @permission ohos.permission.ACCESS_BLUETOOTH [since 16]
   * @param { string } deviceId - MAC address of the peer device to connect, for example, "XX:XX:XX:XX:XX:XX".
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed.
   *     A non-system application calls a system API. [since 11 - 15]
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
   * @systemapi [since 11 - 15]
   * @publicapi [since 16]
   * @stagemodelonly
   * @since 11 dynamic
   * @since 23 static
   */
  function connectAllowedProfiles(deviceId: string): Promise<void>;

  /**
   * Disconnects all connected profiles for a remote device. This API uses an asynchronous callback to return the
   * result.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
   * @param { string } deviceId - Address of the remote device to disconnect, for example, XX:XX:XX:XX:XX:XX.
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
   * @stagemodelonly
   * @since 11 dynamic
   * @since 23 static
   */
  function disconnectAllowedProfiles(deviceId: string, callback: AsyncCallback<void>): void;

  /**
   * Obtains the battery information of the peer Bluetooth device. This API uses a promise to return the result
   * asynchronously.
   *
   * <br>- Changes in the battery information of the peer Bluetooth device are obtained through the callback result of
   * [on('batteryChange')]{@link connection.on(type: 'batteryChange', callback: Callback<BatteryInfo>)}.
   * <br>- Starting from API version 21, this API can be used to obtain the battery information by using the actual MAC
   * address of the peer device.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { string } deviceId - MAC address of the peer Bluetooth device, for example, "XX:XX:XX:XX:XX:XX".
   * @returns { Promise<BatteryInfo> } Promise object used to return the battery information object.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
   *     <br>1. Mandatory parameters are left unspecified;
   *     <br>2. Incorrect parameter types;
   *     <br>3. Parameter verification failed.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 12 dynamic
   * @since 23 static
   */
  function getRemoteDeviceBatteryInfo(deviceId: string): Promise<BatteryInfo>;

  /**
   * Obtains the product ID of a remote Bluetooth device.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH [since 11 - 15]
   * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
   * @returns { string } Product ID obtained.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API. [since 11 - 15]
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
   * @stagemodelonly
   * @since 11 dynamic
   * @since 23 static
   */
  function getRemoteProductId(deviceId: string): string;

  /**
   * Obtains the icon name of the peer Bluetooth device.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { string } deviceId - Indicates the MAC address of the peer device. It consists of 12 hexadecimal
   *     characters and five colons(:), for example, 11:22:33:AA:BB:FF.
   * @returns { string }Returns the symbol name of the peer device icon. If the peer device does not have the icon
   *     name, an empty character string is returned.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @throws { BusinessError } 2900015 - The parameter format is incorrect or the value is out of range.
   * @throws { BusinessError } 2900099 - Operation failed. Possible causes:
   *     <br>1. The remote device is not found;
   *     <br>2. Internal system error, for example, IPC error.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function getRemoteDeviceSymbolName(deviceId: string): string;

  /**
   * Disconnects the profiles supported by the peer device. This API uses a promise to return the result.
   *
   * <br>- For non-system apps, this API must be used together with
   * [connection.connectAllowedProfiles]{@link connection.connectAllowedProfiles}. If this API is directly called, error
   * code 2900099 will be returned. For non-system apps, this API can only be used to disconnect from the A2DP and HFP
   * profiles. Other profiles involve system app functions and can only be operated by system apps.
   * <br>- System apps can directly call this API to disconnect from all connected profiles, including A2DP, HFP, HID, and
   * PAN.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH [since 11 - 24]
   * @permission ohos.permission.ACCESS_BLUETOOTH [since 26.0.0]
   * @param { string } deviceId - MAC address of the peer device to disconnect, for example, "XX:XX:XX:XX:XX:XX".
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed.
   *     A non-system application calls a system API. [since 11 - 24]
   * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
   *     <br>1. Mandatory parameters are left unspecified;
   *     <br>2. Incorrect parameter types;
   *     <br>3. Parameter verification failed. [since 11 - 24]
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi [since 11 - 24]
   * @publicapi [since 26.0.0]
   * @stagemodelonly
   * @since 11 dynamic
   * @since 23 static
   */
  function disconnectAllowedProfiles(deviceId: string): Promise<void>;

  /**
   * Sets the name of the peer Bluetooth device. The name cannot be an empty string; setting it to an empty string will
   * fail. This API uses a promise to return the result asynchronously.
   *
   * <br>- It is recommended to call this method only for paired devices.
   * <br>- Since API version 21, this API supports setting the name using the actual MAC address of the peer device.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { string } deviceId - MAC address of the peer device, for example, "XX:XX:XX:XX:XX:XX".
   * @param { string } name - New name of the peer device. The name length ranges from (0, 64], in bytes.
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
   *     <br>1. Mandatory parameters are left unspecified;
   *     <br>2. Incorrect parameter types;
   *     <br>3. Parameter verification failed.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   * @since 23 static
   */
  function setRemoteDeviceName(deviceId: string, name: string): Promise<void>;

  /**
   * Sets the custom type for a remote Bluetooth device. This API is applicable to scenarios where Bluetooth settings or
   * device management apps display or process devices by type (such as cars, headsets, and hearing aids). This API uses
   * a promise to return the result.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { string } deviceId - MAC address of the remote device, for example, XX:XX:XX:XX:XX:XX.
   * @param { DeviceType } type - Device type to set.
   * @returns { Promise<void> } Promise used to return the device type set. If the operation fails, an error code is
   *     returned.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
   *     <br>1. Mandatory parameters are left unspecified;
   *     <br>2. Incorrect parameter types;
   *     <br>3. Parameter verification failed.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 12 dynamic
   * @since 23 static
   */
  function setRemoteDeviceType(deviceId: string, type: DeviceType): Promise<void>;

  /**
   * Obtains the custom type of a remote Bluetooth device set by **setRemoteDeviceType**. This API uses a promise to
   * return the result. Starting from API version 18, this API does not verify the ohos.permission.ACCESS_BLUETOOTH
   * permission.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH [since 12 - 17]
   * @param { string } deviceId - MAC address of the remote device, for example, XX:XX:XX:XX:XX:XX.
   * @returns { Promise<DeviceType> } Promise used to return the device type obtained.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API. [since 12 - 17]
   * @throws { BusinessError } 202 - Permission verification failed.
   *     A non-system application calls a system API. [since 18]
   * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
   *     <br>1. Mandatory parameters are left unspecified;
   *     <br>2. Incorrect parameter types;
   *     <br>3. Parameter verification failed.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 12 dynamic
   * @since 23 static
   */
  function getRemoteDeviceType(deviceId: string): Promise<DeviceType>;

  /**
   * Sends a control command to Bluetooth headsets during scanning. This API uses a promise to return the result.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
   * @param { ControlDeviceActionParams } controlDeviceActionParams - Bluetooth peripheral control information.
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
   * @stagemodelonly
   * @since 15 dynamic
   * @since 23 static
   */
  function controlDeviceAction(controlDeviceActionParams: ControlDeviceActionParams): Promise<void>;

  /**
   * Obtains the time of the last connection to the peer Bluetooth device. This API uses a promise to return the result
   * asynchronously.
   *
   * <br>- Starting from API version 21, this API can be used to obtain the last connection time by using the actual MAC
   * address of the peer device.
   *
   * @param { string } deviceId - MAC address of the peer device, for example, "XX:XX:XX:XX:XX:XX".
   * @returns { Promise<long> } Promise object that returns the time of the last connection to the peer Bluetooth
   *     device, in the format of a UNIX timestamp in seconds.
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
   * @stagemodelonly
   * @since 15 dynamic
   * @since 23 static
   */
  function getLastConnectionTime(deviceId: string): Promise<long>;

  /**
   * Updates cloud devices in Bluetooth settings. This API is applicable to device change restoration or cross-device
   * synchronization scenarios, where the paired device information on the cloud needs to be synchronized to the local
   * Bluetooth settings. This API uses a promise to return the result.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
   * @param { TrustedPairedDevices } trustedPairedDevices - Cloud device list.
   * @returns { Promise<void> } Promise used to return the result. If the setting fails, an error code is returned.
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
   * @stagemodelonly
   * @since 15 dynamic
   * @since 23 static
   */
  function updateCloudBluetoothDevice(trustedPairedDevices: TrustedPairedDevices): Promise<void>;

  /**
   * Obtains the out-of-band ([OOB](docroot://connectivity/bluetooth/terminology.md#oob)) communication data of the
   * local device. After the generated OOB data is transmitted to the peer device through the out-of-band channel, the
   * peer device can use the data to initiate a pairing process through
   * [pairDeviceOutOfBand]{@link connection.pairDeviceOutOfBand}. This API uses a promise to return the result.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { BluetoothTransport } transport - Transport mode used for pairing with a peer device.
   *     <br>- If BR/EDR is used, pass **TRANSPORT_BR_EDR**. If BLE is used, pass **TRANSPORT_LE**. Other
   *     [BluetoothTransport]{@link connection.BluetoothTransport} types are not supported.
   * @returns { Promise<OobData> } Promise used to return the OOB data of the local device.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 23 dynamic
   * @since 26.1.0 static
   */
  function generateLocalOobData(transport: BluetoothTransport): Promise<OobData>;

  /**
   * Obtains the corresponding
   * [virtual MAC address](docroot://connectivity/bluetooth/bluetooth-overview.md#bluetooth-device-address-type) based
   * on the hash value of the
   * [actual MAC address](docroot://connectivity/bluetooth/bluetooth-overview.md#bluetooth-device-address-type) of a
   * paired device.
   *
   * When [HashAlgorithmType]{@link connection.HashAlgorithmType} is HASH_ALGORITHM_SHA256, use the uppercase actual MAC
   * address to generate the corresponding hash value (64 hexadecimal digits) through the SHA256 algorithm, take the
   * last 32 digits as the input, and the letters in the hash value are case-insensitive.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { HashAlgorithmType } algorithmType - Hash algorithm type.
   * @param { string } hashValue - Hash value, for example, "c10b57deb2e1aafd255596e0d4fd6789".
   * @returns { string } Returns the virtual MAC address of the device corresponding to the hash value, for example, "XX
   *     :XX:XX:XX:XX:XX". The returned address is in uppercase.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @throws { BusinessError } 2900015 - Parameter format mismatch with specification.
   * @throws { BusinessError } 2900016 - Device unpaired.
   * @throws { BusinessError } 2900099 - Internal system error. For example, IPC error.
   *     Detailed error messages can be used to assist in locating the problem.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 24 dynamic
   * @since 26.1.0 static
   */
  function getVirtualAddressByHash(algorithmType: HashAlgorithmType, hashValue: string): string;

  /**
   * Notifies the Bluetooth module of the event that a vehicle key is used to add or delete a card, so that the
   * Bluetooth module can record the corresponding maintenance and debugging (DFX) data for subsequent fault locating.
   *
   * @param { string } deviceId - MAC address of the remote device, for example, XX:XX:XX:XX:XX:XX.
   * @param { CarKeyActionType } action - Operation performed by the car key, for example, adding or deleting a card.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   * @since 26.1.0 static
   */
  function setCarKeyDfxData(deviceId: string, action: CarKeyActionType): void;

  /**
   * Obtains maintenance and debugging data of the car key, for example, maintenance and debugging data related to
   * Bluetooth car key connection and pairing.
   *
   * @returns { string } Maintenance and debugging data of the car key in the form of a character string.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   * @since 26.1.0 static
   */
  function getCarKeyDfxData(): string;

  /**
   * Obtains the real BLE address of a paired remote device based on its real BR address.
   *
   * This API is used to identify the BR entry and the BLE entry of the same dual-mode device in the paired
   * device list. The input brMac is the real BR address of a paired remote device, and the return value is the
   * real BLE address of the same remote device.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { string } brMac - Indicates the real BR address of the paired remote device. For example,
   *     "11:22:33:AA:BB:FF".
   * @returns { string } Returns the real BLE address of the remote device. For example, "11:22:33:AA:BB:FF".
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @throws { BusinessError } 2900016 - Device unpaired.
   * @throws { BusinessError } 2900017 - No BLE address is associated with the input BR address.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.0.1 dynamic
   * @since 26.1.0 static
   */
  function getBleMacByBrMac(brMac: string): string;

  /**
   * Subscribes to the Bluetooth device scan result reporting event. This API uses an asynchronous callback to return the result.
   *
   * <br>- The device types that can be scanned include classic Bluetooth devices and Bluetooth Low Energy devices.
   * <br>- This reporting method supports obtaining only the device address information.
   * <br>- It is recommended that you use the
   * [connection.on('discoveryResult')]{@link connection.on(type: 'discoveryResult', callback: Callback<Array<DiscoveryResult>>)}
   * scan reporting method supported since API version 18, which can obtain more device information, including the
   * device address, device signal strength, device name, and device type.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { 'bluetoothDeviceFind' } type - Type of the event to subscribe to. The supported event is '
   *     bluetoothDeviceFind', which indicates the Bluetooth device scan result reporting event. After
   *     [connection.startBluetoothDiscovery]{@link connection.startBluetoothDiscovery} is called, device scanning
   *     starts. If a device is scanned, this event is triggered.
   * @param { Callback<Array<string>> } callback - Callback invoked to return the set of scanned device addresses.
   *     <br>For information security purposes, the device address obtained here is a virtual MAC address.
   *     <br>- The address of a paired device does not change.
   *     <br>- If Bluetooth is restarted on the device, the re-obtained virtual address changes immediately.
   *     <br>- If pairing is canceled, the Bluetooth subsystem determines the subsequent change timing based on the
   *     actual usage of the address. If another application is using the address, it will not change immediately.
   *     <br>- To persist the address, use
   *     [access.addPersistentDeviceId]{@link @ohos.bluetooth.access:access.addPersistentDeviceId}.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   */
  function on(type: 'bluetoothDeviceFind', callback: Callback<Array<string>>): void;

  /**
   * Subscribe the event reported when a remote Bluetooth device is discovered.
   * This API uses an asynchronous callback to return the result.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { Callback<Array<string>> } callback - Callback used to listen for the discovering event.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform
   * @since 23 static
   */
  function onBluetoothDeviceFind(callback: Callback<Array<string>>): void;
  /**
   * Unsubscribes from Bluetooth device scan result reporting events.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { 'bluetoothDeviceFind' } type - Type of the event callback. The supported event is 'bluetoothDeviceFind',
   *     which indicates the Bluetooth device scan result reporting event.
   * @param { Callback<Array<string>> } [callback] - Callback for the Bluetooth device scan result reporting event.
   *     <br>If this parameter is passed, it must be the same as the callback in
   *     [connection.on('bluetoothDeviceFind')]{@link connection.on(type: 'bluetoothDeviceFind', callback: Callback<Array<string>>)}.
   *     If this parameter is not passed, all callbacks registered for this type are unsubscribed.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   */
  function off(type: 'bluetoothDeviceFind', callback?: Callback<Array<string>>): void;

  /**
   * Unsubscribe the event reported when a remote Bluetooth device is discovered.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { Callback<Array<string>> } [callback] - Callback used to listen for the discovering event.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @crossplatform
   * @since 23 static
   */
  function offBluetoothDeviceFind(callback?: Callback<Array<string>>): void;

  /**
   * Subscribes to the Bluetooth device scan result reporting event. This API uses an asynchronous callback to return
   * the result.
   *
   * <br>- The device types that can be scanned include classic Bluetooth devices and Bluetooth Low Energy devices.
   * <br>- This reporting method supports obtaining the device address, device signal strength, device name, and device
   * type.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.GET_BLUETOOTH_PEERS_MAC [since 12 - 17]
   * @permission ohos.permission.ACCESS_BLUETOOTH [since 18]
   * @param { 'discoveryResult' } type - Event callback type. The supported event is 'discoveryResult', which indicates
   *     the Bluetooth device scan result reporting event. After
   *     [connection.startBluetoothDiscovery]{@link connection.startBluetoothDiscovery} is called, device scan starts.
   *     If a device is scanned, this event is triggered.
   * @param { Callback<Array<DiscoveryResult>> } callback - Callback invoked to return the set of scan results.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi [since 12 - 17]
   * @publicapi [since 18]
   * @stagemodelonly
   * @since 12 dynamic
   */
  function on(type: 'discoveryResult', callback: Callback<Array<DiscoveryResult>>): void;

  /**
   * Subscribe the event reported when a remote Bluetooth device is discovered.
   * This API uses an asynchronous callback to return the result.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { Callback<Array<DiscoveryResult>> } callback - Callback used to listen for the discovering event.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 23 static
   */
  function onDiscoveryResult(callback: Callback<Array<DiscoveryResult>>): void;
  /**
   * Unsubscribes from Bluetooth device scan result reporting events.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.GET_BLUETOOTH_PEERS_MAC [since 12 - 17]
   * @permission ohos.permission.ACCESS_BLUETOOTH [since 18]
   * @param { 'discoveryResult' } type - Event callback type. The supported event is 'discoveryResult', which indicates
   *     the Bluetooth device scan result reporting event.
   * @param { Callback<Array<DiscoveryResult>> } [callback] - Callback for the Bluetooth device scan result reporting
   *     event.
   *     <br>If this parameter is passed, it must be the same as the callback in
   *     [connection.on('discoveryResult')]{@link connection.on(type: 'discoveryResult', callback: Callback<Array<DiscoveryResult>>)}.
   *     If this parameter is not passed, all callbacks corresponding to this type are unsubscribed.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi [since 12 - 17]
   * @publicapi [since 18]
   * @stagemodelonly
   * @since 12 dynamic
   */
  function off(type: 'discoveryResult', callback?: Callback<Array<DiscoveryResult>>): void;

  /**
   * Unsubscribe the event reported when a remote Bluetooth device is discovered.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { Callback<Array<DiscoveryResult>> } [callback] - Callback used to listen for the discovering event.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 23 static
   */
  function offDiscoveryResult(callback?: Callback<Array<DiscoveryResult>>): void;

  /**
   * Subscribes to Bluetooth pairing status change events. This API uses an asynchronous callback to return the result.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { 'bondStateChange' } type - Type of the event to subscribe to. The supported event is 'bondStateChange',
   *     which indicates a Bluetooth pairing status change event.
   *     <br>This event is triggered when [connection.pairDevice]{@link connection.pairDevice} is called to initiate
   *     pairing, or when the local device receives a pairing request from another device.
   * @param { Callback<BondStateParam> } callback - Callback invoked to return the pairing status result.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @since 10 dynamic
   */
  function on(type: 'bondStateChange', callback: Callback<BondStateParam>): void;

  /**
   * Subscribe the event reported when a remote Bluetooth device is bonded.
   * This API uses an asynchronous callback to return the result.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { Callback<BondStateParam> } callback - Callback used to listen for the bond state event.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform
   * @since 23 static
   */
  function onBondStateChange(callback: Callback<BondStateParam>): void;
  /**
   * Unsubscribes from the Bluetooth pairing state change event.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { 'bondStateChange' } type - Type of the event callback. The supported event is 'bondStateChange', which
   *     indicates the Bluetooth pairing state change event.
   * @param { Callback<BondStateParam> } [callback] - Callback for the Bluetooth pairing state change event.
   *     <br>If this parameter is passed, it must be the same as the callback in
   *     [connection.on('bondStateChange')]{@link @ohos.bluetooth.connection:connection.on(type: 'bondStateChange', callback: Callback<BondStateParam>)}.
   *     If this parameter is not passed, all callbacks registered for this type are unsubscribed.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @since 10 dynamic
   */
  function off(type: 'bondStateChange', callback?: Callback<BondStateParam>): void;

  /**
   * Unsubscribe the event reported when a remote Bluetooth device is bonded.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { Callback<BondStateParam> } [callback] - Callback used to listen for the bond state event.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform
   * @since 23 static
   */
  function offBondStateChange(callback?: Callback<BondStateParam>): void;

  /**
   * Subscribes to the pairing request event. This API uses an asynchronous callback to return the result.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { 'pinRequired' } type - Event type. The value **pinRequired** indicates a pairing request event. This event
   *     is triggered when [connection.pairDevice]{@link connection.pairDevice} is called to initiate pairing or the
   *     local device receives a pairing request from another device. After receiving a pairing request, you can call
   *     [connection.setDevicePairingConfirmation]{@link connection.setDevicePairingConfirmation} to accept or reject
   *     the request.
   * @param { Callback<PinRequiredParam> } callback - Callback used to return the pairing request.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 10 dynamic
   */
  function on(type: 'pinRequired', callback: Callback<PinRequiredParam>): void;

  /**
   * Subscribe the event of a pairing request from a remote Bluetooth device.
   * This API uses an asynchronous callback to return the result.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { Callback<PinRequiredParam> } callback - Callback used to listen for the pairing request event.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 23 static
   */
  function onPinRequired(callback: Callback<PinRequiredParam>): void;
  /**
   * Unsubscribes from the pairing request event.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { 'pinRequired' } type - Type of the event callback. The supported event is 'pinRequired', which indicates
   *     the pairing request event.
   * @param { Callback<PinRequiredParam> } [callback] - Callback for the pairing request event.
   *     <br>If this parameter is passed, it must be the same as the callback in
   *     [connection.on('pinRequired')]{@link connection.on(type: 'pinRequired', callback: Callback<PinRequiredParam>)}.
   *     If this parameter is not passed, all callbacks for this type are unsubscribed.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 10 dynamic
   */
  function off(type: 'pinRequired', callback?: Callback<PinRequiredParam>): void;

  /**
   * Unsubscribe the event of a pairing request from a remote Bluetooth device.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { Callback<PinRequiredParam> } [callback] - Callback used to listen for the pairing request event.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 23 static
   */
  function offPinRequired(callback?: Callback<PinRequiredParam>): void;

  /**
   * Subscribes to the battery information change event of the peer device. This API uses an asynchronous callback to
   * return the result.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { 'batteryChange' } type - Event callback type. The supported event is 'batteryChange', which indicates the
   *     battery information change event of the peer device. This event is triggered when the device notifies a battery
   *     change.
   * @param { Callback<BatteryInfo> } callback - Callback invoked to return the battery information.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 12 dynamic
   */
  function on(type: 'batteryChange', callback: Callback<BatteryInfo>): void;

  /**
   * Subscribe the event of battery state changed from a remote device.
   * This API uses an asynchronous callback to return the result.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { Callback<BatteryInfo> } callback - Callback used to listen.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 23 static
   */
  function onBatteryChange(callback: Callback<BatteryInfo>): void;

  /**
   * Unsubscribes from the battery information change event of the peer device.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { 'batteryChange' } type - Type of the event to unsubscribe from. The supported event is 'batteryChange',
   *     which indicates the battery information change event of the peer device.
   * @param { Callback<BatteryInfo> } [callback] - Callback for the battery information change event.
   *     <br>If this parameter is passed, it must be the same as the callback in
   *     [connection.on('batteryChange')]{@link connection.on(type: 'batteryChange', callback: Callback<BatteryInfo>)}.
   *     If this parameter is not passed, all callbacks subscribed for this type are unsubscribed.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 12 dynamic
   */
  function off(type: 'batteryChange', callback?: Callback<BatteryInfo>): void;

  /**
   * Unsubscribe the event of battery state changed from a remote device.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { Callback<BatteryInfo> } [callback] - Callback used to listen.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 23 static
   */
  function offBatteryChange(callback?: Callback<BatteryInfo>): void;

  /**
   * Subscribes to the Bluetooth scan mode change event. This API uses an asynchronous callback to return the result. After
   * [setBluetoothScanMode]{@link connection.setBluetoothScanMode} is called to change the current Bluetooth scan mode,
   * if this event is subscribed, the callback function carrying the latest scan mode is invoked.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { Callback<ScanMode> } callback - Callback invoked to return the latest Bluetooth scan mode after the
   *     change.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 23 dynamic
   * @since 26.1.0 static
   */
  function onScanModeChange(callback: Callback<ScanMode>): void;

  /**
   * Unsubscribes from the Bluetooth scan mode change event.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { Callback<ScanMode> } [callback] - Callback for the Bluetooth scan mode change event to unsubscribe from.
   *     <br>If this parameter is passed, it must be the same as the callback in
   *     [connection.onScanModeChange]{@link connection.onScanModeChange(callback: Callback<ScanMode>)}. If this
   *     parameter is not passed, all callbacks for the Bluetooth scan mode change event are unsubscribed from.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 23 dynamic
   * @since 26.1.0 static
   */
  function offScanModeChange(callback?: Callback<ScanMode>): void;

  /**
   * Subscribes to the Bluetooth ACL link connection status change event. If this event is subscribed to, a callback
   * containing the address and connection status of the corresponding device will be received when the Bluetooth ACL
   * link is connected or disconnected. This API uses an asynchronous callback to return the result.
   *
   * **Required Permission:** ohos.permission.ACCESS_BLUETOOTH or (ohos.permission.ACCESS_BLUETOOTH and
   * ohos.permission.GET_BLUETOOTH_PEERS_MAC)
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { Callback<AclStateResult> } callback - Callback used to return the Bluetooth ACL link connection status.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900099 - Internal system error. For example, IPC error.
   *     Detailed error messages can be used to assist in locating the problem.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 26.0.0 dynamic
   * @since 26.1.0 static
   */
  function onAclStateChange(callback: Callback<AclStateResult>): void;

  /**
   * Unsubscribes from the Bluetooth ACL link connection state change event.
   *
   * **Required Permission:** ohos.permission.ACCESS_BLUETOOTH or (ohos.permission.ACCESS_BLUETOOTH and
   * ohos.permission.GET_BLUETOOTH_PEERS_MAC)
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { Callback<AclStateResult> } [callback] - Callback for the Bluetooth ACL connection state change event.
   *     <br>If this parameter is passed, it must be the same as the callback in
   *     [connection.onAclStateChange]{@link connection.onAclStateChange(callback: Callback<AclStateResult>)}. If this
   *     parameter is not passed, all callbacks for the Bluetooth ACL connection state change event are unsubscribed.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900099 - Internal system error. For example, IPC error.
   *     Detailed error messages can be used to assist in locating the problem.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 26.0.0 dynamic
   * @since 26.1.0 static
   */
  function offAclStateChange(callback?: Callback<AclStateResult>): void;

  /**
   * Describes the parameter structure of the pairing state result.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @since 10 dynamic
   * @since 23 static
   */
  interface BondStateParam {
    /**
     * Address of the peer device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    deviceId: string;
    /**
     * Pairing status.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    state: BondState;
    /**
     * Reason why the pairing fails.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @since 12 dynamic
     * @since 23 static
     */
    cause: UnbondCause;
    /**
     * Specific reason why the pairing fails. For example, when the local service proactively deletes the pairing,
     * **USER_REMOVED** is returned.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    causeMessage?: string;
  }

  /**
   * Describes the parameter structure of a pairing request.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 10 dynamic
   * @since 23 static
   */
  interface PinRequiredParam {
    /**
     * Address of the peer device to pair.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 10 dynamic
     * @since 23 static
     */
    deviceId: string;
    /**
     * PIN code used in the pairing process.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 10 dynamic
     * @since 23 static
     */
    pinCode: string;
    /**
     * Type of the device to pair.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 10 dynamic
     * @since 23 static
     */
    pinType: PinType;
  }

  /**
   * Describes the type of a Bluetooth device.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @since 10 dynamic
   * @since 23 static
   */
  interface DeviceClass {
    /**
     * Main class. This is a standard field in the Bluetooth protocol.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    majorClass: MajorClass;
    /**
     * Subclass, which is further classified based on the major class. This is a standard field in the Bluetooth
     * protocol.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    majorMinorClass: MajorMinorClass;
    /**
     * Class of the Bluetooth device. This is a standard field in the Bluetooth protocol. It includes the
     * [MajorClass]{@link @ohos.bluetooth.constant:constant.MajorClass},
     * [MajorMinorClass]{@link @ohos.bluetooth.constant:constant.MajorMinorClass}, and supported major services.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    classOfDevice: int;
  }

  /**
   * Enumerates the device transport types.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 10 dynamic
   * @since 23 static
   */
  enum BluetoothTransport {
    /**
     * Transport mode of a classic Bluetooth (Basic Rate/Enhanced Data Rate, BR/EDR) device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 10 dynamic
     * @since 23 static
     */
    TRANSPORT_BR_EDR = 0,
    /**
     * Transport mode of a Bluetooth Low Energy (BLE) device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 10 dynamic
     * @since 23 static
     */
    TRANSPORT_LE = 1,
    /**
     * Transport mode of a dual-mode device that supports both classic Bluetooth (BR/EDR) and Bluetooth Low Energy (BLE).
     * The device can select either classic Bluetooth (BR/EDR) or Bluetooth Low Energy (BLE) for communication as
     * needed.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 20 dynamic
     * @since 26.1.0 static
     */
    TRANSPORT_DUAL = 2,
    /**
     * Unknown device transport mode.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 20 dynamic
     * @since 26.1.0 static
     */
    TRANSPORT_UNKNOWN = 3
  }

  /**
   * Enumerates the scan modes. The mode determines whether the device is discoverable or connectable.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @since 10 dynamic
   * @since 23 static
   */
  enum ScanMode {
    /**
     * Not discoverable or connectable.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    SCAN_MODE_NONE = 0,
    /**
     * Connectable.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    SCAN_MODE_CONNECTABLE = 1,
    /**
     * Generally discoverable, and can be discovered for a long time.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 10 dynamic
     * @since 23 static
     */
    SCAN_MODE_GENERAL_DISCOVERABLE = 2,
    /**
     * Limited discoverable, and discoverable for a certain period of time.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 10 dynamic
     * @since 23 static
     */
    SCAN_MODE_LIMITED_DISCOVERABLE = 3,
    /**
     * Connectable and generally discoverable.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    SCAN_MODE_CONNECTABLE_GENERAL_DISCOVERABLE = 4,
    /**
     * Connectable and limited discoverable.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 10 dynamic
     * @since 23 static
     */
    SCAN_MODE_CONNECTABLE_LIMITED_DISCOVERABLE = 5
  }

  /**
   * Enumerates the bond states.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  enum BondState {
    /**
     * Unpaired.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    BOND_STATE_INVALID = 0,
    /**
     * Pairing.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    BOND_STATE_BONDING = 1,
    /**
     * Paired.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    BOND_STATE_BONDED = 2
  }

  /**
   * Enumerates the Bluetooth pairing types.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 10 dynamic
   * @since 23 static
   */
  enum PinType {
    /**
     * The user needs to enter the PIN displayed on the peer device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 10 dynamic
     * @since 23 static
     */
    PIN_TYPE_ENTER_PIN_CODE = 0,
    /**
     * The user needs to enter the PASSKEY displayed on the peer device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 10 dynamic
     * @since 23 static
     */
    PIN_TYPE_ENTER_PASSKEY = 1,
    /**
     * The user needs to confirm the PASSKEY displayed on the local device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 10 dynamic
     * @since 23 static
     */
    PIN_TYPE_CONFIRM_PASSKEY = 2,
    /**
     * There is no PASSKEY, and the user needs to accept or reject the pairing request.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 10 dynamic
     * @since 23 static
     */
    PIN_TYPE_NO_PASSKEY_CONSENT = 3,
    /**
     * The user needs to enter the PASSKEY displayed on the local device on the peer device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 10 dynamic
     * @since 23 static
     */
    PIN_TYPE_NOTIFY_PASSKEY = 4,
    /**
     * The user needs to enter the PIN displayed on the peer device for Bluetooth 2.0 devices.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 10 dynamic
     * @since 23 static
     */
    PIN_TYPE_DISPLAY_PIN_CODE = 5,
    /**
     * The user needs to accept or reject the out of band (OOB) pairing request.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 10 dynamic
     * @since 23 static
     */
    PIN_TYPE_OOB_CONSENT = 6,
    /**
     * The user needs to enter the 16-digit PIN displayed on the peer device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 10 dynamic
     * @since 23 static
     */
    PIN_TYPE_PIN_16_DIGITS = 7
  }

  /**
   * Scan result reported after a device is discovered.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi [since 12 - 17]
   * @publicapi [since 18]
   * @stagemodelonly
   * @since 12 dynamic
   * @since 23 static
   */
  interface DiscoveryResult {
    /**
     * Address of the discovered device.
     *
     * For information security purposes, the device address obtained here is a virtual MAC address.
     *
     * <br>- The address of a paired device does not change.
     * <br>- If the Bluetooth switch of the device is restarted, the virtual address obtained again changes immediately.
     * <br>- If pairing is canceled, the Bluetooth subsystem decides when to change the address later based on the actual
     * usage of the address. If another application is using the address, it is not changed immediately.
     * <br>- To persist this address, use the
     * [access.addPersistentDeviceId]{@link @ohos.bluetooth.access:access.addPersistentDeviceId} method.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi [since 12 - 17]
     * @publicapi [since 18]
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    deviceId: string;
    /**
     * Signal strength of the discovered device, in dBm.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi [since 12 - 17]
     * @publicapi [since 18]
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    rssi: int;
    /**
     * Name of the discovered device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi [since 12 - 17]
     * @publicapi [since 18]
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    deviceName: string;
    /**
     * Type of the discovered device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi [since 12 - 17]
     * @publicapi [since 18]
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    deviceClass: DeviceClass;
    /**
     * The transport of the discovered device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    transport?: BluetoothTransport;
  }

  /**
   * Describes the battery level of a device.
   *
   * Only devices that support the specific **Attention** (AT) command (including +XEVENT and IPHONEACCEV) can report
   * valid battery level information.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 12 dynamic
   * @since 23 static
   */
  interface BatteryInfo {
    /**
     * MAC address of the remote device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    deviceId: string;
    /**
     * Battery level of the device. The value range is [0, 100], in percentage (%). If the value is **-1**, no battery
     * level is available.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    batteryLevel: int;
    /**
     * Battery level of the left earbud if the device is a Bluetooth earbud. The value range is [0, 100], in percentage
     * (%). If the value is **-1**, no battery level is available.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    leftEarBatteryLevel: int;
    /**
     * Charging status of the left earbud if the device is a Bluetooth earbud.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    leftEarChargeState: DeviceChargeState;
    /**
     * Battery level of the right earbud if the device is a Bluetooth earbud. The value range is [0, 100], in percentage
     * (%). If the value is **-1**, no battery level is available.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    rightEarBatteryLevel: int;
    /**
     * Charging status of the right earbud if the device is a Bluetooth earbud.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    rightEarChargeState: DeviceChargeState;
    /**
     * Battery level of the earbud compartment if the device is a Bluetooth earbud. The value range is [0, 100], in
     * percentage (%). If the value is **-1**, no battery level is available.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    boxBatteryLevel: int;
    /**
     * Charging status of the earbud compartment if the device is a Bluetooth earbud.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    boxChargeState: DeviceChargeState;
  }

  /**
   * Enumerates the current charging states of a device.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 12 dynamic
   * @since 23 static
   */
  enum DeviceChargeState {
    /**
     * The device that does not support super fast charging is currently not being charged.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    DEVICE_NORMAL_CHARGE_NOT_CHARGED = 0,
    /**
     * The device that does not support super fast charging is currently being charged.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    DEVICE_NORMAL_CHARGE_IN_CHARGING = 1,
    /**
     * The device that supports super fast charging is currently not being charged.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    DEVICE_SUPER_CHARGE_NOT_CHARGED = 2,
    /**
     * The device that supports super fast charging is currently being charged.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    DEVICE_SUPER_CHARGE_IN_CHARGING = 3
  }

  /**
   * Enumerates the custom types of a remote Bluetooth device.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 12 dynamic
   * @since 23 static
   */
  enum DeviceType {
    /**
     * Default device type, which is the same as the original type.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    DEVICE_TYPE_DEFAULT = 0,
    /**
     * Car.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    DEVICE_TYPE_CAR = 1,
    /**
     * Headset.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    DEVICE_TYPE_HEADSET = 2,
    /**
     * Hearing aid.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    DEVICE_TYPE_HEARING = 3,
    /**
     * Glasses.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    DEVICE_TYPE_GLASSES = 4,
    /**
     * Watch.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    DEVICE_TYPE_WATCH = 5,
    /**
     * Speaker.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    DEVICE_TYPE_SPEAKER = 6,
    /**
     * Other device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    DEVICE_TYPE_OTHERS = 7
  }

  /**
   * Enumerates the causes of pairing failure.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @since 12 dynamic
   * @since 23 static
   */
  enum UnbondCause {
    /**
     * The user removed the device. If the pairing state [BondState]{@link connection.BondState} is bonded, it also
     * indicates that pairing is successful.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @since 12 dynamic
     * @since 23 static
     */
    USER_REMOVED = 0,
    /**
     * The peer device is offline. For example, Bluetooth is disabled on the peer device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    REMOTE_DEVICE_DOWN = 1,
    /**
     * Authentication failed. For example, the keys of the two devices do not match.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    AUTH_FAILURE = 2,
    /**
     * Authentication was rejected. For example, the peer device rejected the pairing request.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    AUTH_REJECTED = 3,
    /**
     * An internal error occurred. For example, the device does not support pairing, or the pairing process timed out.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 12 dynamic
     * @since 23 static
     */
    INTERNAL_ERROR = 4
  }
  /**
   * Defines the configuration parameters of the control command.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 15 dynamic
   * @since 23 static
   */
  interface ControlDeviceActionParams {
    /**
     * Address of the device to be controlled, for example, XX:XX:XX:XX:XX:XX.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    deviceId: string;
    /**
     * Control type.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    type: ControlType;
    /**
     * Control action.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    typeValue: ControlTypeValue;
    /**
     * Control object.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    controlObject: ControlObject;
  }

  /**
   * Enumerates control types.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 15 dynamic
   * @since 23 static
   */
  enum ControlType {
    /**
     * Play
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    PLAY = 0,
    /**
     * Vibration
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    VIBRATE = 1,
    /**
     * Flash
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    FLASH = 2,
    /**
     * Lock
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    LOCK = 3,
    /**
     * Erase
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    ERASE = 4
  }

  /**
   * Enumerates control actions.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 15 dynamic
   * @since 23 static
   */
  enum ControlTypeValue {
    /**
     * Disable
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    DISABLE = 0,
    /**
     * Enable
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    ENABLE = 1,
    /**
     * Query
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    QUERY = 2
  }

  /**
   * Enumerates control objects.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 15 dynamic
   * @since 23 static
   */
  enum ControlObject {
    /**
     * Left earbud.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    LEFT_EAR = 0,
    /**
     * Right earbud.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    RIGHT_EAR = 1,
    /**
     * Left and right earbuds.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    LEFT_RIGHT_EAR = 2
  }

  /**
   * Defines the cloud device list.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 15 dynamic
   * @since 23 static
   */
  interface TrustedPairedDevices {
    /**
     * Cloud device list.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    trustedPairedDevices: Array<TrustedPairedDevice>;
  }

  /**
   * Defines the cloud device information.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 15 dynamic
   * @since 23 static
   */
  interface TrustedPairedDevice {
    /**
     * Device SN.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    sn: string;
    /**
     * Device type to set.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    deviceType: string;
    /**
     * Indicates the modelId of the peripheral.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    modelId: string;
    /**
     * Manufacturer information.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    manufactory: string;
    /**
     * Product information.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    productId: string;
    /**
     * HiLink version.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    hiLinkVersion: string;
    /**
     * MAC address.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    macAddress: string;
    /**
     * Service type.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    serviceType: string;
    /**
     * Device ID.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    serviceId: string;
    /**
     * Device name.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    deviceName: string;
    /**
     * Device UUID.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    uuids: string;
    /**
     * Peer device type.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    bluetoothClass: int;
    /**
     * Device token information.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    token: ArrayBuffer;
    /**
     * Device name modification time.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    deviceNameTime: long;
    /**
     * Device advertising information.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    secureAdvertisingInfo: ArrayBuffer;
    /**
     * Device pairing status.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 15 dynamic
     * @since 23 static
     */
    pairState: int;
  }

  /**
   * Represents the data object used for OOB pairing.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 23 dynamic
   * @since 26.1.0 static
   */
  interface OobData {
    /**
     * Address information of the Bluetooth device.
     *
     * <br>- When **OobData** is used, the **address**, **addressType**, and **rawAddressType** parameters in
     * [BluetoothAddress]{@link @ohos.bluetooth.common:common.BluetoothAddress} are mandatory, and **addressType** must
     * be set to **REAL**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    deviceId: BluetoothAddress;
    /**
     * Confirmation hash, which contains 16 bytes.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    confirmationHash: Uint8Array;
    /**
     * Random hash, which contains 16 bytes. If this parameter is not set, the default value is all 0s.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    randomizerHash?: Uint8Array;
    /**
     * Bluetooth device name. If this parameter is not set, the default value is an empty string.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    deviceName?: string;
    /**
     * Bluetooth device role during connection. If this parameter is not set, the default value is
     * **DEVICE_ROLE_PERIPHERAL_ONLY**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    deviceRole?: DeviceRole;
  }
  /**
   * Enumerates Bluetooth device roles during connection.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 23 dynamic
   * @since 26.1.0 static
   */
  enum DeviceRole {
    /**
     * The Bluetooth device can only be used as a peripheral device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    DEVICE_ROLE_PERIPHERAL_ONLY = 0,
    /**
     * The Bluetooth device can only be used as a central device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    DEVICE_ROLE_CENTRAL_ONLY = 1,
    /**
     * The Bluetooth device can be used as a central device or a peripheral device, but it is preferentially used as a
     * peripheral device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    DEVICE_ROLE_BOTH_PREFER_PERIPHERAL = 2,
    /**
     * The Bluetooth device can be used as a central device or a peripheral device, but it is preferentially used as a
     * central device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    DEVICE_ROLE_BOTH_PREFER_CENTRAL = 3
  }

  /**
   * Enumerates the operations performed by the car key.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   * @since 26.1.0 static
   */
  enum CarKeyActionType {
    /**
     * Adding a card.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    CAR_KEY_ACTION_ADD = 0,
    /**
     * Deleting a card.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    CAR_KEY_ACTION_DELETE = 1
  }

  /**
   * Enumerates the hash algorithm types.
   *
   * A hash algorithm is a mathematical function that generates a unique, fixed-length string (that is, a hash value) by
   * performing complex computations on the input data. It is commonly used for data integrity verification, digital
   * signatures, and other scenarios.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 24 dynamic
   * @since 26.1.0 static
   */
  enum HashAlgorithmType {
    /**
     * SHA-256.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 24 dynamic
     * @since 26.1.0 static
     */
    HASH_ALGORITHM_SHA256 = 0
  }

  /**
   * Describes the parameter structure of the ACL connection state.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 26.0.0 dynamic
   * @since 26.1.0 static
   */
  interface AclStateResult {
    /**
     * Address of the peer device, for example, "XX:XX:XX:XX:XX:XX".
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    deviceId: string;
    /**
     * Connection status.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    state: AclState;
  }

  /**
   * Enumerates the ACL connection states.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 26.0.0 dynamic
   * @since 26.1.0 static
   */
  export enum AclState {
    /**
     * The ACL link is connected.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    STATE_CONNECTED = 0,
    /**
     * The ACL link is disconnected.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    STATE_DISCONNECTED = 1
  }
}
export default connection;