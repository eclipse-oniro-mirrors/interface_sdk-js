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
 * @file Virtual application management
 * @kit MDMKit
 */

import common from './@ohos.enterprise.common';

/**
 * The **virtualManager** module provides virtual application management capabilities.
 *
 * @syscap SystemCapability.Customization.EnterpriseDeviceManager
 * @stagemodelonly
 * @since 26.1.0
 */
declare namespace virtualManager {
  /**
   * Adds applications to the running blocklist. On a product with the vendor runtime-disposal extension, the
   * applications in the blocklist cannot run after being added.
   * For example, an enterprise can add non-enterprise or unauthorized applications to the running blocklist to prevent
   * them from running on enterprise devices. This is a synchronous API and may block the main thread during the call.
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_VIRTUAL
   * @param { Array<string> } packageNames - Names of the applications to be added to the running blocklist.
   *     A maximum of 200 unique application names is allowed in a single call and in the merged list.
   * @param { number } accountId - User account ID.
   *     <br>The value must be greater than or equal to 0.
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
   * Removes applications from the running blocklist. On a product with the vendor runtime-disposal extension, the
   * applications can run normally after being removed by all administrators.
   * For example, an enterprise can remove applications that no longer need to be blocked. This is a
   * synchronous API and may block the main thread during the call.
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_VIRTUAL
   * @param { Array<string> } packageNames - Names of the applications to be removed from the running blocklist.
   *     A maximum of 200 unique application names is allowed in a single call.
   * @param { number } accountId - User account ID.
   *     <br>The value must be greater than or equal to 0.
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
   * Obtains the applications in the running blocklist. This is a synchronous API and may block the main thread during
   * the call.
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_VIRTUAL
   * @param { number } accountId - User account ID.
   *     <br>The value must be greater than or equal to 0.
   * @param { common.QueryPolicy } [queryPolicy] - Query policy. The default value is
   *     {@link common.QueryPolicy.SELF}. An invalid numeric value is also handled as SELF.
   * @returns { Array<string> } Names of the applications in the running blocklist.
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
