/*
 * Copyright (c) 2024 Huawei Device Co., Ltd.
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
 * @file 备份恢复扩展能力
 * @kit CoreFileKit
 */
import type BackupExtensionContext from './@ohos.file.BackupExtensionContext';

/**
 * 恢复时所需要的版本信息，开发者可根据配置的版本号来判断本次恢复时的应用版本数据。
 *
 * @interface BundleVersion
 * @syscap SystemCapability.FileManagement.StorageService.Backup
 * @StageModelOnly
 * @since 10 dynamic
 * @since 23 static
 */
export interface BundleVersion {
  /**
   * 应用的版本号。
   *
   * @type { long }
   * @syscap SystemCapability.FileManagement.StorageService.Backup
   * @stagemodelonly
   * @since 10 dynamic
   * @since 23 static
   */
  code: long;

  /**
   * 应用的版本名称。
   *
   * @type { string }
   * @syscap SystemCapability.FileManagement.StorageService.Backup
   * @StageModelOnly
   * @since 10 dynamic
   * @since 23 static
   */
  name: string;
}

/**
 * 备份恢复扩展能力。应用可通过该类实现自定义备份、恢复、进度上报和安全退出逻辑。
 *
 * @syscap SystemCapability.FileManagement.StorageService.Backup
 * @StageModelOnly
 * @since 10 dynamic
 * @since 23 static
 */
declare class BackupExtensionAbility {
  /**
   * BackupExtensionAbility的上下文环境。
   *
   * @type { ExtensionContext }
   * @syscap SystemCapability.FileManagement.StorageService.Backup
   * @StageModelOnly
   * @since 11
   */
    /**
   * BackupExtensionAbility的上下文环境，继承自ExtensionContext。
   *
   * @type { BackupExtensionContext }
   * @syscap SystemCapability.FileManagement.StorageService.Backup
   * @StageModelOnly
   * @since 12 dynamic
   * @since 23 static
   */
  context: BackupExtensionContext;

  /**
   * Extension生命周期回调，在执行备份数据时回调，由开发者实现自定义备份数据处理。
   *
   * @syscap SystemCapability.FileManagement.StorageService.Backup
   * @StageModelOnly
   * @since 10 dynamic
   * @since 23 static
   */
  onBackup(): void;

  /**
   * 备份恢复框架在备份时向应用传递扩展参数，由开发者实现自定义备份处理。
   *
   * @param { string } backupInfo 备份时框架传递给应用的扩展信息，参数为JSON格式字符串。
   * @returns { string | Promise<string> } 同步返回自定义备份结果的JSON格式字符串，异步返回Promise<string>。
   *     <br>**返回值示例**
   *     <br>`{"resultInfo": [{"type": "ErrorInfo", "errorCode": 0, "errorInfo": ""}]}`
   *     <br>**字段说明**
   *     <br>`resultInfo`为数组，每个元素表示一个结果项。框架根据`type`字段识别结果类型。
   *     当`type`为`"ErrorInfo"`时，该结果项用于上报应用的业务处理结果，包含以下三个字段：
   *     <br>`type`（string）：结果类型，取值为`"ErrorInfo"`，区分大小写。
   *     <br>`errorCode`（number）：业务码。
   *     <br>`errorInfo`（string）：错误描述。
   *     <br>示例中，`errorCode`为`0`且`errorInfo`为空字符串，表示业务成功。仅返回非零业务码不会使框架判定回调执行失败。
   *     <br>调用`JSON.stringify()`将顶层对象转换为字符串后返回。无需上报信息时，可返回`'{}'`。
   *     返回空字符串`''`时，框架会尝试调用onBackup。
   * @syscap SystemCapability.FileManagement.StorageService.Backup
   * @StageModelOnly
   * @since 12 dynamic
   * @since 23 static
   */
  onBackupEx(backupInfo: string): string | Promise<string>;

  /**
   * Extension生命周期回调，在执行恢复数据时回调，由开发者提供扩展的恢复数据操作。
   *
   * @param { BundleVersion } bundleVersion 恢复时应用数据所在的版本信息。
   * @syscap SystemCapability.FileManagement.StorageService.Backup
   * @StageModelOnly
   * @since 10 dynamic
   * @since 23 static
   */
  onRestore(bundleVersion: BundleVersion): void;

  /**
   * Extension生命周期回调，在执行恢复数据时回调，由开发者实现自定义恢复数据处理。
   *
   * @param { BundleVersion } bundleVersion 恢复时应用数据所在的版本信息。
   * @param { string } restoreInfo 恢复时框架传递给应用的扩展信息，参数为JSON格式字符串。
   * @returns { string | Promise<string> } 同步返回自定义恢复结果的JSON格式字符串，异步返回Promise<string>。
   *     <br>**返回值示例**
   *     <br>`{"resultInfo": [{"type": "ErrorInfo", "errorCode": 0, "errorInfo": ""}]}`
   *     <br>**字段说明**
   *     <br>`resultInfo`为数组，每个元素表示一个结果项。框架根据`type`字段识别结果类型。
   *     当`type`为`"ErrorInfo"`时，该结果项用于上报应用的业务处理结果，包含以下三个字段：
   *     <br>`type`（string）：结果类型，取值为`"ErrorInfo"`，区分大小写。
   *     <br>`errorCode`（number）：业务码。
   *     <br>`errorInfo`（string）：错误描述。
   *     <br>示例中，`errorCode`为`0`且`errorInfo`为空字符串，表示业务成功。仅返回非零业务码不会使框架判定回调执行失败。
   *     <br>调用`JSON.stringify()`将顶层对象转换为字符串后返回。无需上报信息时，可返回`'{}'`。
   *     返回空字符串`''`时，框架会尝试调用onRestore。
   * @syscap SystemCapability.FileManagement.StorageService.Backup
   * @StageModelOnly
   * @since 12 dynamic
   * @since 23 static
   */
  onRestoreEx(bundleVersion: BundleVersion, restoreInfo: string): string | Promise<string>;

  /**
    * 在调用方查询应用数据时执行，由应用返回自定义备份信息。
    *
    * @returns { string } 应用自定义的备份信息，具体格式和字段由应用自行定义。
    * @syscap SystemCapability.FileManagement.StorageService.Backup
    * @systemapi
    * @StageModelOnly
    * @since 12 dynamic
    * @since 23 static
    */
  getBackupInfo(): string;

  /**
   * 返回应用执行备份或恢复业务的进度信息。
   *
   * @returns { string } 应用自定义进度信息的JSON格式字符串。
   *     <br>**返回值示例**
   *     <br>`{"progressInfo":[{"name":"test","processed":"25","total":"100","isPercentage":"true"}]}`
   *     <br>**字段说明**
   *     <br>推荐应用使用以下字段上报进度。框架不解析或校验这些字段。
   *     示例中，`progressInfo`为数组，每个元素表示一个进度项，包含以下字段。
   *     <br>`name`（string）：进度项名称，示例中为应用名称。
   *     <br>`processed`（string）：已处理的数量，以数字字符串表示。
   *     <br>`total`（string）：需要处理的总量，以数字字符串表示，与`processed`使用相同的计量单位。
   *     <br>`isPercentage`（string，可选）：进度展示方式。取值为`"true"`时按百分比展示，
   *     取值为`"false"`或省略时按数量展示。
   *     <br>示例表示已处理100项中的25项，接收方可展示为25%。
   *     <br>调用`JSON.stringify()`将进度对象转换为字符串后返回。框架将该字符串写入
   *     `processResult.resultInfo`并上报，应用无需自行封装`processResult`。
   *     返回空字符串`''`时，框架停止本次任务中对onProcess的后续调用。
   * @syscap SystemCapability.FileManagement.StorageService.Backup
   * @StageModelOnly
   * @since 12 dynamic
   * @since 23 static
   */
  onProcess(): string;
  
  /**
   * 备份恢复框架安全退出回调，应用可在备份或恢复完成后清理临时文件。
   *
   * @param { int } scenario 当前操作场景，值为1表示备份，值为2表示恢复。
   * @returns { Promise<void> } Promise对象，无返回结果。
   * @syscap SystemCapability.FileManagement.StorageService.Backup
   * @StageModelOnly
   * @since 20 dynamic
   * @since 23 static
   */
  onRelease(scenario: int): Promise<void>;

  /**
   * 在应用备份阶段，调用方获取应用自定义兼容性信息时执行，由应用实现返回。
   *
   * @param { string } extInfo 传递给应用的额外信息，由应用自行处理。
   * @returns { Promise<string> } Promise对象，返回备份过程中应用自定义的兼容性信息。
   * @syscap SystemCapability.FileManagement.StorageService.Backup
   * @systemapi
   * @StageModelOnly
   * @since 20 dynamic
   * @since 23 static
   */
  getBackupCompatibilityInfo(extInfo: string) : Promise<string>;

  /**
   * 在应用恢复阶段，调用方获取应用自定义兼容性信息时执行，由应用实现返回。
   *
   * @param { string } extInfo 传递给应用的额外信息，由应用自行处理。
   * @returns { Promise<string> } Promise对象，返回恢复过程中应用自定义的兼容性信息。
   * @syscap SystemCapability.FileManagement.StorageService.Backup
   * @systemapi
   * @StageModelOnly
   * @since 20 dynamic
   * @since 23 static
   */
  getRestoreCompatibilityInfo(extInfo: string) : Promise<string>;
}

export default BackupExtensionAbility;
