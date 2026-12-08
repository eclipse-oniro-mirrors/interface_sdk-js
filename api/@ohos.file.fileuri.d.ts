/*
 * Copyright (C) 2022-2026 Huawei Device Co., Ltd.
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
 * @file File URI
 * @kit CoreFileKit
 */

import uri from './@ohos.uri';

/**
 * Provides fileUri APIS
 *
 * @namespace fileUri
 * @syscap SystemCapability.FileManagement.AppFileService
 * @since 9
 */

/**
 * Provides fileUri APIS
 *
 * @namespace fileUri
 * @syscap SystemCapability.FileManagement.AppFileService
 * @crossplatform [since 26.0.1]
 * @atomicservice
 * @since 15 dynamic
 * @since 23 static
 */
declare namespace fileUri {
  /**
   * FileUri represents the uri of the file.
   *
   * @extends uri.URI
   * @syscap SystemCapability.FileManagement.AppFileService
   * @since 10
   */
  /**
   * FileUri represents the uri of the file.
   *
   * @extends uri.URI
   * @syscap SystemCapability.FileManagement.AppFileService
   * @crossplatform [since 26.0.1]
   * @atomicservice
   * @since 15 dynamic
   * @since 23 static
   */
  class FileUri extends uri.URI {
    /**
     * Constructor for obtaining the instance of the FileUri class.
     *
     * @param { string } uriOrPath - Uri or Path.
     * @throws { BusinessError } 13900005 - I/O error
     * @throws { BusinessError } 13900020 - Invalid argument
     * @throws { BusinessError } 13900042 - Unknown error
     * @throws { BusinessError } 14300002 - Invalid uri
     * @syscap SystemCapability.FileManagement.AppFileService
     * @since 10
     */
    /**
     * Constructor for obtaining the instance of the FileUri class.
     *
     * @param { string } uriOrPath - Uri or Path.
     * @throws { BusinessError } 13900005 - I/O error
     * @throws { BusinessError } 13900020 - Invalid argument
     * @throws { BusinessError } 13900042 - Unknown error
     * @throws { BusinessError } 14300002 - Invalid uri
     * @syscap SystemCapability.FileManagement.AppFileService
     * @crossplatform [since 26.0.1]
     * @atomicservice
     * @since 15 dynamic
     * @since 23 static
     */
    constructor(uriOrPath: string);

    /**
     * Obtains the file name of uri.
     *
     * @returns { string }
     * string: Return the file name of uri
     * @readonly
     * @throws { BusinessError } 13900005 - I/O error
     * @throws { BusinessError } 13900042 - Unknown error
     * @syscap SystemCapability.FileManagement.AppFileService
     * @since 10
     */
    /**
     * Obtains the file name of uri.
     *
     * @returns { string }
     * string: Return the file name of uri
     * @readonly
     * @throws { BusinessError } 13900005 - I/O error
     * @throws { BusinessError } 13900042 - Unknown error
     * @syscap SystemCapability.FileManagement.AppFileService
     * @crossplatform [since 26.0.1]
     * @atomicservice
     * @since 15 dynamic
     * @since 23 static
     */
    get name(): string;

    /**
     * Get the full directory uri where the file URI is located
     *
     * @returns { string } Return the directory uri
     * @throws { BusinessError } 13900002 - No such file or directory
     * @throws { BusinessError } 13900012 - Permission denied
     * @throws { BusinessError } 13900042 - Unknown error
     * @syscap SystemCapability.FileManagement.AppFileService
     * @since 11
     */
    /**
     * Get the full directory uri where the file URI is located
     *
     * @returns { string } Return the directory uri
     * @throws { BusinessError } 13900002 - No such file or directory
     * @throws { BusinessError } 13900012 - Permission denied
     * @throws { BusinessError } 13900042 - Unknown error
     * @syscap SystemCapability.FileManagement.AppFileService
     * @crossplatform [since 26.0.1]
     * @atomicservice
     * @since 15 dynamic
     * @since 23 static
     */
    getFullDirectoryUri(): string;

    /**
     * Check whether the incoming URI is a remote URI
     *
     * @returns { boolean } Return true or false
     * @throws { BusinessError } 13900042 - Unknown error
     * @syscap SystemCapability.FileManagement.AppFileService
     * @since 12
     */
    /**
     * Check whether the incoming URI is a remote URI
     *
     * @returns { boolean } Return true or false
     * @throws { BusinessError } 13900042 - Unknown error
     * @syscap SystemCapability.FileManagement.AppFileService
     * @atomicservice
     * @since 15 dynamic
     * @since 23 static
     */
    isRemoteUri(): boolean;

    /**
     * Converts this URI into an encoded string.
     *
     * @returns { string } URI in a serialized string.
     * @syscap SystemCapability.Utils.Lang
     * @stagemodelonly   
     * @since 23 static
     */
    toString(): string;
  }
  
  /**
   * Get the uri from the path of file in app sandbox
   *
   * @param { string } path the path of file in app sandbox
   * @returns { string } Return the file uri
   * @throws { BusinessError } 401 - The input parameter is invalidPossible causes:1.Mandatory parameters are left unspecified;
   * <br>2.Incorrect parameter types.
   * @syscap SystemCapability.FileManagement.AppFileService
   * @since 9
   */
  /**
   * Get the uri from the path of file in app sandbox
   *
   * @param { string } path the path of file in app sandbox
   * @returns { string } Return the file uri
   * @throws { BusinessError } 401 - The input parameter is invalid. Possible causes:1.Mandatory parameters are left unspecified;
   * <br>2.Incorrect parameter types.
   * @syscap SystemCapability.FileManagement.AppFileService
   * @crossplatform [since 26.0.1]
   * @atomicservice
   * @since 15 dynamic
   * @since 23 static
   */
  function getUriFromPath(path: string): string;

  /**
   * Obtains the URI of an application extension based on the input path and extension name(which specifies the name of
   * the extension ability). When converting the path to a URI,
   * Chinese characters and non-digit characters in the path are encoded into percentages and concatenated to the URI.
   * The input path can be obtained from the application context, for example, **context.filesDir**.
   *
   * @param { string } path - Sandbox path of the file. Chinese characters and non-digit characters in the path are
   *     encoded into percentages. If the parameter is invalid, error code 401 is thrown.
   * @param { string } extensionName - Extension ability name of the application. If the parameter is invalid, error
   *     code 401 is thrown.
   * @returns { string } Generated URI.
   * @syscap SystemCapability.FileManagement.AppFileService
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic&static
   */
  function getUriFromPathWithExtName(path: string, extensionName: string): string;
}

export default fileUri;
