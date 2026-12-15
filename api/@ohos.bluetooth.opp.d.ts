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
 * @file Bluetooth OPP Module
 * @kit ConnectivityKit
 */

import type { Callback } from './@ohos.base';

/**
 * The OPP module provides the Bluetooth-based file transfer functions, including sending files, receiving files, and
 * obtaining the file transfer progress.
 *
 * > **NOTE**
 * >
 * > This topic describes only the system APIs provided by the module.
 *
 * @syscap SystemCapability.Communication.Bluetooth.Core
 * @stagemodelonly
 * @since 16 dynamic
 * @since 26.1.0 static
 */
declare namespace opp {
  /**
   * Creates an **OppServerProfile** instance.
   *
   * @returns { OppServerProfile } **OppServerProfile** instance.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability;
   *     <br>2. The chip does not support the capability;
   *     <br>3. A dependent service feature is not supported.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 16 dynamic
   * @since 26.1.0 static
   */
  function createOppServerProfile(): OppServerProfile;

  /**
   * Represents the **OppServerProfile** class. Before using APIs of this class, you need to create an
   * **OppServerProfile** instance by using the [createOppServerProfile ()]{@link opp.createOppServerProfile}.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 16 dynamic
   * @since 26.1.0 static
   */
  interface OppServerProfile {
    /**
     * Subscribes to the progress and status changes of Bluetooth file transfer.
     * This API uses an asynchronous callback to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { 'transferStateChange' } type - Event type. The field has a fixed value of **transferStateChange**. After
     *     **on('transferStateChange')** is called, the file transfer progress and status change events will be
     *     returned.
     * @param { Callback<OppTransferInformation> } callback - Callback used to return the file transfer progress and
     *     status change events.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 203 - This function is prohibited by enterprise management policies.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     */
    on(type: 'transferStateChange', callback: Callback<OppTransferInformation>): void;

    /**
     * Subscribe the event reported when the file transfer status changes.
     * This API uses an asynchronous callback to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { Callback<OppTransferInformation> } callback - Callback used to listen for event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 203 - This function is prohibited by enterprise management policies.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 static
     */
    onTransferStateChange(callback: Callback<OppTransferInformation>): void;

    /**
     * Unsubscribes from the progress and status changes of Bluetooth file transfer.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { 'transferStateChange' } type - Event type. The field has a fixed value of **transferStateChange**. After
     *     **off('transferStateChange')** is called, the file transfer progress and status change events will not be
     *     returned.
     * @param { Callback<OppTransferInformation> } [callback] - Callback used to listen for event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 203 - This function is prohibited by enterprise management policies.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     */
    off(type: 'transferStateChange', callback?: Callback<OppTransferInformation>): void;

    /**
     * Unsubscribe the event reported when the file transfer status changes.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { Callback<OppTransferInformation> } [callback] - Callback used to listen for event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 203 - This function is prohibited by enterprise management policies.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 static
     */
    offTransferStateChange(callback?: Callback<OppTransferInformation>): void;

    /**
     * Subscribes to Bluetooth file transfer start events. This API uses an asynchronous callback to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { 'receiveIncomingFile' } type - Event type. The field has a fixed value of **receiveIncomingFile**. After
     *     **on('receiveIncomingFile')** is called, an event will be returned when file transfer begins.
     * @param { Callback<OppTransferInformation> } callback - Callback used to return the file transfer progress and
     *     status change events.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 203 - This function is prohibited by enterprise management policies.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     */
    on(type: 'receiveIncomingFile', callback: Callback<OppTransferInformation>): void;

    /**
     * Subscribe to the event of receiving a file transfer request.
     * This API uses an asynchronous callback to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { Callback<OppTransferInformation> } callback - Callback used to listen for event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 203 - This function is prohibited by enterprise management policies.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 static
     */
    onReceiveIncomingFile(callback: Callback<OppTransferInformation>): void;

    /**
     * Unsubscribes from Bluetooth file transfer events.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { 'receiveIncomingFile' } type - Event type. The field has a fixed value of **receiveIncomingFile**. After
     *     **off('receiveIncomingFile')** is called, an event will not be returned when file transfer stops.
     * @param { Callback<OppTransferInformation> } [callback] - Callback used to listen for event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 203 - This function is prohibited by enterprise management policies.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     */
    off(type: 'receiveIncomingFile', callback?: Callback<OppTransferInformation>): void;

    /**
     * Unsubscribes from Bluetooth file transfer events.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { Callback<OppTransferInformation> } [callback] - Callback used to listen for event.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 203 - This function is prohibited by enterprise management policies.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 static
     */
    offReceiveIncomingFile(callback?: Callback<OppTransferInformation>): void;

    /**
     * Sends files over Bluetooth. This API uses a promise to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { string } deviceId - Bluetooth MAC address of the receiver.
     * @param { Array<FileHolder> } fileHolds - File data to transfer. Data is sent according to the sequence it is
     *     inserted into the array.
     * @returns { Promise<void> } Promise that returns no value.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 203 - This function is prohibited by enterprise management policies.
     * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
     *     <br>1. Mandatory parameters are left unspecified;
     *     <br>2. Incorrect parameter types;
     *     <br>3. Parameter verification failed.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth switch is off.
     * @throws { BusinessError } 2900004 - Profile is not supported.
     * @throws { BusinessError } 2900099 - Failed to send file.
     * @throws { BusinessError } 2903001 - The file type is not supported.
     * @throws { BusinessError } 2903002 - Current Transfer Information is busy.
     * @throws { BusinessError } 2903003 - The file is not accessible.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    sendFile(deviceId: string, fileHolds: Array<FileHolder>): Promise<void>;

    /**
     * Receives files over Bluetooth. This API uses a promise to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { boolean } accept - Whether to accept the file receiving request. The value **true** means to accept the
     *     file receiving request, and the value **false** means the opposite.
     * @param { int } fileFd - File descriptor, which must be enabled during file receiving.
     * @returns { Promise<void> } Promise that returns no value.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 203 - This function is prohibited by enterprise management policies.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth switch is off.
     * @throws { BusinessError } 2900004 - Profile is not supported.
     * @throws { BusinessError } 2900099 - Failed to confirm the received file information.
     * @throws { BusinessError } 2903002 - Current Transfer Information is busy.
     * @throws { BusinessError } 2903003 - The file is not accessible.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    setIncomingFileConfirmation(accept: boolean, fileFd: int): Promise<void>;

    /**
     * Cancels Bluetooth file transfer. This API uses a promise to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @returns { Promise<void> } Promise that returns no value.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 203 - This function is prohibited by enterprise management policies.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth switch is off.
     * @throws { BusinessError } 2900004 - Profile is not supported.
     * @throws { BusinessError } 2900099 - Failed to cancel the current transfer.
     * @throws { BusinessError } 2903002 - Current Transfer Information is busy.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    cancelTransfer(): Promise<void>;

    /**
     * Obtains the information about the file that is being transferred. This API uses a promise to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @returns { Promise<OppTransferInformation> } Promise used to return the current file information object.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 203 - This function is prohibited by enterprise management policies.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth switch is off.
     * @throws { BusinessError } 2900004 - Profile is not supported.
     * @throws { BusinessError } 2900099 - Failed to obtain the current transmission information.
     * @throws { BusinessError } 2903004 - Current Transfer Information is empty.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    getCurrentTransferInformation(): Promise<OppTransferInformation>;

    /**
     * Sets the URI of the last received file. This API uses a promise to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { string } uri - URI of the last received file.
     * @returns { Promise<void> } Promise that returns no value.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 203 - This function is prohibited by enterprise management policies.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     <br>1. The hardware does not support the capability;
     *     <br>2. The chip does not support the capability;
     *     <br>3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @throws { BusinessError } 2900099 - Failed to set the URI of the last file.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    setLastReceivedFileUri(uri: string): Promise<void>;
  }
  /**
   * Enumerates file transfer directions.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 16 dynamic
   * @since 26.1.0 static
   */
  enum DirectionType {
    /**
     * File sending.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    OUTBOUND = 0,

    /**
     * File receiving.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    INBOUND = 1
  }

  /**
   * Enumerates the file transfer states.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 16 dynamic
   * @since 26.1.0 static
   */
  enum TransferStatus {
    /**
     * Waiting for transfer.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    PENDING = 0,

    /**
     * File transfer in progress.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    RUNNING = 1,

    /**
     * File transfer completed.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    FINISH = 2
  }

  /**
   * Enumerates file transfer results.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 16 dynamic
   * @since 26.1.0 static
   */
  enum TransferResult {
    /**
     * File transfer is successful.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    SUCCESS = 0,

    /**
     * The type of files to be transferred is not supported.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    ERROR_UNSUPPORTED_TYPE = 1,

    /**
     * The peer device cannot process the file transfer request.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    ERROR_BAD_REQUEST = 2,

    /**
     * The peer device rejects the file transfer request.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    ERROR_NOT_ACCEPTABLE = 3,

    /**
     * The peer device cancels the file transfer.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    ERROR_CANCELED = 4,

    /**
     * The peer device is disconnected.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    ERROR_CONNECTION_FAILED = 5,

    /**
     * An error occurs during file transfer.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    ERROR_TRANSFER_FAILED = 6,

    /**
     * An unknown error occurs.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    ERROR_UNKNOWN = 7
  }

  /**
   * Describes the file transfer information.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 16 dynamic
   * @since 26.1.0 static
   */
  interface OppTransferInformation {
    /**
     * URI of the file to be sent, for example, **file://media/Photo/1/IMG_1739266559_000/test.jpg**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    filePath: string;

    /**
     * Name of the peer device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    remoteDeviceName: string;

    /**
     * MAC address of the peer device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    remoteDeviceId: string;

    /**
     * Transfer direction.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    direction: DirectionType;

    /**
     * Transfer status.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    status: TransferStatus;

    /**
     * Transfer result.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    result: TransferResult;

    /**
     * Number of transferred bytes.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    currentBytes: long;

    /**
     * Total number of bytes to be transferred.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    totalBytes: long;

    /**
     * Sequence number of the file to be transferred.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    currentCount: int;

    /**
     * Total number of transferred files.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    totalCount: int;
  }

  /**
   * Describes the information about the file to be sent.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 16 dynamic
   * @since 26.1.0 static
   */
  interface FileHolder {
    /**
     * URI of the file to be sent, for example, **file://media/Photo/1/IMG_1739266559_000/test.jpg**.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    filePath: string;

    /**
     * Size of the file to be sent, in bytes.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    fileSize: long;

    /**
     * Opened file descriptor of the file to be sent. The file descriptor must be kept open until the file transfer is
     * complete.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 16 dynamic
     * @since 26.1.0 static
     */
    fileFd: int;
  }
}
export default opp;