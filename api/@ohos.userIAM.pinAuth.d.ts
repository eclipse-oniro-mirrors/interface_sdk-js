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
 * @file PIN authentication
 * @kit UserAuthenticationKit
 */

/**
 * The **pinAuth** module is part of the OpenHarmony User Identity and Access Management(UserIAM) system and is
 * dedicated to PIN authentication management. This module provides an interface for system applications to configure
 * PIN authentication security policies.
 *
 * @syscap SystemCapability.UserIAM.UserAuth.Core
 * @systemapi Hide this for inner system use.
 * @stagemodelonly
 * @since 26.1.0 dynamic&static
 */
declare namespace pinAuth {
  /**
   * Set the validity period of the PIN. After the policy is set, when the PIN expires, a security message is displayed,
   * asking the user to reset the PIN.
   *
   * @permission ohos.permission.USE_USER_ACCESS_MANAGER
   * @param { long } validityPeriod - Validity period of a PIN. Valid values are greater than 0 and less than 2 to
   *     the 50th power.
   *     <br>Unit: ms.
   * @param { int } [userId] - User ID. If this parameter is not specified, the global configuration is used.
   *     Otherwise, it is configured for the individual of the specified user.
   *     Individual configuration takes precedence over global configuration; If no individual configuration exists, the
   *     global configuration is used.
   *     <br>The value must be an integer.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 12500002 - General operation error.
   * @throws { BusinessError } 12500008 - The parameter is out of range.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function setPinValidityPeriod(validityPeriod: long, userId?: int): void;

  /**
   * Obtains the validity period of the PIN. If the individual configuration of the specified user exists, the
   * individual configuration is returned. Otherwise, the global configuration is returned.
   *
   * @permission ohos.permission.USE_USER_ACCESS_MANAGER
   * @param { int } [userId] - User ID. If this parameter is not specified, the global configuration is queried.
   *     Otherwise, query the individual configuration of the specified user.
   *     Individual configuration takes precedence over global configuration; If no individual configuration exists, the
   *     global configuration is used.
   *     <br>The value must be an integer.
   * @returns { long | undefined }Validity period of a PIN, in milliseconds. If neither the individual configuration
   *     nor the global configuration is set, undefined is returned.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 12500002 - General operation error.
   * @throws { BusinessError } 12500008 - The parameter is out of range.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function getPinValidityPeriod(userId?: int): long | undefined;

  /**
   * Clears the PIN validity period policy. After the policy is cleared, the PIN will no longer expire.
   *
   * @permission ohos.permission.USE_USER_ACCESS_MANAGER
   * @param { int } [userId] - User ID. If this parameter is not specified, the global configuration is cleared.
   *     Otherwise, clear the individual configuration of the specified user.
   *     <br>The value must be an integer.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 12500002 - General operation error.
   * @throws { BusinessError } 12500008 - The parameter is out of range.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function clearPinValidityPeriod(userId?: int): void;

  /**
   * Disables the PIN deletion function. After the policy is set, the user cannot delete the PIN code when the feature
   * is disabled.
   *
   * @permission ohos.permission.USE_USER_ACCESS_MANAGER
   * @param { boolean } isDisabled - Indicates whether to disable the PIN deletion function. The value true
   *     indicates that the function is disabled.
   * @param { int } [userId] - User ID. If this parameter is not specified, the global configuration is used.
   *     Otherwise, it is configured for the individual of the specified user.
   *     Individual configuration takes precedence over global configuration; If no individual configuration exists, the
   *     global configuration is used.
   *     <br>The value must be an integer.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 12500002 - General operation error.
   * @throws { BusinessError } 12500008 - The parameter is out of range.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function setPinDeletionDisabledState(isDisabled: boolean, userId?: int): void;

  /**
   * Obtains the disabling status of the PIN deletion function.
   *
   * @permission ohos.permission.USE_USER_ACCESS_MANAGER
   * @param { int } [userId] - User ID. If this parameter is not specified, the global configuration is queried.
   *     Otherwise, query the individual configuration of the specified user.
   *     Individual configuration takes precedence over global configuration; If no individual configuration exists, the
   *     global configuration is used.
   *     <br>The value must be an integer.
   * @returns { boolean | undefined }If the PIN deletion function is disabled, true is returned. Otherwise, false is
   *     returned. If neither the individual configuration nor the global configuration is set, undefined is returned.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 12500002 - General operation error.
   * @throws { BusinessError } 12500008 - The parameter is out of range.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function getPinDeletionDisabledState(userId?: int): boolean | undefined;

  /**
   * Clears the disabled status of the PIN deletion function. After the policy is cleared, the user can delete the PIN
   * again.
   *
   * @permission ohos.permission.USE_USER_ACCESS_MANAGER
   * @param { int } [userId] - User ID. If this parameter is not specified, the global configuration is cleared.
   *     Otherwise, clear the individual configuration of the specified user.
   *     <br>The value must be an integer.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 12500002 - General operation error.
   * @throws { BusinessError } 12500008 - The parameter is out of range.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function clearPinDeletionDisabledState(userId?: int): void;

  /**
   * Sets the number of recent history PINs to check when changing PINs. After the policy is set, users cannot reuse the
   * specified number of recent history PINs when changing PINs.
   *
   * @permission ohos.permission.USE_USER_ACCESS_MANAGER
   * @param { int } historyRange - The number of recent history PINs to check. The value ranges from 1 to 5.
   *     <br>The value must be an integer.
   * @param { int } [userId] - User ID. If this parameter is not specified, the global configuration is used.
   *     Otherwise, the configuration is for the individual of the specified user.
   *     Individual configuration takes precedence over global configuration; If no individual configuration exists, the
   *     global configuration is used.
   *     <br>The value must be an integer.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 12500002 - General operation error.
   * @throws { BusinessError } 12500008 - The parameter is out of range.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function setPinHistoryCheckRange(historyRange: int, userId?: int): void;

  /**
   * Gets the number of recent historical PINs to check when changing PINs. If the individual configuration of the
   * specified user exists, the individual configuration is returned. Otherwise, the global configuration is returned.
   *
   * @permission ohos.permission.USE_USER_ACCESS_MANAGER
   * @param { int } [userId] - User ID. If this parameter is not specified, the global configuration is queried.
   *     Otherwise, query the individual configuration of the specified user.
   *     Individual configuration takes precedence over global configuration; If no individual configuration exists, the
   *     global configuration is used.
   *     <br>The value must be an integer.
   * @returns { int | undefined }Number of recent history PINs to check. If neither the individual configuration nor
   *     the global configuration is set, undefined is returned.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 12500002 - General operation error.
   * @throws { BusinessError } 12500008 - The parameter is out of range.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function getPinHistoryCheckRange(userId?: int): int | undefined;

  /**
   * This command is used to clear the historical PIN check range policy. After the policy is cleared, users can reuse
   * any historical PIN when changing PINs.
   *
   * @permission ohos.permission.USE_USER_ACCESS_MANAGER
   * @param { int } [userId] - User ID. If this parameter is not specified, the global configuration is cleared.
   *     Otherwise, clear the individual configuration of the specified user.
   *     <br>The value must be an integer.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 12500002 - General operation error.
   * @throws { BusinessError } 12500008 - The parameter is out of range.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function clearPinHistoryCheckRange(userId?: int): void;

  /**
   * PIN complexity check policy and description.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  interface PinComplexityPolicy {
    /**
     * Regular expression for checking PIN complexity.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    complexityReg: string;

    /**
     * Description of the PIN complexity policy.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    policyDescription: string;
  }

  /**
   * Set the PIN complexity check policy and description. After the policy is set, the new registered and modified PINs
   * must match the specified complexity regular expression.
   *
   * @permission ohos.permission.USE_USER_ACCESS_MANAGER
   * @param { PinComplexityPolicy } policy - PIN complexity check policy and description. ComplexityReg and
   *     policyDescription in policy cannot be empty.
   * @param { int } [userId] - User ID. If this parameter is not specified, the global configuration is used.
   *     Otherwise, it is configured for the individual of the specified user.
   *     Individual configuration takes precedence over global configuration; If no individual configuration exists, the
   *     global configuration is used.
   *     <br>The value must be an integer.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 12500002 - General operation error.
   * @throws { BusinessError } 12500008 - The parameter is out of range.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function setPinComplexityPolicy(policy: PinComplexityPolicy, userId?: int): void;

  /**
   * Obtains the PIN complexity check policy and description. If the individual configuration of the specified user
   * exists, the individual configuration is returned. Otherwise, the global configuration is returned.
   *
   * @permission ohos.permission.USE_USER_ACCESS_MANAGER
   * @param { int } [userId] - User ID. If this parameter is not specified, the global configuration is queried.
   *     Otherwise, query the individual configuration of the specified user.
   *     Individual configuration takes precedence over global configuration; If no individual configuration exists, the
   *     global configuration is used.
   *     <br>The value must be an integer.
   * @returns { PinComplexityPolicy | undefined }PIN complexity check policy and description. If neither the
   *     individual configuration nor the global configuration is set, undefined is returned.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 12500002 - General operation error.
   * @throws { BusinessError } 12500008 - The parameter is out of range.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function getPinComplexityPolicy(userId?: int): PinComplexityPolicy | undefined;

  /**
   * Clears the PIN complexity check policy. After the policy is cleared, PIN complexity check is not performed.
   *
   * @permission ohos.permission.USE_USER_ACCESS_MANAGER
   * @param { int } [userId] - User ID. If this parameter is not specified, the global configuration is cleared.
   *     Otherwise, clear the individual configuration of the specified user.
   *     <br>The value must be an integer.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 12500002 - General operation error.
   * @throws { BusinessError } 12500008 - The parameter is out of range.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function clearPinComplexityPolicy(userId?: int): void;
}

export default pinAuth;