/*
 * Copyright (c) 2023-2026 Huawei Device Co., Ltd.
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
 * @file User Authentication
 * @kit UserAuthenticationKit
 */

/*** if arkts dynamic */
import type { AsyncCallback } from './@ohos.base';
/*** endif */
/*** if arkts static */
import Context from './application/Context';
import window from '@ohos.window';
/*** endif */
/**
 * The **userAuth** module is the core module for user authentication in OpenHarmony. It provides authentication
 * capabilities in scenarios such as device unlocking, payment verification, and application login.
 *
 * This module supports multiple biometric authentication methods (face, fingerprint) and password authentication (PIN),
 * and provides various security trust levels. Since API version 26.0.0, the companion device authentication mode is
 * added.
 *
 * This module applies to the following scenarios:
 *
 * - Device unlocking authentication.
 * - Financial payment verification.
 * - Application login protection.
 * - Confirmation for sensitive operations.
 *
 * @syscap SystemCapability.UserIAM.UserAuth.Core
 * @atomicservice [since 12]
 * @since 6 dynamic
 * @since 23 static
 */
declare namespace userAuth {
  /**
   * Maximum valid duration of the reuse unlock authentication result, with a value of 300000 milliseconds (5 minutes).
   * It is used to limit the maximum duration for reusing an authentication result, preventing the security risk caused
   * by reusing an expired authentication result for a long time. This constant can be used as the maximum value of the
   * **reuseDuration** parameter in [ReuseUnlockResult]{@link userAuth.ReuseUnlockResult}.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @atomicservice
   * @since 12 dynamic
   */
  const MAX_ALLOWABLE_REUSE_DURATION: 300000;
  /**
   * Maximum validity period of the multiplexing unlocking authentication result. The value is 300000 ms(5 minutes).
   * This parameter specifies the maximum duration for reusing authentication results to prevent security risks caused
   * by reusing expired authentication results for a long time.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @stagemodelonly
   * @since 23 static
   */
  const MAX_ALLOWABLE_REUSE_DURATION: int;

  /**
   * Permanent freeze duration, with a value of 0x7fffffff milliseconds. When the number of authentication failures
   * reaches the upper limit, the authenticator enters the permanent freeze state, and PIN authentication is required to
   * unlock it. This value is used to identify the permanent freeze state of the authenticator and can be returned
   * through the **lockoutDuration** field of [AuthLockState]{@link userAuth.AuthLockState}.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @atomicservice
   * @since 22 dynamic
   */
  const PERMANENT_LOCKOUT_DURATION: int = 0x7fffffff;

  /**
   * Permanent freezing time. The value is 0x7fffffff, in milliseconds. When the number of authentication failures
   * reaches the upper limit, the authenticator enters the permanently frozen state. In this case, the authenticator can
   * be unlocked only after the PIN authentication is passed.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @stagemodelonly
   * @since 23 static
   */
  const PERMANENT_LOCKOUT_DURATION: int;

  /**
   * Enumerates the authentication results.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @since 6 dynamiconly
   * @deprecated since 8
   * @useinstead userAuth.UserAuthResultCode
   */
  export enum AuthenticationResult {
    /**
     * The device does not support the current authentication mode.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 6 dynamiconly
     * @deprecated since 8
     * @useinstead userAuth.ResultCode.TYPE_NOT_SUPPORT
     */
    NO_SUPPORT = -1,

    /**
     * The authentication is successful.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 6 dynamiconly
     * @deprecated since 8
     * @useinstead userAuth.ResultCode.SUCCESS
     */
    SUCCESS = 0,

    /**
     * The feature comparison failed.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 6 dynamiconly
     * @deprecated since 8
     * @useinstead userAuth.ResultCode.FAIL
     */
    COMPARE_FAILURE = 1,

    /**
     * The authentication was canceled by the user.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 6 dynamiconly
     * @deprecated since 8
     * @useinstead userAuth.ResultCode.CANCELED
     */
    CANCELED = 2,

    /**
     * The authentication has timed out.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 6 dynamiconly
     * @deprecated since 8
     * @useinstead userAuth.ResultCode.TIMEOUT
     */
    TIMEOUT = 3,

    /**
     * The camera failed to start.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 6 dynamiconly
     * @deprecated since 8
     */
    CAMERA_FAIL = 4,

    /**
     * The authentication service is not available. Try again later.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 6 dynamiconly
     * @deprecated since 8
     * @useinstead userAuth.ResultCode.BUSY
     */
    BUSY = 5,

    /**
     * The authentication parameters are invalid.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 6 dynamiconly
     * @deprecated since 8
     * @useinstead userAuth.ResultCode.INVALID_PARAMETERS
     */
    INVALID_PARAMETERS = 6,

    /**
     * The user account is locked because the number of authentication failures has reached the threshold.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 6 dynamiconly
     * @deprecated since 8
     * @useinstead userAuth.ResultCode.LOCKED
     */
    LOCKED = 7,

    /**
     * No authentication credential is registered.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 6 dynamiconly
     * @deprecated since 8
     * @useinstead userAuth.ResultCode.NOT_ENROLLED
     */
    NOT_ENROLLED = 8,

    /**
     * Other errors.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 6 dynamiconly
     * @deprecated since 8
     * @useinstead userAuth.ResultCode.GENERAL_ERROR
     */
    GENERAL_ERROR = 100
  }

  /**
   * Enumerates the authentication types.
   *
   * @unionmember { 'ALL' } Reserved parameter. Authentication of the **ALL** type is not supported in the current
   *     version.
   * @unionmember { 'FACE_ONLY' } Face authentication.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @since 6 dynamiconly
   * @deprecated since 8
   * @useinstead userAuth.UserAuthType
   */
  type AuthType = 'ALL' | 'FACE_ONLY';

  /**
   * Enumerates the authentication security levels.
   *
   * @unionmember { 'S1' } Authentication trust level 1. The authentication of this level can identify individual users
   *     and provides certain liveness detection capabilities. It is usually used in service risk control and query of
   *     general personal data.
   * @unionmember { 'S2' } Authentication trust level 2. The authentication of this level can accurately identify
   *     individual users and provides certain liveness detection capabilities. It is usually used in scenarios such as
   *     application logins and keeping the unlocking state of a device.
   * @unionmember { 'S3' } Authentication trust level 3. The authentication of this level can accurately identify
   *     individual users and provides strong liveness detection capabilities. It is usually used in scenarios such as
   *     unlocking a device.
   * @unionmember { 'S4' } Authentication trust level 4. The authentication of this level can identify individual users
   *     with high precision and provides powerful liveness detection capabilities. It is usually used in scenarios such
   *     as small-amount payment.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @since 6 dynamiconly
   * @deprecated since 8
   * @useinstead userAuth.AuthTrustLevel
   */
  type SecureLevel = 'S1' | 'S2' | 'S3' | 'S4';

  /**
   * Provides APIs for managing the **Authenticator** object.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @since 6 dynamiconly
   * @deprecated since 8
   * @useinstead userAuth.AuthInstance
   */
  interface Authenticator {
    /**
     * Starts user authentication. This API uses an asynchronous callback to return the result.
     *
     * @permission ohos.permission.ACCESS_BIOMETRIC
     * @param { AuthType } type - Authentication type. Currently, only **FACE_ONLY** is supported.
     *     <br>**ALL** is a reserved parameter. Authentication of the **ALL** type is not supported in the current
     *     version.
     * @param { SecureLevel } level - Security level of the authentication. It can be **S1** (lowest), **S2**, **S3**,
     *     or **S4** (highest).
     *     <br>Devices capable of 3D facial recognition support S3 and lower-level authentication.
     *     <br>Devices capable of 2D facial recognition support S2 and lower-level authentication.
     * @param { AsyncCallback<number> } callback - Callback used to return the result. **number** indicates the
     *     [AuthenticationResult]{@link userAuth.AuthenticationResult}.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 6 dynamiconly
     * @deprecated since 8
     * @useinstead userAuth.AuthInstance.start
     */
    execute(type: AuthType, level: SecureLevel, callback: AsyncCallback<number>): void;

    /**
     * Starts user authentication. This API uses a promise to return the result.
     *
     * @permission ohos.permission.ACCESS_BIOMETRIC
     * @param { AuthType } type - Authentication type. Currently, only "FACE_ONLY" is supported.
     *     <br>ALL is a reserved parameter. The current version does not support ALL-type authentication.
     * @param { SecureLevel } level - Security level of the authentication. It can be "S1" (lowest), "S2", "S3", or "S4"
     *     (highest).
     *     <br>Devices capable of 3D facial recognition support S3 and lower-level authentication.
     *     <br>Devices capable of 2D facial recognition support S2 and lower-level authentication.
     * @returns { Promise<number> } Promise used to return the authentication result, which is a number. For details,
     *     see [AuthenticationResult]{@link userAuth.AuthenticationResult}.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 6 dynamiconly
     * @deprecated since 8
     * @useinstead userAuth.AuthInstance.start
     */
    execute(type: AuthType, level: SecureLevel): Promise<number>;
  }

  /**
   * Obtains an **Authenticator** instance for user authentication.
   *
   * @returns { Authenticator } **Authenticator** instance obtained.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @since 6 dynamiconly
   * @deprecated since 8
   * @useinstead userAuth.getAuthInstance
   */
  function getAuthenticator(): Authenticator;

  /**
   * Provides APIs for managing the **UserAuth** object.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @since 8 dynamiconly
   * @deprecated since 9
   * @useinstead userAuth.AuthInstance
   */
  class UserAuth {
    /**
     * A constructor used to create a **UserAuth** instance.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead userAuth.getAuthInstance
     */
    constructor();

    /**
     * Obtains the version of this authenticator.
     *
     * @permission ohos.permission.ACCESS_BIOMETRIC
     * @returns { number } Authenticator version obtained.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 9
     */
    getVersion(): number;

    /**
     * Checks whether the specified authentication capability is supported.
     *
     * @permission ohos.permission.ACCESS_BIOMETRIC
     * @param { UserAuthType } authType - Authentication type. Currently, **FACE** and **FINGERPRINT** are supported.
     * @param { AuthTrustLevel } authTrustLevel - Authentication trust level.
     * @returns { number } Query result. If the authentication capability is supported, **SUCCESS** is returned.
     *     Otherwise, a [ResultCode]{@link userAuth.ResultCode} is returned.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead userAuth.getAvailableStatus
     */
    getAvailableStatus(authType: UserAuthType, authTrustLevel: AuthTrustLevel): number;

    /**
     * Starts user authentication. This API uses a callback to return the result.
     *
     * @permission ohos.permission.ACCESS_BIOMETRIC
     * @param { Uint8Array } challenge - Challenge value, which can be passed in Uint8Array([]) format.
     * @param { UserAuthType } authType - Authentication type. Currently, **FACE** and **FINGERPRINT** are supported.
     * @param { AuthTrustLevel } authTrustLevel - Authentication trust level.
     * @param { IUserAuthCallback } callback - Callback used to return the result.
     * @returns { Uint8Array }contextId, which is used as the input parameter of the
     *     [cancelAuth]{@link userAuth.UserAuth#cancelAuth} interface for canceling authentication.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead userAuth.AuthInstance.start
     */
    auth(
      challenge: Uint8Array,
      authType: UserAuthType,
      authTrustLevel: AuthTrustLevel,
      callback: IUserAuthCallback
    ): Uint8Array;

    /**
     * Cancels the authentication based on the context ID.
     *
     * @permission ohos.permission.ACCESS_BIOMETRIC
     * @param { Uint8Array } contextID - Context ID, which is obtained by [auth]{@link userAuth.UserAuth#auth}.
     * @returns { number } Returns **SUCCESS** if the cancellation is successful. Returns a
     *     [ResultCode]{@link userAuth.ResultCode} otherwise.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead userAuth.AuthInstance.cancel
     */
    cancelAuth(contextID: Uint8Array): number;
  }

  /**
   * Provides callbacks to return the authentication result.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @since 8 dynamiconly
   * @deprecated since 9
   * @useinstead userAuth.AuthEvent
   */
  interface IUserAuthCallback {
    /**
     * Called to return the authentication result.
     *
     * - **result**: Authentication result. For details, see [ResultCode]{@link userAuth.ResultCode}.
     * - **extraInfo**: Extended information, which varies depending on the authentication result. If the authentication
     * is successful, the user authentication token will be returned in **extraInfo**. If the authentication fails, the
     * remaining number of authentication times will be returned in **extraInfo**. If the authentication executor is
     * locked, the freeze time will be returned in **extraInfo**.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead userAuth.AuthEvent.callback
     */
    onResult: (result: number, extraInfo: AuthResult) => void;

    /**
     * Called to acquire authentication tip information. This API is optional.
     *
     * - **module**: ID of the module that sends the tip information.
     * - **acquire**: Authentication tip information.
     * - **extraInfo**: Reserved field.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead userAuth.AuthEvent.callback
     */
    onAcquireInfo?: (module: number, acquire: number, extraInfo: any) => void;
  }

  /**
   * Represents the authentication result object.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @since 8 dynamiconly
   * @deprecated since 9
   * @useinstead userAuth.AuthResultInfo
   */
  interface AuthResult {
    /**
     * Authentication token information.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead userAuth.AuthResultInfo.token
     */
    token?: Uint8Array;

    /**
     * Number of remaining authentication operations.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead userAuth.AuthResultInfo.remainAttempts
     */
    remainTimes?: number;

    /**
     * Time for which the authentication operation is frozen. The unit is milliseconds.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead userAuth.AuthResultInfo.lockoutDuration
     */
    freezingTime?: number;
  }

  /**
   * Enumerates the authentication result codes.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @since 8 dynamiconly
   * @deprecated since 9
   * @useinstead userAuth.UserAuthResultCode
   */
  enum ResultCode {
    /**
     * The operation is successful.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead userAuth.UserAuthResultCode.SUCCESS
     */
    SUCCESS = 0,

    /**
     * The authentication failed.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead userAuth.UserAuthResultCode.FAIL
     */
    FAIL = 1,

    /**
     * A general operation error occurred.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead userAuth.UserAuthResultCode.GENERAL_ERROR
     */
    GENERAL_ERROR = 2,

    /**
     * The authentication is canceled.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead userAuth.UserAuthResultCode.CANCELED
     */
    CANCELED = 3,

    /**
     * The authentication timed out.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead userAuth.UserAuthResultCode.TIMEOUT
     */
    TIMEOUT = 4,

    /**
     * The authentication type is not supported.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead userAuth.UserAuthResultCode.TYPE_NOT_SUPPORT
     */
    TYPE_NOT_SUPPORT = 5,

    /**
     * The authentication trust level is not supported.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead userAuth.UserAuthResultCode.TRUST_LEVEL_NOT_SUPPORT
     */
    TRUST_LEVEL_NOT_SUPPORT = 6,

    /**
     * The system is busy.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead userAuth.UserAuthResultCode.BUSY
     */
    BUSY = 7,

    /**
     * Invalid parameters are detected.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead userAuth.UserAuthResultCode.INVALID_PARAMETERS
     */
    INVALID_PARAMETERS = 8,

    /**
     * The authentication executor is locked.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead userAuth.UserAuthResultCode.LOCKED
     */
    LOCKED = 9,

    /**
     * The user has not enrolled the authentication information.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead userAuth.UserAuthResultCode.NOT_ENROLLED
     */
    NOT_ENROLLED = 10
  }

  /**
   * Enumerates the tip codes used during the facial authentication process.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @since 8 dynamiconly
   * @deprecated since 11
   */
  enum FaceTips {
    /**
     * The obtained facial image is too bright due to high illumination.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 11
     */
    FACE_AUTH_TIP_TOO_BRIGHT = 1,

    /**
     * The obtained facial image is too dark due to low illumination.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 11
     */
    FACE_AUTH_TIP_TOO_DARK = 2,

    /**
     * The face is too close to the device.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 11
     */
    FACE_AUTH_TIP_TOO_CLOSE = 3,

    /**
     * The face is too far away from the device.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 11
     */
    FACE_AUTH_TIP_TOO_FAR = 4,

    /**
     * Only the upper part of the face is captured because the device is angled too high.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 11
     */
    FACE_AUTH_TIP_TOO_HIGH = 5,

    /**
     * Only the lower part of the face is captured because the device is angled too low.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 11
     */
    FACE_AUTH_TIP_TOO_LOW = 6,

    /**
     * Only the right part of the face is captured because the device is deviated to the right.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 11
     */
    FACE_AUTH_TIP_TOO_RIGHT = 7,

    /**
     * Only the left part of the face is captured because the device is deviated to the left.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 11
     */
    FACE_AUTH_TIP_TOO_LEFT = 8,

    /**
     * The face moves too fast during facial information collection.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 11
     */
    FACE_AUTH_TIP_TOO_MUCH_MOTION = 9,

    /**
     * The face is not facing the camera.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 11
     */
    FACE_AUTH_TIP_POOR_GAZE = 10,

    /**
     * No face is detected.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 11
     */
    FACE_AUTH_TIP_NOT_DETECTED = 11
  }

  /**
   * Enumerates the tip codes used during the fingerprint authentication process.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @since 8 dynamiconly
   * @deprecated since 11
   */
  enum FingerprintTips {
    /**
     * The obtained fingerprint image is in good condition.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 11
     */
    FINGERPRINT_AUTH_TIP_GOOD = 0,

    /**
     * Large fingerprint image noise is detected due to suspicious or detected dirt on the sensor.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 11
     */
    FINGERPRINT_AUTH_TIP_DIRTY = 1,

    /**
     * The noise of the fingerprint image is too large to be processed.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 11
     */
    FINGERPRINT_AUTH_TIP_INSUFFICIENT = 2,

    /**
     * Incomplete fingerprint image is detected.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 11
     */
    FINGERPRINT_AUTH_TIP_PARTIAL = 3,

    /**
     * The fingerprint image is incomplete due to fast movement.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 11
     */
    FINGERPRINT_AUTH_TIP_TOO_FAST = 4,

    /**
     * Failed to obtain the fingerprint image because the finger seldom moves.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 8 dynamiconly
     * @deprecated since 11
     */
    FINGERPRINT_AUTH_TIP_TOO_SLOW = 5
  }

  /**
   * Enumerates the identity authentication types. This enum defines the authentication types supported by the system,
   * including PIN authentication and biometric authentication (face and fingerprint). When initiating authentication,
   * an application needs to specify the authentication type list, and the user can select any of the authentication
   * types to complete the authentication. The security strength and user experience vary depending on authentication
   * types. The application needs to select a proper authentication type based on service scenarios.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @atomicservice [since 12]
   * @since 8 dynamic
   * @since 23 static
   */
  enum UserAuthType {
    /**
     * PIN authentication. It indicates that the user enters the PIN to complete authentication. PIN authentication
     * offers high security, with an authentication trust level up to ATL4, and is suitable for high-security scenarios
     * such as payment and important operation confirmation. The user needs to enter the password manually, which is
     * less convenient than biometric authentication.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    PIN = 1,

    /**
     * Face authentication. It indicates that the user completes authentication through face recognition, and the system
     * verifies the match between the user's facial features and the enrolled face. Face authentication supports
     * different levels of liveness detection. For details about the classification principle, see
     * [Principles for Classifying Biometric Authentication Trust Levels](docroot://security/UserAuthenticationKit/user-authentication-overview.md#principles-for-classifying-biometric-authentication-trust-levels).
     * The advantage is convenient user experience, but the disadvantage is that there are certain requirements on the
     * device and lighting conditions.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 8 dynamic
     * @since 23 static
     */
    FACE = 2,

    /**
     * Fingerprint authentication. It indicates that the user completes authentication through the fingerprint sensor,
     * and the system verifies the match between the user's fingerprint features and the enrolled fingerprint.
     * Fingerprint authentication supports multiple authentication trust levels. For details about the classification
     * principle, see
     * [Principles for Classifying Biometric Authentication Trust Levels](docroot://security/UserAuthenticationKit/user-authentication-overview.md#principles-for-classifying-biometric-authentication-trust-levels).
     * It is applicable to medium-security scenarios. The advantage is that the operation is simple and quick. The
     * disadvantage is that the device must be equipped with a fingerprint sensor, and wet hands or fingerprint abrasion
     * may affect the recognition effect.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 8 dynamic
     * @since 23 static
     */
    FINGERPRINT = 4,

    /**
     * Recovery key. A special type of PIN authentication. If the user forgets the PIN, the PIN can be reset using the
     * recovery key that was previously entered.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 26.1.0 dynamic&static
     */
    RECOVERY_KEY = 8,

    /**
     * Privacy PIN. It is a special PIN authentication type, which is generally used for secondary access control after
     * the screen is unlocked. (That is, after the device is unlocked, the user needs to be authenticated again before
     * accessing specific apps or content.) For example, a user can use the privacy PIN to protect the application lock
     * (the application lock is a secondary verification function for application startup, which can prevent others from
     * opening the user's application), so as to prevent family members who know the lock screen password from accessing
     * some applications of the user.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 14 dynamic
     * @since 23 static
     */
    PRIVATE_PIN = 16,

    /**
     * Companion device authentication. It indicates that the user completes authentication through a worn companion
     * device. Companion device authentication supports multiple authentication trust levels. For details about the
     * classification principle, see
     * [Principles for Classifying Biometric Authentication Trust Levels](docroot://security/UserAuthenticationKit/user-authentication-overview.md#principles-for-classifying-biometric-authentication-trust-levels).
     *
     * **Note:** Concurrent authentication with other authentication types (**PIN**\/**FACE**\/**FINGERPRINT**) is not
     * supported.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @stagemodelonly
     * @atomicservice
     * @since 26.0.0 dynamic&static
     */
    COMPANION_DEVICE = 64,

    /**
     * User-defined authentication: Users are authenticated using pre-configured third-party user-defined authentication
     * credentials. This mode is used to log in to a device through UKey, SMS, or QR code scanning.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    CUSTOM = 128
  }

  /**
   * Indicates the authentication intention enumeration. The authentication intention identifies the service scenario
   * where the authentication is performed, facilitating the system to apply the corresponding authentication policy.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @since 26.1.0 dynamic&static
   */
  enum AuthIntent {
    /**
     * Authentication for unlocking a device or app.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 26.1.0 dynamic&static
     */
    UNLOCK = 1,

    /**
     * Silent authentication: No user interaction is required during authentication.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 26.1.0 dynamic&static
     */
    SILENT_AUTH = 2,

    /**
     * Complete authentication by answering preset security questions. If a user answers a preset security question
     * correctly, the authentication succeeds. The authentication is usually performed when the user forgets the lock
     * screen password.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 26.1.0 dynamic&static
     */
    QUESTION_AUTH = 3,

    /**
     * If you forget the current screen lock password, you can use the last screen lock password for authentication.
     * After the authentication is successful, you can reset the screen lock password. After the password is reset
     * successfully, the new password becomes invalid immediately and is deleted. The system retains only the latest
     * password as the reset credential. Older passwords cannot be used for authentication or reset.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 26.1.0 dynamic&static
     */
    ABANDONED_PIN_AUTH = 4,

    /**
     * Used to authenticate privilege escalation requests.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 26.1.0 dynamic&static
     */
    SUDO_PIN_AUTH = 5
  }

  /**
   * Indicates the set of optional parameters for remote authentication.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @since 26.1.0 dynamic&static
   */
  interface RemoteAuthOptions {
    /**
     * Network ID of the credential verifier. The default value is an empty string. The value contains a maximum of 64
     * characters.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 26.1.0 dynamic&static
     */
    verifierNetworkId?: string;

    /**
     * Network ID of the credential collector. The default value is an empty string. The value contains a maximum of 64
     * characters.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 26.1.0 dynamic&static
     */
    collectorNetworkId?: string;

    /**
     * Token ID of the credential collector. The default value is undefined. The value must be an integer.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 26.1.0 dynamic&static
     */
    collectorTokenId?: int;
  }

  /**
   * Indicates the period in which a timed authentication token can be redeemed. Each redemption window contains the
   * start time but does not contain the end time. startTime and recurrence.endTime indicate the local wall clock time
   * of the device. The two values are calculated by adding the Unix timestamp and the UTC offset of the time zone in
   * which the device is located, both in milliseconds. The system determines whether the redemption window is open
   * based on the current local wall clock time of the device. Changing the device time zone or adjusting the system
   * time may change the open status of the redemption window.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  interface RedemptionSchedule {
    /**
     * Start time of the first redemption window, in milliseconds. The time is the local wall clock time of the device.
     * If this parameter is omitted, the time when the token is issued is used.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    startTime?: long;

    /**
     * The duration of each redemption window, in milliseconds. If recurrence is not specified, the value ranges from 1
     * to 600000(10 minutes), including both ends. When recurrence is specified, the value ranges from 1 to 600000(10
     * minutes) and 15% of recurrence.interval.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    windowDuration: long;

    /**
     * Redemption window repetition rule. When omitted, the window opens only once.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    recurrence?: RedemptionRecurrence;
  }

  /**
   * Redemption window repetition rule. Each subsequent window opens after an interval has elapsed since the start of
   * the previous window.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  interface RedemptionRecurrence {
    /**
     * Interval between the start time of two adjacent windows, in milliseconds. The minimum value is 3600000(1 hour).
     * When endTime is specified, the interval cannot exceed the difference between endTime and the actual start time.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    interval: long;

    /**
     * Redemption end time(excluding this time). The local wall clock time is used. The unit is millisecond. At this
     * time, the system closes the current open exchange window and no new window will be opened thereafter. When
     * omitted, the redemption window repeats indefinitely.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    endTime?: long;
  }

  /**
   * Enumerates the trust levels of the authentication result. This enum defines four trust levels of the authentication
   * result, which are used to describe the security strength of the authentication result. A higher trust level
   * indicates a stronger liveness detection capability and more accurate user identity recognition of the
   * authentication solution, and is applicable to service scenarios that require higher security. The application
   * should select a proper authentication trust level based on the security requirements of service scenarios.
   *
   * For typical use cases, see
   * [Principles for Classifying Biometric Authentication Trust Levels](docroot://security/UserAuthenticationKit/user-authentication-overview.md#principles-for-classifying-biometric-authentication-trust-levels).
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @atomicservice [since 12]
   * @since 8 dynamic
   * @since 23 static
   */
  enum AuthTrustLevel {
    /**
     * Authentication trust level 1. It can identify individual users and provides basic liveness detection
     * capabilities. The security strength is low, and the authentication result may be risky. It is applicable to low-
     * security scenarios such as service risk control, common personal data query, and access to non-sensitive
     * information. It is recommended that this level be used together with other security measures.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 8 dynamic
     * @since 23 static
     */
    ATL1 = 10000,

    /**
     * Authentication trust level 2. It can accurately identify individual users and provides standard liveness
     * detection capabilities. It features medium security strength and can effectively defend against simple forgery
     * attacks. It is applicable to medium-security scenarios such as maintaining the screen-unlocked state of a device,
     * application login, and confirmation of general sensitive operations.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 8 dynamic
     * @since 23 static
     */
    ATL2 = 20000,

    /**
     * Authentication trust level 3. It can accurately identify individual users and provides strong liveness detection
     * capabilities. It features high security strength and can effectively defend against common forgery attacks such
     * as photos and videos. It is applicable to high-security scenarios such as device unlock, confirmation of
     * important sensitive operations, and enterprise-level application login.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 8 dynamic
     * @since 23 static
     */
    ATL3 = 30000,

    /**
     * Authentication trust level 4. It can accurately identify individual users and provides strong liveness detection
     * capabilities. It features the highest security strength and can effectively defend against various advanced
     * forgery attacks. It is applicable to high-security scenarios, such as small-amount payment, financial
     * transactions, and access to highly sensitive data. Only a few high-security authentication solutions support this
     * level.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 8 dynamic
     * @since 23 static
     */
    ATL4 = 40000
  }

  /**
   * Defines the keyword of the authentication event type. It is used as a parameter of
   * [on]{@link userAuth.AuthInstance.on}.
   *
   * It consists of the fields in **Type** in the following table.
   *
   * @unionmember { 'result' } When the first parameter of the [on]{@link userAuth.AuthInstance.on} interface is result:
   * [callback]{@link userAuth.AuthEvent.callback} Callback to return the authentication result.
   * @unionmember { 'tip' } When the first parameter of the [on]{@link userAuth.AuthInstance.on} interface is tip:
   * [callback]{@link userAuth.AuthEvent.callback} Callback to return the prompt information in the authentication
   * operation.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @since 9 dynamiconly
   * @deprecated since 11
   */
  type AuthEventKey = 'result' | 'tip';

  /**
   * Enumerates the authentication event information types.
   *
   * It consists of the fields in **Type** in the following table.
   *
   * @unionmember { AuthResultInfo } Authentication result.
   * @unionmember { TipInfo } Authentication tip information.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @since 9 dynamiconly
   * @deprecated since 11
   * @useinstead userAuth.UserAuthResult
   */
  type EventInfo = AuthResultInfo | TipInfo;

  /**
   * Provides an asynchronous callback to return the authentication event information.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @since 9 dynamiconly
   * @deprecated since 11
   * @useinstead userAuth.IAuthCallback
   */
  interface AuthEvent {
    /**
     * Called to return the authentication result or authentication tip information.
     *
     * @param { EventInfo } result - Authentication result or tip information.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 9 dynamiconly
     * @deprecated since 11
     * @useinstead userAuth.IAuthCallback.onResult(result: UserAuthResult)
     */
    callback(result: EventInfo): void;
  }

  /**
   * Represents the authentication result.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @since 9 dynamiconly
   * @deprecated since 11
   * @useinstead userAuth.UserAuthResult
   */
  interface AuthResultInfo {
    /**
     * Authentication result.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 9 dynamiconly
     * @deprecated since 11
     * @useinstead userAuth.UserAuthResult.result
     */
    result: number;

    /**
     * Indicates the credential that passes user identity authentication.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 9 dynamiconly
     * @deprecated since 11
     * @useinstead userAuth.UserAuthResult.token
     */
    token?: Uint8Array;

    /**
     * Number of remaining authentication attempts.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 9 dynamiconly
     * @deprecated since 11
     * @useinstead userAuth.AuthLockState.remainingAuthAttempts
     */
    remainAttempts?: number;

    /**
     * Lock duration of the authentication operation, in ms.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 9 dynamiconly
     * @deprecated since 11
     * @useinstead userAuth.AuthLockState.lockoutDuration
     */
    lockoutDuration?: number;
  }

  /**
   * Represents the tip information displayed during the authentication, which is used to provide feedback during the
   * authentication process.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @since 9 dynamiconly
   * @deprecated since 11
   * @useinstead userAuth.AuthTipInfo
   */
  interface TipInfo {
    /**
     * ID of the module that sends the tip information.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 9 dynamiconly
     * @deprecated since 11
     * @useinstead userAuth.AuthTipInfo.tipType
     */
    module: number;

    /**
     * Tip to be given during the authentication process.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 9 dynamiconly
     * @deprecated since 11
     * @useinstead userAuth.AuthTipInfo.tipCode
     */
    tip: number;
  }

  /**
   * Implements user authentication.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @since 9 dynamiconly
   * @deprecated since 10
   * @useinstead userAuth.UserAuthInstance
   */
  interface AuthInstance {
    /**
     * Subscribes to the user authentication events of the specified type.
     *
     * - **name**: indicates the authentication event type. The value **result** means that the callback returns the
     * authentication result, and the value **tip** means that the callback returns the authentication tip information.
     * For details, see [AuthEventKey]{@link userAuth.AuthEventKey}.
     * - **callback**: callback used to return the authentication result or tip information. For details, see
     * [AuthEvent]{@link userAuth.AuthEvent}.
     *
     * > **NOTE**
     * >
     * > Use the [AuthInstance]{@link userAuth.AuthInstance} instance obtained to call this API.
     *
     * @throws { BusinessError } 401 - Parameter error.
     * @throws { BusinessError } 12500002 - General operation error.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 9 dynamiconly
     * @deprecated since 10
     * @useinstead userAuth.UserAuthInstance.on
     */
    on: (name: AuthEventKey, callback: AuthEvent) => void;

    /**
     * Unsubscribes from the user authentication events of the specified type.
     *
     * - **name**: indicates the authentication event type. The value **result** means to unsubscribe from the
     * authentication result, and the value **tip** means to unsubscribe from the authentication tip information. For
     * details, see [AuthEventKey]{@link userAuth.AuthEventKey}.
     *
     * > **NOTE**
     * >
     * > The [AuthInstance]{@link userAuth.AuthInstance} instance used to invoke this API must be the one used to
     * > subscribe to the event.
     *
     * @throws { BusinessError } 401 - Parameter error.
     * @throws { BusinessError } 12500002 - General operation error.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 9 dynamiconly
     * @deprecated since 10
     * @useinstead userAuth.UserAuthInstance.off
     */
    off: (name: AuthEventKey) => void;

    /**
     * Starts authentication.
     *
     * > **NOTE**
     * >
     * > Use the obtained [AuthInstance]{@link userAuth.AuthInstance} object to call this API for authentication.
     *
     * @permission ohos.permission.ACCESS_BIOMETRIC
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 401 - Parameter error.
     * @throws { BusinessError } 12500001 - Authentication failed.
     * @throws { BusinessError } 12500002 - General operation error.
     * @throws { BusinessError } 12500003 - The operation is canceled.
     * @throws { BusinessError } 12500004 - The operation is time-out.
     * @throws { BusinessError } 12500005 - The authentication type is not supported.
     * @throws { BusinessError } 12500006 - The authentication trust level is not supported.
     * @throws { BusinessError } 12500007 - The authentication task is busy.
     * @throws { BusinessError } 12500009 - The authenticator is locked.
     * @throws { BusinessError } 12500010 - The type of credential has not been enrolled.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 9 dynamiconly
     * @deprecated since 10
     * @useinstead userAuth.UserAuthInstance.start
     */
    start: () => void;

    /**
     * Cancels this authentication.
     *
     * > **NOTE**
     * >
     * > Use the obtained [AuthInstance]{@link userAuth.AuthInstance} object to call this API to cancel authentication.
     * > This [AuthInstance]{@link userAuth.AuthInstance} must be the object that is currently performing
     * > authentication.
     *
     * @permission ohos.permission.ACCESS_BIOMETRIC
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 401 - Parameter error.
     * @throws { BusinessError } 12500002 - General operation error.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 9 dynamiconly
     * @deprecated since 10
     * @useinstead userAuth.UserAuthInstance.cancel
     */
    cancel: () => void;
  }

  /**
   * Query whether the authentication capability of a specified type and level is supported. This interface is used to
   * check whether the current device supports the specified authentication type and authentication trust level. This
   * helps applications determine whether the authentication capability is available before initiating authentication,
   * preventing unnecessary authentication failures. If the query is successful(no error is thrown), the authentication
   * capability is available. If an error is thrown, the application should
   * Determine the cause based on the error code and take corresponding measures.
   *
   *** Note: **
   *
   * If the corresponding executor is not registered, the system does not support the authentication capability and
   * returns 12500005.
   * If the corresponding executor has been registered, the function is not disabled, but the authentication security
   * level is lower than that specified by the service, 12500006 is returned.
   * If the corresponding executor has been registered, the function is not disabled, but the user does not register the
   * credential, 12500010 is returned.
   * If the corresponding executor has been registered and the function is not disabled, but the password expires,
   * 12500013 needs to be returned.
   *
   *
   * @permission ohos.permission.ACCESS_BIOMETRIC
   * @param { UserAuthType } authType - Authentication type. The options are Face(face), Fingerprint(fingerprint),
   *     PIN(password), and COMPANION_DEVICE(accompanying device).
   *     <br>**Description**:
   *     <br>PIN query is supported since API version 11.
   *     <br>Compliant_DEVICE query is supported since API version 26.0.0.
   *     <br>**Note**: If the lock screen password registered by a user is a 4-digit PIN and the authentication trust
   *     level is ATL3, 12500010 is returned when this interface is invoked to query whether ATL4 password
   *     authentication is supported.
   * @param { AuthTrustLevel } authTrustLevel - Authentication trust level. This parameter specifies the
   *     authentication trust level to be queried. The value can be ATL1(10000), ATL2(20000), ATL3(30000), or ATL4(
   *     40000). The higher the level, the higher the liveness detection capability of the certification scheme.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 12500002 - General operation error.
   * @throws { BusinessError } 12500005 - The authentication type is not supported.
   * @throws { BusinessError } 12500006 - The authentication trust level is not supported.
   * @throws { BusinessError } 12500010 - The type of credential has not been enrolled.
   * @throws { BusinessError } 12500013 - Operation failed because of PIN expired. [since 12]
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @atomicservice [since 12]
   * @since 9 dynamic
   * @since 23 static
   */
  function getAvailableStatus(authType: UserAuthType, authTrustLevel: AuthTrustLevel): void;

  /**
   * Status of the user's registration credentials. This API is used to describe the current status of registered
   * authentication credentials(such as faces, fingerprints, and accompanying devices), including the credential digest
   * and quantity. The app can call the [getEnrolledState()]{@link userAuth.getEnrolledState} interface to query the
   * credential status to check whether the user credential has changed.(e.g. adding or deleting
   * fingerprints/faces/accompanying devices) to perform corresponding service processing.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @atomicservice
   * @since 12 dynamic
   * @since 23 static
   */
  interface EnrolledState {
    /**
     * Credential digest, which is randomly generated when a credential is added. This value is used to identify the
     * version of the currently registered credential. It changes when a credential is added or deleted. The application
     * can save this value and compare it with the value obtained in subsequent queries to determine whether the
     * credential has changed.
     *
     * **Note**: When the authentication result is reused, if the credential used for the previous authentication has
     * been deleted, the return value of **credentialDigest** may be **0**.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice
     * @since 12 dynamic
     * @since 23 static
     */
    credentialDigest: int;

    /**
     * Number of enrolled credentials. This parameter indicates the number of credentials of a specified type enrolled
     * by the current user, for example, the number of fingerprints or faces.
     *
     * **Note**: When an authentication result is reused, if the credential used for the previous authentication has
     * been deleted, the returned value of **credentialCount** may be **0**.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice
     * @since 12 dynamic
     * @since 23 static
     */
    credentialCount: int;
  }

  /**
   * Obtains the credential state. This API is used to obtain the credential enrollment information of a specified
   * authentication type, including the credential digest and quantity. The application can compare the current query
   * result with the previously saved result to determine whether the user has added or deleted credentials, and then
   * perform corresponding service processing.
   *
   * @permission ohos.permission.ACCESS_BIOMETRIC
   * @param { UserAuthType } authType - Authentication type. This parameter specifies the credential type to be queried.
   *     The options are **FACE**, **FINGERPRINT**, **PIN**, and **COMPANION_DEVICE**. When a PIN is queried, the
   *     overall status of the PIN instead of the number of PINs is returned.
   * @returns { EnrolledState } Credential state obtained if the operation is successful. The value contains
   *     **credentialDigest** (credential digest) and **credentialCount** (credential count). The application can save
   *     the **credentialDigest** value and compare it with the value obtained in subsequent queries to detect
   *     credential changes.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 12500002 - General operation error.
   * @throws { BusinessError } 12500005 - The authentication type is not supported.
   * @throws { BusinessError } 12500010 - The type of credential has not been enrolled.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @atomicservice
   * @since 12 dynamic
   * @since 23 static
   */
  function getEnrolledState(authType: UserAuthType): EnrolledState;

  /**
   * Enumerates the lockout status of an identity authentication type. This API is used to query the lockout status of a
   * specified authentication type (such as face, fingerprint, or PIN), including whether the authentication type is
   * locked out, the number of remaining attempts, and the lockout duration. If a user fails to be authenticated
   * multiple times, the authenticator may enter a temporary or permanent lockout state. The application can notify the
   * user based on the lockout information.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @atomicservice
   * @since 22 dynamic
   * @since 23 static
   */
  interface AuthLockState {
    /**
     * Whether the authentication is locked. The value **true** indicates that the authentication type is locked and
     * cannot be used for authentication, and **false** indicates the opposite. The lockout status is usually triggered
     * by multiple consecutive authentication failures.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice
     * @since 22 dynamic
     * @since 23 static
     */
    isLocked: boolean;

    /**
     * Number of remaining attempts before the authentication is locked. The maximum value is **5**. The value decreases
     * by 1 each time the authentication fails. When the value decreases to 0, the authenticator is locked. This
     * parameter is valid only when **isLocked** is set to **false**.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice
     * @since 22 dynamic
     * @since 23 static
     */
    remainingAuthAttempts: int;

    /**
     * Remaining lockout duration, in milliseconds. This parameter is valid only when **isLocked** is set to **true**.
     *
     * If the authenticator is permanently locked, the value is
     * [PERMANENT_LOCKOUT_DURATION]{@link userAuth.PERMANENT_LOCKOUT_DURATION},
     * indicating that the authenticator has been permanently locked. The user needs to perform PIN authentication
     * before using the authentication type again. If the authenticator is temporarily locked, the value is the actual
     * remaining lockout duration. After the lockout period ends, the user can continue to attempt authentication.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice
     * @since 22 dynamic
     * @since 23 static
     */
    lockoutDuration: int;
  }

  /**
   * Queries the lockout state of the specified authentication type. This API uses a promise to return the result.
   *
   * @permission ohos.permission.ACCESS_BIOMETRIC
   * @param { UserAuthType } authType - Authentication type, which is used to specify the credential type to query.
   *     Supported values: **FACE**, **FINGERPRINT**, and **PIN**. Select an appropriate authentication type based on
   *     the security requirements of the service scenario.
   * @returns { Promise<AuthLockState> } Promise used to return the result. An error is reported when the operation
   *     fails.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 12500002 - General operation error.
   * @throws { BusinessError } 12500005 - The authentication type is not supported.
   * @throws { BusinessError } 12500008 - The parameter is out of range.
   * @throws { BusinessError } 12500010 - The type of credential has not been enrolled.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @atomicservice
   * @since 22 dynamic
   * @since 23 static
   */
  function getAuthLockState(authType: UserAuthType): Promise<AuthLockState>;

  /**
   * Obtains an **AuthInstance** instance for user authentication.
   *
   * > **NOTE**
   * >
   * > Each **AuthInstance** can perform authentication only once. To perform authentication again, obtain a new
   * > **AuthInstance**.
   *
   * @param { Uint8Array } challenge - Challenge value. It cannot exceed 32 bytes and can be passed in Uint8Array([])
   *     format.
   * @param { UserAuthType } authType - Authentication type. Currently, **FACE** and **FINGERPRINT** are supported.
   * @param { AuthTrustLevel } authTrustLevel - Authentication trust level.
   * @returns { AuthInstance } **AuthInstance** instance obtained.
   * @throws { BusinessError } 401 - Parameter error.
   * @throws { BusinessError } 12500002 - General operation error.
   * @throws { BusinessError } 12500005 - The authentication type is not supported.
   * @throws { BusinessError } 12500006 - The authentication trust level is not supported.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @since 9 dynamiconly
   * @deprecated since 10
   * @useinstead userAuth.getUserAuthInstance
   */
  function getAuthInstance(challenge: Uint8Array, authType: UserAuthType, authTrustLevel: AuthTrustLevel): AuthInstance;

  /**
   * Enumerates the display types of the user authentication screen. This enum defines the display modes that can be
   * used on the authentication screen and is used to control the window style of the system authentication widget.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @since 10 dynamic
   * @since 23 static
   */
  enum WindowModeType {
    /**
     * Dialog box type. The authentication screen is displayed in dialog box mode, which is applicable to most
     * authentication scenarios and provides good user experience.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 10 dynamic
     * @since 23 static
     */
    DIALOG_BOX = 1,

    /**
     * Full screen. The authentication screen is displayed in full screen mode, which is applicable to scenarios that
     * require immersive authentication experience or scenarios where a large amount of authentication information needs
     * to be displayed.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 10 dynamic
     * @since 23 static
     */
    FULLSCREEN = 2
  }

  /**
   * Enumerates the modes for reusing authentication results. This enum defines four modes for reusing authentication
   * results and is used to control which authentication results can be reused under what conditions. The application
   * can select a proper reuse mode based on the service scenario to balance security and user experience.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @atomicservice
   * @since 12 dynamic
   * @since 23 static
   */
  enum ReuseMode {
    /**
     * Related to the authentication type. The device unlock authentication result can be reused only when it is within
     * the validity period and the authentication type used for device unlock matches one of the authentication types
     * specified for the current authentication.
     *
     * For example, after a user uses face authentication to unlock the device, the unlock result can be reused directly
     * if the user initiates a service operation that requires face authentication within the validity period; however,
     * it cannot be reused if the user initiates a service operation that requires fingerprint authentication.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice
     * @since 12 dynamic
     * @since 23 static
     */
    AUTH_TYPE_RELEVANT = 1,

    /**
     * Irrelevant to the authentication type. The device unlock authentication result can be reused within the validity
     * period regardless of the authentication type.
     *
     * For example, after a user uses face authentication to unlock the device, the authentication result can be reused
     * within the validity period if the user initiates a service operation that requires fingerprint or PIN
     * authentication.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice
     * @since 12 dynamic
     * @since 23 static
     */
    AUTH_TYPE_IRRELEVANT = 2,

    /**
     * Related to the authentication type. The result of any identity authentication (including device unlock) can be
     * reused only when it is within the validity period and the authentication type of the identity authentication
     * matches one of the authentication types specified for the current authentication.
     *
     * For example, after a user completes a payment using face authentication in an application, another application
     * can reuse the previous authentication result within the validity period if it initiates an operation that
     * requires face authentication; however, it cannot be reused if the operation requires fingerprint authentication.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice
     * @since 14 dynamic
     * @since 23 static
     */
    CALLER_IRRELEVANT_AUTH_TYPE_RELEVANT = 3,

    /**
     * Irrelevant to the authentication type. The result of any identity authentication (including device unlock) can be
     * reused within the validity period regardless of the authentication type.
     *
     * For example, after a user completes an operation using face authentication in an application, another application
     * can reuse the previous authentication result within the validity period if it initiates an authentication
     * operation of any type.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice
     * @since 14 dynamic
     * @since 23 static
     */
    CALLER_IRRELEVANT_AUTH_TYPE_IRRELEVANT = 4
  }

  /**
   * Represents information about the authentication result reuse. This API is used to configure parameters related to
   * authentication result reuse, including the reuse mode and validity period. By properly configuring authentication
   * result reuse, you can ensure security while avoiding repeated authentication, improving user experience.
   *
   * > **NOTE**
   *
   * > If the credential changes within the reuse duration after a successful identity authentication (including device
   * > unlock authentication), the authentication result can still be reused and the actual **EnrolledState** is
   * > returned in the authentication result. When the authentication credential used in the previous authentication has
   * > been deleted when the authentication result is reused:
   * >
   * > - If the face or fingerprint credential is deleted, the authentication result can still be reused, but the values
   * > of **credentialCount** and **credentialDigest** in the returned **EnrolledState** are both **0**.
   * >
   * > - If the screen lock password is deleted, the reuse will fail.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @atomicservice
   * @since 12 dynamic
   * @since 23 static
   */
  interface ReuseUnlockResult {
    /**
     * Authentication result reuse mode. Select a proper reuse mode based on the security requirements of the service
     * scenario:
     *
     * - **AUTH_TYPE_RELEVANT(1)**: Only the device unlock result that matches the authentication type is reused,
     * providing the highest security.
     * - **AUTH_TYPE_IRRELEVANT(2)**: Any type of device unlock result is reused, which is applicable to medium-security
     * scenarios.
     * - **CALLER_IRRELEVANT_AUTH_TYPE_RELEVANT(3)**: Any authentication result that matches the authentication type is
     * reused, which is applicable to cross-application scenarios.
     * - **CALLER_IRRELEVANT_AUTH_TYPE_IRRELEVANT(4)**: Any authentication result is reused, which provides the lowest
     * security but the best user experience.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice
     * @since 12 dynamic
     * @since 23 static
     */
    reuseMode: ReuseMode;

    /**
     * Reuse duration of the authentication result, in milliseconds. The value must be greater than 0 and the maximum
     * value is
     * [MAX_ALLOWABLE_REUSE_DURATION]{@link userAuth.MAX_ALLOWABLE_REUSE_DURATION}
     * (300,000 milliseconds, that is, 5 minutes). You are advised to set a proper duration based on the service
     * scenario:
     *
     * - Advanced security scenarios (such as payment): A short duration (for example, 30 seconds to 1 minute) is
     * recommended.
     * - Medium security scenarios (such as application login): A medium duration (for example, 2 to 3 minutes) is
     * recommended.
     * - Low security scenarios (such as data query): The maximum duration can be used.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice
     * @since 12 dynamic
     * @since 23 static
     */
    reuseDuration: int;
  }

  /**
   * Defines the user authentication parameters. This API is used to configure user authentication parameters, including
   * the challenge value, authentication type list, authentication trust level, and authentication result reuse
   * configuration. By properly configuring these parameters, you can meet authentication requirements in different
   * service scenarios.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  interface AuthParam {
    /**
     * Random challenge value, which can be used to prevent replay attacks. It cannot exceed 32 bytes and can be passed
     * in **Uint8Array([])** format. You are advised to use the random number generated by the
     * [crypto framework]{@link @ohos.security.cryptoFramework:cryptoFramework} as the challenge value to enhance
     * security. After the authentication is successful, the challenge value is included in the authentication token.
     * The service can verify the validity of the authentication result based on the challenge value in the
     * authentication token.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    challenge: Uint8Array;

    /**
     * Authentication type list, which specifies the types of authentication provided on the user authentication page.
     * Multiple authentication types can be specified at the same time, for example, **UserAuthType.PIN**,
     * **UserAuthType.FACE**, and **UserAuthType.FINGERPRINT**. Users can select any authentication type. The selection
     * of authentication types affects the matching conditions for authentication result reuse. Currently, companion
     * device authentication and other authentication types cannot be initiated at the same time.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    authType: UserAuthType[];

    /**
     * Authentication trust level. The authentication trust level determines the security strength of authentication.
     * Select a proper level based on the security requirements of the service scenario:
     *
     * - **ATL1**: Applies to low-security scenarios such as service risk control and common personal data query.
     * - **ATL2**: Applies to medium-security scenarios such as application login and maintaining the screen-unlocked
     * state of a device.
     * - **ATL3**: Applies to high-security scenarios such as device unlocking.
     * - **ATL4**: Applies to high-security scenarios such as small-amount payment.
     *
     * For details, see
     * [Principles for Classifying Biometric Authentication Trust Levels](docroot://security/UserAuthenticationKit/user-authentication-overview.md#principles-for-classifying-biometric-authentication-trust-levels).
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    authTrustLevel: AuthTrustLevel;

    /**
     * Information about the authentication result reuse. After this parameter is set, if the reuse conditions are met,
     * the system directly returns the previous authentication result, and the user does not need to perform
     * authentication interaction again. By default, the result cannot be reused. Enabling authentication result reuse
     * can improve user experience. However, you should properly configure the reuse mode and validity period based on
     * the security requirements of the service scenario.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice
     * @since 12 dynamic
     * @since 23 static
     */
    reuseUnlockResult?: ReuseUnlockResult;

    /**
     * ID of the target user to be authenticated, which specifies the user to be authenticated. This parameter is passed
     * when a specific user instead of the current login user needs to be authenticated. If this parameter is not
     * passed, the ID of the current login user is used by default. The value is a non-negative integer.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 18 dynamic
     * @since 23 static
     */
    userId?: int;

    /**
     * Whether to skip the frozen authentication method and automatically switch to another authentication method. If no
     * switchable authentication method is available, the control is closed and the authentication freeze error code is
     * returned.
     *
     * - true: When biometric authentication is frozen, skip the countdown API and directly switch to another
     * authentication method (for example, switch from the frozen fingerprint to PIN). This applies to scenarios where
     * authentication needs to be completed quickly.
     * - false (default): Do not skip. The user needs to wait for the freeze countdown to end before continuing to try
     * this authentication method or manually switching.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice
     * @since 20 dynamic
     * @since 23 static
     */
    skipLockedBiometricAuth?: boolean;

    /**
     * Credential ID list, which is used to specify the credentials to be authenticated. This parameter is passed when
     * only specific credentials instead of all credentials of the user need to be authenticated. If this parameter is
     * not passed or an empty array is passed, all credentials of the user are authenticated by default.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    credentialIdList?: Uint8Array[];

    /**
     * Authentication intention. The default value is undefined.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 26.1.0 dynamic&static
     */
    authIntent?: AuthIntent;

    /**
     * Remote authentication option. The default value is undefined. This parameter cannot be specified together with
     * tokenRedemptionSchedules. This parameter is supported only by system authentication(for example,
     * [getSystemUserAuthInstance()]{@link @ohos.userIAM.userAuth:userAuth.getSystemUserAuthInstance}). Specifying in
     * [getUserAuthInstance()]{@link @ohos.userIAM.userAuth:userAuth.getUserAuthInstance} results in parameter errors.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 26.1.0 dynamic&static
     */
    remoteAuthOptions?: RemoteAuthOptions;

    /**
     * Additional information for identity authentication. The default value is undefined. The maximum length is 10000
     * characters.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    additionalInfo?: string;

    /**
     * List of redemption plans for which scheduled authentication tokens are to be issued. Include 1 to 5 schedules
     * when specified, issue a real-time authentication token when omitted. This parameter cannot be specified together
     * with remoteAuthOptions. This parameter is supported only by system authentication(for example,
     * [getSystemUserAuthInstance()]{@link @ohos.userIAM.userAuth:userAuth.getSystemUserAuthInstance}). Specifying in
     * [getUserAuthInstance()]{@link @ohos.userIAM.userAuth:userAuth.getUserAuthInstance} results in parameter errors.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    tokenRedemptionSchedules?: RedemptionSchedule[];
  }

  /**
   * Represents the information presented on the user authentication page. This API is used to configure the display
   * style and interaction mode of the authentication screen, including the title, navigation button text, and window
   * mode. By properly setting these parameters, you can provide clear authentication guidance and good interaction
   * experience for users.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  interface WidgetParam {
    /**
     * Title of the user authentication page, which cannot be empty or exceed 500 characters in length. You are advised
     * to set it to the authentication purpose, such as payment or application login. The title is displayed on the
     * authentication screen to help users understand the purpose of the current authentication, improving user trust
     * and cooperation.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    title: string;

    /**
     * Description text of the navigation button, with a maximum length of 60 characters. Tapping this button triggers
     * custom application operations, such as navigating to a custom authentication page or canceling authentication.
     * This parameter is supported in single-fingerprint and single-face authentication scenarios. Since API version 18,
     * it is also supported in combined face-and-fingerprint authentication. By default, the custom navigation button is
     * not displayed.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    navigationButtonText?: string;

    /**
     * Window type of the authentication widget. **DIALOG_BOX** is applicable to most authentication scenarios (with
     * good user experience), and **FULLSCREEN** is applicable to scenarios that require immersive authentication
     * experience or scenarios where a large amount of authentication information needs to be displayed. If no value is
     * passed, **WindowModeType.DIALOG_BOX** is used by default.
     *
     * @default WindowModeType.DIALOG_BOX
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 10 dynamic
     * @since 23 static
     */
    windowMode?: WindowModeType;

    /**
     * Used to display an application modal dialog for authentication. Since API version 18, this parameter is supported
     * on 2-in-1 devices. When a valid **uiContext** is passed, the authentication dialog box is displayed as an
     * application modal dialog. After the authentication result is returned, the application must first obtain the
     * widget release message (subscribe to
     * [on('authTip')]{@link userAuth.UserAuthInstance.on(type: 'authTip', callback: AuthTipCallback)} and wait for the
     * callback where **authTipInfo.tipCode** is **WIDGET_RELEASED**) before displaying other windows. If this parameter
     * is not provided or if the device is of another type, the authentication dialog box is displayed as a system modal
     * dialog. In this case, the application can directly perform follow-up procedures after the widget is released.
     *
     * **Default value:** The authentication dialog box is displayed as a system modal dialog.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice
     * @since 18 dynamic
     * @since 23 static
     */
    uiContext?: Context;

    /**
     * Application window object. This API is used to display the authentication dialog box as an application modal
     * dialog. It is applicable to scenarios where the dialog box needs to be displayed by using the window object. If
     * this parameter is provided, **uiContext** will be ignored. If this parameter is not passed, the display of the
     * authentication dialog box is controlled by **uiContext**.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @stagemodelonly
     * @atomicservice
     * @since 26.0.0 dynamic&static
     */
    appWindow?: window.Window;
  }

  /**
   * User authentication result. If the authentication succeeds, the authentication type and token information is
   * returned. If the authentication fails, the corresponding error code is returned. This API is used to describe the
   * authentication result. The application can obtain the result by calling onResult() of
   * [IAuthCallback]{@link userAuth.IAuthCallback}.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  interface UserAuthResult {
    /**
     * User authentication result. If the operation is successful, **SUCCESS(12500000)** is returned. If the operation
     * fails, the corresponding error code is returned. The error codes are as follows:
     *
     * - **FAIL(12500001)**: The authentication fails.
     * - **CANCELED(12500003)**: The authentication is canceled.
     * - **TIMEOUT(12500004)**: The authentication times out.
     * - **LOCKED(12500009)**: The authenticator is locked.
     * - **NOT_ENROLLED(12500010)**: The credential is not registered.
     * - **PIN_EXPIRED(12500013)**: The screen lock PIN has expired.
     *
     * For details about the complete error code list, see [UserAuthResultCode]{@link userAuth.UserAuthResultCode}.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    result: int;

    /**
     * If the authentication is successful, the token information is returned. The maximum length of the token is 1024
     * bytes. The token contains credentials for user identity authentication and can be used for subsequent security
     * operation verification, such as payment confirmation and sensitive data access. The token contains the challenge
     * value during authentication. The service can verify the challenge value to prevent replay attacks.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    token?: Uint8Array;

    /**
     * Number of remaining authentication attempts before authentication is frozen. A value of - 1 indicates that the
     * remaining number of times is not applicable to the current authentication. The value must be an integer.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 26.1.0 dynamic&static
     */
    remainingAuthAttempts?: int;

    /**
     * Authentication lockout duration, in milliseconds. A value of - 1 indicates that authentication is not locked. The
     * value must be an integer.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 26.1.0 dynamic&static
     */
    lockoutDuration?: int;

    /**
     * Authentication type that is actually used when the authentication is successful. If multiple authentication types
     * are specified in the **authType** field of [AuthParam]{@link userAuth.AuthParam}, this field identifies the
     * authentication type that the user selects and completes.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    authType?: UserAuthType;

    /**
     * Enrolled credential status returned when the authentication is successful. It contains the digest and quantity of
     * the current authentication types. The application can compare this value with the previously saved value to
     * determine whether the user credential has changed. If authentication result reuse is enabled and the credential (
     * face or fingerprint) used for the previous authentication has been deleted, the values of **credentialCount** and
     * **credentialDigest** in the returned **enrolledState** are both **0**.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice
     * @since 12 dynamic
     * @since 23 static
     */
    enrolledState?: EnrolledState;

    /**
     * Locking duration of the next authentication phase, in milliseconds. This parameter is returned when there is a
     * subsequent lock phase. If this parameter is not returned, there is no subsequent lock phase. The value must be an
     * integer.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 26.1.0 dynamic&static
     */
    nextPhaseLockoutDuration?: int;

    /**
     * ID of the credential that is successfully matched in the current authentication. Used to associate authentication
     * results with specific credentials.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 26.1.0 dynamic&static
     */
    credentialId?: Uint8Array;

    /**
     * ID of the user who completes the authentication. If this parameter is not returned, it indicates the current
     * user. The value must be an integer.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 26.1.0 dynamic&static
     */
    userId?: int;

    /**
     * Validity period of the screen lock password used for authentication, in milliseconds. This parameter is returned
     * when the screen lock password validity period is configured in the system policy. If this parameter is not
     * returned, the screen lock password validity period is not configured.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 26.1.0 dynamic&static
     */
    pinValidityPeriod?: long;
  }

  /**
   * Called to return the authentication result. If the authentication is successful,
   * UserAuthResult contains the token information.
   *
   * @param { UserAuthResult } result - User authentication result. Information such as the authentication result code
   *     and authentication token.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @since 26.1.0 dynamic
   * @since 23 static
   */
  type AuthCallbackOnResultFunc = (result: UserAuthResult) => void;

  /**
   * Callback object that returns the authentication result. This API defines the callback method of the authentication
   * result, which is used to obtain the authentication result after the authentication is complete. By implementing the
   * onResult() method, an application can obtain an authentication token when the authentication is successful and
   * obtain an error code and related information when the authentication fails.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  interface IAuthCallback {
    /**
     * Called to return the authentication result. If the authentication is successful, you can obtain the token
     * information through **UserAuthResult** for subsequent security operation verification. If the authentication
     * fails, you can obtain the error code through the **result** field and take corresponding measures (for example,
     * prompting the user to perform authentication again or guiding the user to register a credential).
     *
     * @param { UserAuthResult } result - Authentication result. It contains information such as the authentication
     *     result code, authentication token (when the authentication is successful), authentication type, and
     *     credential status. The application needs to check the **result.result** field to determine whether the
     *     authentication is successful.
     *     <br>- If the value of **result.result** is **SUCCESS(12500000)**, the authentication is successful. In this
     *     case, you can use **result.token** to perform the subsequent operations.
     *     <br>- If the value of **result.result** is another value, the authentication fails. In this case, you need to
     *     handle the error based on the specific error code.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 10 dynamic
     */
    onResult(result: UserAuthResult): void;

    /**
     * Called to return the authentication result. If the authentication is successful,
     * UserAuthResult contains the token information.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 23 static
     */
    onResult: AuthCallbackOnResultFunc;
  }

  /**
   * Enumerates the intermediate states of identity authentication. This enum is used to describe various intermediate
   * states during authentication, including authentication failure, timeout, lockout, and loading and release of the
   * authentication screen. Applications can subscribe to these intermediate states through the
   * [on('authTip')]{@link userAuth.UserAuthInstance.on(type: 'authTip', callback: AuthTipCallback)} API to provide more
   * refined user feedback and status awareness during authentication.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @atomicservice
   * @since 20 dynamic
   * @since 23 static
   */
  enum UserAuthTipCode {
    /**
     * The authentication fails. This state occurs because the user's biometric features do not match the registered
     * credential. It is triggered each time the authentication fails. Your application can prompt the user to try again
     * based on this state.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice
     * @since 20 dynamic
     * @since 23 static
     */
    COMPARE_FAILURE = 1,

    /**
     * The authentication has timed out. This state usually occurs because the user has not completed the authentication
     * interaction within the specified time (for example, the user has not entered the password in time or has not
     * looked straight at the camera lens).
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice
     * @since 20 dynamic
     * @since 23 static
     */
    TIMEOUT = 2,

    /**
     * The authentication is temporarily locked. When this state occurs, users can attempt to perform authentication
     * only after the lockout duration expires. The temporary lockout status is usually triggered by multiple
     * consecutive authentication failures.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice
     * @since 20 dynamic
     * @since 23 static
     */
    TEMPORARILY_LOCKED = 3,

    /**
     * The authentication is permanently locked. When this state occurs, automatic unlocking is unavailable. Users must
     * use PIN authentication to unlock the authenticator before using the authentication type. The permanent lockout
     * status is usually triggered by failed authentication attempts during the temporary lockout period.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice
     * @since 20 dynamic
     * @since 23 static
     */
    PERMANENTLY_LOCKED = 4,

    /**
     * The identity authentication page is loaded. This state indicates that the authentication widget is successfully
     * loaded and displayed, and the user can start authentication interaction. The application can perform UI-related
     * initialization operations after this state is triggered.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice
     * @since 20 dynamic
     * @since 23 static
     */
    WIDGET_LOADED = 5,

    /**
     * The current identity authentication page is switched to another authentication page or the identity
     * authentication component is closed. This state indicates that the authentication widget has been released. The
     * application can perform follow-up operations, such as displaying another window, after this state is triggered.
     * When using the application modal dialog for authentication on a PC/2-in-1 device, you are advised to subscribe to
     * this status to ensure that the widget is completely released before performing other operations.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice
     * @since 20 dynamic
     * @since 23 static
     */
    WIDGET_RELEASED = 6,

    /**
     * The authentication fails and authentication freezing is triggered. This state indicates that the number of
     * authentication failures reaches the threshold and the authenticator is locked. This state contains both
     * authentication failure and freezing information. Your application can prompt the user with the corresponding
     * unlock method based on the lockout type (temporary or permanent).
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice
     * @since 20 dynamic
     * @since 23 static
     */
    COMPARE_FAILURE_WITH_FROZEN = 7
  }

  /**
   * Represents the intermediate authentication status. This API is used to describe various intermediate states
   * generated during authentication, including the authentication type and specific status code corresponding to each
   * state. The application can obtain these intermediate states through
   * [AuthTipCallback]{@link userAuth.AuthTipCallback} to provide more refined user feedback and status awareness during
   * authentication.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @atomicservice
   * @since 20 dynamic
   * @since 23 static
   */
  interface AuthTipInfo {
    /**
     * Authentication type of the intermediate status. It indicates the authentication type that generates the current
     * intermediate state, such as face authentication (**FACE**), fingerprint authentication (**FINGERPRINT**), or PIN
     * authentication (**PIN**). The application can provide specific prompts for the user based on the authentication
     * type.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice
     * @since 20 dynamic
     * @since 23 static
     */
    tipType: UserAuthType;

    /**
     * Intermediate status. It indicates the specific intermediate status type, such as authentication failure, timeout,
     * lockout, and UI loading/release. The application should provide feedback or execute the corresponding processing
     * logic based on the value of **tipCode**.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice
     * @since 20 dynamic
     * @since 23 static
     */
    tipCode: UserAuthTipCode;

    /**
     * Extended information corresponding to the intermediate state. This field is returned only through
     * [SystemUserAuthInstance.onAcquireInfo()]{@link userAuth.SystemUserAuthInstance.onAcquireInfo}. For the
     * authentication prompt callback of UserAuthInstance, this field is undefined. If the authentication executor does
     * not provide extended information, an empty Uint8Array is returned.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 26.1.0 dynamic&static
     */
    extraInfo?: Uint8Array;
  }

  /**
   * Defines the callback to return the intermediate authentication status. This callback is used to obtain various
   * intermediate status information during authentication, including authentication failure, lockout, and loading and
   * release of the authentication screen. By subscribing to these intermediate statuses, the application can provide
   * more refined user interaction and status management during the authentication process.
   *
   * @param { AuthTipInfo } authTipInfo - Intermediate status of authentication. Contains the authentication type(
   *     tipType), status code(tipCode), and optional extended information(extraInfo). The application should perform
   *     the following operations based on tipCode:
   *     <br>- COMPARE_FAILURE(1): prompts the user to try again.
   *     <br>- TIMEOUT(2): indicates that the operation times out.
   *     <br>- TEMPORARILY_LOCKED(3): prompts the user to wait for the freeze to be released.
   *     <br>-PERMANENTLY_LOCKED(4): The system prompts the user to unlock the PIN.
   *     <br>- WIDGET_LOADED(5): The authentication interface has been loaded and can be initialized.
   *     <br>- WIDGET_RELEASED(6): The authentication page has been released and subsequent operations can be performed.
   *     <br>- COMPARE_FAILURE_with_FROzen(7): A message is displayed, indicating that the user fails to be
   *     authenticated and has been frozen.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @atomicservice
   * @since 20 dynamic
   * @since 23 static
   */
  type AuthTipCallback = (authTipInfo: AuthTipInfo) => void;

  /**
   * Used to perform user authentication and support the use of unified user authentication controls. This interface
   * provides complete user authentication capabilities, including subscribing to authentication results, subscribing to
   * authentication status, starting authentication, and canceling authentication. The unified authentication control
   * provides a standard authentication interface and consistent authentication experience for users.
   *
   * Before using the following APIs, use the [getUserAuthInstance()]{@link userAuth.getUserAuthInstance} method to
   * obtain the UserAuthInstance object.
   *
   * > **Note: **
   * >
   * > Each UserAuthInstance instance can only be used for one authentication process. If re-authentication is required,
   * > the UserAuthInstance instance must be obtained again.
   *
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  interface UserAuthInstance {
    /**
     * Subscribes to the user authentication result. This API is used to obtain the final identity authentication result
     * after the user completes identity authentication interaction with the authentication component. Before the
     * authentication widget disappears, the intermediate authentication failures will not be returned through this API.
     * Only the final authentication result (success or failure) is returned through this API. To perceive each
     * authentication failure and intermediate status during the entire authentication process, use the
     * [on('authTip')]{@link userAuth.UserAuthInstance.on(type: 'authTip', callback: AuthTipCallback)} API for
     * subscription.
     *
     * > **NOTE**
     *
     * > On PCs/2-in-1 devices, if an application initiates authentication in an application modal dialog (that is, a
     * > valid **uiContext** is passed when the user API parameter [widgetParam]{@link userAuth.WidgetParam} is
     * > configured) and receives the authentication result, and if other windows need to be displayed, the application
     * > needs to obtain the flag message released by the component pop-up window and subscribe to the component release
     * > message (**authTipInfo.tipCode = UserAuthTipCode.WIDGET_RELEASED**) through the
     * > [on('authTip')]{@link userAuth.UserAuthInstance.on(type: 'authTip', callback: AuthTipCallback)} API.
     *
     * @param { 'result' } type - Event type used to return the authentication result. It is triggered when
     *     [start()]{@link userAuth.UserAuthInstance.start} is called, identity authentication is initiated, and the
     *     authentication interaction is completed.
     * @param { IAuthCallback } callback - Callback used to return the user authentication result.
     * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
     *     <br>1. Mandatory parameters are left unspecified.
     *     <br>2. Incorrect parameter types.
     *     <br>3. Parameter verification failed.
     * @throws { BusinessError } 12500002 - General operation error.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 10 dynamic
     */
    on(type: 'result', callback: IAuthCallback): void;

    /**
     * Subscribes to the user authentication result. This API is used to obtain the final identity authentication result
     * after the user completes identity authentication interaction with the authentication component. Before the
     * authentication component disappears, the authentication failure attempts are not returned through this API. To
     * perceive each authentication failure, use the [on('authTip')]{@link userAuth.UserAuthInstance.on_authTip} API for
     * subscription.
     *
     * @param { IAuthCallback } callback - Callback function used to return the authentication result.
     * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
     *     <br>1. Mandatory parameters are left unspecified.
     *     <br>2. Incorrect parameter types.
     *     <br>3. Parameter verification failed.
     * @throws { BusinessError } 12500002 - General operation error.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 23 static
     */
    onResult(callback: IAuthCallback): void;

    /**
     * Unsubscribes from the user authentication result. This API is commonly used in the following scenarios:
     * unsubscribing when a page is destroyed or a component is unmounted; releasing resources when it is no longer
     * necessary to listen for authentication results.
     *
     * > **NOTE**
     *
     * > The [UserAuthInstance]{@link userAuth.UserAuthInstance} instance used to invoke this API must be the one used
     * > to subscribe to the event.
     *
     * @param { 'result' } type - Event type. The value is **result**, which indicates the authentication result.
     * @param { IAuthCallback } [callback] - Callback used to return the user authentication result. If this parameter
     *     is not passed, the value passed when the
     *     [on('result')]{@link userAuth.UserAuthInstance.on(type: 'result', callback: IAuthCallback)} API is called is
     *     used by default.
     * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
     *     <br>1. Mandatory parameters are left unspecified.
     *     <br>2. Incorrect parameter types.
     *     <br>3. Parameter verification failed.
     * @throws { BusinessError } 12500002 - General operation error.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 10 dynamic
     */
    off(type: 'result', callback?: IAuthCallback): void;

    /**
     * Unsubscribes from the user authentication result.
     *
     * > **NOTE**
     *
     * > The [UserAuthInstance]{@link userAuth.UserAuthInstance} instance used to invoke this API must be the one used
     * > to subscribe to the event.
     *
     * <p><strong>NOTE</strong>:
     * <br>The UserAuthInstance instance used to invoke this API must be the one used to subscribe to the event.
     * </p>
     *
     * @param { IAuthCallback } [callback] - Callback function to unsubscribe from.
     * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
     *     <br>1. Mandatory parameters are left unspecified.
     *     <br>2. Incorrect parameter types.
     *     <br>3. Parameter verification failed.
     * @throws { BusinessError } 12500002 - General operation error.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 23 static
     */
    offResult(callback?: IAuthCallback): void;

    /**
     * Start authentication. This interface is used in the following service scenarios: Identity authentication is
     * initiated when a user clicks the payment button. Authenticate users when logging in to the application. Identity
     * verification is performed when users access sensitive data or perform sensitive operations.
     *
     * > **Note: * *
     * >
     * > <ul>
     * > <li>A UserAuthInstance can be authenticated only once. If authentication is required again, the
     * > UserAuthInstance must be obtained again. </li>
     * > <li>When an application needs to initiate background authentication, it needs to apply for
     * > ohos.permission.USER_AUTH_FROM_BACKGROUND. This capability and permission are available only to system
     * > applications. </li></ul>
     *
     * @permission ohos.permission.ACCESS_BIOMETRIC [since 10 - 19]
     * @permission ohos.permission.ACCESS_BIOMETRIC or ohos.permission.USER_AUTH_FROM_BACKGROUND [since 20]
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 12500001 - Authentication failed. [since 10 - 19]
     * @throws { BusinessError } 12500002 - General operation error.
     * @throws { BusinessError } 12500003 - Authentication canceled.
     * @throws { BusinessError } 12500004 - Authentication timeout. [since 10 - 19]
     * @throws { BusinessError } 12500005 - The authentication type is not supported.
     * @throws { BusinessError } 12500006 - The authentication trust level is not supported.
     * @throws { BusinessError } 12500007 - Authentication service is busy. [since 10 - 19]
     * @throws { BusinessError } 12500009 - Authentication is locked out.
     * @throws { BusinessError } 12500010 - The type of credential has not been enrolled.
     * @throws { BusinessError } 12500011 - Switched to the customized authentication process.
     * @throws { BusinessError } 12500013 - Operation failed because of PIN expired. [since 12]
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    start(): void;

    /**
     * Cancels this authentication. This API is commonly used in the following scenarios: the application needs to abort
     * authentication due to service logic changes; the authentication operation is aborted due to timeout or
     * exceptions.
     *
     * > **NOTE**
     *
     * > **UserAuthInstance** must be the instance being authenticated.
     *
     * @permission ohos.permission.ACCESS_BIOMETRIC
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 12500002 - General operation error.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    cancel(): void;

    /**
     * Subscribes to authentication tip information. This API is used to obtain the widget startup and exit messages and
     * each authentication failure. This API uses an asynchronous callback to return the result.
     *
     * > **NOTE**
     *
     * > On PCs/2-in-1 devices, if an application initiates authentication in an application modal dialog (that is, a
     * > valid **uiContext** is passed when the user API parameter [widgetParam]{@link userAuth.WidgetParam} is
     * > configured) and receives the authentication result, and if other windows need to be displayed, the application
     * > needs to obtain the flag message released by the component pop-up window and subscribe to the component release
     * > message (**authTipInfo.tipCode = UserAuthTipCode.WIDGET_RELEASED**) through the
     * > [on('authTip')]{@link userAuth.UserAuthInstance.on(type: 'authTip', callback: AuthTipCallback)} API.
     *
     * @param { 'authTip' } type - Event type. The supported event is **'authTip'**. This event is triggered when
     *     [start()]{@link userAuth.UserAuthInstance.start} is called and authentication is initiated.
     * @param { AuthTipCallback } callback - Callback used to return the intermediate authentication status.
     * @throws { BusinessError } 12500002 - General operation error.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice
     * @since 20 dynamic
     */
    on(type: 'authTip', callback: AuthTipCallback): void;

    /**
     * Subscribe to the prompt information during identity authentication. This interface is used to obtain the control
     * startup and exit prompts during authentication, and each authentication failure attempt of a user during
     * authentication. Use callback asynchronous callback.
     *
     * > **Note: **
     * >
     * > On the PC/2in1 device, the application initiates authentication in pop-up mode.(That is, a valid uiContext is
     * > transferred when the [widgetParam]{@link @ohos.userIAM.userAuth:userAuth.WidgetParam} parameter is set.)
     * If other windows need to be displayed after the authentication result is received, obtain the control release
     * flag message and subscribe to the control release message(authTipInfo.tipCode = UserAuthTipCode.WIDGET_RELEASED)
     * through this interface.
     *
     *
     * @param { AuthTipCallback } callback - Indicates the listener.
     * @throws { BusinessError } 12500002 - General operation error.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 23 static
     */
    onAuthTip(callback: AuthTipCallback): void;

    /**
     * Unsubscribes from the authentication tip information. This API is commonly used in the following scenarios:
     * cleaning up subscription listeners and releasing resources after authentication is complete; unsubscribing when
     * it is no longer necessary to listen for tip information during the authentication process; unsubscribing when a
     * page is destroyed or a component is unmounted.
     *
     * > **NOTE**
     *
     * > The [UserAuthInstance]{@link userAuth.UserAuthInstance} instance used to invoke this API must be the one used
     * > to subscribe to the event.
     *
     * @param { 'authTip' } type - Event type. The supported event is **'authTip'**. This API unsubscribes from the
     *     event triggered by
     *     [on('authTip')]{@link userAuth.UserAuthInstance.on(type: 'authTip', callback: AuthTipCallback)} after the
     *     [start()]{@link userAuth.UserAuthInstance.start} call and the initiation of authentication.
     * @param { AuthTipCallback } [callback] - Callback used to return the intermediate authentication status. If this
     *     parameter is not passed, the value passed when the
     *     [on('authTip')]{@link userAuth.UserAuthInstance.on(type: 'authTip', callback: AuthTipCallback)} API is called
     *     is used by default.
     * @throws { BusinessError } 12500002 - General operation error.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice
     * @since 20 dynamic
     */
    off(type: 'authTip', callback?: AuthTipCallback): void;

    /**
     * Unsubscribe from the intermediate status of user identity authentication. This interface is used in the following
     * scenarios: After the authentication is complete, the subscription and listening resources are cleared and
     * released. Cancel the subscription when you do not need to listen to the prompt messages during authentication.
     * Cancel the subscription when the page is destroyed or the component is uninstalled.
     *
     * > **Note: **
     * >
     * > Use the [UserAuthInstance]{@link userAuth.UserAuthInstance} object that has successfully subscribed to the
     * > event to invoke this interface to cancel the subscription.
     *
     *
     * @param { AuthTipCallback } [callback] - Indicates the listener.
     * @throws { BusinessError } 12500002 - General operation error.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @since 23 static
     */
    offAuthTip(callback?: AuthTipCallback): void;
  }

  /**
   * Obtains a [UserAuthInstance]{@link userAuth.UserAuthInstance} instance for user authentication. The user
   * authentication widget is also supported. This API is used to create a user authentication instance. After
   * authentication parameters and UI parameters are configured, you can use the returned instance object to start
   * authentication and subscribe to the authentication result.
   *
   * > **NOTE**
   *
   * > Each **UserAuthInstance** can be used for authentication only once. To perform authentication again, you must
   * > obtain a new **UserAuthInstance**. After the authentication is complete (regardless of whether it is successful
   * > or fails), the instance cannot be used again.
   *
   * @param { AuthParam } authParam - User authentication parameters, including the challenge value, authentication type
   *     list, authentication trust level, and authentication result reuse configuration. It is recommended that the
   *     challenge value be a random number generated using the crypto framework. Multiple authentication types can be
   *     specified for the user to choose from, and the authentication trust level should be selected based on the
   *     security requirements of the service scenario.
   * @param { WidgetParam } widgetParam - User authentication widget configuration parameters, including the widget
   *     title, navigation button text, window mode, and application modal dialog context. It is recommended that the
   *     title be set to the authentication purpose, and the navigation button text can be used to customize the
   *     authentication navigation.
   * @returns { UserAuthInstance } **UserAuthInstance** instance that supports UI. After obtaining the instance, call
   *     [on('result')]{@link userAuth.UserAuthInstance.on(type: 'result', callback: IAuthCallback)} to subscribe to the
   *     authentication result, and then call [start]{@link userAuth.UserAuthInstance.start} to start authentication.
   *     After the authentication is complete, you can obtain the authentication result through a callback.
   * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
   *     <br>1. Mandatory parameters are left unspecified.
   *     <br>2. Incorrect parameter types.
   *     <br>3. Parameter verification failed.
   * @throws { BusinessError } 12500002 - General operation error.
   * @throws { BusinessError } 12500005 - The authentication type is not supported.
   * @throws { BusinessError } 12500006 - The authentication trust level is not supported.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  function getUserAuthInstance(authParam: AuthParam, widgetParam: WidgetParam): UserAuthInstance;

  /**
   * Obtain the [SystemUserAuthInstance]{@link userAuth.SystemUserAuthInstance} object and perform system user identity
   * authentication. This interface is intended for system services that do not control the authentication page. Control
   * configuration is not involved. The authentication pop-up window is managed by the system and uses the default
   * style.
   *
   * > **Note: * *
   * >
   * > Each SystemUserAuthInstance can be authenticated only once. If the authentication needs to be performed again,
   * > you must obtain the SystemUserAuthInstance again. After the authentication is complete(regardless of success or
   * > failure), the instance cannot be used again.
   *
   *
   * @permission ohos.permission.ACCESS_USER_AUTH_INTERNAL
   * @param { AuthParam } authParam - User authentication parameters. including the challenge value, authentication
   *     type list, authentication trust level, and options of the authentication token to be issued. authType must
   *     contain only one authentication type. An empty list or multiple authentication types are not supported.
   * @returns { SystemUserAuthInstance }SystemUserAuthInstance object. After obtaining the instance, call
   *     [onResult()]{@link userAuth.SystemUserAuthInstance.onResult} to subscribe to the authentication result, and
   *     then call [start()]{@link userAuth.SystemUserAuthInstance.start} to start authentication.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 12500002 - General operation error.
   * @throws { BusinessError } 12500005 - The authentication type is not supported.
   * @throws { BusinessError } 12500006 - The authentication trust level is not supported.
   * @throws { BusinessError } 12500008 - The parameter is out of range.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @since 26.1.0 dynamic&static
   */
  function getSystemUserAuthInstance(authParam: AuthParam): SystemUserAuthInstance;

  /**
   * Indicates a system user identity authentication instance, which is used by system services to authenticate users
   * when no control is configured. The authentication pop-up window is managed by the system and uses the default
   * style.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @since 26.1.0 dynamic&static
   */
  interface SystemUserAuthInstance {
    /**
     * Subscribe to the user identity authentication result. Only the final authentication result(success or failure) is
     * returned through this callback. To sense authentication intermediate information, use
     * [onAcquireInfo()]{@link userAuth.SystemUserAuthInstance.onAcquireInfo}.
     *
     * @param { AuthCallbackOnResultFunc } callback - Callback function that returns the user authentication result.
     * @throws { BusinessError } 12500002 - General operation error.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 26.1.0 dynamic&static
     */
    onResult(callback: AuthCallbackOnResultFunc): void;

    /**
     * Unsubscribe from the user identity authentication result.
     *
     * > **Note: * *
     * >
     * > You need to use the [SystemUserAuthInstance]{@link userAuth.SystemUserAuthInstance} instance for subscribing to
     * > an event to invoke this API to cancel the subscription.
     *
     *
     * @param { AuthCallbackOnResultFunc } [callback] - Callback function whose subscription needs to be canceled.
     *     If this parameter is not transferred, all callbacks registered through
     *     [onResult()]{@link userAuth.SystemUserAuthInstance.onResult} are canceled.
     * @throws { BusinessError } 12500002 - General operation error.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 26.1.0 dynamic&static
     */
    offResult(callback?: AuthCallbackOnResultFunc): void;

    /**
     * Subscribe to standardized certification intermediate information. Only information that can be represented by
     * [UserAuthType]{@link userAuth.UserAuthType} and [UserAuthTipCode]{@link userAuth.UserAuthTipCode} is returned.
     * Actuator-specific values that cannot be mapped to these two enumerations are not returned through this interface.
     *
     * @param { AuthTipCallback } callback - This function is used to return the intermediate information about
     *     standard authentication. AuthTipInfo carries the authentication type, prompt code, and extension information.
     * @throws { BusinessError } 12500002 - General operation error.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 26.1.0 dynamic&static
     */
    onAcquireInfo(callback: AuthTipCallback): void;

    /**
     * Unsubscribe from standardized certification intermediate information.
     *
     * > **Note: * *
     * >
     * > You need to use the [SystemUserAuthInstance]{@link userAuth.SystemUserAuthInstance} instance for subscribing to
     * > an event to invoke this API to cancel the subscription.
     *
     *
     * @param { AuthTipCallback } [callback] - Callback function whose subscription needs to be canceled. If this
     *     parameter is not transferred, all callbacks registered through
     *     [onAcquireInfo()]{@link userAuth.SystemUserAuthInstance.onAcquireInfo} are canceled.
     * @throws { BusinessError } 12500002 - General operation error.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 26.1.0 dynamic&static
     */
    offAcquireInfo(callback?: AuthTipCallback): void;

    /**
     * Initiate system user identity authentication. The authentication pop-up window is managed by the system and uses
     * the default style.
     *
     * > **Note: * *
     * >
     * > Each SystemUserAuthInstance instance can be used for only one authentication. If re-authentication is required,
     * > the SystemUserAuthInstance instance must be obtained again.
     *
     *
     * @permission ohos.permission.ACCESS_USER_AUTH_INTERNAL
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 801 - Capability not supported.
     * @throws { BusinessError } 12500002 - General operation error.
     * @throws { BusinessError } 12500003 - Authentication canceled.
     * @throws { BusinessError } 12500005 - The authentication type is not supported.
     * @throws { BusinessError } 12500006 - The authentication trust level is not supported.
     * @throws { BusinessError } 12500009 - Authentication is locked out.
     * @throws { BusinessError } 12500010 - The type of credential has not been enrolled.
     * @throws { BusinessError } 12500013 - Operation failed because of PIN expired.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 26.1.0 dynamic&static
     */
    start(): void;

    /**
     * Cancel this certification.
     *
     * > **Note: * *
     * >
     * > You need to use the [SystemUserAuthInstance]{@link userAuth.SystemUserAuthInstance} instance that is being
     * > authenticated to invoke this API.
     *
     *
     * @permission ohos.permission.ACCESS_USER_AUTH_INTERNAL
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 12500002 - General operation error.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 26.1.0 dynamic&static
     */
    cancel(): void;
  }

  /**
   * Enumerates the notification types of user authentication. This enum defines the notification types supported by the
   * system, which are used to identify the source of a notification.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @since 10 dynamic
   * @since 23 static
   */
  enum NoticeType {
    /**
     * The notification is sent by the system authentication widget to notify the user of events related to the
     * authentication framework.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 10 dynamic
     * @since 23 static
     */
    WIDGET_NOTICE = 1
  }

  /**
   * Sends a notification from the user authentication widget. When the unified authentication widget is used for user
   * authentication, this API is used to receive notifications from the unified authentication widget and send the
   * notifications to the user authentication framework.
   *
   * @permission ohos.permission.SUPPORT_USER_AUTH
   * @param { NoticeType } noticeType - Notification type. It identifies the source of a notification. Currently,
   *     **WIDGET_NOTICE (1)** is supported, indicating that the notification is from the authentication widget.
   * @param { string } eventData - Event data, in bytes. It is a string in JSON format, containing the notification
   *     details, such as the authentication type and ready event. The data length range is (0, 65536). The JSON object must
   *     contain the following fields: **widgetContextId** (context ID of the component, number type), **event** (event
   *     type, string type), **version** (version number, string type), and **payload** (event payload object, object
   *     type).
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
   *     <br>1. Mandatory parameters are left unspecified.
   *     <br>2. Incorrect parameter types.
   *     <br>3. Parameter verification failed.
   * @throws { BusinessError } 12500002 - General operation error.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @since 10 dynamic
   * @since 23 static
   */
  function sendNotice(noticeType: NoticeType, eventData: string): void;

  /**
   * Enumerates the authentication result codes. They include all success codes and error codes for user authentication
   * operations. The application can determine the authentication result based on the return code and take corresponding
   * measures.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @atomicservice [since 12]
   * @since 9 dynamic
   * @since 23 static
   */
  enum UserAuthResultCode {
    /**
     * The operation is successful. It indicates that the user authentication is successful and the authentication token
     * is valid. The application can use the returned token to perform subsequent security operations.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 9 dynamic
     * @since 23 static
     */
    SUCCESS = 12500000,

    /**
     * The authentication fails. It indicates that the user characteristics do not match the enrolled credentials. The
     * possible cause is that the user input is incorrect or an unenrolled credential is used. It is recommended that
     * the user be prompted to try again.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 9 dynamic
     * @since 23 static
     */
    FAIL = 12500001,

    /**
     * A general operation error occurs. It indicates that an unknown error occurs during authentication. You are
     * advised to try again later or contact the system administrator.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 9 dynamic
     * @since 23 static
     */
    GENERAL_ERROR = 12500002,

    /**
     * The authentication is canceled. It indicates that the user or the system cancels the authentication. The
     * application can determine whether to initiate the authentication again based on the service logic.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 9 dynamic
     * @since 23 static
     */
    CANCELED = 12500003,

    /**
     * The authentication has timed out. It indicates that the user does not complete the authentication interaction
     * within the specified time (for example, the user does not enter the password in time or does not look at the
     * camera). You are advised to prompt the user to try again and pay attention to the operation time limit.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 9 dynamic
     * @since 23 static
     */
    TIMEOUT = 12500004,

    /**
     * The authentication type is not supported. It indicates that the current device does not support the specified
     * authentication type. For example, the device does not have a fingerprint sensor but the fingerprint
     * authentication is requested. You are advised to check the device capability or change the authentication type.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 9 dynamic
     * @since 23 static
     */
    TYPE_NOT_SUPPORT = 12500005,

    /**
     * The authentication trust level is not supported. It indicates that the specified authentication trust level is
     * higher than the highest level that the current authentication type can achieve. You are advised to lower the
     * authentication trust level or use a more secure authentication type.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 9 dynamic
     * @since 23 static
     */
    TRUST_LEVEL_NOT_SUPPORT = 12500006,

    /**
     * The system is busy. It indicates that the authentication service is busy processing other requests. You are
     * advised to try again later.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 9 dynamic
     * @since 23 static
     */
    BUSY = 12500007,

    /**
     * The parameter verification fails. It indicates that the passed parameters do not meet the requirements, for
     * example, the parameter type is incorrect or the parameter value is out of range. You are advised to check the
     * parameters and call the API again.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice
     * @since 20 dynamic
     * @since 23 static
     */
    INVALID_PARAMETERS = 12500008,

    /**
     * Authenticator locked. Indicates that the authenticator enters the frozen state due to multiple consecutive
     * authentication failures. The user can continue authentication only after the freezing is unblocked or the user
     * uses the PIN to unlock the authenticator. You can run the [getAuthLockState()]{@link userAuth.getAuthLockState}
     * command to query the freezing status.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 9 dynamic
     * @since 23 static
     */
    LOCKED = 12500009,

    /**
     * The user has not enrolled the specified system identity authentication credential. It indicates that the user has
     * not enrolled the requested authentication type (for example, fingerprint authentication is requested but the user
     * has not enrolled a fingerprint). You are advised to guide the user to enroll the corresponding credential first.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 9 dynamic
     * @since 23 static
     */
    NOT_ENROLLED = 12500010,

    /**
     * The user cancels the system authentication mode and selects the application-defined authentication. It indicates
     * that the user taps the navigation button on the authentication API and selects the custom authentication mode
     * provided by the application. The application needs to bring up the custom authentication API.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    CANCELED_FROM_WIDGET = 12500011,

    /**
     * The lock screen password has expired. It indicates that the system lock screen password has expired (for example,
     * an enterprise policy requires the password to be changed periodically). The user needs to update the lock screen
     * password before continuing to use the authentication function.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @atomicservice
     * @since 12 dynamic
     * @since 23 static
     */
    PIN_EXPIRED = 12500013,

    /**Failed to verify the AuthToken. VerifyAuthToken() and redeemScheduledAuthToken() system interface error codes,
     * indicating that token integrity verification fails and the token may be tampered with or damaged.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 18 dynamic
     * @since 23 static
     */
    AUTH_TOKEN_CHECK_FAILED = 12500015,

    /**
     * The AuthToken has expired. VerifyAuthToken() and redeemScheduledAuthToken() system interface error codes. For
     * verifyAuthToken(), this error is also returned when the time between token issuance and verification exceeds
     * allowableDuration.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 18 dynamic
     * @since 23 static
     */
    AUTH_TOKEN_EXPIRED = 12500016,

    /**
     * Failed to reuse the authentication result. queryReusableAuthResult() System interface error code, indicating that
     * querying the identity authentication result that can be reused fails. The possible causes are as follows: The
     * authentication result does not meet the reuse condition, the authentication result is invalid, or the credential
     * has been changed.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 20 dynamic
     * @since 23 static
     */
    REUSE_AUTH_RESULT_FAILED = 12500017,

    /**
     * The current time is not within any redemption window claimed by the timed authentication token.
     * redeemScheduledAuthToken() system interface error code.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 26.1.0 dynamic&static
     */
    AUTH_TOKEN_NOT_IN_WINDOW = 12500018,

    /**The credentials bound to the timing authentication token have been deleted or changed. verifyAuthToken() and
     * redeemScheduledAuthToken() system interface error codes, indicating that the credential bound to the token does
     * not match the entered credential.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 26.1.0 dynamic&static
     */
    AUTH_TOKEN_CREDENTIAL_INVALID = 12500019,

    /**
     * The redemption caller is different from the authentication caller. redeemScheduledAuthToken() system interface
     * error code, indicating that the redemption operation is not triggered by the application that initiates
     * authentication to obtain the customized authentication token.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    AUTH_TOKEN_CALLER_MISMATCH = 12500020
  }

  /**
   * Defines the authentication widget manager. It is used to register the custom authentication widget with the
   * **UserAuthWidgetMgr** for unified management and scheduling. The custom authentication widget can receive commands
   * from the user authentication framework and perform corresponding operations.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @since 10 dynamic
   * @since 23 static
   */
  interface UserAuthWidgetMgr {
    /**
     * Subscribes to command events from the user authentication framework. The authentication widget uses this API to
     * subscribe to commands from the user authentication framework so that it can perform corresponding authentication
     * operations based on the commands.
     *
     * @param { 'command' } type - Event type to subscribe to. The value **'command'** indicates that the event is used
     *     by the user authentication framework to send commands to the user authentication widget.
     * @param { IAuthWidgetCallback } callback - Callback function. It is used to receive commands from the user
     *     authentication framework. The authentication widget needs to parse the commands and perform corresponding
     *     operations in the callback.
     * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
     *     <br>1. Mandatory parameters are left unspecified.
     *     <br>2. Incorrect parameter types.
     *     <br>3. Parameter verification failed.
     * @throws { BusinessError } 12500002 - General operation error.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 10 dynamic
     */
    on(type: 'command', callback: IAuthWidgetCallback): void;

    /**
     * Subscribes to commands from the user authentication framework for the user authentication widget.
     *
     * @param { IAuthWidgetCallback } callback - Callback used to return the command from the user authentication
     *     framework to the user authentication widget.
     * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
     *     <br>1. Mandatory parameters are left unspecified.
     *     <br>2. Incorrect parameter types.
     *     <br>3. Parameter verification failed.
     * @throws { BusinessError } 12500002 - General operation error.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 23 static
     */
    onCommand(callback: IAuthWidgetCallback): void;

    /**
     * Unsubscribes from command events from the user authentication framework. The authentication widget uses this API
     * to unsubscribe from commands from the user authentication framework.
     *
     * @param { 'command' } type - Event type to subscribe to. The value **'command'** indicates that the event that the
     *     user authentication framework sends commands to the identity authentication widget is unsubscribed.
     * @param { IAuthWidgetCallback } callback - Callback function. Specifies the callback function to be
     *     deregistered. The callback function must be the same as the callback function transferred when the on(
     *     'command') method is registered. If this parameter is not transferred, all registered callbacks are canceled.
     *     Before using this function, ensure that the corresponding callback has been registered using the
     *     [on('command')]{@link userAuth.UserAuthWidgetMgr.on(type: 'command', callback: IAuthWidgetCallback)} method.
     * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
     *     <br>1. Mandatory parameters are left unspecified.
     *     <br>2. Incorrect parameter types.
     *     <br>3. Parameter verification failed.
     * @throws { BusinessError } 12500002 - General operation error.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 10 dynamic
     */
    off(type: 'command', callback?: IAuthWidgetCallback): void;

    /**
     * Unsubscribes from commands sent from the user authentication framework.
     *
     * @param { IAuthWidgetCallback } [callback] - Callback function to unsubscribe from.
     * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
     *     <br>1. Mandatory parameters are left unspecified.
     *     <br>2. Incorrect parameter types.
     *     <br>3. Parameter verification failed.
     * @throws { BusinessError } 12500002 - General operation error.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 23 static
     */
    offCommand(callback?: IAuthWidgetCallback): void;
  }

  /**
   * Obtains the authentication widget manager object. It is used to obtain the **UserAuthWidgetMgr** instance, which
   * can be used to register custom authentication widgets with the system for unified management.
   *
   * > **NOTE**
   *
   * > Each **UserAuthWidgetMgr** instance can manage one authentication widget. To manage multiple widgets, you need to
   * > obtain multiple instances.
   *
   * @permission ohos.permission.SUPPORT_USER_AUTH
   * @param { int } version - Version number of the authentication widget. Currently, only version 1 is supported. The
   *     widget version determines the communication protocol and supported features between the widget and the
   *     framework.
   * @returns { UserAuthWidgetMgr } Authentication widget manager object. It can be used to subscribe to and unsubscribe
   *     from commands from the user authentication framework.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 12500002 - General operation error.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @since 10 dynamic
   * @since 23 static
   */
  function getUserAuthWidgetMgr(version: int): UserAuthWidgetMgr;

  /**
   * Called to return the command sent from the user authentication framework to the user authentication widget.
   *
   * @param { string } cmdData - Command sent from the user authentication framework to the user authentication widget.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @since 23 static
   */
  type AuthWidgetCallbackSendCommandFunc = (cmdData: string) => void;

  /**
   * Defines the callback of the authentication widget. The authentication widget uses this callback to obtain commands
   * sent by the user authentication framework and perform corresponding authentication operations based on the command
   * content.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @since 10 dynamic
   * @since 23 static
   */
  interface IAuthWidgetCallback {
    /**
     * Triggered to receive commands from the user authentication framework. The user authentication framework uses this
     * callback to send commands to the identity authentication widget. The widget needs to parse the command content
     * and perform corresponding operations.
     *
     * @param { string } cmdData - Command data. It is a JSON string, containing the command content sent by the user
     *     authentication framework to the authentication widget. The JSON structure contains fields based on the
     *     command type. Common fields include **commandType** (string, command type), **authType** (array,
     *     authentication type list), and **result** (number, authentication result code). The widget needs to parse the
     *     data and perform the corresponding operations based on the command type.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 10 dynamic
     */
    sendCommand(cmdData: string): void;

    /**
     * Called to return the command sent from the user authentication framework to the user authentication widget.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @since 23 static
     */
    sendCommand: AuthWidgetCallbackSendCommandFunc;
  }

  /**
   * Triggered to obtain remote authentication page parameters. This callback type is used in remote authentication
   * scenarios. When the system needs to obtain the configuration parameters of the remote authentication page, it calls
   * this callback function.
   *
   * @param { Uint8Array } challenge - Random challenge value, which can be used to prevent replay attacks. It cannot
   *     exceed 32 bytes and can be passed in **Uint8Array([])** format. You are advised to use the random number
   *     generated by the [crypto framework]{@link @ohos.security.cryptoFramework:cryptoFramework} as the challenge
   *     value to enhance security.
   * @returns { WidgetParam } User authentication page configuration parameters. It includes the title and navigation
   *     button text of the authentication page.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @stagemodelonly
   * @since 26.0.0 dynamic&static
   */
  type WidgetParamCallback = (challenge: Uint8Array) => WidgetParam;

  /**
   * Triggered to return the remote authentication result. This callback type is used in remote authentication
   * scenarios. After remote authentication is complete, the system calls this callback function to return the
   * authentication result.
   *
   * @param { Uint8Array } challenge - Challenge value. It is a one-time random number used to prevent replay attacks,
   *     and is the same as the challenge value passed during authentication initiation.
   * @param { UserAuthResult } result - User authentication result. It contains information such as the authentication
   *     result code and authentication token.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @stagemodelonly
   * @since 26.0.0 dynamic&static
   */
  type ResultCallback = (challenge: Uint8Array, result: UserAuthResult) => void;

  /**
   * Defines the callback of remote authentication. This API is used in remote authentication scenarios to obtain
   * parameters of the remote authentication page and return the authentication result.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @stagemodelonly
   * @since 26.0.0 dynamic&static
   */
  interface IRemoteAuthCallback {
    /**
     * Callback triggered to obtain remote authentication page parameters. When a remote device initiates an
     * authentication request, the system calls this callback to obtain the configuration parameters on the
     * authentication page.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @stagemodelonly
     * @since 26.0.0 dynamic&static
     */
    onGetRemoteAuthWidgetParam: WidgetParamCallback;

    /**
     * Callback triggered to return the remote authentication result. After remote authentication is complete, the
     * system calls this callback to return the authentication result to the initiator.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @systemapi Hide this for inner system use.
     * @stagemodelonly
     * @since 26.0.0 dynamic&static
     */
    onRemoteAuthResult: ResultCallback;
  }

  /**
   * Register remote authentication callback. This API is used to register a callback API in remote authentication
   * scenarios. After registration, the system can obtain page parameters required for remote authentication through
   * callback and receive authentication results after authentication is complete. Repeated registration is not allowed.
   * If the registration is not used, call [unregisterRemoteAuthCallback()]{@link userAuth.unregisterRemoteAuthCallback}
   * to cancel the registration to avoid callback release failure.
   *
   * @permission ohos.permission.ACCESS_USER_AUTH_INTERNAL
   * @param { IRemoteAuthCallback } callback - Remote authentication callback API. It contains the callback function for
   *     obtaining authentication page parameters and returning the authentication result.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 12500002 - General operation error.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @stagemodelonly
   * @since 26.0.0 dynamic&static
   */
  function registerRemoteAuthCallback(callback: IRemoteAuthCallback): void;

  /**
   * Unregisters a remote authentication callback. This API is used to unregister a registered remote authentication
   * callback. After the callback is unregistered, the system does not receive requests for page parameters or
   * authentication result notifications for remote authentication.
   *
   * @permission ohos.permission.ACCESS_USER_AUTH_INTERNAL
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 12500002 - General operation error.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @stagemodelonly
   * @since 26.0.0 dynamic&static
   */
  function unregisterRemoteAuthCallback(): void;

  /**
   * Queries whether there is any reusable identity authentication result. This API is used to query whether there is an
   * authentication result that meets the reuse conditions before authentication is initiated. If such a result exists,
   * the **AuthToken** that can be reused is returned directly, and the user does not need to perform authentication
   * again.
   *
   * @permission ohos.permission.ACCESS_USER_AUTH_INTERNAL
   * @param { AuthParam } authParam - Represents the user authentication parameters. The parameters include the
   *     challenge value, authentication type list (**authType**), authentication trust level (**authTrustLevel**), and
   *     authentication result reuse configuration (**reuseUnlockResult**). Based on these parameters, the system
   *     determines whether there are reusable authentication results that meet the requirements.
   * @returns { Uint8Array } Reusable authentication token (**AuthToken**). If there are reusable authentication results
   *     that meet the requirements, the **AuthToken** data is returned. The maximum length is 1024 bytes. If there are
   *     no such results, an error code is returned.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 12500002 - General operation error.
   * @throws { BusinessError } 12500008 - The parameter is out of range.
   * @throws { BusinessError } 12500017 - Failed to reuse authentication result.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @systemapi Hide this for inner system use.
   * @since 20 dynamic
   * @since 23 static
   */
  function queryReusableAuthResult(authParam: AuthParam): Uint8Array;

  /**
   * User identification status enumeration.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.1 dynamic&static
   */
  enum UserRecognitionStatus {
    /**
     * Uncertain recognition status. It indicates that recognition is in progress or has not reached a conclusion.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @stagemodelonly
     * @atomicservice
     * @since 26.0.1 dynamic&static
     */
    UNCERTAIN = 0,

    /**
     * The recognized user does not match the active OS user.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @stagemodelonly
     * @atomicservice
     * @since 26.0.1 dynamic&static
     */
    MISMATCH = 1,

    /**
     * The recognized user matches the active OS user.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @stagemodelonly
     * @atomicservice
     * @since 26.0.1 dynamic&static
     */
    MATCH = 2
  }

  /**
   * Enumerates the user recognition result.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.1 dynamic&static
   */
  interface UserRecognitionResult {
    /**
     * Recognition status.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @stagemodelonly
     * @atomicservice
     * @since 26.0.1 dynamic&static
     */
    status: UserRecognitionStatus;

    /**
     * System user ID recognized, which is a non-negative integer.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @stagemodelonly
     * @atomicservice
     * @since 26.0.1 dynamic&static
     */
    userId: int;

    /**
     * Information about the recognized user.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @stagemodelonly
     * @atomicservice
     * @since 26.0.1 dynamic&static
     */
    userInfo: string;

    /**
     * Certification trust level. This parameter is valid only when status is set to MATCH.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @stagemodelonly
     * @atomicservice
     * @since 26.0.1 dynamic&static
     */
    authTrustLevel?: AuthTrustLevel;
  }

  /**
   * Defines the callback for the user recognition result.
   *
   * @param { UserRecognitionResult } result - User recognition result.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.1 dynamic&static
   */
  type UserRecognitionResultCallback = (result: UserRecognitionResult) => void;

  /**
   * Provides interfaces for querying and subscribing to user identification results. Obtain the instance using
   * [getUserRecognitionMgr()]{@link userAuth.getUserRecognitionMgr}.
   *
   * > **Note: **
   * >
   * > Each time getUserRecognitionMgr() is called, a new UserRecognitionMgr instance is returned.
   * > OnUserRecognitionChange() and offUserRecognitionChange() need to use the same instance.
   *
   *
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.1 dynamic&static
   */
  interface UserRecognitionMgr {
    /**
     * Obtains the latest user recognition result. This API uses a promise to return the result.
     *
     * @returns { Promise<UserRecognitionResult> } Promise used to return the user recognition result.
     * @throws { BusinessError } 12500002 - General operation error.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @stagemodelonly
     * @atomicservice
     * @since 26.0.1 dynamic&static
     */
    getUserRecognitionResult(): Promise<UserRecognitionResult>;

    /**
     * Subscribes to the user recognition result change event.
     *
     * @param { UserRecognitionResultCallback } callback - Callback for the user recognition result.
     * @throws { BusinessError } 12500002 - General operation error.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @stagemodelonly
     * @atomicservice
     * @since 26.0.1 dynamic&static
     */
    onUserRecognitionChange(callback: UserRecognitionResultCallback): void;

    /**
     * Unsubscribes from the user recognition result change event.
     *
     * @param { UserRecognitionResultCallback } [callback] - The callback to cancel. Only the callbacks subscribed
     *     through the [onUserRecognitionChange()]{@link userAuth.UserRecognitionMgr.onUserRecognitionChange} of the
     *     current instance can be canceled. If this parameter is not specified, all registered callbacks in the
     *     instance are canceled.
     * @throws { BusinessError } 12500002 - General operation error.
     * @syscap SystemCapability.UserIAM.UserAuth.Core
     * @stagemodelonly
     * @atomicservice
     * @since 26.0.1 dynamic&static
     */
    offUserRecognitionChange(callback?: UserRecognitionResultCallback): void;
  }

  /**
   * Obtains a [UserRecognitionMgr]{@link userAuth.UserRecognitionMgr} instance for querying and subscribing to user
   * recognition results. A new **UserRecognitionMgr** instance is returned each time this API is called.
   *
   * @permission ohos.permission.ACCESS_USER_PASSIVE_RECOGNITION
   * @returns { UserRecognitionMgr | null } User recognition manager instance. If the device does not support this
   *     capability, null is returned.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @syscap SystemCapability.UserIAM.UserAuth.Core
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.1 dynamic&static
   */
  function getUserRecognitionMgr(): UserRecognitionMgr | null;
}

export default userAuth;