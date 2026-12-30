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
 * @file 以太网连接管理
 * @kit NetworkKit
 */

import type { AsyncCallback, Callback } from './@ohos.base';
import type connection from './@ohos.net.connection';

/**
 * 本模块提供以太网连接管理能力，包括有线网络能力、获取有线网络的IP地址等信息。
 *
 * @syscap SystemCapability.Communication.NetManager.Ethernet
 * @since 9 dynamic
 * @since 26.0.1 static
 */
declare namespace ethernet {
  /**
   * 网络代理配置信息。
   *
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @since 10 dynamic
   * @since 26.0.1 static
   */
  type HttpProxy = connection.HttpProxy;

  /**
   * 获取指定网卡的配置信息。使用callback异步回调。
   *
   * @permission ohos.permission.GET_NETWORK_INFO
   * @param { string } iface - 以太网网卡名称，如"eth0"，可通过[getMacAddress]{@link @ohos.net.ethernet:getMacAddress}获取。非以太网网卡或名称不存在时返回2201005。
   * @param { AsyncCallback<InterfaceConfiguration> } callback - 回调函数。返回指定网络接口的配置信息。
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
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
   * 获取指定网卡的配置信息。使用Promise异步回调。
   *
   * @permission ohos.permission.GET_NETWORK_INFO
   * @param { string } iface - 以太网网卡名称，如"eth0"，可通过[getMacAddress]{@link @ohos.net.ethernet:getMacAddress}获取。非以太网网卡或名称不存在时返回2201005。
   * @returns { Promise<InterfaceConfiguration> } Promise对象，返回指定网络接口的配置信息。
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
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
   * 设置网络接口配置信息。使用callback异步回调。
   *
   * @permission ohos.permission.CONNECTIVITY_INTERNAL
   * @param { string } iface - 网络接口名。
   * @param { InterfaceConfiguration } ic - 要设置的网络接口配置信息。
   * @param { AsyncCallback<void> } callback - 回调函数。成功无返回，失败返回对应错误码。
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
   * 设置网络接口配置信息。使用Promise异步回调。
   *
   * @permission ohos.permission.CONNECTIVITY_INTERNAL
   * @param { string } iface - 接口名。
   * @param { InterfaceConfiguration } ic - 要设置的网络接口配置信息。
   * @returns { Promise<void> } Promise对象，无返回结果。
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
   * 判断接口是否已激活。使用callback异步回调。
   *
   * @permission ohos.permission.GET_NETWORK_INFO
   * @param { string } iface - 接口名。为空时代表查询是否存在激活接口。
   * @param { AsyncCallback<int> } callback - 回调函数。 <br>- 1：已激活<br>- 0：未激活<br>- 其他值:表示获取失败的错误码。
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
   * 判断接口是否已激活。使用Promise异步回调。
   *
   * @permission ohos.permission.GET_NETWORK_INFO
   * @param { string } iface - 接口名。为空时代表查询是否存在激活接口。
   * @returns { Promise<int> } Promise对象，返回获取结果。已激活：1，未激活：0，其他为获取失败错误码。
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
   * 获取活动的网络接口。使用callback异步回调。
   *
   * @permission ohos.permission.GET_NETWORK_INFO
   * @param { AsyncCallback<Array<string>> } callback - 回调函数。返回值为对应接口名。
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
   * 获取活动的网络接口。使用Promise异步回调。
   *
   * @permission ohos.permission.GET_NETWORK_INFO
   * @returns { Promise<Array<string>> } Promise对象，返回获取结果。返回值为对应接口名。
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
   * 注册监听以太网卡状态变化的事件。
   *
   * 该事件在以太网卡接入、移除或链路激活状态变化时触发。注册监听后不会立即收到当前网卡状态的通知，只有状态发生变化时才会触发回调。
   * 同一个回调函数重复调用on只会生效一次，不会收到重复通知；如需注册多个监听，请使用不同的回调函数，各回调函数都会收到事件通知。
   *
   * @permission ohos.permission.GET_NETWORK_INFO
   * @param { 'interfaceStateChange' } type - 订阅的事件类型。'interfaceStateChange'：注册监听以太网卡状态变化的事件。
   * @param { Callback<{ iface: string, active: boolean }> } callback - 回调函数，用于返回结果。 [since 10 - 10]
   * @param { Callback<InterfaceStateInfo> } callback - 回调函数，返回以太网卡状态信息。 [since 11]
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
   * 注册监听以太网卡状态变化的事件。
   *
   * 该事件在以太网卡接入、移除或链路激活状态变化时触发。注册监听后不会立即收到当前网卡状态的通知，只有状态发生变化时才会触发回调。
   * 同一个回调函数重复调用onInterfaceStateChange只会生效一次，不会收到重复通知；如需注册多个监听，请使用不同的回调函数，各回调函数都会收到事件通知。
   *
   * @permission ohos.permission.GET_NETWORK_INFO
   * @param { Callback<InterfaceStateInfo> } callback - 回调函数，返回以太网卡状态信息。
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
   * 注销监听以太网卡状态变化的事件。
   *
   * @permission ohos.permission.GET_NETWORK_INFO
   * @param { 'interfaceStateChange' } type - 取消订阅的事件类型。'interfaceStateChange'：注销监听以太网卡状态变化的事件。
   * @param { Callback<{ iface: string, active: boolean }> } callback - 回调函数，用于返回结果。 [since 10 - 10]
   * @param { Callback<InterfaceStateInfo> } callback - 回调函数。可以指定传入callback取消对应的订阅，也可以不指定callback注销所有订阅。 [since 11]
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
   * 注销监听以太网卡状态变化的事件。
   *
   * @permission ohos.permission.GET_NETWORK_INFO
   * @param { Callback<InterfaceStateInfo> } [callback] - 回调函数。可以指定传入callback取消对应的订阅，也可以不指定callback注销所有订阅。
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
   * 获取所有以太网网卡名称及对应网卡的MAC地址信息，使用Promise异步回调。
   *
   * @permission ohos.permission.GET_ETHERNET_LOCAL_MAC
   * @returns { Promise<Array<MacAddressInfo>> } Promise对象，返回所有以太网网卡名称及对应网卡的MAC地址信息。
   * @throws { BusinessError } 201 - Permission denied.
   * @throws { BusinessError } 2200002 - Operation failed. Cannot connect to service.
   * @throws { BusinessError } 2201005 - Device information does not exist.
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @since 14 dynamic
   * @since 26.0.1 static
   */
  function getMacAddress(): Promise<Array<MacAddressInfo>>;

  /**
   * 获取本机以太网网卡的设备信息（如供应商名称、产品名称、最大连接速率等）。使用Promise异步回调。
   *
   * @permission ohos.permission.GET_NETWORK_INFO
   * @returns { Promise<Array<EthernetDeviceInfos>> } Promise对象，返回本次执行结果。成功返回以太网设备信息列表，失败返回对应错误码。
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
   * 启用以太网接口。
   *
   * @permission ohos.permission.CONNECTIVITY_INTERNAL
   * @returns { Promise<void> } 启用以太网接口成功返回的Promise。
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
   * 禁用以太网接口。
   *
   * @permission ohos.permission.CONNECTIVITY_INTERNAL
   * @returns { Promise<void> } 禁用以太网接口成功返回的Promise。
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
   * 检查全局以太网开关是否启用。
   *
   * @permission ohos.permission.GET_NETWORK_INFO
   * @returns { boolean } 如果全局以太网启用返回true。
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
   * 以太网连接配置网络信息。
   *
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 26.0.1 static
   */
  export interface InterfaceConfiguration {
    /**
     * 以太网连接配置模式。
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 9]
     * @since 9 dynamic
     * @since 26.0.1 static
     */
    mode: IPSetMode;
    /**
     * 静态IP地址。多个地址以英文逗号分隔。
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 9]
     * @since 9 dynamic
     * @since 26.0.1 static
     */
    ipAddr: string;

    /**
     * 静态路由。多个地址以英文逗号分隔。
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 9]
     * @since 9 dynamic
     * @since 26.0.1 static
     */
    route: string;

    /**
     * 网关。多个地址以英文逗号分隔。
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 9]
     * @since 9 dynamic
     * @since 26.0.1 static
     */
    gateway: string;

    /**
     * 子网掩码（点分十进制）。多个地址以英文逗号分隔。
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 9]
     * @since 9 dynamic
     * @since 26.0.1 static
     */
    netMask: string;

    /**
     * DNS服务器地址。多个地址以英文逗号分隔。
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 9]
     * @since 9 dynamic
     * @since 26.0.1 static
     */
    dnsServers: string;

    /**
     * HTTP代理配置。未配置代理时不返回该字段。
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 10]
     * @since 10 dynamic
     * @since 26.0.1 static
     */
    httpProxy?: HttpProxy;

    /**
     * IPv6连接配置模式。未设置时继承mode字段的配置模式。
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi Hide this for inner system use.
     * @since 26.1.0 dynamic&static
     */
    modeIpv6?: IPSetMode;
  }

  /**
   * 监听以太网卡状态变化。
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
     * 以太网卡名称。
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 11 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    iface: string;
    /**
     * 以太网卡是否处于激活状态。true表示激活，false表示未激活。该字段仅反映链路状态，不代表网卡已配置IP地址。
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
   * 以太网连接模式。
   *
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @systemapi [since 9 - 26.0.1]
   * @publicapi [since 26.1.0]
   * @since 9 dynamic
   * @since 26.0.1 static
   */
  export enum IPSetMode {
    /**
     * 以太网连接静态配置网络信息。
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 9 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @since 9 dynamic
     * @since 26.0.1 static
     */
    STATIC = 0,

    /**
     * 以太网连接动态配置网络信息。
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 9 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @since 9 dynamic
     * @since 26.0.1 static
     */
    DHCP = 1,

    /**
     * LAN连接静态配置网络信息。
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 11 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    LAN_STATIC = 2,

    /**
     * LAN连接动态配置网络信息。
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
   * 以太网网卡名称及MAC地址信息。
   *
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @since 14 dynamic
   * @since 26.0.1 static
   */
  export interface MacAddressInfo {
    /**
     * 以太网网卡名称，如"eth0"。可通过getMacAddress获取。
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @since 14 dynamic
     * @since 26.0.1 static
     */
    iface: string;

    /**
     * 以太网网卡MAC地址信息，格式为"XX:XX:XX:XX:XX:XX"。
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @since 14 dynamic
     * @since 26.0.1 static
     */
    macAddress: string;
  }

  /**
   * 以太网设备信息。
   *
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @systemapi [since 20 - 26.0.1]
   * @publicapi [since 26.1.0]
   * @since 20 dynamic
   * @since 26.0.1 static
   */
  export interface EthernetDeviceInfos {
    /**
     * 网卡名称。
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 20 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @since 20 dynamic
     * @since 26.0.1 static
     */
    ifaceName: string;

    /**
     * 设备名称。
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 20 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @since 20 dynamic
     * @since 26.0.1 static
     */
    deviceName: string;

    /**
     * 设备连接模式。
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 20 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @since 20 dynamic
     * @since 26.0.1 static
     */
    connectionMode: DeviceConnectionType;

    /**
     * 供应商名称。
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 20 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @since 20 dynamic
     * @since 26.0.1 static
     */
    supplierName: string;

    /**
     * 供应商标识号。
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 20 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @since 20 dynamic
     * @since 26.0.1 static
     */
    supplierId: string;

    /**
     * 产品名称。
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 20 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @since 20 dynamic
     * @since 26.0.1 static
     */
    productName: string;

    /**
     * 最大连接速率，单位为 Mb/s。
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
   * 以太网设备连接模式。
   *
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @systemapi [since 20 - 26.0.1]
   * @publicapi [since 26.1.0]
   * @since 20 dynamic
   * @since 26.0.1 static
   */
  export enum DeviceConnectionType {
    /**
     * 以太网设备为内置连接模式。
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @systemapi [since 20 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @since 20 dynamic
     * @since 26.0.1 static
     */
    BUILT_IN = 0,

    /**
     * 以太网设备为外接连接模式。例如，以太网设备通过USB连接。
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
   * 网络地址信息。
   *
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @since 26.1.0 dynamic&static
   */
  export type NetAddress = connection.NetAddress;

  /**
   * IP配置信息。
   *
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @since 26.1.0 dynamic&static
   */
  export interface IpInfo {
    /**
     * 连接配置模式。
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @since 26.1.0 dynamic&static
     */
    mode: IPSetMode;

    /**
     * IP地址列表。
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @since 26.1.0 dynamic&static
     */
    ipAddresses: Array<NetAddress>;

    /**
     * 网关地址列表。
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @since 26.1.0 dynamic&static
     */
    gateway: Array<NetAddress>;

    /**
     * 子网掩码列表
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @since 26.1.0 dynamic&static
     */
    netMask: Array<NetAddress>;

    /**
     * DNS服务器地址列表。
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @since 26.1.0 dynamic&static
     */
    dnsServers: Array<NetAddress>;

    /**
     * DHCP服务器地址。
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @since 26.1.0 dynamic&static
     */
    dhcpServerIP: NetAddress;

    /**
     * DHCP租期，单位为秒。0表示静态模式或未获取到租期；-1表示无限租期。
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @since 26.1.0 dynamic&static
     */
    leaseDuration: int;
  }

  /**
   * 以太网接口配置信息。
   *
   * @syscap SystemCapability.Communication.NetManager.Ethernet
   * @since 26.1.0 dynamic&static
   */
  export interface EthernetIfaceConfig {
    /**
     * 以太网网卡名称，如“eth0”。
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @since 26.1.0 dynamic&static
     */
    iface: string;

    /**
     * IPv4配置信息。
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @since 26.1.0 dynamic&static
     */
    ipv4Info: IpInfo;

    /**
     * IPv6配置信息。
     *
     * @syscap SystemCapability.Communication.NetManager.Ethernet
     * @since 26.1.0 dynamic&static
     */
    ipv6Info: IpInfo;
  }

  /**
   * 获取指定以太网网卡的IP配置信息。使用Promise异步回调。
   *
   * @permission ohos.permission.GET_NETWORK_INFO
   * @param { string } iface - 以太网网卡名称，如“eth0”。非以太网网卡或名称不存在时返回2201005。
   * @returns { Promise<EthernetIfaceConfig> } Promise对象，返回指定接口配置信息。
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