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
 * @file 虚拟应用管理
 * @kit MDMKit
 */

import common from './@ohos.enterprise.common';

/**
 * **virtualManager**模块提供虚拟应用管理能力。
 *
 * @syscap SystemCapability.Customization.EnterpriseDeviceManager
 * @stagemodelonly
 * @since 26.1.0
 */
declare namespace virtualManager {
  /**
   * 将应用添加至运行禁止名单。在具备厂商运行处置扩展的产品上，添加后名单中的应用无法运行。
   * 例如，企业可将非企业应用或未授权应用添加至运行禁止名单，防止其在企业设备上运行。
   * 本接口为同步接口，调用期间可能阻塞主线程。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_VIRTUAL
   * @param { Array<string> } packageNames - 待添加至禁止名单的应用包名数组。
   *     单次调用及合并名单最多支持200个去重后的应用包名。
   * @param { number } accountId - 用户账号ID，取值需大于等于0。
   *     <br>取值应≥0。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200006 - The specified account ID is invalid.
   * @throws { BusinessError } 9200012 - Parameter verification failed.
   * @throws { BusinessError } 9200016 - Service timeout.
   * @throws { BusinessError } 9200019 - The policy list has exceeded the limit.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  function addDisallowedRunningApps(packageNames: Array<string>, accountId: number): void;

  /**
   * 将应用从运行禁止名单中移除。在具备厂商运行处置扩展的产品上，所有管理员均移除后，应用可正常运行。
   * 例如，当企业不再需要禁止某些应用运行时，可将其从禁止名单中移除。
   * 本接口为同步接口，调用期间可能阻塞主线程。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_VIRTUAL
   * @param { Array<string> } packageNames - 待从禁止名单中移除的应用包名数组。
   *     单次调用最多支持200个去重后的应用包名。
   * @param { number } accountId - 用户账号ID，取值需大于等于0。
   *     <br>取值应≥0。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200006 - The specified account ID is invalid.
   * @throws { BusinessError } 9200012 - Parameter verification failed.
   * @throws { BusinessError } 9200016 - Service timeout.
   * @throws { BusinessError } 9200019 - The policy list has exceeded the limit.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  function removeDisallowedRunningApps(packageNames: Array<string>, accountId: number): void;

  /**
   * 获取应用运行禁止名单。本接口为同步接口，调用期间可能阻塞主线程。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_VIRTUAL
   * @param { number } accountId - 用户账号ID，取值需大于等于0。
   *     <br>取值应≥0。
   * @param { common.QueryPolicy } [queryPolicy] - 查询策略。缺省为{@link common.QueryPolicy.SELF}；
   *     非法数值同样按SELF处理。
   * @returns { Array<string> } 返回运行禁止名单中的应用包名。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200006 - The specified account ID is invalid.
   * @throws { BusinessError } 9200012 - Parameter verification failed.
   * @throws { BusinessError } 9200016 - Service timeout.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  function getDisallowedRunningApps(accountId: number, queryPolicy?: common.QueryPolicy): Array<string>;
}

export default virtualManager;
