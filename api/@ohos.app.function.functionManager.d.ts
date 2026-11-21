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
 * @file Function Manager
 * @kit AbilityKit
 */
import Context from './application/Context';
import { FunctionInfo } from './application/FunctionInfo';
import { FunctionHook, InvokeFunctionParam, FunctionResultWrap } from './application/FunctionHook';
import type insightIntentDriver from './@ohos.app.ability.insightIntentDriver';

/**
 * A Function is a business logic unit defined in an application package. It can receive structured data provided by a
 * large model to complete application-defined functions, such as querying real-time weather information or opening a
 * specified application page.
 *
 * This module provides the capability to manage and invoke Functions, including querying available Function
 * information and invoking a specified Function to execute business logic.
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
   * Optional parameters for Function invocation. Contains the application context information for the Function
   * invocation.
   *
   * @syscap SystemCapability.Ability.AgentRuntime.Core
   * @systemapi [since 26.0.0 - 26.0.1]
   * @publicapi [since 26.1.0]
   * @stagemodelonly
   * @since 26.0.0 dynamiconly
   */
  interface InvokeOptions {
    /**
     * Context of the caller.<br>Note: Currently, only
     *     [UIAbilityContext]{@link ./application/UIAbilityContext:UIAbilityContext} is supported.
     * @syscap SystemCapability.Ability.AgentRuntime.Core
     * @systemapi [since 26.0.0 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    context?: Context;

    /**
     * Indicates the unique identifier assigned to a tool call by the agent.
     * The value consists of letters, digits, '_' and '-', with a maximum length of 256.
     *
     * @syscap SystemCapability.Ability.AgentRuntime.Core
     * @systemapi [since 26.0.1 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @stagemodelonly
     * @since 26.0.1 dynamiconly
     */
    toolCallId?: string;

    /**
     * Indicates the session ID of the dialog manager (DM), which uniquely identifies the agent session.
     * The value consists of letters, digits, '_' and '-', with a maximum length of 256.
     *
     * @syscap SystemCapability.Ability.AgentRuntime.Core
     * @systemapi [since 26.0.1 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @stagemodelonly
     * @since 26.0.1 dynamiconly
     */
    dmSessionId?: string;

    /**
     * Indicates the task ID for task attribution. The value must be the task ID specified in
     * [startTask]{@link @ohos.app.agent.taskManager:taskManager#startTask}, which must contain
     * 1 to 256 characters.
     *
     * @syscap SystemCapability.Ability.AgentRuntime.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamiconly
     */
    taskId?: string;

    /**
     * Cancellation signal bound to this Function invocation. An agent can cancel the in-flight invocation through
     * [CancellationSignal.cancel]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.CancellationSignal.cancel}.
     * A signal can be bound to only one in-flight invocation at a time. This takes effect only when the invoked Function
     * is an intent that declares the cancellable capability; passing a signal for a Function that does not declare the
     * capability is a parameter error.
     *
     * @syscap SystemCapability.Ability.AgentRuntime.Core
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamiconly
     */
    cancellationSignal?: insightIntentDriver.CancellationSignal;
  }

  /**
   * Encapsulates the success or failure status of function invocation.
   *
   * @syscap SystemCapability.Ability.AgentRuntime.Core
   * @systemapi [since 26.0.0 - 26.0.1]
   * @publicapi [since 26.1.0]
   * @stagemodelonly
   * @since 26.0.0 dynamiconly
   */
  interface InvokeResult {
    /**
     * Indicates whether the invocation was successful (at business logic level).
     * true: Invocation succeeded, {@link InvokeResult.data } contains the returned data.
     * false: Invocation failed, {@link InvokeResult.errorCode } and {@link InvokeResult.errorMsg } contain error information.
     *
     * @syscap SystemCapability.Ability.AgentRuntime.Core
     * @systemapi [since 26.0.0 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    success: boolean;

    /**
     * The returned data on success. The type can be any JSON value.
     * Only present when {@link InvokeResult.success } is true.
     *
     * @syscap SystemCapability.Ability.AgentRuntime.Core
     * @systemapi [since 26.0.0 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    data?: any;

    /**
     * The error code on failure (numeric).
     * Only present when {@link InvokeResult.success } is false.
     *
     * @syscap SystemCapability.Ability.AgentRuntime.Core
     * @systemapi [since 26.0.0 - 26.0.1]
     * @publicapi [since 26.1.0]
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    errorCode?: number;

    /**
     * The error description on failure.
     * Only present when {@link InvokeResult.success } is false.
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
   * Query all available functions.
   *
   * @permission ohos.permission.ACCESS_FUNCTION
   * @returns { Promise<Array<FunctionInfo>> } The promise used to return available functions.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 35600050 - System Error. 1. Connect to system service failed;
   *     2. System service failed to communicate with dependency module.
   * @syscap SystemCapability.Ability.AgentRuntime.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamiconly
   */
  function queryFunctions(): Promise<Array<FunctionInfo>>;

  /**
   * Query public functions. Third-party applications can query public functions
   * through this API after being granted the required permission via ACL.
   *
   * @permission ohos.permission.ACCESS_PUBLIC_FUNCTION
   * @returns { Promise<Array<FunctionInfo>> } The promise used to return the list of public functions.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 35600050 - System Error. 1. Connect to system service failed;
   *     2. System service failed to communicate with dependency module.
   * @syscap SystemCapability.Ability.AgentRuntime.Core
   * @stagemodelonly
   * @since 26.1.0 dynamiconly
   */
  function queryPublicFunctions(): Promise<Array<FunctionInfo>>;

  /**
   * Invoke a function by functionNamespace and functionName.
   *
   * @permission ohos.permission.ACCESS_FUNCTION
   * @param { string } functionNamespace - The namespace of the target function.
   * @param { string } functionName - The name of the target function.
   * @param { Record<string, Object> } args - The input arguments for the function.
   * @param { InvokeOptions } [options] - The options for this invocation.
   * @returns { Promise<InvokeResult> } The promise used to return the result of function invocation.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 35600050 - System Error. 1. Connect to system service failed;
   *     2. System service failed to communicate with dependency module.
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
   * Invoke a public function by functionNamespace and functionName. Third-party
   * applications can invoke public functions through this API after being granted
   * the required permission via ACL.
   *
   * @permission ohos.permission.ACCESS_PUBLIC_FUNCTION
   * @param { string } functionNamespace - The namespace of the target function.
   * @param { string } functionName - The name of the target function.
   * @param { Record<string, Object> } args - The input arguments of the function.
   * @param { InvokeOptions } [options] - The invocation options of the function. Default value: see the default
   *     values of the specific attributes in {@link InvokeOptions}.
   * @returns { Promise<InvokeResult> } The promise used to return the function execution result {@link InvokeResult}.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 35600050 - System Error. 1. Connect to system service failed;
   *     2. System service failed to communicate with dependency module.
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
   * Register a function hook for intercepting function invocation.
   * Only one function hook can be registered at a time; registering again while one
   * is already active will fail. This API is only available in developer mode.
   * To update a registered hook, call unregisterFunctionHook first, then register again.
   * The hook object must implement at least one of the optional methods in FunctionHook.
   *
   * @permission ohos.permission.REGISTER_AGENT_HOOK
   * @param { FunctionHook } hook - The hook object implementing the FunctionHook interface.
   *     The hook object must implement at least one of the optional methods.
   * @returns { Promise<void> } Promise that returns no value.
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
   * Unregister the previously registered function hook.
   * The hook object must be the same as the one passed to registerFunctionHook.
   * If no hook is registered, the call will fail with an error.
   *
   * @permission ohos.permission.REGISTER_AGENT_HOOK
   * @param { FunctionHook } hook - The hook object to unregister.
   * @returns { Promise<void> } Promise that returns no value.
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