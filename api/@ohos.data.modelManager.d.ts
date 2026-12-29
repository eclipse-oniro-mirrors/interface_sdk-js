/*
 * Copyright (c) 2026 Huawei Device Co., Ltd.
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
 * @file Model Management
 * @kit ModelManagerSystemKit
 */

import { Callback }from './@ohos.base';

/**
 * Provides model management capabilities for system applications, for example, managing AI models. After a model is
 * connected to the model management module, you can perform update check, download, pause, resume, cancel, clear, query
 * information, download authorization result notification, and model status subscription.
 *
 * @syscap SystemCapability.DistributedDataManager.ModelManager
 * @systemapi
 * @stagemodelonly
 * @since 26.1.0 dynamic&static
 */
declare namespace modelManager {
  /**
   * Basic information about a model.
   *
   * @syscap SystemCapability.DistributedDataManager.ModelManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export interface ModelInfo {
    /**
     * Model name, which uniquely identifies a model. The value contains a maximum of 256 bytes and cannot be empty.
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    modelName: string;

    /**
     * Model version, which contains a maximum of 64 bytes and has no fixed format requirements. Default value: ""
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    modelVersion?: string;

    /**
     * Absolute path of the model installation directory, which is written by the server after the model is installed
     * and is used only for query result return. The server does not parse this parameter when the update check,
     * download, pause, resume, or cancel interface is invoked. The maximum length is 1024 bytes. Default value: ""
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    modelPath?: string;

    /**
     * Model size. The value range is [0, 2 ^ 63 - 1]. The unit is byte. The value must be an integer. Default value: 0.
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    modelSize?: int;

    /**
     * Model ID, which is used only for query result return. When this parameter is used as an interface input
     * parameter, the server does not parse its meaning. The maximum length is 256 bytes. Default value: ""
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    modelId?: string;

    /**
     * Model extended parameter, which is defined by developers and has no fixed format requirements. The server does
     * not parse its meaning and returns the original value in the status callback. The maximum length is 4096 bytes.
     * Default value: ""
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    extParam?: string;
  }

  /**
   * Model status information, which can be obtained by calling
   * {@link @ohos.data.modelManager:modelManager.getInstallModelInfo} or reported by calling
   * {@link @ohos.data.modelManager:modelManager.onModelStatusChange}.
   *
   * @syscap SystemCapability.DistributedDataManager.ModelManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export interface ModelStatusInfo extends ModelInfo {
    /**
     * Current status of the model.
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    status: ModelStatus;

    /**
     * Indicates the progress of downloading a model. The value is an integer in percentage. The value ranges from 0 to
     * 100. The value must be an integer.
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    progress: int;

    /**
     * Indicates whether a model is enabled. true indicates that the model is enabled. false indicates that the model is
     * not enabled.
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    isEnabled: boolean;

    /**
     * Error code delivered with the status. This parameter is valid only in event callback. When the user is waiting
     * for authorization, the value is 37004001. When the user rejects the authorization, the value is 37004002. When
     * the user agrees to the authorization, the value is 37004003. If the disk space of the device is insufficient
     * during the decompression of the model file, the value is 37003005. If the download is suspended due to network
     * problems, the value is 37003004. If the model fails to be downloaded, copied, or installed due to other reasons,
     * the value is 37001002. If an internal service error occurs during model download, the value is 37001001. The
     * value must be an integer. Default value: undefined.
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    errorCode?: int;
  }

  /**
   * Model status enumeration.
   *
   * @syscap SystemCapability.DistributedDataManager.ModelManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export enum ModelStatus {
    /**
     * The model status is unknown.
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    UNKNOWN = 0,

    /**
     * The model has been deployed and is available. This is the final status after the model is successfully downloaded
     * and installed.
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    READY = 1,

    /**
     * The model is not downloaded.
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    UNDOWNLOADED = 2,

    /**
     * The model is downloading.
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    DOWNLOADING = 3,

    /**
     * Failed to download the model.
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    DOWNLOAD_FAILED = 4,

    /**
     * Model download paused.
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    DOWNLOAD_PAUSED = 5,

    /**
     * A new version of the model is available.
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    NEED_UPDATE = 6,

    /**
     * Copying model package...
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    COPYING = 7,

    /**
     * Failed to copy the model package.
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    COPY_FAILED = 8,

    /**
     * The model is being installed.
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    INSTALLING = 9,

    /**
     * Model installation failed.
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    INSTALL_FAILED = 10,

    /**
     * Model download is waiting for user authorization.
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    WAITING_AUTH = 11,

    /**
     * The model is being deleted.
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    DELETING = 12,

    /**
     * Failed to delete the model.
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    DELETE_FAILED = 13
  }

  /**
   * Enumeration of user download authorization results.
   *
   * @syscap SystemCapability.DistributedDataManager.ModelManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export enum DownloadAuthResult {
    /**
     * The user rejects the download authorization.
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    DENIED = 0,

    /**
     * The user approves the traffic download authorization.
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    AUTHORIZED = 1,

    /**
     * The user agrees to the WLAN download authorization.
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    AUTHORIZED_WLAN = 2
  }

  /**
   * Checks whether an updated version of the specified model is available. This interface only checks for updates and
   * does not trigger download. Use Promise asynchronous callback.
   *
   * @permission ohos.permission.AUTH_MODEL_DOWNLOAD
   * @param { ModelInfo } modelInfo - Indicates model information. If
   *     {@link @ohos.data.modelManager:modelManager.ModelInfo.modelVersion} is not transferred, the check is performed
   *     based on the installed version.
   * @returns { Promise<boolean> }Promise object. Returning true indicates that an updated version is available.
   *     Returns false to indicate that no updated version is available.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 37001001 - Internal service error.
   * @throws { BusinessError } 37001002 - Model processing failed.
   * @throws { BusinessError } 37002001 - Model not found.
   * @throws { BusinessError } 37003003 - WLAN auto download disabled.
   * @throws { BusinessError } 37003004 - Network unavailable.
   * @throws { BusinessError } 37003006 - WLAN unavailable.
   * @syscap SystemCapability.DistributedDataManager.ModelManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export function checkModelUpdate(modelInfo: ModelInfo): Promise<boolean>;

  /**
   * Queries the status of a specified model. Use Promise asynchronous callbacks.
   *
   * @permission ohos.permission.AUTH_MODEL_DOWNLOAD
   * @param { string } modelName - Indicates the model name. For details about the value, see.
   *     {@link @ohos.data.modelManager:modelManager.ModelInfo.modelName}.
   *     <br>The value contains a maximum of 256 bytes and cannot be empty.
   * @returns { Promise<ModelStatusInfo> }Promise object, which returns the model status information.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 37001001 - Internal service error.
   * @throws { BusinessError } 37001002 - Model processing failed.
   * @throws { BusinessError } 37002001 - Model not found.
   * @throws { BusinessError } 37002002 - Model not installed.
   * @syscap SystemCapability.DistributedDataManager.ModelManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export function getInstallModelInfo(modelName: string): Promise<ModelStatusInfo>;

  /**
   * This API is used to query the status of a full model. Use Promise asynchronous callbacks.
   *
   * @permission ohos.permission.AUTH_MODEL_DOWNLOAD
   * @returns { Promise<ModelStatusInfo[]> }Promise object, which returns the model status information array. An
   *     empty array is returned when no model meets the conditions.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 37001001 - Internal service error.
   * @syscap SystemCapability.DistributedDataManager.ModelManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export function getModelList(): Promise<ModelStatusInfo[]>;

  /**
   * Download a specified model. Use Promise asynchronous callbacks.
   *
   * > **Note: * *
   * >
   * > - A downloadable version must exist; If the model is of the latest version, the error code 37002004 is returned.
   * >
   * > - For models that allow cellular network download, this interface may trigger a system authorization pop-up
   * > window without user authorization. The server automatically starts the download task after the authorization is
   * > successful.
   * >
   * > - If the model has a download task, this interface only enqueues the request, and Promise parses the request
   * > immediately.
   * >
   * > - If the {@link @ohos.data.modelManager:modelManager.onModelStatusChange} registration callback is not passed,
   * > the status change and download progress will not be delivered.
   *
   *
   * @permission ohos.permission.AUTH_MODEL_DOWNLOAD
   * @param { ModelInfo } modelInfo - Indicates model information.
   * @returns { Promise<void> }Promise object. No result is returned.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 37001001 - Internal service error.
   * @throws { BusinessError } 37001002 - Model processing failed.
   * @throws { BusinessError } 37002003 - Model not supported.
   * @throws { BusinessError } 37002004 - No new version available.
   * @throws { BusinessError } 37003001 - Operation not allowed in current state.
   * @throws { BusinessError } 37003002 - Download task not found.
   * @throws { BusinessError } 37003003 - WLAN auto download disabled.
   * @throws { BusinessError } 37003004 - Network unavailable.
   * @throws { BusinessError } 37003005 - Insufficient disk space.
   * @throws { BusinessError } 37003006 - WLAN unavailable.
   * @syscap SystemCapability.DistributedDataManager.ModelManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export function downloadModel(modelInfo: ModelInfo): Promise<void>;

  /**
   * Pauses the download of a specified model. Use Promise asynchronous callbacks.
   *
   * @permission ohos.permission.AUTH_MODEL_DOWNLOAD
   * @param { ModelInfo } modelInfo - Indicates model information.
   * @returns { Promise<void> }Promise object. No result is returned.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 37001001 - Internal service error.
   * @throws { BusinessError } 37001002 - Model processing failed.
   * @throws { BusinessError } 37002003 - Model not supported.
   * @throws { BusinessError } 37003001 - Operation not allowed in current state.
   * @throws { BusinessError } 37003002 - Download task not found.
   * @syscap SystemCapability.DistributedDataManager.ModelManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export function pauseDownload(modelInfo: ModelInfo): Promise<void>;

  /**
   * Restores the download of the specified model. Use Promise asynchronous callbacks.
   *
   * @permission ohos.permission.AUTH_MODEL_DOWNLOAD
   * @param { ModelInfo } modelInfo - Indicates model information.
   * @returns { Promise<void> }Promise object. No result is returned.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 37001001 - Internal service error.
   * @throws { BusinessError } 37001002 - Model processing failed.
   * @throws { BusinessError } 37002003 - Model not supported.
   * @throws { BusinessError } 37003001 - Operation not allowed in current state.
   * @throws { BusinessError } 37003002 - Download task not found.
   * @throws { BusinessError } 37003004 - Network unavailable.
   * @throws { BusinessError } 37003006 - WLAN unavailable.
   * @syscap SystemCapability.DistributedDataManager.ModelManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export function resumeDownload(modelInfo: ModelInfo): Promise<void>;

  /**
   * Cancels the download of a specified model. Use Promise asynchronous callbacks.
   *
   * > **Note: * *
   *
   * > - If an installed version exists, the model status changes to
   * > {@link @ohos.data.modelManager:modelManager.ModelStatus.READY} after this interface is successfully canceled.
   * >
   * > - If there is no installed version, the status changes to
   * > {@link @ohos.data.modelManager:modelManager.ModelStatus.UNDOWNLOADED} after this interface is invoked
   * > successfully.
   * >
   * > - Cancelled tasks cannot be resumed. To download tasks again, invoke
   * > {@link @ohos.data.modelManager:modelManager.downloadModel}.
   *
   *
   * @permission ohos.permission.AUTH_MODEL_DOWNLOAD
   * @param { ModelInfo } modelInfo - Indicates model information.
   * @returns { Promise<void> }Promise object. No result is returned.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 37001001 - Internal service error.
   * @throws { BusinessError } 37001002 - Model processing failed.
   * @throws { BusinessError } 37002003 - Model not supported.
   * @throws { BusinessError } 37003001 - Operation not allowed in current state.
   * @throws { BusinessError } 37003002 - Download task not found.
   * @syscap SystemCapability.DistributedDataManager.ModelManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export function cancelDownload(modelInfo: ModelInfo): Promise<void>;

  /**
   * Subscribes to the listening event of the status change of a specified model.
   *
   * @permission ohos.permission.AUTH_MODEL_DOWNLOAD
   * @param { string } modelName - Indicates the model name. For details about the value, see.
   *     {@link @ohos.data.modelManager:modelManager.ModelInfo.modelName}.
   *     <br>The value contains a maximum of 256 bytes and cannot be empty.
   * @param { Callback<ModelStatusInfo> } callback - Callback function, which returns the model status information.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 37001001 - Internal service error.
   * @throws { BusinessError } 37002003 - Model not supported.
   * @syscap SystemCapability.DistributedDataManager.ModelManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export function onModelStatusChange(modelName: string, callback: Callback<ModelStatusInfo>): void;

  /**
   * This API is used to unsubscribe from status change events of a specified model.
   *
   * @permission ohos.permission.AUTH_MODEL_DOWNLOAD
   * @param { string } [modelName] - Indicates the model name. For details about the value, see.
   *     {@link @ohos.data.modelManager:modelManager.ModelInfo.modelName}.
   *     <br>The value contains a maximum of 256 bytes and cannot be empty. Default value: Unsubscribe from all models
   *     of the current application.
   * @param { Callback<ModelStatusInfo> } [callback] - Represents the callback to remove.
   *     <br>Default value: Remove all callbacks if this parameter is not transferred.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 37001001 - Internal service error.
   * @throws { BusinessError } 37002001 - Model not found.
   * @syscap SystemCapability.DistributedDataManager.ModelManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export function offModelStatusChange(modelName?: string, callback?: Callback<ModelStatusInfo>): void;

  /**
   * The system application starts downloading after being authorized by the user. Use Promise asynchronous callbacks.
   *
   * @permission ohos.permission.AUTH_MODEL_DOWNLOAD
   * @param { ModelInfo } modelInfo - Indicates model information.
   * @param { DownloadAuthResult } authResult - Indicates the authorization result.
   * @returns { Promise<void> }Promise object. No result is returned.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 37001001 - Internal service error.
   * @throws { BusinessError } 37002003 - Model not supported.
   * @throws { BusinessError } 37003004 - Network unavailable.
   * @throws { BusinessError } 37003005 - Insufficient disk space.
   * @throws { BusinessError } 37003006 - WLAN unavailable.
   * @syscap SystemCapability.DistributedDataManager.ModelManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export function downloadWithAuthorization(modelInfo: ModelInfo, authResult: DownloadAuthResult): Promise<void>;

  /**
   * Reports the usage behavior of a specified model. After the server verifies that the model name is valid, the server
   * records the latest timestamp of the model. Use Promise asynchronous callback.
   *
   * @permission ohos.permission.AUTH_MODEL_DOWNLOAD
   * @param { string } modelName - Indicates the model name. For details about the value, see.
   *     {@link @ohos.data.modelManager:modelManager.ModelInfo.modelName}.
   *     <br>The value contains a maximum of 256 bytes and cannot be empty.
   * @returns { Promise<void> }Promise object. No result is returned.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 37001001 - Internal service error.
   * @throws { BusinessError } 37002001 - Model not found.
   * @throws { BusinessError } 37002002 - Model not installed.
   * @syscap SystemCapability.DistributedDataManager.ModelManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export function reportModelUsage(modelName: string): Promise<void>;

  /**
   * Clear a specified model. Use Promise asynchronous callbacks.
   *
   * > **Note: **
   * >
   * > - Deletes a specified model file and updates the model status.
   * >
   * > - When the model is being used, the error code 37003007 is returned when this interface is invoked.
   *
   *
   * @permission ohos.permission.DELETE_MODEL_FILE
   * @param { ModelInfo } modelInfo - Indicates model information.
   * @returns { Promise<void> }Promise object. No result is returned.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 37001001 - Internal service error.
   * @throws { BusinessError } 37002001 - Model not found.
   * @throws { BusinessError } 37003001 - Operation not allowed in current state.
   * @throws { BusinessError } 37003007 - The model is in use.
   * @syscap SystemCapability.DistributedDataManager.ModelManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export function cleanModel(modelInfo: ModelInfo): Promise<void>;
}

export default modelManager;