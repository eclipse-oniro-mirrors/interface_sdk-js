'use static'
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
 * @file
 * @kit AbilityKit
 */

import insightIntent from './@ohos.app.ability.insightIntent';
import { InsightIntentExecutionContext } from './@ohos.app.ability.InsightIntentExecutor';

/**
 * Enum definition of the paramCategory {@link #LinkIntentParamMapping#paramCategory},
 * paramCategory is an attribute of LinkIntentParamMapping and
 * used in InsightIntentLink {@link #InsightIntentLink}.
 *
 * @syscap SystemCapability.Ability.AbilityRuntime.Core
 * @stagemodelonly
 * @since 26.0.0 static
 */
export declare enum LinkParamCategory {
  /**
   * The parameter will added to the end of link uri.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  LINK = 'link',

  /**
   * The parameter will transferred to the application as parameters of want.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  WANT = 'want'
}

/**
 * Declare interface of LinkIntentParamMapping.
 *
 * @syscap SystemCapability.Ability.AbilityRuntime.Core
 * @stagemodelonly
 * @since 26.0.0 static
 */
export declare interface LinkIntentParamMapping {
  /**
   * The parameter name.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  paramName: string;

  /**
   * The parameter mapping name.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  paramMappingName?: string;

  /**
   * The parameter category.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  paramCategory?: LinkParamCategory;
}
/**
 * Define InsightIntentLink Annotation.
 *
 * @syscap SystemCapability.Ability.AbilityRuntime.Core
 * @stagemodelonly
 * @since 26.0.0 static
 */
export @interface InsightIntentLink {
  /**
   * The intent name.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  intentName: string;

  /**
   * The intent domain.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  domain: string;

  /**
   * The intent version.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  intentVersion: string;

  /**
   * The display name of intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  displayName: string;

  /**
   * The display description of intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  displayDescription: string = '';

  /**
   * The schema of intent, indicates a standard intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  schema: string = '';

  /**
   * The icon of intent, the string type indicates an online resource or a local resource.
   * For example, "$r('app.media.startIcon')".
   * The value of Resource type must be a literal.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  icon: string = '';

  /**
   * The large language model description of intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  llmDescription: string = '';

  /**
   * The search keywords of intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  keywords: string[] = [];

  /**
   * The parameters of intent.
   * The value is the name of a variable of type Record<string, RecordData>.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  parameters: string = '';

  /**
   * The type definition of the result returned by intent call.
   * The value is the name of a variable of type Record<string, RecordData>.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  result: string = '';

  /**
   * Specifies whether the intent can be called by third-party applications.
   * The value true indicates the intent can be called by third-party applications. The value false indicates the
   * intent cannot be called by third-party applications.
   * Default value: false.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 static
   */
  exported: boolean = false;

  /**
   * The uri of a link.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  uri: string;

  /**
   * The parameters mapping of a link.
   * The value is the name of a variable of type LinkIntentParamMapping[].
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  paramMappings: string = '';
}

/**
 * Define InsightIntentPage Annotation.
 *
 * @syscap SystemCapability.Ability.AbilityRuntime.Core
 * @stagemodelonly
 * @since 26.0.0 static
 */
export @interface InsightIntentPage {
  /**
   * The intent name.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  intentName: string;

  /**
   * The intent domain.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  domain: string;

  /**
   * The intent version.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  intentVersion: string;

  /**
   * The display name of intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  displayName: string;

  /**
   * The display description of intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  displayDescription: string = '';

  /**
   * The schema of intent, indicates a standard intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  schema: string = '';

  /**
   * The icon of intent, the string type indicates an online resource or a local resource.
   * For example, "$r('app.media.startIcon')".
   * The value of Resource type must be a literal.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  icon: string = '';

  /**
   * The large language model description of intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  llmDescription: string = '';
  /**
   * The search keywords of intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  keywords: string[] = [];

  /**
   * Optional list of permissions required to invoke this intent.
   * This is for caller-side query/reference only.
   * The system does not enforce these permissions automatically.
   * Permission validation must be implemented on the intent provider (server side).
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.1.0 static
   */
  permissions: string[] = [];

  /**
   * The parameters of intent.
   * The value is the name of a variable of type Record<string, RecordData>.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  parameters: string = '';

  /**
   * The type definition of the result returned by intent call.
   * The value is the name of a variable of type Record<string, RecordData>.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  result: string = '';

  /**
   * Specifies whether the intent can be called by third-party applications.
   * The value true indicates the intent can be called by third-party applications. The value false indicates the
   * intent cannot be called by third-party applications.
   * Default value: false.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 static
   */
  exported: boolean = false;

  /**
   * The uiAbility name bound to the intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  uiAbility: string = '';

  /**
   * The page path bound to the intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  pagePath: string;

  /**
   * The navigation Id bound to the intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  navigationId: string = '';

  /**
   * The navigation destination name bound to the intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  navDestinationName: string = '';
}
/**
 * Define InsightIntentFunction Annotation.
 *
 * @syscap SystemCapability.Ability.AbilityRuntime.Core
 * @stagemodelonly
 * @since 26.0.0 static
 */
export @interface InsightIntentFunction { }

/**
 * Define InsightIntentFunctionMethod Annotation.
 *
 * @syscap SystemCapability.Ability.AbilityRuntime.Core
 * @stagemodelonly
 * @since 26.0.0 static
 */
export @interface InsightIntentFunctionMethod {
  /**
   * The intent name.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  intentName: string;

  /**
   * The intent domain.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  domain: string;

  /**
   * The intent version.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  intentVersion: string;

  /**
   * The display name of intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  displayName: string;

  /**
   * The display description of intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  displayDescription: string = '';

  /**
   * The schema of intent, indicates a standard intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  schema: string = '';
  /**
   * The icon of intent, the string type indicates an online resource or a local resource.
   * For example, "$r('app.media.startIcon')".
   * The value of Resource type must be a literal.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  icon: string = '';

  /**
   * The large language model description of intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  llmDescription: string = '';

  /**
   * The search keywords of intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  keywords: string[] = [];

  /**
   * Optional list of permissions required to invoke this intent.
   * This is for caller-side query/reference only.
   * The system does not enforce these permissions automatically.
   * Permission validation must be implemented on the intent provider (server side).
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.1.0 static
   */
  permissions: string[] = [];

  /**
   * The parameters of intent.
   * The value is the name of a variable of type Record<string, RecordData>.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  parameters: string = '';

  /**
   * The type definition of the result returned by intent call.
   * The value is the name of a variable of type Record<string, RecordData>.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  result: string = '';

  /**
   * Declares whether the current intent supports cancellation.
   * When set to **true**, the intent is connected to the system cancellation mechanism, and can be cancelled by the
   * caller (through the CancellationSignal of insightIntentDriver) or by the system (for example, timeout or resource
   * constraints). Depending on the method signature, the framework provides the following two handling approaches:
   * **Cancellation-aware method**: if the last parameter of the static method is declared as
   * InsightIntentExecutionContext, the toolchain does not include it in the intent parameter schema, and instead
   * automatically injects a context instance at each execution. The developer can listen for cancellation events
   * (register setOnCancelListener) or proactively query the cancellation state (poll isCancelled) through the instance
   * to interrupt the business in a timely manner.
   * **Cancellation-unaware method**: if the context parameter is not declared, the external cancellation request still
   * takes effect (after the cancellation completes, the Promise returned by execute() is rejected with error code
   * 16000139), but the method does not receive any notification and continues to run until it ends (consistent with the
   * parameterless onExecute fallback behavior of entry intents).
   * When set to **false** (default value), the intent does not support cancellation and the framework does not inject a
   * context instance.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.1.0 static
   */
  cancellable: boolean = false;

  /**
   * Specifies whether the intent can be called by third-party applications.
   * The value true indicates the intent can be called by third-party applications. The value false indicates the
   * intent cannot be called by third-party applications.
   * Default value: false.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 static
   */
  exported: boolean = false;
}

/**
 * Execution context injected by the framework into the static method decorated by the
 * InsightIntentFunctionMethod annotation, when the intent declares the cancellable capability (the **cancellable** field
 * of InsightIntentFunctionMethod) and the method declares a trailing parameter. The trailing parameter is not included
 * in the intent parameter schema: the intent parameters align with the parameters preceding it, and the framework
 * injects a context instance at each execution. The parameter should be declared as required
 * (`ctx: InsightIntentExecutionContext`): the toolchain verifies at compile time that the method declares a trailing
 * parameter of exactly this type, and every execution of the intent is guaranteed to inject it (an optional parameter
 * would incorrectly imply that there are executions without injection).
 *
 * This class is the per-execution counterpart of InsightIntentContext (the latter is bound to the executor instance and
 * shared across executions): it exposes per-execution capabilities that the executor instance itself does not expose,
 * especially the cancellation capability, which a static method cannot obtain through any other channel. Converging
 * per-execution capabilities into a single context object keeps the method signature stable: future capabilities (undo,
 * progress reporting, long-running task control, etc.) will be added as new members of this class without changing the
 * signature.
 *
 * @syscap SystemCapability.Ability.AbilityRuntime.Core
 * @stagemodelonly
 * @since 26.1.0 static
 */
export type { InsightIntentExecutionContext } from './@ohos.app.ability.InsightIntentExecutor';

/**
 * Define InsightIntentForm Annotation.
 *
 * @syscap SystemCapability.Ability.AbilityRuntime.Core
 * @stagemodelonly
 * @since 26.0.0 static
 */
export @interface InsightIntentForm {
  /**
   * The intent name.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  intentName: string;

  /**
   * The intent domain.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  domain: string;

  /**
   * The intent version.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  intentVersion: string;

  /**
   * The display name of intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  displayName: string;

  /**
   * The display description of intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  displayDescription: string = '';

  /**
   * The schema of intent, indicates a standard intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  schema: string = '';

  /**
   * The icon of intent, the string type indicates an online resource or a local resource.
   * For example, "$r('app.media.startIcon')".
   * The value of Resource type must be a literal.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  icon: string = '';

  /**
   * The large language model description of intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  llmDescription: string = '';
  /**
   * The search keywords of intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  keywords: string[] = [];

  /**
   * The parameters of intent.
   * The value is the name of a variable of type Record<string, RecordData>.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  parameters: string = '';

  /**
   * The type definition of the result returned by intent call.
   * The value is the name of a variable of type Record<string, RecordData>.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  result: string = '';

  /**
   * Specifies whether the intent can be called by third-party applications.
   * The value true indicates the intent can be called by third-party applications. The value false indicates the
   * intent cannot be called by third-party applications.
   * Default value: false.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 static
   */
  exported: boolean = false;

  /**
   * The form name bound to the intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  formName: string;
}
/**
 * Define InsightIntentEntry Annotation.
 *
 * @syscap SystemCapability.Ability.AbilityRuntime.Core
 * @stagemodelonly
 * @since 26.0.0 static
 */
export @interface InsightIntentEntry {
  /**
   * The intent name.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  intentName: string;

  /**
   * The intent domain.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  domain: string;

  /**
   * The intent version.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  intentVersion: string;

  /**
   * The display name of intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  displayName: string;

  /**
   * The display description of intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  displayDescription: string = '';

  /**
   * The schema of intent, indicates a standard intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  schema: string = '';

  /**
   * The icon of intent, the string type indicates an online resource or a local resource.
   * For example, "$r('app.media.startIcon')".
   * The value of Resource type must be a literal.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  icon: string = '';

  /**
   * The large language model description of intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  llmDescription: string = '';
  /**
   * The search keywords of intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  keywords: string[] = [];

  /**
   * Optional list of permissions required to invoke this intent.
   * This is for caller-side query/reference only.
   * The system does not enforce these permissions automatically.
   * Permission validation must be implemented on the intent provider (server side).
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.1.0 static
   */
  permissions: string[] = [];

  /**
   * The parameters of intent.
   * The value is the name of a variable of type Record<string, RecordData>.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  parameters: string = '';

  /**
   * The type definition of the result returned by intent call.
   * The value is the name of a variable of type Record<string, RecordData>.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  result: string = '';

  /**
   * Specifies whether the intent can be called by third-party applications.
   * The value true indicates the intent can be called by third-party applications. The value false indicates the
   * intent cannot be called by third-party applications.
   * Default value: false.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 static
   */
  exported: boolean = false;

  /**
   * The ability name bound to the intent.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  abilityName: string;

  /**
   * The execute mode of the intent.
   * For UIAbility, the parameter can be set to insightIntent.ExecuteMode.UI_ABILITY_FOREGROUND or
   * insightIntent.ExecuteMode.UI_ABILITY_BACKGROUND or both of them.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  executeMode: insightIntent.ExecuteMode[];

  /**
   * Declares the cancellable capability of the intent. When set to **true**, the intent is brought into the system
   * cancellation chain: the execution of this intent can be cancelled by the caller (through the CancellationSignal of
   * insightIntentDriver) and by the system (timeout and resource constraints), and the subclass onExecute overload with
   * an InsightIntentExecutionContext parameter receives the context at each execution. When set to **false** (default),
   * the execution of this intent cannot be cancelled and the parameterless onExecute entry is invoked directly.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.1.0 static
   */
  cancellable: boolean = false;
}

/**
 * Define InsightIntentEntity Annotation.
 *
 * @syscap SystemCapability.Ability.AbilityRuntime.Core
 * @stagemodelonly
 * @since 26.0.0 static
 */
export @interface InsightIntentEntity {
  /**
   * The entity category.
   *
   * @type { string }
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  entityCategory: string;

  /**
   * The parameters of intent entity.
   * The value is the name of a variable of type Record<string, RecordData>.
   *
   * @type { string }
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  parameters: string = "";

  /**
   * Supported query properties.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  supportedQueryProperties: string[] = [];
}