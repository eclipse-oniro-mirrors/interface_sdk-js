/*
 * Copyright (c) 2022-2022 Huawei Device Co., Ltd.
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
 * @file Facial Authentication
 * @kit UserAuthenticationKit
 */

/**
 * The **faceAuth** module is an important part of the OpenHarmony user identity and access management (UserIAM) and is
 * used to manage face enrollment. This module provides core APIs for face authentication management, allowing
 * developers to enroll and manage face information within the application.
 *
 * This module applies to the following scenarios:
 *
 * - Applications that need to implement the face enrollment function.
 * - Scenarios where the system-level identity authentication service needs to be integrated.
 * - Applications that need to customize the face preview page.
 *
 * @syscap SystemCapability.UserIAM.UserAuth.FaceAuth
 * @since 9 dynamic
 * @since 23 static
 */
declare namespace faceAuth {
  /**
   * Provides APIs for facial authentication management. It provides management features during face enrollment,
   * including setting the **SurfaceId** of the face preview page.
   *
   * @syscap SystemCapability.UserIAM.UserAuth.FaceAuth
   * @systemapi Hide this for inner system use.
   * @since 9 dynamic
   * @since 23 static
   */
  class FaceAuthManager {
    /**
     * Creates a face authentication manager object.
     *
     * @syscap SystemCapability.UserIAM.UserAuth.FaceAuth
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    constructor();

    /**
     * This parameter is used to set the surface ID on the face preview page during face recording. This API must be
     * used together with [addCredential()]{@link @ohos.account.osAccount:osAccount.UserIdentityManager#addCredential}.
     * The [getXComponentSurfaceId()]{@link XComponentController#getXComponentSurfaceId} method is used to obtain the
     * surface ID of the XComponent component to display the face preview image.
     *
     * @permission ohos.permission.MANAGE_USER_IDM
     * @param { string } surfaceId - [XComponent]{@link @global:XComponent}The ID of the held surface. Used to
     *     display face images during face recording.
     *     Face preview image. <br>**Note**: After the XComponent is initialized,
     *     The [getXComponentSurfaceId()]{@link XComponentController#getXComponentSurfaceId} method obtains a valid
     *     surface ID. If an invalid surface ID is transferred,
     *     SurfaceId may cause preview image display failure or interface invoking failure.
     * @throws { BusinessError } 201 - Permission denied.
     * @throws { BusinessError } 202 - Permission denied. Called by non-system application.
     * @throws { BusinessError } 12700001 - The service is unavailable.
     * @syscap SystemCapability.UserIAM.UserAuth.FaceAuth
     * @systemapi Hide this for inner system use.
     * @since 9 dynamic
     * @since 23 static
     */
    setSurfaceId(surfaceId: string): void;
  }
}

export default faceAuth;