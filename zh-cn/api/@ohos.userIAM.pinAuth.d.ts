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
 * @file PIN码认证
 * @kit UserAuthenticationKit
 */
/**
 * **pinAuth**模块是OpenHarmony用户身份和访问管理（UserIAM）体系的组成部分，专用于PIN认证管理。
 * 本模块提供系统应用配置PIN码认证安全策略的接口。
 *
 * @syscap SystemCapability.UserIAM.UserAuth.Core
 * @systemapi Hide this for inner system use.
 * @stagemodelonly
 * @since 26.1.0 dynamic&static
 */

declare namespace pinAuth {
  /**
   * 设置PIN码有效期。设置策略后，当PIN码过期时，会弹出安全提示要求用户重置PIN码。
   *
   * @permission ohos.permission.USE_USER_ACCESS_MANAGER
   * @param { long } validityPeriod - PIN码有效时间。合法有效值为大于0并且小于2的50次方。
   *     <br>单位：毫秒。
   * @param { int } [userId] - 用户ID。如果该参数未传入，则为全局配置；否则为指定用户的个体配置。
   *     个体配置优先于全局配置；不存在个体配置时，使用全局配置。
   *     <br>取值限定为整数。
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
   * 获取PIN码有效期。
   * 如果存在指定用户的个体配置，则返回个体配置；否则返回全局配置。
   *
   * @permission ohos.permission.USE_USER_ACCESS_MANAGER
   * @param { int } [userId] - 用户ID。如果该参数未传入，则查询全局配置；否则查询指定用户的个体配置。
   *     个体配置优先于全局配置；不存在个体配置时，使用全局配置。
   *     <br>取值限定为整数。
   * @returns { long | undefined } PIN码有效时间，单位为毫秒。如果个体配置和全局配置均未设置，则返回undefined。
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
   * 清除PIN码有效期策略。清除策略后，PIN码将不再过期。
   *
   * @permission ohos.permission.USE_USER_ACCESS_MANAGER
   * @param { int } [userId] - 用户ID。如果该参数未传入，则清除全局配置；否则清除指定用户的个体配置。
   *     <br>取值限定为整数。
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
   * 设置PIN码删除功能的禁用状态。设置策略后，功能禁用时用户无法删除PIN码。
   *
   * @permission ohos.permission.USE_USER_ACCESS_MANAGER
   * @param { boolean } isDisabled - 是否禁用PIN码删除功能。true表示禁用。
   * @param { int } [userId] - 用户ID。如果该参数未传入，则为全局配置；否则为指定用户的个体配置。
   *     个体配置优先于全局配置；不存在个体配置时，使用全局配置。
   *     <br>取值限定为整数。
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
   * 获取PIN码删除功能的禁用状态。
   *
   * @permission ohos.permission.USE_USER_ACCESS_MANAGER
   * @param { int } [userId] - 用户ID。如果该参数未传入，则查询全局配置；否则查询指定用户的个体配置。
   *     个体配置优先于全局配置；不存在个体配置时，使用全局配置。
   *     <br>取值限定为整数。
   * @returns { boolean | undefined } 如果禁用PIN码删除功能，则返回true；否则返回false。如果个体配置和全局配置均未设置，则返回undefined。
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
   * 清除PIN码删除功能的禁用状态。
   * 清除策略后，用户可以重新删除PIN码。
   *
   * @permission ohos.permission.USE_USER_ACCESS_MANAGER
   * @param { int } [userId] - 用户ID。如果该参数未传入，则清除全局配置；否则清除指定用户的个体配置。
   *     <br>取值限定为整数。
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
   * 设置更改PIN码时要检查的最近历史PIN码数。设置策略后，用户更改PIN码时不能重用指定数量的最近历史PIN码。
   *
   * @permission ohos.permission.USE_USER_ACCESS_MANAGER
   * @param { int } historyRange - 要检查的最近历史PIN码的数量。取值范围为1~5。
   *     <br>取值限定为整数。
   * @param { int } [userId] - 用户ID。如果该参数未传入，则为全局配置；否则为指定用户的个体配置。
   *     个体配置优先于全局配置；不存在个体配置时，使用全局配置。
   *     <br>取值限定为整数。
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
   * 获取更改PIN码时要检查的最近历史PIN码数。
   * 如果存在指定用户的个体配置，则返回个体配置；否则返回全局配置。
   *
   * @permission ohos.permission.USE_USER_ACCESS_MANAGER
   * @param { int } [userId] - 用户ID。如果该参数未传入，则查询全局配置；否则查询指定用户的个体配置。
   *     个体配置优先于全局配置；不存在个体配置时，使用全局配置。
   *     <br>取值限定为整数。
   * @returns { int | undefined } 要检查的最近历史PIN码数。如果个体配置和全局配置均未设置，则返回undefined。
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
   * 清除PIN码历史检查范围策略。清除策略后，用户在更改PIN码时可以重用任何历史PIN码。
   *
   * @permission ohos.permission.USE_USER_ACCESS_MANAGER
   * @param { int } [userId] - 用户ID。如果该参数未传入，则清除全局配置；否则清除指定用户的个体配置。
   *     <br>取值限定为整数。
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
   * PIN码复杂度检查策略及说明。
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  interface PinComplexityPolicy {
    /**
     * PIN码复杂度检查正则表达式。
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    complexityReg: string;

    /**
     * PIN码复杂度策略说明。
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    policyDescription: string;
  }

  /**
   * 设置PIN码复杂度检查策略和描述信息。设置策略后，用户新注册和修改的PIN码必须匹配指定的复杂度正则表达式。
   *
   * @permission ohos.permission.USE_USER_ACCESS_MANAGER
   * @param { PinComplexityPolicy } policy - PIN码复杂度检查策略及说明。policy中的complexityReg和policyDescription不能为空。
   * @param { int } [userId] - 用户ID。如果该参数未传入，则为全局配置；否则为指定用户的个体配置。
   *     个体配置优先于全局配置；不存在个体配置时，使用全局配置。
   *     <br>取值限定为整数。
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
   * 获取PIN码复杂度检查策略和描述。
   * 如果存在指定用户的个体配置，则返回个体配置；否则返回全局配置。
   *
   * @permission ohos.permission.USE_USER_ACCESS_MANAGER
   * @param { int } [userId] - 用户ID。如果该参数未传入，则查询全局配置；否则查询指定用户的个体配置。
   *     个体配置优先于全局配置；不存在个体配置时，使用全局配置。
   *     <br>取值限定为整数。
   * @returns { PinComplexityPolicy | undefined } PIN码复杂度检查策略及说明。如果个体配置和全局配置均未设置，则返回undefined。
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
   * 清除PIN码复杂度检查策略。清除策略后，将不再进行PIN码复杂度检查。
   *
   * @permission ohos.permission.USE_USER_ACCESS_MANAGER
   * @param { int } [userId] - 用户ID。如果该参数未传入，则清除全局配置；否则清除指定用户的个体配置。
   *     <br>取值限定为整数。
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