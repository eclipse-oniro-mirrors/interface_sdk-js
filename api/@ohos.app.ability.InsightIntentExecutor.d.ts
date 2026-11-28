/*
 * Copyright (c) 2023 Huawei Device Co., Ltd.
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
 * @overview This file provides the base class for intent implementation that the insight intent framework exposes to
 * the application side. After the system (intent invocation entry, AI entry, or another application) initiates a call by
 * intent name, the framework starts the corresponding component of the application and invokes the implementation method
 * during the component lifecycle. The application completes the business logic and returns the execution result. This
 * module handles the link in which intents are received and executed by the application.
 * @file Base Class for Intent Execution
 * @kit AbilityKit
 */

import type window from './@ohos.window';
import type insightIntent from './@ohos.app.ability.insightIntent';
import type InsightIntentContext from './@ohos.app.ability.InsightIntentContext';
import type UIExtensionContentSession from './@ohos.app.ability.UIExtensionContentSession';
/*** if arkts static */
import { RecordData } from './@ohos.base';
/*** endif */

/**
 * The module provides the base class for intent execution. You can use this module to interface with the
 * [InsightIntent framework](docroot://application-models/insight-intent-overview.md) on the device side and implement
 * intent service logic through [configuration files](docroot://application-models/insight-intent-config-development.md)
 * .
 * In addition to developing intents via configuration files, intents can also be developed using decorators. For API
 * version 20 and later, you are advised to
 * [develop intents using decorators](docroot://application-models/insight-intent-decorator-development.md).
 *
 * @syscap SystemCapability.Ability.AbilityRuntime.Core
 * @stagemodelonly
 * @atomicservice
 * @since 11 dynamic
 * @since 23 static
 */
declare class InsightIntentExecutor {
  /**
   * Context for intent execution.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @atomicservice
   * @since 11 dynamic
   * @since 23 static
   */
  context: InsightIntentContext;

  /**
   * Called during the UIAbility lifecycle when the [UIAbility]{@link @ohos.app.ability.UIAbility} that the intent
   * execution depends on is started in the foreground. Both synchronous calls and asynchronous calls using Promise are
   * supported.
   *
   * - If the UIAbility is cold started, the UIAbility lifecycle callbacks are triggered in the following sequence
   * during intent execution: [onCreate]{@link @ohos.app.ability.UIAbility:UIAbility#onCreate},
   * [onWindowStageCreate]{@link @ohos.app.ability.UIAbility:UIAbility#onWindowStageCreate},
   * onExecuteInUIAbilityForegroundMode, and [onForeground]{@link @ohos.app.ability.UIAbility:UIAbility#onForeground}.
   * - If the UIAbility is hot started in the background, the UIAbility lifecycle callbacks are triggered in the
   * following sequence during intent execution: [onNewWant]{@link @ohos.app.ability.UIAbility:UIAbility#onNewWant},
   * onExecuteInUIAbilityForegroundMode, and [onForeground]{@link @ohos.app.ability.UIAbility:UIAbility#onForeground}.
   * - If the UIAbility is hot started in the foreground, the UIAbility lifecycle callbacks are triggered in the
   * following sequence during intent execution: onExecuteInUIAbilityForegroundMode.
   *
   * @param { string } name - Intent name.
   * @param { Record<string, Object> } param - Intent parameter, which is the data passed from the system entry point to the
   *     application for this intent execution.
   * @param { window.WindowStage } pageLoader - WindowStage instance, which is the same as the WindowStage instance in the
   *     [onWindowStageCreate]{@link @ohos.app.ability.UIAbility:UIAbility#onWindowStageCreate} API and can be used to load
   *     the page for intent execution.
   * @returns { insightIntent.ExecuteResult | Promise<insightIntent.ExecuteResult> } Intent execution result or a Promise
   *     object containing the intent execution result, representing the data returned to the system entry point from this
   *     intent execution.
   * @syscap SystemCapability.Ability.AbilityRuntime.AbilityCore
   * @stagemodelonly
   * @atomicservice
   * @since 11 dynamic
   */
  onExecuteInUIAbilityForegroundMode(name: string, param: Record<string, Object>, pageLoader: window.WindowStage):
    insightIntent.ExecuteResult | Promise<insightIntent.ExecuteResult>;

  /**
   * Called during the UIAbility lifecycle when the [UIAbility]{@link @ohos.app.ability.UIAbility} that the intent
   * execution depends on is started in the foreground. Both synchronous calls and asynchronous calls using Promise are
   * supported.
   *
   * - If the UIAbility is cold started, the UIAbility lifecycle callbacks are triggered in the following sequence
   * during intent execution: [onCreate]{@link @ohos.app.ability.UIAbility:UIAbility#onCreate},
   * [onWindowStageCreate]{@link @ohos.app.ability.UIAbility:UIAbility#onWindowStageCreate},
   * onExecuteInUIAbilityForegroundMode, and [onForeground]{@link @ohos.app.ability.UIAbility:UIAbility#onForeground}.
   * - If the UIAbility is hot started in the background, the UIAbility lifecycle callbacks are triggered in the
   * following sequence during intent execution: [onNewWant]{@link @ohos.app.ability.UIAbility:UIAbility#onNewWant},
   * onExecuteInUIAbilityForegroundMode, and [onForeground]{@link @ohos.app.ability.UIAbility:UIAbility#onForeground}.
   * - If the UIAbility is hot started in the foreground, the UIAbility lifecycle callbacks are triggered in the
   * following sequence during intent execution: onExecuteInUIAbilityForegroundMode.
   *
   * @param { string } name - InsightIntent name.
   * @param { Record<string, RecordData> } param - 	InsightIntent call parameter.
   * @param { window.WindowStage } pageLoader - Page loader.
   * @returns { insightIntent.ExecuteResult | Promise<insightIntent.ExecuteResult> } Intent execution result or a Promise
   *     object containing the intent execution result, representing the data returned to the system entry point from this
   *     intent execution.
   * @syscap SystemCapability.Ability.AbilityRuntime.AbilityCore
   * @stagemodelonly
   * @since 23 static
   */
  onExecuteInUIAbilityForegroundMode(name: string, param: Record<string, RecordData>, pageLoader: window.WindowStage):
    insightIntent.ExecuteResult | Promise<insightIntent.ExecuteResult>;

  /**
   * Called during the UIAbility lifecycle when the [UIAbility]{@link @ohos.app.ability.UIAbility} that the intent
   * execution depends on is started in the foreground, and carries a per-execution context. Both synchronous calls and
   * asynchronous calls using Promise are supported. The implementer should register a cancellation listener through the
   * context within this execution entry (the closure captures the business context of the current execution).
   *
   * executionContext is a per-execution context rebuilt by the system in the implementer process. It is injected only
   * when the intent declares the cancellable capability (the **cancellable** field of a configuration-file intent, or
   * the **cancellable** field of
   * [EntryIntentDecoratorInfo]{@link @ohos.app.ability.InsightIntentDecorator:EntryIntentDecoratorInfo} /
   * [FunctionIntentDecoratorInfo]{@link @ohos.app.ability.InsightIntentDecorator:FunctionIntentDecoratorInfo} of a
   * decorator intent): declaring the capability brings the intent into the cancellation chain, and its
   * cancellationSignal member reflects the cancellation state of the current execution, whether the cancellation
   * originates from the caller (the
   * [CancellationSignal]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.CancellationSignal} passed
   * through [ExecuteParam.cancellationSignal]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.ExecuteParam.cancellationSignal}
   * of [insightIntentDriver.execute]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.execute}) or from
   * the system (timeout and system-side cancellation still trigger the listener). Future per-execution capabilities
   * (undo, progress reporting, long-running task control, etc.) will be added as new members of the context, keeping
   * this signature stable.
   *
   * @param { string } name - Intent name.
   * @param { Record<string, Object> } param - Intent parameter, which is the data passed from the system entry point to
   *     the application for this intent execution.
   * @param { window.WindowStage } pageLoader - WindowStage instance, which is the same as the WindowStage instance in the
   *     [onWindowStageCreate]{@link @ohos.app.ability.UIAbility:UIAbility#onWindowStageCreate} API and can be used to load
   *     the page for intent execution.
   * @param { InsightIntentExecutionContext } executionContext - Per-execution context rebuilt by the system in the
   *     implementer process. It is injected only when the intent declares the cancellable capability. Register a
   *     cancellation listener through [setOnCancelListener]{@link InsightIntentCancellationSignal.setOnCancelListener} to
   *     receive cancellation notifications (caller/user/timeout/system); poll
   *     [isCancelled]{@link InsightIntentCancellationSignal.isCancelled} in synchronous loops.
   * @returns { insightIntent.ExecuteResult | Promise<insightIntent.ExecuteResult> } Intent execution result or a Promise
   *     object containing the intent execution result, representing the data returned to the system entry point from this
   *     intent execution.
   * @syscap SystemCapability.Ability.AbilityRuntime.AbilityCore
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  onExecuteInUIAbilityForegroundMode(name: string, param: Record<string, Object>, pageLoader: window.WindowStage,
    executionContext: InsightIntentExecutionContext):
    insightIntent.ExecuteResult | Promise<insightIntent.ExecuteResult>;

  /**
   * Called during the UIAbility lifecycle when the [UIAbility]{@link @ohos.app.ability.UIAbility} that the intent
   * execution depends on is started in the foreground, and carries a per-execution context. Both synchronous calls and
   * asynchronous calls using Promise are supported. The implementer should register a cancellation listener through the
   * context within this execution entry (the closure captures the business context of the current execution).
   *
   * executionContext is a per-execution context rebuilt by the system in the implementer process. It is injected only
   * when the intent declares the cancellable capability (the **cancellable** field of a configuration-file intent, or
   * the **cancellable** field of
   * [EntryIntentDecoratorInfo]{@link @ohos.app.ability.InsightIntentDecorator:EntryIntentDecoratorInfo} /
   * [FunctionIntentDecoratorInfo]{@link @ohos.app.ability.InsightIntentDecorator:FunctionIntentDecoratorInfo} of a
   * decorator intent): declaring the capability brings the intent into the cancellation chain, and its
   * cancellationSignal member reflects the cancellation state of the current execution, whether the cancellation
   * originates from the caller (the
   * [CancellationSignal]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.CancellationSignal} passed
   * through [ExecuteParam.cancellationSignal]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.ExecuteParam.cancellationSignal}
   * of [insightIntentDriver.execute]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.execute}) or from
   * the system (timeout and system-side cancellation still trigger the listener). Future per-execution capabilities
   * (undo, progress reporting, long-running task control, etc.) will be added as new members of the context, keeping
   * this signature stable.
   *
   * @param { string } name - InsightIntent name.
   * @param { Record<string, RecordData> } param - InsightIntent call parameter.
   * @param { window.WindowStage } pageLoader - Page loader.
   * @param { InsightIntentExecutionContext } executionContext - Per-execution context rebuilt by the system in the
   *     implementer process. It is injected only when the intent declares the cancellable capability. Register a
   *     cancellation listener through [setOnCancelListener]{@link InsightIntentCancellationSignal.setOnCancelListener} to
   *     receive cancellation notifications (caller/user/timeout/system); poll
   *     [isCancelled]{@link InsightIntentCancellationSignal.isCancelled} in synchronous loops.
   * @returns { insightIntent.ExecuteResult | Promise<insightIntent.ExecuteResult> } Intent execution result or a Promise
   *     object containing the intent execution result, representing the data returned to the system entry point from this
   *     intent execution.
   * @syscap SystemCapability.Ability.AbilityRuntime.AbilityCore
   * @stagemodelonly
   * @since 26.1.0 static
   */
  onExecuteInUIAbilityForegroundMode(name: string, param: Record<string, RecordData>, pageLoader: window.WindowStage,
    executionContext: InsightIntentExecutionContext):
    insightIntent.ExecuteResult | Promise<insightIntent.ExecuteResult>;

  /**
   * Called during the UIAbility lifecycle when the [UIAbility]{@link @ohos.app.ability.UIAbility} that the intent
   * execution depends on is started in the background. Both synchronous calls and asynchronous calls using Promise are
   * supported.
   *
   * - If the UIAbility is cold started, the UIAbility lifecycle callbacks are triggered in the following sequence
   * during intent execution: [onCreate]{@link @ohos.app.ability.UIAbility:UIAbility#onCreate},
   * onExecuteInUIAbilityBackgroundMode, and [onBackground]{@link @ohos.app.ability.UIAbility:UIAbility#onBackground}.
   * - If the UIAbility is hot started, the UIAbility lifecycle callbacks are triggered in the following sequence during
   *  intent execution: onExecuteInUIAbilityBackgroundMode.
   *
   * @param { string } name - Intent name.
   * @param { Record<string, Object> } param - Intent parameter, which is the data passed from the system entry point to the
   *     application for this intent execution.
   * @returns { insightIntent.ExecuteResult | Promise<insightIntent.ExecuteResult> } Intent execution result or a Promise
   *     object containing the intent execution result, representing the data returned to the system entry point from this
   *     intent execution.
   * @syscap SystemCapability.Ability.AbilityRuntime.AbilityCore
   * @stagemodelonly
   * @atomicservice
   * @since 11 dynamic
   */
  onExecuteInUIAbilityBackgroundMode(name: string, param: Record<string, Object>):
    insightIntent.ExecuteResult | Promise<insightIntent.ExecuteResult>;

  /**
   * Called during the UIAbility lifecycle when the [UIAbility]{@link @ohos.app.ability.UIAbility} that the intent
   * execution depends on is started in the background. Both synchronous calls and asynchronous calls using Promise are
   * supported.
   *
   * - If the UIAbility is cold started, the UIAbility lifecycle callbacks are triggered in the following sequence
   * during intent execution: [onCreate]{@link @ohos.app.ability.UIAbility:UIAbility#onCreate},
   * onExecuteInUIAbilityBackgroundMode, and [onBackground]{@link @ohos.app.ability.UIAbility:UIAbility#onBackground}.
   * - If the UIAbility is hot started, the UIAbility lifecycle callbacks are triggered in the following sequence during
   *  intent execution: onExecuteInUIAbilityBackgroundMode.
   *
   * @param { string } name - InsightIntent name.
   * @param { Record<string, RecordData> } param - InsightIntent call parameter.
   * @returns { insightIntent.ExecuteResult | Promise<insightIntent.ExecuteResult> } Intent execution result or a Promise
   *     object containing the intent execution result, representing the data returned to the system entry point from this
   *     intent execution.
   * @syscap SystemCapability.Ability.AbilityRuntime.AbilityCore
   * @stagemodelonly
   * @since 23 static
   */
  onExecuteInUIAbilityBackgroundMode(name: string, param: Record<string, RecordData>):
    insightIntent.ExecuteResult | Promise<insightIntent.ExecuteResult>;

  /**
   * Called during the UIAbility lifecycle when the [UIAbility]{@link @ohos.app.ability.UIAbility} that the intent
   * execution depends on is started in the background, and carries a per-execution context. Both synchronous calls and
   * asynchronous calls using Promise are supported. The implementer should register a cancellation listener through the
   * context within this execution entry (the closure captures the business context of the current execution). If the
   * cleanup must be completed asynchronously, start a cleanup task within the listener and return the result through
   * [insightIntentProvider.sendExecuteResult]{@link @ohos.app.ability.insightIntentProvider:insightIntentProvider.sendExecuteResult}.
   *
   * executionContext is a per-execution context rebuilt by the system in the implementer process. It is injected only
   * when the intent declares the cancellable capability (the **cancellable** field of a configuration-file intent, or
   * the **cancellable** field of
   * [EntryIntentDecoratorInfo]{@link @ohos.app.ability.InsightIntentDecorator:EntryIntentDecoratorInfo} /
   * [FunctionIntentDecoratorInfo]{@link @ohos.app.ability.InsightIntentDecorator:FunctionIntentDecoratorInfo} of a
   * decorator intent): declaring the capability brings the intent into the cancellation chain, and its
   * cancellationSignal member reflects the cancellation state of the current execution, whether the cancellation
   * originates from the caller (the
   * [CancellationSignal]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.CancellationSignal} passed
   * through [ExecuteParam.cancellationSignal]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.ExecuteParam.cancellationSignal}
   * of [insightIntentDriver.execute]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.execute}) or from
   * the system (timeout and system-side cancellation still trigger the listener). Future per-execution capabilities
   * (undo, progress reporting, long-running task control, etc.) will be added as new members of the context, keeping
   * this signature stable.
   *
   * @param { string } name - Intent name.
   * @param { Record<string, Object> } param - Intent parameter, which is the data passed from the system entry point to
   *     the application for this intent execution.
   * @param { InsightIntentExecutionContext } executionContext - Per-execution context rebuilt by the system in the
   *     implementer process. It is injected only when the intent declares the cancellable capability. Register a
   *     cancellation listener through [setOnCancelListener]{@link InsightIntentCancellationSignal.setOnCancelListener} to
   *     receive cancellation notifications (caller/user/timeout/system); poll
   *     [isCancelled]{@link InsightIntentCancellationSignal.isCancelled} in synchronous loops.
   * @returns { insightIntent.ExecuteResult | Promise<insightIntent.ExecuteResult> } Intent execution result or a Promise
   *     object containing the intent execution result, representing the data returned to the system entry point from this
   *     intent execution.
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  onExecuteInUIAbilityBackgroundMode(name: string, param: Record<string, Object>,
    executionContext: InsightIntentExecutionContext):
    insightIntent.ExecuteResult | Promise<insightIntent.ExecuteResult>;

  /**
   * Called during the UIAbility lifecycle when the [UIAbility]{@link @ohos.app.ability.UIAbility} that the intent
   * execution depends on is started in the background, and carries a per-execution context. Both synchronous calls and
   * asynchronous calls using Promise are supported. The implementer should register a cancellation listener through the
   * context within this execution entry (the closure captures the business context of the current execution). If the
   * cleanup must be completed asynchronously, start a cleanup task within the listener and return the result through
   * [insightIntentProvider.sendExecuteResult]{@link @ohos.app.ability.insightIntentProvider:insightIntentProvider.sendExecuteResult}.
   *
   * executionContext is a per-execution context rebuilt by the system in the implementer process. It is injected only
   * when the intent declares the cancellable capability (the **cancellable** field of a configuration-file intent, or
   * the **cancellable** field of
   * [EntryIntentDecoratorInfo]{@link @ohos.app.ability.InsightIntentDecorator:EntryIntentDecoratorInfo} /
   * [FunctionIntentDecoratorInfo]{@link @ohos.app.ability.InsightIntentDecorator:FunctionIntentDecoratorInfo} of a
   * decorator intent): declaring the capability brings the intent into the cancellation chain, and its
   * cancellationSignal member reflects the cancellation state of the current execution, whether the cancellation
   * originates from the caller (the
   * [CancellationSignal]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.CancellationSignal} passed
   * through [ExecuteParam.cancellationSignal]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.ExecuteParam.cancellationSignal}
   * of [insightIntentDriver.execute]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.execute}) or from
   * the system (timeout and system-side cancellation still trigger the listener). Future per-execution capabilities
   * (undo, progress reporting, long-running task control, etc.) will be added as new members of the context, keeping
   * this signature stable.
   *
   * @param { string } name - InsightIntent name.
   * @param { Record<string, RecordData> } param - InsightIntent call parameter.
   * @param { InsightIntentExecutionContext } executionContext - Per-execution context rebuilt by the system in the
   *     implementer process. It is injected only when the intent declares the cancellable capability. Register a
   *     cancellation listener through [setOnCancelListener]{@link InsightIntentCancellationSignal.setOnCancelListener} to
   *     receive cancellation notifications (caller/user/timeout/system); poll
   *     [isCancelled]{@link InsightIntentCancellationSignal.isCancelled} in synchronous loops.
   * @returns { insightIntent.ExecuteResult | Promise<insightIntent.ExecuteResult> } Intent execution result or a Promise
   *     object containing the intent execution result, representing the data returned to the system entry point from this
   *     intent execution.
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.1.0 static
   */
  onExecuteInUIAbilityBackgroundMode(name: string, param: Record<string, RecordData>,
    executionContext: InsightIntentExecutionContext):
    insightIntent.ExecuteResult | Promise<insightIntent.ExecuteResult>;

  /**
   * Called during the UIExtensionAbility lifecycle when the
   * [UIExtensionAbility]{@link @ohos.app.ability.UIExtensionAbility:UIExtensionAbility} that the intent execution
   * depends on is started. Both synchronous calls and asynchronous calls using Promise are supported.
   *
   * - The UIExtensionAbility lifecycle callbacks are triggered in the following sequence during intent execution:
   * [onCreate]{@link @ohos.app.ability.UIExtensionAbility:UIExtensionAbility#onCreate},
   * [onSessionCreate]{@link @ohos.app.ability.UIExtensionAbility:UIExtensionAbility#onSessionCreate},
   * onExecuteInUIExtensionAbility, and
   * [onForeground]{@link @ohos.app.ability.UIExtensionAbility:UIExtensionAbility#onForeground}.
   *
   * @param { string } name - Intent name.
   * @param { Record<string, Object> } param - Intent parameter, which is the data passed from the system entry point to the
   *     application for this intent execution.
   * @param { UIExtensionContentSession } pageLoader - UIExtensionContentSession instance, which is the same as the
   *     UIExtensionContentSession instance in the
   *     [onSessionCreate]{@link @ohos.app.ability.UIExtensionAbility:UIExtensionAbility#onSessionCreate} API and can be used
   *     to load the page for intent execution.
   * @returns { insightIntent.ExecuteResult | Promise<insightIntent.ExecuteResult> } Intent execution result or a Promise
   *     object containing the intent execution result, representing the data returned to the system entry point from this
   *     intent execution.
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 11 dynamic
   */
  onExecuteInUIExtensionAbility(name: string, param: Record<string, Object>, pageLoader: UIExtensionContentSession):
    insightIntent.ExecuteResult | Promise<insightIntent.ExecuteResult>;

  /**
   * Called during the UIExtensionAbility lifecycle when the
   * [UIExtensionAbility]{@link @ohos.app.ability.UIExtensionAbility:UIExtensionAbility} that the intent execution
   * depends on is started. Both synchronous calls and asynchronous calls using Promise are supported.
   *
   * - The UIExtensionAbility lifecycle callbacks are triggered in the following sequence during intent execution:
   * [onCreate]{@link @ohos.app.ability.UIExtensionAbility:UIExtensionAbility#onCreate},
   * [onSessionCreate]{@link @ohos.app.ability.UIExtensionAbility:UIExtensionAbility#onSessionCreate},
   * onExecuteInUIExtensionAbility, and
   * [onForeground]{@link @ohos.app.ability.UIExtensionAbility:UIExtensionAbility#onForeground}.
   *
   * @param { string } name - InsightIntent name.
   * @param { Record<string, RecordData> } param - InsightIntent call parameter.
   * @param { UIExtensionContentSession } pageLoader - Page loader.
   * @returns { insightIntent.ExecuteResult | Promise<insightIntent.ExecuteResult> } Intent execution result or a Promise
   *     object containing the intent execution result, representing the data returned to the system entry point from this
   *     intent execution.
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 23 static
   */
  onExecuteInUIExtensionAbility(name: string, param: Record<string, RecordData>, pageLoader: UIExtensionContentSession):
    insightIntent.ExecuteResult | Promise<insightIntent.ExecuteResult>;

  /**
   * Called during the ServiceExtensionAbility lifecycle when the ServiceExtensionAbility that the intent execution
   * depends on is started. Both synchronous calls and asynchronous calls using Promise are supported.
   *
   * - The ServiceExtensionAbility lifecycle callbacks are triggered in the following sequence during intent execution:
   * **onCreate**, **onRequest**, and **onExecuteInServiceExtensionAbility**.
   *
   * @param { string } name - Intent name.
   * @param { Record<string, Object> } param - Intent parameter, which is the data passed from the system entry point to the
   *     application for this intent execution.
   * @returns { insightIntent.ExecuteResult | Promise<insightIntent.ExecuteResult> } Intent execution result or a Promise
   *     object containing the intent execution result, representing the data returned to the system entry point from this
   *     intent execution.
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 11 dynamic
   */
  onExecuteInServiceExtensionAbility(name: string, param: Record<string, Object>):
    insightIntent.ExecuteResult | Promise<insightIntent.ExecuteResult>;

  /**
   * Called during the ServiceExtensionAbility lifecycle when the ServiceExtensionAbility that the intent execution
   * depends on is started. Both synchronous calls and asynchronous calls using Promise are supported.
   *
   * - The ServiceExtensionAbility lifecycle callbacks are triggered in the following sequence during intent execution:
   * **onCreate**, **onRequest**, and **onExecuteInServiceExtensionAbility**.
   *
   * @param { string } name - InsightIntent name.
   * @param { Record<string, RecordData> } param - InsightIntent call parameter.
   * @returns { insightIntent.ExecuteResult | Promise<insightIntent.ExecuteResult> } Intent execution result or a Promise
   *     object containing the intent execution result, representing the data returned to the system entry point from this
   *     intent execution.
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 23 static
   */
  onExecuteInServiceExtensionAbility(name: string, param: Record<string, RecordData>):
    insightIntent.ExecuteResult | Promise<insightIntent.ExecuteResult>;

  /**
   * Called during the ServiceExtensionAbility lifecycle when the ServiceExtensionAbility that the intent execution
   * depends on is started, and carries a per-execution context. Both synchronous calls and asynchronous calls using
   * Promise are supported. The implementer should register a cancellation listener through the context within this
   * execution entry (the closure captures the business context of the current execution).
   *
   * executionContext is a per-execution context rebuilt by the system in the implementer process. It is injected only
   * when the intent declares the cancellable capability (the **cancellable** field of a configuration-file intent, or
   * the **cancellable** field of
   * [EntryIntentDecoratorInfo]{@link @ohos.app.ability.InsightIntentDecorator:EntryIntentDecoratorInfo} /
   * [FunctionIntentDecoratorInfo]{@link @ohos.app.ability.InsightIntentDecorator:FunctionIntentDecoratorInfo} of a
   * decorator intent): declaring the capability brings the intent into the cancellation chain, and its
   * cancellationSignal member reflects the cancellation state of the current execution, whether the cancellation
   * originates from the caller (the
   * [CancellationSignal]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.CancellationSignal} passed
   * through [ExecuteParam.cancellationSignal]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.ExecuteParam.cancellationSignal}
   * of [insightIntentDriver.execute]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.execute}) or from
   * the system (timeout and system-side cancellation still trigger the listener). Future per-execution capabilities
   * (undo, progress reporting, long-running task control, etc.) will be added as new members of the context, keeping
   * this signature stable.
   *
   * @param { string } name - Intent name.
   * @param { Record<string, Object> } param - Intent parameter, which is the data passed from the system entry point to
   *     the application for this intent execution.
   * @param { InsightIntentExecutionContext } executionContext - Per-execution context rebuilt by the system in the
   *     implementer process. It is injected only when the intent declares the cancellable capability. Register a
   *     cancellation listener through [setOnCancelListener]{@link InsightIntentCancellationSignal.setOnCancelListener} to
   *     receive cancellation notifications (caller/user/timeout/system); poll
   *     [isCancelled]{@link InsightIntentCancellationSignal.isCancelled} in synchronous loops.
   * @returns { insightIntent.ExecuteResult | Promise<insightIntent.ExecuteResult> } Intent execution result or a Promise
   *     object containing the intent execution result, representing the data returned to the system entry point from this
   *     intent execution.
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.1.0 dynamic
   */
  onExecuteInServiceExtensionAbility(name: string, param: Record<string, Object>,
    executionContext: InsightIntentExecutionContext):
    insightIntent.ExecuteResult | Promise<insightIntent.ExecuteResult>;

  /**
   * Called during the ServiceExtensionAbility lifecycle when the ServiceExtensionAbility that the intent execution
   * depends on is started, and carries a per-execution context. Both synchronous calls and asynchronous calls using
   * Promise are supported. The implementer should register a cancellation listener through the context within this
   * execution entry (the closure captures the business context of the current execution).
   *
   * executionContext is a per-execution context rebuilt by the system in the implementer process. It is injected only
   * when the intent declares the cancellable capability (the **cancellable** field of a configuration-file intent, or
   * the **cancellable** field of
   * [EntryIntentDecoratorInfo]{@link @ohos.app.ability.InsightIntentDecorator:EntryIntentDecoratorInfo} /
   * [FunctionIntentDecoratorInfo]{@link @ohos.app.ability.InsightIntentDecorator:FunctionIntentDecoratorInfo} of a
   * decorator intent): declaring the capability brings the intent into the cancellation chain, and its
   * cancellationSignal member reflects the cancellation state of the current execution, whether the cancellation
   * originates from the caller (the
   * [CancellationSignal]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.CancellationSignal} passed
   * through [ExecuteParam.cancellationSignal]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.ExecuteParam.cancellationSignal}
   * of [insightIntentDriver.execute]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.execute}) or from
   * the system (timeout and system-side cancellation still trigger the listener). Future per-execution capabilities
   * (undo, progress reporting, long-running task control, etc.) will be added as new members of the context, keeping
   * this signature stable.
   *
   * @param { string } name - InsightIntent name.
   * @param { Record<string, RecordData> } param - InsightIntent call parameter.
   * @param { InsightIntentExecutionContext } executionContext - Per-execution context rebuilt by the system in the
   *     implementer process. It is injected only when the intent declares the cancellable capability. Register a
   *     cancellation listener through [setOnCancelListener]{@link InsightIntentCancellationSignal.setOnCancelListener} to
   *     receive cancellation notifications (caller/user/timeout/system); poll
   *     [isCancelled]{@link InsightIntentCancellationSignal.isCancelled} in synchronous loops.
   * @returns { insightIntent.ExecuteResult | Promise<insightIntent.ExecuteResult> } Intent execution result or a Promise
   *     object containing the intent execution result, representing the data returned to the system entry point from this
   *     intent execution.
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.1.0 static
   */
  onExecuteInServiceExtensionAbility(name: string, param: Record<string, RecordData>,
    executionContext: InsightIntentExecutionContext):
    insightIntent.ExecuteResult | Promise<insightIntent.ExecuteResult>;
}

/**
 * Cancellation signal proxy rebuilt by the system in the implementer process and passed to the execution entry
 * (onExecuteXXX) of [InsightIntentExecutor]{@link InsightIntentExecutor}. It is available only for intents that declare
 * the cancellable capability; in the execution of such an intent, the cancellationSignal member reflects the cancellation
 * state of the current execution, whether the cancellation originates from the caller (the
 * [CancellationSignal]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.CancellationSignal} passed
 * through [ExecuteParam.cancellationSignal]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.ExecuteParam.cancellationSignal}
 * of [insightIntentDriver.execute]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.execute}) or from
 * the system (timeout and resource constraints). The implementer registers the cancellation listener in place within the
 * execution entry: the closure captures the business context of the current execution, so there is no need to build a
 * per-execution table on the executor instance.
 *
 * - If the cancellation arrives before setOnCancelListener is registered, the listener is invoked immediately upon
 *   registration (an early cancellation is not lost).
 * - The listener remains registered during the current execution and is unregistered by the framework when the execution
 *   converges.
 * - The listener returns void. If the cleanup must be completed asynchronously, start a cleanup task within the listener
 *   and return the result through
 *   [insightIntentProvider.sendExecuteResult]{@link @ohos.app.ability.insightIntentProvider:insightIntentProvider.sendExecuteResult}
 *   (subject to the system grace period).
 *
 * @syscap SystemCapability.Ability.AbilityRuntime.Core
 * @stagemodelonly
 * @atomicservice
 * @since 26.1.0 dynamic&static
 */
declare class InsightIntentCancellationSignal {
  /**
   * Checks whether the current execution has been cancelled. The flag is set by the system-side cancellation chain. Poll
   * this method in synchronous loops where the listener cannot be delivered in time.
   *
   * @returns { boolean } True if the current execution has been cancelled or a cancellation request has been received.
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic&static
   */
  isCancelled(): boolean;

  /**
   * Registers a cancellation listener for the current execution. This should be done within the onExecuteXXX execution
   * entry: the closure captures the business context of the current execution (order ID, task handle, etc.).
   *
   * If the cancellation arrives before this call, the listener is invoked immediately upon registration. The listener
   * remains registered until the execution converges.
   *
   * @param { CancelListenerCallback } listener - Cancellation listener. **reason** is used for differentiated cleanup
   *     (for example, USER_CANCELLED rolls back unfinished work and SYSTEM releases occupied resources).
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic&static
   */
  setOnCancelListener(listener: insightIntent.CancelListenerCallback): void;
}

/**
 * Per-execution context injected by the framework into the execution entry (onExecuteXXX) of
 * [InsightIntentExecutor]{@link InsightIntentExecutor} and
 * [InsightIntentEntryExecutor]{@link @ohos.app.ability.InsightIntentEntryExecutor:InsightIntentEntryExecutor}, and into
 * the static method decorated by
 * [@InsightIntentFunctionMethod]{@link @ohos.app.ability.InsightIntentDecorator:InsightIntentFunctionMethod} when the
 * intent declares the cancellable capability and the method declares a trailing parameter. The context is created only for
 * cancellable executions: intents that do not declare the capability never receive a context, and declaring the
 * capability is the only switch that enables the entire per-execution capability chain. Converging per-execution
 * capabilities into a single context object keeps the execution entry signature stable: future capabilities (undo,
 * progress reporting, long-running task control, etc.) will be added as new members of this class, rather than as new
 * trailing parameters or new onExecuteXXX overloads.
 *
 * This class is the per-execution counterpart of
 * [InsightIntentContext]{@link @ohos.app.ability.InsightIntentContext:InsightIntentContext} (the latter is bound to the
 * executor instance and shared across executions): it exposes per-execution capabilities that the executor instance
 * itself does not expose, especially the cancellation capability.
 *
 * @syscap SystemCapability.Ability.AbilityRuntime.Core
 * @stagemodelonly
 * @atomicservice
 * @since 26.1.0 dynamic&static
 */
declare class InsightIntentExecutionContext {
  /**
   * Cancellation signal proxy rebuilt by the system in the implementer process. Register a cancellation listener through
   * [setOnCancelListener]{@link InsightIntentCancellationSignal.setOnCancelListener} to receive cancellation
   * notifications (caller/user/timeout/system); poll
   * [isCancelled]{@link InsightIntentCancellationSignal.isCancelled} in synchronous loops.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic&static
   */
  readonly cancellationSignal: InsightIntentCancellationSignal;
}

export default InsightIntentExecutor;
export { InsightIntentCancellationSignal };
export { InsightIntentExecutionContext };