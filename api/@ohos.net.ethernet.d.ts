/*
 * Copyright (C) 2022-2024 Huawei Device Co., Ltd.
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
 * @file Ethernet Connection Management
 * @kit NetworkKit
 */

import type { AsyncCallback, Callback } from './@ohos.base';
import type connection from './@ohos.net.connection';

/**
 * Provides Ethernet connection management capabilities, including wired network capabilities and obtaining
 * IP address information of the wired network.
 *
 * @syscap SystemCapability.Communication.NetManager.Ethernet
 * @since 9 dynamic
 * @since 26.0.1 static
 */
declare namespace ethernet {
  /**
   * Defines the network proxy configuration.
   *
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @since 10 dynamic
   * @since 26.0.1 static
   */
  type HttpProxy = connection.HttpProxy;

  /**
   * This command is used to obtain the configuration information of a specified network adapter. Use callback
   * asynchronous callback.
   *
   * @permission ohos.permission.GET_NETWORK_INFO
   * @param { string } iface - Ethernet NIC name, for example, eth0. You can run the
   *     [getMacAddress]{@link @ohos.net.ethernet:getMacAddress} command to obtain the name. Returns 2201005 when a
   *     non-Ethernet NIC or name does not exist.
   * @param { AsyncCallback<InterfaceConfiguration> } callback - Callback function. Returns the configuration
   *     information for the specified network interface.
   * @throws { BusinessError } 201 - Permission denied.
   * @throws { BusinessError } 202 - Non-system applications use system APIs.
   * @throws { BusinessError } 401 - Parameter error.
   * @throws { BusinessError } 2200001 - Invalid parameter value.
   * @throws { BusinessError } 2200002 - Failed to connect to the service.
   * @throws { BusinessError } 2200003 - System internal error.
   * @throws { BusinessError } 2201005 - Device information does not exist.
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @systemapi Hide this for inner system use.
   * @stagemodelonly
   * @since 9 dynamic
   * @since 26.0.1 static
   */
  function getIfaceConfig(iface: string, callback: AsyncCallback<InterfaceConfiguration>): void;

  /**
   * This command is used to obtain the configuration information of a specified network adapter. Use Promise
   * asynchronous callbacks.
   *
   * @permission ohos.permission.GET_NETWORK_INFO
   * @param { string } iface - Ethernet NIC name, for example, eth0. You can run the
   *     [getMacAddress]{@link @ohos.net.ethernet:getMacAddress} command to obtain the name. Returns 2201005 when a
   *     non-Ethernet NIC or name does not exist.
   * @returns { Promise<InterfaceConfiguration> }Promise object that returns the configuration information of the
   *     specified network interface.
   * @throws { BusinessError } 201 - Permission denied.
   * @throws { BusinessError } 202 - Non-system applications use system APIs.
   * @throws { BusinessError } 401 - Parameter error.
   * @throws { BusinessError } 2200001 - Invalid parameter value.
   * @throws { BusinessError } 2200002 - Failed to connect to the service.
   * @throws { BusinessError } 2200003 - System internal error.
   * @throws { BusinessError } 2201005 - Device information does not exist.
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @systemapi Hide this for inner system use.
   * @stagemodelonly
   * @since 9 dynamic
   * @since 26.0.1 static
   */
  function getIfaceConfig(iface: string): Promise<InterfaceConfiguration>;

  /**
   * Sets the network interface configuration. This API uses an asynchronous callback to return the result.
   *
   * @permission ohos.permission.CONNECTIVITY_INTERNAL
   * @param { string } iface - Interface name.
   * @param { InterfaceConfiguration } ic - Network interface configuration to set.
   * @param { AsyncCallback<void> } callback - Callback used to return the result. If the operation is successful, the
   *     return result is empty. If the operation fails, an error code is returned.
   * @throws { BusinessError } 201 - Permission denied.
   * @throws { BusinessError } 202 - Non-system applications use system APIs.
   * @throws { BusinessError } 401 - Parameter error.
   * @throws { BusinessError } 2200001 - Invalid parameter value.
   * @throws { BusinessError } 2200002 - Failed to connect to the service.
   * @throws { BusinessError } 2200003 - System internal error.
   * @throws { BusinessError } 2201004 - Invalid Ethernet profile.
   * @throws { BusinessError } 2201005 - Device information does not exist.
   * @throws { BusinessError } 2201006 - Ethernet device not connected.
   * @throws { BusinessError } 2201007 - Ethernet failed to write user configuration information.
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 26.0.1 static
   */
  function setIfaceConfig(iface: string, ic: InterfaceConfiguration, callback: AsyncCallback<void>): void;

  /**
   * Sets the network interface configuration. This API uses a promise to return the result.
   *
   * @permission ohos.permission.CONNECTIVITY_INTERNAL
   * @param { string } iface - Interface name.
   * @param { InterfaceConfiguration } ic - Network interface configuration to set.
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 201 - Permission denied.
   * @throws { BusinessError } 202 - Non-system applications use system APIs.
   * @throws { BusinessError } 401 - Parameter error.
   * @throws { BusinessError } 2200001 - Invalid parameter value.
   * @throws { BusinessError } 2200002 - Failed to connect to the service.
   * @throws { BusinessError } 2200003 - System internal error.
   * @throws { BusinessError } 2201004 - Invalid Ethernet profile.
   * @throws { BusinessError } 2201005 - Device information does not exist.
   * @throws { BusinessError } 2201006 - Ethernet device not connected.
   * @throws { BusinessError } 2201007 - Ethernet failed to write user configuration information.
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 26.0.1 static
   */
  function setIfaceConfig(iface: string, ic: InterfaceConfiguration): Promise<void>;

  /**
   * Checks whether the interface is active. This API uses an asynchronous callback to return the result.
   *
   * @permission ohos.permission.GET_NETWORK_INFO
   * @param { string } iface - Interface name. If this parameter is left empty, the API checks for any active network
   *     interface.
   * @param { AsyncCallback<int> } callback - Callback used to return the result. The value **1** means that the network
   *     interface is active, **0** means that the network interface is inactive, and any other value means that an
   *     error has occurred.
   * @throws { BusinessError } 201 - Permission denied.
   * @throws { BusinessError } 202 - Non-system applications use system APIs.
   * @throws { BusinessError } 401 - Parameter error.
   * @throws { BusinessError } 2200001 - Invalid parameter value.
   * @throws { BusinessError } 2200002 - Failed to connect to the service.
   * @throws { BusinessError } 2200003 - System internal error.
   * @throws { BusinessError } 2201005 - Device information does not exist.
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 26.0.1 static
   */
  function isIfaceActive(iface: string, callback: AsyncCallback<int>): void;

  /**
   * Checks whether the interface is active. This API uses a promise to return the result.
   *
   * @permission ohos.permission.GET_NETWORK_INFO
   * @param { string } iface - Interface name. If this parameter is left empty, the API checks for any active network
   *     interface.
   * @returns { Promise<int> } Promise used to return the result. 1 if activated; 0 if not activated; otherwise, an
   *     error code indicating the failure to obtain the result.
   * @throws { BusinessError } 201 - Permission denied.
   * @throws { BusinessError } 202 - Non-system applications use system APIs.
   * @throws { BusinessError } 401 - Parameter error.
   * @throws { BusinessError } 2200001 - Invalid parameter value.
   * @throws { BusinessError } 2200002 - Failed to connect to the service.
   * @throws { BusinessError } 2200003 - System internal error.
   * @throws { BusinessError } 2201005 - Device information does not exist.
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 26.0.1 static
   */
  function isIfaceActive(iface: string): Promise<int>;

  /**
   * Obtains the active network interfaces. This API uses an asynchronous callback to return the result.
   *
   * @permission ohos.permission.GET_NETWORK_INFO
   * @param { AsyncCallback<Array<string>> } callback - Callback used to return the result. The return value is the
   *     corresponding interface name.
   * @throws { BusinessError } 201 - Permission denied.
   * @throws { BusinessError } 202 - Non-system applications use system APIs.
   * @throws { BusinessError } 2200002 - Failed to connect to the service.
   * @throws { BusinessError } 2200003 - System internal error.
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 26.0.1 static
   */
  function getAllActiveIfaces(callback: AsyncCallback<Array<string>>): void;

  /**
   * Obtains the active network interfaces. This API uses a promise to return the result.
   *
   * @permission ohos.permission.GET_NETWORK_INFO
   * @returns { Promise<Array<string>> } Promise used to return the result. The return value is the corresponding
   *     interface name.
   * @throws { BusinessError } 201 - Permission denied.
   * @throws { BusinessError } 202 - Non-system applications use system APIs.
   * @throws { BusinessError } 2200002 - Failed to connect to the service.
   * @throws { BusinessError } 2200003 - System internal error.
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 26.0.1 static
   */
  function getAllActiveIfaces(): Promise<Array<string>>;

  /**
   * Registers the event of listening on the status change of the Ethernet adapter. This event is triggered when an
   * Ethernet card is added, removed, or the link activation status changes. After the listener is registered, the
   * system does not receive the notification of the current network adapter status immediately. The callback is
   * triggered only when the network adapter status changes. If the same callback function is invoked repeatedly, the
   * callback function takes effect only once, and no repeated notification is received. To register multiple listeners,
   * use different callback functions. Each callback function receives event notifications.
   *
   * @permission ohos.permission.GET_NETWORK_INFO
   * @param { 'interfaceStateChange' } type - Type of the subscribed event. 'interfaceStateChange': Registers the
   *     event for listening on the status change of the Ethernet adapter.
   * @param { Callback<{ iface: string, active: boolean }> } callback - Callback function, which is used to return
   *     the result. [since 10 - 10]
   * @param { Callback<InterfaceStateInfo> } callback - Callback invoked to return the Ethernet card status information.
   *     [since 11]
   * @throws { BusinessError } 201 - Permission denied.
   * @throws { BusinessError } 202 - Non-system applications use system APIs.[since 10 - 26.0.1]
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @systemapi [since 10 - 26.0.1]
   * @publicapi [since 26.1.0]
   * @stagemodelonly
   * @since 10 dynamic
   */
  function on(type: 'interfaceStateChange', callback: Callback<InterfaceStateInfo>): void;

  /**
   * Registers the event for listening on the status change of the Ethernet adapter. This event is triggered when an
   * Ethernet card is connected, removed, or the link activation status changes. After the listener is registered, the
   * system does not receive the notification of the current network adapter status immediately. The callback is
   * triggered only when the network adapter status changes. The same callback function repeatedly invokes
   * onInterfaceStateChange only once, and no repeated notification is received. To register multiple listeners, use
   * different callback functions. Each callback function receives event notifications.
   *
   * @permission ohos.permission.GET_NETWORK_INFO
   * @param { Callback<InterfaceStateInfo> } callback - Callback function, which returns the status information of
   *     the Ethernet adapter.
   * @throws { BusinessError } 201 - Permission denied.
   * @throws { BusinessError } 202 - Non-system applications use system APIs.[since 26.0.1 - 26.0.1]
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @systemapi [since 26.0.1 - 26.0.1]
   * @publicapi [since 26.1.0]
   * @stagemodelonly
   * @since 26.0.1 static
   */
  function onInterfaceStateChange(callback: Callback<InterfaceStateInfo>): void;

  /**
   * Deregisters the event of monitoring the status change of the Ethernet adapter.
   *
   * @permission ohos.permission.GET_NETWORK_INFO
   * @param { 'interfaceStateChange' } type - Indicates the type of the unsubscription event.
   *     'interfaceStateChange': deregisters the event of listening on the status change of the Ethernet adapter.
   * @param { Callback<{ iface: string, active: boolean }> } callback - Callback function, which is used to return
   *     the result. [since 10 - 10]
   * @param { Callback<InterfaceStateInfo> } callback - Callback function. You can specify the incoming callback to
   *     cancel the corresponding subscription, or do not specify the callback to cancel all subscriptions. [since 11]
   * @throws { BusinessError } 201 - Permission denied.
   * @throws { BusinessError } 202 - Non-system applications use system APIs.[since 10 - 26.0.1]
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @systemapi [since 10 - 26.0.1]
   * @publicapi [since 26.1.0]
   * @stagemodelonly
   * @since 10 dynamic
   */
  function off(type: 'interfaceStateChange', callback?: Callback<InterfaceStateInfo>): void;

  /**
   * Deregisters the event of listening to the status change of the Ethernet adapter.
   *
   * @permission ohos.permission.GET_NETWORK_INFO
   * @param { Callback<InterfaceStateInfo> } [callback] - Callback function. You can specify the incoming callback
   *     to cancel the corresponding subscription, or do not specify the callback to cancel all subscriptions.
   * @throws { BusinessError } 201 - Permission denied.
   * @throws { BusinessError } 202 - Non-system applications use system APIs.[since 26.0.1 - 26.0.1]
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @systemapi [since 26.0.1 - 26.0.1]
   * @publicapi [since 26.1.0]
   * @stagemodelonly
   * @since 26.0.1 static
   */
  function offInterfaceStateChange(callback?: Callback<InterfaceStateInfo>): void;

  /**
   * Obtains the names of all Ethernet NICs and the MAC address information of the corresponding NICs. This API uses a
   * promise to return the result.
   *
   * @permission ohos.permission.GET_ETHERNET_LOCAL_MAC
   * @returns { Promise<Array<MacAddressInfo>> } Promise used to return the names of all Ethernet NICs and the
   *     corresponding MAC address information.
   * @throws { BusinessError } 201 - Permission denied.
   * @throws { BusinessError } 2200002 - Operation failed. Cannot connect to service.
   * @throws { BusinessError } 2201005 - Device information does not exist.
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @since 14 dynamic
   * @since 26.0.1 static
   */
  function getMacAddress(): Promise<Array<MacAddressInfo>>;

  /**
   * Obtains the device information of the local Ethernet NIC.(for example, vendor name, product name, and maximum
   * connection rate). Use Promise asynchronous callback.
   *
   * @permission ohos.permission.GET_NETWORK_INFO
   * @returns { Promise<Array<EthernetDeviceInfos>> } Promise used to return the result. If the operation is successful,
   *     the Ethernet device information list is returned. If the operation fails, an error code is returned.
   * @throws { BusinessError } 201 - Permission denied.
   * @throws { BusinessError } 202 - Non-system applications use system APIs.[since 20 - 26.0.1]
   * @throws { BusinessError } 2201005 - Device information does not exist.
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @systemapi [since 20 - 26.0.1]
   * @publicapi [since 26.1.0]
   * @stagemodelonly
   * @since 20 dynamic
   * @since 26.0.1 static
   */
  function getEthernetDeviceInfos(): Promise<Array<EthernetDeviceInfos>>;

  /**
   * Enable the ethernet interface.
   *
   * @permission ohos.permission.CONNECTIVITY_INTERNAL
   * @returns { Promise<void> } The promise returned when the ethernet interface is enabled.
   * @throws { BusinessError } 201 - Permission denied.
   * @throws { BusinessError } 202 - Non-system applications use system APIs.
   * @throws { BusinessError } 2200002 - Failed to connect to the service.
   * @throws { BusinessError } 2200003 - System internal error.
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @systemapi Hidethis for inner system use.
   * @stagemodelonly
   * @since 26.0.0 dynamic
   * @since 26.0.1 static
   */
  function enableEthernetInterface(): Promise<void>;

  /**
   * Disable the ethernet interface.
   *
   * @permission ohos.permission.CONNECTIVITY_INTERNAL
   * @returns { Promise<void> } The promise returned when the ethernet interface is disabled.
   * @throws { BusinessError } 201 - Permission denied.
   * @throws { BusinessError } 202 - Non-system applications use system APIs.
   * @throws { BusinessError } 2200002 - Failed to connect to the service.
   * @throws { BusinessError } 2200003 - System internal error.
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @systemapi Hidethis for inner system use.
   * @stagemodelonly
   * @since 26.0.0 dynamic
   * @since 26.0.1 static
   */
  function disableEthernetInterface(): Promise<void>;

  /**
   * Check whether the global ethernet switch is enabled.
   *
   * @permission ohos.permission.GET_NETWORK_INFO
   * @returns { boolean } True if ethernet is globally enabled.
   * @throws { BusinessError } 201 - Permission denied.
   * @throws { BusinessError } 202 - Non-system applications use system APIs.
   * @throws { BusinessError } 2200002 - Operation failed. Cannot connect to service.
   * @throws { BusinessError } 2200003 - Internal error.
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @systemapi Hidethis for inner system use.
   * @stagemodelonly
   * @since 26.0.0 dynamic
   * @since 26.0.1 static
   */
  function isEthernetEnabled(): boolean;

  /**
   * Defines the network configuration for the Ethernet connection.
   *
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 26.0.1 static
   */
  export interface InterfaceConfiguration {
    /**
     * Configuration mode of the Ethernet connection.
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 9]
     * @since 9 dynamic
     * @since 26.0.1 static
     */
    mode: IPSetMode;
    /**
     * Static IP address. Multiple addresses are separated by commas (,).
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 9]
     * @since 9 dynamic
     * @since 26.0.1 static
     */
    ipAddr: string;

    /**
     * Static route. Multiple addresses are separated by commas (,).
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 9]
     * @since 9 dynamic
     * @since 26.0.1 static
     */
    route: string;

    /**
     * Gateway. Multiple addresses are separated by commas (,).
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 9]
     * @since 9 dynamic
     * @since 26.0.1 static
     */
    gateway: string;

    /**
     * Subnet mask in dotted decimal notation. Multiple addresses are separated by commas (,).
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 9]
     * @since 9 dynamic
     * @since 26.0.1 static
     */
    netMask: string;

    /**
     * DNS server addresses. Multiple addresses are separated by commas (,).
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 9]
     * @since 9 dynamic
     * @since 26.0.1 static
     */
    dnsServers: string;

    /**
     * HTTP proxy of the Ethernet connection. This field is not returned when no proxy is configured.
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 10]
     * @since 10 dynamic
     * @since 26.0.1 static
     */
    httpProxy?: HttpProxy;

    /**
     * IPv6 configuration mode. Inherits the mode field when not set.
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi Hide this for inner system use.
     * @since 26.1.0 dynamic&static
     */
    modeIpv6?: IPSetMode;
  }

  /**
   * Listens for status changes of an Ethernet NIC.
   *
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @systemapi [since 11 - 26.0.1]
   * @publicapi [since 26.1.0]
   * @stagemodelonly
   * @since 11 dynamic
   * @since 26.0.1 static
   */
  export interface InterfaceStateInfo {
    /**
     * Name of the Ethernet NIC.
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 11 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    iface: string;
    /**
     * Indicates whether the Ethernet card is activated. true: activated; false: deactivated. This field indicates only
     * the link status. It does not indicate that an IP address has been configured for the network adapter.
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 11 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    active: boolean;
  }

  /**
   * Defines the configuration mode of the Ethernet connection.
   *
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @systemapi [since 9 - 26.0.1]
   * @publicapi [since 26.1.0]
   * @since 9 dynamic
   * @since 26.0.1 static
   */
  export enum IPSetMode {
    /**
     * Static network configuration for an Ethernet connection.
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 9 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @since 9 dynamic
     * @since 26.0.1 static
     */
    STATIC = 0,

    /**
     * Dynamic network configuration for an Ethernet connection.
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 9 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @since 9 dynamic
     * @since 26.0.1 static
     */
    DHCP = 1,

    /**
     * Static network configuration for a LAN connection.
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 11 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    LAN_STATIC = 2,

    /**
     * Dynamic network configuration for a LAN connection.
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 11 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    LAN_DHCP = 3
  }

  /**
   * Defines the name and MAC address of an Ethernet NIC.
   *
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @since 14 dynamic
   * @since 26.0.1 static
   */
  export interface MacAddressInfo {
    /**
     * Ethernet NIC name, for example, "eth0". It can be obtained through [getMacAddress]{@link ethernet.getMacAddress}.
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @since 14 dynamic
     * @since 26.0.1 static
     */
    iface: string;

    /**
     * MAC address information of the Ethernet NIC, in the format of "XX:XX:XX:XX:XX:XX".
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @since 14 dynamic
     * @since 26.0.1 static
     */
    macAddress: string;
  }

  /**
   * Defines Ethernet device information.
   *
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @systemapi [since 20 - 26.0.1]
   * @publicapi [since 26.1.0]
   * @since 20 dynamic
   * @since 26.0.1 static
   */
  export interface EthernetDeviceInfos {
    /**
     * Interface name.
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 20 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @since 20 dynamic
     * @since 26.0.1 static
     */
    ifaceName: string;

    /**
     * Device name.
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 20 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @since 20 dynamic
     * @since 26.0.1 static
     */
    deviceName: string;

    /**
     * Device connection mode.
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 20 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @since 20 dynamic
     * @since 26.0.1 static
     */
    connectionMode: DeviceConnectionType;

    /**
     * Vendor name.
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 20 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @since 20 dynamic
     * @since 26.0.1 static
     */
    supplierName: string;

    /**
     * Supplier ID.
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 20 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @since 20 dynamic
     * @since 26.0.1 static
     */
    supplierId: string;

    /**
     * Product name.
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 20 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @since 20 dynamic
     * @since 26.0.1 static
     */
    productName: string;

    /**
     * Maximum connection rate, in Mb/s.
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 20 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @since 20 dynamic
     * @since 26.0.1 static
     */
    maximumRate: string;

  }

  /**
   * Enumerates Ethernet device connection modes.
   *
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @systemapi [since 20 - 26.0.1]
   * @publicapi [since 26.1.0]
   * @since 20 dynamic
   * @since 26.0.1 static
   */
  export enum DeviceConnectionType {
    /**
     * Internal connection mode.
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 20 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @since 20 dynamic
     * @since 26.0.1 static
     */
    BUILT_IN = 0,

    /**
     * External connection mode. For example, the Ethernet device is connected through a USB.
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 20 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @since 20 dynamic
     * @since 26.0.1 static
     */
    EXTERNAL = 1
  }
  /**
   * Defines network address information.
   *
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @since 26.1.0 dynamic&static
   */
  export type NetAddress = connection.NetAddress;

  /**
   * Defines IP configuration information.
   *
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @since 26.1.0 dynamic&static
   */
  export interface IpInfo {
    /**
     * Connection configuration mode.
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @since 26.1.0 dynamic&static
     */
    mode: IPSetMode;

    /**
     * IP address list.
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @since 26.1.0 dynamic&static
     */
    ipAddresses: Array<NetAddress>;

    /**
     * Gateway address list.
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @since 26.1.0 dynamic&static
     */
    gateway: Array<NetAddress>;

    /**
     * Subnet mask list.
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @since 26.1.0 dynamic&static
     */
    netMask: Array<NetAddress>;

    /**
     * DNS server address list.
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @since 26.1.0 dynamic&static
     */
    dnsServers: Array<NetAddress>;

    /**
     * DHCP server address.
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @since 26.1.0 dynamic&static
     */
    dhcpServerIP: NetAddress;

    /**
     * DHCP lease period, in seconds. 0 indicates static mode or no lease period is obtained; -1 indicates an
     * infinite lease period.
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @since 26.1.0 dynamic&static
     */
    leaseDuration: int;
  }

  /**
   * Defines Ethernet interface configuration information.
   *
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @since 26.1.0 dynamic&static
   */
  export interface EthernetIfaceConfig {
    /**
     * Ethernet NIC name, for example, eth0.
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @since 26.1.0 dynamic&static
     */
    iface: string;

    /**
     * IPv4 configuration information.
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @since 26.1.0 dynamic&static
     */
    ipv4Info: IpInfo;

    /**
     * IPv6 configuration information.
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @since 26.1.0 dynamic&static
     */
    ipv6Info: IpInfo;
  }

  /**
   * Obtains the IP configuration of the specified Ethernet NIC. This API uses a promise to return the result.
   *
   * @permission ohos.permission.GET_NETWORK_INFO
   * @param { string } iface - Ethernet NIC name, for example, eth0. Returns 2201005 when a non-Ethernet NIC or name
   *     does not exist.
   * @returns { Promise<EthernetIfaceConfig> } Promise used to return the interface configuration.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 2200001 - Invalid parameter value.
   * @throws { BusinessError } 2200002 - Failed to connect to the service.
   * @throws { BusinessError } 2200003 - System internal error.
   * @throws { BusinessError } 2201005 - Device information does not exist.
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function getEthernetIfaceConfig(iface: string): Promise<EthernetIfaceConfig>;
}

export default ethernet;