/*
 * Copyright (c) 2025 Huawei Device Co., Ltd.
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
 * @file Base Class for @InsightIntentEntry Intent Execution
 * @kit AbilityKit
 */

import window from './@ohos.window';
import insightIntent from './@ohos.app.ability.insightIntent';
import InsightIntentContext from './@ohos.app.ability.InsightIntentContext';
import UIExtensionContentSession from './@ohos.app.ability.UIExtensionContentSession';
import { InsightIntentExecutionContext } from './@ohos.app.ability.InsightIntentExecutor';

/**
 * The class of insight intent entry executor.
 *
 * @class InsightIntentEntryExecutor<T>
 * @syscap SystemCapability.Ability.AbilityRuntime.Core
 * @stagemodelonly
 * @atomicservice
 * @since 20 dynamic
 * @since 26.0.0 static
 */
declare class InsightIntentEntryExecutor<T> {
  /**
   * The insight intent execute mode.
   *
   * @type { insightIntent.ExecuteMode }
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @atomicservice
   * @since 20 dynamic
   * @since 26.0.0 static
   */
  executeMode: insightIntent.ExecuteMode;

  /**
   * The insight intent context.
   *
   * @type { InsightIntentContext }
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @atomicservice
   * @since 20 dynamic
   * @since 26.0.0 static
   */
  context: InsightIntentContext;

  /**
   * The window stage.
   *
   * @type { ?window.WindowStage }
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @atomicservice
   * @since 20 dynamic
   * @since 26.0.0 static
   */
  windowStage?: window.WindowStage;

  /**
   * The UIExtension content session.
   *
   * @type { ?UIExtensionContentSession }
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @atomicservice
   * @since 20 dynamic
   * @since 26.0.0 static
   */
  uiExtensionSession?: UIExtensionContentSession;

  /**
   * Called when insight intent execute.
   *
   * @returns { Promise<insightIntent.IntentResult<T>> } The result of insight intent execution, support promise.
   * @syscap SystemCapability.Ability.AbilityRuntime.AbilityCore
   * @stagemodelonly
   * @atomicservice
   * @since 20 dynamic
   * @since 26.0.0 static
   */
  onExecute(): Promise<insightIntent.IntentResult<T>>;

  /**
   * Called when the AI entry triggers intent execution. The system starts the bound Ability component, triggers this
   * callback, and carries a per-execution context. Subclasses should override this overload to receive cancellation
   * notifications (caller/user/timeout/system). A cancellation listener should be registered through the context within
   * this execution entry (the closure captures the business context of the current execution).
   *
   * executionContext is a per-execution context rebuilt by the system in the implementer process. It is injected only
   * when the intent declares the cancellable capability (the **cancellable** field of
   * [EntryIntentDecoratorInfo]{@link @ohos.app.ability.InsightIntentDecorator:EntryIntentDecoratorInfo}): declaring the
   * capability brings the intent into the cancellation chain, and its cancellationSignal member reflects the cancellation
   * state of the current execution, whether the cancellation originates from the caller (the
   * [CancellationSignal]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.CancellationSignal} passed
   * through [ExecuteParam.cancellationSignal]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.ExecuteParam.cancellationSignal}
   * of [insightIntentDriver.execute]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.execute}) or from
   * the system (timeout and system-side cancellation still trigger the listener). Future per-execution capabilities
   * (undo, progress reporting, long-running task control, etc.) will be added as new members of the context, keeping this
   * signature stable.
   *
   * Subclasses that do not override this overload fall back to the default implementation of
   * [onExecute]{@link InsightIntentEntryExecutor#onExecute} (the parameterless version); existing code is unaffected and
   * simply does not perceive cancellation. Intents that do not declare the cancellable capability do not inject a
   * context, and the parameterless [onExecute]{@link InsightIntentEntryExecutor#onExecute} entry is invoked directly.
   *
   * @param { InsightIntentExecutionContext } executionContext - Per-execution context rebuilt by the system in the
   *     implementer process. It is injected only when the intent declares the cancellable capability. Register a
   *     cancellation listener through
   *     [setOnCancelListener]{@link @ohos.app.ability.InsightIntentExecutor:InsightIntentCancellationSignal.setOnCancelListener}
   *     to receive cancellation notifications (caller/user/timeout/system); poll
   *     [isCancelled]{@link @ohos.app.ability.InsightIntentExecutor:InsightIntentCancellationSignal.isCancelled} in
   *     synchronous loops.
   * @returns { Promise<insightIntent.IntentResult<T>> } Promise object that returns an
   *     [insightIntent.IntentResult<T>]{@link @ohos.app.ability.insightIntent:insightIntent.IntentResult} object,
   *     representing the intent execution result.
   * @syscap SystemCapability.Ability.AbilityRuntime.AbilityCore
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   * @since 26.1.0 static
   */
  onExecute(executionContext: InsightIntentExecutionContext): Promise<insightIntent.IntentResult<T>>;
}

export default InsightIntentEntryExecutor;