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
 * @file Enhanced VPN Management
 * @kit NetworkKit
 */
import type { Callback } from './@ohos.base';

import type connection from './@ohos.net.connection';
import type _VpnExtensionContext from './application/VpnExtensionContext';
import type Want from './@ohos.app.ability.Want';

/**
 * This module implements virtual private network (VPN) management, such as starting and stopping a third-party VPN.
 * Third-party VPNs refer to VPN services provided by third parties. They usually support more security and privacy
 * functions and more comprehensive customization options. Currently, the VPN capabilities provided to third-party
 * applications are primarily used for creating virtual NICs and configuring VPN routing information. The connection
 * tunnel process and internal connection protocols need to be implemented by the applications themselves.
 *
 * > **NOTE**
 * >
 * > The following modules cannot be referenced in the VpnExtensionAbility, as doing so may cause the program to exit
 * > abnormally:
 *
 * > - [@ohos.contact (Contacts)]{@link @ohos.contact:contact}
 *
 * > - [@ohos.geolocation]{@link @ohos.geolocation:geolocation},
 * > [@ohos.geoLocationManager (Geolocation Manager)]{@link @ohos.geoLocationManager:geoLocationManager}
 *
 * > - [@ohos.multimedia.audio (Audio Management)]{@link @ohos.multimedia.audio:audio}
 *
 * > - [@ohos.multimedia.camera (Camera Management)]{@link @ohos.multimedia.camera:camera}
 *
 * > - [@ohos.telephony.call (Call)]{@link @ohos.telephony.call:call}
 *
 * > - [@ohos.telephony.sim (SIM Management)]{@link @ohos.telephony.sim:sim}
 *
 * > - [@ohos.telephony.sms (SMS)]{@link @ohos.telephony.sms:sms}
 *
 * @syscap SystemCapability.Communication.NetManager.Vpn
 * @since 11 dynamic
 * @since 26.0.1 static
 */
declare namespace vpnExtension {
  /**
   * Defines the network link address information.
   *
   * @syscap SystemCapability.Communication.NetManager.Core
   * @since 11 dynamic
   * @since 26.0.1 static
   */
  export type LinkAddress = connection.LinkAddress;

  /**
   * Defines the network route information.
   *
   * @syscap SystemCapability.Communication.NetManager.Core
   * @since 11 dynamic
   * @since 26.0.1 static
   */
  export type RouteInfo = connection.RouteInfo;

  /**
   * Defines the VPN extension context. It allows access to serviceExtension-specific resources.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @since 11 dynamic
   * @since 26.0.1 static
   */
  export type VpnExtensionContext = _VpnExtensionContext;

  /**
   * Enables the VPN extension ability. This API uses a promise to return the result.
   *
   * @param { Want } want - Want information.
   *     <br>
   *     Note: From API version 22, the **parameters** field in **want** can be passed when the VPN is started for the
   *     first time.
   * @returns { Promise<void> } Promise that returns no value.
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
   * Enables the VPN extension ability, with the option to enable system proxy keepalive. This API uses a promise
   * to return the result.
   *
   * > **Note**
   * >
   * > When system proxy keep-alive is enabled and a VPN connection is active, VPN extension ability do not stop when the main app process exits.<br>
   * > If you use the system proxy keep-alive feature, make sure the app provides a way for users to manually disconnect the VPN; otherwise, users may be unable to turn off the VPN connection, negatively affecting their browsing experience.
   *
   * @param { Want } want - Information identifying the VPN extension ability to start.
   * @param { boolean } [systemProxyKeepalive] - Whether to enable system proxy keepalive. `true` means to enable
   *     it, `false` means not to enable it, and the default value is `false`.
   *     <br>- If `systemProxyKeepalive` is not configured or is set to `false`, the behavior is the same as that
   *     of [vpnExtension.startVpnExtensionAbility()]
   *     {@link @ohos.net.vpnExtension:vpnExtension.startVpnExtensionAbility(want: Want)}.
   *     <br>- If `systemProxyKeepalive` is set to `true` (keepalive enabled), the extension can continue to run
   *     when the app's main process exits, provided that established VPN connections still exist. If no VPN
   *     connection exists after the main process exits, the system stops the extension. When the main process is
   *     still running, the extension is not stopped even if the number of VPN connections drops to zero.
   * @returns { Promise<void> } Promise that returns no value.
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
   * Takes over a VPN extension ability of this application that is still running after the app's main process
   * restarts. This API uses a promise to return the result.
   *
   * > **NOTE**
   * >
   * > To call this API, the extension must have been started with the `systemProxyKeepalive` parameter of
   * > [vpnExtension.startVpnExtensionAbility()]
   * > {@link @ohos.net.vpnExtension:vpnExtension.startVpnExtensionAbility(want: Want, systemProxyKeepalive?: boolean)}
   * > set to `true`.
   * > <br/>After the takeover succeeds, you can use the returned
   * > [VpnConnection]{@link @ohos.net.vpnExtension:vpnExtension.VpnConnection} instance to manage existing VPN
   * > connections, for example, calling [destroy()]
   * > {@link @ohos.net.vpnExtension:vpnExtension.VpnConnection.destroy()} to destroy a connection. The takeover
   * > itself does not create VPN connections.
   *
   * @param { Want } want - Information identifying the VPN extension ability to take over.
   * @returns { Promise<VpnConnection> } Promise that returns a VpnConnection instance for managing existing VPN
   *     connections.
   * @throws { BusinessError } 2200002 - Operation failed. Cannot connect to service.
   * @syscap SystemCapability.Communication.NetManager.Vpn
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function connectToVpnExtension(want: Want): Promise<VpnConnection>;

  /**
   * Stops the VPN extension ability. This API uses a promise to return the result.
   *
   * @param { Want } want - Want information.
   * @returns { Promise<void> } Promise that returns no value.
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
   * Enables or disables the **always on** mode. This API uses a promise to return the result.
   *
   * @permission ohos.permission.MANAGE_VPN
   * @param { boolean } enable - Whether to enable the **always on** mode. The value **true** means to enable the
   *     **always on** mode, and the value **false** means the opposite.
   * @param { string } bundleName - Bundle name of the third-party application.
   * @returns { Promise<void> } Promise that returns no value.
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
   * Obtains the status of the **always on** mode. This API uses a promise to return the result.
   *
   * @permission ohos.permission.MANAGE_VPN
   * @param { string } bundleName - Bundle name of the application (generally a third-party application).
   * @returns { Promise<boolean>} Promise used to return the result. The value **true** indicates that the **always on**
   *     mode is enabled, and the value **false** indicates the opposite.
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
   * Updates the VPN pop-up authorization status.
   *
   * @permission ohos.permission.MANAGE_VPN
   * @param { string } bundleName - Bundle name of the application (generally a third-party application).
   * @returns { boolean } Boolean value indicating whether the VPN pop-up authorization status is successfully updated.
   *     The value **true** indicates that the VPN pop-up authorization status is successfully updated, and the value
   *     **false** indicates the opposite.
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
   * Creates a **VpnConnection** object.
   *
   * > **NOTE**
   * >
   * > Before calling **createVpnConnection**, call **startVpnExtensionAbility** to enable the VPN function.
   *
   * @param { VpnExtensionContext } context - Specified context.
   * @returns { VpnConnection } VPN connection object.
   * @throws { BusinessError } 401 - Parameter error.
   * @syscap SystemCapability.Communication.NetManager.Vpn
   * @stagemodelonly
   * @since 11 dynamic
   * @since 26.0.1 static
   */
  function createVpnConnection(context: VpnExtensionContext): VpnConnection;

  /**
   * Creates a VPN observer object. It is used to listen for VPN-related events.
   *
   * @returns { VpnObserver } VPN observer object.
   * @syscap SystemCapability.Communication.NetManager.Vpn
   * @stagemodelonly
   * @since 26.0.0 dynamic
   * @since 26.0.1 static
   */
  function createVpnObserver(): VpnObserver;

  /**
   * Defines a VPN observer object. It is used to listen for VPN-related events. Before calling **VpnObserver** APIs,
   * you need to create a VPN connection object by calling
   * [vpnExtension.createVpnObserver]{@link vpnExtension.createVpnObserver}.
   *
   * @syscap SystemCapability.Communication.NetManager.Vpn
   * @stagemodelonly
   * @since 26.0.0 dynamic
   * @since 26.0.1 static
   */
  export interface VpnObserver {
    /**
     * Registers a listener for the user authorization result. The authorization result is displayed in a dialog box
     * after [startVpnExtensionAbility]{@link vpnExtension.startVpnExtensionAbility} is called. The notification is sent
     * only when the user taps the dialog box, and only the result of the current VPN is received. If you do not need to
     * listen for the authorization result, call [offAuthorizationResult]{@link vpnExtension.VpnObserver.off} to cancel
     * the registration.
     *
     * > **NOTE**
     * >
     * > If this API is called multiple times, only the last callback takes effect.
     *
     * @param { Callback<boolean> } callback - Callback used to return the authorization result. The value **true**
     *     indicates that the user agrees to the authorization, and the value **false** indicates that the user rejects
     *     the authorization.
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @stagemodelonly
     * @since 26.0.0 dynamic
     * @since 26.0.1 static
     */
    onAuthorizationResult(callback: Callback<boolean>): void;

    /**
     * Unregisters a listener for the user authorization result.
     *
     * > **NOTE**
     * >
     * > If you have called [onAuthorizationResult]{@link vpnExtension.VpnObserver.on} multiple times to register
     * > listeners and want to unregister the listener, you need to pass the callback passed in the last call or pass no
     * > parameter.
     *
     * @param { Callback<boolean> } [callback] - Listener callback used to return the user authorization result.
     *     <br>If this parameter is passed, the specified listener is unregistered. If no parameter is passed, all
     *     registered listeners are unregistered.
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @stagemodelonly
     * @since 26.0.0 dynamic
     * @since 26.0.1 static
     */
    offAuthorizationResult(callback?: Callback<boolean>): void;
  }

  /**
   * Defines a VPN connection object. Before calling **VpnConnection** APIs, you need to create a VPN connection object
   * by calling **vpnExt.createVpnConnection**.
   *
   * @syscap SystemCapability.Communication.NetManager.Vpn
   * @since 11 dynamic
   * @since 26.0.1 static
   */
  export interface VpnConnection {

    /**
     * Creates a VPN based on the specified configuration. This API uses a promise to return the result.
     *
     * > **NOTE**
     * >
     * > 1. You are advised to call [destroy()]{@link vpnExtension.VpnConnection.destroy()} or
     * > [destroy(vpnId: string)]{@link vpnExtension.VpnConnection.destroy(vpnId: string)} to destroy the VPN and clear
     * > resources when the VPN is not needed.
     * > 2. When error code 2200003 is returned by calling this interface, check whether the ohos.permission.INTERNET permission has been applied for.
     * 
     * @param { VpnConfig } config - VPN configuration.
     * @returns { Promise<int> } Promise used to return the result, which is the file descriptor of the virtual network
     *     interface card (vNIC).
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
     * Update connected VPN network configuration online. Use Promise asynchronous callbacks.
     *
     * > **Note: * *
     * >
     * > - This API can update only the VPNs that are connected and created by the current caller process. The VPN
     * > cannot be updated after being disconnected or destroyed. After the VPN creation process is restarted, the VPN
     * > creation process needs to be invoked again.
     * > [create]{@link @ohos.net.vpnExtension:vpnExtension.VpnConnection.create(config: VpnConfig)}Create a VPN.
     * > - Parameters that can be updated online include addresses, routes, dnsAddresses, searchDomains, mtu,
     * > isIPv4Accepted, isIPv6Accepted, trustedApplications, and
     * > blockedApplications. Other parameters cannot be updated online. The addresses parameter contains at least one
     * > valid address. The current VPN address is completely replaced each time the interface is invoked. Replace the
     * > original values of the transferred parameters and retain the original values of the parameters that are not
     * > transferred,
     * > If an empty array is input, the corresponding configuration is cleared.
     * > - To use the multi-VPN capability of the system, you need to specify the vpnId parameter, which must be the
     * > same as the vpnId used for creating the target VPN. This parameter is used to locate the VPN to be updated. In
     * > the single-VPN scenario, the vpnId parameter does not need to be transferred.
     * > - If the interface fails to be invoked, only part of the VPN configuration may be updated in some scenarios,
     * > which may cause the VPN function to be abnormal. In this case, disconnect and reconnect to the VPN.
     * 
     * 
     * @param { VpnConfig } config - Specifies the VPN configuration to be updated online.
     * @returns {Promise<int> } Promise object. If 0 is returned, the configuration is updated successfully. If the
     *  configuration fails to be updated, the corresponding error code is returned.
     * @throws { BusinessError } 2200001 - Invalid parameter value.
     * @throws { BusinessError } 2200002 - Operation failed. Cannot connect to service.
     * @throws { BusinessError } 2200003 - System internal error.
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    updateVpnConfig(config: VpnConfig): Promise<int>;

    /**
     * Generates a unique VPN ID. This API uses a promise to return the result.
     *
     * To use the multi-VPN capability of the system, you need to call this API to generate a VPN ID and configure it in
     * **VpnConfig**.
     *
     * > **NOTE**
     * >
     * > Currently, the multi-VPN capability of the system supports only IPv4.
     *
     * @returns { Promise<string> } Promise used to return the **vpnId**.
     * @throws { BusinessError } 19900001 - Invalid parameter value.
     * @throws { BusinessError } 19900002 - System internal error.
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 20 dynamic
     * @since 26.0.1 static
     */
    generateVpnId(): Promise<string>;

    /**
     * Protects sockets against a VPN connection. The data sent through sockets is directly transmitted over the
     * physical network and therefore the traffic does not traverse through the VPN. This API uses a promise to return
     * the result.
     *
     * @param { int } socketFd - Socket file descriptor. It can be obtained through
     *     [getSocketFd]{@link @ohos.net.socket:socket.TCPSocket.getSocketFd()}.
     * @returns { Promise<void> } Promise that returns no value.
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
     * Protect the socket from VPN connections, and data sent through the socket will be sent and received directly over
     * the physical network, so its traffic will not be forwarded through the VPN.
     * The value is returned in synchronous mode.
     *
     * > **Note: * *
     * >
     * > - This interface is invoked synchronously and completes service verification in the current thread. You are not
     * > advised to invoke a large number of socketFds in serial mode in the UI main thread loop.
     * > In batch scenarios, the asynchronous [protect]{@link vpnExtension.VpnConnection.protect()} interface or batch
     * > processing can be used.
     * > - This interface takes effect only for the input socketFD and needs to be invoked after the socket connection
     * > is established. A new connection derived from the socket needs to invoke this interface again.
     * > - When the interface throws the 2203004 error code, it indicates that the fwmark(firewall mark) fails to be
     * > set, and the traffic of the socket is still forwarded according to the VPN rule.
     * > Ensure that the socket is valid and try again, or use the asynchronous protect interface instead.
     *
     * @param { int } socketFd - Specifies the socketfd to be protected. The file descriptor is obtained through
     * [getSocketFd]{@link @ohos.net.socket:socket.TCPSocket.getSocketFd()},
     * <br>The value must be an integer.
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
     * Destroys a VPN. This API uses a promise to return the result.
     *
     * @returns { Promise<void> } Promise that returns no value.
     * @throws { BusinessError } 401 - Parameter error.
     * @throws { BusinessError } 2200002 - Operation failed. Cannot connect to service.
     * @throws { BusinessError } 2200003 - System internal error.
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    destroy(): Promise<void>;

    /**
     * Destroys a VPN based on the specified VPN ID. This API uses a promise to return the result.
     *
     * @param { string } vpnId - Unique VPN ID.
     * @returns { Promise<void> } Promise that returns no value.
     * @throws { BusinessError } 19900001 - Invalid parameter value.
     * @throws { BusinessError } 19900002 - System internal error.
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 20 dynamic
     * @since 26.0.1 static
     */
    destroy(vpnId: string): Promise<void>;

    /**
     * Protects application processes against a VPN connection. The data sent through the protected processes is
     * transmitted over the physical network without traversing the VPN. This API uses a promise to return the result.
     *
     * @returns { Promise<void>} Promise that returns no value.
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 22 dynamic
     * @since 26.0.1 static
     */
    protectProcessNet(): Promise<void>;
  }

  /**
   * Defines the VPN configuration.
   *
   * @syscap SystemCapability.Communication.NetManager.Vpn
   * @since 11 dynamic
   * @since 26.0.1 static
   */
  export interface VpnConfig {
    /**
     * Unique VPN ID.
     *
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 20 dynamic
     * @since 26.0.1 static
     */
    vpnId?: string;

    /**
     * IP addresses of vNICs. Before API version 23, a maximum of 64 IP addresses are supported. Starting from API
     * version 23, a maximum of 2000 IP addresses are supported.
     *
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    addresses: Array<LinkAddress>;

    /**
     * Route information of the vNIC. Before API version 23, a maximum of 1024 routes can be configured. Starting from
     * API version 23, a maximum of 10,000 routes can be configured.
     *
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    routes?: Array<RouteInfo>;

    /**
     * DNS server address information. After the DNS server address is configured, the proxied applications use the
     * configured DNS server for DNS queries when accessing the network while the VPN is started. A maximum of 64 DNS
     * server addresses can be configured.
     *
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    dnsAddresses?: Array<string>;

    /**
     * List of DNS search domains.
     *
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    searchDomains?: Array<string>;

    /**
     * Maximum transmission unit (MTU) value, in bytes. Value range: [576, 1500].
     *
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    mtu?: int;

    /**
     * Whether IPv4 is supported. The value **true** indicates support, and **false** indicates not supported. The
     * default value is **true**.
     *
     * **Note**: If IPv4 is supported, an IPv4 IP address must be configured in **addresses**.
     *
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    isIPv4Accepted?: boolean;

    /**
     * Whether IPv6 is supported. The value **true** indicates support, and **false** indicates not supported. The
     * default value is **false**.
     *
     * **Note**: If IPv6 is supported, an IPv6 IP address must be configured in **addresses**.
     *
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    isIPv6Accepted?: boolean;

    /**
     * Whether the built-in VPN is supported. The value **true** indicates support, and **false** indicates not
     * supported. The default value is **false**.
     *
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    isInternal?: boolean;

    /**
     * Whether the blocking mode is used. The value **true** indicates the blocking mode, and **false** indicates the
     * non-blocking mode. The default value is **false**.
     *
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    isBlocking?: boolean;

    /**
     * List of trusted applications, which are represented by bundle names of the string type. After such a list is
     * configured, only the applications in the list can be proxied by the VPN according to the specified **routes**.
     * Before API version 23, a maximum of 64 trusted application bundle names can be configured. Since API version 23,
     * a maximum of 256 trusted application bundle names can be configured.
     *
     * **Note**: Configure either **trustedApplications** or **blockedApplications** as they are mutually exclusive.
     *
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    trustedApplications?: Array<string>;

    /**
     * List of blocked applications, which are represented by bundle names of the string type. After such a list is
     * configured, only applications that are not in the list can be proxied by the VPN according to the specified
     * **routes**. Before API version 23, a maximum of 64 blocked application bundle names can be configured. Since API
     * version 23, a maximum of 256 blocked application bundle names can be configured.
     *
     * **Note**: Configure either **trustedApplications** or **blockedApplications** as they are mutually exclusive.
     *
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @since 11 dynamic
     * @since 26.0.1 static
     */
    blockedApplications?: Array<string>;

    /**
     * Whether to route local network (LAN) traffic to the VPN. When set to true, LAN traffic is allowed to be
     * forwarded through the VPN. When set to false, LAN traffic bypasses the VPN and is sent directly over the
     * physical network interface.
     *
     * > **NOTE**
     * >
     * > When set to true, the VPN application must configure **routes** that cover local network
     * > segments (for example, 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16, and fc00::/7);
     * > otherwise, LAN traffic will still be sent over the physical network.
     * The default value is **false**.
     *
     * @syscap SystemCapability.Communication.NetManager.Vpn
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    isLocalNetworkRouted?: boolean;
  }
}
export default vpnExtension;