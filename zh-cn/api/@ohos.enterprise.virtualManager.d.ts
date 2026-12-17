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
 * @file 虚拟服务管理
 * @kit MDMKit
 */

import common from './@ohos.enterprise.common';

/**
 * **virtualManager**模块提供虚拟设备管理能力。
 *
 * @syscap SystemCapability.Customization.EnterpriseDeviceManager
 * @stagemodelonly
 * @since 26.1.0
 */
declare namespace virtualManager {
  /**
   * 将应用添加至应用卸载禁止名单。添加后，名单中的应用无法被卸载。例如，企业可将必要的企业应用添加至卸载禁止名单，
   * 防止其被误卸载，保障企业设备管理的安全。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_VIRTUAL
   * @param { Array<string> } packageNames - 待添加至禁止名单的应用包名数组。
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
  function addDisallowedUninstallApps(packageNames: Array<string>, accountId: number): void;

  /**
   * 将应用从应用卸载禁止名单中移除。移除后，应用可正常卸载。例如，当企业不再需要保护某些应用时，可将其从禁止名单中移除，
   * 以允许正常卸载。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_VIRTUAL
   * @param { Array<string> } packageNames - 待从禁止名单中移除的应用包名数组。
   * @param { number } accountId - 用户账号ID，取值需大于等于0。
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
  function removeDisallowedUninstallApps(packageNames: Array<string>, accountId: number): void;

  /**
   * 获取应用卸载禁止名单。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_VIRTUAL
   * @param { number } accountId - 用户账号ID，取值需大于等于0。
   *     <br>取值应≥0。
   * @param { common.QueryPolicy } [queryPolicy] - 查询策略。
   * @returns { Array<string> } 返回卸载禁止名单中的应用包名。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200006 - The specified account ID is invalid.
   * @throws { BusinessError } 9200016 - Service timeout.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  function getDisallowedUninstallApps(accountId: number, queryPolicy?: common.QueryPolicy): Array<string>;

  /**
   * 在虚拟设备上安装应用。例如，企业可在虚拟设备上安装指定的企业应用，以满足企业设备管理和测试的需求。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_VIRTUAL
   * @param { Array<string> } filePaths - 应用安装包文件路径数组。
   * @param { number } accountId - 用户账号ID，取值需大于等于0。
   * @returns { Promise<void> } Promise对象，无返回结果。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200006 - The specified account ID is invalid.
   * @throws { BusinessError } 9200016 - Service timeout.
   * @throws { BusinessError } 9201072 - Invalid path.
   * @throws { BusinessError } 9201088 - The virtual machine has not been started.
   * @throws { BusinessError } 9201089 - The number of installation packages exceeds the upper limit.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  function installVirtualApp(filePaths: Array<string>, accountId: number): Promise<void>;
  
  /**
   * 将应用添加至安装允许名单。添加后，仅名单中的应用可被安装。例如，企业可仅将已批准的企业应用添加至安装允许名单，
   * 以确保企业设备上仅安装经授权的应用。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_VIRTUAL
   * @param { Array<string> } packageNames - 待添加至允许名单的应用包名数组。
   * @param { number } accountId - 用户账号ID，取值需大于等于0。
   *     <br>取值应≥0。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200006 - The specified account ID is invalid.
   * @throws { BusinessError } 9200010 - A conflict policy has been configured.
   * @throws { BusinessError } 9200012 - Parameter verification failed.
   * @throws { BusinessError } 9200016 - Service timeout.
   * @throws { BusinessError } 9200019 - The policy list has exceeded the limit.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  function addAllowedInstallApps(packageNames: Array<string>, accountId: number): void;

  /**
   * 将应用从安装允许名单中移除。移除后，仅允许名单中应用可被安装的限制解除。例如，当企业不再需要限制应用安装时，
   * 可将应用从允许名单中移除。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_VIRTUAL
   * @param { Array<string> } packageNames - 待从允许名单中移除的应用包名数组。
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
  function removeAllowedInstallApps(packageNames: Array<string>, accountId: number): void;

  /**
   * 获取应用安装允许名单。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_VIRTUAL
   * @param { number } accountId - 用户账号ID，取值需大于等于0。
   *     <br>取值应≥0。
   * @param { common.QueryPolicy } [queryPolicy] - 查询策略。
   * @returns { Array<string> } 返回安装允许名单中的应用包名。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200006 - The specified account ID is invalid.
   * @throws { BusinessError } 9200016 - Service timeout.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  function getAllowedInstallApps(accountId: number, queryPolicy?: common.QueryPolicy): Array<string>;

  /**
   * 将应用添加至应用安装禁止名单。添加后，名单中的应用无法被安装。例如，企业可将非企业应用或未授权应用添加至安装禁止名单，
   * 防止其被安装到企业设备上。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_VIRTUAL
   * @param { Array<string> } packageNames - 待添加至禁止名单的应用包名数组。
   * @param { number } accountId - 用户账号ID，取值需大于等于0。
   *     <br>取值应≥0。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200006 - The specified account ID is invalid.
   * @throws { BusinessError } 9200010 - A conflict policy has been configured.
   * @throws { BusinessError } 9200012 - Parameter verification failed.
   * @throws { BusinessError } 9200016 - Service timeout.
   * @throws { BusinessError } 9200019 - The policy list has exceeded the limit.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  function addDisallowedInstallApps(packageNames: Array<string>, accountId: number): void;

  /**
   * 将应用从应用安装禁止名单中移除。移除后，应用可正常安装。例如，当企业不再需要禁止安装某些应用时，可将其从禁止名单中移除。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_VIRTUAL
   * @param { Array<string> } packageNames - 待从禁止名单中移除的应用包名数组。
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
  function removeDisallowedInstallApps(packageNames: Array<string>, accountId: number): void;

  /**
   * 获取应用安装禁止名单。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_VIRTUAL
   * @param { number } accountId - 用户账号ID，取值需大于等于0。
   *     <br>取值应≥0。
   * @param { common.QueryPolicy } [queryPolicy] - 查询策略。
   * @returns { Array<string> } 返回安装禁止名单中的应用包名。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200006 - The specified account ID is invalid.
   * @throws { BusinessError } 9200016 - Service timeout.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  function getDisallowedInstallApps(accountId: number, queryPolicy?: common.QueryPolicy): Array<string>;
  
  /**
   * 将应用添加至运行禁止名单。添加后，名单中的应用无法运行。例如，企业可将非企业应用或未授权应用添加至运行禁止名单，
   * 防止其在企业设备上运行。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_VIRTUAL
   * @param { Array<string> } packageNames - 待添加至禁止名单的应用包名数组。
   * @param { number } accountId - 用户账号ID，取值需大于等于0。
   *     <br>取值应≥0。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200006 - The specified account ID is invalid.
   * @throws { BusinessError } 9200016 - Service timeout.
   * @throws { BusinessError } 9200019 - The policy list has exceeded the limit.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  function addDisallowedRunningApps(packageNames: Array<string>, accountId: number): void;

  /**
   * 将应用从运行禁止名单中移除。移除后，应用可正常运行。例如，当企业不再需要禁止某些应用运行时，可将其从禁止名单中移除。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_VIRTUAL
   * @param { Array<string> } packageNames - 待从禁止名单中移除的应用包名数组。
   * @param { number } accountId - 用户账号ID，取值需大于等于0。
   *     <br>取值应≥0。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200006 - The specified account ID is invalid.
   * @throws { BusinessError } 9200016 - Service timeout.
   * @throws { BusinessError } 9200019 - The policy list has exceeded the limit.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  function removeDisallowedRunningApps(packageNames: Array<string>, accountId: number): void;

  /**
   * 获取应用运行禁止名单。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_VIRTUAL
   * @param { number } accountId - 用户账号ID，取值需大于等于0。
   *     <br>取值应≥0。
   * @param { common.QueryPolicy } [queryPolicy] - 查询策略。
   * @returns { Array<string> } 返回运行禁止名单中的应用包名。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200006 - The specified account ID is invalid.
   * @throws { BusinessError } 9200016 - Service timeout.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  function getDisallowedRunningApps(accountId: number, queryPolicy?: common.QueryPolicy): Array<string>;
}

export default virtualManager;
