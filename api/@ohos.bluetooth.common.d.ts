/*
 * Copyright (c) 2025 Huawei Device Co., Ltd.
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
 * @file Bluetooth Common Module
 * @kit ConnectivityKit
 */

/**
 * This module provides Bluetooth common APIs and parameter types. The first batch of APIs allow applications to specify
 * the MAC address and address type of the target device when calling
 * [connection.pairDevice]{@link @ohos.bluetooth.connection:connection.pairDevice(deviceId: string, callback: AsyncCallback<void>)}.
 *
 * @syscap SystemCapability.Communication.Bluetooth.Core
 * @since 21 dynamic
 * @since 26.1.0 static
 */
declare namespace common {
  /**
   * Defines the address information of a Bluetooth device, including the address and address type.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 21 dynamic
   * @since 26.1.0 static
   */
  export interface BluetoothAddress {
    /**
     * Address of the Bluetooth device, for example, XX:XX:XX:XX:XX:XX.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 21 dynamic
     * @since 26.1.0 static
     */
    address: string;
    /**
     * Address type, which can be the actual or virtual MAC address of the Bluetooth device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 21 dynamic
     * @since 26.1.0 static
     */
    addressType: BluetoothAddressType;
    /**
     * Bluetooth device address type defined by the Bluetooth protocol, which can be **Public** or **Random**. For
     * details about the default value, see the related API description. If no value is passed, the default address type
     * of the system is used.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    rawAddressType?: BluetoothRawAddressType;
  }

  /**
   * Enumerates the Bluetooth device address types defined by the Bluetooth subsystem. The actual MAC address of a
   * Bluetooth device is private information. During device discovery, the Bluetooth subsystem assigns a virtual MAC
   * address to each Bluetooth device and saves the mapping between the virtual MAC address and the actual MAC address.
   * For details about the address types, see
   * [Bluetooth Device Address Type](docroot://connectivity/bluetooth/bluetooth-overview.md#bluetooth-device-address-type).
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 21 dynamic
   * @since 26.1.0 static
   */
  export enum BluetoothAddressType {
    /**
     * Virtual MAC address.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 21 dynamic
     * @since 26.1.0 static
     */
    VIRTUAL = 1,
    /**
     * Actual MAC address.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 21 dynamic
     * @since 26.1.0 static
     */
    REAL = 2
  }

  /**
   * Enumerates the Bluetooth device address types defined by the Bluetooth protocol. For details about the address
   * types, see
   * [Bluetooth Device Address Type](docroot://connectivity/bluetooth/bluetooth-overview.md#bluetooth-device-address-type).
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 23 dynamic
   * @since 26.1.0 static
   */
  export enum BluetoothRawAddressType {
    /**
     * Public device address type, which is allocated by the IEEE and is globally unique. The address remains unchanged
     * permanently.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    PUBLIC = 0,
    /**
     * Random device address type, which is randomly generated and includes sub-types such as static random address and
     * private random address. The address may change periodically.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    RANDOM = 1
  }
}

export default common;