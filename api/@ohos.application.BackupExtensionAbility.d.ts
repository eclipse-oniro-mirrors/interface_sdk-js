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
 * @file Backup and Restore Extension Capability
 * @kit CoreFileKit
 */
import type BackupExtensionContext from './@ohos.file.BackupExtensionContext';

/**
 * Describe bundle version
 *
 * @interface BundleVersion
 * @syscap SystemCapability.FileManagement.StorageService.Backup
 * @StageModelOnly
 * @since 10 dynamic
 * @since 23 static
 */
export interface BundleVersion {
  /**
   * Indicates bundle's version code.
   *
   * @type { long }
   * @syscap SystemCapability.FileManagement.StorageService.Backup
   * @stagemodelonly
   * @since 10 dynamic
   * @since 23 static
   */
  code: long;

  /**
   * Indicates bundle's version name.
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
 * Class to be override for backup extension ability.
 *
 * @syscap SystemCapability.FileManagement.StorageService.Backup
 * @StageModelOnly
 * @since 10 dynamic
 * @since 23 static
 */
declare class BackupExtensionAbility {
  /**
   * Indicates backup extension ability context.
   *
   * @type { ExtensionContext }
   * @syscap SystemCapability.FileManagement.StorageService.Backup
   * @StageModelOnly
   * @since 11
   */
    /**
   * Indicates backup extension ability context.
   *
   * @type { BackupExtensionContext }
   * @syscap SystemCapability.FileManagement.StorageService.Backup
   * @StageModelOnly
   * @since 12 dynamic
   * @since 23 static
   */
  context: BackupExtensionContext;

  /**
   * Callback to be called when the backup procedure is started.
   * Developer could override this method to build files to be backup.
   *
   * @syscap SystemCapability.FileManagement.StorageService.Backup
   * @StageModelOnly
   * @since 10 dynamic
   * @since 23 static
   */
  onBackup(): void;

  /**
   * Callback to be called when the backup procedure is started.
   * Developer could override this method to restore.
   *
   * @param { string } backupInfo BackupInfo to be backup, the param is a JSON string,
   * it is an array, each array element includes detail and type now.
   * @returns { string | Promise<string> } The custom backup result as a JSON string or a Promise that resolves
   *     to that string.
   *     <br>**Example return value**
   *     <br>`{"resultInfo": [{"type": "ErrorInfo", "errorCode": 0, "errorInfo": ""}]}`
   *     <br>**Fields**
   *     <br>Each element of the `resultInfo` array represents one result. The framework identifies the result by its
   *     `type` field. An `ErrorInfo` result reports the outcome of the application’s operation and has three fields:
   *     <br>`type` (string): Result type. The value `"ErrorInfo"` is case-sensitive.
   *     <br>`errorCode` (number): Application-specific status code.
   *     <br>`errorInfo` (string): Error description.
   *     <br>In this example, an `errorCode` of `0` and an empty `errorInfo` indicate success. A nonzero code alone
   *     does not cause the framework to treat the callback as failed.
   *     <br>Use `JSON.stringify()` to serialize the top-level object. Return `'{}'` if there is nothing to report.
   *     If you return an empty string (`''`), the framework attempts to call `onBackup`.
   * @syscap SystemCapability.FileManagement.StorageService.Backup
   * @StageModelOnly
   * @since 12 dynamic
   * @since 23 static
   */
  onBackupEx(backupInfo: string): string | Promise<string>;

  /**
   * Callback to be called when the restore procedure is started.
   * Developer could override this method to restore from copies for various bundle versions.
   *
   * @param { BundleVersion } bundleVersion Bundle version to be restore.
   * @syscap SystemCapability.FileManagement.StorageService.Backup
   * @StageModelOnly
   * @since 10 dynamic
   * @since 23 static
   */
  onRestore(bundleVersion: BundleVersion): void;

  /**
   * Callback to be called when the restore procedure is started.
   * Developer could override this method to restore.
   *
   * @param { BundleVersion } bundleVersion Bundle version to be restore.
   * @param { string } restoreInfo RestoreInfo to be restore, the param is a JSON string,
   * it is an array, each array element includes detail and type now.
   * @returns { string | Promise<string> } The custom restore result as a JSON string or a Promise that resolves
   *     to that string.
   *     <br>**Example return value**
   *     <br>`{"resultInfo": [{"type": "ErrorInfo", "errorCode": 0, "errorInfo": ""}]}`
   *     <br>**Fields**
   *     <br>Each element of the `resultInfo` array represents one result. The framework identifies the result by its
   *     `type` field. An `ErrorInfo` result reports the outcome of the application’s operation and has three fields:
   *     <br>`type` (string): Result type. The value `"ErrorInfo"` is case-sensitive.
   *     <br>`errorCode` (number): Application-specific status code.
   *     <br>`errorInfo` (string): Error description.
   *     <br>In this example, an `errorCode` of `0` and an empty `errorInfo` indicate success. A nonzero code alone
   *     does not cause the framework to treat the callback as failed.
   *     <br>Use `JSON.stringify()` to serialize the top-level object. Return `'{}'` if there is nothing to report.
   *     If you return an empty string (`''`), the framework attempts to call `onRestore`.
   * @syscap SystemCapability.FileManagement.StorageService.Backup
   * @StageModelOnly
   * @since 12 dynamic
   * @since 23 static
   */
  onRestoreEx(bundleVersion: BundleVersion, restoreInfo: string): string | Promise<string>;

  /**
    * Callback to be called when getting application backupInfo.
    * Developer could override this method to provide the backupInfo.
    *
    * @returns { string } Return the backup application's info.
    * @syscap SystemCapability.FileManagement.StorageService.Backup
    * @systemapi
    * @StageModelOnly
    * @since 12 dynamic
    * @since 23 static
    */
  getBackupInfo(): string;

  /**
   * Callback to be called when getting backup/restore process info.
   * Developer could override this method to provide the backup/restore process info.
   *
   * @returns { string } Application progress as a JSON string.
   *     <br>**Example return value**
   *     <br>`{"progressInfo":[{"name":"test","processed":"25","total":"100","isPercentage":"true"}]}`
   *     <br>**Fields**
   *     <br>The following fields are recommended for progress reports. The framework does not parse or validate them.
   *     Each element of the `progressInfo` array represents one progress item.
   *     <br>`name` (string): Name of the progress item. This example uses the application name.
   *     <br>`processed` (string): Number of units processed, expressed as a numeric string.
   *     <br>`total` (string): Total number of units to process, expressed as a numeric string in the same unit as
   *     `processed`.
   *     <br>`isPercentage` (string, optional): Use `"true"` to display a percentage. Use `"false"` or omit this field
   *     to display counts.
   *     <br>In this example, the application has processed 25 of 100 items. The recipient can display 25%.
   *     <br>Use `JSON.stringify()` to serialize the progress object. The framework places the returned string in
   *     `processResult.resultInfo`. The application does not need to construct `processResult`.
   *     If you return an empty string (`''`), the framework stops calling `onProcess` for the current task.
   * @syscap SystemCapability.FileManagement.StorageService.Backup
   * @StageModelOnly
   * @since 12 dynamic
   * @since 23 static
   */
  onProcess(): string;
  
  /**
   * Callback to be called before extension ability exits.
   * Developer could override this method to clean abnormal data.
   *
   * @param { int } scenario - The value 1 indicates backup and the value 2 indicates restoration.
   * @returns { Promise<void> } the promise returned by the function
   * @syscap SystemCapability.FileManagement.StorageService.Backup
   * @StageModelOnly
   * @since 20 dynamic
   * @since 23 static
   */
  onRelease(scenario: int): Promise<void>;

  /**
   * Callback to be called when getting application backup compatibilityInfo.
   * Developer could override this method to provide the backup compatibilityInfo.
   *
   * @param { string } extInfo Information about the capabilities of the peer.
   * @returns { Promise<string> } Return backup compatibilityInfo, support promise.
   * @syscap SystemCapability.FileManagement.StorageService.Backup
   * @systemapi
   * @StageModelOnly
   * @since 20 dynamic
   * @since 23 static
   */
  getBackupCompatibilityInfo(extInfo: string) : Promise<string>;

  /**
   * Callback to be called when getting application restore compatibilityInfo.
   * Developer could override this method to provide the restore compatibilityInfo.
   *
   * @param { string } extInfo Information about the capabilities of the peer.
   * @returns { Promise<string> } Return restore compatibilityInfo, support promise.
   * @syscap SystemCapability.FileManagement.StorageService.Backup
   * @systemapi
   * @StageModelOnly
   * @since 20 dynamic
   * @since 23 static
   */
  getRestoreCompatibilityInfo(extInfo: string) : Promise<string>;
}

export default BackupExtensionAbility;
