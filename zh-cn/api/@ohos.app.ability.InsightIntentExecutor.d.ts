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
 * @overview 本文件是意图框架（Insight Intent Framework）提供给应用侧的意图实现基类。系统（意图调用入口/AI 入口/其他应用）按意图
 * 名发起调用后，框架负责拉起应用对应组件，并在组件生命周期中回调实现的方法，由应用完成业务逻辑并回传执行结果。该模块解决的是意图被
 * 应用承接并执行这一环。
 * @file 意图执行基类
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
 * 本模块提供意图执行基类，开发者通过本模块对接端侧[意图框架](docroot://application-models/insight-intent-overview.md)，
 * [通过配置文件开发意图][configuration files](docroot://application-models/insight-intent-config-development.md)实现意图的业务逻辑。
 * 
 * 除了可以通过配置文件开发意图，还可以通过装饰器开发意图。对于API version 20及以后的版本，推荐使用
 * [通过装饰器开发意图](docroot://application-models/insight-intent-decorator-development.md)。
 *
 * @syscap SystemCapability.Ability.AbilityRuntime.Core
 * @stagemodelonly
 * @atomicservice
 * @since 11 dynamic
 * @since 23 static
 */
declare class InsightIntentExecutor {
  /**
   * 意图执行上下文。
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @atomicservice
   * @since 11 dynamic
   * @since 23 static
   */
  context: InsightIntentContext;

  /**
   * 当意图执行依赖[UIAbility]{@link @ohos.app.ability.UIAbility}组件前台启动时，会在UIAbility组件生命周期执行中触发本意图执行接口。支持同步返回和使用Promise异步返回。
   * 
   * - 若UIAbility组件冷启动，意图执行时UIAbility组件生命周期触发顺序：[onCreate]{@link @ohos.app.ability.UIAbility:UIAbility#onCreate}、
   * [onWindowStageCreate]{@link @ohos.app.ability.UIAbility:UIAbility#onWindowStageCreate}、
   * onExecuteInUIAbilityForegroundMode、[onForeground]{@link @ohos.app.ability.UIAbility:UIAbility#onForeground}。
   * - 若UIAbility组件热启动，且启动时UIAbility组件处于后台，意图执行时UIAbility组件生命周期触发顺序：
   * [onNewWant]{@link @ohos.app.ability.UIAbility:UIAbility#onNewWant}、onExecuteInUIAbilityForegroundMode、
   * [onForeground]{@link @ohos.app.ability.UIAbility:UIAbility#onForeground}。
   * - 若UIAbility组件热启动，且启动时UIAbility组件处于前台，意图执行时UIAbility组件生命周期触发顺序：onExecuteInUIAbilityForegroundMode。
   *
   * @param { string } name - 意图名称。
   * @param { Record<string, Object> } param - 意图参数，表示本次意图执行由系统入口传递给应用的数据。
   * @param { window.WindowStage } pageLoader - 表示windowStage实例对象，和
   *     [onWindowStageCreate]{@link @ohos.app.ability.UIAbility:UIAbility#onWindowStageCreate}接口的windowStage实例是同一个，可用于加载意图执行
   *     的页面。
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
   * 当意图执行依赖[UIAbility]{@link @ohos.app.ability.UIAbility}组件前台启动时，会在UIAbility组件生命周期执行中触发本意图执行接口。支持同步返回和使用Promise异步返回。
   * 
   * - 若UIAbility组件冷启动，意图执行时UIAbility组件生命周期触发顺序：[onCreate]{@link @ohos.app.ability.UIAbility:UIAbility#onCreate}、
   * [onWindowStageCreate]{@link @ohos.app.ability.UIAbility:UIAbility#onWindowStageCreate}、
   * onExecuteInUIAbilityForegroundMode、[onForeground]{@link @ohos.app.ability.UIAbility:UIAbility#onForeground}。
   * - 若UIAbility组件热启动，且启动时UIAbility组件处于后台，意图执行时UIAbility组件生命周期触发顺序：
   * [onNewWant]{@link @ohos.app.ability.UIAbility:UIAbility#onNewWant}、onExecuteInUIAbilityForegroundMode、
   * [onForeground]{@link @ohos.app.ability.UIAbility:UIAbility#onForeground}。
   * - 若UIAbility组件热启动，且启动时UIAbility组件处于前台，意图执行时UIAbility组件生命周期触发顺序：onExecuteInUIAbilityForegroundMode。
   *
   * @param { string } name - 意图调用名称。
   * @param { Record<string, RecordData> } param - 	意图调用参数。
   * @param { window.WindowStage } pageLoader - 页面加载器。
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
   * 当意图执行依赖[UIAbility]{@link @ohos.app.ability.UIAbility}组件前台启动时，会在UIAbility组件生命周期执行中触发本意图执行接口，
   * 并携带按次执行上下文。支持同步返回和使用Promise异步返回。实现方应在本执行接口内通过上下文注册取消监听器
   * （闭包捕获本次执行的业务上下文）。
   *
   * executionContext为系统在实现方进程重建的按次执行上下文。仅当意图声明了可取消能力
   * （配置文件意图的**cancellable**字段，或装饰器意图的
   * [EntryIntentDecoratorInfo]{@link @ohos.app.ability.InsightIntentDecorator:EntryIntentDecoratorInfo} /
   * [FunctionIntentDecoratorInfo]{@link @ohos.app.ability.InsightIntentDecorator:FunctionIntentDecoratorInfo}
   * 的**cancellable**字段）时才会注入：声明该能力即把意图纳入取消链路，且其cancellationSignal成员反映本次执行的取消状态——
   * 无论取消源自调用方（经[insightIntentDriver.execute]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.execute}并经
   * [ExecuteParam.cancellationSignal]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.ExecuteParam.cancellationSignal}
   * 传入的[CancellationSignal]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.CancellationSignal}）
   * 还是源自系统（超时与系统侧取消仍会触发监听器）。
   * 未来的按次执行能力（撤销、进度上报、长时任务控制等）将作为上下文的新成员加入，本签名保持稳定。
   *
   * @param { string } name - 意图名称。
   * @param { Record<string, Object> } param - 意图参数，表示本次意图执行由系统入口传递给应用的数据。
   * @param { window.WindowStage } pageLoader - 表示windowStage实例对象，和
   *     [onWindowStageCreate]{@link @ohos.app.ability.UIAbility:UIAbility#onWindowStageCreate}接口的windowStage实例是同一个，可用于加载意图执行
   *     的页面。
   * @param { InsightIntentExecutionContext } executionContext - 系统在实现方进程重建的按次执行上下文，
   *     仅当意图声明了可取消能力时注入。通过
   *     [setOnCancelListener]{@link InsightIntentCancellationSignal.setOnCancelListener}注册取消监听器，
   *     接收取消通知（调用方/用户/超时/系统）；在同步循环中轮询
   *     [isCancelled]{@link InsightIntentCancellationSignal.isCancelled}。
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
   * 当意图执行依赖[UIAbility]{@link @ohos.app.ability.UIAbility}组件前台启动时，会在UIAbility组件生命周期执行中触发本意图执行接口，
   * 并携带按次执行上下文。支持同步返回和使用Promise异步返回。实现方应在本执行接口内通过上下文注册取消监听器
   * （闭包捕获本次执行的业务上下文）。
   *
   * executionContext为系统在实现方进程重建的按次执行上下文。仅当意图声明了可取消能力
   * （配置文件意图的**cancellable**字段，或装饰器意图的
   * [EntryIntentDecoratorInfo]{@link @ohos.app.ability.InsightIntentDecorator:EntryIntentDecoratorInfo} /
   * [FunctionIntentDecoratorInfo]{@link @ohos.app.ability.InsightIntentDecorator:FunctionIntentDecoratorInfo}
   * 的**cancellable**字段）时才会注入：声明该能力即把意图纳入取消链路，且其cancellationSignal成员反映本次执行的取消状态——
   * 无论取消源自调用方（经[insightIntentDriver.execute]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.execute}并经
   * [ExecuteParam.cancellationSignal]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.ExecuteParam.cancellationSignal}
   * 传入的[CancellationSignal]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.CancellationSignal}）
   * 还是源自系统（超时与系统侧取消仍会触发监听器）。
   * 未来的按次执行能力（撤销、进度上报、长时任务控制等）将作为上下文的新成员加入，本签名保持稳定。
   *
   * @param { string } name - 意图调用名称。
   * @param { Record<string, RecordData> } param - 意图调用参数。
   * @param { window.WindowStage } pageLoader - 页面加载器。
   * @param { InsightIntentExecutionContext } executionContext - 系统在实现方进程重建的按次执行上下文，
   *     仅当意图声明了可取消能力时注入。通过
   *     [setOnCancelListener]{@link InsightIntentCancellationSignal.setOnCancelListener}注册取消监听器，
   *     接收取消通知（调用方/用户/超时/系统）；在同步循环中轮询
   *     [isCancelled]{@link InsightIntentCancellationSignal.isCancelled}。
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
   * 当意图执行依赖[UIAbility]{@link @ohos.app.ability.UIAbility}组件后台启动时，会在UIAbility组件生命周期执行中触发本意图执行接口。支持同步返回和使用Promise异步返回。
   * 
   * - 若UIAbility组件冷启动，意图执行时UIAbility组件生命周期触发顺序：[onCreate]{@link @ohos.app.ability.UIAbility:UIAbility#onCreate}、
   * onExecuteInUIAbilityBackgroundMode、[onBackground]{@link @ohos.app.ability.UIAbility:UIAbility#onBackground}。
   * - 若UIAbility组件热启动，意图执行时UIAbility组件生命周期触发顺序：onExecuteInUIAbilityBackgroundMode。
   *
   * @param { string } name - 意图名称。
   * @param { Record<string, Object> } param - 意图参数，表示本次意图执行由系统入口传递给应用的数据。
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
   * 当意图执行依赖[UIAbility]{@link @ohos.app.ability.UIAbility}组件后台启动时，会在UIAbility组件生命周期执行中触发本意图执行接口。支持同步返回和使用Promise异步返回。
   * 
   * - 若UIAbility组件冷启动，意图执行时UIAbility组件生命周期触发顺序：[onCreate]{@link @ohos.app.ability.UIAbility:UIAbility#onCreate}、
   * onExecuteInUIAbilityBackgroundMode、[onBackground]{@link @ohos.app.ability.UIAbility:UIAbility#onBackground}。
   * - 若UIAbility组件热启动，意图执行时UIAbility组件生命周期触发顺序：onExecuteInUIAbilityBackgroundMode。
   *
   * @param { string } name - 意图调用名称。
   * @param { Record<string, RecordData> } param - 意图调用参数。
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
   * 当意图执行依赖[UIAbility]{@link @ohos.app.ability.UIAbility}组件后台启动时，会在UIAbility组件生命周期执行中触发本意图执行接口，
   * 并携带按次执行上下文。支持同步返回和使用Promise异步返回。实现方应在本执行接口内通过上下文注册取消监听器
   * （闭包捕获本次执行的业务上下文），若清理需异步完成，在监听器内启动清理任务并通过
   * [insightIntentProvider.sendExecuteResult]{@link @ohos.app.ability.insightIntentProvider:insightIntentProvider.sendExecuteResult}回传结果。
   *
   * executionContext为系统在实现方进程重建的按次执行上下文。仅当意图声明了可取消能力
   * （配置文件意图的**cancellable**字段，或装饰器意图的
   * [EntryIntentDecoratorInfo]{@link @ohos.app.ability.InsightIntentDecorator:EntryIntentDecoratorInfo} /
   * [FunctionIntentDecoratorInfo]{@link @ohos.app.ability.InsightIntentDecorator:FunctionIntentDecoratorInfo}
   * 的**cancellable**字段）时才会注入：声明该能力即把意图纳入取消链路，且调用方通过
   * [insightIntentDriver.execute]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.execute}并经
   * [ExecuteParam.cancellationSignal]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.ExecuteParam.cancellationSignal}
   * 传入的[CancellationSignal]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.CancellationSignal}）
   * 还是源自系统（超时与系统侧取消仍会触发监听器）。
   * 未来的按次执行能力（撤销、进度上报、长时任务控制等）将作为上下文的新成员加入，本签名保持稳定。
   *
   * @param { string } name - 意图名称。
   * @param { Record<string, Object> } param - 意图参数，表示本次意图执行由系统入口传递给应用的数据。
   * @param { InsightIntentExecutionContext } executionContext - 系统在实现方进程重建的按次执行上下文，
   *     仅当意图声明了可取消能力时注入。通过
   *     [setOnCancelListener]{@link InsightIntentCancellationSignal.setOnCancelListener}注册取消监听器，
   *     接收取消通知（调用方/用户/超时/系统）；在同步循环中轮询
   *     [isCancelled]{@link InsightIntentCancellationSignal.isCancelled}。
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
   * 当意图执行依赖[UIAbility]{@link @ohos.app.ability.UIAbility}组件后台启动时，会在UIAbility组件生命周期执行中触发本意图执行接口，
   * 并携带按次执行上下文。支持同步返回和使用Promise异步返回。实现方应在本执行接口内通过上下文注册取消监听器
   * （闭包捕获本次执行的业务上下文），若清理需异步完成，在监听器内启动清理任务并通过
   * [insightIntentProvider.sendExecuteResult]{@link @ohos.app.ability.insightIntentProvider:insightIntentProvider.sendExecuteResult}回传结果。
   *
   * executionContext为系统在实现方进程重建的按次执行上下文。仅当意图声明了可取消能力
   * （配置文件意图的**cancellable**字段，或装饰器意图的
   * [EntryIntentDecoratorInfo]{@link @ohos.app.ability.InsightIntentDecorator:EntryIntentDecoratorInfo} /
   * [FunctionIntentDecoratorInfo]{@link @ohos.app.ability.InsightIntentDecorator:FunctionIntentDecoratorInfo}
   * 的**cancellable**字段）时才会注入：声明该能力即把意图纳入取消链路，且调用方通过
   * [insightIntentDriver.execute]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.execute}并经
   * [ExecuteParam.cancellationSignal]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.ExecuteParam.cancellationSignal}
   * 传入的[CancellationSignal]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.CancellationSignal}）
   * 还是源自系统（超时与系统侧取消仍会触发监听器）。
   * 未来的按次执行能力（撤销、进度上报、长时任务控制等）将作为上下文的新成员加入，本签名保持稳定。
   *
   * @param { string } name - 意图调用名称。
   * @param { Record<string, RecordData> } param - 意图调用参数。
   * @param { InsightIntentExecutionContext } executionContext - 系统在实现方进程重建的按次执行上下文，
   *     仅当意图声明了可取消能力时注入。通过
   *     [setOnCancelListener]{@link InsightIntentCancellationSignal.setOnCancelListener}注册取消监听器，
   *     接收取消通知（调用方/用户/超时/系统）；在同步循环中轮询
   *     [isCancelled]{@link InsightIntentCancellationSignal.isCancelled}。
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
   * 当意图执行依赖[UIExtensionAbility]{@link @ohos.app.ability.UIExtensionAbility:UIExtensionAbility}启动时，会在UIExtensionAbility组
   * 件生命周期执行中触发本意图执行接口。支持同步返回和使用Promise异步返回。
   * 
   * - 意图执行时UIExtensionAbility生命周期触发顺序：
   * [onCreate]{@link @ohos.app.ability.UIExtensionAbility:UIExtensionAbility#onCreate}、
   * [onSessionCreate]{@link @ohos.app.ability.UIExtensionAbility:UIExtensionAbility#onSessionCreate}、
   * onExecuteInUIExtensionAbility、
   * [onForeground]{@link @ohos.app.ability.UIExtensionAbility:UIExtensionAbility#onForeground}。
   *
   * @param { string } name - 意图名称。
   * @param { Record<string, Object> } param - 意图参数，表示本次意图执行由系统入口传递给应用的数据。
   * @param { UIExtensionContentSession } pageLoader - 表示UIExtensionContentSession实例对象，和
   *     [onSessionCreate]{@link @ohos.app.ability.UIExtensionAbility:UIExtensionAbility#onSessionCreate}接口的
   *     UIExtensionContentSession实例是同一个，可用于加载意图执行的页面。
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
   * 当意图执行依赖[UIExtensionAbility]{@link @ohos.app.ability.UIExtensionAbility:UIExtensionAbility}启动时，会在UIExtensionAbility组
   * 件生命周期执行中触发本意图执行接口。支持同步返回和使用Promise异步返回。
   * 
   * - 意图执行时UIExtensionAbility生命周期触发顺序：
   * [onCreate]{@link @ohos.app.ability.UIExtensionAbility:UIExtensionAbility#onCreate}、
   * [onSessionCreate]{@link @ohos.app.ability.UIExtensionAbility:UIExtensionAbility#onSessionCreate}、
   * onExecuteInUIExtensionAbility、
   * [onForeground]{@link @ohos.app.ability.UIExtensionAbility:UIExtensionAbility#onForeground}。
   *
   * @param { string } name - 意图调用名称。
   * @param { Record<string, RecordData> } param - 意图调用参数。
   * @param { UIExtensionContentSession } pageLoader - 页面加载器。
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
   * 当意图执行依赖ServiceExtensionAbility组件启动时，会在ServiceExtensionAbility组件生命周期执行中触发本意图执行接口。支持同步返回和使用Promise异步返回。
   * 
   * - 意图执行时ServiceExtensionAbility生命周期触发顺序：onCreate、onRequest、onExecuteInServiceExtensionAbility。
   *
   * @param { string } name - 意图名称。
   * @param { Record<string, Object> } param - 意图参数，表示本次意图执行由系统入口传递给应用的数据。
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
   * 当意图执行依赖ServiceExtensionAbility组件启动时，会在ServiceExtensionAbility组件生命周期执行中触发本意图执行接口。支持同步返回和使用Promise异步返回。
   * 
   * - 意图执行时ServiceExtensionAbility生命周期触发顺序：onCreate、onRequest、onExecuteInServiceExtensionAbility。
   *
   * @param { string } name - 意图调用名称。
   * @param { Record<string, RecordData> } param - 意图调用参数。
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
   * 当意图执行依赖ServiceExtensionAbility组件启动时，会在ServiceExtensionAbility组件生命周期执行中触发本意图执行接口，
   * 并携带按次执行上下文。支持同步返回和使用Promise异步返回。实现方应在本执行接口内通过上下文注册取消监听器
   * （闭包捕获本次执行的业务上下文）。
   *
   * executionContext为系统在实现方进程重建的按次执行上下文。仅当意图声明了可取消能力
   * （配置文件意图的**cancellable**字段，或装饰器意图的
   * [EntryIntentDecoratorInfo]{@link @ohos.app.ability.InsightIntentDecorator:EntryIntentDecoratorInfo} /
   * [FunctionIntentDecoratorInfo]{@link @ohos.app.ability.InsightIntentDecorator:FunctionIntentDecoratorInfo}
   * 的**cancellable**字段）时才会注入：声明该能力即把意图纳入取消链路，且其cancellationSignal成员反映本次执行的取消状态——
   * 无论取消源自调用方（经[insightIntentDriver.execute]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.execute}并经
   * [ExecuteParam.cancellationSignal]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.ExecuteParam.cancellationSignal}
   * 传入的[CancellationSignal]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.CancellationSignal}）
   * 还是源自系统（超时与系统侧取消仍会触发监听器）。
   * 未来的按次执行能力（撤销、进度上报、长时任务控制等）将作为上下文的新成员加入，本签名保持稳定。
   *
   * @param { string } name - 意图名称。
   * @param { Record<string, Object> } param - 意图参数，表示本次意图执行由系统入口传递给应用的数据。
   * @param { InsightIntentExecutionContext } executionContext - 系统在实现方进程重建的按次执行上下文，
   *     仅当意图声明了可取消能力时注入。通过
   *     [setOnCancelListener]{@link InsightIntentCancellationSignal.setOnCancelListener}注册取消监听器，
   *     接收取消通知（调用方/用户/超时/系统）；在同步循环中轮询
   *     [isCancelled]{@link InsightIntentCancellationSignal.isCancelled}。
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
   * 当意图执行依赖ServiceExtensionAbility组件启动时，会在ServiceExtensionAbility组件生命周期执行中触发本意图执行接口，
   * 并携带按次执行上下文。支持同步返回和使用Promise异步返回。实现方应在本执行接口内通过上下文注册取消监听器
   * （闭包捕获本次执行的业务上下文）。
   *
   * executionContext为系统在实现方进程重建的按次执行上下文。仅当意图声明了可取消能力
   * （配置文件意图的**cancellable**字段，或装饰器意图的
   * [EntryIntentDecoratorInfo]{@link @ohos.app.ability.InsightIntentDecorator:EntryIntentDecoratorInfo} /
   * [FunctionIntentDecoratorInfo]{@link @ohos.app.ability.InsightIntentDecorator:FunctionIntentDecoratorInfo}
   * 的**cancellable**字段）时才会注入：声明该能力即把意图纳入取消链路，且其cancellationSignal成员反映本次执行的取消状态——
   * 无论取消源自调用方（经[insightIntentDriver.execute]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.execute}并经
   * [ExecuteParam.cancellationSignal]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.ExecuteParam.cancellationSignal}
   * 传入的[CancellationSignal]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.CancellationSignal}）
   * 还是源自系统（超时与系统侧取消仍会触发监听器）。
   * 未来的按次执行能力（撤销、进度上报、长时任务控制等）将作为上下文的新成员加入，本签名保持稳定。
   *
   * @param { string } name - 意图调用名称。
   * @param { Record<string, RecordData> } param - 意图调用参数。
   * @param { InsightIntentExecutionContext } executionContext - 系统在实现方进程重建的按次执行上下文，
   *     仅当意图声明了可取消能力时注入。通过
   *     [setOnCancelListener]{@link InsightIntentCancellationSignal.setOnCancelListener}注册取消监听器，
   *     接收取消通知（调用方/用户/超时/系统）；在同步循环中轮询
   *     [isCancelled]{@link InsightIntentCancellationSignal.isCancelled}。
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
 * 系统在实现方进程重建的取消信号代理，传入[InsightIntentExecutor]{@link InsightIntentExecutor}的执行接口（onExecuteXXX）。
 * 仅对声明了可取消能力的意图可用；在该能力的执行中，其cancellationSignal成员反映本次执行的取消状态——无论取消源自调用方
 * （经[insightIntentDriver.execute]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.execute}并经
 * [ExecuteParam.cancellationSignal]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.ExecuteParam.cancellationSignal}
 * 传入的[CancellationSignal]{@link @ohos.app.ability.insightIntentDriver:insightIntentDriver.CancellationSignal}）
 * 还是源自系统（超时、资源约束）。实现方在执行接口内就地注册取消监听器：闭包捕获本次执行的业务上下文，无需在执行器实例上按执行维度建表。
 *
 * - 若取消先于setOnCancelListener注册到达，则注册时立即补调监听器（早到的取消不丢失）。
 * - 监听器在本次执行期间保持注册状态；执行收敛时由框架注销。
 * - 监听器返回void。若清理需异步完成，在监听器内启动清理任务并经
 *   [insightIntentProvider.sendExecuteResult]{@link @ohos.app.ability.insightIntentProvider:insightIntentProvider.sendExecuteResult}
 *   回传结果（受系统宽限期约束）。
 *
 * @syscap SystemCapability.Ability.AbilityRuntime.Core
 * @stagemodelonly
 * @atomicservice
 * @since 26.1.0 dynamic&static
 */
declare class InsightIntentCancellationSignal {
  /**
   * 检查本次执行是否已被取消。标志由系统侧取消链路置位。在监听器无法及时送达的同步循环中轮询本接口。
   *
   * @returns { boolean } 若本次执行已被取消或收到取消请求则为true。
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic&static
   */
  isCancelled(): boolean;

  /**
   * 为本次执行注册取消监听器。应在onExecuteXXX执行接口内注册：闭包捕获本次执行的业务上下文（订单ID、任务句柄等）。
   *
   * 若取消先于本调用到达，则注册时立即补调监听器。监听器在执行收敛前保持注册状态。
   *
   * @param { CancelListenerCallback } listener - 取消监听器。**reason**
   *     用于差异化清理（如USER_CANCELLED回滚未完成的工作、SYSTEM释放占用的资源）。
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic&static
   */
  setOnCancelListener(listener: insightIntent.CancelListenerCallback): void;
}

/**
 * 框架注入到[InsightIntentExecutor]{@link InsightIntentExecutor}和
 * [InsightIntentEntryExecutor]{@link @ohos.app.ability.InsightIntentEntryExecutor:InsightIntentEntryExecutor}
 * 的执行接口（onExecuteXXX）、以及意图声明了可取消能力且方法声明了尾参时被
 * [@InsightIntentFunctionMethod]{@link @ohos.app.ability.InsightIntentDecorator:InsightIntentFunctionMethod}
 * 装饰的静态方法的按次执行上下文。上下文仅为可取消的执行创建：未声明该能力的意图永远不会拿到上下文，
 * 声明即开启整条按次执行能力链路的唯一开关。将按执行维度的能力收敛到一个上下文对象，使执行接口签名保持稳定：
 * 未来的能力（撤销、进度上报、长时任务控制等）将作为本类的新成员加入，而不会新增尾参或新的onExecuteXXX重载。
 *
 * 该类是[InsightIntentContext]{@link @ohos.app.ability.InsightIntentContext:InsightIntentContext}在按执行维度的
 * 对应物（后者绑定在执行器实例上、跨执行共享）：提供执行器实例本身不暴露的按次执行能力，尤其是取消能力。
 *
 * @syscap SystemCapability.Ability.AbilityRuntime.Core
 * @stagemodelonly
 * @atomicservice
 * @since 26.1.0 dynamic&static
 */
declare class InsightIntentExecutionContext {
  /**
   * 系统在实现方进程重建的取消信号代理。通过
   * [setOnCancelListener]{@link InsightIntentCancellationSignal.setOnCancelListener}注册取消监听器，
   * 接收取消通知（调用方/用户/超时/系统）；在同步循环中轮询
   * [isCancelled]{@link InsightIntentCancellationSignal.isCancelled}。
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