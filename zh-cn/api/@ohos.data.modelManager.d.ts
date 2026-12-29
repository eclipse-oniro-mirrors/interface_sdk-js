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
 * @file 模型管理
 * @kit ModelManagerSystemKit
 */

import { Callback }from './@ohos.base';

/**
 * 为系统应用提供模型管理能力，如管理系统AI模型。模型接入模型管理后可实现更新检查、下载、暂停、恢复、取消、清理、
 * 信息查询、下载授权结果通知与模型状态订阅。
 *
 * @syscap SystemCapability.DistributedDataManager.ModelManager
 * @systemapi
 * @stagemodelonly
 * @since 26.1.0 dynamic&static
 */
declare namespace modelManager {
  /**
   * 模型的基本信息。
   *
   * @syscap SystemCapability.DistributedDataManager.ModelManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export interface ModelInfo {
    /**
     * 模型名称，是模型的唯一标识。
     * 最大长度为256字节且不能为空。
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    modelName: string;

    /**
     * 模型版本。
     * 最大长度为64字节，无固定格式要求。默认值：""。
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    modelVersion?: string;

    /**
     * 模型安装目录的绝对路径，由服务端在模型安装完成后写入，仅用于查询结果返回；
     * 调用更新检查、下载、暂停、恢复、取消接口时服务端不解析该参数。
     * 最大长度为1024字节。默认值：""。
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    modelPath?: string;

    /**
     * 模型大小。取值范围为[0,2^63-1]。
     * 单位为：字节。取值限定为整数。默认值：0。
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    modelSize?: int;

    /**
     * 模型ID。仅用于查询结果返回，作为接口入参时服务端不解析其含义。
     * 最大长度为256字节。默认值：""。
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    modelId?: string;

    /**
     * 模型扩展参数，内容由开发者自定义，无固定格式要求，服务端不解析其含义，
     * 并在状态回调中原样回传。最大长度为4096字节。默认值：""。
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    extParam?: string;
  }

  /**
   * 模型的状态信息，可通过{@link @ohos.data.modelManager:modelManager.getInstallModelInfo}查询获取，
   * 也可通过{@link @ohos.data.modelManager:modelManager.onModelStatusChange}回调上报。
   *
   * @syscap SystemCapability.DistributedDataManager.ModelManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export interface ModelStatusInfo extends ModelInfo {
    /**
     * 模型当前状态。
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    status: ModelStatus;

    /**
     * 下载模型的进度，取值为整数，显示为百分比，取值范围为[0,100]。
     * 取值限定为整数。
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    progress: int;

    /**
     * 模型是否启用。true表示模型已启用；false表示模型未启用。
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    isEnabled: boolean;

    /**
     * 随状态下发的错误码，仅在事件回调中有效。
     * 等待用户授权时为37004001，用户拒绝下载授权时为37004002，用户同意下载授权时为37004003；
     * 模型文件解压过程中设备磁盘空间不足时为37003005；因网络原因导致下载暂停时为37003004；
     * 模型下载、拷贝或安装因其他原因失败时为37001002；模型下载过程中内部服务出错时为37001001。
     * 取值限定为整数。默认值：undefined。
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    errorCode?: int;
  }

  /**
   * 模型状态枚举。
   *
   * @syscap SystemCapability.DistributedDataManager.ModelManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export enum ModelStatus {
    /**
     * 模型状态未知。
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    UNKNOWN = 0,

    /**
     * 模型已部署且可用，是下载安装成功后的最终状态。
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    READY = 1,

    /**
     * 模型未下载。
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    UNDOWNLOADED = 2,

    /**
     * 模型正在下载。
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    DOWNLOADING = 3,

    /**
     * 模型下载失败。
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    DOWNLOAD_FAILED = 4,

    /**
     * 模型下载已暂停。
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    DOWNLOAD_PAUSED = 5,

    /**
     * 模型存在可用的新版本。
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    NEED_UPDATE = 6,

    /**
     * 正在拷贝模型包。
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    COPYING = 7,

    /**
     * 模型包拷贝失败。
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    COPY_FAILED = 8,

    /**
     * 模型正在安装。
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    INSTALLING = 9,

    /**
     * 模型安装失败。
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    INSTALL_FAILED = 10,

    /**
     * 模型下载等待用户授权。
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    WAITING_AUTH = 11,

    /**
     * 模型正在删除。
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    DELETING = 12,

    /**
     * 模型删除失败。
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    DELETE_FAILED = 13
  }

  /**
   * 用户下载授权结果的枚举。
   *
   * @syscap SystemCapability.DistributedDataManager.ModelManager
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export enum DownloadAuthResult {
    /**
     * 用户拒绝下载授权。
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    DENIED = 0,

    /**
     * 用户同意流量下载授权。
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    AUTHORIZED = 1,

    /**
     * 用户同意WLAN下载授权。
     *
     * @syscap SystemCapability.DistributedDataManager.ModelManager
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    AUTHORIZED_WLAN = 2
  }

  /**
   * 检查指定模型是否有可用更新的版本。本接口仅检查更新，不触发下载。使用Promise异步回调。
   *
   * @permission ohos.permission.AUTH_MODEL_DOWNLOAD
   * @param { ModelInfo } modelInfo - 表示模型信息。
   *     若不传{@link @ohos.data.modelManager:modelManager.ModelInfo.modelVersion}，则基于已安装版本进行检查。
   * @returns { Promise<boolean> } Promise对象。返回true表示存在可用更新的版本；返回false表示无可用更新的版本。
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
   * 查询指定模型的状态信息。使用Promise异步回调。
   *
   * @permission ohos.permission.AUTH_MODEL_DOWNLOAD
   * @param { string } modelName - 表示模型名称，取值见
   *     {@link @ohos.data.modelManager:modelManager.ModelInfo.modelName}。
   *     <br>最大长度为256字节且不能为空。
   * @returns { Promise<ModelStatusInfo> } Promise对象，返回模型状态信息。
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
   * 查询全量模型状态信息。使用Promise异步回调。
   *
   * @permission ohos.permission.AUTH_MODEL_DOWNLOAD
   * @returns { Promise<ModelStatusInfo[]> } Promise对象，返回模型状态信息数组。
   *     无符合条件的模型时返回空数组。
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
   * 下载指定模型。使用Promise异步回调。
   *
   * > **说明：**
   * >
   * > - 必须存在可下载的版本；若模型已是最新版本，将返回错误码37002004。
   * >
   * > - 对于允许蜂窝网络下载的模型，该接口可能在未获得用户授权时触发系统授权弹窗。服务端在授权通过时自行启动下载任务。
   * >
   * > - 若该模型已有下载任务，本接口仅入队请求，Promise立即解析。
   * >
   * > - 若未通过{@link @ohos.data.modelManager:modelManager.onModelStatusChange}注册回调，状态变化及下载进度不会送达。
   *
   * @permission ohos.permission.AUTH_MODEL_DOWNLOAD
   * @param { ModelInfo } modelInfo - 表示模型信息。
   * @returns { Promise<void> } Promise对象，无返回结果。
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
   * 暂停指定模型的下载。使用Promise异步回调。
   *
   * @permission ohos.permission.AUTH_MODEL_DOWNLOAD
   * @param { ModelInfo } modelInfo - 表示模型信息。
   * @returns { Promise<void> } Promise对象，无返回结果。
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
   * 恢复指定模型的下载。使用Promise异步回调。
   *
   * @permission ohos.permission.AUTH_MODEL_DOWNLOAD
   * @param { ModelInfo } modelInfo - 表示模型信息。
   * @returns { Promise<void> } Promise对象，无返回结果。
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
   * 取消指定模型的下载。使用Promise异步回调。
   *
   * > **说明：**
   *
   * > - 若存在已安装版本，调用该接口取消成功后模型状态变为{@link @ohos.data.modelManager:modelManager.ModelStatus.READY}。
   * >
   * > - 若不存在已安装的版本，调用本接口取消成功后状态变为{@link @ohos.data.modelManager:modelManager.ModelStatus.UNDOWNLOADED}。
   * >
   * > - 已取消的任务不能恢复，如需重新下载请调用{@link @ohos.data.modelManager:modelManager.downloadModel}。
   *
   * @permission ohos.permission.AUTH_MODEL_DOWNLOAD
   * @param { ModelInfo } modelInfo - 表示模型信息。
   * @returns { Promise<void> } Promise对象，无返回结果。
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
   * 订阅指定模型的状态变化的监听事件。
   *
   * @permission ohos.permission.AUTH_MODEL_DOWNLOAD
   * @param { string } modelName - 表示模型名称，取值见
   *     {@link @ohos.data.modelManager:modelManager.ModelInfo.modelName}。
   *     <br>最大长度为256字节且不能为空。
   * @param { Callback<ModelStatusInfo> } callback - 回调函数，返回模型状态信息。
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
   * 取消订阅指定模型的状态变化事件。
   *
   * @permission ohos.permission.AUTH_MODEL_DOWNLOAD
   * @param { string } [modelName] - 表示模型名称，取值见
   *     {@link @ohos.data.modelManager:modelManager.ModelInfo.modelName}。
   *     <br>最大长度为256字节且不能为空。默认值：退订当前应用的全部模型订阅。
   * @param { Callback<ModelStatusInfo> } [callback] - 表示要移除的回调。
   *     <br>默认值：不传时移除全部回调。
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
   * 系统应用自身获得用户明确授权后启动下载。使用Promise异步回调。
   *
   * @permission ohos.permission.AUTH_MODEL_DOWNLOAD
   * @param { ModelInfo } modelInfo - 表示模型信息。
   * @param { DownloadAuthResult } authResult - 表示授权结果。
   * @returns { Promise<void> } Promise对象，无返回结果。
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
   * 上报指定模型的使用行为。服务端校验模型名称合法后，持久化记录该模型最近使用时间戳。使用Promise异步回调。
   *
   * @permission ohos.permission.AUTH_MODEL_DOWNLOAD
   * @param { string } modelName - 表示模型名称，取值见
   *     {@link @ohos.data.modelManager:modelManager.ModelInfo.modelName}。
   *     <br>最大长度为256字节且不能为空。
   * @returns { Promise<void> } Promise对象，无返回结果。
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
   * 清理指定模型。使用Promise异步回调。
   *
   * > **说明：**
   * >
   * > - 删除指定模型文件，同时会更新模型的状态信息。
   * >
   * > - 模型正在被使用时，调用该接口将返回错误码37003007。
   *
   * @permission ohos.permission.DELETE_MODEL_FILE
   * @param { ModelInfo } modelInfo - 表示模型信息。
   * @returns { Promise<void> } Promise对象，无返回结果。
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