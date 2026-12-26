/*
 * Copyright (c) 2023-2024 Huawei Device Co., Ltd.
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
 * @file 数据防泄露
 * @kit DataProtectionKit
 */
import type { AsyncCallback, Callback } from './@ohos.base';
import type common from './@ohos.app.ability.common';
import type Want from './@ohos.app.ability.Want';
import window from './@ohos.window';
/**
 * 数据防泄露（Data Loss Prevention，简称为DLP）是系统级的数据防泄露解决方案，提供跨设备文件的权限管理、加密存储、授权访问等能力。DLP通过加密技术对敏感文件进行保护，生成.dlp格式的加密文件（称为DLP文件）。
 * 当打开DLP文件时，系统会自动创建隔离的DLP沙箱环境，确保文件内容不会泄露到非授权环境。
 *
 * > **说明：**
 * >
 * > - 本模块首批接口从API version 10开始支持。后续版本的新增接口，采用上角标单独标记接口的起始版本。
 * > - @ohos.dlpPermission归属的Kit已由`DataLossPreventionKit`变更为`DataProtectionKit`，建议开发者使用新模块名`@
 * > kit.DataProtectionKit`完成模块导入。如果使用`@
 * > kit.DataLossPreventionKit`导入，仅能调用改名前的接口，无法使用新增接口。
 *
 * @syscap SystemCapability.Security.DataLossPrevention
 * @since 10
 */
declare namespace dlpPermission {
    /**
     * 可以对DLP文件进行的操作类型枚举。例如：DLP沙箱应用可以根据是否具有操作权限，对其按钮进行置灰。
     *
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 10
     */
    export enum ActionFlagType {
        /**
         * 表示文件的查看权限。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 10
         */
        ACTION_VIEW = 0x00000001,
        /**
         * 表示文件的保存权限。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 10
         */
        ACTION_SAVE = 0x00000002,
        /**
         * 表示文件的另存为权限。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 10
         */
        ACTION_SAVE_AS = 0x00000004,
        /**
         * 表示文件的编辑权限。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 10
         */
        ACTION_EDIT = 0x00000008,
        /**
         * 表示文件的截屏权限。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 10
         */
        ACTION_SCREEN_CAPTURE = 0x00000010,
        /**
         * 表示文件的共享屏幕权限。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 10
         */
        ACTION_SCREEN_SHARE = 0x00000020,
        /**
         * 表示文件的录屏权限。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 10
         */
        ACTION_SCREEN_RECORD = 0x00000040,
        /**
         * 表示文件的复制权限。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 10
         */
        ACTION_COPY = 0x00000080,
        /**
         * 表示文件的打印权限。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 10
         */
        ACTION_PRINT = 0x00000100,
        /**
         * 表示文件的导出权限。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 10
         */
        ACTION_EXPORT = 0x00000200,
        /**
         * 表示文件的修改文件权限。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 10
         */
        ACTION_PERMISSION_CHANGE = 0x00000400
    }
    /**
     * DLP文件授权类型的枚举。
     *
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 10
     */
    export enum DLPFileAccess {
        /**
         * 表示无文件权限。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 10
         */
        NO_PERMISSION = 0,
        /**
         * 表示文件的只读权限。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 10
         */
        READ_ONLY = 1,
        /**
         * 表示文件的编辑权限。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 10
         */
        CONTENT_EDIT = 2,
        /**
         * 表示文件的完全控制权限。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 10
         */
        FULL_CONTROL = 3,
        /**
         * 用户对文件拥有原子控制，实现细粒度权限管理
         * 通过DlpAtomicPermissionType位掩码。
         * 与授予所有权限的FULL_CONTROL相比，这提供了更细粒度的控制。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @stagemodelonly
         * @since 26.1.0
         */
        ATOMIC_CONTROL = 4
    }
    /**
     * 表示DLP文件的权限信息。
     *
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 10
     */
    export interface DLPPermissionInfo {
        /**
         * 表示DLP文件针对用户的授权类型，例如：只读。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 10
         */
        dlpFileAccess: DLPFileAccess;
        /**
         * 表示DLP文件的详细操作权限，取值范围由不同[ActionFlagType]{@link @ohos.dlpPermission:dlpPermission.ActionFlagType}的组合决定。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 10
         */
        flags: number;
    }
    /**
     * 表示被打开的DLP文件的信息。
     *
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 10
     */
    export interface AccessedDLPFileInfo {
        /**
         * 表示DLP文件的uri。不超过4095字节。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 10
         */
        uri: string;
        /**
         * 表示DLP文件最近打开时间。单位：s。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 10
         */
        lastOpenTime: number;
    }
    /**
     * 保留沙箱的沙箱信息。
     *
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 10
     */
    export interface RetentionSandboxInfo {
        /**
         * 表示DLP沙箱应用索引。取值范围为1001到1100。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 10
         */
        appIndex: number;
        /**
         * 表示应用包名。最小7字节，最大128字节。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 10
         */
        bundleName: string;
        /**
         * 表示DLP文件的URI列表。不对Array长度进行限制，每个string长度不超过4095字节。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 10
         */
        docUris: Array<string>;
    }
    /**
     * 根据文件的fd，查询该文件是否是DLP文件。使用Promise异步回调。
     *
     * 在文件处理流程中，需要先判断文件是否为DLP文件，再决定后续处理策略（如是否需要通过DLP沙箱打开）。
     *
     * @param { number } fd - 待查询文件的fd（文件描述符）。取值范围为[0, 2<sup>31</sup>-1]。当fd小于0时，抛出错误码19100001；当fd大于2<sup>31</sup>-1时，fd
     *     的值被截断。
     * @returns { Promise<boolean> } Promise对象。返回true表示是DLP文件，返回false表示非DLP文件。
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
     *     2. Incorrect parameter types.
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 10
     */
    function isDLPFile(fd: number): Promise<boolean>;
    /**
     * 根据文件的fd，查询该文件是否是DLP文件。调用成功后返回查询结果，true表示是DLP文件，false表示非DLP文件。使用callback异步回调。
     *
     * 在文件处理流程中，需要先判断文件是否为DLP文件，再决定后续处理策略（如是否需要通过DLP沙箱打开）。
     *
     * @param { number } fd - 待查询文件的fd（文件描述符）。取值范围为[0, 2<sup>31</sup>-1]。当fd小于0时，抛出错误码19100001；当fd大于2<sup>31</sup>-1时，fd
     *     的值被截断。
     * @param { AsyncCallback<boolean> } callback - 回调函数，用于接收查询结果。回调参数包括：err（错误对象，查询成功时为undefined）和res（查询结果，返回true表示是DLP
     *     文件，返回false表示非DLP文件）。
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
     *     2. Incorrect parameter types.
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 10
     */
    function isDLPFile(fd: number, callback: AsyncCallback<boolean>): void;
    /**
     * 查询当前DLP沙箱的权限信息，包括文件授权类型及可执行操作（如查看、编辑、复制等）。仅支持在DLP沙箱应用中调用，使用Promise异步回调。
     *
     * 建议先调用[isInSandbox()]{@link @ohos.dlpPermission:dlpPermission.isInSandbox()}判断当前是否处于沙箱环境。
     *
     * 在DLP沙箱中处理文件时，可根据权限信息判断当前用户可以执行哪些操作，避免调用无权限的功能。
     *
     * @returns { Promise<DLPPermissionInfo> } Promise对象。返回查询的DLP文件的权限信息，无异常则表明查询成功。
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100006 - No permission to call this API,
     *     which is available only for DLP sandbox applications.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 10
     */
    function getDLPPermissionInfo(): Promise<DLPPermissionInfo>;
    /**
     * 查询当前DLP沙箱的权限信息。返回的权限信息包括文件的授权类型和可执行的操作权限（如查看、编辑、复制等）。仅支持在DLP沙箱应用中调用。使用callback异步回调。
     *
     * 在DLP沙箱中处理文件时，可根据权限信息判断当前用户可以执行哪些操作，避免调用无权限的功能。
     *
     * @param { AsyncCallback<DLPPermissionInfo> } callback - 回调函数。err为undefined时表示查询成功；否则为错误对象。
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Incorrect parameter types.
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100006 - No permission to call this API,
     *     which is available only for DLP sandbox applications.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 10
     */
    function getDLPPermissionInfo(callback: AsyncCallback<DLPPermissionInfo>): void;
    /**
     * 获取指定DLP文件名的原始文件名。该接口为同步接口。
     *
     * 根据原始文件名后缀判断文件类型，选择对应的应用打开。
     *
     * @param { string } fileName - 指定要查询的DLP文件名。长度不超过255字节，超出此范围抛出错误码401。
     * @returns { string } 返回DLP文件的原始文件名。例如：DLP文件名为test.txt.dlp，则返回的原始文件名为test.txt。不超过255字节。
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 10
     */
    function getOriginalFileName(fileName: string): string;
    /**
     * 获取DLP文件扩展名。调用成功后返回DLP文件扩展名（如'.dlp'）。接口为同步接口。
     *
     * 用于获取DLP文件的标准扩展名，便于构建DLP文件名或进行文件类型判断。
     *
     * @returns { string } 返回DLP文件扩展名。例如：原文件"test.txt"，加密后的DLP文件名为"test.txt.dlp"，返回扩展名为".dlp"。
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 10
     */
    function getDLPSuffix(): string;
    /**
     * 监听打开DLP文件。调用成功后，当DLP文件被打开时会触发回调通知当前应用。仅支持在非DLP沙箱应用中调用。
     *
     * 当应用需要在DLP文件打开后执行特定操作（如记录日志、更新界面）时，可注册该监听。
     *
     * @param { 'openDLPFile' } type - 监听事件类型。固定值为'openDLPFile'：打开DLP文件事件。
     * @param { Callback<AccessedDLPFileInfo> } listener - DLP文件打开事件的回调。在当前应用的沙箱应用打开DLP文件时，通知当前应用。
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
     *     2. Incorrect parameter types. 3. Parameter verification failed.
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100007 - No permission to call this API,
     *     which is available only for non-DLP sandbox applications.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 10
     */
    function on(type: 'openDLPFile', listener: Callback<AccessedDLPFileInfo>): void;
    /**
     * 取消监听打开DLP文件。仅支持在非DLP沙箱应用中调用。调用成功后，将不再接收DLP文件打开事件的通知。
     *
     * 该接口通常在页面销毁或不再需要监听时调用以释放资源。
     *
     * @param { 'openDLPFile' } type - 监听事件类型。固定值为'openDLPFile'：打开DLP文件事件。
     * @param { Callback<AccessedDLPFileInfo> } listener - DLP文件被打开的事件的回调。当需要取消特定回调时传入此参数（传入之前注册的回调函数），
     *     当需要取消所有回调时可不传此参数。不传入时默认为空，取消该类型事件的所有回调。
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
     *     2. Incorrect parameter types. 3. Parameter verification failed.
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100007 - No permission to call this API,
     *     which is available only for non-DLP sandbox applications.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 10
     */
    function off(type: 'openDLPFile', listener?: Callback<AccessedDLPFileInfo>): void;
    /**
     * 查询当前应用是否运行在DLP沙箱环境。使用Promise异步回调。
     *
     * 该接口用于判断当前应用是否处于DLP沙箱环境，以便决定是否执行沙箱相关的操作或调用沙箱专用接口。
     *
     * @returns { Promise<boolean> } Promise对象。返回true表示当前应用运行在沙箱中，返回false表示当前应用不是运行在沙箱中。
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 10
     */
    function isInSandbox(): Promise<boolean>;
    /**
     * 查询当前应用是否运行在DLP沙箱环境。使用callback异步回调。
     *
     * 该接口用于判断当前应用是否处于DLP沙箱环境，以便决定是否执行沙箱相关的操作或调用沙箱专用接口。
     *
     * @param { AsyncCallback<boolean> } callback - 回调函数。err为undefined时表示查询成功；否则为错误对象。返回true表示当前应用运行在沙箱中，返回false表示当前应用不是
     *     运行在沙箱中。
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Incorrect parameter types.
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 10
     */
    function isInSandbox(callback: AsyncCallback<boolean>): void;
    /**
     * 查询当前可支持权限设置和校验的文件扩展名类型列表。调用成功后返回支持的文件类型列表，用于判断哪些文件类型可进行DLP权限管理。使用Promise异步回调。
     *
     * 该接口用于获取支持DLP权限管理的文件类型列表，以便决定当前文件是否可以进行加密。
     *
     * @returns { Promise<Array<string>> } Promise对象。返回当前可支持权限设置和校验的文件扩展名类型列表。
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 10
     */
    function getDLPSupportedFileTypes(): Promise<Array<string>>;
    /**
     * 查询当前可支持权限设置和校验的文件扩展名类型列表。调用成功后返回支持的文件类型列表，用于判断哪些文件类型可进行DLP权限管理。使用callback异步回调。
     *
     * 该接口用于获取支持DLP权限管理的文件类型列表，以便决定当前文件是否可以进行加密。
     *
     * @param { AsyncCallback<Array<string>> } callback - 回调函数。err为undefined时表示查询成功；否则为错误对象。
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Incorrect parameter types.
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 10
     */
    function getDLPSupportedFileTypes(callback: AsyncCallback<Array<string>>): void;
    /**
     * 设置DLP沙箱的保留状态。默认情况下，打开DLP文件时系统会自动创建沙箱环境，关闭文件后自动销毁沙箱。设置保留状态后，即使关闭DLP文件，沙箱环境也会保留，便于快速重新打开相同DLP文件。适用于需要频繁操作同一DLP文件的场景
     * ，可提升文件打开效率。仅支持在DLP沙箱应用中调用。使用Promise异步回调。
     *
     * @param { Array<string> } docUris - 表示需要设置保留状态的文件uri列表。不对Array长度进行限制，每个string不超过4095字节，超出此范围抛出错误码401。
     * @returns { Promise<void> } Promise对象。无返回结果的Promise对象。
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
     *     2. Incorrect parameter types.
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100006 - No permission to call this API,
     *     which is available only for DLP sandbox applications.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 10
     */
    function setRetentionState(docUris: Array<string>): Promise<void>;
    /**
     * 设置DLP沙箱的保留状态。默认情况下，打开DLP文件时系统会自动创建沙箱环境，关闭文件后自动销毁沙箱。设置保留状态后，即使关闭DLP文件，沙箱环境也会保留，便于快速重新打开相同DLP文件。适用于需要频繁操作同一DLP文件的场景
     * ，可提升文件打开效率。仅支持在DLP沙箱应用中调用。使用callback异步回调。
     *
     * @param { Array<string> } docUris - 表示需要设置保留状态的文件uri列表。不对Array长度进行限制，每个string长度不超过4095字节，超出此范围抛出错误码401。
     * @param { AsyncCallback<void> } callback - 回调函数。err为undefined时表示设置成功；否则为错误对象。
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
     *     2. Incorrect parameter types.
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100006 - No permission to call this API,
     *     which is available only for DLP sandbox applications.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 10
     */
    function setRetentionState(docUris: Array<string>, callback: AsyncCallback<void>): void;
    /**
     * 取消沙箱保留状态，即恢复DLP文件关闭时自动卸载沙箱策略。使用Promise异步回调。
     *
     * 该接口用于取消沙箱保留状态，恢复默认行为以释放系统资源，适用于不再频繁访问DLP文件的场景。
     *
     * @param { Array<string> } docUris - 表示需要取消保留状态的文件uri列表。不对Array长度进行限制，每个string长度不超过4095字节，超出此范围抛出错误码401。
     * @returns { Promise<void> } Promise对象。无返回结果的Promise对象。
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
     *     2. Incorrect parameter types.
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 10
     */
    function cancelRetentionState(docUris: Array<string>): Promise<void>;
    /**
     * 取消沙箱保留状态即恢复DLP文件关闭时自动卸载沙箱策略。使用callback异步回调。
     *
     * 该接口用于取消沙箱保留状态，恢复默认行为以释放系统资源，适用于不再频繁访问DLP文件的场景。
     *
     * @param { Array<string> } docUris - 表示需要取消保留状态的文件uri列表。不对Array长度进行限制，每个string长度不超过4095字节，超出此范围抛出错误码401。
     * @param { AsyncCallback<void> } callback - 回调函数。err为undefined时表示取消成功；否则为错误对象。
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
     *     2. Incorrect parameter types.
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 10
     */
    function cancelRetentionState(docUris: Array<string>, callback: AsyncCallback<void>): void;
    /**
     * 查询指定应用的保留沙箱信息列表。仅支持在非DLP沙箱应用中调用。使用Promise异步回调。
     *
     * 该接口用于查询指定应用的保留沙箱列表，以便查看或管理当前处于保留状态的沙箱环境。
     *
     * @param { string } [bundleName] - 指定应用包名，用于查询该应用的保留沙箱信息列表。当需要查询其他应用的保留沙箱信息时传入此参数，当需要查询当前应用的保留沙箱信息时可不传此参数。长度范围
     *     [7, 128]字节，超出此范围抛出错误码401。
     * @returns { Promise<Array<RetentionSandboxInfo>> } Promise对象。返回查询的沙箱信息列表。
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Incorrect parameter types.
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100007 - No permission to call this API,
     *     which is available only for non-DLP sandbox applications.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 10
     */
    function getRetentionSandboxList(bundleName?: string): Promise<Array<RetentionSandboxInfo>>;
    /**
     * 查询指定应用的保留沙箱信息列表。仅支持在非DLP沙箱应用中调用。使用callback异步回调。
     *
     * 该接口用于查询指定应用的保留沙箱列表，以便查看或管理当前处于保留状态的沙箱环境。
     *
     * @param { string } bundleName - 指定应用包名，用于查询该应用的保留沙箱信息列表。长度范围[7, 128]字节，超出此范围抛出错误码401。
     * @param { AsyncCallback<Array<RetentionSandboxInfo>> } callback - 回调函数。err为undefined时表示查询成功；否则为错误对象。
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Incorrect parameter types.
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100007 - No permission to call this API,
     *     which is available only for non-DLP sandbox applications.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 10
     */
    function getRetentionSandboxList(bundleName: string, callback: AsyncCallback<Array<RetentionSandboxInfo>>): void;
    /**
     * 查询当前应用的保留沙箱信息列表。使用callback异步回调。
     *
     * 该接口用于查询当前应用的保留沙箱列表，以便查看或管理当前处于保留状态的沙箱环境。仅支持在非DLP沙箱应用中调用。
     *
     * @param { AsyncCallback<Array<RetentionSandboxInfo>> } callback - 回调函数。err为undefined时表示查询成功；否则为错误对象。
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Incorrect parameter types.
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100007 - No permission to call this API,
     *     which is available only for non-DLP sandbox applications.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 10
     */
    function getRetentionSandboxList(callback: AsyncCallback<Array<RetentionSandboxInfo>>): void;
    /**
     * 查询最近访问的DLP文件列表。调用成功后返回文件访问记录，用于追踪和管理DLP文件的使用情况。仅支持在非DLP沙箱应用中调用。使用Promise异步回调。
     *
     * 该接口用于获取最近访问的DLP文件记录列表，便于审计追踪和文件使用情况管理。
     *
     * @returns { Promise<Array<AccessedDLPFileInfo>> } Promise对象。返回最近访问的DLP文件列表。
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100007 - No permission to call this API,
     *     which is available only for non-DLP sandbox applications.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 10
     */
    function getDLPFileAccessRecords(): Promise<Array<AccessedDLPFileInfo>>;
    /**
     * 查询最近访问的DLP文件列表。调用成功后返回文件访问记录，用于追踪和管理DLP文件的使用情况。仅支持在非DLP沙箱应用中调用。使用callback异步回调。
     *
     * 该接口用于获取最近访问的DLP文件记录列表，便于审计追踪和文件使用情况管理。
     *
     * @param { AsyncCallback<Array<AccessedDLPFileInfo>> } callback - 回调函数。err为undefined时表示查询成功；否则为错误对象。
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Incorrect parameter types.
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100007 - No permission to call this API,
     *     which is available only for non-DLP sandbox applications.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 10
     */
    function getDLPFileAccessRecords(callback: AsyncCallback<Array<AccessedDLPFileInfo>>): void;
    /**
     * 表示打开DLP权限管理应用的结果。
     *
     * @syscap SystemCapability.Security.DataLossPrevention
     * @StageModelOnly
     * @since 11
     */
    export interface DLPManagerResult {
        /**
         * 表示打开DLP权限管理应用并退出后返回的结果码。取值范围为0到3。0表示成功，其它表示失败。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @StageModelOnly
         * @since 11
         */
        resultCode: number;
        /**
         * 表示打开DLP权限管理应用并退出后返回的数据。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @StageModelOnly
         * @since 11
         */
        want: Want;
    }
    /**
     * 在当前[UIAbility]{@link @ohos.app.ability.UIAbility:UIAbility}界面以无边框形式打开DLP权限管理应用。使用Promise异步回调。
     *
     * 该接口用于拉起DLP权限管理应用配置文件权限，并将用户操作结果返回给调用方。
     *
     * > **说明：**
     * >
     * > 该接口仅支持域账号调用。
     *
     * @param { common.UIAbilityContext } context - 当前窗口
     *     [UIAbility]{@link @ohos.app.ability.UIAbility:UIAbility} 上下文。
     * @param { Want } want - 请求对象，必须包含uri和displayName字段。
     * @returns { Promise<DLPManagerResult> } Promise对象。打开DLP权限管理应用并退出后的结果。
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
     *     2. Incorrect parameter types.
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @throws { BusinessError } 19100016 - The uri field is missing in the want parameter.
     * @throws { BusinessError } 19100017 - The displayName field is missing in the want parameter.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @StageModelOnly
     * @since 11
     */
    function startDLPManagerForResult(context: common.UIAbilityContext, want: Want): Promise<DLPManagerResult>;
    /**
     * 在指定窗口内以无边框形式打开DLP权限管理应用。使用Promise异步回调。
     *
     * 该接口用于拉起DLP权限管理应用配置文件权限，并将用户操作结果返回给调用方。
     *
     * > **说明：**
     * >
     * > 该接口仅支持域账号调用。
     *
     * @param { common.Context } context - 当前应用上下文。
     * @param { Want } want - 请求对象，必须包含uri和displayName字段。
     * @param { window.Window } window - 应用创建的窗口实例。
     * @returns { Promise<DLPManagerResult> } Promise对象。打开DLP权限管理应用并退出后的结果。
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature.
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @throws { BusinessError } 19100016 - The uri field is missing in the want parameter.
     * @throws { BusinessError } 19100017 - The displayName field is missing in the want parameter.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @StageModelOnly
     * @since 26.1.0
     */
    function startDLPManagerForResult(context: common.Context, want: Want, window: window.Window): Promise<DLPManagerResult>;
    /**
     * DLP沙箱聚合策略类型的枚举。沙箱聚合表示同一权限类型的DLP文件，在同一个沙箱内打开，例如在同一个沙箱内使用不同tab页打开；沙箱非聚合表示不同DLP文件在不同沙箱打开。
     *
     * @syscap SystemCapability.Security.DataLossPrevention
     * @systemapi Hide this for inner system use.
     * @since 10
     */
    export enum GatheringPolicyType {
        /**
         * 表示沙箱聚合。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use.
         * @since 10
         */
        GATHERING = 1,
        /**
         * 表示沙箱非聚合。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use.
         * @since 10
         */
        NON_GATHERING = 2
    }
    /**
     * 查询DLP沙箱聚合策略。使用Promise异步回调。
     *
     * 应用需要获取当前系统的DLP沙箱聚合策略配置时使用此接口。
     *
     * @permission ohos.permission.ACCESS_DLP_FILE
     * @returns { Promise<GatheringPolicyType> } Promise对象。返回当前DLP沙箱聚合策略。
     * @throws { BusinessError } 201 - Permission denied.
     * @throws { BusinessError } 202 - Non-system applications use system APIs.
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @systemapi Hide this for inner system use.
     * @since 10
     */
    function getDLPGatheringPolicy(): Promise<GatheringPolicyType>;
    /**
     * 查询DLP沙箱聚合策略。使用callback异步回调。
     *
     * 应用需要获取当前系统的DLP沙箱聚合策略配置时使用此接口。
     *
     * @permission ohos.permission.ACCESS_DLP_FILE
     * @param { AsyncCallback<GatheringPolicyType> } callback - 回调函数。err为undefined时表示查询成功；否则为错误对象。
     * @throws { BusinessError } 201 - Permission denied.
     * @throws { BusinessError } 202 - Non-system applications use system APIs.
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Incorrect parameter types.
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @systemapi Hide this for inner system use.
     * @since 10
     */
    function getDLPGatheringPolicy(callback: AsyncCallback<GatheringPolicyType>): void;
    /**
     * 表示DLP沙箱的信息。
     *
     * @syscap SystemCapability.Security.DataLossPrevention
     * @systemapi Hide this for inner system use.
     * @since 10
     */
    export interface DLPSandboxInfo {
        /**
         * 表示DLP沙箱应用索引。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use.
         * @since 10
         */
        appIndex: number;
        /**
         * 表示DLP沙箱应用的tokenID。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use.
         * @since 10
         */
        tokenID: number;
        /**
         * 表示被绑定的DLP沙箱应用的应用索引。默认不返回，仅当沙箱应用是文件预览（Preview）时返回。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use.
         * @stagemodelonly
         * @since 24
         */
        bindAppIndex?: number;
    }
    /**
     * 安装一个应用的DLP沙箱。DLP沙箱为受保护的DLP文件创建独立的运行环境，与原应用进程隔离，确保数据在授权范围内安全流转。沙箱应用继承原应用的功能但仅能访问授权的DLP文件。使用Promise异步回调。
     *
     * 调用[installDLPSandbox()]{@link @ohos.dlpPermission:dlpPermission.installDLPSandbox(bundleName: string, access: DLPFileAccess, userId: number, uri: string)}成功后必须在使用完毕后调用
     * [uninstallDLPSandbox()]{@link @ohos.dlpPermission:dlpPermission.uninstallDLPSandbox(bundleName: string, userId: number, appIndex: number)}
     * 卸载沙箱。
     *
     * DLP文件管理应用打开受保护文件前，需要先为目标应用安装DLP沙箱。
     *
     * @permission ohos.permission.ACCESS_DLP_FILE
     * @param { string } bundleName - 应用包名。最小7字节，最大128字节。超出范围时抛出错误码401。
     * @param { DLPFileAccess } access - DLP文件授权类型。设置不同的授权类型将决定用户对DLP文件的访问权限范围。
     * @param { number } userId - 当前的用户ID，通过账号子系统获取的系统账号ID，默认主用户ID：100。<br>取值范围为[0, 2<sup>31</sup>-1]，超出范围将被截断。当传入参数值小于0
     *     时，输出错误日志。
     * @param { string } uri - DLP文件的URI。不超过4095字节。超出范围时抛出错误码401。
     * @returns { Promise<DLPSandboxInfo> } Promise对象。安装沙箱应用，返回应用沙箱信息。
     * @throws { BusinessError } 201 - Permission denied.
     * @throws { BusinessError } 202 - Non-system applications use system APIs.
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
     *     2. Incorrect parameter types.
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @systemapi Hide this for inner system use.
     * @since 10
     */
    function installDLPSandbox(bundleName: string, access: DLPFileAccess, userId: number, uri: string): Promise<DLPSandboxInfo>;
    /**
     * 安装一个应用的DLP沙箱。使用callback异步回调。调用成功后，系统为应用创建DLP沙箱环境并返回沙箱信息。
     *
     * 调用[installDLPSandbox()]{@link @ohos.dlpPermission:dlpPermission.installDLPSandbox(bundleName: string, access: DLPFileAccess, userId: number, uri: string)}成功后必须在使用完毕后调用
     * [uninstallDLPSandbox()]{@link @ohos.dlpPermission:dlpPermission.uninstallDLPSandbox(bundleName: string, userId: number, appIndex: number)}
     * 卸载沙箱。
     *
     * DLP文件管理应用打开受保护文件前，需要先为目标应用安装DLP沙箱。
     *
     * @permission ohos.permission.ACCESS_DLP_FILE
     * @param { string } bundleName - 应用包名。最小7字节，最大128字节。超出范围时抛出错误码401。
     * @param { DLPFileAccess } access - DLP文件授权类型。设置不同的授权类型将决定用户对DLP文件的访问权限范围。
     * @param { number } userId - 当前的用户ID，通过账号子系统获取的系统账号ID，默认主用户ID：100。<br>取值范围为[0, 2<sup>31</sup>-1]，超出范围将被截断。当传入参数值小于0
     *     时，输出错误日志。
     * @param { string } uri - DLP文件的URI。不超过4095字节。超出范围时抛出错误码401。
     * @param { AsyncCallback<DLPSandboxInfo> } callback - 回调函数。当安装DLP沙箱成功，err为undefined，data为获取到的沙箱信息；否则为错误对象。
     * @throws { BusinessError } 201 - Permission denied.
     * @throws { BusinessError } 202 - Non-system applications use system APIs.
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
     *     2. Incorrect parameter types.
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @systemapi Hide this for inner system use.
     * @since 10
     */
    function installDLPSandbox(bundleName: string, access: DLPFileAccess, userId: number, uri: string, callback: AsyncCallback<DLPSandboxInfo>): void;
    /**
     * 卸载一个应用的DLP沙箱。使用Promise异步回调。调用成功后，系统销毁指定的DLP沙箱环境并释放相关资源。
     *
     * 需要清理对应的沙箱环境时使用此接口。
     *
     * 必须在调用
     * [installDLPSandbox()]{@link @ohos.dlpPermission:dlpPermission.installDLPSandbox(bundleName: string, access: DLPFileAccess, userId: number, uri: string)}
     * 安装沙箱后才能调用此方法卸载。
     *
     * @permission ohos.permission.ACCESS_DLP_FILE
     * @param { string } bundleName - 应用包名。最小7字节，最大128字节。超出范围时抛出错误码401。
     * @param { number } userId - 当前的用户ID，通过账号子系统获取的系统账号ID，默认主用户ID：100。<br>取值范围为[0, 2<sup>31</sup>-1]，超出范围将被截断。当传入参数值
     *     小于0时，输出错误日志。
     * @param { number } appIndex - DLP沙箱号，即[installDLPSandbox()]{@link @ohos.dlpPermission:dlpPermission.installDLPSandbox(bundleName: string, access: DLPFileAccess, userId: number, uri: string)}接口调用成功后的返回值，用于标识已安装的DLP沙箱。取值范围为[1000, 1100]，超出范围时输出错误日志。
     * @returns { Promise<void> } Promise对象。无返回结果的Promise对象。
     * @throws { BusinessError } 201 - Permission denied.
     * @throws { BusinessError } 202 - Non-system applications use system APIs.
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
     *     2. Incorrect parameter types.
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @systemapi Hide this for inner system use.
     * @since 10
     */
    function uninstallDLPSandbox(bundleName: string, userId: number, appIndex: number): Promise<void>;
    /**
     * 卸载一个应用的DLP沙箱。使用callback异步回调。调用成功后，系统销毁指定的DLP沙箱环境并释放相关资源。
     *
     * 需要清理沙箱环境时使用此接口。
     *
     * 必须在调用
     * [installDLPSandbox()]{@link @ohos.dlpPermission:dlpPermission.installDLPSandbox(bundleName: string, access: DLPFileAccess, userId: number, uri: string)}
     * 安装沙箱后才能调用此方法卸载。
     *
     * @permission ohos.permission.ACCESS_DLP_FILE
     * @param { string } bundleName - 应用包名。最小7字节，最大128字节。超出范围时抛出错误码401。
     * @param { number } userId - 当前的用户ID，通过账号子系统获取的系统账号ID，默认主用户ID：100。取值范围为[0, 2<sup>31</sup>-1]，超出范围将被截断。当传入参数值小于0
     *     时，输出错误日志。
     * @param { number } appIndex - DLP沙箱号，即[installDLPSandbox()]{@link @ohos.dlpPermission:dlpPermission.installDLPSandbox(bundleName: string, access: DLPFileAccess, userId: number, uri: string)}接口调用成功后的返回值，用于标识已安装的DLP沙箱。取值范围为[1000, 1100]，超出范围时输出错误日志。
     * @param { AsyncCallback<void> } callback - 回调函数。当卸载DLP沙箱成功，err为undefined，否则为错误对象。
     * @throws { BusinessError } 201 - Permission denied.
     * @throws { BusinessError } 202 - Non-system applications use system APIs.
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
     *     2. Incorrect parameter types.
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @systemapi Hide this for inner system use.
     * @since 10
     */
    function uninstallDLPSandbox(bundleName: string, userId: number, appIndex: number, callback: AsyncCallback<void>): void;
    /**
     * DLP沙箱的状态信息。
     *
     * @syscap SystemCapability.Security.DataLossPrevention
     * @systemapi Hide this for inner system use.
     * @since 10
     */
    export interface DLPSandboxState {
        /**
         * 表示应用包名。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use.
         * @since 10
         */
        bundleName: string;
        /**
         * 表示DLP沙箱应用索引。取值范围为[1000, 1100]，超出范围时输出错误日志。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use.
         * @since 10
         */
        appIndex: number;
    }
    /**
     * 注册监听DLP沙箱卸载事件，用于感知沙箱环境的变化。注册成功后，当DLP沙箱被卸载时，系统会通过回调函数通知应用。
     *
     * 调用[on('uninstallDLPSandbox')]{@link @ohos.dlpPermission:dlpPermission.on(type: 'uninstallDLPSandbox', listener: Callback<DLPSandboxState>)}注册监听后，建议在不需要监听时调用
     * [off('uninstallDLPSandbox')]{@link @ohos.dlpPermission:dlpPermission.off(type: 'uninstallDLPSandbox', listener?: Callback<DLPSandboxState>)}取消监听释放资源。
     *
     * DLP管理应用需要追踪沙箱的创建和销毁状态，以便维护沙箱列表或执行相关的清理操作。
     *
     * @permission ohos.permission.ACCESS_DLP_FILE
     * @param { 'uninstallDLPSandbox' } type - 监听事件类型。固定值为'uninstallDLPSandbox'：DLP沙箱卸载事件。
     * @param { Callback<DLPSandboxState> } listener - 回调函数，用于接收沙箱应用卸载事件。
     * @throws { BusinessError } 201 - Permission denied.
     * @throws { BusinessError } 202 - Non-system applications use system APIs.
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
     *     2. Incorrect parameter types. 3. Parameter verification failed.
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @systemapi Hide this for inner system use.
     * @since 10
     */
    function on(type: 'uninstallDLPSandbox', listener: Callback<DLPSandboxState>): void;
    /**
     * 取消监听DLP沙箱卸载事件。调用成功后，应用不再接收DLP沙箱卸载事件的回调通知。
     *
     * 必须在调用[on('uninstallDLPSandbox')]{@link @ohos.dlpPermission:dlpPermission.on(type: 'uninstallDLPSandbox', listener: Callback<DLPSandboxState>)}注册监听后才能调用此方法取消
     * 监听。
     *
     * DLP管理应用退出或不再需要追踪沙箱状态变化时，取消事件订阅以释放监听资源。
     *
     * @permission ohos.permission.ACCESS_DLP_FILE
     * @param { 'uninstallDLPSandbox' } type - 监听事件类型。固定值为'uninstallDLPSandbox'：DLP沙箱卸载事件。
     * @param { Callback<DLPSandboxState> } [listener] - 沙箱应用卸载事件的回调。默认为空，表示取消该类型事件的所有回调。
     * @throws { BusinessError } 201 - Permission denied.
     * @throws { BusinessError } 202 - Non-system applications use system APIs.
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
     *     2. Incorrect parameter types. 3. Parameter verification failed.
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @systemapi Hide this for inner system use.
     * @since 10
     */
    function off(type: 'uninstallDLPSandbox', listener?: Callback<DLPSandboxState>): void;
    /**
     * 表示授权账号类型的枚举。
     *
     * @syscap SystemCapability.Security.DataLossPrevention
     * @systemapi Hide this for inner system use. [since 10 - 20]
     * @publicapi [since 21]
     * @since 10
     */
    export enum AccountType {
        /**
         * 表示云账号。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use. [since 10 - 20]
         * @publicapi [since 21]
         * @since 10
         */
        CLOUD_ACCOUNT = 1,
        /**
         * 表示域账号。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use. [since 10 - 20]
         * @publicapi [since 21]
         * @since 10
         */
        DOMAIN_ACCOUNT = 2,
        /**
         * 表示企业账号。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 21
         */
        ENTERPRISE_ACCOUNT = 4
    }
    /**
     * 表示授权用户数据。
     *
     * @syscap SystemCapability.Security.DataLossPrevention
     * @systemapi Hide this for inner system use. [since 10 - 20]
     * @publicapi [since 21]
     * @since 10
     */
    export interface AuthUser {
        /**
         * 表示被授权用户账号。不超过255字节，超出此范围抛出错误码401。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use. [since 10 - 20]
         * @publicapi [since 21]
         * @since 10
         */
        authAccount: string;
        /**
         * 表示被授权用户账号类型。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use. [since 10 - 20]
         * @publicapi [since 21]
         * @since 10
         */
        authAccountType: AccountType;
        /**
         * 表示被授予的权限。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use. [since 10 - 20]
         * @publicapi [since 21]
         * @since 10
         */
        dlpFileAccess: DLPFileAccess;
        /**
         * 表示授权到期时间。取值范围大于等于0，超出此范围将被强转为无符号整数。单位：s。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use. [since 10 - 20]
         * @publicapi [since 21]
         * @since 10
         */
        permExpiryTime: number;
        /**
         * DLP文件的原子权限控制位掩码。值是由DlpAtomicPermissionType标志的按位或运算符（|）形成的掩码，来控制读取、编辑、复制、截图、打印和应用级权限。
         * 例如，`DlpAtomicPermissionType.ATOMIC_READ | DlpAtomicPermissionType.ATOMIC_COPY`
         * 同时授予读取和复制权限。默认值为0，表示不授予任何原子权限。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @stagemodelonly
         * @since 26.1.0
         */
        atomicDlpFileAccess?: number;
    }
    /**
     * 表示授权相关信息。
     *
     * @syscap SystemCapability.Security.DataLossPrevention
     * @systemapi Hide this for inner system use. [since 10 - 20]
     * @publicapi [since 21]
     * @since 10
     */
    export interface DLPProperty {
        /**
         * 表示权限设置者账号。长度不超过255字节，超出此范围抛出错误码401。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use. [since 10 - 20]
         * @publicapi [since 21]
         * @since 10
         */
        ownerAccount: string;
        /**
         * 表示权限设置者账号的ID。长度不超过255字节，超出此范围抛出错误码401。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use. [since 10 - 20]
         * @publicapi [since 21]
         * @since 10
         */
        ownerAccountID: string;
        /**
         * 表示权限设置者账号类型。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use. [since 10 - 20]
         * @publicapi [since 21]
         * @since 10
         */
        ownerAccountType: AccountType;
        /**
         * 表示授权用户列表，默认为空。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use. [since 10 - 20]
         * @publicapi [since 21]
         * @since 10
         */
        authUserList?: Array<AuthUser>;
        /**
         * 表示联系人账号。长度不超过255字节，超出此范围抛出错误码401。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use. [since 10 - 20]
         * @publicapi [since 21]
         * @since 10
         */
        contactAccount: string;
        /**
         * 表示是否是离线打开。true表示允许离线打开，false表示不可离线打开。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use. [since 10 - 20]
         * @publicapi [since 21]
         * @since 10
         */
        offlineAccess: boolean;
        /**
         * 表示授予所有人的权限，默认为空。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use. [since 10 - 20]
         * @publicapi [since 21]
         * @since 10
         */
        everyoneAccessList?: Array<DLPFileAccess>;
        /**
         * 表示文件权限到期时间戳，默认为空。取值范围大于等于0，超出此范围抛出错误码。单位：s。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use. [since 11 - 20]
         * @publicapi [since 21]
         * @since 11
         */
        expireTime?: number;
        /**
         * 表示到期后文件是否允许打开（打开后拥有编辑权限），仅在expireTime不为空时生效，默认为空。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use. [since 20 - 20]
         * @publicapi [since 21]
         * @since 20
         */
        actionUponExpiry?: ActionType;
        /**
         * 表示文件的标识，默认为空。长度不超过255字节，超出此范围抛出错误码401。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 21
         */
        fileId?: string;
        /**
         * 表示允许打开的次数，默认为0。无范围限制。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 21
         */
        allowedOpenCount?: number;
        /**
         * 表示是否要求添加水印。true表示要求添加水印，false表示不要求添加水印，默认为空。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 23
         */
        waterMarkConfig?: boolean;
        /**
         * 表示文件可被查看的有效时间，超时后打开的文件将自动关闭，默认为0，单位：s。取值范围为[-2<sup>31</sup>, 2<sup>31</sup>-1]。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @stagemodelonly
         * @since 23
         */
        countdown?: number;
        /**
         * 表示DLP文件的扩展属性，默认为空。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @stagemodelonly
         * @since 24
         */
        extensionFields?: Record<string, Object>;
    }
    /**
     * 管理DLPFile的实例，表示一个DLP文件对象，需要通过
     * [generateDLPFile()]{@link @ohos.dlpPermission:dlpPermission.generateDLPFile(plaintextFd: number, ciphertextFd: number, property: DLPProperty)}
     * /[openDLPFile()]{@link @ohos.dlpPermission:dlpPermission.openDLPFile(ciphertextFd: number, appId: string)}获取DLPFile的实例。DLPFile对象代表一个已打开
     * 的DLP文件句柄，封装了对DLP文件的所有操作接口。对象在使用完毕后必须调用[closeDLPFile()]{@link @ohos.dlpPermission:dlpPermission.DLPFile.closeDLPFile()}方法释放资源，避免文件句柄泄漏。
     * DLPFile对象在跨进程传递时，需要进行授权。
     *
     * @syscap SystemCapability.Security.DataLossPrevention
     * @systemapi Hide this for inner system use.
     * @since 10
     */
    export interface DLPFile {
        /**
         * 表示DLP文件授权相关信息。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use.
         * @since 10
         */
        dlpProperty: DLPProperty;
        /**
         * 在FUSE文件系统（Filesystem in Userspace）添加link文件。FUSE是一种用户空间文件系统框架，允许在用户空间实现自定义文件系统逻辑。link文件是FUSE中映射到DLP密文的虚拟文件，对该文
         * 件的读写操作会同步到实际DLP文件。使用Promise异步回调。
         *
         * 在调用[addDLPLinkFile()]{@link @ohos.dlpPermission:dlpPermission.DLPFile.addDLPLinkFile(linkFileName: string)}后需要调用
         * [deleteDLPLinkFile()]{@link @ohos.dlpPermission:dlpPermission.DLPFile.deleteDLPLinkFile(linkFileName: string)}移除DLP link文件。
         *
         * DLP应用需要通过标准文件接口访问加密文件内容时，先添加link文件将DLP文件映射为虚拟明文文件，应用可像操作普通文件一样读写该link文件。
         *
         * @permission ohos.permission.ACCESS_DLP_FILE
         * @param { string } linkFileName - 用于FUSE文件系统的link文件名。不超过255字节。超出范围时抛出错误码401。
         * @returns { Promise<void> } Promise对象。无返回结果的Promise对象。
         * @throws { BusinessError } 201 - Permission denied.
         * @throws { BusinessError } 202 - Non-system applications use system APIs.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left
         *     unspecified.
         *     2. Incorrect parameter types.
         * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
         * @throws { BusinessError } 19100001 - Invalid parameter value.
         * @throws { BusinessError } 19100009 - Failed to operate the DLP file.
         * @throws { BusinessError } 19100011 - The system ability works abnormally.
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use.
         * @since 10
         */
        addDLPLinkFile(linkFileName: string): Promise<void>;
        /**
         * 在FUSE文件系统添加link文件。使用callback异步回调。调用成功后，在FUSE文件系统中创建一个映射到DLP文件密文的虚拟文件。
         *
         * 在调用[addDLPLinkFile()]{@link @ohos.dlpPermission:dlpPermission.DLPFile.addDLPLinkFile(linkFileName: string)}后需要调用
         * [deleteDLPLinkFile()]{@link @ohos.dlpPermission:dlpPermission.DLPFile.deleteDLPLinkFile(linkFileName: string)}移除DLP link文件。
         *
         * DLP应用需要通过标准文件接口访问加密文件内容时使用此接口。
         *
         * @permission ohos.permission.ACCESS_DLP_FILE
         * @param { string } linkFileName - 用于FUSE文件系统的link文件名。不超过255字节。超出范围时抛出错误码401。
         * @param { AsyncCallback<void> } callback - 回调函数，用于接收添加link文件的结果。
         * @throws { BusinessError } 201 - Permission denied.
         * @throws { BusinessError } 202 - Non-system applications use system APIs.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left
         *     unspecified.
         *     2. Incorrect parameter types.
         * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
         * @throws { BusinessError } 19100001 - Invalid parameter value.
         * @throws { BusinessError } 19100009 - Failed to operate the DLP file.
         * @throws { BusinessError } 19100011 - The system ability works abnormally.
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use.
         * @since 10
         */
        addDLPLinkFile(linkFileName: string, callback: AsyncCallback<void>): void;
        /**
         * 停止FUSE关联读写。使用Promise异步回调。调用成功后，暂停对link文件的读写操作。
         *
         * 调用[stopFuseLink()]{@link @ohos.dlpPermission:dlpPermission.DLPFile.stopFuseLink()}暂停FUSE关联读写后，必须调用[resumeFuseLink()]{@link @ohos.dlpPermission:dlpPermission.DLPFile.resumeFuseLink()}恢复读写功能。
         *
         * 在删除link文件前，需要先停止关联读写以确保文件操作安全。
         *
         * @permission ohos.permission.ACCESS_DLP_FILE
         * @returns { Promise<void> } Promise对象。无返回结果的Promise对象。
         * @throws { BusinessError } 201 - Permission denied.
         * @throws { BusinessError } 202 - Non-system applications use system APIs.
         * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
         * @throws { BusinessError } 19100001 - Invalid parameter value.
         * @throws { BusinessError } 19100009 - Failed to operate the DLP file.
         * @throws { BusinessError } 19100011 - The system ability works abnormally.
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use.
         * @since 10
         */
        stopFuseLink(): Promise<void>;
        /**
         * 停止FUSE关联读写。使用callback异步回调。调用成功后，暂停对link文件的读写操作。
         *
         * 调用[stopFuseLink()]{@link @ohos.dlpPermission:dlpPermission.DLPFile.stopFuseLink()}暂停FUSE关联读写后，必须调用[resumeFuseLink()]{@link @ohos.dlpPermission:dlpPermission.DLPFile.resumeFuseLink()}恢复读写功能。
         *
         * 删除link文件前需要暂停读写关联。
         *
         * @permission ohos.permission.ACCESS_DLP_FILE
         * @param { AsyncCallback<void> } callback - 回调函数，用于接收停止FUSE关联的结果。回调参数包括：err（错误对象，成功时为undefined）。
         * @throws { BusinessError } 201 - Permission denied.
         * @throws { BusinessError } 202 - Non-system applications use system APIs.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Incorrect parameter types.
         * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
         * @throws { BusinessError } 19100001 - Invalid parameter value.
         * @throws { BusinessError } 19100009 - Failed to operate the DLP file.
         * @throws { BusinessError } 19100011 - The system ability works abnormally.
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use.
         * @since 10
         */
        stopFuseLink(callback: AsyncCallback<void>): void;
        /**
         * 恢复FUSE关联读写。使用Promise异步回调。调用成功后，恢复对link文件的读写操作。 
         *
         * 必须在调用[stopFuseLink()]{@link @ohos.dlpPermission:dlpPermission.DLPFile.stopFuseLink()}暂停读写后才能调用此方法恢复读写功能。
         *
         * link文件替换完成后，需要恢复读写关联以继续正常的文件访问。
         *
         * @permission ohos.permission.ACCESS_DLP_FILE
         * @returns { Promise<void> } Promise对象。无返回结果的Promise对象。
         * @throws { BusinessError } 201 - Permission denied.
         * @throws { BusinessError } 202 - Non-system applications use system APIs.
         * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
         * @throws { BusinessError } 19100001 - Invalid parameter value.
         * @throws { BusinessError } 19100009 - Failed to operate the DLP file.
         * @throws { BusinessError } 19100011 - The system ability works abnormally.
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use.
         * @since 10
         */
        resumeFuseLink(): Promise<void>;
        /**
         * 恢复FUSE关联读写，使用callback异步回调。调用成功后，恢复对link文件的读写操作。
         *
         * 必须在调用[stopFuseLink()]{@link @ohos.dlpPermission:dlpPermission.DLPFile.stopFuseLink()}暂停读写后才能调用此方法恢复读写功能。
         *
         * link文件替换完成后需要恢复读写关联。
         *
         * @permission ohos.permission.ACCESS_DLP_FILE
         * @param { AsyncCallback<void> } callback - 回调函数，用于接收恢复FUSE关联的结果。
         * @throws { BusinessError } 201 - Permission denied.
         * @throws { BusinessError } 202 - Non-system applications use system APIs.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Incorrect parameter types.
         * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
         * @throws { BusinessError } 19100001 - Invalid parameter value.
         * @throws { BusinessError } 19100009 - Failed to operate the DLP file.
         * @throws { BusinessError } 19100011 - The system ability works abnormally.
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use.
         * @since 10
         */
        resumeFuseLink(callback: AsyncCallback<void>): void;
        /**
         * 替换link文件。使用Promise异步回调。调用成功后，使用新的link文件名替换当前link文件。需要先创建link文件并停止FUSE读写，才能执行此操作。
         *
         * 需要切换访问不同的DLP文件时，通过替换link文件实现文件映射的切换。
         *
         * @permission ohos.permission.ACCESS_DLP_FILE
         * @param { string } linkFileName - 用于FUSE文件系统的link文件名。不超过255字节。超出范围时抛出错误码401。
         * @returns { Promise<void> } Promise对象。无返回结果的Promise对象。
         * @throws { BusinessError } 201 - Permission denied.
         * @throws { BusinessError } 202 - Non-system applications use system APIs.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left
         *     unspecified.
         *     2. Incorrect parameter types.
         * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
         * @throws { BusinessError } 19100001 - Invalid parameter value.
         * @throws { BusinessError } 19100009 - Failed to operate the DLP file.
         * @throws { BusinessError } 19100011 - The system ability works abnormally.
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use.
         * @since 10
         */
        replaceDLPLinkFile(linkFileName: string): Promise<void>;
        /**
         * 替换link文件，使用callback异步回调。调用成功后，使用新的link文件名替换当前link文件。
         *
         * 需要切换访问不同的DLP文件时替换link文件。需要先创建link文件并停止FUSE读写，才能执行此操作。
         *
         * @permission ohos.permission.ACCESS_DLP_FILE
         * @param { string } linkFileName - 用于FUSE文件系统的link文件名。不超过255字节。超出范围时抛出错误码401。
         * @param { AsyncCallback<void> } callback - 回调函数，用于接收替换link文件的结果。回调参数包括：err（错误对象，成功时为undefined）。
         * @throws { BusinessError } 201 - Permission denied.
         * @throws { BusinessError } 202 - Non-system applications use system APIs.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left
         *     unspecified.
         *     2. Incorrect parameter types.
         * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
         * @throws { BusinessError } 19100001 - Invalid parameter value.
         * @throws { BusinessError } 19100009 - Failed to operate the DLP file.
         * @throws { BusinessError } 19100011 - The system ability works abnormally.
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use.
         * @since 10
         */
        replaceDLPLinkFile(linkFileName: string, callback: AsyncCallback<void>): void;
        /**
         * 删除FUSE文件系统中创建的link文件。使用Promise异步回调。调用成功后，从FUSE文件系统中移除指定的link文件。
         *
         * 在调用[deleteDLPLinkFile()]{@link @ohos.dlpPermission:dlpPermission.DLPFile.deleteDLPLinkFile(linkFileName: string)}前需要调用[addDLPLinkFile()]{@link @ohos.dlpPermission:dlpPermission.DLPFile.addDLPLinkFile(linkFileName: string)}添加
         * DLP link文件。
         *
         * DLP文件访问结束后清理link文件映射时使用此接口。
         *
         * @permission ohos.permission.ACCESS_DLP_FILE
         * @param { string } linkFileName - 用于FUSE文件系统的link文件名。不超过255字节。超出范围时抛出错误码401。
         * @returns { Promise<void> } Promise对象。无返回结果的Promise对象。
         * @throws { BusinessError } 201 - Permission denied.
         * @throws { BusinessError } 202 - Non-system applications use system APIs.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left
         *     unspecified.
         *     2. Incorrect parameter types.
         * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
         * @throws { BusinessError } 19100001 - Invalid parameter value.
         * @throws { BusinessError } 19100009 - Failed to operate the DLP file.
         * @throws { BusinessError } 19100011 - The system ability works abnormally.
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use.
         * @since 10
         */
        deleteDLPLinkFile(linkFileName: string): Promise<void>;
        /**
         * 删除FUSE文件系统中创建的link文件，使用callback异步回调。调用成功后，从FUSE文件系统中移除指定的link文件。
         *
         * 在调用[deleteDLPLinkFile()]{@link @ohos.dlpPermission:dlpPermission.DLPFile.deleteDLPLinkFile(linkFileName: string)}前需要调用[addDLPLinkFile()]{@link @ohos.dlpPermission:dlpPermission.DLPFile.addDLPLinkFile(linkFileName: string)}添加
         * DLP link文件。
         *
         * DLP文件访问结束后清理link文件映射时使用此接口。
         *
         * @permission ohos.permission.ACCESS_DLP_FILE
         * @param { string } linkFileName - 用于FUSE文件系统的link文件名。不超过255字节。超出范围时抛出错误码401。
         * @param { AsyncCallback<void> } callback - 回调函数，用于接收删除link文件的结果。
         * @throws { BusinessError } 201 - Permission denied.
         * @throws { BusinessError } 202 - Non-system applications use system APIs.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left
         *     unspecified.
         *     2. Incorrect parameter types.
         * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
         * @throws { BusinessError } 19100001 - Invalid parameter value.
         * @throws { BusinessError } 19100009 - Failed to operate the DLP file.
         * @throws { BusinessError } 19100011 - The system ability works abnormally.
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use.
         * @since 10
         */
        deleteDLPLinkFile(linkFileName: string, callback: AsyncCallback<void>): void;
        /**
         * 移除DLP文件的权限控制，恢复成明文文件。使用Promise异步回调。
         *
         * 文件所有者决定取消文件的DLP保护时使用此接口，将其转换为普通文件以便自由分享。
         *
         * @permission ohos.permission.ACCESS_DLP_FILE
         * @param { number } plaintextFd - 目标明文文件的fd。取值范围为[0, 2<sup>31</sup>-1]。当fd小于0时，打印错误日志，函数停止运行；当fd大于2<sup>31</sup
         *     >-1时，fd的值被截断。
         * @returns { Promise<void> } Promise对象。无返回结果的Promise对象。
         * @throws { BusinessError } 201 - Permission denied.
         * @throws { BusinessError } 202 - Non-system applications use system APIs.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left
         *     unspecified.
         *     2. Incorrect parameter types.
         * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
         * @throws { BusinessError } 19100001 - Invalid parameter value.
         * @throws { BusinessError } 19100002 - Credential service busy due to too many tasks or duplicate tasks.
         * @throws { BusinessError } 19100003 - Credential task time out.
         * @throws { BusinessError } 19100004 - Credential service error.
         * @throws { BusinessError } 19100005 - Credential authentication server error.
         * @throws { BusinessError } 19100008 - The file is not a DLP file.
         * @throws { BusinessError } 19100009 - Failed to operate the DLP file.
         * @throws { BusinessError } 19100010 - The DLP file is read only.
         * @throws { BusinessError } 19100011 - The system ability works abnormally.
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use.
         * @since 10
         */
        recoverDLPFile(plaintextFd: number): Promise<void>;
        /**
         * 移除DLP文件的权限控制，恢复成明文文件，使用callback异步回调。
         *
         * 文件所有者决定取消文件的DLP保护时使用此接口。
         *
         * @permission ohos.permission.ACCESS_DLP_FILE
         * @param { number } plaintextFd - 目标明文文件的fd。取值范围为[0, 2<sup>31</sup>-1]。当fd小于0时，打印错误日志，函数停止运行；当fd大于2<sup>31</sup
         *     >-1时，fd的值被截断。
         * @param { AsyncCallback<void> } callback - 回调函数，用于接收恢复明文文件的结果。回调参数包括：err（错误对象，成功时为undefined）。
         * @throws { BusinessError } 201 - Permission denied.
         * @throws { BusinessError } 202 - Non-system applications use system APIs.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left
         *     unspecified.
         *     2. Incorrect parameter types.
         * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
         * @throws { BusinessError } 19100001 - Invalid parameter value.
         * @throws { BusinessError } 19100002 - Credential service busy due to too many tasks or duplicate tasks.
         * @throws { BusinessError } 19100003 - Credential task time out.
         * @throws { BusinessError } 19100004 - Credential service error.
         * @throws { BusinessError } 19100005 - Credential authentication server error.
         * @throws { BusinessError } 19100008 - The file is not a DLP file.
         * @throws { BusinessError } 19100009 - Failed to operate the DLP file.
         * @throws { BusinessError } 19100010 - The DLP file is read only.
         * @throws { BusinessError } 19100011 - The system ability works abnormally.
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use.
         * @since 10
         */
        recoverDLPFile(plaintextFd: number, callback: AsyncCallback<void>): void;
        /**
         * 关闭DLPFile，释放对象。使用Promise异步回调。
         *
         * 调用[openDLPFile()]{@link @ohos.dlpPermission:dlpPermission.openDLPFile(ciphertextFd: number, appId: string)}成功后返回DLPFile对象，必须在使用完毕后调
         * 用[closeDLPFile()]{@link @ohos.dlpPermission:dlpPermission.DLPFile.closeDLPFile()}释放资源。
         *
         * 文件所有者决定关闭DLP文件时使用此接口。
         *
         * > **说明：**
         * >
         * > dlpFile不再使用，应该关闭释放内存，且对象不应继续使用。
         *
         * @permission ohos.permission.ACCESS_DLP_FILE
         * @returns { Promise<void> } Promise对象。无返回结果的Promise对象。
         * @throws { BusinessError } 201 - Permission denied.
         * @throws { BusinessError } 202 - Non-system applications use system APIs.
         * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
         * @throws { BusinessError } 19100001 - Invalid parameter value.
         * @throws { BusinessError } 19100009 - Failed to operate the DLP file.
         * @throws { BusinessError } 19100011 - The system ability works abnormally.
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use.
         * @since 10
         */
        closeDLPFile(): Promise<void>;
        /**
         * 关闭DLPFile，释放对象，使用callback异步回调。
         *
         * 调用[generateDLPFile()]{@link @ohos.dlpPermission:dlpPermission.generateDLPFile(plaintextFd: number, ciphertextFd: number, property: DLPProperty)}/[openDLPFile()]{@link @ohos.dlpPermission:dlpPermission.openDLPFile(ciphertextFd: number, appId: string)}成功后返回DLPFile对象，
         * 必须在使用完毕后调用[closeDLPFile()]{@link @ohos.dlpPermission:dlpPermission.DLPFile.closeDLPFile()}释放资源。
         *
         * 文件所有者决定关闭DLP文件时使用此接口。
         *
         * > **说明：**
         * >
         * > dlpFile不再使用，应该关闭释放内存，且对象不应继续使用。
         *
         * @permission ohos.permission.ACCESS_DLP_FILE
         * @param { AsyncCallback<void> } callback - 回调函数，用于接收关闭DLPFile的结果。
         * @throws { BusinessError } 201 - Permission denied.
         * @throws { BusinessError } 202 - Non-system applications use system APIs.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Incorrect parameter types.
         * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
         * @throws { BusinessError } 19100001 - Invalid parameter value.
         * @throws { BusinessError } 19100009 - Failed to operate the DLP file.
         * @throws { BusinessError } 19100011 - The system ability works abnormally.
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use.
         * @since 10
         */
        closeDLPFile(callback: AsyncCallback<void>): void;
    }
    /**
     * DLP管理应用调用该接口，将明文文件加密生成DLPFile管理对象，对象仅在授权列表内的用户可以打开，授权又分为完全控制权限和只读权限。使用Promise异步回调。
     *
     * 调用[generateDLPFile()]{@link @ohos.dlpPermission:dlpPermission.generateDLPFile(plaintextFd: number, ciphertextFd: number, property: DLPProperty)}成功后返回DLPFile对象，必须在使用完毕后调用[closeDLPFile()]{@link @ohos.dlpPermission:dlpPermission.DLPFile.closeDLPFile()}释放资源。
     *
     * @permission ohos.permission.ACCESS_DLP_FILE
     * @param { number } plaintextFd - 待加密明文文件的fd。取值范围为[0, 2<sup>31</sup>-1]。当fd小于0时，打印错误日志，函数停止运行；当fd大于2<sup>31</sup>-1
     *     时，fd的值被截断。
     * @param { number } ciphertextFd - 目标加密文件的fd。取值范围为[0, 2<sup>31</sup>-1]。当fd小于0时，打印错误日志，函数停止运行；当fd大于2<sup>31</sup>-1
     *     时，fd的值被截断。
     * @param { DLPProperty } property - 授权用户信息：授权用户列表、owner账号、联系人账号。
     * @returns { Promise<DLPFile> } Promise对象。resolve时返回DLPFile对象表示成功生成DLP文件，reject时抛出错误表示失败。
     * @throws { BusinessError } 201 - Permission denied.
     * @throws { BusinessError } 202 - Non-system applications use system APIs.
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
     *     2. Incorrect parameter types.
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100002 - Credential service busy due to too many tasks or duplicate tasks.
     * @throws { BusinessError } 19100003 - Credential task time out.
     * @throws { BusinessError } 19100004 - Credential service error.
     * @throws { BusinessError } 19100005 - Credential authentication server error.
     * @throws { BusinessError } 19100009 - Failed to operate the DLP file.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @systemapi Hide this for inner system use.
     * @since 10
     */
    function generateDLPFile(plaintextFd: number, ciphertextFd: number, property: DLPProperty): Promise<DLPFile>;
    /**
     * DLP管理应用调用该接口，将明文文件加密生成权限受控文件。仅授权列表内的用户可以打开该文件，授权又分为完全控制权限和只读权限。获取DLPFile管理对象，使用callback异步回调。使用完DLPFile对象后，应调用
     * [closeDLPFile()]{@link @ohos.dlpPermission:dlpPermission.DLPFile.closeDLPFile()}释放对象，避免资源泄漏。
     *
     * 调用[generateDLPFile()]{@link @ohos.dlpPermission:dlpPermission.generateDLPFile(plaintextFd: number, ciphertextFd: number, property: DLPProperty)}成功后返回DLPFile对象，必须在使用完毕后调用[closeDLPFile()]{@link @ohos.dlpPermission:dlpPermission.DLPFile.closeDLPFile()}释放资源。
     *
     * @permission ohos.permission.ACCESS_DLP_FILE
     * @param { number } plaintextFd - 待加密明文文件的fd。取值范围为[0, 2<sup>31</sup>-1]。当fd小于0时，打印错误日志，函数停止运行；当fd大于2<sup>31</sup>-1
     *     时，fd的值被截断。
     * @param { number } ciphertextFd - 目标加密文件的fd。取值范围为[0, 2<sup>31</sup>-1]。当fd小于0时，打印错误日志，函数停止运行；当fd大于2<sup>31</sup>-1
     *     时，fd的值被截断。
     * @param { DLPProperty } property - 授权用户信息：授权用户列表、owner账号、联系人账号。
     * @param { AsyncCallback<DLPFile> } callback - 回调函数。当生成DLP文件成功，err为undefined，data为获取到的DLP文件信息；否则为错误对象。
     * @throws { BusinessError } 201 - Permission denied.
     * @throws { BusinessError } 202 - Non-system applications use system APIs.
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
     *     2. Incorrect parameter types.
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100002 - Credential service busy due to too many tasks or duplicate tasks.
     * @throws { BusinessError } 19100003 - Credential task time out.
     * @throws { BusinessError } 19100004 - Credential service error.
     * @throws { BusinessError } 19100005 - Credential authentication server error.
     * @throws { BusinessError } 19100009 - Failed to operate the DLP file.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @systemapi Hide this for inner system use.
     * @since 10
     */
    function generateDLPFile(plaintextFd: number, ciphertextFd: number, property: DLPProperty, callback: AsyncCallback<DLPFile>): void;
    /**
     * DLP管理应用调用该接口，打开DLP文件。调用成功后返回DLPFile管理对象，可用于管理DLP文件的权限和进行相关操作。使用Promise异步回调。
     *
     * 调用[openDLPFile()]{@link @ohos.dlpPermission:dlpPermission.openDLPFile(ciphertextFd: number, appId: string)}成功后返回DLPFile对象，必须在使用完毕后调用[closeDLPFile()]{@link @ohos.dlpPermission:dlpPermission.DLPFile.closeDLPFile()}释放资源。
     *
     * DLP管理应用或授权应用需要访问受保护的DLP文件内容时，先打开文件获取管理对象。
     *
     * @permission ohos.permission.ACCESS_DLP_FILE
     * @param { number } ciphertextFd - 加密文件的fd。取值范围为[0, 2<sup>31</sup>-1]。当fd小于0时，打印错误日志，函数停止运行；当fd大于2<sup>31</sup>-1时，
     *     fd的值被截断。
     * @param { string } appId - 调用方身份。最小8字节，最大1024字节。超出范围时抛出错误码401。
     * @returns { Promise<DLPFile> } Promise对象。resolve时返回DLPFile对象表示成功打开DLP文件，reject时抛出错误表示失败。
     * @throws { BusinessError } 201 - Permission denied.
     * @throws { BusinessError } 202 - Non-system applications use system APIs.
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
     *     2. Incorrect parameter types.
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100002 - Credential service busy due to too many tasks or duplicate tasks.
     * @throws { BusinessError } 19100003 - Credential task time out.
     * @throws { BusinessError } 19100004 - Credential service error.
     * @throws { BusinessError } 19100005 - Credential authentication server error.
     * @throws { BusinessError } 19100008 - The file is not a DLP file.
     * @throws { BusinessError } 19100009 - Failed to operate the DLP file.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @throws { BusinessError } 19100018 - The application is not authorized.
     * @throws { BusinessError } 19100019 - The DLP file has expired.
     * @throws { BusinessError } 19100020 - No network connection.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @systemapi Hide this for inner system use.
     * @since 11
     */
    function openDLPFile(ciphertextFd: number, appId: string): Promise<DLPFile>;
    /**
     * DLP管理应用调用该接口，打开DLP文件。使用callback异步回调。调用成功后返回DLPFile管理对象，可用于管理DLP文件的权限和进行相关操作。使用完DLPFile对象后，应调用[closeDLPFile()]{@link @ohos.dlpPermission:dlpPermission.DLPFile.closeDLPFile()}释放对象，避免资
     * 源泄漏。
     *
     * @permission ohos.permission.ACCESS_DLP_FILE
     * @param { number } ciphertextFd - 加密文件的fd。取值范围为[0, 2<sup>31</sup>-1]。当fd小于0时，打印错误日志，函数停止运行；当fd大于2<sup>31</sup>-1时，
     *     fd的值被截断。
     * @param { string } appId - 调用方身份。最小8字节，最大1024字节。超出范围时抛出错误码401。
     * @param { AsyncCallback<DLPFile> } callback - 回调函数。用于接收打开DLP文件的结果。回调参数包括：err（错误对象，成功时为undefined）和res（DLPFile对象，表示打
     *     开的DLP文件）。
     * @throws { BusinessError } 201 - Permission denied.
     * @throws { BusinessError } 202 - Non-system applications use system APIs.
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
     *     2. Incorrect parameter types.
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100002 - Credential service busy due to too many tasks or duplicate tasks.
     * @throws { BusinessError } 19100003 - Credential task time out.
     * @throws { BusinessError } 19100004 - Credential service error.
     * @throws { BusinessError } 19100005 - Credential authentication server error.
     * @throws { BusinessError } 19100008 - The file is not a DLP file.
     * @throws { BusinessError } 19100009 - Failed to operate the DLP file.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @throws { BusinessError } 19100018 - The application is not authorized.
     * @throws { BusinessError } 19100019 - The DLP file has expired.
     * @throws { BusinessError } 19100020 - No network connection.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @systemapi Hide this for inner system use.
     * @since 11
     */
    function openDLPFile(ciphertextFd: number, appId: string, callback: AsyncCallback<DLPFile>): void;
    /**
     * 设置沙箱应用配置信息，配置信息为JSON字符串格式，具体内容由应用自行设置。调用成功后，沙箱应用将按照配置信息运行。使用Promise异步回调。仅支持在非DLP沙箱应用中调用。
     *
     * 该接口用于设置沙箱应用的配置信息，以便应用按需传递自定义参数。
     *
     * @param { string } configInfo - 沙箱应用配置信息。长度不超过4194303字节，超出此范围抛出错误码401。
     * @returns { Promise<void> } Promise对象。无返回结果的Promise对象。
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
     *     2. Incorrect parameter types.
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100007 - No permission to call this API,
     *     which is available only for non-DLP sandbox applications.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @throws { BusinessError } 19100018 - The application is not authorized.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 11
     */
    function setSandboxAppConfig(configInfo: string): Promise<void>;
    /**
     * 清理沙箱应用配置信息。调用成功后，沙箱应用配置将被清除，恢复默认状态。使用Promise异步回调。
     *
     * 该接口用于清理沙箱应用的配置信息，恢复默认状态以防止配置残留影响后续使用。仅支持在非DLP沙箱应用中调用。
     *
     * @returns { Promise<void> } Promise对象。无返回结果的Promise对象。
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100007 - No permission to call this API,
     *     which is available only for non-DLP sandbox applications.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @throws { BusinessError } 19100018 - The application is not authorized.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 11
     */
    function cleanSandboxAppConfig(): Promise<void>;
    /**
     * 获取沙箱应用配置信息，使用Promise异步回调。
     *
     * 该接口用于获取沙箱应用的配置信息，便于读取或验证当前的配置状态。
     *
     * @returns { Promise<string> } Promise对象。返回沙箱应用配置信息。长度小于4194304字节。
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @throws { BusinessError } 19100018 - The application is not authorized.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 11
     */
    function getSandboxAppConfig(): Promise<string>;
    /**
     * 查询当前系统是否提供加密保护特性，仅支持企业设备且需[MDM（Mobile Device Management，移动设备管理）](docroot://mdm/mdm-kit-intro.md)配置使能。调用成功后返回查询结果，
     * 用于判断系统是否支持DLP加密功能。使用Promise异步回调。
     *
     * 该接口用于判断当前系统是否支持DLP加密功能，以便在不支持的设备上做兼容处理或功能降级。
     *
     * > **说明：**
     * >
     * > 该接口由[MDM](docroot://mdm/mdm-kit-intro.md)配置使能，且使能场景为企业设备。其他设备（如消费者终端设备）无需关注该接口，如若调用该接口，则返回值为false。
     *
     * @returns { Promise<boolean> } Promise对象。返回true表示当前系统提供加密保护特性，返回false表示不提供加密保护特性。
     * @throws { BusinessError } 801 - Capability not supported because car not support DLP feature. [since 26.0.1]
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 12
     */
    function isDLPFeatureProvided(): Promise<boolean>;
    /**
     * 表示在文件设定的权限时间到期后所执行的动作枚举，默认为NOT_OPEN。
     *
     * @syscap SystemCapability.Security.DataLossPrevention
     * @systemapi Hide this for inner system use. [since 20 - 20]
     * @publicapi [since 21]
     * @since 20
     */
    export enum ActionType {
        /**
         * 表示超过权限管控时间后，用户无权限打开DLP文件。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use. [since 20 - 20]
         * @publicapi [since 21]
         * @since 20
         */
        NOT_OPEN = 0,
        /**
         * 表示超过权限管控时间后，登录账号仍可打开DLP文件，且拥有编辑权限。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use. [since 20 - 20]
         * @publicapi [since 21]
         * @since 20
         */
        OPEN = 1
    }
    /**
     * 表示自定义策略。
     *
     * @syscap SystemCapability.Security.DataLossPrevention
     * @systemapi Hide this for inner system use. [since 20 - 20]
     * @publicapi [since 21]
     * @since 20
     */
    export interface CustomProperty {
        /**
         * 表示企业定制策略的JSON字符串。长度不超过2<sup>22</sup>字节，超出此范围抛出错误码401。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @systemapi Hide this for inner system use. [since 20 - 20]
         * @publicapi [since 21]
         * @since 20
         */
        enterprise: string;
        /**
         * 企业DLP文件的查询选项，默认为空。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @stagemodelonly
         * @since 26.0.0
         */
        options?: DlpFileQueryOptions;
    }
    /**
     * 将明文文件加密生成企业账号DLP文件，仅支持企业账号调用。使用Promise异步回调。
     *
     * 用于将明文文件加密生成企业账号的DLP权限受控文件，实现企业级的文件权限管理。
     *
     * > **说明：**
     * >
     * > 该接口仅支持企业账号调用，需要企业自行搭建企业账号服务器配套使用。使用该接口可以将明文文件加密生成权限受控文件，由企业服务器管控账号是否有权限解密该文件。
     *
     * @permission ohos.permission.ENTERPRISE_ACCESS_DLP_FILE
     * @param { number } plaintextFd - 明文文件的文件描述符。取值范围为[0, 2<sup>31</sup>-1]。当plaintextFd小于0时，打印错误日志，函数停止运行；当plaintextFd
     *     大于2<sup>31</sup>-1时，plaintextFd的值被截断。
     * @param { number } dlpFd - 加密文件的文件描述符。取值范围为[0, 2<sup>31</sup>-1]。当dlpFd小于0时，打印错误日志，函数停止运行；当dlpFd大于2<sup>31</sup>-1
     *     时，dlpFd的值被截断。
     * @param { DLPProperty } property - DLP文件通用策略。
     * @param { CustomProperty } customProperty - 企业定制策略。
     * @returns { Promise<void> } Promise对象，无返回结果。
     * @throws { BusinessError } 201 - Permission denied.
     * @throws { BusinessError } 202 - Non-system applications use system APIs. [since 20 - 20]
     * @throws { BusinessError } 801 - Capability not supported. Possible causes: the car does not support DLP
     *     feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100002 - Credential service busy due to too many tasks or duplicate tasks.
     * @throws { BusinessError } 19100003 - Credential task time out.
     * @throws { BusinessError } 19100004 - Credential service error.
     * @throws { BusinessError } 19100005 - Credential authentication server error.
     * @throws { BusinessError } 19100009 - Failed to operate the DLP file.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @throws { BusinessError } 19100014 - Account not logged in.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @systemapi Hide this for inner system use. [since 20 - 20]
     * @publicapi [since 21]
     * @since 20
     */
    function generateDlpFileForEnterprise(plaintextFd: number, dlpFd: number, property: DLPProperty, customProperty: CustomProperty): Promise<void>;
    /**
     * 在DLP文件中解析文件头，获取DLP明文策略。返回的策略JSON字符串包含[DLPProperty]{@link @ohos.dlpPermission:dlpPermission.DLPProperty}和
     * [CustomProperty]{@link @ohos.dlpPermission:dlpPermission.CustomProperty}信息。使用Promise异步回调。
     *
     * 该接口可用于在查看DLP文件权限配置等场景中，获取文件的策略信息以便进行分析。
     *
     * > **说明：**
     * >
     * > 该接口仅支持企业账号调用。
     *
     * @permission ohos.permission.ENTERPRISE_ACCESS_DLP_FILE
     * @param { number } dlpFd - 待查询策略的DLP文件的dlpFd。取值范围为[0, 2<sup>31</sup>-1]。当dlpFd小于0时，打印错误日志，函数停止运行；当dlpFd大于
     *     2<sup>31</sup>-1时，dlpFd的值被截断。
     * @returns { Promise<string> } Promise对象，返回当前DLP策略的JSON字符串。长度不超过4194304字节。
     * @throws { BusinessError } 201 - Permission denied.
     * @throws { BusinessError } 202 - Non-system applications use system APIs. [since 20 - 20]
     * @throws { BusinessError } 801 - Capability not supported. Possible causes: the car does not support DLP
     *     feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100002 - Credential service busy due to too many tasks or duplicate tasks.
     * @throws { BusinessError } 19100003 - Credential task time out.
     * @throws { BusinessError } 19100004 - Credential service error.
     * @throws { BusinessError } 19100005 - Credential authentication server error.
     * @throws { BusinessError } 19100008 - The file is not a DLP file.
     * @throws { BusinessError } 19100009 - Failed to operate the DLP file.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @throws { BusinessError } 19100013 - The user does not have the permission.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @systemapi Hide this for inner system use. [since 20 - 20]
     * @publicapi [since 21]
     * @since 20
     */
    function queryDlpPolicy(dlpFd: number): Promise<string>;
    /**
     * 将DLP文件解密生成明文文件，仅支持企业账号调用。使用Promise异步回调。
     *
     * 该接口用于将DLP加密文件解密为明文文件，适用于拥有者权限用户导出或迁移文件。
     *
     * > **说明：**
     * >
     * > 该接口仅支持企业账号调用，需要企业自行搭建企业账号服务器配套使用。由企业服务器管控账号是否有权限解密DLP文件。
     *
     * @permission ohos.permission.ENTERPRISE_ACCESS_DLP_FILE
     * @param { number } dlpFd - 待解密DLP文件的dlpFd。取值范围为[0, 2<sup>31</sup>-1]。当dlpFd小于0时，打印错误日志，函数停止运行；当dlpFd大于
     *     2<sup>31</sup>-1时，dlpFd的值被截断。
     * @param { number } plaintextFd - 目标解密文件的plaintextFd。取值范围为[0, 2<sup>31</sup>-1]。当plaintextFd小于0时，打印错误日志，函数停止运行；当
     *     plaintextFd大于2<sup>31</sup>-1时，plaintextFd的值被截断。
     * @returns { Promise<void> } Promise对象，无返回结果。
     * @throws { BusinessError } 201 - Permission denied.
     * @throws { BusinessError } 202 - Non-system applications use system APIs. [since 20 - 20]
     * @throws { BusinessError } 801 - Capability not supported. Possible causes: the car does not support DLP
     *     feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100002 - Credential service busy due to too many tasks or duplicate tasks.
     * @throws { BusinessError } 19100003 - Credential task time out.
     * @throws { BusinessError } 19100004 - Credential service error.
     * @throws { BusinessError } 19100005 - Credential authentication server error.
     * @throws { BusinessError } 19100008 - The file is not a DLP file.
     * @throws { BusinessError } 19100009 - Failed to operate the DLP file.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @throws { BusinessError } 19100013 - The user does not have the permission.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @systemapi Hide this for inner system use. [since 20 - 20]
     * @publicapi [since 21]
     * @since 20
     */
    function decryptDlpFile(dlpFd: number, plaintextFd: number): Promise<void>;
    /**
     * 表示企业定制策略。
     *
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 21
     */
    export interface EnterprisePolicy {
        /**
         * 表示企业定制策略的JSON字符串。长度不超过2<sup>22</sup>字节，超出此范围输出错误日志。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 21
         */
        policyString: string;
    }
    /**
     * 设置企业应用防护策略。调用成功后，企业应用的DLP防护将按照设置的策略执行。
     *
     * 该接口可用于企业管理员配置DLP安全策略，以统一管理企业数据安全防护规则。
     *
     * > **说明：**
     * >
     * > 该接口仅支持企业账号调用。
     *
     * @permission ohos.permission.ENTERPRISE_ACCESS_DLP_FILE
     * @param { EnterprisePolicy } policy - 待设置的企业应用防护策略，设置后将按策略对企业DLP文件进行访问控制和行为限制。
     * @throws { BusinessError } 201 - Permission denied.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes: the car does not support DLP
     *     feature. [since 26.0.1]
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @throws { BusinessError } 19100021 - Failed to set the enterprise policy.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 21
     */
    function setEnterprisePolicy(policy: EnterprisePolicy): void;
    /**
     * 被用于[registerPlugin()]{@link @ohos.dlpPermission:dlpPermission.DlpConnManager.registerPlugin}接口中，将回调能力注册到SA（System Ability）中。
     *
     * > **说明：**
     * >
     * > [registerPlugin()]{@link @ohos.dlpPermission:dlpPermission.DlpConnManager.registerPlugin}接口的参数需要继承该接口，
     * > [connectServer()]{@link @ohos.dlpPermission:dlpPermission.DlpConnPlugin.connectServer}由SA（System Ability）侧调用，通过callback进行回传参数。
     *
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 21
     */
    export interface DlpConnPlugin {
        /**
         * 该函数提供给SA（System Ability）侧调用，处理完连接云端服务的请求后，通过callback将结果返回给SA（System Ability）。
         *
         * 该接口可用于企业账号认证、云端权限验证等场景，实现SA与云服务器的通信能力，完成权限校验或账号验证流程。
         *
         * > **说明：**
         * >
         * > [connectServer()]{@link @ohos.dlpPermission:dlpPermission.DlpConnPlugin.connectServer}接口代表系统能力侧向前端通信的一次调用。
         *
         * @permission ohos.permission.ENTERPRISE_ACCESS_DLP_FILE [since 21 - 24]
         * @permission ohos.permission.ENTERPRISE_ACCESS_DLP_FILE or ohos.permission.ACCESS_DLP_SERVICE [since 26.0.0]
         * @param { string } requestId - SA（System Ability）侧传递的本次请求的标识。无范围限制。
         * @param { string } requestData - SA（System Ability）侧传递的数据。无范围限制。
         * @param { Callback<string> } callback - SA（System Ability）侧传递的接口，用于回调。无范围限制。
         * @throws { BusinessError } 201 - Permission denied.
         * @throws { BusinessError } 801 - Capability not supported. Possible causes: the car does not support DLP
         *     feature. [since 26.0.1]
         * @throws { BusinessError } 19100011 - The system ability works abnormally.
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 21
         */
        connectServer(requestId: string, requestData: string, callback: Callback<string>): void;
    }
    /**
     * 用于调用[registerPlugin()]{@link @ohos.dlpPermission:dlpPermission.DlpConnManager.registerPlugin}和[unregisterPlugin()]{@link @ohos.dlpPermission:dlpPermission.DlpConnManager.unregisterPlugin}接口，在SA（System Ability）中注册或注销回调能力。
     *
     * > **说明：**
     * >
     * > [registerPlugin()]{@link @ohos.dlpPermission:dlpPermission.DlpConnManager.registerPlugin}接口将回调能力注册进SA（System Ability），而[unregisterPlugin()]{@link @ohos.dlpPermission:dlpPermission.DlpConnManager.unregisterPlugin}接口将回调能力从SA（System Ability）中注销。
     *
     * @syscap SystemCapability.Security.DataLossPrevention
     * @since 21
     */
    export class DlpConnManager {
        /**
         * [DlpConnManager]{@link @ohos.dlpPermission:dlpPermission.DlpConnManager} 实例化时的构造函数。
         *
         * @permission ohos.permission.ENTERPRISE_ACCESS_DLP_FILE [since 21 - 24]
         * @permission ohos.permission.ENTERPRISE_ACCESS_DLP_FILE or ohos.permission.ACCESS_DLP_SERVICE [since 26.0.0]
         * @throws { BusinessError } 201 - Permission denied.
         * @throws { BusinessError } 801 - Capability not supported. Possible causes: the car does not support DLP
         *     feature. [since 26.0.1]
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 21
         */
        constructor();
        /**
         * 该接口提供将回调注册到SA（System Ability）侧的功能。
         *
         * > **说明：**
         * >
         * > [registerPlugin()]{@link @ohos.dlpPermission:dlpPermission.DlpConnManager.registerPlugin}将plugin注册到SA（System Ability）侧，待SA（System Ability）调用。
         *
         * @permission ohos.permission.ENTERPRISE_ACCESS_DLP_FILE [since 21 - 24]
         * @permission ohos.permission.ENTERPRISE_ACCESS_DLP_FILE or ohos.permission.ACCESS_DLP_SERVICE [since 26.0.0]
         * @param { DlpConnPlugin } plugin - 回调插件对象，用于注册回调能力到SA（System Ability）侧。需要继承DlpConnPlugin接口并实现[connectServer()]{@link @ohos.dlpPermission:dlpPermission.DlpConnPlugin.connectServer}方法，以
         *     便SA侧调用时能够通过回调返回处理结果。
         * @returns { number } 注册结果，返回该回调的唯一标识ID。取值范围为[0, 2<sup>53</sup>-1]。
         * @throws { BusinessError } 201 - Permission denied.
         * @throws { BusinessError } 801 - Capability not supported. Possible causes: the car does not support DLP
         *     feature. [since 26.0.1]
         * @throws { BusinessError } 19100001 - Invalid parameter value.
         * @throws { BusinessError } 19100002 - Credential service busy due to too many tasks or duplicate tasks.
         * @throws { BusinessError } 19100003 - Credential task time out.
         * @throws { BusinessError } 19100004 - Credential service error.
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 21
         */
        static registerPlugin(plugin: DlpConnPlugin): number;
        /**
         * 提供将回调从SA（System Ability）侧注销的能力。
         *
         * 该接口可用于应用退出时注销回调以释放资源。
         *
         * > **说明：**
         * >
         * > [unregisterPlugin()]{@link @ohos.dlpPermission:dlpPermission.DlpConnManager.unregisterPlugin}将plugin从SA（System Ability）侧注销。
         *
         * @permission ohos.permission.ENTERPRISE_ACCESS_DLP_FILE [since 21 - 24]
         * @permission ohos.permission.ENTERPRISE_ACCESS_DLP_FILE or ohos.permission.ACCESS_DLP_SERVICE [since 26.0.0]
         * @throws { BusinessError } 201 - Permission denied.
         * @throws { BusinessError } 801 - Capability not supported. Possible causes: the car does not support DLP
         *     feature. [since 26.0.1]
         * @throws { BusinessError } 19100001 - Invalid parameter value.
         * @throws { BusinessError } 19100002 - Credential service busy due to too many tasks or duplicate tasks.
         * @throws { BusinessError } 19100003 - Credential task time out.
         * @throws { BusinessError } 19100004 - Credential service error.
         * @syscap SystemCapability.Security.DataLossPrevention
         * @since 21
         */
        static unregisterPlugin(): void;
    }
    /**
     * 查询已打开且符合指定选项的企业DLP文件的URI列表。使用Promise异步回调。
     *
     * 在需要管理或追踪当前应用已打开的企业DLP文件时调用该接口，可用于文件状态检查、资源管理等场景。
     *
     * > **说明：**
     * >
     * > - 该接口仅能查询调用方应用通过[generateDlpFileForEnterprise()]{@link @ohos.dlpPermission:dlpPermission.generateDlpFileForEnterprise}生成的企业DLP文件，无法查询
     * > 其他应用生成的企业DLP文件。
     * >
     * > - 相同分类标签的只读企业DLP文件在同一个沙箱中打开。如果一个沙箱中打开了多个相同标签的只读企业DLP文件，则查询结果返回所有该沙箱打开过文件的URI（包括手动关闭的文件）。
     *
     * @permission ohos.permission.ENTERPRISE_ACCESS_DLP_FILE
     * @param { DlpFileQueryOptions } [options] - 企业DLP文件的查询选项。当需要按分类标签筛选查询特定企业DLP文件时传入此参数，当需要查询所有企业DLP文件时可不传此参数。不传入或传入空
     *     字符串时，查询所有企业DLP文件。
     * @returns { Promise<Array<string>> } Promise对象，返回已打开的目标企业DLP文件的URI列表。
     * @throws { BusinessError } 201 - Permission denied.
     * @throws { BusinessError } 801 - Capability not supported.
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @stagemodelonly
     * @since 26.0.0
     */
    function queryOpenedEnterpriseDlpFiles(options?: DlpFileQueryOptions): Promise<Array<string>>;
    /**
     * 关闭当前打开的所有符合指定选项的企业DLP文件。使用Promise异步回调。
     *
     * 在需要批量关闭企业DLP文件、清理文件资源或应用退出前释放文件句柄时调用该接口。
     *
     * > **说明：**
     * >
     * > 该接口仅能关闭调用方应用通过[generateDlpFileForEnterprise()]{@link @ohos.dlpPermission:dlpPermission.generateDlpFileForEnterprise}生成的企业DLP文件。
     *
     * @permission ohos.permission.ENTERPRISE_ACCESS_DLP_FILE
     * @param { DlpFileQueryOptions } [options] - 企业DLP文件的查询选项。当需要按分类标签筛选关闭特定企业DLP文件时传入此参数，当需要关闭所有企业DLP文件时可不传此参数。不传入或传入空
     *     字符串时，关闭所有企业DLP文件。
     * @returns { Promise<void> } Promise对象，无返回结果。
     * @throws { BusinessError } 201 - Permission denied.
     * @throws { BusinessError } 801 - Capability not supported.
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @stagemodelonly
     * @since 26.0.0
     */
    function closeOpenedEnterpriseDlpFiles(options?: DlpFileQueryOptions): Promise<void>;
    /**
     * 表示企业DLP文件的查询选项。
     *
     * @syscap SystemCapability.Security.DataLossPrevention
     * @stagemodelonly
     * @since 26.0.0
     */
    export interface DlpFileQueryOptions {
        /**
         * 表示企业DLP文件的用户定义分类标签。默认为空。最大长度为255字节，超出此范围抛出错误码19100001。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @stagemodelonly
         * @since 26.0.0
         */
        classificationLabel?: string;
    }
    /**
     * 设置受企业DLP控制的应用程序列表。使用Promise异步回调。
     *
     * @permission ohos.permission.DLP_POLICY_MANAGER
     * @param { Array<string> } appLists - 被管控的应用的appIdentifier列表。
     *     <br>数组最大长度为100，超过最大长度返回19100001错误码。
     *     <br>数组中每个元素为应用的appIdentifier，获取方法参见获取应用的appIdentifier，单个appIdentifier最
     *     大长度为4096字节，超过最大长度返回19100001错误码。
     * @param { number } [userId] - 为其配置受控应用列表的用户ID。
     *     <br>若参数未指定，则默认使用当前用户。
     * @returns { Promise<void> } Promise对象，无返回结果。
     * @throws { BusinessError } 201 - Permission denied.
     * @throws { BusinessError } 801 - Capability not supported.
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @throws { BusinessError } 19100023 - The specified userId is inconsistent with the current userId.
     * @throws { BusinessError } 19100024 - The specified userId belongs to a personal space user and
     *     cannot be managed.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @stagemodelonly
     * @since 26.0.0
     */
    function setControlledAppLists(appLists: Array<string>, userId?: number): Promise<void>;

    /**
     * 获取当前用户受企业DLP控制的应用程序列表。使用Promise异步回调。
     *
     * > **说明：**
     * >
     * > 该接口仅能查询通过
     * > [setControlledAppLists()]{@link @ohos.dlpPermission:dlpPermission.setControlledAppLists}
     * > 设置的受企业DLP控制的应用程序列表。
     *
     * @permission ohos.permission.DLP_POLICY_MANAGER
     * @returns { Promise<Array<string>> } Promise对象，返回当前用户受企业DLP控制的应用程序列表。
     * @throws { BusinessError } 201 - Permission denied.
     * @throws { BusinessError } 801 - Capability not supported.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @stagemodelonly
     * @since 26.0.0
     */
    function getControlledAppLists(): Promise<Array<string>>;

    /**
     * 可以执行的插件命令枚举。
     *
     * @syscap SystemCapability.Security.DataLossPrevention
     * @stagemodelonly
     * @since 26.0.1
     */
    export enum PluginCmd {
        /**
         * 表示安装插件的命令。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @stagemodelonly
         * @since 26.0.1
         */
        CMD_BASE_INSTALL_PLUGIN = 0x1001,

        /**
         * 表示安装配置文件的命令。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @stagemodelonly
         * @since 26.0.1
         */
        CMD_BASE_INSTALL_CONFIG_FILE = 0x1002,

        /**
         * 表示安装后缀过滤文件的命令。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @stagemodelonly
         * @since 26.0.1
         */
        CMD_BASE_INSTALL_SUFFIX_FILTER_FILE = 0x1003,
        
        /**
         * 表示卸载插件的命令。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @stagemodelonly
         * @since 26.0.1
         */
        CMD_BASE_UNINSTALL_PLUGIN = 0x1004,

        /**
         * 表示查询透明加解密状态的命令。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @stagemodelonly
         * @since 26.0.1
         */
        CMD_BASE_QUERY_TRANSPARENT_CRYPTO_STATUS = 0x1005,

        /**
         * 表示向插件发送通用数据的命令。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @stagemodelonly
         * @since 26.0.1
         */
        CMD_EVENT_REPORT_COMMON = 0x2001
    }

    /**
     * 处理透明加解密场景下的插件相关命令。使用Promise异步回调。
     *
     * @permission ohos.permission.DLP_POLICY_MANAGER
     * @param { PluginCmd } code - 表示要进行处理的插件命令。
     * @param { string } message - 要进行处理的信息。长度不超过4096字节，超出此范围抛出错误码19100001。
     * @returns { Promise<string> } Promise对象，返回当前命令执行结果。
     * @throws { BusinessError } 201 - Permission denied.
     * @throws { BusinessError } 801 - Capability not supported.
     * @throws { BusinessError } 19100001 - Invalid parameter value.
     * @throws { BusinessError } 19100011 - The system ability works abnormally.
     * @throws { BusinessError } 19100025 - The file is invalid.
     * @syscap SystemCapability.Security.DataLossPrevention
     * @stagemodelonly
     * @since 26.0.1
     */
    function processPluginCommand(code: PluginCmd, message: string): Promise<string>;

    /**
     * 枚举DLP文件的原子权限，包括用户操作和应用权限控制。
     * 该枚举支持按位OR操作，以组合多个权限。
     *
     * @syscap SystemCapability.Security.DataLossPrevention
     * @stagemodelonly
     * @since 26.1.0
     */
    export enum DlpAtomicPermissionType{
        /**
         * 读取文件的原子权限。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @stagemodelonly
         * @since 26.1.0
         */
        ATOMIC_READ = 0x01,

        /**
         * 文件编辑原子权限。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @stagemodelonly
         * @since 26.1.0
         */
        ATOMIC_EDIT = 0x02,

        /**
         * 复制文件内容的原子权限。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @stagemodelonly
         * @since 26.1.0
         */
        ATOMIC_COPY = 0x04,

        /**
         * 截图文件的原子权限。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @stagemodelonly
         * @since 26.1.0
         */
        ATOMIC_SCREENSHOT = 0x08,

        /**
         * 打印文件的原子权限。
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @stagemodelonly
         * @since 26.1.0
         */
        ATOMIC_PRINT = 0x10,

        /**
         * 原子权限，允许沙箱应用访问被限制的系统服务。
         * 访问DLP文件时，系统会创建应用的独立沙箱，该沙箱继承应用的数据、配置和权限。
         * 该标志位允许沙箱在继承的权限内访问系统服务。
         * 例如，如果原始应用没有使用蓝牙权限，那么即使启用此标志，沙箱应用也无法调用蓝牙相关API。
         * 具体包括以下权限：
         * -访问互联网，设置Wi-Fi配置，设置Wi-Fi信息，管理Wi-Fi热点权限。
         * -使用蓝牙，管理蓝牙，访问蓝牙，发现蓝牙权限。
         * -访问NearLink并管理NearLink权限。
         * -使用云公共服务、使用云备份服务、使用云硬盘服务、云文件同步、
         * 云文件同步管理器权限。
         * -发送消息、接收短信、接收彩信、接收WAP消息权限。
         * -写入音频、写入文档、写入图像/视频和写入媒体权限。
         * -读写下载目录、读写桌面目录、读写文档目录权限。
         * -写入整个日历权限。
         * -代理授权URI权限。
         * -文件访问管理器权限。
         * -分布式数据同步权限。
         * - NFC标签权限。
         *
         * 该权限可以与其他原子权限使用按位或运算组合。
         * 查看 [DLP服务开发指导](docroot://security/DataProtectionKit/dlp-guidelines.md)
         *
         * @syscap SystemCapability.Security.DataLossPrevention
         * @stagemodelonly
         * @since 26.1.0
         */
        ATOMIC_APP_PERMISSION = 0x20
    }

}
export default dlpPermission;