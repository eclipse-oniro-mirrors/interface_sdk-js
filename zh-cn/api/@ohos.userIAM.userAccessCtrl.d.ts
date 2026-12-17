/*
 * Copyright (c) 2024 Huawei Device Co., Ltd.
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
 * @file 用户访问控制
 * @kit UserAuthenticationKit
 */

import userAuth from '@ohos.userIAM.userAuth';

/**
 * **userAccessCtrl**模块是OpenHarmony用户身份认证体系（UserIAM）的核心组件，专门用于认证令牌的验证和管理。该模块提供了验证认证令牌（AuthToken）的API，能够解析和验证用户身份认证结果，并返回
 * 详细的认证信息。
 * 
 * 该模块主要用于以下场景：
 * 
 * - 系统级应用需要验证用户身份认证令牌的有效性，确保访问的安全性。
 * - 需要获取认证令牌的详细信息（如认证类型、信任级别、用户ID等），用于精确识别用户身份。
 * - 需要基于认证结果进行访问控制决策的场景，实现精细化权限管理。
 *
 * @syscap SystemCapability.UserIAM.UserAuth.Core
 * @since 18 dynamic
 * @since 23 static
 */
declare namespace userAccessCtrl {
  /**
   * 校验认证令牌的完整性和时效性。使用Promise异步回调。
   *
   * 系统通过验证数字签名检查令牌是否被篡改，并根据allowableDuration判断自令牌签发以来经过的时长是否超出限制。
   * 对于定时认证令牌，系统用校验时的墙钟时间减去签发时的墙钟时间，得到自签发以来经过的时长。 仅更改设备时区不会影响该时长，但调整系统时间会改变计算出的时长。
   * 对于实时认证令牌，系统从签发时刻起使用单调时钟计时。调整系统时间不会影响该时长。
   *
   * @permission ohos.permission.USE_USER_ACCESS_MANAGER
   * @param { Uint8Array } authToken - 待验证的认证令牌。最大长度为1024字节，由用户认证通过后返回。令牌中包含用户身份认证的凭证信息，用于后续的安全操作验证。
   * @param { int } allowableDuration - 令牌签发至校验之间允许的最大时长，单位为毫秒。
   *     有效值为 -1 或 1 至 86400000（24 小时）之间的整数（含两端）。设为 -1 时，本次校验不受最大时长限制。
   * @returns { Promise<AuthToken> } Promise对象，验证成功时返回解析后的AuthToken数据，包含挑战值、认证信任等级、认证类型、用户ID等详细信息；验证失败时抛出相应错误码。
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
   *     <br>1. Mandatory parameters are left unspecified.
   *     <br>2. Incorrect parameter types.
   *     <br>3. Parameter verification failed.
   * @throws { BusinessError } 12500002 - General operation error.
   * @throws { BusinessError } 12500008 - The parameter is out of range.
   * @throws { BusinessError } 12500015 - AuthToken integrity check failed.
   * @throws { BusinessError } 12500016 - AuthToken has expired.
   * @throws { BusinessError } 12500019 - The credential bound to the token is deleted.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @since 18 dynamic
   * @since 23 static
   */
  function verifyAuthToken(authToken: Uint8Array, allowableDuration: int): Promise<AuthToken>;

  /**
   * 使用定时认证令牌兑换实时认证令牌。使用Promise异步回调。
   *
   * 仅当定时认证令牌通过完整性校验、当前时间处于任一兑换窗口内且令牌绑定的凭据仍然有效时，兑换才会成功。
   * 同一窗口内可多次兑换，每次兑换成功时均签发一个新的实时认证令牌。
   * 后续通过[verifyAuthToken()]{@link userAccessCtrl.verifyAuthToken}校验该令牌时，签发时刻按兑换时刻计算，经过时长与校验时传入的allowableDuration比较。
   * 兑换窗口关闭或兑换计划结束不影响已签发实时认证令牌的校验。
   *
   * @permission ohos.permission.USE_USER_ACCESS_MANAGER
   * @param { Uint8Array } challenge - 绑定到兑换所得令牌的挑战值。取值不能为空，且不超过32字节。
   * @param { Uint8Array } scheduledAuthToken - 待兑换的定时认证令牌。最大长度为1024字节，由用户认证通过后返回。令牌中包含用户身份认证的凭据信息，用于后续的安全操作验证。
   * @returns { Promise<Uint8Array> } Promise对象，返回兑换得到的认证令牌。
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 12500002 - General operation error.
   * @throws { BusinessError } 12500008 - The parameter is out of range.
   * @throws { BusinessError } 12500015 - AuthToken integrity check failed.
   * @throws { BusinessError } 12500016 - AuthToken has expired.
   * @throws { BusinessError } 12500018 - The current time is outside all redemption windows.
   * @throws { BusinessError } 12500019 - The credential bound to the token is deleted.
   * @throws { BusinessError } 12500020 - The caller of the redemption is different from the caller that performed
   *     the token authentication.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function redeemScheduledAuthToken(challenge: Uint8Array, scheduledAuthToken: Uint8Array): Promise<Uint8Array>;

  /**
   * 认证令牌数据。表示校验通过后返回解析后的AuthToken数据，包含认证的详细信息，如挑战值、认证信任等级、认证类型、用户ID等。
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @since 18 dynamic
   * @since 23 static
   */
  interface AuthToken {
    /**
     * 认证随机挑战值。用于防重放攻击，认证时传入的挑战值会被包含在AuthToken中，业务可通过验证此字段确认认证结果的有效性。
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 18 dynamic
     * @since 23 static
     */
    challenge: Uint8Array;

    /**
     * 认证信任等级。表示本次认证达到的安全强度等级，值为ATL1（10000）、ATL2（20000）、ATL3（30000）或ATL4（40000）。等级越高，表示活体检测能力越强、身份识别越精确。
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 18 dynamic
     * @since 23 static
     */
    authTrustLevel: userAuth.AuthTrustLevel;

    /**
     * 身份认证的凭据类型。表示本次认证使用的认证方式，如PIN（1）、FACE（2）、FINGERPRINT（4）等。
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 18 dynamic
     * @since 23 static
     */
    authType: userAuth.UserAuthType;

    /**
     * 认证令牌类型。标识令牌的签发来源，如本地认证、复用认证或协同认证。
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 18 dynamic
     * @since 23 static
     */
    tokenType: AuthTokenType;

    /**
     * 用户ID。表示完成认证的用户标识，取值为非负整数。
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 18 dynamic
     * @since 23 static
     */
    userId: int;

    /**
     * AuthToken签发后经过的时间。自AuthToken签发至当前的时间间隔，单位为毫秒。
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 18 dynamic
     * @since 23 static
     */
    timeInterval: bigint;

    /**
     * 安全用户ID。系统内部用于标识用户的安全标识，仅在特定认证场景下返回。
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 18 dynamic
     * @since 23 static
     */
    secureUid?: bigint;

    /**
     * 凭据注册ID。enrolledState中credentialDigest的原始值，反映了凭据的变更情况。
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 18 dynamic
     * @since 23 static
     */
    enrolledId?: bigint;

    /**
     * 凭据ID。表示本次认证匹配成功的凭据标识，用于关联具体的认证凭据。
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 18 dynamic
     * @since 23 static
     */
    credentialId?: bigint;

    /**
     * 定时认证令牌声明的兑换计划列表。
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    schedules?: userAuth.RedemptionSchedule[];
  }

  /**
   * 认证令牌类型枚举。该枚举定义了认证令牌的类型，用于标识令牌的签发来源。
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @since 18 dynamic
   * @since 23 static
   */
  enum AuthTokenType {
    /**
     * 本地认证令牌。基于本地认证结果签发的身份验证令牌，表示用户在本设备上完成了身份认证。
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 18 dynamic
     * @since 23 static
     */
    TOKEN_TYPE_LOCAL_AUTH = 0,

    /**
     * 本地重签令牌。基于复用的身份认证结果重新签发的身份验证令牌，表示本次认证结果是从之前的认证结果复用而来。
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 18 dynamic
     * @since 23 static
     */
    TOKEN_TYPE_LOCAL_RESIGN = 1,

    /**
     * 协同认证令牌。基于多个设备协同认证结果签发的身份验证令牌，表示用户通过多设备协同完成了身份认证。
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 18 dynamic
     * @since 23 static
     */
    TOKEN_TYPE_COAUTH = 2,

    /**
     * 定时认证令牌。可在声明的兑换计划窗口内兑换为实时认证令牌。
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    TOKEN_TYPE_SCHEDULED_AUTH = 3
  }
}

export default userAccessCtrl;