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
 * **taskManager**模块提供任务生命周期管理接口。任务是用户意图执行的归因单元。在任务存活期间，
 * 所有归因至该任务的进程均由系统统一调度。
 *
 * @syscap SystemCapability.Ability.AgentRuntime.Core
 * @systemapi
 * @stagemodelonly
 * @since 26.1.0 dynamic&static
 */
declare namespace taskManager {
  /**
   * 任务启动配置。
   *
   * @syscap SystemCapability.Ability.AgentRuntime.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export interface TaskOptions {
    /**
     * 任务超时时长，单位秒。取值范围为 [1, 86400]，取值限定为整数。
     * 不传入时，任务超时窗口取系统参数（默认600秒）。
     *
     * @syscap SystemCapability.Ability.AgentRuntime.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    timeout?: int;
  }

  /**
   * 以指定任务ID启动任务。任务立即激活，归因到该任务的进程由系统统一调度。
   * 任务持续存活，直至调用finishTask或系统自动结束（如任务超时、创建者进程退出）。
   * 若指定任务ID的任务已存在，该promise被拒绝。
   *
   * @param { string } taskId - 任务ID，作为任务执行期间所拉起进程的归因主键。长度范围为 1~256 个字符。
   * @param { TaskOptions } [taskOptions] - 任务启动配置，可选，字段约束见TaskOptions。
   * @returns { Promise<void> } Promise对象，无返回结果。
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 16000301 - Task already exists.
   * @syscap SystemCapability.Ability.AgentRuntime.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function startTask(taskId: string, taskOptions?: TaskOptions): Promise<void>;

  /**
   * 以指定任务ID结束任务。撤销对归因到该任务的进程施加的资源管控，恢复进程的调度状态。
   * 任务不存在或已结束时，该promise被拒绝。
   *
   * @param { string } taskId - 任务ID。
   * @returns { Promise<void> } Promise对象，无返回结果。
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 16000302 - Task not found.
   * @syscap SystemCapability.Ability.AgentRuntime.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function finishTask(taskId: string): Promise<void>;

  /**
   * 根据指定的任务ID，取消归因于该任务的所有执行中操作（例如通过insightIntentDriver.execute发起的意图执行或CLI调用）。
   * **取消传递与收敛**：取消信号会通过各执行任务既有的取消通道下发。实现方会收到取消监听器回调（取消原因为**USER_CANCELLED**），
   * 或观察到isCancelled()/isExecutionCancelled()变为true，随后执行操作会在系统宽限期内完成收敛。
   * **任务与进程边界**：调用本接口不会结束任务本身，任务将持续存活直至调用finishTask或由系统自动结束；本接口也不会终止归因于该
   * 任务的进程，进程生命周期仍由finishTask负责管控。
   * **无在途任务处理**：若当前任务下没有正在执行的操作，接口返回的Promise会直接兑现。
   *
   * @param { string } taskId - 任务 ID。
   * @returns { Promise<void> } Promise对象，无返回结果。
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
