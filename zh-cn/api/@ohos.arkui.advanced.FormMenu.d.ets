/*
* Copyright (C) 2026 Huawei Device Co., Ltd.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/

/**
 * @file Defines the form menu
 * This file is deprecated. Use @ohos.app.form.formProvider:formProvider.openFormManager
 * to open the form manager view of forms belonging to the current bundle.
 * @kit ArkUI
 */

import formBindingData from './@ohos.app.form.formBindingData';
import Want from './@ohos.app.ability.Want';
import { AsyncCallback } from './@ohos.base';
/*** if arkts static */
import { Builder, MenuItemOptions } from '@ohos.arkui.component';
/*** endif */

/**
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @atomicservice
 * @since 12 dynamic
 * @since 23 static
 * @noninterop
 * @deprecated since 26.1.0
 * @useinstead @ohos.app.form.formProvider:formProvider.openFormManager
 */
export interface FormMenuItemStyle {
  /**
   * Defines options of the form menu.
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @atomicservice
   * @since 12 dynamic
   * @since 23 static
   * @deprecated since 26.1.0
   * @useinstead @ohos.app.form.formProvider:formProvider.openFormManager
   */
  options?: MenuItemOptions;
}

/**
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @atomicservice
 * @since 12 dynamic
 * @since 23 static
 * @noninterop
 * @deprecated since 26.1.0
 * @useinstead @ohos.app.form.formProvider:formProvider.openFormManager
 */
export interface AddFormOptions {
  /**
   * Indicates the form data.
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @atomicservice
   * @since 12 dynamic
   * @since 23 static
   * @deprecated since 26.1.0
   * @useinstead @ohos.app.form.formProvider:formProvider.openFormManager
   */
  formBindingData?: formBindingData.FormBindingData;

  /**
   * The callback is used to return the form id.
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @atomicservice
   * @since 12 dynamic
   * @since 23 static
   * @deprecated since 26.1.0
   * @useinstead @ohos.app.form.formProvider:formProvider.openFormManager
   */
  callback?: AsyncCallback<string>;

  /**
   * The style of the menu item.
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @atomicservice
   * @since 12 dynamic
   * @since 23 static
   * @deprecated since 26.1.0
   * @useinstead @ohos.app.form.formProvider:formProvider.openFormManager
   */
  style?: FormMenuItemStyle;
}

/**
 *
 * @param { Want } want - 待发布功能组件的want信息。
 * @param { string } componentId - 应用内功能组件ID，组件ID对应的界面与待添加的服务卡片界面相似。
 * @param { AddFormOptions } [options] - 添加卡片选项。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @atomicservice
 * @since 12 dynamic
 * @since 23 static
 * @noninterop
 * @deprecated since 26.1.0
 * @useinstead @ohos.app.form.formProvider:formProvider.openFormManager
 */
@Builder
export declare function AddFormMenuItem(
  want: Want,
  componentId: string,
  options?: AddFormOptions
): void;