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
 * AppServiceExtensionAbility模块提供后台服务相关扩展能力，包括后台服务的创建、销毁、连接、断开等生命周期回调。适用于需要长时间执行后台任务或维持后台连接的场景，
 * 例如后台流量监控行为，能够帮助应用提升后台服务的持续运行能力。
 *
 * > **说明：**
 * >
 * > 本模块首批接口从API version 20开始支持。后续版本的新增接口，采用上角标单独标记接口的起始版本。
 * >
 * > 本模块接口仅可在Stage模型下使用。
 * 
 * ## 约束限制
 * - 支持PC/2in1设备；从API version 26.1.0开始，支持手机和平板设备，具体支持情况由产品配置决定。
 * - 集成AppServiceExtensionAbility组件的应用需要获授ACL权限：手机和平板设备使用
 * ohos.permission.SUPPORT_APP_SERVICE_EXTENSION_ADVANCED，仅向MDM应用开放；PC/2in1设备可使用该权限或
 * ohos.permission.SUPPORT_APP_SERVICE_EXTENSION（仅向企业普通应用开放），满足一项即可。
 * 申请方式参考[权限申请指导](docroot://security/AccessToken/declare-permissions.md)。
 * 其中，ohos.permission.SUPPORT_APP_SERVICE_EXTENSION从API version 26.1.0起已停止开放申请，
 * 此前已获授该权限的应用仍可继续在PC/2in1设备上使用。
 * - 为保障系统安全性和稳定性，防止AppServiceExtensionAbility滥用系统资源，系统对其能力进行管控，不支持@ohos.window (窗口)。
 * 
 * ## 生命周期
 *
 * AppServiceExtensionAbility提供了[onCreate()]{@link AppServiceExtensionAbility.onCreate}、
 * [onRequest()]{@link AppServiceExtensionAbility.onRequest}、[onConnect()]{@link AppServiceExtensionAbility.onConnect}和
 * [onDestroy()]{@link AppServiceExtensionAbility.onDestroy}生命周期回调，开发者可根据需要重写对应的回调方法。下图展示了AppServiceExtensionAbility的生命
 * 周期。
 * 
 * ![AppServiceExtensionAbility-lifecycle](docroot://reference/apis-ability-kit/figures/AppServiceExtensionAbility-lifecycle.png)
 * 
 * - **onCreate**
 *
 * 在AppServiceExtensionAbility实例创建时，系统会触发该回调。
 *  
 * - **onDestroy**
 * 
 *   在AppServiceExtensionAbility实例销毁时，系统会触发该回调。
 * 
 * - **onRequest**
 * 
 *   调用方使用startAppServiceExtensionAbility()拉起AppServiceExtensionAbility实例时，系统会触发该回调。
 * 
 * - **onConnect**
 * 
 *   调用方使用connectAppServiceExtensionAbility连接AppServiceExtensionAbility实例时，系统会触发该回调。
 * 
 * - **onDisconnect**
 * 
 *   当所有连接方断开与AppServiceExtensionAbility实例的连接时，系统会触发该回调。
 *
 * @file 应用后台服务扩展组件
 * @kit AbilityKit
 */

import rpc from './@ohos.rpc';
import AppServiceExtensionContext from './application/AppServiceExtensionContext';
import Want from './@ohos.app.ability.Want';
import ExtensionAbility from './@ohos.app.ability.ExtensionAbility';

/**
 * AppServiceExtensionAbility模块提供后台服务相关扩展能力，包括后台服务的创建、销毁、连接、断开等生命周期回调。
 *
 * @syscap SystemCapability.Ability.AbilityRuntime.Core
 * @stagemodelonly
 * @since 20 dynamic
 * @since 23 static
 */
declare class AppServiceExtensionAbility extends ExtensionAbility {
  /**
   * AppServiceExtensionAbility的上下文环境，继承自[ExtensionContext]{@link ./application/ExtensionContext:ExtensionContext}。
   *
   * **设备行为差异**：该属性支持PC/2in1设备；从API version 26.1.0开始，支持手机和平板设备，具体支持情况由产品配置决定。
   * 在不支持该能力的设备上不生效。
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 20 dynamic
   * @since 23 static
   */
  context: AppServiceExtensionContext;

  /**
   * 在AppServiceExtensionAbility实例创建时，系统会触发该回调。应用可以在该接口中执行自己的业务逻辑初始化操作，例如注册公共事件监听等。
   * 
   * > **说明：**
   * >
   * > 如果AppServiceExtensionAbility实例已创建，再次启动或连接该实例时不会触发onCreate()回调。
   * 
   * **设备行为差异**：该接口支持PC/2in1设备；从API version 26.1.0开始，支持手机和平板设备，具体支持情况由产品配置决定。
   * 在不支持该能力的设备上不执行回调。
   *
   * @param { Want } want - 调用方拉起当前AppServiceExtensionAbility实例时传递的Want类型信息，包括Ability名称、Bundle名称等。
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 20 dynamic
   * @since 23 static
   */
  onCreate(want: Want): void;

  /**
   * 在AppServiceExtensionAbility实例销毁时，系统会触发该回调。应用可以在该接口中执行资源清理等操作，如注销监听等。
   * 
   * **设备行为差异**：该接口支持PC/2in1设备；从API version 26.1.0开始，支持手机和平板设备，具体支持情况由产品配置决定。
   * 在不支持该能力的设备上不执行回调。
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 20 dynamic
   * @since 23 static
   */
  onDestroy(): void;

  /**
   * 调用方每次使用
   * [startAppServiceExtensionAbility()]{@link ./application/UIAbilityContext:UIAbilityContext.startAppServiceExtensionAbility}
   * 拉起AppServiceExtensionAbility实例时，系统都会触发该回调。
   * 
   * **设备行为差异**：该接口支持PC/2in1设备；从API version 26.1.0开始，支持手机和平板设备，具体支持情况由产品配置决定。
   * 在不支持该能力的设备上不执行回调。
   *
   * @param { Want } want - 调用方拉起当前AppServiceExtensionAbility实例时传递的Want类型信息，包括Ability名称、Bundle名称等。
   * @param { int } startId - 拉起次数标识。首次拉起初始值为1，多次拉起时自动递增。建议开发者根据startId值判断是否为首次启动，避免重复执行初始化操作。
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 20 dynamic
   * @since 23 static
   */
  onRequest(want: Want, startId: int): void;

  /**
   * 调用方使用
   * [connectAppServiceExtensionAbility()]{@link ./application/UIAbilityContext:UIAbilityContext.connectAppServiceExtensionAbility}
   * 连接AppServiceExtensionAbility实例时，系统会触发该回调。
   * 
   * 应用需要在该接口中返回一个RemoteObject对象，用于客户端和服务端进行通信。当AppServiceExtensionAbility实例处于连接状态时，如果调用方发起新的连接，系统会返回缓存的RemoteObject对象，
   * 而不会重复回调onConnect()接口。
   * 
   * **设备行为差异**：该接口支持PC/2in1设备；从API version 26.1.0开始，支持手机和平板设备，具体支持情况由产品配置决定。
   * 在不支持该能力的设备上不执行回调。
   *
   * @param { Want } want - 调用方拉起当前AppServiceExtensionAbility实例时传递的Want类型信息，包括Ability名称、Bundle名称等。
   * @returns { rpc.RemoteObject } 一个RemoteObject对象，用于客户端和服务端进行通信。
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 20 dynamic
   * @since 23 static
   */
  onConnect(want: Want): rpc.RemoteObject;

  /**
   * 当所有连接方断开与AppServiceExtensionAbility实例的连接时，系统会触发该回调。
   * 
   * **设备行为差异**：该接口支持PC/2in1设备；从API version 26.1.0开始，支持手机和平板设备，具体支持情况由产品配置决定。
   * 在不支持该能力的设备上不执行回调。
   *
   * @param { Want } want - AppServiceExtensionAbility实例最近一次被拉起或者连接时，调用方传递的Want类型信息，包括Ability名称、Bundle名称等。
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 20 dynamic
   * @since 23 static
   */
  onDisconnect(want: Want): void;
}
export default AppServiceExtensionAbility;