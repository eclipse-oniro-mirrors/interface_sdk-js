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
 * @file Bluetooth BLE Module
 * @kit ConnectivityKit
 */

import type { AsyncCallback, Callback } from './@ohos.base';
import type constant from './@ohos.bluetooth.constant';
import type common from './@ohos.bluetooth.common';
import type connection from './@ohos.bluetooth.connection';

/**
 * The **ble** module provides [Bluetooth Low Energy (BLE)](docroot://connectivity/bluetooth/terminology.md#ble)
 * capabilities, including BLE scan, BLE advertising, and
 * [Generic Attribute Profile (GATT)](docroot://connectivity/bluetooth/terminology.md#gatt)-based connection and data
 * transmission. It is applicable to low-power short-range wireless communication scenarios such as wearables, health
 * monitoring, and Internet of Things (IoT) device interconnection. This module can reduce device power consumption and
 * prolong battery life.
 *
 * > **NOTE**
 * >
 * > - You can use [util.generateRandomUUID]{@link @ohos.util:util.generateRandomUUID} to generate a
 * > [UUID](docroot://connectivity/bluetooth/terminology.md#uuid) wherever necessary.
 *
 * @syscap SystemCapability.Communication.Bluetooth.Core
 * @stagemodelonly
 * @crossplatform [since 13]
 * @atomicservice [since 12]
 * @since 10 dynamic
 * @since 23 static
 */
declare namespace ble {
  /**
   * Defines the profile connection status of the Bluetooth device.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  type ProfileConnectionState = constant.ProfileConnectionState;

  /**
   * Defines the address information of a Bluetooth device, including the address and address type.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 23 dynamic
   * @since 26.1.0 static
   */
  type BluetoothAddress = common.BluetoothAddress;

  /**
   * Represents the transport type of the remote device.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   * @since 26.1.0 static
   */
  type BluetoothTransport = connection.BluetoothTransport;

  /**
   * Creates a [GattServer]{@link ble.GattServer} instance, which represents the server in a GATT connection.
   *
   * <br>- You can use this instance to operate the server, for example, call [addService]{@link ble.GattServer.addService}
   * to add a server and use
   * [notifyCharacteristicChanged]{@link ble.GattServer.notifyCharacteristicChanged( deviceId: string, notifyCharacteristic: NotifyCharacteristic, callback: AsyncCallback<void> )}
   * report characteristic changes.
   *
   * @returns { GattServer } **GattServer** instance created.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  function createGattServer(): GattServer;

  /**
   * Creates a [GattClientDevice]{@link ble.GattClientDevice} instance, which represents the client in a GATT
   * connection.
   *
   * <br>- This API supports only the BLE transport type. To customize the
   * [BluetoothTransport]{@link @ohos.bluetooth.connection:connection.BluetoothTransport} type, use
   * [createGattClientDevice]{@link ble.createGattClientDevice}.
   * <br>- You can use this instance to operate the client, for example, call [connect]{@link ble.GattServer.connect} to
   * initiate a connection to the peer device and call
   * [getServices]{@link @ohos.bluetooth.ble:ble.GattClientDevice.getServices(callback: AsyncCallback<Array<GattService>>)} to obtain all
   * service capabilities supported by the peer device.
   * <br>- This API requires the device address of the server. You can obtain the device address of the server by calling
   * [ble.startBLEScan]{@link ble.startBLEScan} or
   * [startScan]{@link ble.BleScanner.startScan(filters: Array<ScanFilter>, options?: ScanOptions)} of
   * [BleScanner]{@link ble.BleScanner}. Ensure that the BLE advertising of the server is enabled.
   *
   * @param { string } deviceId - Address of the peer device, for example, XX:XX:XX:XX:XX:XX.
   * @returns { GattClientDevice } **GattClientDevice** instance.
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
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  function createGattClientDevice(deviceId: string): GattClientDevice;

  /**
   * Creates a [GattClientDevice]{@link ble.GattClientDevice} instance, which represents the client in a GATT
   * connection. You can use [GattSetting]{@link @ohos.bluetooth.ble:ble.GattSetting} to set GATT connection parameters.
   *
   * <br>- You can use this instance to operate the client, for example, call [connect]{@link ble.GattServer.connect} to
   * initiate a connection to the peer device and call
   * [getServices]{@link @ohos.bluetooth.ble:ble.GattClientDevice.getServices(callback: AsyncCallback<Array<GattService>>)} to obtain all
   * service capabilities supported by the peer device.
   * <br>- This API requires the device address of the server. You can obtain the device address of the server by calling
   * [ble.startBLEScan]{@link ble.startBLEScan} or
   * [startScan]{@link ble.BleScanner.startScan(filters: Array<ScanFilter>, options?: ScanOptions)} of
   * [BleScanner]{@link ble.BleScanner}. Ensure that the BLE advertising of the server is enabled.
   * <br>- When setting the transport type of the connection using [GattSetting]{@link @ohos.bluetooth.ble:ble.GattSetting}, if the
   * [BluetoothTransport]{@link @ohos.bluetooth.connection:connection.BluetoothTransport} type of the device is unknown,
   * the default value is [TRANSPORT_LE]{@link @ohos.bluetooth.connection:connection.BluetoothTransport}. However, the
   * value cannot be set to [TRANSPORT_UNKNOWN]{@link @ohos.bluetooth.connection:connection.BluetoothTransport} (unknown
   * device transport type). Otherwise, the [GattClientDevice]{@link ble.GattClientDevice} instance cannot be created.
   * <br>- If automatic connection is supported when a remote device is available, that is, **autoConnect** is set to
   * **true** for the **GattSetting** parameter, the
   * [peer Bluetooth device address type](docroot://connectivity/bluetooth/bluetooth-overview.md#bluetooth-device-address-type)
   * must be a public address or static random address, or a resolvable private address obtained through
   * [connection.pairDevice]{@link @ohos.bluetooth.connection:connection.pairDevice(deviceId: string, callback: AsyncCallback<void>)} pairing. A resolvable private
   * address that is not paired does not support automatic connection when the remote device is available. The peer
   * device cannot be connected by calling the **connect** method.
   *
   * @param { string } deviceId - MAC address of the peer device, for example, XX:XX:XX:XX:XX:XX.
   * @param { GattSetting } setting - GATT connection settings.
   * @returns { GattClientDevice } **GattClientDevice** instance.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   * @since 26.1.0 static
   */
  function createGattClientDevice(deviceId: string, setting: GattSetting): GattClientDevice;

  /**
   * Creates a [BleScanner]{@link ble.BleScanner} instance, which can be used to initiate or stop the BLE scan.
   *
   * @returns { BleScanner } **BleScanner** instance.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   * @since 23 static
   */
  function createBleScanner(): BleScanner;

  /**
   * Obtains the BLE devices that have been connected to the local device via GATT.
   *
   * <br>- It is recommended that this API be used on the server. If this API is used on the client, the returned device
   * address is empty.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @returns { Array<string> } Addresses of BLE devices that have been connected to the local device via GATT.
   *     <br>For security purposes, the device addresses obtained are virtual MAC addresses.
   *     <br>- The virtual address remains unchanged after a device is paired successfully.
   *     <br>- If Bluetooth is disabled and then enabled again, the virtual address will change immediately.
   *     <br>- If the pairing is canceled, the Bluetooth subsystem will determine when to change the address based on
   *     the actual usage of the address. If the address is being used by another application, the address will not
   *     change immediately.
   *     <br>- To persistently save the addresses, call
   *     [access.addPersistentDeviceId]{@link @ohos.bluetooth.access:access.addPersistentDeviceId}.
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
  function getConnectedBLEDevices(): Array<string>;

  /**
   * Obtains the BLE devices that have been connected to the local device via GATT according to the specified profile
   * type.
   *
   * <br>- If the local device is specified as the client, the addresses of all servers that are connected to the local
   * device are returned.
   * <br>- If the local device is specified as the server, the addresses of all clients that are connected to the local
   * device are returned.
   * <br>- If the local device is specified as both the client and server, the addresses of all clients and servers that are
   * connected to the local device are returned.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { BleProfile } profile - Profile type of the local device, which indicates the communication role of the
   *     device in the GATT link.
   *     <br>- GATT_CLIENT indicates that the local device is specified as the client, and all peer devices that are
   *     connected to the local device via GATT are servers.
   * @returns { Array<string> } Addresses of BLE devices that have been connected to the local device via GATT.
   *     <br>For security purposes, the device addresses obtained are virtual MAC addresses.
   *     <br>- The virtual address remains unchanged after a device is paired successfully.
   *     <br>- If a device is unpaired or Bluetooth is disabled, the virtual address will change after the device is
   *     paired again. The Bluetooth subsystem will determine when to change the address based on the actual usage of
   *     the address. If the address is being used by another application, the address will not change immediately.
   *     <br>- To persistently save the addresses, call
   *     [access.addPersistentDeviceId]{@link @ohos.bluetooth.access:access.addPersistentDeviceId}.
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
   * @since 21 dynamic
   * @since 26.1.0 static
   */
  function getConnectedBLEDevices(profile: BleProfile): Array<string>;

  /**
   * Starts BLE scanning.
   *
   * <br>- You can obtain the scan result through the callback of
   * [ble.on('BLEDeviceFind')]{@link ble.on(type: 'BLEDeviceFind', callback: Callback<Array<ScanResult>>)}. Only BLE
   * devices can be discovered. You can call [ble.stopBLEScan]{@link ble.stopBLEScan} to stop the BLE scan.
   * <br>- This API supports only single-channel scans. That is, the application can call this API only once at a time.
   * Before calling this API again, you need to call [ble.stopBLEScan]{@link ble.stopBLEScan} to stop the previous scan.
   * <br>- To use multi-channel scans, call [BleScanner]{@link ble.BleScanner}.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { Array<ScanFilter> } filters - Rules for filtering the scan result. Devices that meet the filtering rules
   *     will be retained.
   *     <br>If this parameter is set to **null**, all discoverable BLE devices nearby will be scanned. However, this
   *     method is not recommended as it may pick up unexpected devices and increase power consumption.
   * @param { ScanOptions } [options] - Scan options. If this parameter is not specified, the default configuration is
   *     used.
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
  function startBLEScan(filters: Array<ScanFilter>, options?: ScanOptions): void;

  /**
   * Starts scanning for specified BLE devices with filters.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { Array<ScanFilter> | null } filters - Indicates the list of filters used to filter out specified devices.
   *     If you do not want to use filter, set this parameter to {@code null}.
   * @param { ScanOptions } [options] - Indicates the parameters for scanning and if the user does not assign a value,
   *     the default value will be used. {@link ScanOptions#interval} set to 0,
   *     {@link ScanOptions#dutyMode} set to {@link SCAN_MODE_LOW_POWER}
   *     and {@link ScanOptions#matchMode} set to {@link MATCH_MODE_AGGRESSIVE}.
   *     and {@link ScanOptions#phyType} set to {@link PHY_LE_ALL_SUPPORTED}.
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
   * @since 23 static
   */
  function startBLEScan(filters: Array<ScanFilter> | null, options?: ScanOptions): void;

  /**
   * Stops BLE scanning.
   *
   * <br>- You can call [ble.startBLEScan]{@link ble.startBLEScan} to stop the BLE scan.
   * <br>- Call this API to stop the scanning if BLE device scanning is no longer needed.
   * <br>- Scan results will not be reported after this API is called. You need to start a BLE device scan again for device
   * discovery.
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
  function stopBLEScan(): void;

  /**
   * Starts sending BLE advertising packets.
   *
   * <br>- Call [ble.stopAdvertising]{@link ble.stopAdvertising} if the application no longer needs to send BLE advertising
   * packets.
   * <br>- This API works in synchronous mode. It cannot be used with [ble.stopAdvertising]{@link ble.stopAdvertising} of
   * API version 11.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH [since 10 - 22]
   * @permission ohos.permission.ACCESS_BLUETOOTH or (ohos.permission.ACCESS_BLUETOOTH and
   *     ohos.permission.MANAGE_BLUETOOTH_ADVERTISER_NAME) [since 23]
   * @param { AdvertiseSetting } setting - Settings related to BLE advertising.
   * @param { AdvertiseData } advData - BLE advertising data.
   * @param { AdvertiseData } [advResponse] - BLE advertising response. If this parameter is not specified, the
   *     advertising response is not carried.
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
   * @throws { BusinessError } 2900010 - The number of advertising resources reaches the upper limit. [since 20]
   * @throws { BusinessError } 2900099 - Operation failed.
   * @throws { BusinessError } 2902054 - The length of the advertising data exceeds the upper limit. [since 20]
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  function startAdvertising(setting: AdvertiseSetting, advData: AdvertiseData, advResponse?: AdvertiseData): void;

  /**
   * Stops sending BLE advertising packets.
   *
   * <br>- This API works for BLE advertising initiated by [ble.startAdvertising]{@link ble.startAdvertising}.
   * <br>- This API cannot be used with [ble.startAdvertising]{@link ble.startAdvertising} of API version 11.
   * <br>- Call this API if the application no longer needs to send BLE advertising packets.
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
  function stopAdvertising(): void;

  /**
   * Starts sending BLE advertising packets for the first time. This API uses an asynchronous callback to return the
   * result.
   *
   * <br>- After this API is called, the Bluetooth subsystem allocates related resources and returns the advertising ID
   * using an asynchronous callback.
   * <br>- If the advertising duration is specified, advertising will stop after the duration elapses, but the allocated
   * advertising resources will remain. You can call [ble.enableAdvertising]{@link ble.enableAdvertising} to enable
   * advertising again.
   * <br>- Since API version 15, you can call this API multiple times to establish multiple advertising channels, each being
   * identified by a unique ID.
   * <br>- Call [ble.stopAdvertising]{@link ble.stopAdvertising} (supported since API version 11) if advertising is no
   * longer needed. Do not use this API with [ble.stopAdvertising]{@link ble.stopAdvertising} (supported since API
   * version 10).
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH [since 11 - 22]
   * @permission ohos.permission.ACCESS_BLUETOOTH or (ohos.permission.ACCESS_BLUETOOTH and
   *     ohos.permission.MANAGE_BLUETOOTH_ADVERTISER_NAME) [since 23]
   * @param { AdvertisingParams } advertisingParams - Parameters for starting BLE advertising.
   * @param { AsyncCallback<int> } callback - Callback used to return the result. If the advertising is started
   *     successfully, **err** is **undefined** and **data** is the allocated advertising ID. Otherwise, **err** is an
   *     error object.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 401 - [Sync/Async] Parameter error. Possible causes:
   *     <br>1. Mandatory parameters are left unspecified;
   *     <br>2. Incorrect parameter types;
   *     <br>3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @throws { BusinessError } 2900010 - The number of advertising resources reaches the upper limit. [since 20]
   * @throws { BusinessError } 2900099 - Operation failed.
   * @throws { BusinessError } 2902054 - The length of the advertising data exceeds the upper limit. [since 20]
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @since 11 dynamic
   * @since 23 static
   */
  function startAdvertising(advertisingParams: AdvertisingParams, callback: AsyncCallback<int>): void;

  /**
   * Starts sending BLE advertising packets for the first time. This API uses a promise to return the result.
   *
   * <br>- After this API is called, the Bluetooth subsystem allocates related resources and returns the advertising ID
   * using a promise.
   * <br>- If the advertising duration is specified, advertising will stop after the duration elapses, but the allocated
   * advertising resources will remain. You can call [ble.enableAdvertising]{@link ble.enableAdvertising} to enable
   * advertising again.
   * <br>- Since API version 15, you can call this API multiple times to establish multiple advertising channels, each being
   * identified by a unique ID.
   * <br>- Call [ble.stopAdvertising]{@link ble.stopAdvertising} (supported since API version 11) if advertising is no
   * longer needed. Do not use this API with [ble.stopAdvertising]{@link ble.stopAdvertising} (supported since API
   * version 10).
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH [since 11 - 22]
   * @permission ohos.permission.ACCESS_BLUETOOTH or (ohos.permission.ACCESS_BLUETOOTH and
   *     ohos.permission.MANAGE_BLUETOOTH_ADVERTISER_NAME) [since 23]
   * @param { AdvertisingParams } advertisingParams - Parameters for starting BLE advertising.
   * @returns { Promise<int> } Promise used to return the BLE advertisement ID.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 401 - [Sync/Async] Parameter error. Possible causes:
   *     <br>1. Mandatory parameters are left unspecified;
   *     <br>2. Incorrect parameter types;
   *     <br>3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @throws { BusinessError } 2900010 - The number of advertising resources reaches the upper limit. [since 20]
   * @throws { BusinessError } 2900099 - Operation failed.
   * @throws { BusinessError } 2902054 - The length of the advertising data exceeds the upper limit. [since 20]
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @since 11 dynamic
   * @since 23 static
   */
  function startAdvertising(advertisingParams: AdvertisingParams): Promise<int>;

  /**
   * Enables BLE advertising based on the specified **advertisingId**. This API uses an asynchronous callback to return
   * the result.
   *
   * <br>- The advertising resource corresponding to **advertisingId** in
   * [AdvertisingEnableParams]{@link ble.AdvertisingEnableParams} has been allocated when
   * [ble.startAdvertising]{@link ble.startAdvertising} is called to start BLE for the first time.
   * <br>- If the advertising duration is specified in [ble.startAdvertising]{@link ble.startAdvertising}, advertising will
   * stop after the duration elapses. You can call this API to enable advertising again.
   * <br>- If advertising is disabled by calling [ble.disableAdvertising]{@link ble.disableAdvertising}, you can call this
   * API to enable advertising again.
   * <br>- You can obtain the operation result through the callback of
   * [ble.on('advertisingStateChange')]{@link ble.on(type: 'advertisingStateChange', callback: Callback<AdvertisingStateChangeInfo>)}.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { AdvertisingEnableParams } advertisingEnableParams - Parameters for temporarily enabling BLE advertising.
   * @param { AsyncCallback<void> } callback - Callback used to return the result. If the advertising is successfully
   *     restarted, **err** is **undefined**. Otherwise, **err** is an error object.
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
   * @throws { BusinessError } 2902055 - Invalid advertising id. [since 20]
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 11 dynamic
   * @since 23 static
   */
  function enableAdvertising(advertisingEnableParams: AdvertisingEnableParams, callback: AsyncCallback<void>): void;

  /**
   * Enables BLE advertising based on the specified **advertisingId**. This API uses a promise to return the result.
   *
   * <br>- The advertising resource corresponding to **advertisingId** in
   * [AdvertisingEnableParams]{@link ble.AdvertisingEnableParams} has been allocated when
   * [ble.startAdvertising]{@link ble.startAdvertising} is called to start BLE for the first time.
   * <br>- If the advertising duration is specified in [ble.startAdvertising]{@link ble.startAdvertising}, advertising will
   * stop after the duration elapses. You can call this API to enable advertising again.
   * <br>- If advertising is disabled by calling [ble.disableAdvertising]{@link ble.disableAdvertising}, you can call this
   * API to enable advertising again.
   * <br>- You can obtain the operation result through the callback of
   * [ble.on('advertisingStateChange')]{@link ble.on(type: 'advertisingStateChange', callback: Callback<AdvertisingStateChangeInfo>)}.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { AdvertisingEnableParams } advertisingEnableParams - Parameters for temporarily enabling BLE advertising.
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
   * @throws { BusinessError } 2902055 - Invalid advertising id. [since 20]
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 11 dynamic
   * @since 23 static
   */
  function enableAdvertising(advertisingEnableParams: AdvertisingEnableParams): Promise<void>;

  /**
   * Disables BLE advertising based on the specified **advertisingId**. This API uses an asynchronous callback to return
   * the result.
   *
   * <br>- After this API is called, advertising will stop, but the allocated advertising resources will remain. You can
   * call [ble.enableAdvertising]{@link ble.enableAdvertising} to enable advertising again.
   * <br>- The advertising resource corresponding to **advertisingId** in
   * [AdvertisingDisableParams]{@link ble.AdvertisingDisableParams} has been allocated when
   * [ble.startAdvertising]{@link ble.startAdvertising} is called to start BLE for the first time.
   * <br>- You can obtain the operation result through the callback of
   * [ble.on('advertisingStateChange')]{@link ble.on(type: 'advertisingStateChange', callback: Callback<AdvertisingStateChangeInfo>)}.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { AdvertisingDisableParams } advertisingDisableParams - Parameters for temporarily disabling BLE
   *     advertising.
   * @param { AsyncCallback<void> } callback - Callback used to return the result. If the advertising is successfully
   *     stopped, **err** is **undefined**. Otherwise, **err** is an error object.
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
   * @throws { BusinessError } 2902055 - Invalid advertising id. [since 20]
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 11 dynamic
   * @since 23 static
   */
  function disableAdvertising(advertisingDisableParams: AdvertisingDisableParams, callback: AsyncCallback<void>): void;

  /**
   * Disables BLE advertising based on the specified **advertisingId**. This API uses a promise to return the result.
   *
   * <br>- After this API is called, advertising will stop, but the allocated advertising resources will remain. You can
   * call [ble.enableAdvertising]{@link ble.enableAdvertising} to enable advertising again.
   * <br>- The advertising resource corresponding to **advertisingId** in
   * [AdvertisingDisableParams]{@link ble.AdvertisingDisableParams} has been allocated when
   * [ble.startAdvertising]{@link ble.startAdvertising} is called to start BLE for the first time.
   * <br>- You can obtain the operation result through the callback of
   * [ble.on('advertisingStateChange')]{@link ble.on(type: 'advertisingStateChange', callback: Callback<AdvertisingStateChangeInfo>)}.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { AdvertisingDisableParams } advertisingDisableParams - Parameters for temporarily disabling BLE
   *     advertising.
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
   * @throws { BusinessError } 2902055 - Invalid advertising id. [since 20]
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 11 dynamic
   * @since 23 static
   */
  function disableAdvertising(advertisingDisableParams: AdvertisingDisableParams): Promise<void>;

  /**
   * Stops sending BLE advertising packets. This API uses an asynchronous callback to return the result.
   *
   * <br>- If this API is used with [ble.startAdvertising]{@link ble.startAdvertising} (supported since API version 11), the
   * requested advertising resources will be released.
   * <br>- The **advertisingId** allocated when [ble.startAdvertising]{@link ble.startAdvertising} is called to start
   * advertising for the first time will also become invalid.
   * <br>- This API cannot be used with [ble.startAdvertising]{@link ble.startAdvertising} (supported since API version 10).
   * <br>- You can obtain the operation result through the callback of
   * [ble.on('advertisingStateChange')]{@link ble.on(type: 'advertisingStateChange', callback: Callback<AdvertisingStateChangeInfo>)}.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { int } advertisingId - ID of the advertisement to stop.
   * @param { AsyncCallback<void> } callback - Callback used to return the result. If the advertising is completely
   *     stopped, **err** is **undefined**. Otherwise, **err** is an error object.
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
   * @throws { BusinessError } 2902055 - Invalid advertising id. [since 20]
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @since 11 dynamic
   * @since 26.1.0 static
   */
  function stopAdvertising(advertisingId: int, callback: AsyncCallback<void>): void;

  /**
   * Stops sending BLE advertising packets. This API uses a promise to return the result.
   *
   * <br>- If this API is used with [ble.startAdvertising]{@link ble.startAdvertising} (supported since API version 11), the
   * requested advertising resources will be released.
   * <br>- The **advertisingId** allocated when [ble.startAdvertising]{@link ble.startAdvertising} is called to start
   * advertising for the first time will also become invalid.
   * <br>- This API cannot be used with [ble.startAdvertising]{@link ble.startAdvertising} (supported since API version 10).
   * <br>- You can obtain the operation result through the callback of
   * [ble.on('advertisingStateChange')]{@link ble.on(type: 'advertisingStateChange', callback: Callback<AdvertisingStateChangeInfo>)}.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { int } advertisingId - ID of the advertisement to stop.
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
   * @throws { BusinessError } 2902055 - Invalid advertising id. [since 20]
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @since 11 dynamic
   * @since 26.1.0 static
   */
  function stopAdvertising(advertisingId: int): Promise<void>;

  /**
   * Subscribes to BLE advertising status. This API uses an asynchronous callback to return the result.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { 'advertisingStateChange' } type - Event type. The value **advertisingStateChange** indicates an
   *     advertising state change event.
   *     <br>This event is triggered if the advertising state changes when
   *     [ble.startAdvertising]{@link ble.startAdvertising}, [ble.stopAdvertising]{@link ble.stopAdvertising},
   *     [ble.enableAdvertising]{@link ble.enableAdvertising} or [ble.disableAdvertising]{@link ble.disableAdvertising}
   *     is called.
   * @param { Callback<AdvertisingStateChangeInfo> } callback - Callback used to return the advertising state change
   *     event.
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
   * @since 11 dynamic
   */
  function on(type: 'advertisingStateChange', callback: Callback<AdvertisingStateChangeInfo>): void;

  /**
   * Subscribing to advertising state change event. This API uses an asynchronous callback to return the result.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { Callback<AdvertisingStateChangeInfo> } callback - Callback used to listen for the advertising state.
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
   * @since 26.1.0 static
   */
  function onAdvertisingStateChange(callback: Callback<AdvertisingStateChangeInfo>): void;
  /**
   * Unsubscribes from BLE advertising status. No BLE advertising state change events will be received when BLE
   * advertising is stopped or started.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { 'advertisingStateChange' } type - Event type. The value **advertisingStateChange** indicates an
   *     advertising state change event.
   * @param { Callback<AdvertisingStateChangeInfo> } [callback] - Callback to unregister.
   *     <br>If this parameter is specified, it must be the same as the callback in
   *     [ble.on('advertisingStateChange')]{@link ble.on(type: 'advertisingStateChange', callback: Callback<AdvertisingStateChangeInfo>)}.
   *     If this parameter is not specified, all callbacks corresponding to the event type are unsubscribed.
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
   * @since 11 dynamic
   */
  function off(type: 'advertisingStateChange', callback?: Callback<AdvertisingStateChangeInfo>): void;

  /**
   * Unsubscribe from advertising state change event.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { Callback<AdvertisingStateChangeInfo> } [callback] - Callback used to listen for the advertising state.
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
   * @since 26.1.0 static
   */
  function offAdvertisingStateChange(callback?: Callback<AdvertisingStateChangeInfo>): void;

  /**
   * Subscribes to BLE scan result reporting events. This API uses an asynchronous callback to return the result.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { 'BLEDeviceFind' } type - Event type. The value **BLEDeviceFind** indicates a scan result reporting event.
   *     <br>This event is triggered if a BLE device is discovered when [ble.startBLEScan]{@link ble.startBLEScan} is
   *     called.
   * @param { Callback<Array<ScanResult>> } callback - Callback used to return the set of scan results.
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
  function on(type: 'BLEDeviceFind', callback: Callback<Array<ScanResult>>): void;

  /**
   * Subscribe BLE scan result.
   * If the application uses the **ohos.permission.GET_BLUETOOTH_PEERS_MAC** permission, the address type of the
   * remote device is real. Otherwise, the address type of the remote device is virtual.
   * This API uses an asynchronous callback to return the result.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { Callback<Array<ScanResult>> } callback - Callback used to listen for the scan result event.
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
   * @since 26.1.0 static
   */
  function onBLEDeviceFind(callback: Callback<Array<ScanResult>>): void;

  /**
   * Unsubscribes from BLE scan result reporting events.
   *
   * <br>- After [ble.stopBLEScan]{@link ble.stopBLEScan} is called to stop the BLE scan, call this API to unsubscribe from
   * scan result reporting events if device discovery is no longer needed.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { 'BLEDeviceFind' } type - Event type. The value **BLEDeviceFind** indicates a scan result reporting event.
   * @param { Callback<Array<ScanResult>> } [callback] - Callback to unregister.
   *     <br>If this parameter is specified, it must be the same as the callback in
   *     [ble.on('BLEDeviceFind')]{@link ble.on(type: 'BLEDeviceFind', callback: Callback<Array<ScanResult>>)}. If this
   *     parameter is not specified, all callbacks corresponding to the event type are unsubscribed.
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
  function off(type: 'BLEDeviceFind', callback?: Callback<Array<ScanResult>>): void;

  /**
   * Unsubscribe BLE scan result.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { Callback<Array<ScanResult>> } [callback] - Callback used to listen for the scan result event.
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
   * @since 26.1.0 static
   */
  function offBLEDeviceFind(callback?: Callback<Array<ScanResult>>): void;

  /**
   * Represents a GATT server.
   *
   * <br>- You can use [ble.createGattServer]{@link ble.createGattServer} to create a server instance.
   * <br>- You can use this instance to operate the server, for example, call [addService]{@link ble.GattServer.addService}
   * to add a server and use
   * [notifyCharacteristicChanged]{@link ble.GattServer.notifyCharacteristicChanged( deviceId: string, notifyCharacteristic: NotifyCharacteristic, callback: AsyncCallback<void> )}
   * report characteristic changes.
   * <br>- You can use
   * [on('connectionStateChange')]{@link @ohos.bluetooth.ble:ble.GattServer.on(type: 'connectionStateChange', callback: Callback<BLEConnectionChangeState>)}
   * to subscribe to connection state change events and obtain the address of the client that initiates the connection.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  interface GattServer {
    /**
     * Adds a service to this GATT server. This operation registers the service with the Bluetooth subsystem to indicate
     * the capabilities supported by the server.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { GattService } service - Service data, which indicates the functions supported by the server.
     *     <br>For example, **00001800-0000-1000-8000-00805f9b34fb** indicates the general access service, and
     *     **00001801-0000-1000-8000-00805f9b34fb** indicates the general characteristic service.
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
    addService(service: GattService): void;

    /**
     * Deletes a service added to the server.
     *
     * <br>- The service has been added by calling [addService]{@link ble.GattServer.addService}.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } serviceUuid - UUID of the service to be deleted, for example, 00001810-0000-1000-8000-00805F9B3
     *     4FB.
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
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    removeService(serviceUuid: string): void;

    /**
     * Removes all services on the server.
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
     * @atomicservice
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    removeAllServices(): void;

    /**
     * Obtains the service capabilities of a specified server.
     *
     * <br>- Valid values can be returned only after the service has been added by calling
     * [addService]{@link ble.GattServer.addService}.
     * <br>- You can use [ble.createGattServer]{@link ble.createGattServer} to create multiple
     * [GattServer]{@link ble.GattServer} instances. This method can only obtain the services that have been added to
     * the current instance. It cannot obtain other instances created by the current application or services that have
     * been added to instances created by other applications.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } serviceUuid - UUID of the service to be obtained, for example, 00001810-0000-1000-8000-00805F9B
     *     34FB.
     * @returns { GattService } Specified GATT service.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2901008 - Gatt service is not found.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @since 22 dynamic
     * @since 26.1.0 static
     */
    getService(serviceUuid: string): GattService;

    /**
     * Obtains the service capabilities that have been added to the local end on the server.
     *
     * <br>- You can use [ble.createGattServer]{@link ble.createGattServer} to create multiple
     * [GattServer]{@link ble.GattServer} instances. This method can only obtain the services that have been added to
     * the current instance. It cannot obtain other instances created by the current application or services that have
     * been added to instances created by other applications.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @returns { GattService[] } Service capabilities that have been added to the server.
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
     * @since 22 dynamic
     * @since 26.1.0 static
     */
    getServices(): GattService[];

    /**
     * Closes the server instance. The instance created by calling [ble.createGattServer]{@link ble.createGattServer} is
     * unavailable after being closed.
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
    close(): void;

    /**
     * The caller acts as a GATT client and initiates a connection to a remote BLE device. The **autoConnect** parameter
     * specifies whether to directly connect to the remote device or automatically reconnect to the remote device when
     * it is available.
     *
     * <br>- To enable automatic reconnection when the remote device is available (that is,
     * **[autoConnect]{@link @ohos.bluetooth.ble:ble.GattSetting}** is set to **true**), ensure that the client calls
     * **[createGattClientDevice]{@link ble.createGattClientDevice}** to initiate a connection and sets
     * **[autoConnect]{@link @ohos.bluetooth.ble:ble.GattSetting}** to **true**.
     * <br>- The server can use
     * [on('BLEConnectionStateChange')]{@link ble.GattClientDevice.on(type: 'BLEConnectionStateChange', callback: Callback<BLEConnectionChangeState>)}
     * to subscribe to connection state change events.
     * <br>- The server can call [disconnect]{@link ble.GattServer.disconnect} to disconnect.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - MAC address of the peer device, for example, XX:XX:XX:XX:XX:XX.
     * @param { boolean } [autoConnect] - Whether to directly connect to the remote device or automatically connect to
     *     the remote device when it is available. The value **true** indicates that the remote device is automatically
     *     connected when it is available, and the value **false** indicates that the remote device is directly
     *     connected. false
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
     * @atomicservice
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    connect(deviceId: string, autoConnect?: boolean): void;

    /**
     * The caller acts as a GATT client to disconnect from a remote device or stop an ongoing connection.
     *
     * You can use
     * [on('BLEConnectionStateChange')]{@link ble.GattClientDevice.on(type: 'BLEConnectionStateChange', callback: Callback<BLEConnectionChangeState>)}
     * to subscribe to connection state change events.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - MAC address of the peer device, for example, XX:XX:XX:XX:XX:XX.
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
     * @atomicservice
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    disconnect(deviceId: string): void;

    /**
     * Sends a characteristic change notification or indication from the server to the client. This API uses an
     * asynchronous callback to return the result.
     *
     * <br>- You are advised to enable the notification or indication function for the Client Characteristic Configuration
     * descriptor (UUID: 00002902-0000-1000-8000-00805f9b34fb) of the characteristic.
     * <br>- According to the Bluetooth protocol, the data length of the Client Characteristic Configuration descriptor is 2
     * bytes. Bit 0 and bit 1 indicate whether notification and indication are enabled, respectively. For example,
     * **bit 0 = 1** indicates that notification is enabled.
     * <br>- This API is called when the properties of a GATT characteristic change.
     * <br>- By default, the data length of **characteristicValue** in
     * [notifyCharacteristic]{@link ble.NotifyCharacteristic} is limited to (MTU – 3) bytes. The MTU size can be
     * obtained from the [on('BLEMtuChange')]{@link @ohos.bluetooth.ble:ble.GattServer.on(type: 'BLEMtuChange', callback: Callback<int>)}
     * callback.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - Client address, for example, XX:XX:XX:XX:XX:XX.
     * @param { NotifyCharacteristic } notifyCharacteristic - Characteristic object.
     * @param { AsyncCallback<void> } callback - Callback used to return the result. If the operation is successful,
     *     **err** is **undefined**; otherwise, **err** is an error object.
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
    notifyCharacteristicChanged(
      deviceId: string,
      notifyCharacteristic: NotifyCharacteristic,
      callback: AsyncCallback<void>
    ): void;

    /**
     * Sends a characteristic change notification or indication from the server to the client. This API uses a promise
     * to return the result.
     *
     * <br>- You are advised to enable notification or indication for the Client Characteristic Configuration descriptor of
     * the characteristic.
     * <br>- According to the Bluetooth protocol, the data length of the Client Characteristic Configuration descriptor is 2
     * bytes. Bit 0 and bit 1 indicate whether notification and indication are enabled, respectively. For example,
     * **bit 0 = 1** indicates that notification is enabled.
     * <br>- This API is called when the properties of a GATT characteristic change.
     * <br>- By default, the data length of **characteristicValue** in
     * [notifyCharacteristic]{@link ble.NotifyCharacteristic} is limited to (MTU – 3) bytes. The MTU size can be
     * obtained from the [on('BLEMtuChange')]{@link @ohos.bluetooth.ble:ble.GattServer.on(type: 'BLEMtuChange', callback: Callback<int>)}
     * callback.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - Client address, for example, XX:XX:XX:XX:XX:XX.
     * @param { NotifyCharacteristic } notifyCharacteristic - Characteristic object.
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
    notifyCharacteristicChanged(deviceId: string, notifyCharacteristic: NotifyCharacteristic): Promise<void>;

    /**
     * Sends a notification of a change in a specified local characteristic with a asynchronous callback. This API uses a promise to return the result.
     *
     * This method should be called for every BLE peripheral device that has requested notifications.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - Indicates device ID. For example, "11:22:33:AA:BB:FF".
     * @param { NotifyCharacteristic } notifyCharacteristic - Indicates the local characteristic that has changed.
     * @param { boolean } isCongestionReportEnabled - Whether to report the congestion state of the connection
     *     through the result of this call.
     *     The value {@code true} indicates that report is enabled. If the connection is congested when this
     *     method is called, the API fails with error code 2901004 and the data is not sent.
     *     And the value {@code false} indicates that report is disabled.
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
     * @throws { BusinessError } 2901004 - The connection is congested.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 26.1.0 dynamic&static
     */
    notifyCharacteristicChanged(
      deviceId: string,
      notifyCharacteristic: NotifyCharacteristic,
      isCongestionReportEnabled: boolean
    ): Promise<void>;

    /**
     * Sends a response to a client request. This helps to prevent a connection from being disconnected due to a
     * timeout.
     *
     * A client request is received through the following APIs:
     *
     * - [on('characteristicRead')]{@link ble.GattServer.on(type: 'characteristicRead', callback: Callback<CharacteristicReadRequest>)}
     * - [on('characteristicWrite')]{@link ble.GattServer.on(type: 'characteristicWrite', callback: Callback<CharacteristicWriteRequest>)}
     * (Whether a response is needed is determined based on **needRsp** in
     * [CharacteristicWriteRequest]{@link ble.CharacteristicWriteRequest}).
     * - [on('descriptorRead')]{@link ble.GattServer.on(type: 'descriptorRead', callback: Callback<DescriptorReadRequest>)}
     * - [on('descriptorWrite')]{@link ble.GattServer.on(type: 'descriptorWrite', callback: Callback<DescriptorWriteRequest>)}
     * (Whether a response is needed is determined by **needRsp** in
     * [DescriptorWriteRequest]{@link ble.DescriptorWriteRequest}).
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { ServerResponse } serverResponse - Response returned by the GATT server.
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
    sendResponse(serverResponse: ServerResponse): void;

    /**
     * Obtains the current connection status with the client device.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - Address of the peer Bluetooth device whose connection status is to be queried.
     *     Example: XX:XX:XX:XX:XX:XX
     * @returns { ProfileConnectionState } Profile connection status of the Bluetooth device.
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
     * @since 22 dynamic
     * @since 26.1.0 static
     */
    getConnectedState(deviceId: string): ProfileConnectionState;

    /**
     * Obtains the physical channel type of the link between the server and a specified device. This API uses a promise
     * to return the result.
     *
     * <br>- This method can be called only after the client initiates a connection and the connection is successful.
     * <br>- **deviceId** indicates the Bluetooth device address on the client, which can be obtained from the
     * [on('connectionStateChange')]{@link @ohos.bluetooth.ble:ble.GattServer.on(type: 'connectionStateChange', callback: Callback<BLEConnectionChangeState>)}
     * callback subscribed to on the server.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - Bluetooth device address on the client whose physical channel type needs to be read.
     *     Example: XX:XX:XX:XX:XX:XX
     * @returns { Promise<PhyValue> } Promise used to return the physical channel type of the link between the server
     *     and a specified device.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2901003 - The connection is not established.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    readPhy(deviceId: string): Promise<PhyValue>;

    /**
     * Sets the physical channel type of the link between the server and a specified device. This API uses a promise to
     * return the result.
     *
     * <br>- This method can be called only after the client initiates a connection and the connection is successful.
     * <br>- After the server calls **setPhy** to set the physical channel type of the link between the server and a
     * specified device, the underlying layer will perform negotiation and produce the physical channel type supported
     * by both the server and device based on the capabilities of the device. For example, if the server supports and
     * sets [BLE_PHY_2M]{@link ble.BlePhy}, but the device supports only [BLE_PHY_1M]{@link ble.BlePhy}, the final type
     * remains [BLE_PHY_1M]{@link ble.BlePhy}.
     * <br>- You can obtain the negotiated physical channel type by subscribing to the
     * [onBlePhyUpdate]{@link @ohos.bluetooth.ble:ble.GattServer.onBlePhyUpdate(callback: Callback<PhyValue>)} event.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - Bluetooth device address on the client whose physical channel type needs to be set.
     *     Example: XX:XX:XX:XX:XX:XX
     * @param { PhyValue } phyValue - Physical channel type of the link.
     * @returns { Promise<void> } Promise that returns no value.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2901003 - The connection is not established.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    setPhy(deviceId: string, phyValue: PhyValue): Promise<void>;

    /**
     * Subscribes to characteristic read request events of the client. After receiving the event, the server needs to
     * call [sendResponse]{@link ble.GattServer.sendResponse} to send a response to the client. This API uses an
     * asynchronous callback to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { 'characteristicRead' } type - Event type. The value **characteristicRead** indicates a characteristic
     *     read request event.
     *     <br>This event is triggered when the server receives a characteristic read request from the client.
     * @param { Callback<CharacteristicReadRequest> } callback - Callback used to return the read request event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     */
    on(type: 'characteristicRead', callback: Callback<CharacteristicReadRequest>): void;

    /**
     * Subscribe characteristic read event.
     * After receiving this event, the server needs to call [sendResponse]{@link ble.GattServer.sendResponse} to send
     * a response to the client. This API uses an asynchronous callback to return the result.
     *
     * If the application uses the **ohos.permission.GET_BLUETOOTH_PEERS_MAC** permission, the address type of the
     * remote device is real. Otherwise, the address type of the remote device is virtual.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<CharacteristicReadRequest> } callback - Callback used to listen for the characteristic read
     *     event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @since 26.1.0 static
     */
    onCharacteristicRead(callback: Callback<CharacteristicReadRequest>): void;
    /**
     * Unsubscribes from characteristic read request events.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { 'characteristicRead' } type - Event type. The value **characteristicRead** indicates a characteristic
     *     read request event.
     * @param { Callback<CharacteristicReadRequest> } [callback] - Callback to unregister.
     *     <br>If this parameter is specified, it must be the same as the callback in
     *     [on('characteristicRead')]{@link ble.GattServer.on(type: 'characteristicRead', callback: Callback<CharacteristicReadRequest>)}.
     *     If this parameter is not specified, all callbacks corresponding to the event type are unsubscribed.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     */
    off(type: 'characteristicRead', callback?: Callback<CharacteristicReadRequest>): void;

    /**
     * Unsubscribe characteristic read event.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<CharacteristicReadRequest> } [callback] -
     *     Callback used to listen for the characteristic read event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @since 26.1.0 static
     */
    offCharacteristicRead(callback?: Callback<CharacteristicReadRequest>): void;

    /**
     * Subscribes to characteristic write request events of the client. After receiving such an event, the server
     * determines whether to call [sendResponse]{@link ble.GattServer.sendResponse} to send a response to the client
     * based on the **needRsp** in [CharacteristicWriteRequest]{@link ble.CharacteristicWriteRequest}.
     * This API uses an asynchronous callback to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { 'characteristicWrite' } type - Event type. The value **characteristicWrite** indicates a characteristic
     *     write request event.
     *     <br>This event is triggered when the server receives a characteristic write request from the client.
     * @param { Callback<CharacteristicWriteRequest> } callback - Callback used to return the write request event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     */
    on(type: 'characteristicWrite', callback: Callback<CharacteristicWriteRequest>): void;

    /**
     * Subscribe characteristic write event.
     * After receiving this event, the server determines whether to call [sendResponse]{@link ble.GattServer.sendResponse}
     * to send a response to the client based on the **needRsp** in
     * [CharacteristicWriteRequest]{@link ble.CharacteristicWriteRequest}.
     * This API uses an asynchronous callback to return the result.
     *
     * If the application uses the **ohos.permission.GET_BLUETOOTH_PEERS_MAC** permission, the address type of the
     * remote device is real. Otherwise, the address type of the remote device is virtual.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<CharacteristicWriteRequest> } callback - Callback used to listen for the characteristic write
     *     event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @since 26.1.0 static
     */
    onCharacteristicWrite(callback: Callback<CharacteristicWriteRequest>): void;
    /**
     * Unsubscribes from characteristic write request events.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { 'characteristicWrite' } type - Event type. The value **characteristicWrite** indicates a characteristic
     *     write request event.
     * @param { Callback<CharacteristicWriteRequest> } [callback] - Callback to unregister.
     *     <br>If this parameter is specified, it must be the same as the callback in
     *     [on('characteristicWrite')]{@link ble.GattServer.on(type: 'characteristicWrite', callback: Callback<CharacteristicWriteRequest>)}.
     *     If this parameter is not specified, all callbacks corresponding to the event type are unsubscribed.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     */
    off(type: 'characteristicWrite', callback?: Callback<CharacteristicWriteRequest>): void;
    /**
     * Unsubscribe characteristic write event.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<CharacteristicWriteRequest> } [callback]
     * Specifies the callback function notification for unsubscription.
     * If a parameter is transferred, the parameter must be set to
     * [onCharacteristicWrite]{@link ble.GattServer.onCharacteristicWrite(callback: Callback<CharacteristicWriteRequest>)}
     * The callback functions must be the same. If no parameter is transferred, all callback function notifications
     * corresponding to the type are unsubscribed from.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @since 26.1.0 static
     */
    offCharacteristicWrite(callback?: Callback<CharacteristicWriteRequest>): void;

    /**
     * Subscribes to descriptor read request events of the client. After receiving the event, the server needs to call
     * [sendResponse]{@link ble.GattServer.sendResponse} to send a response to the client.
     * This API uses an asynchronous callback to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { 'descriptorRead' } type - Event type. The value **descriptorRead** indicates a descriptor read request
     *     event.
     *     <br>This event is triggered when the server receives a descriptor read request from the client.
     * @param { Callback<DescriptorReadRequest> } callback - Callback used to return the read request event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     */
    on(type: 'descriptorRead', callback: Callback<DescriptorReadRequest>): void;

    /**
     * Subscribe descriptor read event. This API uses an asynchronous callback to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<DescriptorReadRequest> } callback - Callback used to listen for the descriptor read event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @since 26.1.0 static
     */
    onDescriptorRead(callback: Callback<DescriptorReadRequest>): void;
    /**
     * Unsubscribes from descriptor read request events.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { 'descriptorRead' } type - Event type. The value **descriptorRead** indicates a descriptor read request
     *     event.
     * @param { Callback<DescriptorReadRequest> } [callback] - Callback to unregister.
     *     <br>If this parameter is specified, it must be the same as the callback in
     *     [on('descriptorRead')]{@link ble.GattServer.on(type: 'descriptorRead', callback: Callback<DescriptorReadRequest>)}.
     *     If this parameter is not specified, all callbacks corresponding to the event type are unsubscribed.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     */
    off(type: 'descriptorRead', callback?: Callback<DescriptorReadRequest>): void;

    /**
     * Unsubscribe descriptor read event.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<DescriptorReadRequest> } [callback] - Callback used to listen for the descriptor read event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @since 26.1.0 static
     */
    offDescriptorRead(callback?: Callback<DescriptorReadRequest>): void;

    /**
     * Subscribes to descriptor write request events of the client. After receiving such an event, the server determines
     * whether to call [sendResponse]{@link ble.GattServer.sendResponse} to send a response to the client based on the
     * **needRsp** in [DescriptorWriteRequest]{@link ble.DescriptorWriteRequest}.
     * This API uses an asynchronous callback to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { 'descriptorWrite' } type - Event type. The value **descriptorWrite** indicates a descriptor write
     *     request event.
     *     <br>This event is triggered when the server receives a descriptor write request from the client.
     * @param { Callback<DescriptorWriteRequest> } callback - Callback used to return the write request event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     */
    on(type: 'descriptorWrite', callback: Callback<DescriptorWriteRequest>): void;

    /**
     * Subscribe descriptor write event. This API uses an asynchronous callback to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<DescriptorWriteRequest> } callback - Callback used to listen for the descriptor write event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @since 26.1.0 static
     */
    onDescriptorWrite(callback: Callback<DescriptorWriteRequest>): void;
    /**
     * Unsubscribes from descriptor write request events.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { 'descriptorWrite' } type - Event type. The value **descriptorWrite** indicates a descriptor write
     *     request event.
     * @param { Callback<DescriptorWriteRequest> } [callback] - Callback to unregister.
     *     <br>If this parameter is specified, it must be the same as the callback in
     *     [on('descriptorWrite')]{@link ble.GattServer.on(type: 'descriptorWrite', callback: Callback<DescriptorWriteRequest>)}.
     *     If this parameter is not specified, all callbacks corresponding to the event type are unsubscribed.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     */
    off(type: 'descriptorWrite', callback?: Callback<DescriptorWriteRequest>): void;

    /**
     * Unsubscribe descriptor write event.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<DescriptorWriteRequest> } [callback] - Callback used to listen for the descriptor write event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @since 26.1.0 static
     */
    offDescriptorWrite(callback?: Callback<DescriptorWriteRequest>): void;

    /**
     * Subscribes to GATT profile connection state change events on the server. This API uses an asynchronous callback
     * to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { 'connectionStateChange' } type - Event type. The value **connectionStateChange** indicates a connection
     *     state change event.
     *     <br>This event is triggered when the GATT connection state changes.
     *     <br>For example, the connection status may change when a connection request or disconnection request is
     *     received.
     * @param { Callback<BLEConnectionChangeState> } callback - Callback used to return the GATT connection state change
     *     event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     */
    on(type: 'connectionStateChange', callback: Callback<BLEConnectionChangeState>): void;

    /**
     * Subscribe server connection state changed event. This API uses an asynchronous callback to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<BLEConnectionChangeState> } callback -
     *     Callback used to listen for the connection state changed event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @since 26.1.0 static
     */
    onConnectionStateChange(callback: Callback<BLEConnectionChangeState>): void;
    /**
     * Unsubscribes from GATT profile connection state change events on the server.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { 'connectionStateChange' } type - Event type. The value **connectionStateChange** indicates a connection
     *     state change event.
     * @param { Callback<BLEConnectionChangeState> } [callback] - Callback to unregister.
     *     <br>If this parameter is specified, it must be the same as the callback in
     *     [on('connectionStateChange')]{@link @ohos.bluetooth.ble:ble.GattServer.on(type: 'connectionStateChange', callback: Callback<BLEConnectionChangeState>)}.
     *     If this parameter is not specified, all callbacks corresponding to the event type are unsubscribed.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     */
    off(type: 'connectionStateChange', callback?: Callback<BLEConnectionChangeState>): void;

    /**
     * Unsubscribe server connection state changed event.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<BLEConnectionChangeState> } [callback]
     *     <br>- Callback used to listen for the connection state changed event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @since 26.1.0 static
     */
    offConnectionStateChange(callback?: Callback<BLEConnectionChangeState>): void;

    /**
     * Subscribes to MTU change events on the server. This API uses an asynchronous callback to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { 'BLEMtuChange' } type - Event type. The value **BLEMtuChange** indicates an MTU change event.
     *     <br>This event is triggered when the client initiates an MTU negotiation request.
     * @param { Callback<int> } callback - Callback used to return the negotiated MTU, in bytes.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @since 10 dynamic
     */
    on(type: 'BLEMtuChange', callback: Callback<int>): void;

    /**
     * Subscribe mtu changed event. This API uses an asynchronous callback to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<int> } callback - Callback used to listen for the mtu changed event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @since 26.1.0 static
     */
    onBLEMtuChange(callback: Callback<int>): void;

    /**
     * Unsubscribes from MTU change events on the server.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { 'BLEMtuChange' } type - Event type. The value **BLEMtuChange** indicates an MTU change event.
     * @param { Callback<int> } [callback] - Callback to unregister.
     *     <br>If this parameter is specified, it must be the same as the callback in
     *     [on('BLEMtuChange')]{@link @ohos.bluetooth.ble:ble.GattServer.on(type: 'BLEMtuChange', callback: Callback<int>)}. If this
     *     parameter is not specified, all callbacks corresponding to the event type are unsubscribed.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @since 10 dynamic
     */
    off(type: 'BLEMtuChange', callback?: Callback<int>): void;

    /**
     * Unsubscribe mtu changed event.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<int> } [callback] - Callback used to listen for the mtu changed event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @since 26.1.0 static
     */
    offBLEMtuChange(callback?: Callback<int>): void;

    /**
     * Subscribes to physical channel type change events. This API uses an asynchronous callback to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<PhyValue> } callback - Callback used to return the latest physical channel type.
     *     <br>If such events are subscribed to, after the server calls [setPhy]{@link @ohos.bluetooth.ble:ble.GattServer.setPhy} or the
     *     device changes the current physical channel type, the callback containing the latest physical channel type
     *     will be received.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    onBlePhyUpdate(callback: Callback<PhyValue>): void;

    /**
     * Unsubscribes from physical channel type change events.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<PhyValue> } [callback] - Callback to unregister. If this parameter is specified, it must be the
     *     same as the callback in [onBlePhyUpdate]{@link @ohos.bluetooth.ble:ble.GattServer.onBlePhyUpdate(callback: Callback<PhyValue>)}.
     *     <br>If this parameter is not specified, all callbacks corresponding to the event type are unsubscribed.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    offBlePhyUpdate(callback?: Callback<PhyValue>): void;

    /**
     * Subscribe to the GATT flow control congestion state changed event.
     * This API uses an asynchronous callback to return the result.
     *
     * The callback is invoked when a GATT connection of this device enters or exits the congestion state.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<CongestionChangeState> } callback - Callback used to listen for the congestion state
     *     changed event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    onCongestionChange(callback: Callback<CongestionChangeState>): void;

    /**
     * Unsubscribe from the GATT flow control congestion state changed event.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<CongestionChangeState> } [callback] - Callback used to listen for the congestion state
     *     changed event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    offCongestionChange(callback?: Callback<CongestionChangeState>): void;
  }

  /**
   * Represents a GATT client class. It provides APIs for connecting to and transmitting data with the server.
   *
   * <br>- Before using the APIs of this class, you need to call [createGattClientDevice]{@link ble.createGattClientDevice}
   * to construct a GATT client instance.
   * <br>- You can create multiple instances of this class to manage multiple GATT connections.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  interface GattClientDevice {
    /**
     * Initiates a GATT connection to the server.
     *
     * <br>- The address of the peer device has been specified by the **deviceId** in
     * [createGattClientDevice]{@link ble.createGattClientDevice}.
     * <br>- The client can use
     * [on('BLEConnectionStateChange')]{@link ble.GattClientDevice.on(type: 'BLEConnectionStateChange', callback: Callback<BLEConnectionChangeState>)}
     * to subscribe to connection state change events and check whether the connection is successful.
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
    connect(): void;

    /**
     * Disconnects the GATT connection from the server.
     *
     * <br>- The client can use
     * [on('BLEConnectionStateChange')]{@link ble.GattClientDevice.on(type: 'BLEConnectionStateChange', callback: Callback<BLEConnectionChangeState>)}
     * to subscribe to connection state change events and check whether the disconnection is successful.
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
    disconnect(): void;

    /**
     * Closes a client instance. The instance created by calling [GattClientDevice]{@link ble.GattClientDevice} is
     * unavailable after being closed.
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
    close(): void;

    /**
     * Obtains the device name of the server. This API uses an asynchronous callback to return the result.
     *
     * You can call this API only after the GATT profile is connected by calling
     * [connect]{@link @ohos.bluetooth.ble:ble.GattClientDevice.connect}.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { AsyncCallback<string> } callback - Callback used to return the result. If the operation is successful,
     *     **err** is **undefined**, and **data** is the device name of the server. Otherwise, **err** is an error object.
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
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    getDeviceName(callback: AsyncCallback<string>): void;

    /**
     * Obtains the device name of the server. This API uses a promise to return the result.
     *
     * You can call this API only after the GATT profile is connected by calling
     * [connect]{@link @ohos.bluetooth.ble:ble.GattClientDevice.connect}.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @returns { Promise<string> } Promise used to return the device name.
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
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    getDeviceName(): Promise<string>;

    /**
     * Obtains the list of services supported by the server. This API uses an asynchronous callback to return the
     * result.
     *
     * <br>- You can call this API only after the GATT profile is connected by calling
     * [connect]{@link @ohos.bluetooth.ble:ble.GattClientDevice.connect}.
     * <br>- Before invoking characteristic or descriptor read and write APIs, call this API to obtain the services
     * supported by the server and ensure that the services include the characteristics or descriptors to be operated.
     * The related APIs include:
     * - [readCharacteristicValue]{@link ble.GattClientDevice.readCharacteristicValue(characteristic: BLECharacteristic, callback: AsyncCallback<BLECharacteristic>)}
     * - [readDescriptorValue]{@link ble.GattClientDevice.readDescriptorValue(descriptor: BLEDescriptor, callback: AsyncCallback<BLEDescriptor>)}
     * - [writeCharacteristicValue]{@link ble.GattClientDevice.writeCharacteristicValue( characteristic: BLECharacteristic, writeType: GattWriteType, callback: AsyncCallback<void> )}
     * - [writeDescriptorValue]{@link ble.GattClientDevice.writeDescriptorValue(descriptor: BLEDescriptor, callback: AsyncCallback<void>)}
     * - [setCharacteristicChangeNotification]{@link ble.GattClientDevice.setCharacteristicChangeNotification( characteristic: BLECharacteristic, enable: boolean, callback: AsyncCallback<void> )}
     * - [setCharacteristicChangeIndication]{@link ble.GattClientDevice.setCharacteristicChangeIndication( characteristic: BLECharacteristic, enable: boolean, callback: AsyncCallback<void> )}
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { AsyncCallback<Array<GattService>> } callback - Callback used to return the result. If the operation is
     *     successful, **err** is **undefined**, and **data** is the list of services supported by the server. Otherwise, **err** is an error object.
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
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 26.1.0 static
     */
    getServices(callback: AsyncCallback<Array<GattService>>): void;

    /**
     * Obtains the list of services supported by the server. This API uses a promise to return the result.
     *
     * You can call this API only after the GATT profile is connected by calling
     * [connect]{@link @ohos.bluetooth.ble:ble.GattClientDevice.connect}.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @returns { Promise<Array<GattService>> } Promise used to return the list of services supported by the server.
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
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 26.1.0 static
     */
    getServices(): Promise<Array<GattService>>;

    /**
     * Reads the value of the specified characteristic. This API uses an asynchronous callback to return the result.
     *
     * <br>- You need to call
     * [getServices]{@link @ohos.bluetooth.ble:ble.GattClientDevice.getServices(callback: AsyncCallback<Array<GattService>>)} to obtain all
     * services supported by the server, and ensure that the UUID of the specified characteristic is included.
     * Otherwise, the read operation will fail.
     * <br>- You can call the following APIs only after receiving an asynchronous callback:
     * [readCharacteristicValue]{@link ble.GattClientDevice.readCharacteristicValue(characteristic: BLECharacteristic, callback: AsyncCallback<BLECharacteristic>)},
     *
     * [readDescriptorValue]{@link ble.GattClientDevice.readDescriptorValue(descriptor: BLEDescriptor, callback: AsyncCallback<BLEDescriptor>)},
     *
     * [writeCharacteristicValue]{@link ble.GattClientDevice.writeCharacteristicValue( characteristic: BLECharacteristic, writeType: GattWriteType, callback: AsyncCallback<void> )},
     *
     * [writeDescriptorValue]{@link ble.GattClientDevice.writeDescriptorValue(descriptor: BLEDescriptor, callback: AsyncCallback<void>)},
     *
     * [setCharacteristicChangeNotification]{@link ble.GattClientDevice.setCharacteristicChangeNotification( characteristic: BLECharacteristic, enable: boolean, callback: AsyncCallback<void> )},
     * and
     * [setCharacteristicChangeIndication]{@link ble.GattClientDevice.setCharacteristicChangeIndication( characteristic: BLECharacteristic, enable: boolean, callback: AsyncCallback<void> )}.
     * <br>- During characteristic reading, ensure that the **serviceUuid** and **characteristicUuid** in
     * **[BLECharacteristic]{@link ble.BLECharacteristic}** are correct. The data length of **characteristicValue** can
     * be customized, which does not affect the actually read characteristic value.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { BLECharacteristic } characteristic - Characteristic to read.
     * @param { AsyncCallback<BLECharacteristic> } callback - Callback used to return the result. If the operation is
     *     successful, **err** is **undefined**, and **data** is the characteristic object containing the read data.
     *     Otherwise, **err** is an error object.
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
     * @throws { BusinessError } 2900011 - The operation is busy. The last operation is not complete. [since 20]
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2901000 - Read forbidden.
     * @throws { BusinessError } 2901003 - The connection is not established. [since 20]
     * @throws { BusinessError } 2901004 - The connection is congested. [since 20]
     * @throws { BusinessError } 2901005 - The connection is not encrypted. [since 20]
     * @throws { BusinessError } 2901006 - The connection is not authenticated. [since 20]
     * @throws { BusinessError } 2901007 - The connection is not authorized. [since 20]
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 26.1.0 static
     */
    readCharacteristicValue(characteristic: BLECharacteristic, callback: AsyncCallback<BLECharacteristic>): void;

    /**
     * Reads the value of the specified characteristic. This API uses a promise to return the result.
     *
     * <br>- You need to call
     * [getServices]{@link @ohos.bluetooth.ble:ble.GattClientDevice.getServices(callback: AsyncCallback<Array<GattService>>)} to obtain all
     * services supported by the server, and ensure that the UUID of the specified characteristic is included.
     * Otherwise, the read operation will fail.
     * <br>- You can call the following APIs only after receiving an asynchronous callback:
     * [readCharacteristicValue]{@link ble.GattClientDevice.readCharacteristicValue(characteristic: BLECharacteristic, callback: AsyncCallback<BLECharacteristic>)},
     *
     * [readDescriptorValue]{@link ble.GattClientDevice.readDescriptorValue(descriptor: BLEDescriptor, callback: AsyncCallback<BLEDescriptor>)},
     *
     * [writeCharacteristicValue]{@link ble.GattClientDevice.writeCharacteristicValue( characteristic: BLECharacteristic, writeType: GattWriteType, callback: AsyncCallback<void> )},
     *
     * [writeDescriptorValue]{@link ble.GattClientDevice.writeDescriptorValue(descriptor: BLEDescriptor, callback: AsyncCallback<void>)},
     *
     * [setCharacteristicChangeNotification]{@link ble.GattClientDevice.setCharacteristicChangeNotification( characteristic: BLECharacteristic, enable: boolean, callback: AsyncCallback<void> )},
     * and
     * [setCharacteristicChangeIndication]{@link ble.GattClientDevice.setCharacteristicChangeIndication( characteristic: BLECharacteristic, enable: boolean, callback: AsyncCallback<void> )}.
     * <br>- During characteristic reading, ensure that the **serviceUuid** and **characteristicUuid** in
     * **[BLECharacteristic]{@link ble.BLECharacteristic}** are correct. The data length of **characteristicValue** can
     * be customized, which does not affect the actually read characteristic value.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { BLECharacteristic } characteristic - Characteristic to read.
     * @returns { Promise<BLECharacteristic> } Promise used to return the characteristic object containing the read
     *     data.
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
     * @throws { BusinessError } 2900011 - The operation is busy. The last operation is not complete. [since 20]
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2901000 - Read forbidden.
     * @throws { BusinessError } 2901003 - The connection is not established. [since 20]
     * @throws { BusinessError } 2901004 - The connection is congested. [since 20]
     * @throws { BusinessError } 2901005 - The connection is not encrypted. [since 20]
     * @throws { BusinessError } 2901006 - The connection is not authenticated. [since 20]
     * @throws { BusinessError } 2901007 - The connection is not authorized. [since 20]
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    readCharacteristicValue(characteristic: BLECharacteristic): Promise<BLECharacteristic>;

    /**
     * Reads data from the specified descriptor. This API uses an asynchronous callback to return the result.
     *
     * <br>- You need to call
     * [getServices]{@link @ohos.bluetooth.ble:ble.GattClientDevice.getServices(callback: AsyncCallback<Array<GattService>>)} to obtain all
     * services supported by the server, and ensure that the UUID of the specified descriptor is included. Otherwise,
     * the read operation will fail.
     * <br>- You can call the following APIs only after receiving an asynchronous callback:
     * [readCharacteristicValue]{@link ble.GattClientDevice.readCharacteristicValue(characteristic: BLECharacteristic, callback: AsyncCallback<BLECharacteristic>)},
     *
     * [readDescriptorValue]{@link ble.GattClientDevice.readDescriptorValue(descriptor: BLEDescriptor, callback: AsyncCallback<BLEDescriptor>)},
     *
     * [writeCharacteristicValue]{@link ble.GattClientDevice.writeCharacteristicValue( characteristic: BLECharacteristic, writeType: GattWriteType, callback: AsyncCallback<void> )},
     *
     * [writeDescriptorValue]{@link ble.GattClientDevice.writeDescriptorValue(descriptor: BLEDescriptor, callback: AsyncCallback<void>)},
     *
     * [setCharacteristicChangeNotification]{@link ble.GattClientDevice.setCharacteristicChangeNotification( characteristic: BLECharacteristic, enable: boolean, callback: AsyncCallback<void> )},
     * and
     * [setCharacteristicChangeIndication]{@link ble.GattClientDevice.setCharacteristicChangeIndication( characteristic: BLECharacteristic, enable: boolean, callback: AsyncCallback<void> )}.
     * <br>- During descriptor reading, ensure that the **serviceUuid**, **characteristicUuid**, and **descriptorUuid** of
     * **[BLEDescriptor]{@link ble.BLEDescriptor}** are correct. The data length of **descriptorValue** can be
     * customized, which does not affect the actually read descriptor value.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { BLEDescriptor } descriptor - Descriptor to read.
     * @param { AsyncCallback<BLEDescriptor> } callback - Callback used to return the result. If the operation is
     *     successful, **err** is **undefined**, and **data** is the descriptor object containing the read data.
     *     Otherwise, **err** is an error object.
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
     * @throws { BusinessError } 2900011 - The operation is busy. The last operation is not complete. [since 20]
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2901000 - Read forbidden.
     * @throws { BusinessError } 2901003 - The connection is not established. [since 20]
     * @throws { BusinessError } 2901004 - The connection is congested. [since 20]
     * @throws { BusinessError } 2901005 - The connection is not encrypted. [since 20]
     * @throws { BusinessError } 2901006 - The connection is not authenticated. [since 20]
     * @throws { BusinessError } 2901007 - The connection is not authorized. [since 20]
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    readDescriptorValue(descriptor: BLEDescriptor, callback: AsyncCallback<BLEDescriptor>): void;

    /**
     * Reads data from the specified descriptor. This API uses a promise to return the result.
     *
     * <br>- You need to call
     * [getServices]{@link @ohos.bluetooth.ble:ble.GattClientDevice.getServices(callback: AsyncCallback<Array<GattService>>)} to obtain all
     * services supported by the server, and ensure that the UUID of the specified descriptor is included. Otherwise,
     * the read operation will fail.
     * <br>- You can call the following APIs only after receiving an asynchronous callback:
     * [readCharacteristicValue]{@link ble.GattClientDevice.readCharacteristicValue(characteristic: BLECharacteristic, callback: AsyncCallback<BLECharacteristic>)},
     *
     * [readDescriptorValue]{@link ble.GattClientDevice.readDescriptorValue(descriptor: BLEDescriptor, callback: AsyncCallback<BLEDescriptor>)},
     *
     * [writeCharacteristicValue]{@link ble.GattClientDevice.writeCharacteristicValue( characteristic: BLECharacteristic, writeType: GattWriteType, callback: AsyncCallback<void> )},
     *
     * [writeDescriptorValue]{@link ble.GattClientDevice.writeDescriptorValue(descriptor: BLEDescriptor, callback: AsyncCallback<void>)},
     *
     * [setCharacteristicChangeNotification]{@link ble.GattClientDevice.setCharacteristicChangeNotification( characteristic: BLECharacteristic, enable: boolean, callback: AsyncCallback<void> )},
     * and
     * [setCharacteristicChangeIndication]{@link ble.GattClientDevice.setCharacteristicChangeIndication( characteristic: BLECharacteristic, enable: boolean, callback: AsyncCallback<void> )}.
     * <br>- During descriptor reading, ensure that the **serviceUuid**, **characteristicUuid**, and **descriptorUuid** of
     * **[BLEDescriptor]{@link ble.BLEDescriptor}** are correct. The data length of **descriptorValue** can be
     * customized, which does not affect the actually read descriptor value.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { BLEDescriptor } descriptor - Descriptor to read.
     * @returns { Promise<BLEDescriptor> } Promise used to return the descriptor object containing the read data.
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
     * @throws { BusinessError } 2900011 - The operation is busy. The last operation is not complete. [since 20]
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2901000 - Read forbidden.
     * @throws { BusinessError } 2901003 - The connection is not established. [since 20]
     * @throws { BusinessError } 2901004 - The connection is congested. [since 20]
     * @throws { BusinessError } 2901005 - The connection is not encrypted. [since 20]
     * @throws { BusinessError } 2901006 - The connection is not authenticated. [since 20]
     * @throws { BusinessError } 2901007 - The connection is not authorized. [since 20]
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    readDescriptorValue(descriptor: BLEDescriptor): Promise<BLEDescriptor>;

    /**
     * Writes a value to the specified characteristic. This API uses an asynchronous callback to return the result.
     *
     * <br>- You need to call
     * [getServices]{@link @ohos.bluetooth.ble:ble.GattClientDevice.getServices(callback: AsyncCallback<Array<GattService>>)} to obtain all
     * services supported by the server, and ensure that the UUID of the specified characteristic is included.
     * Otherwise, the write operation will fail.
     * <br>- You can call the following APIs only after receiving an asynchronous callback:
     * [readCharacteristicValue]{@link ble.GattClientDevice.readCharacteristicValue(characteristic: BLECharacteristic, callback: AsyncCallback<BLECharacteristic>)},
     *
     * [readDescriptorValue]{@link ble.GattClientDevice.readDescriptorValue(descriptor: BLEDescriptor, callback: AsyncCallback<BLEDescriptor>)},
     *
     * [writeCharacteristicValue]{@link ble.GattClientDevice.writeCharacteristicValue( characteristic: BLECharacteristic, writeType: GattWriteType, callback: AsyncCallback<void> )},
     *
     * [writeDescriptorValue]{@link ble.GattClientDevice.writeDescriptorValue(descriptor: BLEDescriptor, callback: AsyncCallback<void>)},
     *
     * [setCharacteristicChangeNotification]{@link ble.GattClientDevice.setCharacteristicChangeNotification( characteristic: BLECharacteristic, enable: boolean, callback: AsyncCallback<void> )},
     * and
     * [setCharacteristicChangeIndication]{@link ble.GattClientDevice.setCharacteristicChangeIndication( characteristic: BLECharacteristic, enable: boolean, callback: AsyncCallback<void> )}.
     * <br>- The length of the characteristic data that can be written by an application at a time is limited to (MTU – 3)
     * bytes. You can call the [setBLEMtuSize]{@link ble.GattClientDevice.setBLEMtuSize} API to specify the MTU size as
     * required, and then change the length of the characteristic data that can be written by an application at a time.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { BLECharacteristic } characteristic - Characteristic to write.
     * @param { GattWriteType } writeType - Write mode.
     * @param { AsyncCallback<void> } callback - Callback used to return the result. If the write operation is
     *     successful, **err** is **undefined**. Otherwise, **err** is an error object.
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
     * @throws { BusinessError } 2900011 - The operation is busy. The last operation is not complete. [since 20]
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2901001 - Write forbidden.
     * @throws { BusinessError } 2901003 - The connection is not established. [since 20]
     * @throws { BusinessError } 2901004 - The connection is congested. [since 20]
     * @throws { BusinessError } 2901005 - The connection is not encrypted. [since 20]
     * @throws { BusinessError } 2901006 - The connection is not authenticated. [since 20]
     * @throws { BusinessError } 2901007 - The connection is not authorized. [since 20]
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 26.1.0 static
     */
    writeCharacteristicValue(
      characteristic: BLECharacteristic,
      writeType: GattWriteType,
      callback: AsyncCallback<void>
    ): void;

    /**
     * Writes a value to the specified characteristic. This API uses a promise to return the result.
     *
     * <br>- You need to call
     * [getServices]{@link @ohos.bluetooth.ble:ble.GattClientDevice.getServices(callback: AsyncCallback<Array<GattService>>)} to obtain all
     * services supported by the server, and ensure that the UUID of the specified characteristic is included.
     * Otherwise, the write operation will fail.
     * <br>- You can call the following APIs only after receiving an asynchronous callback:
     * [readCharacteristicValue]{@link ble.GattClientDevice.readCharacteristicValue(characteristic: BLECharacteristic, callback: AsyncCallback<BLECharacteristic>)},
     *
     * [readDescriptorValue]{@link ble.GattClientDevice.readDescriptorValue(descriptor: BLEDescriptor, callback: AsyncCallback<BLEDescriptor>)},
     *
     * [writeCharacteristicValue]{@link ble.GattClientDevice.writeCharacteristicValue( characteristic: BLECharacteristic, writeType: GattWriteType, callback: AsyncCallback<void> )},
     *
     * [writeDescriptorValue]{@link ble.GattClientDevice.writeDescriptorValue(descriptor: BLEDescriptor, callback: AsyncCallback<void>)},
     *
     * [setCharacteristicChangeNotification]{@link ble.GattClientDevice.setCharacteristicChangeNotification( characteristic: BLECharacteristic, enable: boolean, callback: AsyncCallback<void> )},
     * and
     * [setCharacteristicChangeIndication]{@link ble.GattClientDevice.setCharacteristicChangeIndication( characteristic: BLECharacteristic, enable: boolean, callback: AsyncCallback<void> )}.
     * <br>- The length of the characteristic data that can be written by an application at a time is limited to (MTU – 3)
     * bytes. You can call the [setBLEMtuSize]{@link ble.GattClientDevice.setBLEMtuSize} API to specify the MTU size as
     * required, and then change the length of the characteristic data that can be written by an application at a time.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { BLECharacteristic } characteristic - Characteristic to write.
     * @param { GattWriteType } writeType - Write mode.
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
     * @throws { BusinessError } 2900011 - The operation is busy. The last operation is not complete. [since 20]
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2901001 - Write forbidden.
     * @throws { BusinessError } 2901003 - The connection is not established. [since 20]
     * @throws { BusinessError } 2901004 - The connection is congested. [since 20]
     * @throws { BusinessError } 2901005 - The connection is not encrypted. [since 20]
     * @throws { BusinessError } 2901006 - The connection is not authenticated. [since 20]
     * @throws { BusinessError } 2901007 - The connection is not authorized. [since 20]
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 26.1.0 static
     */
    writeCharacteristicValue(characteristic: BLECharacteristic, writeType: GattWriteType): Promise<void>;

    /**
     * Writes the characteristic of a BLE peripheral device. This API uses a promise to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { BLECharacteristic } characteristic - Indicates the characteristic to write.
     * @param { GattWriteType } writeType - Write type of the characteristic.
     * @param { boolean } isCongestionReportEnabled - Whether to report the congestion state of the connection
     *     through the result of this call.
     *     The value {@code true} indicates that report is enabled. If the connection is congested when this
     *     method is called, the API fails with error code 2901004 and the data is not sent.
     *     And the value {@code false} indicates that report is disabled.
     * @returns { Promise<void> } Promise that returns no value.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900011 - The operation is busy. The last operation is not complete.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2901001 - Write forbidden.
     * @throws { BusinessError } 2901003 - The connection is not established.
     * @throws { BusinessError } 2901004 - The connection is congested.
     * @throws { BusinessError } 2901005 - The connection is not encrypted.
     * @throws { BusinessError } 2901006 - The connection is not authenticated.
     * @throws { BusinessError } 2901007 - The connection is not authorized.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 26.1.0 dynamic&static
     */
    writeCharacteristicValue(
      characteristic: BLECharacteristic,
      writeType: GattWriteType,
      isCongestionReportEnabled: boolean
    ): Promise<void>;

    /**
     * Writes a value to the specified characteristic. This API uses a promise to return the result.
     *
     * <br>- Unlike the
     * [writeCharacteristicValue]{@link ble.GattClientDevice.writeCharacteristicValue( characteristic: BLECharacteristic, writeType: GattWriteType, callback: AsyncCallback<void> )}
     * API, this API supports the function of returning responses from the server. After the characteristic value is
     * written, the caller can obtain the timestamp and other information of the response message received by the local
     * end from the server.
     * <br>- This API supports only the write mode where writeType is set to [WRITE]{@link ble.GattWriteType} to obtain the
     * response information from the server.
     * <br>- You need to call
     * [getServices]{@link @ohos.bluetooth.ble:ble.GattClientDevice.getServices(callback: AsyncCallback<Array<GattService>>)} to obtain all
     * capabilities supported by the server, and the specified input parameter characteristic value UUID must be
     * included in these capabilities. Otherwise, the write operation fails.
     * <br>- You can call the following APIs only after receiving an asynchronous callback:
     * [readCharacteristicValue]{@link ble.GattClientDevice.readCharacteristicValue(characteristic: BLECharacteristic, callback: AsyncCallback<BLECharacteristic>)},
     *
     * [readDescriptorValue]{@link ble.GattClientDevice.readDescriptorValue(descriptor: BLEDescriptor, callback: AsyncCallback<BLEDescriptor>)},
     *
     * [writeCharacteristicValue]{@link ble.GattClientDevice.writeCharacteristicValue( characteristic: BLECharacteristic, writeType: GattWriteType, callback: AsyncCallback<void> )},
     *
     * [writeDescriptorValue]{@link ble.GattClientDevice.writeDescriptorValue(descriptor: BLEDescriptor, callback: AsyncCallback<void>)},
     *
     * [setCharacteristicChangeNotification]{@link ble.GattClientDevice.setCharacteristicChangeNotification( characteristic: BLECharacteristic, enable: boolean, callback: AsyncCallback<void> )},
     * and
     * [setCharacteristicChangeIndication]{@link ble.GattClientDevice.setCharacteristicChangeIndication( characteristic: BLECharacteristic, enable: boolean, callback: AsyncCallback<void> )}.
     * <br>- The length of the characteristic data that can be written by an application at a time is limited to (MTU-3)
     * bytes. The caller can specify the MTU size by calling [setBLEMtuSize]{@link ble.GattClientDevice.setBLEMtuSize}
     * as required to change the length of the characteristic data that can be written at a time.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { BLECharacteristic } characteristic - Characteristic to write. The length of data that can be written at
     *     a time is (MTU – 3) bytes, which can be adjusted by calling **setBLEMTUSize**.
     * @param { GattWriteType } writeType - Write type. Currently, only the **WRITE** type is supported.
     * @returns { Promise<GattRspContext> } Promise used to return the **GattRspContext** object.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900011 - The operation is busy. The last operation is not complete.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2901001 - Write forbidden.
     * @throws { BusinessError } 2901003 - The connection is not established.
     * @throws { BusinessError } 2901004 - The connection is congested.
     * @throws { BusinessError } 2901005 - The connection is not encrypted.
     * @throws { BusinessError } 2901006 - The connection is not authenticated.
     * @throws { BusinessError } 2901007 - The connection is not authorized.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    writeCharacteristicValueWithContext(
      characteristic: BLECharacteristic, writeType: GattWriteType): Promise<GattRspContext>;

    /**
     * Writes data to the specified descriptor. This API uses an asynchronous callback to return the result.
     *
     * <br>- You need to call
     * [getServices]{@link @ohos.bluetooth.ble:ble.GattClientDevice.getServices(callback: AsyncCallback<Array<GattService>>)} to obtain all
     * services supported by the server, and ensure that the UUID of the specified descriptor is included. Otherwise,
     * the write operation will fail.
     * <br>- You can call the following APIs only after receiving an asynchronous callback:
     * [readCharacteristicValue]{@link ble.GattClientDevice.readCharacteristicValue(characteristic: BLECharacteristic, callback: AsyncCallback<BLECharacteristic>)},
     *
     * [readDescriptorValue]{@link ble.GattClientDevice.readDescriptorValue(descriptor: BLEDescriptor, callback: AsyncCallback<BLEDescriptor>)},
     *
     * [writeCharacteristicValue]{@link ble.GattClientDevice.writeCharacteristicValue( characteristic: BLECharacteristic, writeType: GattWriteType, callback: AsyncCallback<void> )},
     *
     * [writeDescriptorValue]{@link ble.GattClientDevice.writeDescriptorValue(descriptor: BLEDescriptor, callback: AsyncCallback<void>)},
     *
     * [setCharacteristicChangeNotification]{@link ble.GattClientDevice.setCharacteristicChangeNotification( characteristic: BLECharacteristic, enable: boolean, callback: AsyncCallback<void> )},
     * and
     * [setCharacteristicChangeIndication]{@link ble.GattClientDevice.setCharacteristicChangeIndication( characteristic: BLECharacteristic, enable: boolean, callback: AsyncCallback<void> )}.
     * <br>- The length of the descriptor data that can be written by an application at a time is limited to (MTU – 3)
     * bytes. You can call the [setBLEMtuSize]{@link ble.GattClientDevice.setBLEMtuSize} API to specify the MTU size as
     * required, and then change the length of the descriptor that can be written by an application at a time.
     * <br>- The Client Characteristic Configuration descriptor (UUID: 00002902-0000-1000-8000-00805f9b34fb) and Server
     * Characteristic Configuration descriptor (UUID: 00002903-0000-1000-8000-00805f9b34fb) are exceptional cases. As
     * per the Bluetooth standard, their data length is 2 bytes, and therefore the length of the content to be written
     * must be set to 2 bytes.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { BLEDescriptor } descriptor - Descriptor to write.
     * @param { AsyncCallback<void> } callback - Callback used to return the result. If the write operation is
     *     successful, **err** is **undefined**. Otherwise, **err** is an error object.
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
     * @throws { BusinessError } 2900011 - The operation is busy. The last operation is not complete. [since 20]
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2901001 - Write forbidden.
     * @throws { BusinessError } 2901003 - The connection is not established. [since 20]
     * @throws { BusinessError } 2901004 - The connection is congested. [since 20]
     * @throws { BusinessError } 2901005 - The connection is not encrypted. [since 20]
     * @throws { BusinessError } 2901006 - The connection is not authenticated. [since 20]
     * @throws { BusinessError } 2901007 - The connection is not authorized. [since 20]
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 26.1.0 static
     */
    writeDescriptorValue(descriptor: BLEDescriptor, callback: AsyncCallback<void>): void;

    /**
     * Writes data to the specified descriptor. This API uses a promise to return the result.
     *
     * <br>- You need to call
     * [getServices]{@link @ohos.bluetooth.ble:ble.GattClientDevice.getServices(callback: AsyncCallback<Array<GattService>>)} to obtain all
     * services supported by the server, and ensure that the UUID of the specified descriptor is included. Otherwise,
     * the write operation will fail.
     * <br>- You can call the following APIs only after receiving an asynchronous callback:
     * [readCharacteristicValue]{@link ble.GattClientDevice.readCharacteristicValue(characteristic: BLECharacteristic, callback: AsyncCallback<BLECharacteristic>)},
     *
     * [readDescriptorValue]{@link ble.GattClientDevice.readDescriptorValue(descriptor: BLEDescriptor, callback: AsyncCallback<BLEDescriptor>)},
     *
     * [writeCharacteristicValue]{@link ble.GattClientDevice.writeCharacteristicValue( characteristic: BLECharacteristic, writeType: GattWriteType, callback: AsyncCallback<void> )},
     *
     * [writeDescriptorValue]{@link ble.GattClientDevice.writeDescriptorValue(descriptor: BLEDescriptor, callback: AsyncCallback<void>)},
     *
     * [setCharacteristicChangeNotification]{@link ble.GattClientDevice.setCharacteristicChangeNotification( characteristic: BLECharacteristic, enable: boolean, callback: AsyncCallback<void> )},
     * and
     * [setCharacteristicChangeIndication]{@link ble.GattClientDevice.setCharacteristicChangeIndication( characteristic: BLECharacteristic, enable: boolean, callback: AsyncCallback<void> )}.
     * <br>- The length of the descriptor data that can be written by an application at a time is limited to (MTU – 3)
     * bytes. You can call the [setBLEMtuSize]{@link ble.GattClientDevice.setBLEMtuSize} API to specify the MTU size as
     * required, and then change the length of the descriptor that can be written by an application at a time.
     * <br>- The Client Characteristic Configuration descriptor (UUID: 00002902-0000-1000-8000-00805f9b34fb) and Server
     * Characteristic Configuration descriptor (UUID: 00002903-0000-1000-8000-00805f9b34fb) are exceptional cases. As
     * per the Bluetooth standard, their data length is 2 bytes, and therefore the length of the content to be written
     * must be set to 2 bytes.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { BLEDescriptor } descriptor - Descriptor to write.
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
     * @throws { BusinessError } 2900011 - The operation is busy. The last operation is not complete. [since 20]
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2901001 - Write forbidden.
     * @throws { BusinessError } 2901003 - The connection is not established. [since 20]
     * @throws { BusinessError } 2901004 - The connection is congested. [since 20]
     * @throws { BusinessError } 2901005 - The connection is not encrypted. [since 20]
     * @throws { BusinessError } 2901006 - The connection is not authenticated. [since 20]
     * @throws { BusinessError } 2901007 - The connection is not authorized. [since 20]
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 26.1.0 static
     */
    writeDescriptorValue(descriptor: BLEDescriptor): Promise<void>;

    /**
     * Obtains the RSSI of a GATT connection. This API uses an asynchronous callback to return the result.
     *
     * <br>- You can call this API only after the GATT profile is connected by calling
     * [connect]{@link @ohos.bluetooth.ble:ble.GattClientDevice.connect}.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { AsyncCallback<int> } callback - Callback used to return the result. If the operation is successful,
     *     **err** is **undefined**, and **data** is the obtained RSSI (unit: dBm). Otherwise, **err** is an error
     *     object.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900011 - The operation is busy. The last operation is not complete. [since 20 - 21]
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2901003 - The connection is not established. [since 20]
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 26.1.0 static
     */
    getRssiValue(callback: AsyncCallback<int>): void;

    /**
     * Obtains the RSSI of a GATT connection. This API uses a promise to return the result.
     *
     * <br>- You can call this API only after the GATT profile is connected by calling
     * [connect]{@link @ohos.bluetooth.ble:ble.GattClientDevice.connect}.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @returns { Promise<int> } Promise used to return the signal strength, in dBm.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900011 - The operation is busy. The last operation is not complete. [since 20 - 21]
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2901003 - The connection is not established. [since 20]
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 26.1.0 static
     */
    getRssiValue(): Promise<int>;

    /**
     * Negotiates the MTU size between the client and server. For details, see
     * [MTU](docroot://connectivity/bluetooth/terminology.md#mtu).
     *
     * <br>- You can call this API only after the GATT profile is connected by calling
     * [connect]{@link @ohos.bluetooth.ble:ble.GattClientDevice.connect}.
     * <br>- After this API is called, the local device sends an MTU negotiation request to the peer device.
     * <br>- You can call [on('BLEMtuChange')]{@link @ohos.bluetooth.ble:ble.GattServer.on(type: 'BLEMtuChange', callback: Callback<int>)} to
     * subscribe to the MTU negotiation result.
     * <br>- If no negotiation is performed, the MTU size is 23 bytes by default.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { int } mtu - MTU to negotiate. The value range is [23, 517], in bytes.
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
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    setBLEMtuSize(mtu: int): void;

    /**
     * Negotiates the MTU size between the client and server. For details, see
     * [MTU](docroot://connectivity/bluetooth/terminology.md#mtu). Compared with
     * [setBLEMTUSize]{@link ble.GattClientDevice.setBLEMtuSize}, this API directly returns the negotiated MTU size
     * using a promise, without the need to subscribe to the
     * [on('BLEMTUChange')]{@link @ohos.bluetooth.ble:ble.GattServer.on(type: 'BLEMtuChange', callback: Callback<int>)} event to obtain the
     * negotiation result. This API uses a promise to return the result.
     *
     * <br>- You can call this API only after the GATT profile is connected by calling
     * [connect]{@link @ohos.bluetooth.ble:ble.GattClientDevice.connect}.
     * <br>- After this API is called, the local device sends an MTU negotiation request to the peer device.
     * <br>- Ensure that the input parameter is within the value range. Otherwise, an exception will be returned.
     * <br>- If no negotiation is performed, the MTU size is 23 bytes by default.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { int } mtu - MTU to negotiate. The value range is [23, 517], in bytes.
     * @returns { Promise<int> } Promise used to return the MTU that is successfully negotiated, in bytes.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900011 - The operation is busy. The last operation is not complete.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2901003 - The connection is not established.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    setBLEMtu(mtu: int): Promise<int>;

    /**
     * Sets whether to enable the client to receive characteristic change notifications from the server. This API uses
     * an asynchronous callback to return the result.
     *
     * <br>- You need to call
     * [getServices]{@link @ohos.bluetooth.ble:ble.GattClientDevice.getServices(callback: AsyncCallback<Array<GattService>>)} to obtain all
     * services supported by the server, and ensure that the UUID of the specified characteristic is included.
     * <br>- The server can send change notifications only if the specified characteristic contains the UUID (00002902-0000-
     * 1000-8000-00805f9b34fb) of the Client Characteristic Configuration descriptor.
     * <br>- If **enable** is set to **true**, the system Bluetooth service automatically writes the Client Characteristic
     * Configuration descriptor to the server to enable the change notification function.
     * <br>- If **enable** is set to **false**, the system Bluetooth service automatically writes the Client Characteristic
     * Configuration descriptor to the server to disable the change notification function.
     * <br>- You can call
     * [on('BLECharacteristicChange')]{@link ble.GattClientDevice.on(type: 'BLECharacteristicChange', callback: Callback<BLECharacteristic>)}
     * to subscribe to characteristic change notifications of the server.
     * <br>- The client does not need to send a response when receiving a characteristic change notification from the
     * server.
     * <br>- You can call the following APIs only after receiving an asynchronous callback:
     * [readCharacteristicValue]{@link ble.GattClientDevice.readCharacteristicValue(characteristic: BLECharacteristic, callback: AsyncCallback<BLECharacteristic>)},
     *
     * [readDescriptorValue]{@link ble.GattClientDevice.readDescriptorValue(descriptor: BLEDescriptor, callback: AsyncCallback<BLEDescriptor>)},
     *
     * [writeCharacteristicValue]{@link ble.GattClientDevice.writeCharacteristicValue( characteristic: BLECharacteristic, writeType: GattWriteType, callback: AsyncCallback<void> )},
     *
     * [writeDescriptorValue]{@link ble.GattClientDevice.writeDescriptorValue(descriptor: BLEDescriptor, callback: AsyncCallback<void>)},
     *
     * [setCharacteristicChangeNotification]{@link ble.GattClientDevice.setCharacteristicChangeNotification( characteristic: BLECharacteristic, enable: boolean, callback: AsyncCallback<void> )},
     * and
     * [setCharacteristicChangeIndication]{@link ble.GattClientDevice.setCharacteristicChangeIndication( characteristic: BLECharacteristic, enable: boolean, callback: AsyncCallback<void> )}.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { BLECharacteristic } characteristic - Characteristic of the server.
     * @param { boolean } enable - Whether to enable characteristic change notification.
     *     <br>**true** to enable; **false** otherwise.
     * @param { AsyncCallback<void> } callback - Callback used to return the result. If the operation is successful,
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
     * @throws { BusinessError } 2900011 - The operation is busy. The last operation is not complete. [since 20]
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2901003 - The connection is not established. [since 20]
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 26.0.0]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 26.1.0 static
     */
    setCharacteristicChangeNotification(
      characteristic: BLECharacteristic,
      enable: boolean,
      callback: AsyncCallback<void>
    ): void;

    /**
     * Sets whether to enable the client to receive characteristic change notifications from the server. This API uses a
     * promise to return the result.
     *
     * <br>- You need to call
     * [getServices]{@link @ohos.bluetooth.ble:ble.GattClientDevice.getServices(callback: AsyncCallback<Array<GattService>>)} to obtain all
     * services supported by the server, and ensure that the UUID of the specified characteristic is included.
     * <br>- The server can send change notifications only if the specified characteristic contains the UUID (00002902-0000-
     * 1000-8000-00805f9b34fb) of the Client Characteristic Configuration descriptor.
     * <br>- If **enable** is set to **true**, the system Bluetooth service automatically writes the Client Characteristic
     * Configuration descriptor to the server to enable the change notification function.
     * <br>- If **enable** is set to **false**, the system Bluetooth service automatically writes the Client Characteristic
     * Configuration descriptor to the server to disable the change notification function.
     * <br>- You can call
     * [on('BLECharacteristicChange')]{@link ble.GattClientDevice.on(type: 'BLECharacteristicChange', callback: Callback<BLECharacteristic>)}
     * to subscribe to characteristic change notifications of the server.
     * <br>- The client does not need to send a response when receiving a characteristic change notification from the
     * server.
     * <br>- You can call the following APIs only after receiving an asynchronous callback:
     * [readCharacteristicValue]{@link ble.GattClientDevice.readCharacteristicValue(characteristic: BLECharacteristic, callback: AsyncCallback<BLECharacteristic>)},
     *
     * [readDescriptorValue]{@link ble.GattClientDevice.readDescriptorValue(descriptor: BLEDescriptor, callback: AsyncCallback<BLEDescriptor>)},
     *
     * [writeCharacteristicValue]{@link ble.GattClientDevice.writeCharacteristicValue( characteristic: BLECharacteristic, writeType: GattWriteType, callback: AsyncCallback<void> )},
     *
     * [writeDescriptorValue]{@link ble.GattClientDevice.writeDescriptorValue(descriptor: BLEDescriptor, callback: AsyncCallback<void>)},
     *
     * [setCharacteristicChangeNotification]{@link ble.GattClientDevice.setCharacteristicChangeNotification( characteristic: BLECharacteristic, enable: boolean, callback: AsyncCallback<void> )},
     * and
     * [setCharacteristicChangeIndication]{@link ble.GattClientDevice.setCharacteristicChangeIndication( characteristic: BLECharacteristic, enable: boolean, callback: AsyncCallback<void> )}.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { BLECharacteristic } characteristic - Characteristic of the server.
     * @param { boolean } enable - Whether to enable characteristic change notification.
     *     <br>**true** to enable; **false** otherwise.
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
     * @throws { BusinessError } 2900011 - The operation is busy. The last operation is not complete. [since 20]
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2901003 - The connection is not established. [since 20]
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 26.0.0]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 26.1.0 static
     */
    setCharacteristicChangeNotification(characteristic: BLECharacteristic, enable: boolean): Promise<void>;

    /**
     * Sets whether to enable the client to receive characteristic change indications from the server. This API uses an
     * asynchronous callback to return the result.
     *
     * <br>- You need to call
     * [getServices]{@link @ohos.bluetooth.ble:ble.GattClientDevice.getServices(callback: AsyncCallback<Array<GattService>>)} to obtain all
     * services supported by the server, and ensure that the UUID of the specified characteristic is included.
     * <br>- The server can send change indications only if the specified characteristic contains the UUID (00002902-0000-10
     * 00-8000-00805f9b34fb) of the Client Characteristic Configuration descriptor.
     * <br>- If **enable** is set to **true**, the system Bluetooth service automatically writes the Client Characteristic
     * Configuration descriptor to the server to enable the change indication function.
     * <br>- If **enable** is set to **false**, the system Bluetooth service automatically writes the Client Characteristic
     * Configuration descriptor to the server to disable the change indication function.
     * <br>- You can call
     * [on('BLECharacteristicChange')]{@link ble.GattClientDevice.on(type: 'BLECharacteristicChange', callback: Callback<BLECharacteristic>)}
     * to subscribe to characteristic change indications of the server.
     * <br>- When receiving a characteristic change indication from the server, the client does not need to send a response
     * as this will be done by the Bluetooth service.
     * <br>- You can call the following APIs only after receiving an asynchronous callback:
     * [readCharacteristicValue]{@link ble.GattClientDevice.readCharacteristicValue(characteristic: BLECharacteristic, callback: AsyncCallback<BLECharacteristic>)},
     *
     * [readDescriptorValue]{@link ble.GattClientDevice.readDescriptorValue(descriptor: BLEDescriptor, callback: AsyncCallback<BLEDescriptor>)},
     *
     * [writeCharacteristicValue]{@link ble.GattClientDevice.writeCharacteristicValue( characteristic: BLECharacteristic, writeType: GattWriteType, callback: AsyncCallback<void> )},
     *
     * [writeDescriptorValue]{@link ble.GattClientDevice.writeDescriptorValue(descriptor: BLEDescriptor, callback: AsyncCallback<void>)},
     *
     * [setCharacteristicChangeNotification]{@link ble.GattClientDevice.setCharacteristicChangeNotification( characteristic: BLECharacteristic, enable: boolean, callback: AsyncCallback<void> )},
     * and
     * [setCharacteristicChangeIndication]{@link ble.GattClientDevice.setCharacteristicChangeIndication( characteristic: BLECharacteristic, enable: boolean, callback: AsyncCallback<void> )}.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { BLECharacteristic } characteristic - Characteristic of the server.
     * @param { boolean } enable - Whether to enable characteristic change indication.
     *     <br>**true** to enable; **false** otherwise.
     * @param { AsyncCallback<void> } callback - Callback used to return the result. If the operation is successful,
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
     * @throws { BusinessError } 2900011 - The operation is busy. The last operation is not complete. [since 20]
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2901003 - The connection is not established. [since 20]
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 26.0.0]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    setCharacteristicChangeIndication(
      characteristic: BLECharacteristic,
      enable: boolean,
      callback: AsyncCallback<void>
    ): void;

    /**
     * Sets whether to enable the client to receive characteristic change indications from the server. This API uses a
     * promise to return the result.
     *
     * <br>- You need to call
     * [getServices]{@link @ohos.bluetooth.ble:ble.GattClientDevice.getServices(callback: AsyncCallback<Array<GattService>>)} to obtain all
     * services supported by the server, and ensure that the UUID of the specified characteristic is included.
     * <br>- The server can send change indications only if the specified characteristic contains the UUID (00002902-0000-10
     * 00-8000-00805f9b34fb) of the Client Characteristic Configuration descriptor.
     * <br>- If **enable** is set to **true**, the system Bluetooth service automatically writes the Client Characteristic
     * Configuration descriptor to the server to enable the change indication function.
     * <br>- If **enable** is set to **false**, the system Bluetooth service automatically writes the Client Characteristic
     * Configuration descriptor to the server to disable the change indication function.
     * <br>- You can call
     * [on('BLECharacteristicChange')]{@link ble.GattClientDevice.on(type: 'BLECharacteristicChange', callback: Callback<BLECharacteristic>)}
     * to subscribe to characteristic change indications of the server.
     * <br>- When receiving a characteristic change indication from the server, the client does not need to send a response
     * as this will be done by the Bluetooth service.
     * <br>- You can call the following APIs only after receiving an asynchronous callback:
     * [readCharacteristicValue]{@link ble.GattClientDevice.readCharacteristicValue(characteristic: BLECharacteristic, callback: AsyncCallback<BLECharacteristic>)},
     *
     * [readDescriptorValue]{@link ble.GattClientDevice.readDescriptorValue(descriptor: BLEDescriptor, callback: AsyncCallback<BLEDescriptor>)},
     *
     * [writeCharacteristicValue]{@link ble.GattClientDevice.writeCharacteristicValue( characteristic: BLECharacteristic, writeType: GattWriteType, callback: AsyncCallback<void> )},
     *
     * [writeDescriptorValue]{@link ble.GattClientDevice.writeDescriptorValue(descriptor: BLEDescriptor, callback: AsyncCallback<void>)},
     *
     * [setCharacteristicChangeNotification]{@link ble.GattClientDevice.setCharacteristicChangeNotification( characteristic: BLECharacteristic, enable: boolean, callback: AsyncCallback<void> )},
     * and
     * [setCharacteristicChangeIndication]{@link ble.GattClientDevice.setCharacteristicChangeIndication( characteristic: BLECharacteristic, enable: boolean, callback: AsyncCallback<void> )}.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { BLECharacteristic } characteristic - Characteristic of the server.
     * @param { boolean } enable - Whether to enable characteristic change indication.
     *     <br>**true** to enable; **false** otherwise.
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
     * @throws { BusinessError } 2900011 - The operation is busy. The last operation is not complete. [since 20]
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2901003 - The connection is not established. [since 20]
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 26.0.0]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    setCharacteristicChangeIndication(characteristic: BLECharacteristic, enable: boolean): Promise<void>;

    /**
     * Obtains the current connection status with the server device.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @returns { ProfileConnectionState } Profile connection status of the Bluetooth device.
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
     * @since 22 dynamic
     * @since 26.1.0 static
     */
    getConnectedState(): ProfileConnectionState;

    /**
     * Initiates a connection parameter update request to the peer device. After this API is successfully called, the
     * data transmission speed with the peer device can be switched. This API uses a promise to return the result.
     *
     * <br>- You can call this API only after the GATT profile is connected by calling
     * [connect]{@link @ohos.bluetooth.ble:ble.GattClientDevice.connect}.
     * <br>- If this API is not called, the default connection parameter type is
     * [ble.ConnectionParam.BALANCED]{@link ble.ConnectionParam}.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { ConnectionParam } param - Connection parameter type.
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
     * @throws { BusinessError } 2901003 - The connection is not established.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @since 22 dynamic
     * @since 26.1.0 static
     */
    updateConnectionParam(param: ConnectionParam): Promise<void>;

    /**
     * Obtains the physical channel type of the link on the client. This API uses a promise to return the result.
     *
     * <br>- This method can be called only after the [connect]{@link @ohos.bluetooth.ble:ble.GattClientDevice.connect} method is called to initiate a
     * connection and the connection is successful.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @returns { Promise<PhyValue> } Promise used to return the physical channel type of the link on the client.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2901003 - The connection is not established.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    readPhy(): Promise<PhyValue>;

    /**
     * Sets the physical channel type of the link on the client. This API uses a promise to return the result.
     *
     * <br>- This method can be called only after the [connect]{@link @ohos.bluetooth.ble:ble.GattClientDevice.connect} method is called to initiate a
     * connection and the connection is successful.
     * <br>- After the client calls **setPhy** to set the physical channel type, the underlying layer will perform
     * negotiation and produce the physical channel type supported by both the client and device based on the
     * capabilities of the device. For example, if the server supports and sets [BLE_PHY_2M]{@link ble.BlePhy}, but the
     * device supports only [BLE_PHY_1M]{@link ble.BlePhy}, the final type remains [BLE_PHY_1M]{@link ble.BlePhy}.
     * <br>- You can obtain the negotiated physical channel type by subscribing to the
     * [onBlePhyUpdate]{@link @ohos.bluetooth.ble:ble.GattServer.onBlePhyUpdate(callback: Callback<PhyValue>)} event.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { PhyValue } phyValue - Physical channel type of the link.
     * @returns { Promise<void> } Promise that returns no value.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2901003 - The connection is not established.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    setPhy(phyValue: PhyValue): Promise<void>;

    /**
     * Refreshes the service cache of a connected BLE peripheral device.
     *
     * The cached services of the peer device are cleared and rediscovered after the refresh. The promise is
     * resolved when the refresh request is delivered to the service, and the rediscovery proceeds asynchronously.
     * Call getServices to obtain the refreshed service list.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @returns { Promise<void> } Promise that returns no value.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2901003 - The connection is not established.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    refreshServices(): Promise<void>;

    /**
     * Subscribes to the characteristic change events of the server. This API uses an asynchronous callback to return
     * the result.
     *
     * <br>-  You can receive characteristic change notifications or indications only after calling
     * [setCharacteristicChangeNotification]{@link ble.GattClientDevice.setCharacteristicChangeNotification( characteristic: BLECharacteristic, enable: boolean, callback: AsyncCallback<void> )}
     * or
     * [setCharacteristicChangeIndication]{@link ble.GattClientDevice.setCharacteristicChangeIndication( characteristic: BLECharacteristic, enable: boolean, callback: AsyncCallback<void> )}
     * to enable the notification or indication function.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { 'BLECharacteristicChange' } type - Event type. The value **BLECharacteristicChange** indicates a
     *     characteristic change event.
     *     <br>This event is triggered when the client receives a characteristic change notification or indication from
     *     the server.
     * @param { Callback<BLECharacteristic> } callback - Callback used to return the updated characteristic.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 26.0.0]
     * @atomicservice [since 12]
     * @since 10 dynamic
     */
    on(type: 'BLECharacteristicChange', callback: Callback<BLECharacteristic>): void;

    /**
     * Subscribe characteristic value changed event. This API uses an asynchronous callback to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<BLECharacteristic> } callback
     *     <br>- Callback used to listen for the characteristic value changed event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 26.1.0 static
     */
    onBLECharacteristicChange(callback: Callback<BLECharacteristic>): void;
    /**
     * Unsubscribes from the characteristic change events of the server.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { 'BLECharacteristicChange' } type - Event type. The value **BLECharacteristicChange** indicates a
     *     characteristic change event.
     * @param { Callback<BLECharacteristic> } [callback] - Callback to unregister.
     *     <br>If this parameter is specified, it must be the same as the callback in
     *     [on('BLECharacteristicChange')]{@link ble.GattClientDevice.on(type: 'BLECharacteristicChange', callback: Callback<BLECharacteristic>)}.
     *     If this parameter is not specified, all callbacks corresponding to the event type are unsubscribed.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 26.0.0]
     * @atomicservice [since 12]
     * @since 10 dynamic
     */
    off(type: 'BLECharacteristicChange', callback?: Callback<BLECharacteristic>): void;

    /**
     * Unsubscribe characteristic value changed event.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<BLECharacteristic> } [callback]
     *     <br>- Callback used to listen for the characteristic value changed event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    offBLECharacteristicChange(callback?: Callback<BLECharacteristic>): void;

    /**
     * Subscribes to connection state change events of GATT profile on the client. This API uses an asynchronous
     * callback to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { 'BLEConnectionStateChange' } type - Event type. The value **BLEConnectionStateChange** indicates a
     *     connection state change event.
     *     <br>This event is triggered when the GATT connection state changes.
     *     <br>For example, the connection status may change when the client calls
     *     [connect]{@link @ohos.bluetooth.ble:ble.GattClientDevice.connect} or [disconnect]{@link ble.GattClientDevice.disconnect}.
     * @param { Callback<BLEConnectionChangeState> } callback - Callback used to return the GATT connection state change
     *     event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     */
    on(type: 'BLEConnectionStateChange', callback: Callback<BLEConnectionChangeState>): void;

    /**
     * Subscribe client connection state changed event. This API uses an asynchronous callback to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<BLEConnectionChangeState> } callback
     *     <br>- Callback used to listen for the connection state changed event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @since 26.1.0 static
     */
    onBLEConnectionStateChange(callback: Callback<BLEConnectionChangeState>): void;
    /**
     * Unsubscribes from connection state change events of GATT profile on the client.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { 'BLEConnectionStateChange' } type - Event type. The value **BLEConnectionStateChange** indicates a
     *     connection state change event.
     * @param { Callback<BLEConnectionChangeState> } [callback] - Callback to unregister.
     *     <br>If this parameter is specified, it must be the same as the callback in
     *     [on('BLEConnectionStateChange')]{@link ble.GattClientDevice.on(type: 'BLEConnectionStateChange', callback: Callback<BLEConnectionChangeState>)}.
     *     If this parameter is not specified, all callbacks corresponding to the event type are unsubscribed.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     */
    off(type: 'BLEConnectionStateChange', callback?: Callback<BLEConnectionChangeState>): void;

    /**
     * Unsubscribe client connection state changed event.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<BLEConnectionChangeState> } [callback]
     *     <br>- Callback used to listen for the connection state changed event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform
     * @since 26.1.0 static
     */
    offBLEConnectionStateChange(callback?: Callback<BLEConnectionChangeState>): void;

    /**
     * Subscribes to MTU change events on the client. This API uses an asynchronous callback to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { 'BLEMtuChange' } type - Event type. The value **BLEMtuChange** indicates an MTU change event.
     *     <br>This event is triggered when the client initiates MTU negotiation by calling
     *     [setBLEMtuSize]{@link ble.GattClientDevice.setBLEMtuSize}.
     * @param { Callback<int> } callback - Callback used to return the negotiated MTU, in bytes.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     */
    on(type: 'BLEMtuChange', callback: Callback<int>): void;

    /**
     * Subscribe mtu changed event. This API uses an asynchronous callback to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<int> } callback - Callback used to listen for the mtu changed event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform
     * @since 26.1.0 static
     */
    onBLEMtuChange(callback: Callback<int>): void;

    /**
     * Unsubscribes from MTU change events on the client.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { 'BLEMtuChange' } type - Event type. The value **BLEMtuChange** indicates an MTU change event.
     * @param { Callback<int> } [callback] - Callback to unregister. If this parameter is specified, it must be the same
     *     as the callback in
     *     [on('BLEMtuChange')]{@link @ohos.bluetooth.ble:ble.GattServer.on(type: 'BLEMtuChange', callback: Callback<int>)}. If this
     *     parameter is not specified, all callbacks corresponding to the event type are unsubscribed.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     */
    off(type: 'BLEMtuChange', callback?: Callback<int>): void;

    /**
     * Unsubscribe mtu changed event.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<int> } [callback] - Callback used to listen for the mtu changed event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @since 26.1.0 static
     */
    offBLEMtuChange(callback?: Callback<int>): void;

    /**
     * Subscribes to service change events of the server device on the client. This API uses an asynchronous callback to
     * return the result.
     *
     * <br>- If the client has subscribed to the event, the client will receive a service change notification when the
     * server adds or deletes a service.
     * <br>- When the client receives a service change notification, you are advised to call
     * [getServices]{@link @ohos.bluetooth.ble:ble.GattClientDevice.getServices(callback: AsyncCallback<Array<GattService>>)} again to
     * obtain the latest service capabilities supported by the server device.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { 'serviceChange' } type - Event callback type. The supported event is "serviceChange", indicating a
     *     service change notification event.
     *     <br>When a service is added or deleted on the server, this event is triggered to notify the client.
     * @param { Callback<void> } callback - Notifies the client that the server service has changed.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @since 22 dynamic
     */
    on(type: 'serviceChange', callback: Callback<void>): void;

    /**
     * Subscribe to GATT service changed event. Receiving this event indicates that
     * the peer GATT database has been refreshed, and it is necessary to re-fetch the GATT service list.
     * This API uses an asynchronous callback to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<void> } callback - Callback used to listen for the service changed event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    onServiceChange(callback: Callback<void>): void;

    /**
     * Unsubscribes from service change events of the server device on the client.
     *
     * <br>- After the unsubscription, if the service of the server device changes, the client does not receive the event
     * notification.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { 'serviceChange' } type - Event callback type. The supported event is "serviceChange", indicating a
     *     service change notification event.
     *     <br>When a service is added or deleted on the server, this event is triggered to notify the client.
     * @param { Callback<void> } [callback] - Callback function to unsubscribe from the specified service change events.
     *     If this parameter is specified, it must be the same as the passed callback in
     *     [on('serviceChange')]{@link ble.GattClientDevice.on(type: 'serviceChange', callback: Callback<void>)}. If
     *     this parameter is not specified, all callbacks corresponding to the event type are unsubscribed.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @since 22 dynamic
     */
    off(type: 'serviceChange', callback?: Callback<void>): void;

    /**
     * Unsubscribe to GATT service changed event.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<void> } [callback] - Callback used to listen for the service changed event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    offServiceChange(callback?: Callback<void>): void;

    /**
     * Subscribes to physical channel type change events. This API uses an asynchronous callback to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<PhyValue> } callback - Callback used to return the latest physical channel type.
     *     <br>If such events are subscribed to, after the client calls [setPhy]{@link @ohos.bluetooth.ble:ble.GattServer.setPhy} or the
     *     device changes the current physical channel type, the callback containing the latest physical channel type
     *     will be received.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    onBlePhyUpdate(callback: Callback<PhyValue>): void;

    /**
     * Unsubscribes from physical channel type change events.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<PhyValue> } [callback] - Callback to unregister. If this parameter is specified, it must be the
     *     same as the callback in [onBlePhyUpdate]{@link @ohos.bluetooth.ble:ble.GattServer.onBlePhyUpdate(callback: Callback<PhyValue>)}.
     *     <br>If this parameter is not specified, all callbacks corresponding to the event type are unsubscribed.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    offBlePhyUpdate(callback?: Callback<PhyValue>): void;

    /**
     * Subscribe to the GATT flow control congestion state changed event.
     * This API uses an asynchronous callback to return the result.
     *
     * The callback is invoked when a GATT connection of this device enters or exits the congestion state.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<CongestionChangeState> } callback - Callback used to listen for the congestion state
     *     changed event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    onCongestionChange(callback: Callback<CongestionChangeState>): void;

    /**
     * Unsubscribe from the GATT flow control congestion state changed event.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<CongestionChangeState> } [callback] - Callback used to listen for the congestion state
     *     changed event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    offCongestionChange(callback?: Callback<CongestionChangeState>): void;
  }

  /**
   * Represents the BLE scanner class, which provides scan-related APIs.
   *
   * <br>- Before using the APIs of this class, you need to call [createBleScanner]{@link ble.createBleScanner} to construct
   * a BLE scanner instance.
   * <br>- You can create multiple instances of this class to manage multiple scan processes.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   * @since 23 static
   */
  interface BleScanner {
    /**
     * Starts BLE scanning. This API uses a promise to return the result.
     *
     * <br>- This API can be used to scan only BLE devices.
     * <br>- You can obtain the scan result through the callback of
     * [on('BLEDeviceFind')]{@link ble.BleScanner.on(type: 'BLEDeviceFind', callback: Callback<ScanReport>)}.
     * <br>- You can call [stopScan]{@link ble.BleScanner.stopScan} to stop the BLE scan.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Array<ScanFilter> } filters - Filter criteria for BLE advertising. Devices that meet the filter criteria
     *     will be reported.
     *     <br>- If this parameter is set to **null**, all discoverable BLE devices nearby will be scanned. However,
     *     this method is not recommended as it may pick up unexpected devices and increase power consumption.
     *     <br>- In geofence scan reporting mode (that is, [ScanReportMode]{@link ble.ScanReportMode} is set to
     *     **FENCE_SENSITIVITY_LOW** or **FENCE_SENSITIVITY_HIGH**), this parameter cannot be set to **null**; that is,
     *     non-null filters must be passed.
     *     <br>- Filter resources are shared by all applications. It is recommended that an application use no more than
     *     three filters. If filter resources are exhausted, the scan will fail and error code 2900009 will be returned.
     * @param { ScanOptions } [options] - Defines the scan configuration parameters. If this parameter is not specified,
     *     the default configuration is used.
     * @returns { Promise<void> } Promise that returns no value.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 401 - [Sync/Async] Parameter error. Possible causes:
     *     <br>1. Mandatory parameters are left unspecified;
     *     <br>2. Incorrect parameter types;
     *     <br>3. Parameter verification failed.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900009 - Fails to start scan as it is out of hardware resources.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2902050 - Failed to start scan as Ble scan is already started by the app.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 15 dynamic
     */
    startScan(filters: Array<ScanFilter>, options?: ScanOptions): Promise<void>;

    /**
     * Starts scanning for specified BLE devices with filters.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Array<ScanFilter> | null } filters - Indicates the list of filters used to filter out specified devices.
     *     If you do not want to use filter, set this parameter to {@code null}.
     * @param { ScanOptions } [options] - Indicates the parameters for scanning and if the user does not assign a value,
     *     the default value will be used. {@link ScanOptions#interval} set to 0,
     *     and {@link ScanOptions#dutyMode} set to {@link SCAN_MODE_LOW_POWER}
     *     and {@link ScanOptions#matchMode} set to {@link MATCH_MODE_AGGRESSIVE}.
     *     and {@link ScanOptions#phyType} set to {@link PHY_LE_ALL_SUPPORTED}.
     *     and {@link ScanOptions#reportMode} set to {@link ScanReportMode#NORMAL}.
     * @returns { Promise<void> } Promise used to return the result.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900009 - Fails to start scan as it is out of hardware resources.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2902050 - Failed to start scan as Ble scan is already started by the app.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @since 23 static
     */
    startScan(filters: Array<ScanFilter> | null, options?: ScanOptions): Promise<void>;
    /**
     * Stops an ongoing BLE scan. This API uses a promise to return the result.
     *
     * <br>- This API works for a scan initiated by calling
     * [startScan]{@link ble.BleScanner.startScan(filters: Array<ScanFilter>, options?: ScanOptions)}.
     * <br>- Call this API to stop the scanning if BLE device scanning is no longer needed.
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
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 15 dynamic
     * @since 23 static
     */
    stopScan(): Promise<void>;
    /**
     * Subscribes to BLE scan result reporting events. This API uses an asynchronous callback to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { 'BLEDeviceFind' } type - Event type. The value **BLEDeviceFind** indicates a scan result reporting
     *     event.
     *     <br>This event is triggered if a BLE device is discovered when
     *     [startScan]{@link ble.BleScanner.startScan(filters: Array<ScanFilter>, options?: ScanOptions)} is called.
     * @param { Callback<ScanReport> } callback - Callback used to return the set of scan results.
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
     * @atomicservice
     * @since 15 dynamic
     */
    on(type: 'BLEDeviceFind', callback: Callback<ScanReport>): void;

    /**
     * Subscribe BLE scan result. This API uses an asynchronous callback to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<ScanReport> } callback - Callback used to listen for the scan result event.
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
     * @since 26.1.0 static
     */
    onBLEDeviceFind(callback: Callback<ScanReport>): void;
    /**
     * Unsubscribes from BLE scan result reporting events.
     *
     * <br>- After [stopScan]{@link ble.BleScanner.stopScan} is called to stop the BLE scan, call this API to unsubscribe
     * from scan result reporting events if device discovery is no longer needed.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { 'BLEDeviceFind' } type - Event type. The value **BLEDeviceFind** indicates a scan result reporting
     *     event.
     * @param { Callback<ScanReport> } [callback] - Callback to unregister.
     *     <br>If this parameter is specified, it must be the same as the callback in
     *     [on('BLEDeviceFind')]{@link ble.BleScanner.on(type: 'BLEDeviceFind', callback: Callback<ScanReport>)}. If
     *     this parameter is not specified, all callbacks corresponding to the event type are unsubscribed.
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
     * @atomicservice
     * @since 15 dynamic
     */
    off(type: 'BLEDeviceFind', callback?: Callback<ScanReport>): void;

    /**
     * Unsubscribe BLE scan result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<ScanReport> } [callback] - Callback used to listen for the scan result event.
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
     * @since 26.1.0 static
     */
    offBLEDeviceFind(callback?: Callback<ScanReport>): void;
  }

  /**
   * Defines the structure of GATT service, which can contain multiple [BLECharacteristics]{@link ble.BLECharacteristic}
   * and other dependent services.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  interface GattService {
    /**
     * UUID of the GATT service, for example, 00001888-0000-1000-8000-00805f9b34fb.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    serviceUuid: string;
    /**
     * Whether the service is a primary service. The value **true** indicates that the service is a primary service, and
     * the value **false** indicates the opposite.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    isPrimary: boolean;
    /**
     * Characteristics of the GATT service.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    characteristics: Array<BLECharacteristic>;
    /**
     * Services on which the service depends. If this parameter is not set, the service does not depend on other
     * services by default.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    includeServices?: Array<GattService>;
  }

  /**
   * Defines the structure of GATT characteristic, which is the core data unit of [GattService]{@link ble.GattService}.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  interface BLECharacteristic {
    /**
     * Service UUID of the characteristic, for example, 00001888-0000-1000-8000-00805f9b34fb.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    serviceUuid: string;
    /**
     * Characteristic UUID, for example, 00002a11-0000-1000-8000-00805f9b34fb.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    characteristicUuid: string;
    /**
     * Characteristic value.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    characteristicValue: ArrayBuffer;
    /**
     * Descriptors contained in the characteristic.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    descriptors: Array<BLEDescriptor>;
    /**
     * Properties supported by the characteristic. If this parameter is not set, the default property value is used.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    properties?: GattProperties;
    /**
     * Permissions required for characteristic read and write operations. If this parameter is not set, the default
     * permission value is used.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 20 dynamic
     * @since 23 static
     */
    permissions?: GattPermissions;
    /**
     * Unique handle of the characteristic. It can be used to distinguish characteristics if the BLE device that serves
     * as the server provides multiple characteristics with the same UUID. If this parameter is not set, the value is
     * **undefined**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 18 dynamic
     * @since 23 static
     */
    characteristicValueHandle?: int;
  }

  /**
   * Defines the structure of GATT descriptor, which is the data unit of
   * [BLECharacteristic]{@link ble.BLECharacteristic} and is used to describe the additional information and properties
   * of the characteristic.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  interface BLEDescriptor {
    /**
     * Service UUID of the characteristic, for example, 00001888-0000-1000-8000-00805f9b34fb.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    serviceUuid: string;
    /**
     * Characteristic UUID of the descriptor, for example, 00002a11-0000-1000-8000-00805f9b34fb.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    characteristicUuid: string;
    /**
     * Descriptor UUID, for example, 00002902-0000-1000-8000-00805f9b34fb.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    descriptorUuid: string;
    /**
     * Descriptor value.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    descriptorValue: ArrayBuffer;
    /**
     * Unique handle of the descriptor. It can be used to distinguish descriptors if the BLE device that serves as the
     * server provides multiple descriptors with the same UUID. If this parameter is not set, the value is
     * **undefined**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 18 dynamic
     * @since 23 static
     */
    descriptorHandle?: int;
    /**
     * Permissions required for descriptor read and write operations. If this parameter is not set, the default
     * permission value is used.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 20 dynamic
     * @since 23 static
     */
    permissions?: GattPermissions;
  }

  /**
   * Defines the structure of characteristic notification.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  interface NotifyCharacteristic {
    /**
     * Service UUID of the characteristic, for example, 00001888-0000-1000-8000-00805f9b34fb.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    serviceUuid: string;
    /**
     * Characteristic UUID, for example, 00002a11-0000-1000-8000-00805f9b34fb.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    characteristicUuid: string;
    /**
     * Characteristic value.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    characteristicValue: ArrayBuffer;
    /**
     * Whether confirmation is required. The value **true** indicates that confirmation is required for an indication,
     * and the value **false** indicates that confirmation is not required for a notification.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    confirm: boolean;
  }

  /**
   * Defines the structure of characteristic read request sent from the client.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  interface CharacteristicReadRequest {
    /**
     * Bluetooth device address of the client. Example: XX:XX:XX:XX:XX:XX
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    deviceId: string;
    /**
     * Transaction identifier of the characteristic read request. It must be the same as the **transId** in the response
     * returned by the server.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    transId: int;
    /**
     * Read offset of the client. For example, **k** indicates that the read starts from the kth byte.
     *
     * It must be the same as the **offset** in the response returned by the server.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    offset: int;
    /**
     * Characteristic UUID, for example, 00002a11-0000-1000-8000-00805f9b34fb.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    characteristicUuid: string;
    /**
     * Service UUID of the characteristic, for example, 00001888-0000-1000-8000-00805f9b34fb.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    serviceUuid: string;
  }

  /**
   * Defines the structure of characteristic write request sent from the client.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  interface CharacteristicWriteRequest {
    /**
     * Bluetooth device address of the client. Example: XX:XX:XX:XX:XX:XX
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    deviceId: string;
    /**
     * Transaction identifier of the characteristic write request. It must be the same as the **transId** in the
     * response returned by the server.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    transId: int;
    /**
     * Write offset of the client. For example, **k** indicates that the write starts from the kth byte.
     *
     * It must be the same as the **offset** in the response returned by the server.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    offset: int;
    /**
     * Whether to respond immediately after receiving a write request from the client.
     *
     * The value **true** means to respond at a later time, and the value **false** means to respond immediately.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    isPrepared: boolean;
    /**
     * Whether to respond to the client.
     *
     * The value **true** means to respond to the client, and the value **false** means to respond immediately.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    needRsp: boolean;
    /**
     * Characteristic value to write.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    value: ArrayBuffer;
    /**
     * Characteristic UUID, for example, 00002a11-0000-1000-8000-00805f9b34fb.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    characteristicUuid: string;
    /**
     * Service UUID of the characteristic, for example, 00001888-0000-1000-8000-00805f9b34fb.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    serviceUuid: string;
  }

  /**
   * Defines the structure of descriptor read request sent from the client.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  interface DescriptorReadRequest {
    /**
     * Bluetooth device address of the client. Example: XX:XX:XX:XX:XX:XX
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    deviceId: string;
    /**
     * Transaction identifier of the characteristic read request. It must be the same as the **transId** in the response
     * returned by the server.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    transId: int;
    /**
     * Read offset of the client. For example, **k** indicates that the read starts from the kth byte.
     *
     * It must be the same as the **offset** in the response returned by the server.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    offset: int;
    /**
     * Descriptor UUID, for example, 00002902-0000-1000-8000-00805f9b34fb.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    descriptorUuid: string;
    /**
     * Characteristic UUID of the descriptor, for example, 00002a11-0000-1000-8000-00805f9b34fb.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    characteristicUuid: string;
    /**
     * Service UUID of the characteristic, for example, 00001888-0000-1000-8000-00805f9b34fb.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    serviceUuid: string;
  }

  /**
   * Defines the structure of descriptor write request sent from the client.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  interface DescriptorWriteRequest {
    /**
     * Bluetooth device address of the client. Example: XX:XX:XX:XX:XX:XX
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    deviceId: string;
    /**
     * Transaction identifier of the characteristic write request. It must be the same as the **transId** in the
     * response returned by the server.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    transId: int;
    /**
     * Write offset of the client. For example, **k** indicates that the write starts from the kth byte.
     *
     * It must be the same as the **offset** in the response returned by the server.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    offset: int;
    /**
     * Whether to respond immediately after receiving a write request from the client.
     *
     * The value **true** means to respond at a later time, and the value **false** means to respond immediately.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    isPrepared: boolean;
    /**
     * Whether to respond to the client.
     *
     * The value **true** means to respond to the client, and the value **false** means to respond immediately.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    needRsp: boolean;
    /**
     * Descriptor value to write.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    value: ArrayBuffer;
    /**
     * Descriptor UUID, for example, 00002902-0000-1000-8000-00805f9b34fb.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    descriptorUuid: string;
    /**
     * Characteristic UUID of the descriptor, for example, 00002a11-0000-1000-8000-00805f9b34fb.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    characteristicUuid: string;
    /**
     * Service UUID of the characteristic, for example, 00001888-0000-1000-8000-00805f9b34fb.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    serviceUuid: string;
  }

  /**
   * Defines the structure of server response to a read/write request from the client.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  interface ServerResponse {
    /**
     * Bluetooth device address of the client. Example: XX:XX:XX:XX:XX:XX
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    deviceId: string;
    /**
     * Transaction identifier of the read/write request. It must be the same as the **transId** in the response returned
     * by the server.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    transId: int;
    /**
     * Response state. Set this parameter to **0**, which indicates a normal response.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    status: int;
    /**
     * Read/write offset. It must be the same as the **offset** in the read/write request sent from the client.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    offset: int;
    /**
     * Response data.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    value: ArrayBuffer;
  }

  /**
   * Defines the connection status of the GATT profile.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  interface BLEConnectionChangeState {
    /**
     * Peer Bluetooth device address. Example: XX:XX:XX:XX:XX:XX
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    deviceId: string;
    /**
     * Connection status of the GATT profile.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    state: ProfileConnectionState;
    /**
     * Reason why the GATT connection is disconnected. This parameter is available only when the connection status is
     * [STATE_DISCONNECTED]{@link @ohos.bluetooth.constant:constant.ProfileConnectionState}. Otherwise, the default
     * value **undefined** is used.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 20 dynamic
     * @since 26.1.0 static
     */
    reason?: GattDisconnectReason;
    /**
     * Reason why the GATT connection is disconnected. This parameter is available only when the connection status is
     * [STATE_DISCONNECTED]{@link @ohos.bluetooth.constant:constant.ProfileConnectionState}. Otherwise, the default
     * value **undefined** is used. For example, if the local end proactively disconnects the connection,
     * **0X16_LOCAL_HOST** is returned.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    reasonMessage?: string;
  }

  /**
   * Enumerates the reasons of GATT disconnection.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   * @since 26.1.0 static
   */
  enum GattDisconnectReason {
    /**
     * The connection times out.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 20 dynamic
     * @since 26.1.0 static
     */
    CONN_TIMEOUT = 1,
    /**
     * The peer device proactively closes the connection.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 20 dynamic
     * @since 26.1.0 static
     */
    CONN_TERMINATE_PEER_USER = 2,
    /**
     * The local device proactively closes the connection.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 20 dynamic
     * @since 26.1.0 static
     */
    CONN_TERMINATE_LOCAL_HOST = 3,
    /**
     * Unknown reason.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 20 dynamic
     * @since 26.1.0 static
     */
    CONN_UNKNOWN = 4
  }

  /**
   * Defines the scan result to be reported upon scanning advertising packets that meet the filter criteria.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  interface ScanResult {
    /**
     * Bluetooth device address. Example: XX:XX:XX:XX:XX:XX
     *
     * For information security purposes, if the
     * [actual MAC address]{@link @ohos.bluetooth.common:common.BluetoothAddressType} is not configured in
     * [ScanFilter]{@link ble.ScanFilter} when the application starts scanning, the device address obtained here is the
     * [virtual MAC address]{@link @ohos.bluetooth.common:common.BluetoothAddressType}.
     *
     * <br>- The virtual address remains unchanged after a device is paired successfully.
     * <br>- If Bluetooth is disabled and then enabled again, the virtual address will change immediately.
     * <br>- If the pairing is canceled, the Bluetooth subsystem will determine when to change the address based on the
     * actual usage of the address. If the address is being used by another application, the address will not change
     * immediately.
     * <br>- To persistently save the addresses, call
     * [access.addPersistentDeviceId]{@link @ohos.bluetooth.access:access.addPersistentDeviceId}.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    deviceId: string;
    /**
     * Bluetooth device address information, including the address and address type. If this parameter is not set, the
     * value is **undefined**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    address?: BluetoothAddress;
    /**
     * Signal strength, in dBm.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    rssi: int;
    /**
     * Raw unresolved broadcast packets sent by the discovered device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    data: ArrayBuffer;
    /**
     * Name of the discovered device, which is parsed from the data field of the raw data. The broadcast data type in
     * the Bluetooth protocol is 0x09.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    deviceName: string;
    /**
     * Whether the discovered device is connectable. The value **true** indicates that the discovered device is
     * connectable, and the value **false** indicates the opposite.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    connectable: boolean;

    /**
     * Broadcast flag of the discovered device, which is parsed from the data field of the raw data. The broadcast data
     * type in the Bluetooth protocol is 0x01. If the broadcast packet carries the flag, this field has a value.
     * Otherwise, the content is undefined.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 22 dynamic
     * @since 26.1.0 static
     */
    advertiseFlags?: int;

    /**
     * Collection of the discovered device manufacturer data, which is parsed from the data field of the raw data. The
     * broadcast data type in the Bluetooth protocol is 0xFF. If the broadcast packet carries the device manufacturer
     * data, this field has a value. Otherwise, the content is undefined.
     *
     * <br>- The key of the map indicates the manufacturer ID, and the value indicates the specific content of the
     * corresponding manufacturer data.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 22 dynamic
     * @since 26.1.0 static
     */
    manufacturerDataMap?: Map<int, Uint8Array>;

    /**
     * Collection of the discovered device service data, which is parsed from the data field of the raw data. The
     * broadcast data type in the Bluetooth protocol is 0x16. If the broadcast packet carries the device service data,
     * this field has a value. Otherwise, the content is undefined.
     *
     * <br>- The key of the map indicates the service UUID, and the value indicates the specific content of the
     * corresponding UUID service.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 22 dynamic
     * @since 26.1.0 static
     */
    serviceDataMap?: Map<string, Uint8Array>;

    /**
     * Collection of the discovered device service UUIDs, which is parsed from the data field of the raw data. The
     * broadcast data type of a 16-bit UUID is 0x03, that of a 32-bit UUID is 0x05, and that of a 128-bit UUID is 0x07.
     * If the broadcast packet carries the device service UUID, this field has a value. Otherwise, the content is
     * undefined.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 22 dynamic
     * @since 26.1.0 static
     */
    serviceUuids?: string[];

    /**
     * Broadcast transmit power of the discovered device, in dBm, which is parsed from the data field of the raw data.
     * The broadcast data type in the Bluetooth protocol is 0x0A. If the broadcast packet carries the broadcast transmit
     * power of the device, this field has a value. Otherwise, the content is undefined.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 22 dynamic
     * @since 26.1.0 static
     */
    txPowerLevel?: int;

    /**
     * Broadcast data set of the discovered device, which is parsed from the data field of the raw data.
     *
     * <br>- The key of the map indicates the broadcast data type, and the value indicates the content of the corresponding
     * data type. For example, in the advertisingDataMap field, the value corresponding to the key 0x0A indicates the
     * txPowerLevel value.
     * <br>- If the broadcast packet carries any broadcast data content, this field has a value. Otherwise, the content is
     * undefined.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 22 dynamic
     * @since 26.1.0 static
     */
    advertisingDataMap?: Map<int, Uint8Array>;
  }

  /**
   * Defines the scan report.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   * @since 23 static
   */
  interface ScanReport {
    /**
     * Type of the scan report.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 15 dynamic
     * @since 23 static
     */
    reportType: ScanReportType;
    /**
     * Scan result to be reported upon scanning advertising packets that meet the filter criteria.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 15 dynamic
     * @since 23 static
     */
    scanResult: Array<ScanResult>;
  }

  /**
   * Defines the BLE advertising parameters.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  interface AdvertiseSetting {
    /**
     * Advertising interval.
     *
     * The value range is [32, 16777215], in slots. One slot represents 0.625 ms. The default value is **1600**.
     *
     * The maximum value is **16384** for traditional advertising.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    interval?: int;
    /**
     * Transmit power. The value range is [–127, 1], in dBm. The default value is **–7**.
     *
     * Considering performance and power consumption, the recommended parameter values are as follows: **1** for high
     * level, **-7** for medium level, and **-15** for low level.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    txPower?: int;
    /**
     * Whether the advertising is connectable. The value **true** indicates that the advertising is connectable, and the
     * value false indicates the opposite. The default value is **true**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    connectable?: boolean;
    /**
     * Whether to use extended advertising. The value **false** indicates that the traditional advertising is used, and
     * the maximum packet length is 31 bytes. The value **true** indicates that the extended advertising is used, and
     * the maximum packet length is determined by the Bluetooth chip capability. false
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    isExtended?: boolean;
  }

  /**
   * Defines the BLE advertising packet data, which can also be used in the response to a scan request. Both traditional
   * advertising and extended advertising are supported. The maximum length of a traditional advertising packet is 31
   * bytes, and the maximum length of an extended advertising packet is determined by the Bluetooth chip capability. The
   * advertising will fail if the maximum length is exceeded.
   *
   * <br>- In the traditional advertising mode, when all parameters are included (especially the advertising name, which is
   * set by **includeDeviceName** or **advertiseName**), pay attention to the length of advertising packets.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  interface AdvertiseData {
    /**
     * Service UUID.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    serviceUuids: Array<string>;
    /**
     * Manufacturer data.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    manufactureData: Array<ManufactureData>;
    /**
     * Service data.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    serviceData: Array<ServiceData>;
    /**
     * Whether to include the device name as the advertising name.
     *
     * The value **true** means to include the Bluetooth device name, and the value **false** means the opposite. The
     * default value is **false**.
     *
     * If the application needs to customize an advertising name, **advertiseName** can be used. This parameter cannot
     * be used with **advertiseName**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    includeDeviceName?: boolean;
    /**
     * Whether to include the transmit power.
     *
     * The value **true** means to include the transmit power, and the value **false** means the opposite. The default
     * value is **false**.
     *
     * This parameter occupies three bytes.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 18 dynamic
     * @since 23 static
     */
    includeTxPower?: boolean;
    /**
     * Custom advertising name. If this parameter is not set, the custom advertising name is not carried by default.
     *
     * This parameter cannot be used with **includeDeviceName**.
     *
     * [ohos.permission.MANAGE_BLUETOOTH_ADVERTISER_NAME](docroot://security/AccessToken/restricted-permissions.md#ohospermissionmanage_bluetooth_advertiser_name)
     *
     * @permission ohos.permission.MANAGE_BLUETOOTH_ADVERTISER_NAME
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    advertiseName?: string;
  }

  /**
   * Defines the parameters for initial BLE advertising.
   *
   * According to the Bluetooth protocol, in extended advertising mode (that is, when
   * [isExtended]{@link ble.AdvertiseSetting} is set to **true**), the advertising parameter
   * [connectable]{@link ble.AdvertiseSetting} and the advertising response packet
   * [advResponse]{@link ble.startAdvertising} cannot coexist. That is, if [connectable]{@link ble.AdvertiseSetting} is
   * set to **true**, [advResponse]{@link ble.startAdvertising} must be empty; if
   * [connectable]{@link ble.AdvertiseSetting} is set to **false**, [advResponse]{@link ble.startAdvertising} cannot be
   * empty.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @since 11 dynamic
   * @since 23 static
   */
  interface AdvertisingParams {
    /**
     * Advertising settings.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @since 11 dynamic
     * @since 23 static
     */
    advertisingSettings: AdvertiseSetting;
    /**
     * Advertising data.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @since 11 dynamic
     * @since 23 static
     */
    advertisingData: AdvertiseData;
    /**
     * Advertising response. If this parameter is not specified, the advertising response is not carried. In extended
     * advertising mode (when **isExtended** is set to **true**), this parameter cannot coexist with **connectable**.
     * When **connectable** is set to **true**, this parameter must be left empty. When **connectable** is set to
     * **false**, this parameter cannot be left empty.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @since 11 dynamic
     * @since 23 static
     */
    advertisingResponse?: AdvertiseData;
    /**
     * Advertising duration. The value range is [1, 65535], in 10 ms.
     *
     * If this parameter is not specified or set to **0**, advertising packets are sent continuously.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 11 dynamic
     * @since 23 static
     */
    duration?: int;
  }

  /**
   * Defines the parameters for enabling BLE advertising.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 11 dynamic
   * @since 23 static
   */
  interface AdvertisingEnableParams {
    /**
     * Advertising ID. The value is assigned when [ble.startAdvertising]{@link ble.startAdvertising} is called to start
     * advertising for the first time.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 11 dynamic
     * @since 23 static
     */
    advertisingId: int;
    /**
     * Advertising duration. The value range is [1, 65535], in 10 ms.
     *
     * If this parameter is not specified or set to **0**, advertising packets are sent continuously.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 11 dynamic
     * @since 23 static
     */
    duration?: int;
  }

  /**
   * Defines the parameters for disabling BLE advertising.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 11 dynamic
   * @since 23 static
   */
  interface AdvertisingDisableParams {
    /**
     * Advertising ID. The value is assigned when [ble.startAdvertising]{@link ble.startAdvertising} is called to start
     * advertising for the first time.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 11 dynamic
     * @since 23 static
     */
    advertisingId: int;
  }

  /**
   * Defines the BLE advertising status information.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @since 11 dynamic
   * @since 23 static
   */
  interface AdvertisingStateChangeInfo {
    /**
     * Advertising ID. It is assigned in initial advertising and is used to identify subsequent advertising operations.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @since 11 dynamic
     * @since 23 static
     */
    advertisingId: int;
    /**
     * BLE advertising status.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @since 11 dynamic
     * @since 23 static
     */
    state: AdvertisingState;
  }

  /**
   * Defines the manufacturer data in the BLE advertising packet data.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  interface ManufactureData {
    /**
     * Manufacturer ID allocated by the Bluetooth Special Interest Group (SIG).
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    manufactureId: int;
    /**
     * Manufacturer data.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    manufactureValue: ArrayBuffer;
  }

  /**
   * Represents the service data in the BLE advertising packet data.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  interface ServiceData {
    /**
     * Service UUID.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    serviceUuid: string;
    /**
     * Service data.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    serviceValue: ArrayBuffer;
  }

  /**
   * Defines the scan filters for BLE advertising packet data. Only advertising packets that meet the filter criteria
   * are reported.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  interface ScanFilter {
    /**
     * BLE device address. Example: XX:XX:XX:XX:XX:XX If both this parameter and **address** are set, the value of
     * **address** is used and this parameter does not take effect.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    deviceId?: string;
    /**
     * BLE device address and address type.
     *
     * Compared with **deviceId**, this parameter can be used to specify both the BLE device address and address type to
     * filter BLE advertising packets.
     *
     * If both this parameter and **deviceId** are specified, only this parameter takes effect.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    address?: BluetoothAddress;
    /**
     * Identity Resolving Key (IRK), which is used to filter the BLE advertising packet that carries the resolvable
     * private address ([BluetoothRawAddressType]{@link @ohos.bluetooth.common:common.BluetoothRawAddressType}).
     *
     * The resolvable private address of a Bluetooth device changes over time. If the IRK and public address or static
     * random address of the device are known, BLE advertising packets sent by the same Bluetooth device at different
     * times can be filtered.
     *
     * When this parameter is used, the address and address type must be specified by the address parameters in
     * [ScanFilter]{@link ble.ScanFilter}. The address must be a valid public address or static random address,
     * [addressType]{@link @ohos.bluetooth.common:common.BluetoothAddressType} must be set to **REAL**, and
     * [rawAddressType]{@link @ohos.bluetooth.common:common.BluetoothRawAddressType} must be set based on the actual
     * address. Otherwise, BLE broadcast packets carrying resolvable private addresses cannot be correctly filtered.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    irk?: Uint8Array;

    /**
     * BLE device name.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    name?: string;

    /**
     * Service UUID. This parameter is usually carried in the broadcast packets of a peripheral device, indicating the
     * service UUID supported by the peripheral device. for example, 00001888-0000-1000-8000-00805f9b34fb.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    serviceUuid?: string;

    /**
     * Service UUID mask. This parameter can be used with **serviceUuid** to filter specific service UUIDs. Example:
     * FFFFFFFF-FFFF-FFFF-FFFF-FFFFFFFFFFFF
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    serviceUuidMask?: string;

    /**
     * Service solicitation UUID. This parameter is usually carried in the broadcast packets of a central device,
     * indicating the UUID of the service that the central device wants to search for. Example: 00001888-0000-1000-8000-
     * 00805F9B34FB
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    serviceSolicitationUuid?: string;

    /**
     * Service solicitation UUID mask. This parameter can be used with **serviceSolicitationUuid** to filter specific
     * service solicitation UUIDs. Example: FFFFFFFF-FFFF-FFFF-FFFF-FFFFFFFFFFFF
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    serviceSolicitationUuidMask?: string;

    /**
     * Service data, for example, [0x90,0x00,0xF1,0xF2].
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    serviceData?: ArrayBuffer;

    /**
     * Service data mask. This parameter can be used with **serviceData** to filter specific service data. Example:
     * [0xFF,0xFF,0xFF,0xFF]
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    serviceDataMask?: ArrayBuffer;

    /**
     * Manufacturer ID, for example, 0x0006.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    manufactureId?: int;

    /**
     * Manufacturer data. This parameter can be used with **manufactureId** to filter specific manufacturers. Example:
     * [0x1F,0x2F,0x3F]
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    manufactureData?: ArrayBuffer;

    /**
     * Manufacturer data mask. This parameter can be used with **manufactureData** to filter specific manufacturer data.
     * Example: [0xFF,0xFF,0xFF]
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    manufactureDataMask?: ArrayBuffer;

    /**
     * RSSI threshold, in dBm. The value range can be [–128, 127] according to the Bluetooth protocol. You are advised
     * to set a value in the range of [–90, 127].
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    rssiThreshold?: int;
  }

  /**
   * Defines the scan options.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  interface ScanOptions {
    /**
     * Delay for reporting the scan result, in ms. The default value is **0**. This parameter is used together with
     * [ScanReportMode]{@link ble.ScanReportMode}.
     *
     * <br>- This parameter does not take effect in normal and geofence scan reporting modes. The advertising packets that
     * meet the filtering criteria are reported immediately.
     * <br>- This parameter takes effect in batch scan reporting mode. The advertising packets that meet the filtering
     * criteria are stored in the cache queue and reported after the specified delay. If this parameter is not set or
     * its value is in the range of
     * [0, 5000), the Bluetooth subsystem sets the delay to **5000** by default. If the number of advertising packets that meet the filtering criteria exceeds the hardware's cache capability within the specified delay, the Bluetooth subsystem reports the scan result in advance.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    interval?: int;
    /**
     * Scan mode. The default value is **SCAN_MODE_LOW_POWER**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    dutyMode?: ScanDuty;
    /**
     * Hardware match mode. The default value is **MATCH_MODE_AGGRESSIVE**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    matchMode?: MatchMode;
    /**
     * Physical channel type. The default value is **PHY_LE_1M**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice
     * @since 12 dynamic
     * @since 23 static
     */
    phyType?: PhyType;
    /**
     * Reporting mode. The default value is **NORMAL**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 15 dynamic
     * @since 23 static
     */
    reportMode?: ScanReportMode;
    /**
     * Whether to use extended scanning. The value **false** indicates traditional scanning is used; the value **true**
     * indicates extended scanning is used. false
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    isExtended?: boolean;
    /**
     * Configuration of scan enhance mode.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    scanEnhanceMode?: ScanEnhanceMode;
  }

  /**
   * Describes the properties supported by a GATT characteristic. The properties determine how the characteristic and
   * its descriptors are used and accessed.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  interface GattProperties {
    /**
     * Whether the write operation is supported.
     *
     * The value **true** indicates that the write operation is supported and a response is required, and the value
     * **false** indicates that the write operation is not supported. The default value is **true**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    write?: boolean;
    /**
     * Whether the write operation is supported.
     *
     * The value **true** indicates that the write operation is supported without requiring a response, and the value
     * **false** indicates that the write operation is not supported. The default value is **true**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    writeNoResponse?: boolean;
    /**
     * Whether the read operation is supported.
     *
     * **true** if supported; **false** otherwise. The default value is **true**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    read?: boolean;
    /**
     * Whether the notification operation is supported.
     *
     * The value **true** indicates that the notification operation is supported without requiring a confirmation
     * response, and the value **false** indicates the notification operation is not supported. false
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    notify?: boolean;
    /**
     * Whether the indication operation is supported.
     *
     * The value **true** indicates that the indication operation is supported with requiring a confirmation response,
     * and the value **false** indicates the indication operation is not supported. false
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    indicate?: boolean;

    /**
     * Whether the characteristic can be sent by the server in advertising packets.
     *
     * The value **true** indicates that the characteristic can be sent by the server as
     * [ServiceData]{@link ble.ServiceData} in advertising packets, and the value **false** indicates the opposite.
     * false
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice
     * @since 20 dynamic
     * @since 23 static
     */
    broadcast?: boolean;

    /**
     * Whether the characteristic can be written with a signature.
     *
     * The value **true** indicates that the characteristic can be written with a signature, and the value **false**
     * indicates the opposite. Set this parameter to **true** if you want to replace the encryption process with
     * signature verification. Ensure that **writeSigned** or **writeSignedMitm** in
     * [GattPermissions]{@link ble.GattPermissions} is also set to **true**. Otherwise, this parameter does not take
     * effect. false
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice
     * @since 20 dynamic
     * @since 23 static
     */
    authenticatedSignedWrite?: boolean;

    /**
     * Whether the characteristic has extended attributes.
     *
     * The value **true** indicates that the characteristic has extended attributes, and the value **false** indicates
     * the opposite. false
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice
     * @since 20 dynamic
     * @since 23 static
     */
    extendedProperties?: boolean;
  }

  /**
   * Defines the permissions required for GATT characteristic or descriptor read/write operations.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   * @since 23 static
   */
  interface GattPermissions {
    /**
     * Whether reading characteristics or descriptors is allowed.
     *
     * **true** to enable, **false** otherwise. The default value is **true**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice
     * @since 20 dynamic
     * @since 23 static
     */
    read?: boolean;

    /**
     * Whether the characteristic or descriptor needs to be encrypted before being read.
     *
     * The value **true** indicates that the characteristic or descriptor needs to be encrypted before being read, and
     * the value **false** indicates the opposite. The default value is **false**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice
     * @since 20 dynamic
     * @since 23 static
     */
    readEncrypted?: boolean;

    /**
     * Whether the characteristic or descriptor to be read needs to be encrypted to prevent man-in-the-middle (MITM)
     * attacks.
     *
     * Enabling encryption helps to prevent data from being tampered with by a third party. The value **true** means to
     * enable encryption, and the value **false** indicates the opposite. The default value is **false**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice
     * @since 20 dynamic
     * @since 23 static
     */
    readEncryptedMitm?: boolean;

    /**
     * Whether writing characteristics or descriptors is allowed.
     *
     * **true** to enable, **false** otherwise. The default value is **true**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice
     * @since 20 dynamic
     * @since 23 static
     */
    write?: boolean;

    /**
     * Whether the characteristic or descriptor needs to be encrypted before being written.
     *
     * The value **true** indicates that the characteristic or descriptor needs to be encrypted before being written,
     * and the value **false** indicates the opposite. The default value is **false**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice
     * @since 20 dynamic
     * @since 23 static
     */
    writeEncrypted?: boolean;

    /**
     * Whether the characteristic or descriptor to be written needs to be encrypted to prevent MITM attacks.
     *
     * The value **true** means to enable encryption, and the value **false** indicates the opposite. The default value
     * is **false**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice
     * @since 20 dynamic
     * @since 23 static
     */
    writeEncryptedMitm?: boolean;

    /**
     * Whether the characteristic or descriptor needs to be signed before being written.
     *
     * The value **true** means to enable encryption, and the value **false** indicates the opposite. The default value
     * is **false**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice
     * @since 20 dynamic
     * @since 23 static
     */
    writeSigned?: boolean;

    /**
     * Whether the characteristic or descriptor to be written needs to be signed to prevent MITM attacks.
     *
     * The value **true** means to enable encryption, and the value **false** indicates the opposite. The default value
     * is **false**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice
     * @since 20 dynamic
     * @since 23 static
     */
    writeSignedMitm?: boolean;
  }

  /**
   * Information reported by the Bluetooth subsystem to the application after the client calls the
   * [writeCharacteristicValueWithContext]{@link ble.GattClientDevice.writeCharacteristicValueWithContext} API and
   * receives a response from the server.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 23 dynamic
   * @since 26.1.0 static
   */
  interface GattRspContext {
    /**
     * Time when the local end receives the GATT response message from the peer end, in the UNIX timestamp format. The
     * value is in microseconds.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    timestamp: long;
  }

  /**
   * Enumerates the physical channel types of the link.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 23 dynamic
   * @since 26.1.0 static
   */
  interface PhyValue {
    /**
     * Type of the physical channel on the sender.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    txPhy: BlePhy;
    /**
     * Type of the physical channel on the receiver.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    rxPhy: BlePhy;
    /**
     * Encoding mode of the physical channel whose type is [BLE_PHY_CODED]{@link ble.BlePhy}.
     *
     * The default value is **0**, indicating that no specific encoding mode is specified and the Bluetooth subsystem
     * determines the encoding mode.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    phyMode?: CodedPhyMode;
  }

  /**
   * Describes the parameters of a GATT connection.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   * @since 26.1.0 static
   */
  interface GattSetting {
    /**
     * Whether to directly connect to the remote device or automatically connect to the remote device when it is
     * available. The value **true** indicates that the remote device is automatically connected when it is available,
     * and the value **false** indicates that the remote device is directly connected. false
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    autoConnect?: boolean;
    /**
     * Transport type of the connection. The default value is **TRANSPORT_LE**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    transport?: BluetoothTransport;
  }

  /**
   * Describes the configuration of scan enhance mode.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   * @since 26.1.0 static
   */
  interface ScanEnhanceMode {
    /**
     * The mode of scan enhance.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    enhanceMode: EnhanceMode;
    /**
     * The duration of scan enhance.
     * The value range is all integers.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    timeout: int;
  }

  /**
   * Describes the GATT flow control congestion state of a GATT connection.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  interface CongestionChangeState {
    /**
     * Indicates the peer device address.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    deviceId: string;
    /**
     * Indicates whether the GATT connection is congested.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    congested: boolean;
  }

  /**
   * Enumerates GATT characteristic write modes.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  enum GattWriteType {
    /**
     * The peer Bluetooth device needs to send a confirmation after the write operation is complete.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    WRITE = 1,
    /**
     * The peer Bluetooth device does not need to send a confirmation after the write operation is complete.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    WRITE_NO_RESPONSE = 2
  }

  /**
   * Enumerates scan modes.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  enum ScanDuty {
    /**
     * Low-power mode, which features lower power consumption but lower performance.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    SCAN_MODE_LOW_POWER = 0,
    /**
     * Balanced mode, which features balanced performance and power consumption.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    SCAN_MODE_BALANCED = 1,
    /**
     * Low-latency mode, which features high performance but high power consumption.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    SCAN_MODE_LOW_LATENCY = 2
  }

  /**
   * Enumerates the hardware match modes of BLE scan filters.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  enum MatchMode {
    /**
     * Reports advertising packets only if their signal strength is relatively low or they are transmitted sparsely
     * within a short period of time.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    MATCH_MODE_AGGRESSIVE = 1,
    /**
     * Reports advertising packets only if their signal strength is high or they are transmitted intensively within a
     * short period of time.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    MATCH_MODE_STICKY = 2
  }

  /**
   * Enumerates BLE advertising states.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @since 11 dynamic
   * @since 23 static
   */
  enum AdvertisingState {
    /**
     * After [startAdvertising]{@link ble.startAdvertising} is called, advertising is successfully started and related
     * resources are allocated.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @since 11 dynamic
     * @since 23 static
     */
    STARTED = 1,
    /**
     * After [enableAdvertising]{@link ble.enableAdvertising} is called, advertising is enabled successfully.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 11 dynamic
     * @since 23 static
     */
    ENABLED = 2,
    /**
     * After [disableAdvertising]{@link ble.disableAdvertising} is called, advertising is disabled successfully.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 11 dynamic
     * @since 23 static
     */
    DISABLED = 3,
    /**
     * After [stopAdvertising]{@link ble.stopAdvertising} is called, advertising is disabled successfully and the
     * resources allocated during initial advertising are released.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @since 11 dynamic
     * @since 23 static
     */
    STOPPED = 4
  }

  /**
   * Enumerates the physical channels that are used to receive BLE advertising packets.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform [since 13]
   * @atomicservice
   * @since 12 dynamic
   * @since 23 static
   */
  enum PhyType {
    /**
     * 1M PHY type.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice
     * @since 12 dynamic
     * @since 23 static
     */
    PHY_LE_1M = 1,
    /**
     * All supported PHY types.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform [since 13]
     * @atomicservice
     * @since 12 dynamic
     * @since 23 static
     */
    PHY_LE_ALL_SUPPORTED = 255
  }

  /**
   * Enumerates scan result reporting modes.
   *
   * <!--Table: 20%; 10%; 70%-->
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   * @since 23 static
   */
  enum ScanReportMode {
    /**
     * Conventional reporting mode. The BLE advertising packets that meet the filter criteria are reported immediately
     * after being scanned.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 15 dynamic
     * @since 23 static
     */
    NORMAL = 1,
    /**
     * Batch scan reporting mode.
     *
     * <br>- In this mode, you need to use the APIs in the [BleScanner]{@link ble.BleScanner} class to initiate scanning.
     * <br>- This mode reduces the frequency at which scan results are reported, enabling the system to remain in sleep mode
     * for extended periods and thus reducing the overall power consumption of the device.
     * <br>- In this mode, the BLE advertising packets that meet the filtering criteria are not reported immediately.
     * Instead, they are reported after being cached for a period of time (specified by **interval** in
     * [ScanOptions]{@link ble.ScanOptions}).
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice
     * @since 19 dynamic
     * @since 23 static
     */
    BATCH = 2,
    /**
     * Low-sensitivity geofence reporting mode.
     *
     * <br>- In this mode, advertising packets are reported only when the device enters or leaves the geofence.
     * <br>- This mode is applicable when the signal strength is relatively high and advertising packets are transmitted
     * densely within a short period of time.
     * <br>- When advertising packets are detected for the first time, the device enters the geofence and reporting is
     * triggered once.
     * <br>- If no advertising packets are detected within the specified period of time, the device leaves the geofence and
     * reporting is triggered once.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 18 dynamic
     * @since 23 static
     */
    FENCE_SENSITIVITY_LOW = 10,
    /**
     * High-sensitivity geofence reporting mode.
     *
     * <br>- In this mode, advertising packets are reported only when the device enters or leaves the geofence.
     * <br>- This mode is applicable when the signal strength is relatively low and advertising packets are transmitted
     * sparsely within a short period of time.
     * <br>- When advertising packets are detected for the first time, the device enters the geofence and reporting is
     * triggered once.
     * <br>- If no advertising packets are detected within the specified period of time, the device leaves the geofence and
     * reporting is triggered once.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 18 dynamic
     * @since 23 static
     */
    FENCE_SENSITIVITY_HIGH = 11
  }

  /**
   * Enumerates scan report types.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   * @since 23 static
   */
  enum ScanReportType {
    /**
     * Triggers reporting when BLE advertising packets that meet the filter criteria are found. It applies to both the
     * conventional and geofence reporting modes.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 15 dynamic
     * @since 23 static
     */
    ON_FOUND = 1,
    /**
     * Triggers reporting when no BLE advertising packets that meet the filter criteria are found. It applies only to
     * the geofence reporting mode.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 15 dynamic
     * @since 23 static
     */
    ON_LOST = 2,
    /**
     * Triggers reporting when BLE advertising packets that meet the filter criteria are found. The reporting interval
     * is the value of **interval** in [ScanOptions]{@link ble.ScanOptions}. It applies only to the batch reporting mode
     * ([BATCH]{@link ble.ScanReportMode}).
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @atomicservice
     * @since 19 dynamic
     * @since 26.1.0 static
     */
    ON_BATCH = 3
  }

  /**
   * Enumerates the profile types of the local device.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 21 dynamic
   * @since 26.1.0 static
   */
  enum BleProfile {
    /**
     * The local device serves as both the client and server in the GATT link.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 21 dynamic
     * @since 26.1.0 static
     */
    GATT = 1,
    /**
     * The local device serves as the client in the GATT link.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 21 dynamic
     * @since 26.1.0 static
     */
    GATT_CLIENT = 2,
    /**
     * The local device serves as the server in the GATT link.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 21 dynamic
     * @since 26.1.0 static
     */
    GATT_SERVER = 3
  }

  /**
   * Enumerates connection parameter types.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @crossplatform
   * @since 22 dynamic
   * @since 26.1.0 static
   */
  enum ConnectionParam {
    /**
     * Low-power mode. Data transmission is slow, but the power consumption is low.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @since 22 dynamic
     * @since 26.1.0 static
     */
    LOW_POWER = 1,
    /**
     * Balanced mode. The delay and power consumption are balanced. If no connection parameter update is requested, this
     * is the default value.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @since 22 dynamic
     * @since 26.1.0 static
     */
    BALANCED = 2,
    /**
     * High-speed mode. Data transmission is fast, but the power consumption is high.
     *
     * <br>- This connection parameter should be used when a large amount of data needs to be quickly transmitted. After the
     * transmission is complete, the BALANCED connection parameter should be requested to reduce power consumption.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @crossplatform
     * @since 22 dynamic
     * @since 26.1.0 static
     */
    HIGH = 3
  }

  /**
   * Enumerates the types of the physical channel of the BLE device.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 23 dynamic
   * @since 26.1.0 static
   */
  enum BlePhy {
    /**
     * 1 Mbit/s physical channel. The theoretical data rate is 1 Mbit/s.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    BLE_PHY_1M = 1,
    /**
     * 2 Mbit/s physical channel. The theoretical data rate is 2 Mbit/s.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    BLE_PHY_2M = 2,
    /**
     * CODED physical channel. This channel is applicable to low-speed but wide-coverage scenarios.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    BLE_PHY_CODED = 3
  }
  /**
   * Enumerates the coding modes for the physical channel whose type is **BLE_PHY_CODED**.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 23 dynamic
   * @since 26.1.0 static
   */
  enum CodedPhyMode {
    /**
     * Adds 1 bit of redundancy information each time 1 bit of valid data is sent. The transmission speed is fast, and
     * the anti-interference capability is strong. This mode is suitable for medium distances (10 m to 100 m). The
     * theoretical data rate is 500 kbit/s.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    BLE_PHY_CODED_S2 = 1,
    /**
     * Adds 7 bits of redundancy information each time 1 bit of valid data is sent. The transmission speed is slow, but
     * the anti-interference capability is stronger. This mode is suitable for long distances (100 m to 300 m). The
     * theoretical data rate is 125 kbit/s.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    BLE_PHY_CODED_S8 = 2
  }

  /**
   * Scan enhance mode.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   * @since 26.1.0 static
   */
  enum EnhanceMode {
    /**
     * Balanced scan performance and other bluetooth service performance.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    BLE_SCAN_ENHANCE_MODE_BALANCED = 0,
    /**
     * The scan performance is improved, and the performance of other bluetooth services is mildly affected.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    BLE_SCAN_ENHANCE_MODE_MEDIUM = 1,
    /**
     * The scan performance is ensured as much as possible, and the performance of other bluetooth services is affected.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    BLE_SCAN_ENHANCE_MODE_FAST = 2,
    /**
     * The scan performance is fully ensured, and the performance of other bluetooth services is aggressively affected.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamic
     * @since 26.1.0 static
     */
    BLE_SCAN_ENHANCE_MODE_ULTRA_FAST = 3
  }
}

export default ble;