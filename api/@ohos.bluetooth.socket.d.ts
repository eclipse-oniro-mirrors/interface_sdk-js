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
 * @file Bluetooth Socket Module
 * @kit ConnectivityKit
 */

import type { AsyncCallback, Callback } from './@ohos.base';
import type baseProfile from './@ohos.bluetooth.baseProfile';

/**
 * The **socket** module provides the Bluetooth socket function, which can be used to implement inter-device connection
 * and data transmission. When two devices communicate via Bluetooth sockets, they can be distinguished as client and
 * server based on their respective functions.
 *
 * The supported socket connections can be classified into two types, namely,
 * [Radio Frequency Communication Protocol (RFCOMM)](docroot://connectivity/bluetooth/terminology.md#rfcomm) and
 * [Logical Link Control and Adaptation Protocol (L2CAP)](docroot://connectivity/bluetooth/terminology.md#l2cap).
 *
 * <br>- RFCOMM is also known as Serial Port Profile ([SPP](docroot://connectivity/bluetooth/terminology.md#spp)) and
 * applies to Bluetooth Classic, which is also referred to as
 * [basic rate (BR)](docroot://connectivity/bluetooth/terminology.md#br)/
 * [enhanced data rate (EDR)](docroot://connectivity/bluetooth/terminology.md#edr).
 * <br>- L2CAP applies to Bluetooth Classic (BR/EDR) and Bluetooth Low Energy (
 * [BLE](docroot://connectivity/bluetooth/terminology.md#ble)).
 *
 * To create a client socket and initiate a connection to the server, use [socket.sppConnect]{@link socket.sppConnect}.
 *
 * To create a server socket and listen for the client connection, use [socket.sppListen]{@link socket.sppListen}.
 *
 * @syscap SystemCapability.Communication.Bluetooth.Core
 * @since 10 dynamic
 * @since 26.1.0 static
 */
declare namespace socket {
  /**
   * Creates a server listening socket. This API uses an asynchronous callback to return the result.
   *
   * <br>- To adapt to different use cases, you can create server sockets for different link types by setting the **type**
   * parameter in [socket.SppOptions]{@link socket.SppOptions}. This operation registers the corresponding service with
   * the Bluetooth subsystem to indicate the capabilities supported by the server.
   * <br>- The client can send a connection request to the server by calling [socket.sppConnect]{@link socket.sppConnect}.
   * <br>- If the server socket is no longer needed, the application needs to proactively close the socket by calling
   * [socket.sppCloseServerSocket]{@link socket.sppCloseServerSocket}. The Bluetooth subsystem then deletes the
   * corresponding service registered earlier. If the client initiates a connection at this time, the connection fails.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { string } name - Service name, which is a string of 0 to 256 characters.
   * @param { SppOptions } options - Socket configuration parameters.
   * @param { AsyncCallback<int> } callback - Callback used to return the result. If the server socket is created
   *     successfully, **err** is **undefined**, and **data** is the ID (a non-negative number) of the server socket.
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
   * @throws { BusinessError } 2900003 - Bluetooth disabled.
   * @throws { BusinessError } 2900004 - Profile not supported.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 10 dynamic
   * @since 26.1.0 static
   */
  function sppListen(name: string, options: SppOptions, callback: AsyncCallback<int>): void;

  /**
   * Obtains the (Protocol/Service Multiplexer [PSM](docroot://connectivity/bluetooth/terminology.md#psm)) value of the
   * L2CAP socket on the server. The PSM value is used to identify a specific service data transmission channel.
   *
   * > **NOTE**
   * >
   * > This API must be called on the server after [socket.sppListen]{@link socket.sppListen} is called, and the
   * > [SppType]{@link socket.SppType} passed to this API must be **SPP_L2CAP** or **SPP_L2CAP_BLE**.
   *
   * @param { int } serverSocket - ID of the server socket.
   *     <br>You can obtain the value from the asynchronous callback returned after
   *     [socket.sppListen]{@link socket.sppListen} is called.
   * @returns { int } PSM value of the L2CAP socket.
   *     <br>- If [SppType]{@link socket.SppType} is set to **SPP_L2CAP_BLE**, the valid value range of the return value
   *     is [0x01, 0xFF].
   *     <br>- If [SppType]{@link socket.SppType} is set to **SPP_L2CAP**, the valid value range of the return value is
   *     [0x0000, 0xFFFF].
   *     <br>- If the server connection fails to be established or [SppType]{@link socket.SppType} is not set to
   *     **L2CAP**, **-1** is returned.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 20 dynamic
   * @since 26.1.0 static
   */
  function getL2capPsm(serverSocket: int): int;

  /**
   * Accepts the socket connection request from the client. This API uses an asynchronous callback to return the result.
   *
   * <br>- This API can be called to listen for the client connection request only after the server socket is created by
   * calling [socket.sppListen]{@link socket.sppListen}.
   * <br>- This API is in blocking mode until a connection request is received from the client.
   * <br>- The client can send a connection request to the server by calling [socket.sppConnect]{@link socket.sppConnect}.
   * <br>- After the connection is established, the server can send data to the client by calling APIs such as
   * [socket.sppWrite]{@link socket.sppWrite}, [socket.sppWriteAsync]{@link socket.sppWriteAsync} and
   * [socket.sppReadAsync]{@link socket.sppReadAsync}.
   * <br>- If the connection is no longer needed, the server can call
   * [socket.sppCloseClientSocket]{@link socket.sppCloseClientSocket} to disconnect the specified client socket.
   *
   * @param { int } serverSocket - ID of the server socket.
   *     <br>You can obtain the value from the asynchronous callback returned after
   *     [socket.sppListen]{@link socket.sppListen} is called.
   * @param { AsyncCallback<int> } callback - Callback used to return the result. If the connection is established
   *     successfully, **err** is **undefined**, and **data** is the ID (a non-negative number) of the client socket
   *     that initiates the connection request. Otherwise, **err** is an error object.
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
   * @since 26.1.0 static
   */
  function sppAccept(serverSocket: int, callback: AsyncCallback<int>): void;

  /**
   * Creates a client socket and sends a connection request to the specific service of the server. This API uses an asynchronous callback to return the result.
   *
   * <br>- The **type** parameter in [SppOptions]{@link socket.SppOptions} indicates the type of the service to be
   * connected.
   * <br>- Ensure that the service to be connected is available on the server. The server can use
   * [socket.sppListen]{@link socket.sppListen} to subscribe to connection requests from the client.
   * <br>- After the connection is established, the client can call [socket.sppWrite]{@link socket.sppWrite} or
   * [socket.sppWriteAsync]{@link socket.sppWriteAsync} to transmit data with the server.
   * <br>- If the connection is no longer needed, the client can call
   * [socket.sppCloseClientSocket]{@link socket.sppCloseClientSocket} to disconnect the connection.
   *
   * @permission ohos.permission.ACCESS_BLUETOOTH
   * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
   * @param { SppOptions } options - Socket configuration parameters.
   * @param { AsyncCallback<int> } callback - Callback used to return the result. If the connection is successfully
   *     initiated by the client, **err** is **undefined**, and **data** is the ID (a non-negative number) of the current
   *     client socket. Otherwise, **err** is an error object.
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
   * @since 26.1.0 static
   */
  function sppConnect(deviceId: string, options: SppOptions, callback: AsyncCallback<int>): void;

  /**
   * Deletes the specified server socket. This API can only be used on the server.
   *
   * <br>- You need to call [socket.sppListen]{@link socket.sppListen} first to obtain the valid ID of the server socket.
   * <br>- If listening is no longer required for the server socket, you can call this API to close the socket. The
   * Bluetooth subsystem then deletes the corresponding service registered earlier. If the client initiates a connection
   * at this time, the connection fails.
   * <br>- If the server socket is connected to other clients, the connection will be disconnected after this API is called.
   *
   * @param { int } socket - ID of the server socket.
   *     <br>You can obtain the value from the asynchronous callback returned after
   *     [socket.sppListen]{@link socket.sppListen} is called.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 10 dynamic
   * @since 26.1.0 static
   */
  function sppCloseServerSocket(socket: int): void;

  /**
   * Closes the specified client socket and disconnects the client from the server. This API can be used on both the
   * client and server.
   *
   * <br>- To use this API on the client, make sure that a connection has been established successfully after
   * [socket.sppConnect]{@link socket.sppConnect} is called.
   * <br>- To use this API on the server, make sure that a connection has been established successfully after
   * [socket.sppAccept]{@link socket.sppAccept} is called.
   * <br>- If a socket connection is no longer needed, the application must disconnect the connection between the client and
   * server by calling this API.
   *
   * @param { int } socket - ID of the client socket.
   *     <br>You can obtain the value from the asynchronous callback returned after
   *     [socket.sppAccept]{@link socket.sppAccept} or [socket.sppConnect]{@link socket.sppConnect} is called.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2900001 - Service stopped.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 10 dynamic
   * @since 26.1.0 static
   */
  function sppCloseClientSocket(socket: int): void;

  /**
   * Sends data to the peer end. This API can be used on both the client and server.
   *
   * <br>- This API is valid only after the connection between the client and server is successfully established.
   * <br>- To use this API on the client, make sure that a connection has been established successfully after
   * [socket.sppConnect]{@link socket.sppConnect} is called.
   * <br>- To use this API on the server, make sure that a connection has been established successfully after
   * [socket.sppAccept]{@link socket.sppAccept} is called.
   * <br>- If you need to detect errors such as abnormal disconnection during data transmission, you are advised to use
   * [socket.sppWriteAsync]{@link socket.sppWriteAsync}.
   * <br>- According to the Bluetooth protocol, the data channel needs to enter the sleep mode when it is idle to reduce
   * power consumption. During the Bluetooth subsystem implementation, the data channel enters the sleep mode when no
   * data is exchanged within 5s to 7s. As a result, it takes about 500 ms to exit the sleep mode before data is sent
   * using this API.
   * <br>- To reduce the time taken for the data channel to exit the sleep mode before data is sent, you are advised to send
   * heartbeat data of any size to the data channel every 3s to keep the data channel alive. This prevents the data
   * channel from entering the sleep mode, but increases the device power consumption.
   *
   * <!--RP1--><!--RP1End-->
   *
   * @param { int } clientSocket - ID of the client socket.
   *     <br>You can obtain the value from the asynchronous callback returned after
   *     [socket.sppAccept]{@link socket.sppAccept} or [socket.sppConnect]{@link socket.sppConnect} is called.
   * @param { ArrayBuffer } data - Data to write.
   *     <br>For an L2CAP link (**SPP_L2CAP** or **SPP_L2CAP_BLE**), the data size cannot exceed the maximum size of
   *     data that can be sent over the current link. You can obtain the maximum size by calling
   *     [socket.getMaxTransmitDataSize]{@link socket.getMaxTransmitDataSize}.
   * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
   *     <br>1. Mandatory parameters are left unspecified;
   *     <br>2. Incorrect parameter types;
   *     <br>3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2901054 - IO error.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 10 dynamic
   * @since 26.1.0 static
   */
  function sppWrite(clientSocket: int, data: ArrayBuffer): void;

  /**
   * Sends data to the peer end. This API can be used on both the client and server. This API uses a promise to return
   * the result. When the connection is terminated, this API throws and returns an error code.
   *
   * <br>- This API is valid only after the connection between the client and server is successfully established.
   * <br>- To use this API on the client, make sure that a connection has been established successfully after
   * [socket.sppConnect]{@link socket.sppConnect} is called.
   * <br>- To use this API on the server, make sure that a connection has been established successfully after
   * [socket.sppAccept]{@link socket.sppAccept} is called.
   * <br>- According to the Bluetooth protocol, the data channel needs to enter the sleep mode when it is idle to reduce
   * power consumption. During the Bluetooth subsystem implementation, the data channel enters the sleep mode when no
   * data is exchanged within 5s to 7s. As a result, it takes about 500 ms to exit the sleep mode before data is sent
   * using this API.
   * <br>- To reduce the time taken for the data channel to exit the sleep mode before data is sent, you are advised to send
   * heartbeat data of any size to the data channel every 3s to keep the data channel alive. This prevents the data
   * channel from entering the sleep mode, but increases the device power consumption.
   *
   * <!--RP3--><!--RP3End-->
   *
   * @param { int } clientSocket - ID of the client socket.
   *     <br>You can obtain the value from the asynchronous callback returned after [sppAccept]{@link socket.sppAccept}
   *     or [sppConnect]{@link socket.sppConnect} is called.
   * @param { ArrayBuffer } data - Data to write.
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2901054 - IO error.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 18 dynamic
   * @since 26.1.0 static
   */
  function sppWriteAsync(clientSocket: int, data: ArrayBuffer): Promise<void>;

  /**
   * Reads data sent by the peer end. This API can be used on both the client and server. This API uses a promise to
   * return the result. When the connection is terminated, this API throws and returns an error code.
   *
   * <br>- To use this API on the client, make sure that a connection has been established successfully after
   * [socket.sppConnect]{@link socket.sppConnect} is called.
   * <br>- To use this API on the server, make sure that a connection has been established successfully after
   * [socket.sppAccept]{@link socket.sppAccept} is called.
   * <br>- This API cannot be used with
   * [socket.on('sppRead')]{@link socket.on(type: 'sppRead', clientSocket: number, callback: Callback<ArrayBuffer>)},
   * which is supported since API version 10. For the same socket, only the
   * [socket.on('sppRead')]{@link socket.on(type: 'sppRead', clientSocket: number, callback: Callback<ArrayBuffer>)} or
   * **socket.sppReadAsync** API can be used.
   * <br>- This API returns the read data using a promise. You are advised to call this API cyclically after successful
   * connection to obtain the received data. If this API is not called in a timely manner, the received data will be
   * lost.
   * <br>- This API works in asynchronous mode. The next call is allowed only after the asynchronous callback is returned.
   *
   * <!--RP4--><!--RP4End-->
   *
   * @param { int } clientSocket - ID of the client socket.
   *     <br>You can obtain the value from the asynchronous callback returned after [sppAccept]{@link socket.sppAccept}
   *     or [sppConnect]{@link socket.sppConnect} is called.
   * @returns { Promise<ArrayBuffer> } Promise used to return the read data.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2901054 - IO error.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 18 dynamic
   * @since 26.1.0 static
   */
  function sppReadAsync(clientSocket: int): Promise<ArrayBuffer>;

  /**
   * Obtains the Bluetooth address of the peer end in the socket connection. This API can be used on both the client and
   * server. To use this API on the client, make sure that a connection has been established successfully after
   * [socket.sppConnect]{@link socket.sppConnect} is called. To use this API on the server, make sure that a connection
   * has been established successfully after [socket.sppAccept]{@link socket.sppAccept} is called.
   *
   * @param { int } clientSocket - ID of the client socket.
   *     <br>You can obtain the value from the asynchronous callback returned after
   *     [socket.sppAccept]{@link socket.sppAccept} or [socket.sppConnect]{@link socket.sppConnect} is called.
   * @returns { string } IP address of the peer device.
   *     <br>For security reasons, the device address obtained is a virtual MAC address.
   *     <br>- The address of a paired device will not change.
   *     <br>- If Bluetooth is disabled and then enabled again, the virtual address will change immediately.
   *     <br>- If the pairing is canceled, the Bluetooth subsystem will determine when to change the address based on
   *     whether the address is still being used by another app. If the address is being used by another app, the
   *     address will not be changed immediately. When no app is using the address, the address will be reclaimed and a
   *     new virtual address will be allocated the next time it is requested.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 17 dynamic
   * @since 26.1.0 static
   */
  function getDeviceId(clientSocket: int): string;

  /**
   * Obtains the maximum size of data that can be received on the current socket link type. This API can be used by both
   * the client and server. When data is received through [socket.sppReadAsync]{@link socket.sppReadAsync} or
   * [socket.on('sppRead')]{@link socket.on(type: 'sppRead', clientSocket: number, callback: Callback<ArrayBuffer>)},
   * the size of data received at a time cannot exceed the return value of this API. This limitation does not apply to
   * the **SPP_RFCOMM** link type. For example, when a large amount of data needs to be received, such as file transfer
   * and data synchronization, you can call this API to obtain the maximum amount of data that can be received at a
   * time, so that the received data can be fragmented.
   *
   * <br>- To use this API on the client, make sure that a connection has been established successfully after
   * [socket.sppConnect]{@link socket.sppConnect} is called.
   * <br>- To use this API on the server, make sure that a connection has been established successfully after
   * [socket.sppAccept]{@link socket.sppAccept} is called.
   * <br>- The return value is **0** if the socket link type is [SPP_RFCOMM]{@link socket.SppType}, indicating that the
   * maximum size of received data is unlimited.
   *
   * @param { int } clientSocket - ID of the client socket.
   *     <br>You can obtain the value from the asynchronous callback returned after [sppAccept]{@link socket.sppAccept}
   *     or [sppConnect]{@link socket.sppConnect} is called.
   * @returns { int } Maximum size of the received data, in bytes.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 22 dynamic
   * @since 26.1.0 static
   */
  function getMaxReceiveDataSize(clientSocket: int): int;

  /**
   * Obtains the maximum size of data that can be sent on the current socket link type. This API can be used by both the
   * client and server. When [socket.sppWrite]{@link socket.sppWrite} or
   * [socket.sppWriteAsync]{@link socket.sppWriteAsync} is called to send data, the size of data sent at a time cannot
   * exceed the return value of this API. This limitation does not apply to the **SPP_RFCOMM** link type. For example,
   * when a large amount of data needs to be sent, such as file transfer and audio/video data transmission, you can call
   * this API to obtain the maximum amount of data that can be sent at a time, so that the data to be sent can be
   * fragmented.
   *
   * <br>- To use this API on the client, make sure that a connection has been established successfully after
   * [socket.sppConnect]{@link socket.sppConnect} is called.
   * <br>- To use this API on the server, make sure that a connection has been established successfully after
   * [socket.sppAccept]{@link socket.sppAccept} is called.
   * <br>- The return value is **0** if the socket link type is [SPP_RFCOMM]{@link socket.SppType}, indicating that the
   * maximum size of data to be sent is unlimited.
   *
   * @param { int } clientSocket - ID of the client socket.
   *     <br>You can obtain the value from the asynchronous callback returned after [sppAccept]{@link socket.sppAccept}
   *     or [sppConnect]{@link socket.sppConnect} is called.
   * @returns { int } Maximum size of the sent data, in bytes.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 22 dynamic
   * @since 26.1.0 static
   */
  function getMaxTransmitDataSize(clientSocket: int): int;

  /**
   * Checks whether the current link is connected. This API can be used by both the client and server.
   *
   * @param { int } clientSocket - ID of the client socket.
   *     <br>You can obtain the value from the asynchronous callback returned after [sppAccept]{@link socket.sppAccept}
   *     or [sppConnect]{@link socket.sppConnect} is called.
   * @returns { boolean } Whether the socket link is connected. The value **true** indicates that the socket link is
   *     connected, and **false** indicates the opposite.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 22 dynamic
   * @since 26.1.0 static
   */
  function isConnected(clientSocket: int): boolean;

  /**
   * Subscribes to socket read request events. This API can be used on both the client and server. After this API is
   * called, the subscribed callback is invoked when data sent by the peer end is received.
   * This API uses an asynchronous callback to return the result.
   *
   * <br>- To use this API on the client, make sure that a connection has been established successfully after
   * [socket.sppConnect]{@link socket.sppConnect} is called.
   * <br>- To use this API on the server, make sure that a connection has been established successfully after
   * [socket.sppAccept]{@link socket.sppAccept} is called.
   * <br>- This API cannot be used with [socket.sppReadAsync]{@link socket.sppReadAsync}, which is supported since API
   * version 18. For the same socket connection, only the **socket.on('sppRead')** or
   * [socket.sppReadAsync]{@link socket.sppReadAsync} API can be used.
   * <br>- If you need to detect errors such as abnormal disconnection during data transmission, you are advised to use
   * [socket.sppReadAsync]{@link socket.sppReadAsync}.
   *
   * <!--RP2--><!--RP2End-->
   *
   * @param { 'sppRead' } type - Event type. The value **sppRead** indicates the SPP read request event.
   *     <br>This event is triggered when data sent by the peer device is received.
   * @param { number } clientSocket - ID of the client socket.
   *     <br>You can obtain the value from the asynchronous callback returned after
   *     [socket.sppAccept]{@link socket.sppAccept} or [socket.sppConnect]{@link socket.sppConnect} is called.
   * @param { Callback<ArrayBuffer> } callback - Callback used to return the read data.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2901054 - IO error.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 10 dynamic
   */
  function on(type: 'sppRead', clientSocket: number, callback: Callback<ArrayBuffer>): void;

  /**
   * Subscribe the event reported when data is read from the socket.
   * This API uses an asynchronous callback to return the result.
   *
   * @param { int } clientSocket - Client socket ID, which is obtained by [sppAccept]{@link socket.sppAccept} or [sppConnect]{@link socket.sppConnect}.
   *     The value should be an integer.
   * @param { Callback<ArrayBuffer> } callback - Callback used to listen for the spp read event.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 2901054 - IO error.
   * @throws { BusinessError } 2900099 - Operation failed.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 26.1.0 static
   */
  function onSppRead(clientSocket: int, callback: Callback<ArrayBuffer>): void;
  /**
   * Unsubscribes from socket read request events.
   *
   * <br>- This API can be called to cancel the subscription only after
   * [socket.on('sppRead')]{@link socket.on(type: 'sppRead', clientSocket: number, callback: Callback<ArrayBuffer>)} is
   * successfully called.
   * <br>- To use this API on the client, make sure that a connection has been established successfully after
   * [socket.sppConnect]{@link socket.sppConnect} is called.
   * <br>- To use this API on the server, make sure that a connection has been established successfully after
   * [socket.sppAccept]{@link socket.sppAccept} is called.
   *
   * @param { 'sppRead' } type - Event type. The value **sppRead** indicates the SPP read request event.
   * @param { number } clientSocket - ID of the client socket.
   *     <br>You can obtain the value from the asynchronous callback returned after
   *     [socket.sppAccept]{@link socket.sppAccept} or [socket.sppConnect]{@link socket.sppConnect} is called.
   * @param { Callback<ArrayBuffer> } [callback] - Callback to unregister.
   *     <br>If this parameter is specified, it must be the same as the callback in
   *     [socket.on('sppRead')]{@link socket.on(type: 'sppRead', clientSocket: number, callback: Callback<ArrayBuffer>)}.
   *     If this parameter is not specified, all callbacks corresponding to the event type are unregistered.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 10 dynamic
   */
  function off(type: 'sppRead', clientSocket: number, callback?: Callback<ArrayBuffer>): void;

  /**
   * Unsubscribe the event reported when data is read from the socket.
   *
   * @param { int } clientSocket - Client socket ID, which is obtained by [sppAccept]{@link socket.sppAccept} or [sppConnect]{@link socket.sppConnect}.
   *     The value should be an integer.
   * @param { Callback<ArrayBuffer> } [callback] - Callback used to listen for the spp read event.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 26.1.0 static
   */
  function offSppRead(clientSocket: int, callback?: Callback<ArrayBuffer>): void;

  /**
   * Defines the socket configuration parameters.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 10 dynamic
   * @since 26.1.0 static
   */
  interface SppOptions {
    /**
     * Service UUID of the RFCOMM socket, for example, **00001101-0000-1000-8000-00805F9B34FB**.
     *
     * <br>- You are advised to use a custom service UUID (which can be generated using the
     * [util.generateRandomUUID]{@link @ohos.util:util.generateRandomUUID}) or the Serial Port UUID (00001101-0000-1000-
     * 8000-00805F9B34FB) defined in the standard protocol.
     * <br>- This parameter is mandatory when **SppType** is set to **SPP_RFCOMM**.
     * <br>- This parameter is set to an empty string when **SppType** is set to **SPP_L2CAP** or **SPP_L2CAP_BLE**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 26.1.0 static
     */
    uuid: string;
    /**
     * Whether it is a secure channel. The value **true** indicates a secure channel, and the value **false** indicates
     * a non-secure channel.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 26.1.0 static
     */
    secure: boolean;
    /**
     * Bluetooth socket type.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 26.1.0 static
     */
    type: SppType;
    /**
     * PSM value, which is used to identify a specific service data transmission channel. If this parameter is not set,
     * the default value **-1** is used.
     *
     * For the client:
     *
     * <br>- If **SppType** is set to **SPP_RFCOMM**, this parameter is left empty.
     * <br>- If **SppType** is set to **SPP_L2CAP_BLE** or **SPP_L2CAP**, the value of this parameter must be the same as
     * that of the server.
     *
     * For the server:
     *
     * <br>- If **SppType** is set to **SPP_RFCOMM**, this parameter is left empty.
     * <br>- If **SppType** is set to **SPP_L2CAP_BLE**, the value of this parameter must be automatically allocated by the
     * system. The valid value range is [0x01, 0xFF].
     * <br>- If **SppType** is set to **SPP_L2CAP**, the value of this parameter can be manually set or automatically
     * allocated by the Bluetooth subsystem. If the value is set, the valid value range is [0x01, 0xFEFF], and the least
     * significant bit of the least significant byte must be **1**, and the least significant bit of the most
     * significant byte must be **0**. If the value is allocated by the Bluetooth subsystem, this parameter is left
     * unspecified. You can obtain the value of this parameter by calling
     * [socket.getL2capPsm]{@link socket.getL2capPsm}.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 20 dynamic
     * @since 26.1.0 static
     */
    psm?: int;
  }

  /**
   * Enumerates the Bluetooth socket types.
   *
   * <br>- You need to select different socket types for different Bluetooth devices.
   * <br>- You must use the L2CAP socket type for BLE devices.
   * <br>- You are advised to use the RFCOMM socket type for BR/EDR devices. This mode enables dynamic negotiation of
   * channels via the service UUID (that is, the process where devices automatically determine communication channels by
   * querying the service UUID), while providing higher security and reliability.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 10 dynamic
   * @since 26.1.0 static
   */
  enum SppType {
    /**
     * RFCOMM socket for BR/EDR devices.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 26.1.0 static
     */
    SPP_RFCOMM = 0,
    /**
     * L2CAP socket for BR/EDR devices.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 20 dynamic
     * @since 26.1.0 static
     */
    SPP_L2CAP = 1,
    /**
     * L2CAP socket for BLE devices.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 20 dynamic
     * @since 26.1.0 static
     */
    SPP_L2CAP_BLE = 2
  }
}

export default socket;