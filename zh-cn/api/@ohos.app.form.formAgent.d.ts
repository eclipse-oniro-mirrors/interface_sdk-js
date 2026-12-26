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
 * @file 卡片代理-FormAgent
 * @kit FormKit
 */

import type { AsyncCallback } from './@ohos.base';
import formBindingData from './@ohos.app.form.formBindingData';
import type Want from './@ohos.app.ability.Want';
import formInfo from './@ohos.app.form.formInfo';

/**
 * FormAgent模块提供了卡片代理相关接口的能力，目前仅包括请求发布卡片。适用于系统应用需要将卡片发布到使用方（如桌面）的场景，能够帮助系统应用便捷地请求发布卡片，简化卡片发布流程。
 *
 * @syscap SystemCapability.Ability.Form
 * @systemapi
 * @since 11 dynamic
 * @since 23 static
 */
declare namespace formAgent {

  /**
   * 请求发布一张卡片到使用方，使用callback异步回调。使用方通常为桌面。适用于系统应用需要主动将卡片添加到桌面的场景。
   *
   * @permission ohos.permission.AGENT_REQUIRE_FORM
   * @param { Want } want - 发布请求，需包含以下字段。
   *     <br>bundleName: 目标卡片所属应用的bundleName。
   *     <br>abilityName: 目标卡片所属应用的Ability。
   *     <br>parameters:
   *     <br>- ohos.extra.param.key.form_dimension: 目标卡片规格。
   *     <br>- ohos.extra.param.key.form_name: 目标卡片名。
   *     <br>- ohos.extra.param.key.module_name: 目标卡片moduleName。
   * @param { AsyncCallback<string> } callback - 回调函数，用于异步返回卡片标识。回调参数：error为错误对象（成功时为null），data为卡片标识（string类型）。
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
   *     1. Mandatory parameters are left unspecified;2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 16500050 - IPC connection error.
   * @throws { BusinessError } 16500100 - Failed to obtain the configuration information.
   * @throws { BusinessError } 16501000 - An internal functional error occurred.
   * @throws { BusinessError } 16501002 - The number of forms exceeds the maximum allowed. [since 26.0.1]
   * @throws { BusinessError } 16501008 - Waiting for the form addition to the desktop timed out. [since 12]
   * @throws { BusinessError } 16501017 - There is no space to publish the form. [since 26.0.1]
   * @throws { BusinessError } 16501018 - This form does not support publishing. [since 26.0.1]
   * @syscap SystemCapability.Ability.Form
   * @systemapi
   * @since 11 dynamic
   * @since 23 static
   */
  function requestPublishForm(want: Want, callback: AsyncCallback<string>): void;

  /**
   * 请求发布一张卡片到使用方，使用Promise异步回调。使用方通常为桌面。适用于系统应用需要主动将卡片添加到桌面的场景。
   *
   * @permission ohos.permission.AGENT_REQUIRE_FORM
   * @param { Want } want - 发布请求，需包含以下字段。
   *     <br>bundleName: 目标卡片所属应用的bundleName。
   *     <br>abilityName: 目标卡片所属应用的Ability。
   *     <br>parameters:
   *     <br>- ohos.extra.param.key.form_dimension: 目标卡片规格。
   *     <br>- ohos.extra.param.key.form_name: 目标卡片名。
   *     <br>- ohos.extra.param.key.module_name: 目标卡片moduleName。
   * @returns { Promise<string> } Promise对象。返回卡片标识。
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
   *     1. Mandatory parameters are left unspecified; 2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 16500050 - IPC connection error.
   * @throws { BusinessError } 16500100 - Failed to obtain the configuration information.
   * @throws { BusinessError } 16501000 - An internal functional error occurred.
   * @throws { BusinessError } 16501002 - The number of forms exceeds the maximum allowed. [since 26.0.1]
   * @throws { BusinessError } 16501008 - Waiting for the form addition to the desktop timed out. [since 12]
   * @throws { BusinessError } 16501017 - There is no space to publish the form. [since 26.0.1]
   * @throws { BusinessError } 16501018 - This form does not support publishing. [since 26.0.1]
   * @syscap SystemCapability.Ability.Form
   * @systemapi
   * @since 11 dynamic
   * @since 23 static
   */
  function requestPublishForm(want: Want): Promise<string>;
          
  /**
   * 跨应用更新卡片，使用Promise异步回调。
   *
   * @permission ohos.permission.UPDATE_FORM_CROSS_BUNDLE
   * @param { string } formId - 待更新的卡片标识。
   * @param { formBindingData.FormBindingData } formBindingData - 用于更新的卡片数据。
   * @returns { Promise<void> } 无返回结果的Promise对象。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 16500050 - Possible cause IPC connection error. Such as the remote object does not exist.
   * @throws { BusinessError } 16500060 - Possible cause Service State error. Such as the form is recovering.
   * @throws { BusinessError } 16501000 - Possible cause internal functional error. Such as virtualization failed.
   * @throws { BusinessError } 16501001 - The ID of the form to be operated does not exist.
   * @throws { BusinessError } 16501003 - The form to be operated has been deleted already.
   * @throws { BusinessError } 16501007 - The form to be operated is not trusted.
   * @syscap SystemCapability.Ability.Form
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic&static
   */
  function updateFormCrossBundle(formId: string, formBindingData: formBindingData.FormBindingData): Promise<void>;

  /**
   * 获取可用的卡片使用方服务信息列表。使用Promise异步回调。
   *
   * @permission ohos.permission.AGENT_REQUIRE_FORM
   * @returns { Promise<Array<formInfo.PeerFormHostServiceInfo>> } Promise对象，返回可用的卡片使用方服务信息列表。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 16500050 - IPC connection error.
   * @throws { BusinessError } 16501000 - An internal functional error occurred.
   * @syscap SystemCapability.Ability.Form
   * @systemapi
   * @stagemodelonly
   * @since 26.0.1 dynamiconly
   */
  function getAvailableFormHostServices(): Promise<Array<formInfo.PeerFormHostServiceInfo>>;

  /**
   * 请求发布一张卡片到远端设备的卡片使用方服务。使用Promise异步回调。
   *
   * @permission ohos.permission.AGENT_REQUIRE_FORM
   * @param { formInfo.PeerFormHostServiceInfo } peerServiceInfo - 远端卡片使用方服务信息。
   * @param { Want } want - 发布请求，需包含以下字段。
   *     <br>bundleName: 目标卡片所属应用的bundleName。
   *     <br>abilityName: 目标卡片所属应用的Ability。
   *     <br>parameters:
   *     <br>- ohos.extra.param.key.form_dimension: 目标卡片规格。
   *     <br>- ohos.extra.param.key.form_name: 目标卡片名。
   *     <br>- ohos.extra.param.key.module_name: 目标卡片的模块名称。
   * @param { formBindingData.FormBindingData } [formBindingData] - 用于更新的卡片数据。默认值为空。
   * @returns { Promise<formInfo.PublishFormCrossDeviceResult > } Promise对象，返回跨设备发布卡片的结果。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 16500050 - IPC connection error.
   * @throws { BusinessError } 16501020 - Remote form service is unavailable.
   * @throws { BusinessError } 16501021 - The peer form application is not installed or the version is too old.
   * @throws { BusinessError } 16501002 - The number of forms exceeds the maximum allowed.
   * @throws { BusinessError } 16501017 - There is no space to publish the form.
   * @throws { BusinessError } 16501018 - This form does not support publishing.
   * @throws { BusinessError } 16501000 - An internal functional error occurred.
   * @throws { BusinessError } 16501008 - Waiting for the form addition to the desktop timed out.
   * @syscap SystemCapability.Ability.Form
   * @systemapi
   * @stagemodelonly
   * @since 26.0.1 dynamiconly
   */
  function requestPublishFormCrossDevice(peerServiceInfo: formInfo.PeerFormHostServiceInfo, want: Want,
    formBindingData?: formBindingData.FormBindingData): Promise<formInfo.PublishFormCrossDeviceResult>;

  /**
   * 获取可见卡片区域，使用Promise异步回调。
   *
   * @param { string } formId - 卡片id。
   * @returns { Promise<formInfo.Rect> } Promise对象，返回卡片相对于屏幕左上角的位置和尺寸，单位为 vp。
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes: 1. The hardware does not support the
   *     capability; 2. The chip does not support the capability; 3. A dependent service feature is not supported.
   * @throws { BusinessError } 16500050 - IPC connection error.
   * @throws { BusinessError } 16500060 - Service connection error.
   * @throws { BusinessError } 16500100 - Failed to obtain the configuration information.
   * @throws { BusinessError } 16501001 - The ID of the form to be operated does not exist.
   * @throws { BusinessError } 16501003 - The form cannot be operated by the current application.
   * @syscap SystemCapability.Ability.Form
   * @systemapi
   * @stagemodelonly
   * @since 26.0.1 dynamiconly
   */
  function getVisibleFormRect(formId: string): Promise<formInfo.Rect>;

  /**
   * 删除所属应用的已加桌的卡片
   *
   * @param { Array<string> } formIds - 要把删除的卡片id列表。
   * @returns { Promise<number> } Promise对象，返回删除成功的卡片数量
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 16500050 - Possible cause IPC connection error. Such as the remote object does not exist.
   * @throws { BusinessError } 16501000 - Possible cause internal functional error.
   * @throws { BusinessError } 16501001 - Some Id of the forms to be operated does not exist.
   * @throws { BusinessError } 16501003 - Some form not belong to the current application.
   * @syscap SystemCapability.Ability.Form
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamiconly
   */
  function requestDeleteForms(formIds: Array<string>): Promise<number>;
}
export default formAgent;