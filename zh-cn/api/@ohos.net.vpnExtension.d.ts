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
 * @file VPN增强管理
 * @kit NetworkKit
 */
import type { Callback } from './@ohos.base';

import type connection from './@ohos.net.connection';
import type _VpnExtensionContext from './application/VpnExtensionContext';
import type Want from './@ohos.app.ability.Want';

/**
 * 三方VPN管理模块，支持三方VPN的启动和停止功能。三方VPN是指由第三方提供的VPN服务，它们通常提供更多的功能和更广泛的网络连接选项，包括更多的安全和隐私功能，以及更全面的定制选项。当前提供三方VPN能力主要用于创建虚拟网卡及配置
 * VPN路由信息，连接隧道过程及内部连接的协议需要应用内部自行实现。
 * 
 * > **说明：**
 * >
 * > 本模块首批接口从 API version 11 开始支持。后续版本的新增接口，采用上角标单独标记接口的起始版本。
 * 
 * > 以下模块不支持在VpnExtensionAbility中引用，可能会导致程序异常退出。
 * 
 * > - [@ohos.contact (联系人)]{@link @ohos.contact:contact}
 * 
 * > - [@ohos.geolocation]{@link @ohos.geolocation:geolocation}、
 * > [@ohos.geoLocationManager (位置服务)]{@link @ohos.geoLocationManager:geoLocationManager}
 * 
 * > - [@ohos.multimedia.audio(音频管理)]{@link @ohos.multimedia.audio:audio}
 * 
 * > - [@ohos.multimedia.camera(相机管理)]{@link @ohos.multimedia.camera:camera}
 * 
 * > - [@ohos.telephony.call (拨打电话)]{@link @ohos.telephony.call:call}
 * 
 * > - [@ohos.telephony.sim (SIM卡管理)]{@link @ohos.telephony.sim:sim}
 * 
 * > - [@ohos.telephony.sms (短信服务)]{@link @ohos.telephony.sms:sms}
 *
 * @syscap SystemCapability.Communication.NetManager.Vpn
 * @since 11 dynamic
 * @since 26.0.1 static
 */
declare namespace vpnExtension {
  /**
   * 获取网络链路信息。
   *
   * @syscap SystemCapability.Communication.NetManager.Core
   * @since 11 dynamic
   * @since 26.0.1 static
   */
  export type LinkAddress = connection.LinkAddress;

  /**
   * 获取网络路由信息。
   *
   * @syscap SystemCapability.Communication.NetManager.Core
   * @since 11 dynamic
   * @since 26.0.1 static
   */
  export type RouteInfo = connection.RouteInfo;

  /**
   * VPN扩展的上下文。它允许访问serviceExtension特定资源。
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @since 11 dynamic
   * @since 26.0.1 static
   */
  export type VpnExtensionContext = _VpnExtensionContext;

  /**
   * 启动新的三方VPN功能。使用Promise异步回调。
   *
   * @param { Want } want - 指示要启动的信息。
   *     <br> **说明：** 从API version 22开始，支持在VPN首次启动时传递want中的parameters字段。
   * @returns { Promise<void> } Promise对象，无返回结果。
   * @throws { BusinessError } 401 - If the input parameter is not valid parameter.
   * @throws { BusinessError } 16000001 - The specified ability does not exist.
   * @throws { BusinessError } 16000002 - Incorrect ability type.
   * @throws { BusinessError } 16000006 - Cross-user operations are not allowed.
   * @throws { BusinessError } 16000008 - The crowdtesting application expires.
   * @throws { BusinessError } 16000011 - The context does not exist.
   * @throws { BusinessError } 16000050 - Internal error.
   * @throws { BusinessError } 16200001 - The caller has been released.
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 11 dynamic
   * @since 26.0.1 static
   */
  function startVpnExtensionAbility(want: Want): Promise<void>;

  /**
   * 启动VPN扩展能力，可选择启用系统代理保活。使用Promise异步返回结果。
   *
   * > **说明：**
   * >
   * > 当启用系统代理保活且存在VPN连接时，VPN扩展能力不会随应用主进程退出而停止。<br>
   * > 若要使用系统代理保活能力，请确保应用内存在用户可以主动关闭VPN连接的方式，否则可能出现用户无法关闭VPN连接的场景，影响用户上网体验。
   * 
   * @param { Want } want - 指定要启动的VPN扩展能力。
   * @param { boolean } [systemProxyKeepalive] - 是否启用系统代理保活。true表示启用，false表示不启用，默认值为false。
   *     <br>- 不配置systemProxyKeepalive或配置为false时，与[vpnExtension.startVpnExtensionAbility()]
   *     {@link @ohos.net.vpnExtension:vpnExtension.startVpnExtensionAbility(want: Want)}接口行为一致。
   *     <br>- systemProxyKeepalive配置为true（启用保活），当应用主进程退出时，如果VPN扩展仍有已建立的VPN连接，扩展可以继续运行。
   *     主进程退出后，如果VPN扩展已没有VPN连接，系统会停止该扩展；若主进程仍在运行时，VPN扩展的VPN连接数变为零不会触发扩展停止。
   * @returns { Promise<void> } Promise对象，无返回结果。
   * @throws { BusinessError } 2200002 - Operation failed. Cannot connect to service.
   * @throws { BusinessError } 2200003 - System internal error.
   * @throws { BusinessError } 16000001 - The specified ability does not exist.
   * @throws { BusinessError } 16000002 - Incorrect ability type.
   * @throws { BusinessError } 16000006 - Cross-user operations are not allowed.
   * @throws { BusinessError } 16000008 - The crowdtesting application expires.
   * @throws { BusinessError } 16000011 - The context does not exist.
   * @throws { BusinessError } 16000050 - Internal error.
   * @throws { BusinessError } 16200001 - The caller has been released.
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function startVpnExtensionAbility(want: Want, systemProxyKeepalive?: boolean): Promise<void>;

  /**
   * 应用主进程重启后，重新接管本应用中仍在运行的VPN扩展能力。使用Promise异步返回结果。
   * 
   * > **说明：**
   * >
   * > 此前启动该扩展时，必须将[vpnExtension.startVpnExtensionAbility()]
   * > {@link @ohos.net.vpnExtension:vpnExtension.startVpnExtensionAbility(want: Want, systemProxyKeepalive?: boolean)}
   * > 接口的systemProxyKeepalive参数设置为true才能调用本接口重新接管。
   * > <br/>接管成功后，可通过返回的[VpnConnection]{@link @ohos.net.vpnExtension:vpnExtension.VpnConnection}实例管理已有VPN连接，
   * > 例如调用[destroy()]{@link @ohos.net.vpnExtension:vpnExtension.VpnConnection.destroy()}销毁连接。接管本身不会创建VPN连接。
   *
   * @param { Want } want - 指定要重新接管的VPN扩展能力。
   * @returns { Promise<VpnConnection> } Promise对象，返回用于管理已有VPN连接的VpnConnection实例。
   * @throws { BusinessError } 2200002 - Operation failed. Cannot connect to service.
   * @syscap SystemCapability.Communication.NetManager.Vpn
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function connectToVpnExtension(want: Want): Promise<VpnConnection>;

  /**
   * 停止同一应用程序中的服务。使用Promise异步回调。
   *
   * @param { Want } want - 指示要停止的信息。
   * @returns { Promise<void> } Promise对象，无返回结果。
   * @throws { BusinessError } 401 - If the input parameter is not valid parameter.
   * @throws { BusinessError } 16000001 - The specified ability does not exist.
   * @throws { BusinessError } 16000002 - Incorrect ability type.
   * @throws { BusinessError } 16000006 - Cross-user operations are not allowed.
   * @throws { BusinessError } 16000011 - The context does not exist.
   * @throws { BusinessError } 16000050 - Internal error.
   * @throws { BusinessError } 16200001 - The caller has been released.
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 11 dynamic
   * @since 26.0.1 static
   */
  function stopVpnExtensionAbility(want: Want): Promise<void>;

  /**
   * 设置设备的启用/禁用always on VPN模式。使用Promise异步回调。
   *
   * @permission ohos.permission.MANAGE_VPN
   * @param { boolean } enable - always on启用或禁用。true：always on启用；false：always on禁用。
   * @param { string } bundleName - 设置了always on vpn的包名，是指三方应用的bundleName。
   * @returns { Promise<void> } Promise对象，无返回结果。
   * @throws { BusinessError } 201 - Permission denied.
   * @throws { BusinessError } 202 - Non-system applications use system APIs.
   * @throws { BusinessError } 401 - Parameter error.
   * @syscap SystemCapability.Communication.NetManager.Vpn
   * @systemapi Hide this for inner system use.
   * @stagemodelonly
   * @since 11 dynamic
   * @since 26.0.1 static
   */
  function setAlwaysOnVpnEnabled(enable: boolean, bundleName: string): Promise<void>;

  /**
   * 获取always on VPN开关状态。使用Promise异步回调。
   *
   * @permission ohos.permission.MANAGE_VPN
   * @param { string } bundleName - 设置了always on vpn的包名，通常指三方应用的bundleName。
   * @returns { Promise<boolean>} Promise对象。返回true表示应用always on vpn开启状态；返回false表示关闭状态。
   * @throws { BusinessError } 201 - Permission denied.
   * @throws { BusinessError } 202 - Non-system applications use system APIs.
   * @throws { BusinessError } 401 - Parameter error.
   * @syscap SystemCapability.Communication.NetManager.Vpn
   * @systemapi Hide this for inner system use.
   * @stagemodelonly
   * @since 11 dynamic
   * @since 26.0.1 static
   */
  function isAlwaysOnVpnEnabled(bundleName: string): Promise<boolean>;

  /**
   * 更新VPN对话框授权信息。
   *
   * @permission ohos.permission.MANAGE_VPN
   * @param { string } bundleName - 应用弹框授权的包名，通常指三方应用的bundleName。
   * @returns { boolean } 返回值用来判断是否成功更新vpn弹框授权状态。true：成功更新vpn弹框授权状态；false：没有成功更新vpn弹框授权状态。
   * @throws { BusinessError } 201 - Permission denied.
   * @throws { BusinessError } 202 - Non-system applications use system APIs.
   * @throws { BusinessError } 401 - Parameter error.
   * @syscap SystemCapability.Communication.NetManager.Vpn
   * @systemapi Hide this for inner system use.
   * @stagemodelonly
   * @since 11 dynamic
   * @since 26.0.1 static
   */
  function updateVpnAuthorizedState(bundleName: string): boolean;
  /**
   * 创建一个三方VPN连接对象。
   * 
   * > **说明：**
   * >
   * > 调用createVpnConnection接口前，需要先调用startVpnExtensionAbility接口启用VPN功能。
   *
   * @param { VpnExtensionContext } context - 指定 context。
   * @returns { VpnConnection } 返回一个VPN连接对象。
   * @throws { BusinessError } 401 - Parameter error.
   * @syscap SystemCapability.Communication.NetManager.Vpn
   * @stagemodelonly
   * @since 11 dynamic
   * @since 26.0.1 static
   */
  function createVpnConnection(context: VpnExtensionContext): VpnConnection;

  /**
   * 创建一个VPN观察者对象。用于监听VPN相关事件。
   *
   * @returns { VpnObserver } 返回一个VPN观察者对象。
   * @syscap SystemCapability.Communication.NetManager.Vpn
   * @stagemodelonly
   * @since 26.0.0 dynamic
   * @since 26.0.1 static
   */
  function createVpnObserver(): VpnObserver;

  /**
   * VPN观察者对象。用于监听VPN相关事件。在调用VpnObserver的方法前，需要先通过[vpnExtension.createVpnObserver]{@link vpnExtension.createVpnObserver}
   * 创建VPN观察者对象。
   *
   * @syscap SystemCapability.Communication.NetManager.Vpn
   * @stagemodelonly
   * @since 26.0.0 dynamic
   * @since 26.0.1 static
   */
  export interface VpnObserver {
    /**
     * 注册用户授权结果监听器。授权结果在调用[startVpnExtensionAbility]{@link vpnExtension.startVpnExtensionAbility}弹出授权弹窗，用户点击弹窗后通知，仅接收当前
     * VPN的结果。在不需要监听授权结果时可以调用[offAuthorizationResult]{@link vpnExtension.VpnObserver.off}接口取消注册。
     * 
     * > **注意**
     * >
     * > 多次调用该接口时，仅最后一次传入的callback生效。
     *
     * @param { Callback<boolean> } callback - 回调函数。返回true表示用户同意授权；返回false表示用户拒绝授权。
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @stagemodelonly
     * @since 26.0.0 dynamic
     * @since 26.0.1 static
     */
    onAuthorizationResult(callback: Callback<boolean>): void;

    /**
     * 取消注册用户授权结果监听器。
     * 
     * > **注意**
     * >
     * > 多次调用[onAuthorizationResult]{@link vpnExtension.VpnObserver.on}注册监听时，若需取消授权结果监听，需要传最后一次调用时传入的callback，或者不传入参数。
     *
     * @param { Callback<boolean> } [callback] - 监听器回调函数，用于返回用户授权结果。
     *     <br>传入该参数：取消注册指定的监听器。不传参数：取消注册所有已注册的监听器。
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @stagemodelonly
     * @since 26.0.0 dynamic
     * @since 26.0.1 static
     */
    offAuthorizationResult(callback?: Callback<boolean>): void;
  }

  /**
   * VPN连接对象。在调用VpnConnection的方法前，需要先通过vpnExtension.createVpnConnection创建VPN连接对象。
   *
   * @syscap SystemCapability.Communication.NetManager.Vpn
   * @since 11 dynamic
   * @since 26.0.1 static
   */
  export interface VpnConnection {

    /**
     * 使用config创建一个VPN网络。使用Promise异步回调。
     *
     * > **说明：**
     * >
     * > 1. 建议在不需要VPN网络的时候配对调用[destroy()]{@link vpnExtension.VpnConnection.destroy()}或
     * > [destroy(vpnId: string)]{@link vpnExtension.VpnConnection.destroy(vpnId: string)}接口销毁启动的VPN网络，并执行资源清理等操作。
     * > 2. 当调用该接口返回错误码2200003时，请排查是否已申请ohos.permission.INTERNET权限。
     *
     * @param { VpnConfig } config - 指定VPN网络的配置信息。
     * @returns { Promise<int> } Promise对象，返回指定虚拟网卡的文件描述符 fd。
     * @throws { BusinessError } 401 - Parameter error.
     * @throws { BusinessError } 2200001 - Invalid parameter value.
     * @throws { BusinessError } 2200002 - Operation failed. Cannot connect to service.
     * @throws { BusinessError } 2200003 - System internal error.
     * @throws { BusinessError } 2203001 - VPN creation denied, please check the user type.
     * @throws { BusinessError } 2203002 - VPN exist already, please execute destroy first.
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    create(config: VpnConfig): Promise<int>;

    /**
     * 在线更新已连接的VPN网络配置。使用Promise异步回调。
     * 
     * > **说明：**
     * >
     * > - 本接口仅支持更新已连接且由当前调用方进程创建的VPN。VPN断开或销毁后不能继续更新；创建VPN的进程重启后，需要重新调用
     * >   [create]{@link @ohos.net.vpnExtension:vpnExtension.VpnConnection.create(config: VpnConfig)}创建VPN。
     * > - 可在线更新的参数包括addresses、routes、dnsAddresses、searchDomains、mtu、isIPv4Accepted、isIPv6Accepted、trustedApplications和
     * >   blockedApplications，其余参数不支持在线更新。其中addresses参数至少包含一个有效地址，每次调用都会全量替换当前VPN地址。已传入的参数替换原值，未传入的参数保持原值，
     * >   数组参数传入空数组表示清空对应配置。
     * > - 使用系统多VPN能力时，需指定vpnId参数，且需与创建目标VPN时使用的vpnId一致，用于定位需要更新的VPN；单VPN场景无需传入vpnId参数。
     * > - 如果接口调用失败，部分场景下可能造成VPN仅有部分配置更新，会导致vpn功能异常，此时请断开并重新连接VPN。
     *
     * @param { VpnConfig } config - 指定需要在线更新的VPN配置。
     * @returns { Promise<int> } Promise对象，返回0表示配置更新成功。配置更新失败时则返回对应的错误码。
     * @throws { BusinessError } 2200001 - Invalid parameter value.
     * @throws { BusinessError } 2200002 - Operation failed. Cannot connect to service.
     * @throws { BusinessError } 2200003 - System internal error.
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    updateVpnConfig(config: VpnConfig): Promise<int>;

    /**
     * 生成VPN唯一标识。使用Promise异步回调。
     * 
     * 如需使用系统多VPN能力，需调用该接口生成vpnId，配置到VpnConfig中。
     * 
     * > **注意**
     * >
     * > 当前系统多VPN能力仅支持IPv4。
     *
     * @returns { Promise<string> } Promise对象，返回vpnId。
     * @throws { BusinessError } 19900001 - Invalid parameter value.
     * @throws { BusinessError } 19900002 - System internal error.
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 20 dynamic
     * @since 26.0.1 static
     */
    generateVpnId(): Promise<string>;

    /**
     * 保护套接字不受VPN连接影响，通过该套接字发送的数据将直接基于物理网络收发，因此其流量不会通过VPN转发。使用Promise异步回调。
     *
     * @param { int } socketFd - 指定保护的 socketfd，该文件描述符通过
     *     [getSocketFd]{@link @ohos.net.socket:socket.TCPSocket.getSocketFd()}获取。
     * @returns { Promise<void> } Promise对象，无返回结果。
     * @throws { BusinessError } 401 - Parameter error.
     * @throws { BusinessError } 2200001 - Invalid parameter value.
     * @throws { BusinessError } 2200002 - Operation failed. Cannot connect to service.
     * @throws { BusinessError } 2200003 - System internal error.
     * @throws { BusinessError } 2203004 - Invalid socket file descriptor.
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    protect(socketFd: int): Promise<void>;

    /**
     * 保护套接字不受VPN连接影响，通过该套接字发送的数据将直接基于物理网络收发，因此其流量不会通过VPN转发。
     * 使用同步方式返回。
     *
     * > **说明：**
     * > 
     * > - 该接口为同步调用，会在当前线程完成服务校验等过程，不建议在UI主线程循环中对大量socketFd串行调用；
     * >   批量场景可使用异步[protect]{@link vpnExtension.VpnConnection.protect()}接口或分批处理。
     * > - 本接口仅对传入的socketFD生效，需在socket连接建立后调用；由该socket派生的新连接需重新调用本接口。
     * > - 接口抛2203004错误码时，表示fwmark（firewall mark，防火墙标记）设置失败，该socket的流量仍按VPN规则转发；
     * >   请在确认socket有效后重试，或改用异步protect接口。
     * 
     * @param { int } socketFd - 指定保护的socketfd，该文件描述符通过[getSocketFd]{@link @ohos.net.socket:socket.TCPSocket.getSocketFd()}获取，
     *     <br>取值必须为整数。
     * @throws { BusinessError } 2200001 - Invalid parameter value.
     * @throws { BusinessError } 2200002 - Operation failed. Cannot connect to service.
     * @throws { BusinessError } 2200003 - System internal error.
     * @throws { BusinessError } 2203004 - Invalid socket file descriptor.
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    protectSync(socketFd: int): void;

    /**
     * 销毁启动的VPN网络。使用Promise异步回调。
     *
     * @returns { Promise<void> } Promise对象，无返回结果。
     * @throws { BusinessError } 401 - Parameter error.
     * @throws { BusinessError } 2200002 - Operation failed. Cannot connect to service.
     * @throws { BusinessError } 2200003 - System internal error.
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    destroy(): Promise<void>;

    /**
     * 根据vpnId销毁指定的VPN网络。使用Promise异步回调。
     *
     * @param { string } vpnId - vpn唯一标识。
     * @returns { Promise<void> } Promise对象，无返回结果。
     * @throws { BusinessError } 19900001 - Invalid parameter value.
     * @throws { BusinessError } 19900002 - System internal error.
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 20 dynamic
     * @since 26.0.1 static
     */
    destroy(vpnId: string): Promise<void>;

    /**
     * 保护应用进程不受VPN连接影响，被保护的进程直接基于物理网络收发数据，流量不通过VPN转发。使用Promise异步回调。
     *
     * @returns { Promise<void>} Promise对象，无返回结果。
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 22 dynamic
     * @since 26.0.1 static
     */
    protectProcessNet(): Promise<void>;

    /**
     * 为VPN网络添加路由
     *
     * @param { RouteInfo[] } routes - VPN接口的路由数组。
     * @param { string } [vpnId] - vpn唯一标识
     * @returns { Promise<void> } 函数返回的promise。
     * @throws { BusinessError } 2200001 - Invalid parameter value.
     * @throws { BusinessError } 2200002 - Operation failed. Cannot connect to service.
     * @throws { BusinessError } 2200003 - System internal error.
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @stagemodelonly
     * @since 26.0.0 dynamic
     */
    addRoute(routes: RouteInfo[], vpnId?: string): Promise<void>;

    /**
     * 删除VPN网络的路由
     *
     * @param { RouteInfo[] } routes - VPN接口的路由数组。
     * @param { string } [vpnId] - vpn唯一标识。
     * @returns { Promise<void> } 函数返回的promise。
     * @throws { BusinessError } 2200001 - Invalid parameter value.
     * @throws { BusinessError } 2200002 - Operation failed. Cannot connect to service.
     * @throws { BusinessError } 2200003 - System internal error.
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @stagemodelonly
     * @since 26.0.0 dynamic
     */
    delRoute(routes: RouteInfo[], vpnId?: string): Promise<void>;
  }

  /**
   * 三方VPN配置参数。
   *
   * @syscap SystemCapability.Communication.NetManager.Vpn
   * @since 11 dynamic
   * @since 26.0.1 static
   */
  export interface VpnConfig {
    /**
     * VPN唯一标识。
     *
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 20 dynamic
     * @since 26.0.1 static
     */
    vpnId?: string;

    /**
     * VPN虚拟网卡的IP地址。API version 23之前，最多支持64个IP地址；从API version 23开始，最多支持2000个IP地址。
     *
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    addresses: Array<LinkAddress>;

    /**
     * VPN虚拟网卡的路由信息（API version 23前最多可配置1024条路由；从API version 23开始最多可配置10000条路由）。
     *
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    routes?: Array<RouteInfo>;

    /**
     * DNS服务器地址信息。当配置DNS服务器地址后，VPN启动状态下被代理的应用上网时，使用配置的DNS服务器做DNS查询。最多可配置64个DNS服务器地址。
     *
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    dnsAddresses?: Array<string>;

    /**
     * DNS的搜索域列表。
     *
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    searchDomains?: Array<string>;

    /**
     * 最大传输单元MTU值（单位：字节）。取值范围：[576, 1500]。
     *
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    mtu?: int;

    /**
     * 是否支持IPv4。true表示支持，false表示不支持，默认值为true。
     * 
     * **注意**：若支持IPv4功能，需要在addresses中配置IPv4类型的IP地址。
     *
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    isIPv4Accepted?: boolean;

    /**
     * 是否支持IPv6。true表示支持，false表示不支持，默认值为false。
     * 
     * **注意**：若支持IPv6功能，需要在addresses中配置IPv6类型的IP地址。
     *
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    isIPv6Accepted?: boolean;

    /**
     * 是否支持内置VPN。true表示支持，false表示不支持，默认值为false。
     *
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    isInternal?: boolean;

    /**
     * 是否阻塞模式。true表示阻塞模式，false表示非阻塞模式，默认值为false。
     *
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    isBlocking?: boolean;

    /**
     * 受信任的应用信息列表，string类型表示的包名。当配置该列表后，仅该列表中的应用数据才能根据routes被VPN代理。API version 23前最多可配置64个受信任的应用包名；从API version 23开始最多可配
     * 置256个受信任的应用包名。
     * 
     * **注意**：trustedApplications和blockedApplications列表不能同时配置。
     *
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    trustedApplications?: Array<string>;

    /**
     * 被阻止的应用信息列表，string类型表示的包名。当配置该列表后，该列表中的应用数据不会被VPN代理，其他应用可以根据routes配置被VPN代理。API version 23前最多可配置64个被阻止的应用包名；从API
     * version 23开始最多可配置256个被阻止的应用包名。
     *
     * **注意**：trustedApplications和blockedApplications列表不能同时配置。
     *
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    blockedApplications?: Array<string>;

    /**
     * 是否将局域网流量路由到VPN。true表示允许局域网流量通过VPN转发，false表示局域网流量绕过VPN并直接通过物理网卡发送。
     *
     * > **说明**
     * > 设置为true时，VPN应用需要在routes中配置覆盖局域网网段（例如10.0.0.0/8、
     * > 172.16.0.0/12、192.168.0.0/16、fc00::/7）的路由，否则局域网流量仍会通过物理网络发送。
     * 默认值：false。
     *
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    isLocalNetworkRouted?: boolean;
  }
}
export default vpnExtension;