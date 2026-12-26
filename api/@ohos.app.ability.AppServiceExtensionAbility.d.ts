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
 * @file ExtensionAbility for Application Background Services
 * @kit AbilityKit
 */

import rpc from './@ohos.rpc';
import AppServiceExtensionContext from './application/AppServiceExtensionContext';
import Want from './@ohos.app.ability.Want';
import ExtensionAbility from './@ohos.app.ability.ExtensionAbility';

/**
 * The AppServiceExtensionAbility module provides extended capabilities for background services, including lifecycle
 * callbacks for creating, destroying, connecting, and disconnecting background services. It applies to scenarios where
 * background tasks need to be executed for a long time or background connections need to be maintained, for example,
 * background traffic monitoring, helping applications keep background services running continuously.
 *
 * > **NOTE**
 * >
 * > The earliest APIs of this module are supported since API version 20. Newly added APIs in later versions are
 * > marked with a superscript to indicate their starting API version.
 * >
 * > The APIs of this module can only be used in the Stage model.
 *
 * ###### Constraints
 *
 * - AppServiceExtensionAbility is supported on PC/2-in-1 devices. Since API version 26.1.0, it is also supported
 * on phones and tablets, subject to product configuration.
 * - To integrate an AppServiceExtensionAbility, the application must be granted an ACL permission. On phones and
 * tablets, ohos.permission.SUPPORT_APP_SERVICE_EXTENSION_ADVANCED is required and is available only for MDM
 * applications (recommended). On PC/2-in-1 devices, either this permission or
 * ohos.permission.SUPPORT_APP_SERVICE_EXTENSION (available only to normal enterprise applications) is required.
 * Note that ohos.permission.SUPPORT_APP_SERVICE_EXTENSION is no longer open for application since API version 26.1.0;
 * applications that have been granted this permission can continue to use it on PC/2-in-1 devices.
 * For details about how to apply for the permission, see the permission application guide.
 * - To ensure system security and stability and prevent AppServiceExtensionAbility from abusing system resources,
 * the system controls its capabilities. Referencing the @ohos.window (window) module is not supported.
 *
 * ###### Lifecycle
 *
 * The AppServiceExtensionAbility provides the following lifecycle callbacks:
 * [onCreate()]{@link AppServiceExtensionAbility#onCreate}, [onRequest()]{@link AppServiceExtensionAbility#onRequest},
 * [onConnect()]{@link AppServiceExtensionAbility#onConnect},
 * [onDisconnect()]{@link AppServiceExtensionAbility#onDisconnect}, and
 * [onDestroy()]{@link AppServiceExtensionAbility#onDestroy}. You can override the callback methods as required.
 * The following figure shows the AppServiceExtensionAbility lifecycle.
 *
 * - **onCreate**
 *
 *   This callback is triggered when an AppServiceExtensionAbility instance is created.
 *
 * - **onDestroy**
 *
 *   This callback is triggered when an AppServiceExtensionAbility instance is destroyed.
 *
 * - **onRequest**
 *
 *   This callback is triggered when the caller starts an AppServiceExtensionAbility instance by calling
 *   startAppServiceExtensionAbility().
 *
 * - **onConnect**
 *
 *   This callback is triggered when the caller connects to an AppServiceExtensionAbility instance by calling
 *   connectAppServiceExtensionAbility().
 *
 * - **onDisconnect**
 *
 *   This callback is triggered when all callers disconnect from the AppServiceExtensionAbility instance.
 *
 * ![AppServiceExtensionAbility-lifecycle](docroot://reference/apis-ability-kit/figures/AppServiceExtensionAbility-lifecycle.png)
 *
 * @syscap SystemCapability.Ability.AbilityRuntime.Core
 * @stagemodelonly
 * @since 20 dynamic
 * @since 23 static
 */
declare class AppServiceExtensionAbility extends ExtensionAbility {
  /**
   * Context environment for an AppServiceExtensionAbility. This context inherits from
   * [ExtensionContext]{@link ./application/ExtensionContext:ExtensionContext}.
   *
   * **Device Behavior Differences:** This attribute is supported on PC/2-in-1 devices. Since API version 26.1.0, it is
   * also supported on phones and tablets, subject to product configuration.
   * On unsupported devices, the attribute does not take effect.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 20 dynamic
   * @since 23 static
   */
  context: AppServiceExtensionContext;

  /**
   * Called when an AppServiceExtensionAbility instance is created.
   * Applications can perform initialization operations, such as registering common event listeners, in this callback.
   *
   * > **NOTE**
   * >
   * > If an AppServiceExtensionAbility instance has already been created, the **onCreate()** callback is not invoked
   * > again when the instance is started or connected.
   *
   * **Device Behavior Differences:** This API is supported on PC/2-in-1 devices. Since API version 26.1.0, it is
   * also supported on phones and tablets, subject to product configuration.
   * On unsupported devices, the callback is not invoked.
   *
   * @param { Want } want - Want information passed by the caller when starting the current AppServiceExtensionAbility
   *     instance, including the ability name and bundle name.
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 20 dynamic
   * @since 23 static
   */
  onCreate(want: Want): void;

  /**
   * Called when an AppServiceExtensionAbility instance is destroyed. Applications can perform resource cleanup
   * operations, such as unregistering listeners, in this callback.
   *
   * **Device Behavior Differences:** This API is supported on PC/2-in-1 devices. Since API version 26.1.0, it is
   * also supported on phones and tablets, subject to product configuration.
   * On unsupported devices, the callback is not invoked.
   *
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 20 dynamic
   * @since 23 static
   */
  onDestroy(): void;

  /**
   * Called each time an AppServiceExtensionAbility instance is started by calling
   * [startAppServiceExtensionAbility()]{@link ./application/UIAbilityContext:UIAbilityContext.startAppServiceExtensionAbility}
   * .
   *
   * **Device Behavior Differences:** This API is supported on PC/2-in-1 devices. Since API version 26.1.0, it is
   * also supported on phones and tablets, subject to product configuration.
   * On unsupported devices, the callback is not invoked.
   *
   * @param { Want } want - Want information passed by the caller when starting the current AppServiceExtensionAbility
   *     instance, including the ability name and bundle name.
   * @param { int } startId - Number of times the instance has been started. The initial value is 1 for the first start,
   *     and it increments automatically for subsequent starts. It is recommended that you determine whether this is
   *     the first start based on the value of startId, so as to avoid repeated initialization.
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 20 dynamic
   * @since 23 static
   */
  onRequest(want: Want, startId: int): void;

  /**
   * Called when an AppServiceExtensionAbility instance is connected by calling
   * [connectAppServiceExtensionAbility()]{@link ./application/UIAbilityContext:UIAbilityContext.connectAppServiceExtensionAbility}
   * .
   *
   * This API must return a RemoteObject object used for communication between the client and the server. When an
   * AppServiceExtensionAbility instance is connected, if the caller initiates a new connection, the system returns the
   * cached RemoteObject object and does not invoke onConnect() again.
   *
   * **Device Behavior Differences:** This API is supported on PC/2-in-1 devices. Since API version 26.1.0, it is
   * also supported on phones and tablets, subject to product configuration.
   * On unsupported devices, the callback is not invoked.
   *
   * @param { Want } want - Want information passed by the caller when starting the current AppServiceExtensionAbility
   *     instance, including the ability name and bundle name.
   * @returns { rpc.RemoteObject } A RemoteObject object used for communication between the client and the server.
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 20 dynamic
   * @since 23 static
   */
  onConnect(want: Want): rpc.RemoteObject;

  /**
   * Called when all callers disconnect from the AppServiceExtensionAbility instance.
   *
   * **Device Behavior Differences:** This API is supported on PC/2-in-1 devices. Since API version 26.1.0, it is
   * also supported on phones and tablets, subject to product configuration.
   * On unsupported devices, the callback is not invoked.
   *
   * @param { Want } want - Want information passed by the caller when the AppServiceExtensionAbility instance was most
   *     recently started or connected. This includes information such as the ability name and bundle name.
   * @syscap SystemCapability.Ability.AbilityRuntime.Core
   * @stagemodelonly
   * @since 20 dynamic
   * @since 23 static
   */
  onDisconnect(want: Want): void;
}
export default AppServiceExtensionAbility;