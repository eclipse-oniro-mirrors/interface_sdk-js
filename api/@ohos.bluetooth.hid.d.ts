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
 * @file Bluetooth HID Module
 * @kit ConnectivityKit
 */

import type baseProfile from './@ohos.bluetooth.baseProfile';
import { Callback } from './@ohos.base';
import type common from './@ohos.bluetooth.common';

/**
 * The **hid** module provides Bluetooth capabilities based on Bluetooth Classic's
 * [Human Interface Device Profile (HID)](docroot://connectivity/bluetooth/terminology.md#hid), such as obtaining the
 * Bluetooth connection status.
 *
 * When the local device is registered as an HID device, you can use the APIs provided by
 * [HidDeviceProfile]{@link hid.HidDeviceProfile}. The local device can connect to and interact with only classic
 * Bluetooth devices.
 *
 * @syscap SystemCapability.Communication.Bluetooth.Core
 * @since 10 dynamic
 * @since 23 static
 */
declare namespace hid {
  /**
   * Defines the **BaseProfile** API, which provides common capabilities such as subscription to connection status and
   * connection status obtaining.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 10 dynamic
   * @since 23 static
   */
  type BaseProfile = baseProfile.BaseProfile;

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
   * Creates a Bluetooth [HID host](docroot://connectivity/bluetooth/terminology.md#hid-host) instance. Through this
   * instance, you can use the local device as the HID host and implement functions such as obtaining the Bluetooth HID
   * connection status.
   *
   * @returns { HidHostProfile } HID host instance.
   *     <br>- The **HidHostProfile** class is inherited from [BaseProfile]{@link @ohos.bluetooth.baseProfile:baseProfile.BaseProfile}. Therefore, you can
   *     use the APIs in its parent class.
   *     <br>- The counterpart of the HID host role is the
   *     [HID device](docroot://connectivity/bluetooth/terminology.md#hid-device) role.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 10 dynamic
   * @since 23 static
   */
  function createHidHostProfile(): HidHostProfile;

  /**
   * The **HidHostProfile** class provides functions such as connecting to and disconnecting from Bluetooth HID devices.
   * It is applicable to scenarios where the system app manages Bluetooth HID devices. Before using the
   * **HidHostProfile** APIs, you need to create an instance of this class by using
   * [createHidHostProfile()]{@link hid.createHidHostProfile}.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 10 dynamic
   * @since 23 static
   */
  interface HidHostProfile extends BaseProfile {
    /**
     * Connects to the HidHost service of a device. Use scenarios: When an app needs to connect to HID peripherals such
     * as Bluetooth keyboards, mouse devices, and game handle controls for input interaction, this API is called to
     * initiate an HID connection to the host.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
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
     * @since 10 dynamic
     * @since 23 static
     */
    connect(deviceId: string): void;

    /**
     * Disconnects from the HidHost service of a device. Use scenarios: When the HID device is no longer used, another
     * HID device needs to be switched, or the Bluetooth HID connection resources need to be released, call this API to
     * terminate the HID connection to the host.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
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
     * @since 10 dynamic
     * @since 23 static
     */
    disconnect(deviceId: string): void;
  }

  /**
   * Creates a Bluetooth [HID device](docroot://connectivity/bluetooth/terminology.md#hid-device) instance. Through this
   * instance, you can use the local device as the HID device and implement functions such as obtaining the Bluetooth
   * HID connection status.
   *
   * @returns { HidDeviceProfile } HidDeviceProfile HID device instance.
   *     <br>- The **HidDeviceProfile** class is inherited from [BaseProfile]{@link @ohos.bluetooth.baseProfile:baseProfile.BaseProfile}. Therefore, you can
   *     use the APIs in its parent class.
   *     <br>- The counterpart of the HID device role is the
   *     [HID host](docroot://connectivity/bluetooth/terminology.md#hid-host) role.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 23 dynamic
   * @since 26.1.0 static
   */
  function createHidDeviceProfile(): HidDeviceProfile;

  /**
   * Represents the [HID Device](docroot://connectivity/bluetooth/terminology.md#hid-device) role in Bluetooth HID
   * communication.
   *
   * <br>- This class is inherited from [BaseProfile]{@link @ohos.bluetooth.baseProfile:baseProfile.BaseProfile}. Therefore, you can use the APIs in its parent
   * class.
   * <br>- Before using the APIs of this class, you need to construct an instance of the class by calling
   * [createHidDeviceProfile]{@link hid.createHidDeviceProfile}.
   * <br>- You can use this instance to operate the device, for example, call
   * [registerHidDevice]{@link hid.HidDeviceProfile.registerHidDevice} to register an HID device and call
   * [sendReport]{@link hid.HidDeviceProfile.sendReport} to send a report.
   * <br>- The role corresponding to this instance role is
   * [HID host](docroot://connectivity/bluetooth/terminology.md#hid-host).
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 23 dynamic
   * @since 26.1.0 static
   */
  interface HidDeviceProfile extends BaseProfile {
    /**
     * Registers an HID device so that the application can communicate with an HID host (such as a computer or mobile
     * phone). This API uses an asynchronous callback to return the result.
     *
     * <br>- After calling this API to register the HID device successfully, the application can call the
     * [connect]{@link hid.HidDeviceProfile.connect} API to connect to the HID host.
     * <br>- Only one application can successfully register an HID device at a time. If the same application registers the
     * HID device repeatedly, the registration will fail. After the registration is successful, other applications will
     * also fail to register the HID device.
     * <br>- When the application no longer needs the HID device, it needs to call the
     * [unregisterHidDevice]{@link hid.HidDeviceProfile.unregisterHidDevice} API to unregister the HID device.
     * <br>- When this API is called, the application must be in the foreground. Otherwise, the registration will fail.
     * <br>- After the registration is successful, if the application transitions to the background, the HID device will be
     * automatically unregistered. The registration status change is reported to the upper-layer application through a
     * callback.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { HidDeviceSdp } sdp - Service capability record of an HID device, which defines the device type,
     *     descriptor, and other information.
     * @param { HidDeviceQos } inQos - QoS configuration of the input channel, which is used to define the data flow
     *     parameters from the peer end to the local end.
     * @param { HidDeviceQos } outQos - QoS configuration of the output channel, which is used to define the data flow
     *     parameters from the local end to the peer end.
     * @param { Callback<boolean> } callback - Callback used to return the registration status. **true** is returned if
     *     the HID device is registered; **false** otherwise.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2903050 - Application is not in the foreground.
     * @throws { BusinessError } 2903051 - Any app has been registered.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    registerHidDevice(sdp: HidDeviceSdp, inQos: HidDeviceQos, outQos: HidDeviceQos, callback: Callback<boolean>): void;

    /**
     * Unregisters an HID device and releases all related resources.
     *
     * <br>- If the local end has established a connection with the HID host by calling
     * [connect]{@link hid.HidDeviceProfile.connect} before this API is called, the connection will be disconnected
     * after this API is called.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    unregisterHidDevice(): void;

    /**
     * Initiates a connection to a specified HID host.
     *
     * <br>- Before calling this API, call [registerHidDevice]{@link hid.HidDeviceProfile.registerHidDevice} to register the
     * HID device.
     * <br>- You can call
     * [on('connectionStateChange')]{@link @ohos.bluetooth.baseProfile:baseProfile.BaseProfile.on(type: 'connectionStateChange', callback: Callback<StateChangeParam>)}
     * to subscribe to connection status change events.
     * <br>- When the connection is no longer needed, call [disconnect]{@link hid.HidDeviceProfile.disconnect} to
     * disconnect. In addition, calling [unregisterHidDevice]{@link hid.HidDeviceProfile.unregisterHidDevice} to
     * unregister also disconnects the existing HID host connection.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { BluetoothAddress } deviceId - Address information of the peer Bluetooth device to be connected.
     *     **rawAddressType** is not involved in the HID device and does not need to be set.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Remote Device profile not supported.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2903052 - App not register.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    connect(deviceId: BluetoothAddress): void;

    /**
     * Disconnects from the HID host and releases related resources.
     *
     * <br>- After the call is successful, the capability registration status of the current HID device is not affected. The
     * application is still in the registration status and can call [connect]{@link hid.HidDeviceProfile.connect} again
     * to connect to a new HID host.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2903052 - App not register.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    disconnect(): void;

    /**
     * Sends report data to a connected HID host.
     *
     * <br>- Before calling this API, ensure that [registerHidDevice]{@link hid.HidDeviceProfile.registerHidDevice} has been
     * called to complete the registration and [connect]{@link hid.HidDeviceProfile.connect} has been called to
     * establish a connection with the HID host.
     * <br>- The length and content of the report data must be the same as those defined by
     * [HidDeviceSdp]{@link hid.HidDeviceSdp} during HID device registration. Otherwise, the HID host cannot correctly
     * parse the report data.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { int } id - Report ID defined in the descriptor provided by [HidDeviceSdp]{@link hid.HidDeviceSdp} during
     *     HID device registration, which is used to identify the report type. For a simple device without an ID, this
     *     parameter must be set to **0**. For a device that defines multiple report IDs, the corresponding ID value
     *     must be passed, which must be the same as the value defined in the descriptor.
     * @param { Uint8Array } reportData - Report data. The content length and parsing mode must strictly match the
     *     format defined for the report ID in the descriptor.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2903052 - App not register.
     * @throws { BusinessError } 2903053 - Device not connected.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    sendReport(id: int, reportData: Uint8Array): void;

    /**
     * Replies to a specific request from a connected HID host.
     *
     * <br>- Before calling this API, ensure that [registerHidDevice]{@link hid.HidDeviceProfile.registerHidDevice} has been
     * called to complete the registration and [connect]{@link hid.HidDeviceProfile.connect} has been called to
     * establish a connection with the HID host.
     * <br>- You can call [onGetReport]{@link hid.HidDeviceProfile.onGetReport(callback: Callback<GetReportData>)} to
     * subscribe to events for receiving requests from hosts.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { ReportType } type - Report type, which must be the same as the type received in the
     *     [onGetReport]{@link hid.HidDeviceProfile.onGetReport(callback: Callback<GetReportData>)} callback.
     * @param { int } id - Report ID defined in the descriptor provided by [HidDeviceSdp]{@link hid.HidDeviceSdp} during
     *     HID device registration, which is used to identify the report type. For a simple device without an ID, this
     *     parameter must be set to **0**. For a device that defines multiple report IDs, the corresponding ID value
     *     must be passed, which must be the same as the value defined in the descriptor.
     * @param { Uint8Array } reportData - Report data. The content length and parsing mode must strictly match the
     *     format defined for the report ID in the descriptor.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2903052 - App not register.
     * @throws { BusinessError } 2903053 - Device not connected.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    replyReport(type: ReportType, id: int, reportData: Uint8Array): void;

    /**
     * Reports errors of a specific type to a connected HID host. This API is usually used to report an error when the
     * data received from the [onGetReport]{@link hid.HidDeviceProfile.onGetReport(callback: Callback<GetReportData>)}
     * or [onSetReport]{@link hid.HidDeviceProfile.onSetReport(callback: Callback<SetReportData>)} callback does not
     * meet the expectation.
     *
     * <br>- Before calling this API, ensure that [registerHidDevice]{@link hid.HidDeviceProfile.registerHidDevice} has been
     * called to complete the registration and [connect]{@link hid.HidDeviceProfile.connect} has been called to
     * establish a connection with the HID host.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { ErrorReason } error - Type of the error to be reported to the HID host.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @throws { BusinessError } 2903052 - App not register.
     * @throws { BusinessError } 2903053 - Device not connected.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    reportError(error: ErrorReason): void;

    /**
     * Subscribes to the events for sending [GET_REPORT](docroot://connectivity/bluetooth/terminology.md#hid)
     * transmission requests by an HID host to an HID device. This API uses an asynchronous callback to return the
     * result. After receiving the callback, you can call the [replyReport]{@link hid.HidDeviceProfile.replyReport} API
     * to reply. When the received data does not meet the expectation, you can call the
     * [reportError]{@link hid.HidDeviceProfile.reportError} API to reply.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<GetReportData> } callback - Callback used to return the received report data.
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
    onGetReport(callback: Callback<GetReportData>): void;

    /**
     * Unsubscribes from the events for sending [GET_REPORT](docroot://connectivity/bluetooth/terminology.md#hid)
     * transmission requests by an HID host to an HID device.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<GetReportData> } [callback] - Callback to unregister. If this parameter is specified, it must
     *     be the same as the callback in
     *     [onGetReport]{@link hid.HidDeviceProfile.onGetReport(callback: Callback<GetReportData>)}. If this parameter
     *     is not specified, all callbacks corresponding to the event type are unsubscribed.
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
    offGetReport(callback?: Callback<GetReportData>): void;

    /**
     * Subscribes to the events for sending [SET_REPORT](docroot://connectivity/bluetooth/terminology.md#hid)
     * transmission requests by an HID host to an HID device. This API uses an asynchronous callback to return the
     * result. When the received data does not meet the expectation, you can call the
     * [reportError]{@link hid.HidDeviceProfile.reportError} API to reply.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<SetReportData> } callback - Callback used to return the received report data.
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
    onSetReport(callback: Callback<SetReportData>): void;

    /**
     * Unsubscribes from the events for sending [SET_REPORT](docroot://connectivity/bluetooth/terminology.md#hid)
     * transmission requests by an HID host to an HID device.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<SetReportData> } [callback] - Callback to unregister. If this parameter is specified, it must
     *     be the same as the callback in
     *     [onSetReport]{@link hid.HidDeviceProfile.onSetReport(callback: Callback<SetReportData>)}. If this parameter
     *     is not specified, all callbacks corresponding to the event type are unsubscribed.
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
    offSetReport(callback?: Callback<SetReportData>): void;

    /**
     * Subscribes to the events where an HID host sends data through the interrupt transfer channel. This API uses an
     * asynchronous callback to return the result. After receiving the interrupt data, the app can parse and process the
     * data based on the report ID. For example, the app can process the output report (such as the keyboard LED status)
     * delivered by the host.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<InterruptData> } callback - Callback used to return the received interrupt data.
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
    onInterruptDataReceived(callback: Callback<InterruptData>): void;

    /**
     * Unsubscribes from the events where an HID host sends data through the interrupt transfer channel.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<InterruptData> } [callback] - Callback to unregister. If this parameter is specified, it must
     *     be the same as the callback in
     *     [onInterruptDataReceived]{@link hid.HidDeviceProfile.onInterruptDataReceived(callback: Callback<InterruptData>)}.
     *     If this parameter is not specified, all callbacks corresponding to the event type are unsubscribed.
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
    offInterruptDataReceived(callback?: Callback<InterruptData>): void;

    /**
     * Subscribes to the events for sending [SET_PROTOCOL](docroot://connectivity/bluetooth/terminology.md#hid) requests
     * by an HID host to an HID device. This API uses an asynchronous callback to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<ProtocolData> } callback - Callback used to return the received protocol data.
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
    onSetProtocol(callback: Callback<ProtocolData>): void;

    /**
     * Unsubscribes from the events for sending [SET_PROTOCOL](docroot://connectivity/bluetooth/terminology.md#hid)
     * requests by an HID host to an HID device.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<ProtocolData> } [callback] - Callback to unregister. If this parameter is specified, it must be
     *     the same as the callback in
     *     [onSetProtocol]{@link hid.HidDeviceProfile.onSetProtocol(callback: Callback<ProtocolData>)}. If this
     *     parameter is not specified, all callbacks corresponding to the event type are unsubscribed.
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
    offSetProtocol(callback?: Callback<ProtocolData>): void;

    /**
     * Subscribes to the events where an HID host disconnects the virtual link from an HID device. This API uses an
     * asynchronous callback to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<void> } callback - Callback returned when the host disconnects the virtual link.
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
    onVirtualCableUnplug(callback: Callback<void>): void;

    /**
     * Unsubscribes from the events where an HID host disconnects the virtual link from an HID device.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<void> } [callback] - Callback to unregister. If this parameter is specified, it must be the
     *     same as the callback in
     *     [onVirtualCableUnplug]{@link hid.HidDeviceProfile.onVirtualCableUnplug(callback: Callback<void>)}. If this
     *     parameter is not specified, all callbacks corresponding to the event type are unsubscribed.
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
    offVirtualCableUnplug(callback?: Callback<void>): void;
  }

  /**
   * Describes the service registration configuration of an HID device in the service discovery protocol (
   * [SDP](docroot://connectivity/bluetooth/terminology.md#sdp)). This API defines the identity, capability description,
   * and protocol characteristics of an HID device, which are key parameters for an HID host to discover, identify, and
   * connect an HID device.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 23 dynamic
   * @since 26.1.0 static
   */
  interface HidDeviceSdp {
    /**
     * Name of an HID device, in bytes. The value range is [1, 50].
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    name: string;
    /**
     * Description of an HID device, in bytes. The value range is [1, 50].
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    description: string;
    /**
     * Manufacturer information of an HID device, in bytes. The value range is [1, 50].
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    provider: string;
    /**
     * Type of an HID device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    subclass: Subclass;
    /**
     * Descriptor used to define Bluetooth HID device capabilities. The descriptors will assign a unique ID to each
     * supported report and define the length, structure, and field meanings in the report. Setting this parameter must
     * comply with the [USB HID](https://www.usb.org/hid) specifications.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    descriptors: Uint8Array;
  }

  /**
   * Describes the QoS parameters of an HID device. This API defines the traffic control, delay guarantee, and
   * reliability policy of an HID data transmission channel, optimizing Bluetooth transmission performance and ensuring
   * real-time responsiveness of the device.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 23 dynamic
   * @since 26.1.0 static
   */
  interface HidDeviceQos {
    /**
     * Service type. The default value is **SERVICE_BEST_EFFORT**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    serviceType?: ServiceType;
    /**
     * Average amount of data that can be transmitted per unit time, in byte/s. The default value is **0**, indicating
     * that there is no limit on the average amount of data.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    tokenRate?: int;
    /**
     * Maximum amount of data that can exceed the value of **tokenRate** in a short period of time, in bytes. The
     * default value is **0**, indicating that there is no limit on the maximum amount of data.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    tokenBucketSize?: int;
    /**
     * Maximum transfer rate, in bytes/s. The default value is **0**, indicating that there is no limit on the transfer
     * rate.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    peakBandwidth?: int;
    /**
     * Maximum latency allowed, in μs. The default value is **-1**, indicating that there is no latency limit.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    latency?: int;
    /**
     * Latency fluctuation range allowed, in μs. The default value is **-1**, indicating that there is no latency
     * fluctuation range limit.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    delayVariation?: int;
  }

  /**
   * Describes the events for sending [GET_REPORT](docroot://connectivity/bluetooth/terminology.md#hid) transmission
   * requests by an HID host to an HID device.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 23 dynamic
   * @since 26.1.0 static
   */
  interface GetReportData {
    /**
     * Report type.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    type: ReportType;
    /**
     * Report ID defined in the descriptor provided by [HidDeviceSdp]{@link hid.HidDeviceSdp} during HID device
     * registration, which is used to identify the report type. For a simple device without an ID, this parameter must
     * be set to **0**. For a device that defines multiple report IDs, the corresponding ID value must be passed, which
     * must be the same as the value defined in the descriptor.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    id: int;
    /**
     * Length of received data, in bytes.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    bufferSize: int;
  }

  /**
   * Describes the events for sending [SET_REPORT](docroot://connectivity/bluetooth/terminology.md#hid) transmission
   * requests by an HID host to an HID device.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 23 dynamic
   * @since 26.1.0 static
   */
  interface SetReportData {
    /**
     * Report type.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    type: ReportType;
    /**
     * Report ID defined in the descriptor provided by [HidDeviceSdp]{@link hid.HidDeviceSdp} during HID device
     * registration, which is used to identify the report type. For a simple device without an ID, this parameter must
     * be set to **0**. For a device that defines multiple report IDs, the corresponding ID value must be passed, which
     * must be the same as the value defined in the descriptor.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    id: int;
    /**
     * Configuration data. The content length and parsing mode must strictly match the format defined for the report ID
     * in the descriptor.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    data: Uint8Array;
  }

  /**
   * Describes the interrupt data received from an HID host.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 23 dynamic
   * @since 26.1.0 static
   */
  interface InterruptData {
    /**
     * Report ID defined in the descriptor provided by [HidDeviceSdp]{@link hid.HidDeviceSdp} during HID device
     * registration, which is used to identify the report type. For a simple device without an ID, this parameter must
     * be set to **0**. For a device that defines multiple report IDs, the corresponding ID value must be passed, which
     * must be the same as the value defined in the descriptor.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    id: int;
    /**
     * Interrupt data. The content length and parsing mode must strictly match the format defined for the report ID in
     * the descriptor provided by [HidDeviceSdp]{@link hid.HidDeviceSdp} during HID device registration.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    data: Uint8Array;
  }

  /**
   * Describes the communication protocol data received from an HID host.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 23 dynamic
   * @since 26.1.0 static
   */
  interface ProtocolData {
    /**
     * Communication protocol type of the host.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    protocol: ProtocolType;
  }

  /**
   * Enumerates HID device types.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 23 dynamic
   * @since 26.1.0 static
   */
  enum Subclass {
    /**
     * Uncategorized HID device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    SUBCLASS_UNCATEGORIZED = 0,
    /**
     * Joystick.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    SUBCLASS_JOYSTICK = 1,
    /**
     * Gamepad.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    SUBCLASS_GAMEPAD = 2,
    /**
     * Remote control.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    SUBCLASS_REMOTE_CONTROL = 3,
    /**
     * Sensing device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    SUBCLASS_SENSING_DEVICE = 4,
    /**
     * Digital tablet.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    SUBCLASS_DIGITIZER_TABLET = 5,
    /**
     * Card reader.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    SUBCLASS_CARD_READER = 6,
    /**
     * Standard keyboard.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    SUBCLASS_KEYBOARD = 64,
    /**
     * Standard mouse.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    SUBCLASS_MOUSE = 128,
    /**
     * Composite input device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    SUBCLASS_COMBO = 192
  }

  /**
   * Enumerates report types.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 23 dynamic
   * @since 26.1.0 static
   */
  enum ReportType {
    /**
     * Input report, indicating the data sent by the local end to an HID host.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    REPORT_TYPE_INPUT = 1,
    /**
     * Output report, indicating the data sent by the host of the HID connection to the local device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    REPORT_TYPE_OUTPUT = 2,
    /**
     * Feature report, indicating the configuration data for bidirectional transmission.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    REPORT_TYPE_FEATURE = 3
  }

  /**
   * Enumerates the service types of the connection between an HID host and an HID device.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 23 dynamic
   * @since 26.1.0 static
   */
  enum ServiceType {
    /**
     * Low-power mode. Only the connection is maintained, and no application data is transmitted. The power consumption
     * is the lowest.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    SERVICE_NO_TRAFFIC = 0,
    /**
     * High-speed mode. The transmission rate is the fastest, but data packets may be lost or out of order. This mode is
     * applicable to scenarios that are sensitive to latency but insensitive to packet loss.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    SERVICE_BEST_EFFORT = 1,
    /**
     * Reliable mode. The transmission speed is slow, but data is correctly delivered. This mode is applicable to
     * scenarios such as file transfer.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    SERVICE_GUARANTEED = 2
  }

  /**
   * Enumerates error causes.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 23 dynamic
   * @since 26.1.0 static
   */
  enum ErrorReason {
    /**
     * Success. No exception occurs.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    RSP_SUCCESS = 0,
    /**
     * The device is not ready to process the request. It is recommended that the host retry the operation later.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    RSP_NOT_READY = 1,
    /**
     * Invalid report ID. It is recommended that the host confirm the supported ID list and resend the message using the
     * correct ID.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    RSP_INVALID_REPORT_ID = 2,
    /**
     * The current request is not supported. It is recommended that the host check whether the current request type or
     * report type is supported by the local end in the current protocol mode.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    RSP_UNSUPPORTED_REQ = 3,
    /**
     * Invalid parameter. It is recommended that the host check whether the parameters in the request are beyond the
     * scope declared by the local end or do not comply with the definition of the report descriptor.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    RSP_INVALID_PARAM = 4,
    /**
     * Unknown error. It is recommended that the host record the error context and try again.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    RSP_UNKNOWN = 14
  }

  /**
   * Enumerates the protocol types for communication between an HID device and an HID host.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 23 dynamic
   * @since 26.1.0 static
   */
  enum ProtocolType {
    /**
     * Compatible mode. Ensures that the device can be identified as a basic input device during system startup and on
     * all platforms. This mode provides the best compatibility but limited capabilities, and is suitable for simple
     * peripheral development such as keyboards and mice.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    PROTOCOL_BOOT_MODE = 0,
    /**
     * Complete report protocol mode, which allows the device to use the complete HID descriptor and all report types.
     * This mode is suitable for complex peripherals that require rich capabilities and custom data formats, such as
     * gamepads and touchscreens.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @stagemodelonly
     * @since 23 dynamic
     * @since 26.1.0 static
     */
    PROTOCOL_REPORT_MODE = 1
  }
}

export default hid;