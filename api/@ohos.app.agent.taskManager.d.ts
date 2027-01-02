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
 * @file
 * @kit AbilityKit
 */

/**
 * The **taskManager** module provides APIs for managing the lifecycle of tasks. A task is the
 * attribution unit for the execution of user intents. During the lifetime of a task, all
 * processes attributed to the task are centrally scheduled by the system.
 *
 * @syscap SystemCapability.Ability.AgentRuntime.Core
 * @systemapi
 * @stagemodelonly
 * @since 26.1.0 dynamic&static
 */
declare namespace taskManager {
  /**
   * Task startup configuration.
   *
   * @syscap SystemCapability.Ability.AgentRuntime.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export interface TaskOptions {
    /**
     * Task timeout duration, in seconds. The value ranges from 1 to 86400. The value must be an integer. If this
     * parameter is not transferred, the system parameter is used for the task timeout window. The default value is 600
     * seconds.
     *
     * @syscap SystemCapability.Ability.AgentRuntime.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    timeout?: int;
  }

  /**
   * Starts a task with the specified task ID. The task is activated immediately, and the
   * processes attributed to the task are centrally scheduled by the system. The task remains active
   * until finishTask is called or the task is automatically ended by the system (for example,
   * when the task times out or the creator process exits). If a task with the specified task
   * ID already exists, this promise is rejected.
   *
   * @param { string } taskId - ID of the task, which is used as the attribution key for the
   * processes launched during the task execution. The value must contain 1 to 256 characters.
   * @param { TaskOptions } [taskOptions] - Task start configuration. This parameter is optional. For details about
   *    the field constraints, see TaskOptions.
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 16000301 - Task already exists.
   * @syscap SystemCapability.Ability.AgentRuntime.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function startTask(taskId: string, taskOptions?: TaskOptions): Promise<void>;

  /**
   * Ends the task with the specified task ID. The resource management applied to the processes
   * attributed to the task is revoked, and the scheduling state of the processes is restored.
   * If the task does not exist or has already ended, this promise is rejected.
   *
   * @param { string } taskId - ID of the task.
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 16000302 - Task not found.
   * @syscap SystemCapability.Ability.AgentRuntime.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function finishTask(taskId: string): Promise<void>;

  /**
   * Cancels all ongoing operations attributed to a specified task based on the task ID.(for example, intent execution
   * or CLI calls initiated through insightIntentDriver.execute). * * Transfer cancellation and convergence * * *: The
   * cancellation signal is delivered through the existing cancellation channel of each task. The implementer receives a
   * cancel listener callback(cancellation reason is **USER_CANCELLED**), or observes that isCancelled()
   * /isExecutionCancelled() becomes true, and subsequent operations complete convergence within the grace period of the
   * system. **Task and process boundary**: Invoking this interface does not end the task itself. The task remains alive
   * until finishTask is invoked or the system automatically ends. This interface does not terminate the process that
   * belongs to the task. The process life cycle is still controlled by the finishTask. * * No ongoing task processing *
   * *: If no operation is being performed under the current task, the Promise returned by the interface is directly
   * fulfilled.
   *
   * @param { string } taskId - Task ID.
   * @returns { Promise<void> }Promise object. No result is returned.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 16000302 - Task not found.
   * @syscap SystemCapability.Ability.AgentRuntime.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function cancelTask(taskId: string): Promise<void>;
}

export default taskManager;
