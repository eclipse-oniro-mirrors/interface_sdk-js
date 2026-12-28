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
 * @file 应用数据后台加载
 * @kit BackgroundTasksKit
 */


/**
 * 后台预取接口
 *
 * @syscap SystemCapability.ResourceSchedule.WorkScheduler
 * @stagemodelonly
 * @since 26.1.0 dynamic&static
 */
declare namespace backgroundLoader {
  /**
   * 枚举停止代码， 用于ON_STOP函数。
   *
   * @syscap SystemCapability.ResourceSchedule.WorkScheduler
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export enum StopCode {
    /**
     * 执行成功码。
     *
     * @syscap SystemCapability.ResourceSchedule.WorkScheduler
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    SUCCESS = 0,
    /**
     * 任务执行中发生系统错误。
     *
     * @syscap SystemCapability.ResourceSchedule.WorkScheduler
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    SYSTEM_ERROR = 1,
    /**
     * 任务执行中发生可感知任务错误
     *
     * @syscap SystemCapability.ResourceSchedule.WorkScheduler
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    PERCEPTIBLE_ERROR = 2,
    /**
     * 任务执行超时。
     *
     * @syscap SystemCapability.ResourceSchedule.WorkScheduler
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    TIMEOUT_ERROR = 3,
    /**
     * 执行任务异常。
     *
     * @syscap SystemCapability.ResourceSchedule.WorkScheduler
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    EXECUTE_ERROR = 4
  }

  /**
   * 后台加载任务信息
   *
   * @syscap SystemCapability.ResourceSchedule.WorkScheduler
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export interface TaskInfo {
    /**
     * 组件名称
     *
     * @syscap SystemCapability.ResourceSchedule.WorkScheduler
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    abilityName: string;

    /**
     * 任务id
     * 取值范围为全体整数。
     *
     * @syscap SystemCapability.ResourceSchedule.WorkScheduler
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    taskId: int;
  }

  /**
   * 停止任务的信息。
   *
   * @syscap SystemCapability.ResourceSchedule.WorkScheduler
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export interface TaskStopInfo {
    /**
     * 任务id。
     * 取值范围为全体整数。
     *
     * @syscap SystemCapability.ResourceSchedule.WorkScheduler
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    taskId: int;

    /**
     * 组件名称
     *
     * @syscap SystemCapability.ResourceSchedule.WorkScheduler
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    abilityName: string;

    /**
     * 停止码
     *
     * @syscap SystemCapability.ResourceSchedule.WorkScheduler
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    stopCode: StopCode;

    /**
     * 停止信息。
     *
     * @syscap SystemCapability.ResourceSchedule.WorkScheduler
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    stopMessage: string;
  }

  /**
   * 注册后台加载任务。
   * 使用 callee.on(ON_START)来接收系统侧触发的启动任务
   *
   * @permission ohos.permission.KEEP_BACKGROUND_RUNNING
   * @param { Taskinfo } taskinfo - 后台加载任务信息
   * @returns { Promise<void> } Promise对象，无返回结果。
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
   * 取消注册后台加载任务。
   *
   * @permission ohos.permission.KEEP_BACKGROUND_RUNNING
   * @param { Taskinfo } taskinfo - 后台加载任务信息
   * @returns { Promise<void> } Promise对象，无返回结果。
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
   * 结束后台加载任务。
   *
   * @permission ohos.permission.KEEP_BACKGROUND_RUNNING
   * @param { Taskinfo } taskinfo - 后台加载任务信息
   * @returns { Promise<void> } Promise对象，无返回结果。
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
   * 获取后台预取任务信息。
   *
   * @permission ohos.permission.KEEP_BACKGROUND_RUNNING
   * @param { int } taskId - 后台加载任务id。
   *     <br>取值范围为全体整数。
   * @returns { Promise<TaskInfo> } Promise对象，返回后台加载任务信息。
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
   * 监听任务启动的方法
   *
   * @syscap SystemCapability.ResourceSchedule.WorkScheduler
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  const ON_START: string;

  /**
   * 监听任务结束的方法
   *
   * @syscap SystemCapability.ResourceSchedule.WorkScheduler
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  const ON_STOP: string;
}
export default backgroundLoader;
