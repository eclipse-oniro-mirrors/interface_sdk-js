/*
 * Copyright (c) 2026 Huawei Device Co., Ltd.
 * Licensed under the Apache License, Version 2.0 (the "License"),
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
 * @file Function管理
 * @kit AbilityKit
 */
import Context from './application/Context';
import { FunctionInfo } from './application/FunctionInfo';
import { FunctionHook, InvokeFunctionParam, FunctionResultWrap } from './application/FunctionHook';
import type insightIntentDriver from './@ohos.app.ability.insightIntentDriver';

/**
 * Function是定义在应用包中的一个业务逻辑单元，可以接收大模型提供的结构化数据来完成应用定义的功能，例如查询实时天气信息、打开指定应用页面等。
 *
 * 本模块提供Function的管理和调用能力，可以查询可用的Function信息、调用指定的Function执行业务逻辑。
 *
 * @namespace functionManager
 * @syscap SystemCapability.Ability.AgentRuntime.Core
 * @systemapi [since 26.0.0 - 26.0.1]
 * @publicapi [since 26.1.0]
 * @stagemodelonly
 * @since 26.0.0 dynamiconly
 */
declare namespace functionManager {

  /**
   * Function调用的可选参数。包含Function调用时的应用上下文信息。
   *
   * @syscap SystemCapability.Ability.AgentRuntime.Core
   * @systemapi [since 26.0.0 - 26.0.1]
   * @publicapi [since 26.1.0]
   * @stagemodelonly
   * @since 26.0.0 dynamiconly
   */
  interface InvokeOptions {
    /**
     * 执行Function调用时的应用上下文信息。<br>说明：目前仅支持[UIAbilityContext]{@link ./application/UIAbilityContext:UIAbilityContext}。
     * @syscap SystemCapability.Ability.AgentRuntime.Core
     * @systemapi [since 26.0.0 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    context?: Context;

    /**
     * 工具调用的唯一标识，由Agent分配。取值由字母、数字、'_'和'-'组成，最大长度为256。
     *
     * @syscap SystemCapability.Ability.AgentRuntime.Core
     * @systemapi [since 26.0.1 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @stagemodelonly
     * @since 26.0.1 dynamiconly
     */
    toolCallId?: string;

    /**
     * 对话管理（DM）会话标识，唯一标识一次Agent会话。取值由字母、数字、'_'和'-'组成，最大长度为256。
     *
     * @syscap SystemCapability.Ability.AgentRuntime.Core
     * @systemapi [since 26.0.1 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @stagemodelonly
     * @since 26.0.1 dynamiconly
     */
    dmSessionId?: string;

    /**
     * 表示任务ID，用于任务归因。取值须为[startTask]{@link @ohos.app.agent.taskManager:taskManager#startTask}中指定的任务ID，长度范围为 1~256 个字符。
     *
     * @syscap SystemCapability.Ability.AgentRuntime.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamiconly
     */
    taskId?: string;

    /**
     * 绑定到本次Function调用的取消信号。Agent可通过
     * [CancellationSignal.cancel]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.CancellationSignal.cancel}
     * 取消在途的调用。同一信号同一时间只能绑定一个在途调用。
     * 仅当被调用的Function是声明了可取消能力的意图时才生效；
     * 对未声明该能力的Function传入信号为参数错误。
     *
     * @syscap SystemCapability.Ability.AgentRuntime.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamiconly
     */
    cancellationSignal?: insightIntentDriver.CancellationSignal;
  }

  /**
   * Function调用的结果。包含Function调用成功时返回的数据，调用失败时的错误码和错误信息。
   *
   * @syscap SystemCapability.Ability.AgentRuntime.Core
   * @systemapi [since 26.0.0 - 26.0.1]
   * @publicapi [since 26.1.0]
   * @stagemodelonly
   * @since 26.0.0 dynamiconly
   */
  interface InvokeResult {
    /**
     * 调用是否成功（业务逻辑层面）。true：调用成功，data字段包含返回数据；false：调用失败，errorCode和errorMsg字段包含错误信息。
     *
     * @syscap SystemCapability.Ability.AgentRuntime.Core
     * @systemapi [since 26.0.0 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    success: boolean;

    /**
     * 调用成功时返回的数据，类型可以为任意JSON值。仅在success为true时有值。默认值：undefined。
     *
     * @syscap SystemCapability.Ability.AgentRuntime.Core
     * @systemapi [since 26.0.0 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    data?: any;

    /**
     * 调用失败时的错误码。仅在success为false时有值。默认值：undefined。
     *
     * @syscap SystemCapability.Ability.AgentRuntime.Core
     * @systemapi [since 26.0.0 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    errorCode?: number;

    /**
     * 调用失败时的错误描述。仅在success为false时有值。默认值：undefined。
     *
     * @syscap SystemCapability.Ability.AgentRuntime.Core
     * @systemapi [since 26.0.0 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    errorMsg?: string;
  }


  /**
   * 查询所有可用的Function信息，使用Promise异步回调。
   *
   * @permission ohos.permission.ACCESS_FUNCTION
   * @returns { Promise<Array<FunctionInfo>> } Promise对象，返回可用Function的信息列表，包含命名空间、名称、版本、描述、输入输出模式等。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 35600050 - System Error. 1. Connect to system service failed;
   *     2.System service failed to communicate with dependency module.
   * @syscap SystemCapability.Ability.AgentRuntime.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamiconly
   */
  function queryFunctions(): Promise<Array<FunctionInfo>>;

  /**
   * 查询公开函数（Function），使用Promise异步回调。
   * 三方应用通过ACL授权获取权限后可调用此接口查询公开函数（Function）。
   *
   * @permission ohos.permission.ACCESS_PUBLIC_FUNCTION
   * @returns { Promise<Array<FunctionInfo>> } Promise对象，返回公开函数信息列表。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 35600050 - System Error. 1. Connect to system service failed;
   *     2.System service failed to communicate with dependency module.
   * @syscap SystemCapability.Ability.AgentRuntime.Core
   * @stagemodelonly
   * @since 26.1.0 dynamiconly
   */
  function queryPublicFunctions(): Promise<Array<FunctionInfo>>;

  /**
   * 根据Function命名空间和Function名称调用指定的Function，使用Promise异步回调。
   *
   * @permission ohos.permission.ACCESS_FUNCTION
   * @param { string } functionNamespace - 目标Function的命名空间，与functionName共同确定唯一的Function。
   * @param { string } functionName - 目标Function的名称，与functionNamespace共同确定唯一的Function。
   * @param { Record<string, Object> } args - 符合Function提供方定义格式的输入参数。
   * @param { InvokeOptions } [options] - Function调用的可选参数。默认值：详见{@link InvokeOptions}的具体属性默认值。
   * @returns { Promise<InvokeResult> } Promise对象。返回Function调用的结果。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 35600050 - System Error. 1. Connect to system service failed;
   *     2.System service failed to communicate with dependency module.
   * @throws { BusinessError } 35600060 - The function does not exist.
   * @throws { BusinessError } 35600061 - The function execute failed.
   * @throws { BusinessError } 35600062 - The function execute timeout.
   * @throws { BusinessError } 35600063 - The function invocation was cancelled through
   *     InvokeOptions.cancellationSignal.
   * @syscap SystemCapability.Ability.AgentRuntime.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamiconly
   */
  function invokeFunction(functionNamespace: string, functionName: string,
    args: Record<string, Object>, options?: InvokeOptions): Promise<InvokeResult>;

  /**
   * 根据函数命名空间和函数名称调用公开函数（Function），使用Promise异步回调。
   * 三方应用通过ACL授权获取权限后可调用此接口执行公开函数（Function）。
   *
   * @permission ohos.permission.ACCESS_PUBLIC_FUNCTION
   * @param { string } functionNamespace - 目标函数的命名空间。
   * @param { string } functionName - 目标函数的名称。
   * @param { Record<string, Object> } args - 函数的输入参数。
   * @param { InvokeOptions } [options] - 函数的调用选项。默认值：详见{@link InvokeOptions}的具体属性默认值。
   * @returns { Promise<InvokeResult> } Promise对象，返回函数执行结果{@link InvokeResult}。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 35600050 - System Error. 1. Connect to system service failed;
   *     2.System service failed to communicate with dependency module.
   * @throws { BusinessError } 35600060 - The function does not exist.
   * @throws { BusinessError } 35600061 - The function execute failed.
   * @throws { BusinessError } 35600062 - The function execute timeout.
   * @syscap SystemCapability.Ability.AgentRuntime.Core
   * @stagemodelonly
   * @since 26.1.0 dynamiconly
   */
  function invokePublicFunction(functionNamespace: string, functionName: string,
    args: Record<string, Object>, options?: InvokeOptions): Promise<InvokeResult>;

  /**
   * 注册Function Hook，用于拦截Function调用。
   * 同一时间只能注册一个Function Hook；若已存在已注册的Hook，再次注册将失败。本接口仅在开发者模式下可用。
   * 如需更新已注册的Hook，请先调用unregisterFunctionHook取消注册，再重新注册。
   * Hook对象必须实现FunctionHook中至少一个可选方法。
   *
   * @permission ohos.permission.REGISTER_AGENT_HOOK
   * @param { FunctionHook } hook - 实现FunctionHook接口的Hook对象。该对象必须实现至少一个可选方法。
   * @returns { Promise<void> } Promise对象，无返回值。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 35600034 - The device is not in developer mode.
   * @throws { BusinessError } 35600035 - A hook is already registered; unregister it first.
   * @throws { BusinessError } 35600050 - System Error. 1. Connect to system service failed;
   *     2.System service failed to communicate with dependency module.
   * @syscap SystemCapability.Ability.AgentRuntime.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.0.1 dynamiconly
   */
  function registerFunctionHook(hook: FunctionHook): Promise<void>;

  /**
   * 取消注册之前注册的Function Hook。
   * Hook对象必须与传递给registerFunctionHook的对象相同。若未注册Hook，调用将失败并抛出错误。
   *
   * @permission ohos.permission.REGISTER_AGENT_HOOK
   * @param { FunctionHook } hook - 待取消注册的Hook对象。
   * @returns { Promise<void> } Promise对象，无返回值。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 35600036 - No hook is registered; nothing to unregister.
   * @throws { BusinessError } 35600050 - System Error. 1. Connect to system service failed;
   *     2.System service failed to communicate with dependency module.
   * @syscap SystemCapability.Ability.AgentRuntime.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.0.1 dynamiconly
   */
  function unregisterFunctionHook(hook: FunctionHook): Promise<void>;
}

export default functionManager;

export type { FunctionHook, InvokeFunctionParam, FunctionResultWrap };
