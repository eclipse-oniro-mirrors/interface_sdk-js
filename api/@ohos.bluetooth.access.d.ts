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
 * @file Bluetooth Access Module
 * @kit ConnectivityKit
 */

import type { AsyncCallback, Callback } from './@ohos.base';

/**
 * The **access** module provides APIs for enabling and disabling Bluetooth and obtaining the Bluetooth status.
 *
 * @syscap SystemCapability.Communication.Bluetooth.Core
 * @crossplatform [since 13]
 * @atomicservice [since 11]
 * @since 10 dynamic
 * @since 23 static
 */
declare namespace access {
  /**
   * Enables Bluetooth.
   *
   * <br>- When this API is called, a dialog box is displayed, asking you whether to enable Bluetooth. If your application
   * needs to detect the user's action in operating the Bluetooth switch dialog, you are advised to use
   * [access.enableBluetoothAsync]{@link access.enableBluetoothAsync}.
   * <br>- You can obtain the Bluetooth switch status through the
   * [access.on('stateChange')]{@link access.on(type: 'stateChange', callback: Callback<BluetoothState>)} callback.
   * <br>- You are advised to call this API only when the Bluetooth switch status is
   * [STATE_OFF]{@link access.BluetoothState}. (You can call [access.getState]{@link access.getState} to check the
   * Bluetooth switch status.)
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  function enableBluetooth(): void;

  /**
   * Disables Bluetooth.
   *
   * <br>- When this API is called, a dialog box is displayed, asking you whether to disable Bluetooth. If your application
   * needs to detect the user's action in operating the Bluetooth switch dialog, you are advised to use
   * [access.disableBluetoothAsync]{@link access.disableBluetoothAsync}.
   * <br>- You can obtain the Bluetooth switch status through the
   * [access.on('stateChange')]{@link access.on(type: 'stateChange', callback: Callback<BluetoothState>)} callback.
   * <br>- You are advised to call this API only when the Bluetooth switch status is
   * [STATE_ON]{@link access.BluetoothState}. (You can call [access.getState]{@link access.getState} to check the
   * Bluetooth switch status.)
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  function disableBluetooth(): void;

  /**
   * Enables Bluetooth. This API uses a promise to return the result.
   *
   * <br>- When this API is called, a dialog box is displayed, asking you whether to enable Bluetooth. Allows the
   * application to detect the user's action in operating the Bluetooth switch dialog.
   * <br>- You can obtain the Bluetooth switch status through the
   * [access.on('stateChange')]{@link access.on(type: 'stateChange', callback: Callback<BluetoothState>)} callback.
   * <br>- You are advised to call this API only when the Bluetooth switch status is
   * [STATE_OFF]{@link access.BluetoothState}. (You can call [access.getState]{@link access.getState} to check the
   * Bluetooth switch status.)
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900013 - The user did not respond.
   * @throws { BusinessError } 2900014 - The user refused the action.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   * @since 23 static
   */
  function enableBluetoothAsync(): Promise<void>;

  /**
   * Disables Bluetooth. This API uses a promise to return the result.
   *
   * <br>- When this API is called, a dialog box is displayed, asking you whether to disable Bluetooth. Allows the
   * application to detect the user's action in operating the Bluetooth switch dialog.
   * <br>- You can obtain the Bluetooth switch status through the
   * [access.on('stateChange')]{@link access.on(type: 'stateChange', callback: Callback<BluetoothState>)} callback.
   * <br>- You are advised to call this API only when the Bluetooth switch status is
   * [STATE_ON]{@link access.BluetoothState}. (You can call [access.getState]{@link access.getState} to check the
   * Bluetooth switch status.)
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900013 - The user did not respond.
   * @throws { BusinessError } 2900014 - The user refused the action.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   * @since 23 static
   */
  function disableBluetoothAsync(): Promise<void>;

  /**
   * Notifies the Bluetooth service of the user's action in operating the Bluetooth switch dialog. This API uses a
   * promise to return the result.
   *
   * <br>- Use this API with [access.enableBluetoothAsync]{@link access.enableBluetoothAsync} (supported since API version 2
   * 0). When an application requests to enable Bluetooth, call this API to notify the Bluetooth service of the user's
   * action in operating the Bluetooth switch dialog.
   * <br>- Use this API with [access.disableBluetoothAsync]{@link access.disableBluetoothAsync} (supported since API version
   * 20). When an application requests to disable Bluetooth, call this API to notify the Bluetooth service of the user's
   * action in operating the Bluetooth switch dialog.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
   * @param { NotifyDialogResultParams } notifyDialogResultParams - User's action in operating the Bluetooth switch
   *     dialog.
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @since 20 dynamic
   * @since 23 static
   */
  function notifyDialogResult(notifyDialogResultParams: NotifyDialogResultParams): Promise<void>;

  /**
   * Restricts the BR/EDR capability of this Bluetooth device, after which, the classic Bluetooth function of the device
   * is restricted. This method applies to scenarios where only BLE is required. This API uses a promise to return the
   * result.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @since 12 dynamic
   * @since 23 static
   */
  function restrictBluetooth(): Promise<void>;

  /**
   * Obtains the Bluetooth state.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH [since 10 - 12]
   * @returns { BluetoothState } Bluetooth state obtained.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API. [since 10 - 12]
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @crossplatform [since 13]
   * @atomicservice [since 11]
   * @since 10 dynamic
   * @since 23 static
   */
  function getState(): BluetoothState;

  /**
   * Restores the Bluetooth factory settings. This API uses an asynchronous callback to return the result.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
   * @param { AsyncCallback<void> } callback - Callback used to return the result. If the Bluetooth factory settings are
   *     restored successfully, **err** is **undefined**. Otherwise, **err** is an error object.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @since 11 dynamic
   * @since 23 static
   */
  function factoryReset(callback: AsyncCallback<void>): void;

  /**
   * Restores the Bluetooth factory settings. This API uses a promise to return the result.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @since 11 dynamic
   * @since 23 static
   */
  function factoryReset(): Promise<void>;

  /**
   * Obtains the Bluetooth address of the local device.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.GET_BLUETOOTH_LOCAL_MAC
   * @returns { string } Bluetooth address obtained.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @since 11 dynamic
   * @since 23 static
   */
  function getLocalAddress(): string;

  /**
   * Stores the virtual MAC address of a Bluetooth device persistently. This API uses a promise to return the result.
   *
   * <br>- The device address (virtual MAC address) obtained through Bluetooth APIs, such as the scan API, is different from
   * the actual device MAC address. The Bluetooth subsystem stores the mapping between the virtual MAC address and the
   * actual device MAC address. If the application wants to perform operations on the Bluetooth device for a long time,
   * you are advised to use this API to store the virtual MAC address of the device persistently. The address mapping
   * will not change.
   * <br>- The virtual MAC address to be stored persistently must be valid. You can use
   * [access.isValidRandomDeviceId]{@link access.isValidRandomDeviceId} to check whether its validity.
   * <br>- When using this API, ensure that the real address of the peer Bluetooth device corresponding to the virtual MAC
   * address remains unchanged. If the real address of the peer device changes, the persistently stored address will
   * become invalid and unusable. If the app is uninstalled and reinstalled, the persistent storage will become invalid
   * and the app needs to be added again.
   * <br>- You can call [access.deletePersistentDeviceId]{@link access.deletePersistentDeviceId} to delete the persistently
   * stored virtual MAC address.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.PERSISTENT_BLUETOOTH_PEERS_MAC
   * @param { string } deviceId - Virtual MAC address of the peer device, for example, XX:XX:XX:XX:XX:XX.
   *     <br>This address is typically obtained from Bluetooth scan results, which can be retrieved, for example, by
   *     calling
   *     [startScan]{@link @ohos.bluetooth.ble:ble.BleScanner.startScan(filters: Array<ScanFilter>, options?: ScanOptions)}
   *     or [connection.startBluetoothDiscovery]{@link @ohos.bluetooth.connection:connection.startBluetoothDiscovery}.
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
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @throws { BusinessError } 2900010 - The number of supported device addresses has reached the upper limit.
   * @throws { BusinessError } 2900099 - Add persistent device address failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @atomicservice
   * @since 16 dynamic
   * @since 23 static
   */
  function addPersistentDeviceId(deviceId: string): Promise<void>;

  /**
   * Deletes the persistently stored virtual MAC address of a Bluetooth device. This API uses a promise to return the
   * result.
   *
   * <br>- The virtual MAC address is persistently stored through
   * [access.addPersistentDeviceId]{@link access.addPersistentDeviceId}.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.PERSISTENT_BLUETOOTH_PEERS_MAC
   * @param { string } deviceId - Virtual MAC address of the peer device, for example, XX:XX:XX:XX:XX:XX.
   *     <br>This address is typically obtained from Bluetooth scan results, which can be retrieved, for example, by
   *     calling
   *     [startScan]{@link @ohos.bluetooth.ble:ble.BleScanner.startScan(filters: Array<ScanFilter>, options?: ScanOptions)}
   *     or [connection.startBluetoothDiscovery]{@link @ohos.bluetooth.connection:connection.startBluetoothDiscovery}.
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
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @throws { BusinessError } 2900099 - delete persistent device address failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @atomicservice
   * @since 16 dynamic
   * @since 23 static
   */
  function deletePersistentDeviceId(deviceId: string): Promise<void>;

  /**
   * Obtains the persistently stored virtual MAC address of a Bluetooth device.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.PERSISTENT_BLUETOOTH_PEERS_MAC
   * @returns { string[] } List of persistently stored virtual MAC addresses.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @throws { BusinessError } 2900099 - Get persistent device address failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @atomicservice
   * @since 16 dynamic
   * @since 23 static
   */
  function getPersistentDeviceIds(): string[];

  /**
   * Checks whether the virtual MAC address of the peer device is valid.
   *
   * <br>- Valid virtual MAC addresses are typically obtained from Bluetooth scan results, which can be retrieved, for
   * example, by calling
   * [startScan]{@link @ohos.bluetooth.ble:ble.BleScanner.startScan(filters: Array<ScanFilter>, options?: ScanOptions)}
   * or [connection.startBluetoothDiscovery]{@link @ohos.bluetooth.connection:connection.startBluetoothDiscovery}.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { string } deviceId - Virtual MAC address of the peer device, for example, XX:XX:XX:XX:XX:XX.
   * @returns { boolean } Whether the virtual MAC address of the Bluetooth device is valid. The value **true** indicates
   *     that the MAC address is valid, and the value **false** indicates the opposite.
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
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @throws { BusinessError } 2900099 - Check persistent device address failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @atomicservice
   * @since 16 dynamic
   * @since 23 static
   */
  function isValidRandomDeviceId(deviceId: string): boolean;

  /**
   * Converts the UUID of a specified format to a 128-bit UUID.
   *
   * The common UUID formats include 16-bit, 32-bit, and 128-bit UUIDs. The 128-bit UUID defined by the Bluetooth
   * protocol is 00000000-0000-1000-8000-00805f9b34fb. If a 16-bit or 32-bit UUID is entered, the UUID is converted
   * based on the Bluetooth UUID. If a 128-bit UUID is entered, the UUID is output without conversion.
   *
   * <br>- If a 16-bit UUID is entered, for example, 1801, "00001801-0000-1000-8000-00805f9b34fb" is output.
   * <br>- If a 32-bit UUID is entered, for example, 12341801, "12341801-0000-1000-8000-00805f9b34fb" is output.
   * <br>- If a 128-bit UUID is entered, for example, "11112222-3333-4444-5555-666677778888", the UUID is output directly.
   * <br>- If the entered UUID does not meet the preceding format or contains characters that are not in the hexadecimal
   * range, the [401](docroot://reference/errorcode-universal.md#401-function-parameter-quantity-or-type-mismatch) error
   * code is returned.
   *
   * @param { string } uuid - 16-bit, 32-bit, or 128-bit UUID.
   * @returns { string } 128-bit UUID after conversion.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 22 dynamic
   * @since 26.0.0 static
   */
  function convertUuid(uuid: string): string;

  /**
   * Check whether a device supports Bluetooth.
   *
   * @returns { boolean } Whether a device supports Bluetooth. The value **true** indicates that the device supports
   *     Bluetooth, and the value **false** indicates the opposite.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 26.0.0 dynamic
   * @since 26.1.0 static
   */
  function isBluetoothSupported(): boolean;

  /**
   * Start capturing HCI packet and returns a socket file descriptor carrying the real-time HCI data stream.
   *
   * The data stream is encapsulated in the standard btsnoop format and can be forwarded to a PC for real-time
   * parsing (for example, Wireshark).
   * Multiple applications are not allowed to capture HCI packet simultaneously.
   *
   * Before calling this API, the application must obtain the **PRIVILEGE_MONITOR_RAW_BLUETOOTH_PACKETS** privilege.
   * You can call [requestAuthorization]{@link @ohos.account.osAccount.authorization:authorization.AuthorizationManager.requestAuthorization}
   * to request the authorization.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @returns { int } Returns the socket file descriptor carrying the real-time HCI data stream.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 204 - Access denied due to user access control policy. Possible causes:
   *     <br>1. The operation is restricted by the OS-account constraint;
   *     <br>2. The required privilege for the operation has not been granted.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @throws { BusinessError } 2900020 - Another HCI sniffing session is in progress.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function startSnoopCapture(): int;

  /**
   * Stop capturing HCI packet.
   *
   * Before calling this API, the application must obtain the **PRIVILEGE_MONITOR_RAW_BLUETOOTH_PACKETS** privilege.
   * You can call [requestAuthorization]{@link @ohos.account.osAccount.authorization:authorization.AuthorizationManager.requestAuthorization}
   * to request the authorization.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 204 - Access denied due to user access control policy. Possible causes:
   *     <br>1. The operation is restricted by the OS-account constraint;
   *     <br>2. The required privilege for the operation has not been granted.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @throws { BusinessError } 2900021 - The HCI capture session is initiated by another application.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function stopSnoopCapture(): void;

  /**
   * Enables listening for Bluetooth status change events of the local device. This API uses an asynchronous callback to
   * return the result. Since API version 18, the **ohos.permission.ACCESS_BLUETOOTH** permission is no longer verified.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH [since 10 - 17]
   * @param { 'stateChange' } type - Event type. The value **stateChange** indicates a Bluetooth status change event.
   *     <br>For example, this event is triggered when [access.enableBluetooth]{@link access.enableBluetooth} or
   *     [access.disableBluetooth]{@link access.disableBluetooth} is called.
   * @param { Callback<BluetoothState> } callback - Callback used to return the Bluetooth switch status.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API. [since 10 - 17]
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   */
  function on(type: 'stateChange', callback: Callback<BluetoothState>): void;

  /**
   * Subscribe the event reported when the Bluetooth state changes. Since API version 18, the
   * **ohos.permission.ACCESS_BLUETOOTH** permission is no longer verified.
   * This API uses an asynchronous callback to return the result.
   *
   * @param { Callback<BluetoothState> } callback - Callback used to listen for the Bluetooth state event.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @crossplatform
   * @since 23 static
   */
  function onStateChange(callback: Callback<BluetoothState>): void;
  /**
   * Disables listening for Bluetooth status change events of the local device. Since API version 18, the
   * **ohos.permission.ACCESS_BLUETOOTH** permission is no longer verified.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH [since 10 - 17]
   * @param { 'stateChange' } type - Event type. The value **stateChange** indicates a Bluetooth status change event.
   * @param { Callback<BluetoothState> } [callback] - Callback to unregister.
   *     <br>If this parameter is specified, it must be the same as the callback in
   *     [access.on('stateChange')]{@link access.on(type: 'stateChange', callback: Callback<BluetoothState>)}. If this
   *     parameter is not specified, all callbacks corresponding to the event type are unregistered.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API. [since 10 - 17]
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   */
  function off(type: 'stateChange', callback?: Callback<BluetoothState>): void;

  /**
   * Unsubscribe the event reported when the Bluetooth state changes. Since API version 18, the
   * **ohos.permission.ACCESS_BLUETOOTH** permission is no longer verified.
   *
   * @param { Callback<BluetoothState> } [callback] - Callback to unregister.
   *     If this parameter is specified, it must be the same as the callback in
   *     [access.onStateChange]{@link access.onStateChange(callback: Callback<BluetoothState>)}. If this
   *     parameter is not specified, all callbacks corresponding to the event type are unregistered.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @crossplatform
   * @since 23 static
   */
  function offStateChange(callback?: Callback<BluetoothState>): void;

  /**
   * Enumerates the Bluetooth states.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @crossplatform [since 13]
   * @atomicservice [since 11]
   * @since 10 dynamic
   * @since 23 static
   */
  export enum BluetoothState {
    /**
     * Bluetooth is turned off.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @atomicservice [since 11]
     * @since 10 dynamic
     * @since 23 static
     */
    STATE_OFF = 0,
    /**
     * Bluetooth is being turned on.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @atomicservice [since 11]
     * @since 10 dynamic
     * @since 23 static
     */
    STATE_TURNING_ON = 1,
    /**
     * Bluetooth is turned on.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @atomicservice [since 11]
     * @since 10 dynamic
     * @since 23 static
     */
    STATE_ON = 2,
    /**
     * Bluetooth is being turned off.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @atomicservice [since 11]
     * @since 10 dynamic
     * @since 23 static
     */
    STATE_TURNING_OFF = 3,
    /**
     * The LE-only mode is being turned on for Bluetooth.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @atomicservice [since 11]
     * @since 10 dynamic
     * @since 23 static
     */
    STATE_BLE_TURNING_ON = 4,
    /**
     * Bluetooth is in LE-only mode.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @atomicservice [since 11]
     * @since 10 dynamic
     * @since 23 static
     */
    STATE_BLE_ON = 5,
    /**
     * The LE-only mode is being turned off for Bluetooth.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @atomicservice [since 11]
     * @since 10 dynamic
     * @since 23 static
     */
    STATE_BLE_TURNING_OFF = 6
  }

  /**
   * Defines the user's action in operating the Bluetooth switch dialog.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @since 20 dynamic
   * @since 23 static
   */
  interface NotifyDialogResultParams {
    /**
     * Dialog type.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    dialogType: DialogType;
    /**
     * User's action in operating the Bluetooth switch dialog. The value **true** means to enable Bluetooth, and the
     * value **false** means the opposite.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    dialogResult: boolean;
  }

  /**
   * Enumerates the dialog types.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @since 20 dynamic
   * @since 23 static
   */
  enum DialogType {
    /**
     * Bluetooth switch dialog.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    BLUETOOTH_SWITCH = 0,
    /**
     * Bluetooth Unpair dialog box.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    BLUETOOTH_UNPAIR = 1
  }
}

export default access;