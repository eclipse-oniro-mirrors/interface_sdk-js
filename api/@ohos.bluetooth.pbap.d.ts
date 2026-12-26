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
 * @file Bluetooth PBAP Module
 * @kit ConnectivityKit
 */

import type { AsyncCallback, Callback } from './@ohos.base';
import type baseProfile from './@ohos.bluetooth.baseProfile';
import type constant from './@ohos.bluetooth.constant';

/**
 * This module implements phone book access capabilities based on the
 * [Phone Book Access Profile (PBAP)](docroot://connectivity/bluetooth/terminology.md#pbap). It allows you to create a
 * [PSE](docroot://connectivity/bluetooth/terminology.md#pse) server instance and obtain the connection status of the
 * Bluetooth phonebook service between devices. This module is applicable to scenarios where the local device functions
 * as a PSE to provide phonebook access services for external devices. It helps you quickly implement Bluetooth
 * phonebook sharing and connection management.
 *
 * @syscap SystemCapability.Communication.Bluetooth.Core
 * @since 11 dynamic
 * @since 26.1.0 static
 */
declare namespace pbap {
  /**
   * **BaseProfile** class, which provides public capabilities such as obtaining the connection status and listening for
   * connection status changes.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 11 dynamic
   * @since 26.1.0 static
   */
  type BaseProfile = baseProfile.BaseProfile;

  /**
   * Indicate the phone book access authorization.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @since 11 dynamic
   * @since 26.1.0 static
   */
  type AccessAuthorization = constant.AccessAuthorization;

  /**
   * Enumerates the phone book share types.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @since 11 dynamic
   * @since 26.1.0 static
   */
  enum ShareType {
    /**
     * Share the name and number.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 11 dynamic
     * @since 26.1.0 static
     */
    SHARE_NAME_AND_PHONE_NUMBER = 0,
    /**
     * Share all information.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 11 dynamic
     * @since 26.1.0 static
     */
    SHARE_ALL = 1,
    /**
     * Share nothing.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 11 dynamic
     * @since 26.1.0 static
     */
    SHARE_NOTHING = 2
  }

  /**
   * Creates a [PSE](docroot://connectivity/bluetooth/terminology.md#pse) instance. Through this instance, you can use
   * the local device as the PSE and implement functions such as obtaining the phone book service connection status
   * between the local device and other devices. Typical use scenarios include the Bluetooth car kit accessing the phone
   * book of a mobile phone and cross-device contacts synchronization, where the local device needs to function as the
   * phone book server.
   *
   * @returns { PbapServerProfile } PSE instance.
   *     <br>- The class is inherited from [BaseProfile]{@link @ohos.bluetooth.baseProfile:baseProfile.BaseProfile}. Therefore, you can use the APIs in its
   *     parent class.
   *     <br>- The counterpart of the PSE role is the [PCE](docroot://connectivity/bluetooth/terminology.md#pce) role.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     1. The hardware does not support the capability;
   *     2. The chip does not support the capability;
   *     3. A dependent service feature is not supported.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 11 dynamic
   * @since 26.1.0 static
   */
  function createPbapServerProfile(): PbapServerProfile;

  /**
   * Creates a [PCE](docroot://connectivity/bluetooth/terminology.md#pce) instance. Through this instance, you can use
   * the local device as the PCE and implement functions such as obtaining the phone book synchronization state and
   * subscribing to phone book synchronization state change events. Typical use scenarios include the Bluetooth car kit
   * accessing the phone book of a mobile phone as the PCE and cross-device contacts synchronization.
   *
   * @returns { PbapClientProfile } PCE instance.
   *     <br>- The class is inherited from [BaseProfile]{@link @ohos.bluetooth.baseProfile:baseProfile.BaseProfile}. Therefore, you can use the APIs in its
   *     parent class.
   *     <br>- The counterpart of the PCE role is the [PSE](docroot://connectivity/bluetooth/terminology.md#pse) role.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     1. The hardware does not support the capability;
   *     2. The chip does not support the capability;
   *     3. A dependent service feature is not supported.
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 26.0.1 dynamic
   * @since 26.1.0 static
   */
  function createPbapClientProfile(): PbapClientProfile;

  /**
   * Provides APIs for accessing the phone book of a device. Before using any API of **PbapServerProfile**, you need to
   * create an instance of this class by using **createPbapServerProfile()**.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @since 11 dynamic
   * @since 26.1.0 static
   */
  interface PbapServerProfile extends BaseProfile {
    /**
     * Disconnects the PBAP service for a device.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter types;
     *     3. Parameter verification failed.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     1. The hardware does not support the capability;
     *     2. The chip does not support the capability;
     *     3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 11 dynamic
     * @since 26.1.0 static
     */
    disconnect(deviceId: string): void;

    /**
     * Sets the share type of the phone book information for a device. This API uses an asynchronous callback to return
     * the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @param { ShareType } type - Share type to set.
     * @param { AsyncCallback<void> } callback - Callback used to return the result.
     *     <br> If the operation is successful, **err** is **undefined**. Otherwise, **err** is an error object.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter types;
     *     3. Parameter verification failed.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     1. The hardware does not support the capability;
     *     2. The chip does not support the capability;
     *     3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 11 dynamic
     * @since 26.1.0 static
     */
    setShareType(deviceId: string, type: ShareType, callback: AsyncCallback<void>): void;

    /**
     * Sets the share type of the phone book information for a device. This API uses a promise to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @param { ShareType } type - Share type to set.
     * @returns { Promise<void> } Promise that returns no value.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter types;
     *     3. Parameter verification failed.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     1. The hardware does not support the capability;
     *     2. The chip does not support the capability;
     *     3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 11 dynamic
     * @since 26.1.0 static
     */
    setShareType(deviceId: string, type: ShareType): Promise<void>;

    /**
     * Obtains the phone book share type of a device. This API uses an asynchronous callback to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @param { AsyncCallback<ShareType> } callback - Callback used to return the result.
     *     <br> If the operation is successful, **err** is **undefined**. Otherwise, **err** is an error object.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter types;
     *     3. Parameter verification failed.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     1. The hardware does not support the capability;
     *     2. The chip does not support the capability;
     *     3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 11 dynamic
     * @since 26.1.0 static
     */
    getShareType(deviceId: string, callback: AsyncCallback<ShareType>): void;

    /**
     * Obtains the phone book share type of a device. This API uses a promise to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @returns { Promise<ShareType> } Promise used to return the share type of the phonebook.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter types;
     *     3. Parameter verification failed.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     1. The hardware does not support the capability;
     *     2. The chip does not support the capability;
     *     3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 11 dynamic
     * @since 26.1.0 static
     */
    getShareType(deviceId: string): Promise<ShareType>;

    /**
     * Sets the phone book access authorization for a device. This API uses an asynchronous callback to return the
     * result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @param { AccessAuthorization } authorization - Phone book access authorization to set.
     * @param { AsyncCallback<void> } callback - Callback used to return the result.
     *     <br> If the operation is successful, **err** is **undefined**. Otherwise, **err** is an error object.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter types;
     *     3. Parameter verification failed.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     1. The hardware does not support the capability;
     *     2. The chip does not support the capability;
     *     3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 11 dynamic
     * @since 26.1.0 static
     */
    setPhoneBookAccessAuthorization(
      deviceId: string,
      authorization: AccessAuthorization,
      callback: AsyncCallback<void>
    ): void;

    /**
     * Sets the phone book access authorization for a device. This API uses a promise to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @param { AccessAuthorization } authorization - Phone book access authorization to set.
     * @returns { Promise<void> } Promise that returns no value.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter types;
     *     3. Parameter verification failed.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     1. The hardware does not support the capability;
     *     2. The chip does not support the capability;
     *     3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 11 dynamic
     * @since 26.1.0 static
     */
    setPhoneBookAccessAuthorization(deviceId: string, authorization: AccessAuthorization): Promise<void>;

    /**
     * Obtains the phone book access authorization of a device. This API uses an asynchronous callback to return the
     * result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @param { AsyncCallback<AccessAuthorization> } callback - Callback used to return the result.
     *     <br> If the operation is successful, **err** is **undefined**. Otherwise, **err** is an error object.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter types;
     *     3. Parameter verification failed.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     1. The hardware does not support the capability;
     *     2. The chip does not support the capability;
     *     3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 11 dynamic
     * @since 26.1.0 static
     */
    getPhoneBookAccessAuthorization(deviceId: string, callback: AsyncCallback<AccessAuthorization>): void;

    /**
     * Obtains the phone book access authorization of a device. This API uses a promise to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH and ohos.permission.MANAGE_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @returns { Promise<AccessAuthorization> } Promise used to return the access authorization of the phonebook.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified;
     *     2. Incorrect parameter types;
     *     3. Parameter verification failed.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     1. The hardware does not support the capability;
     *     2. The chip does not support the capability;
     *     3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900001 - Service stopped.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @throws { BusinessError } 2900099 - Operation failed.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 11 dynamic
     * @since 26.1.0 static
     */
    getPhoneBookAccessAuthorization(deviceId: string): Promise<AccessAuthorization>;
  }

  /**
   * Manages the PBAP client profile.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @stagemodelonly
   * @since 26.0.1 dynamic
   * @since 26.1.0 static
   */
  interface PbapClientProfile extends BaseProfile {
    /**
     * Connects the PBAP client to a remote device.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     1. The hardware does not support the capability;
     *     2. The chip does not support the capability;
     *     3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @throws { BusinessError } 2900099 - Internal system error. For example, IPC error.
     *     Detailed error messages can be used to assist in locating the problem.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic
     * @since 26.1.0 static
     */
    connect(deviceId: string): void;

    /**
     * Disconnects the PBAP client from a remote device.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     1. The hardware does not support the capability;
     *     2. The chip does not support the capability;
     *     3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @throws { BusinessError } 2900099 - Internal system error. For example, IPC error.
     *     Detailed error messages can be used to assist in locating the problem.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic
     * @since 26.1.0 static
     */
    disconnect(deviceId: string): void;

    /**
     * Obtains the PBAP phone book synchronization state. Only the synchronization sub-state is reported.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { string } deviceId - Address of the remote device, for example, XX:XX:XX:XX:XX:XX.
     * @returns { SyncStateType } Phone book synchronization state.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes:
     *     1. The hardware does not support the capability;
     *     2. The chip does not support the capability;
     *     3. A dependent service feature is not supported.
     * @throws { BusinessError } 2900003 - Bluetooth disabled.
     * @throws { BusinessError } 2900004 - Profile not supported.
     * @throws { BusinessError } 2900099 - Internal system error. For example, IPC error.
     *     Detailed error messages can be used to assist in locating the problem.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic
     * @since 26.1.0 static
     */
    getSyncState(deviceId: string): SyncStateType;

    /**
     * Subscribes to phone book synchronization state change events. Only the synchronization sub-state is reported.
     * This API uses an asynchronous callback to return the result.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<SyncStateChangeParam> } callback - Callback used to return the phone book synchronization state
     *     change information.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic
     * @since 26.1.0 static
     */
    onSyncStateChange(callback: Callback<SyncStateChangeParam>): void;

    /**
     * Unsubscribes from phone book synchronization state change events.
     *
     * @permission ohos.permission.ACCESS_BLUETOOTH
     * @param { Callback<SyncStateChangeParam> } [callback] - Callback for the phone book synchronization state change
     *     event.
     *     <br>If this parameter is passed, it must be the same as the callback in
     *     [onSyncStateChange]{@link pbap.PbapClientProfile.onSyncStateChange}. If this parameter is not passed, all callbacks
     *     registered for this event are unsubscribed.
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic
     * @since 26.1.0 static
     */
    offSyncStateChange(callback?: Callback<SyncStateChangeParam>): void;
  }

  /**
   * Represents the phone book synchronization state change information.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.0.1 dynamic
   * @since 26.1.0 static
   */
  interface SyncStateChangeParam {
    /**
     * Address of the remote device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic
     * @since 26.1.0 static
     */
    deviceId: string;
    /**
     * Phone book synchronization state.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic
     * @since 26.1.0 static
     */
    state: SyncStateType;
  }

  /**
   * Enumerates the phone book synchronization state types.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.0.1 dynamic
   * @since 26.1.0 static
   */
  enum SyncStateType {
    /**
     * The phone book synchronization is idle (not started, for example, connected but not downloaded).
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic
     * @since 26.1.0 static
     */
    PHONEBOOK_STATE_IDLE = 0,
    /**
     * The phone book is being downloaded.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic
     * @since 26.1.0 static
     */
    PHONEBOOK_STATE_DOWNLOADING = 1,
    /**
     * The phone book download is complete.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic
     * @since 26.1.0 static
     */
    PHONEBOOK_STATE_DOWNLOADED = 2,
    /**
     * The phone book download failed.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic
     * @since 26.1.0 static
     */
    PHONEBOOK_STATE_DOWNLOAD_ERROR = 3
  }
}

export default pbap;