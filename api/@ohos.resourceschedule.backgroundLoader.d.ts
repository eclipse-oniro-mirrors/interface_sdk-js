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
 * @file Application data background loading
 * @kit BackgroundTasksKit
 */


/**
 * The **BackgroundLoader** module provides the APIs for registering, unregistering and querying tasks.
 *  You can use these APIs to register tasks that need to be loaded in the background. The system 
 * schedules and executes these deferred tasks at an appropriate time, subject to the storage space, power consumption.
 *
 * @syscap SystemCapability.ResourceSchedule.WorkScheduler
 * @stagemodelonly
 * @since 26.1.0 dynamic&static
 */
declare namespace backgroundLoader {
  /**
   * Enumerates the stop code, which is used to ON_STOP function.
   *
   * @syscap SystemCapability.ResourceSchedule.WorkScheduler
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export enum StopCode {
    /**
     * Success code.
     *
     * @syscap SystemCapability.ResourceSchedule.WorkScheduler
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    SUCCESS = 0,
    /**
     * System error during task execution.
     *
     * @syscap SystemCapability.ResourceSchedule.WorkScheduler
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    SYSTEM_ERROR = 1,
    /**
     * Perceptible anomalies during task execution.
     *
     * @syscap SystemCapability.ResourceSchedule.WorkScheduler
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    PERCEPTIBLE_ERROR = 2,
    /**
     * Timeout during task execution.
     *
     * @syscap SystemCapability.ResourceSchedule.WorkScheduler
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    TIMEOUT_ERROR = 3,
    /**
     * Anomalies during task execution.
     *
     * @syscap SystemCapability.ResourceSchedule.WorkScheduler
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    EXECUTE_ERROR = 4
  }

  /**
   * Represents the background load task information, which is used to register task.
   *
   * @syscap SystemCapability.ResourceSchedule.WorkScheduler
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export interface TaskInfo {
    /**
     * Ability name in the bundle.
     *
     * @syscap SystemCapability.ResourceSchedule.WorkScheduler
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    abilityName: string;

    /**
     * Id of the background load task.
     *
     * @syscap SystemCapability.ResourceSchedule.WorkScheduler
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    taskId: int;
  }

  /**
   * Represents the background load task stop information, which is used to ON_STOP function.
   *
   * @syscap SystemCapability.ResourceSchedule.WorkScheduler
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export interface TaskStopInfo {
    /**
     * Id of the background load task.
     *
     * @syscap SystemCapability.ResourceSchedule.WorkScheduler
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    taskId: int;

    /**
     * Ability name in the bundle.
     *
     * @syscap SystemCapability.ResourceSchedule.WorkScheduler
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    abilityName: string;

    /**
     * Stop code.
     *
     * @syscap SystemCapability.ResourceSchedule.WorkScheduler
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    stopCode: StopCode;

    /**
     * Stop message.
     *
     * @syscap SystemCapability.ResourceSchedule.WorkScheduler
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    stopMessage: string;
  }

  /**
   * Register background load task.
   *
   * @permission ohos.permission.KEEP_BACKGROUND_RUNNING
   * @param { Taskinfo } taskinfo - The info of background load task.
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 9710001 - Memory operation failed.
   * @throws { BusinessError } 9710002 - Parcel operation failed.
   * @throws { BusinessError } 9710003 - Background loader service operation failed.
   * @throws { BusinessError } 9710004 - Parameter error.
   * @throws { BusinessError } 9710005 - Background load failed.
   * @throws { BusinessError } 9710006 - Background load prohibited.
   * @syscap SystemCapability.ResourceSchedule.WorkScheduler
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function registerTask(taskInfo: TaskInfo): Promise<void>;

  /**
   * Unregister background load task.
   *
   * @permission ohos.permission.KEEP_BACKGROUND_RUNNING
   * @param { Taskinfo } taskinfo - The info of background load task.
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 9710001 - Memory operation failed.
   * @throws { BusinessError } 9710002 - Parcel operation failed.
   * @throws { BusinessError } 9710003 - Background loader service operation failed.
   * @throws { BusinessError } 9710004 - Parameter error.
   * @throws { BusinessError } 9710005 - Background load failed.
   * @throws { BusinessError } 9710006 - Background load prohibited.
   * @syscap SystemCapability.ResourceSchedule.WorkScheduler
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function unregisterTask(taskInfo: TaskInfo): Promise<void>;

  /**
   * Finish background load task.
   *
   * @permission ohos.permission.KEEP_BACKGROUND_RUNNING
   * @param { Taskinfo } taskinfo - The info of background load task.
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 9710001 - Memory operation failed.
   * @throws { BusinessError } 9710002 - Parcel operation failed.
   * @throws { BusinessError } 9710003 - Background loader service operation failed.
   * @throws { BusinessError } 9710004 - Parameter error.
   * @throws { BusinessError } 9710005 - Background load failed.
   * @syscap SystemCapability.ResourceSchedule.WorkScheduler
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function finishTask(taskInfo: TaskInfo): Promise<void>;

  /**
   * Obtains the information of a background load task. This API returns the result via a promise.
   *
   * @permission ohos.permission.KEEP_BACKGROUND_RUNNING
   * @param { int } taskId - Id of the background load task.
   *     <br>The value range is all integers.
   * @returns { Promise<TaskInfo> } Promise used to return the TaskInfo.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 9710001 - Memory operation failed.
   * @throws { BusinessError } 9710002 - Parcel operation failed.
   * @throws { BusinessError } 9710003 - Background loader service operation failed.
   * @throws { BusinessError } 9710004 - Parameter error.
   * @throws { BusinessError } 9710006 - Background load prohibited.
   * @syscap SystemCapability.ResourceSchedule.WorkScheduler
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function getTaskInfo(taskId: int): Promise<TaskInfo>;

  /**
   * Start task method.
   *
   * @syscap SystemCapability.ResourceSchedule.WorkScheduler
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  const ON_START: string;

  /**
   * Stop task method.
   *
   * @syscap SystemCapability.ResourceSchedule.WorkScheduler
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  const ON_STOP: string;
}
export default backgroundLoader;
