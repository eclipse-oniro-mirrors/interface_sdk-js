'use static'
/*
 * Copyright (c) 2025 Huawei Device Co., Ltd.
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
  * @file WebView Controller
  * @kit ArkWeb
  */
import { Resource } from './global/resource';
import { SizeOptions } from '@ohos.arkui.component';
import { AsyncCallback, BusinessError } from './@ohos.base';
import { Callback } from './@ohos.base';
import type cert from './@ohos.security.cert';
import type image from './@ohos.multimedia.image';
import type print from './@ohos.print';

import { WebNetErrorList } from './@ohos.web.netErrorList';

/**
  * This module provides the web control capability. For details about the web page display capability, see
  * [Components]{@link @global:Web}.
  *
  * <!--RP1--><!--RP1End-->
  *
  * > **NOTE**
  * >
  * > - The initial APIs of this module are supported since API version 9. Updates will be marked with a superscript to indicate their earliest API version.
  * >
  * > - The sample effect is subject to the actual device.
  * >
  * > - Static methods must be used on the user interface (UI) thread.
  *
  * ## Required Permissions
  *
  * **ohos.permission.INTERNET**, required for accessing online web pages. For details about how to apply for a permission,
  * see [Declaring Permissions](docroot://security/AccessToken/declare-permissions.md).
  *
  * @namespace webview
  * @syscap SystemCapability.Web.Webview.Core
  * @since 23 static
  */
declare namespace webview {

    /**
     * Defines the Web's request/response header.
     *
     * @typedef WebHeader
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    interface WebHeader {
        /**
         * Gets the key of the request/response header.
         * @type { string }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        headerKey: string;

        /**
         * Gets the value of the request/response header.
         * @type { string }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        headerValue: string;
    }

    /**
     * Enum type supplied to {@link getHitTest} for indicating the cursor node HitTest.
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum WebHitTestType {
        /**
         * Editable area.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        EDIT_TEXT = 0,

        /**
         * Email address.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        EMAIL = 1,

        /**
         * Hyperlink, where **src** is **http**.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        HTTP_ANCHOR = 2,

        /**
         * Image with a hyperlink, where **src** is http + HTML::img.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        HTTP_ANCHOR_IMG = 3,

        /**
         * HTML::img tag.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        IMG = 4,

        /**
         * Geographical address.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        MAP = 5,

        /**
         * Phone number.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        PHONE = 6,

        /**
         * Unknown content.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        UNKNOWN = 7
    }

    /**
     * Defines the mode for using HttpDns.
     * @enum {number}
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum SecureDnsMode {
        /**
         * Do not use HttpDns, can be used to revoke previously used HttpDns configuration.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        OFF = 0,
        /**
         * By default, the user-settings of HttpDns is used for dns resolution, and if it fails,
         * the system dns is used for resolution.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        AUTO = 1,
        /**
         * Use the user-settings of HttpDns for dns resolution. If it fails, it will not
         * fall back to the system dns, which will directly cause the page to fail to load.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        SECURE_ONLY = 2,
    }

    /**
     * Defines the security level for the page.
     *
     * @enum {number}
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum SecurityLevel {
        /**
         * Unable to determine whether it is safe or not, the non-http/https protocol used.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        NONE = 0,

        /**
         * Indicates the HTTPS protocol used by the page and the authentication is successful.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        SECURE = 1,

        /**
         * The page is insecure. For example, the HTTP protocol is used or the HTTPS protocol
         * is used but use an legacy TLS version.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        WARNING = 2,

        /**
         * Attempted HTTPS and failed, the authentication is failed.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        DANGEROUS = 3,
    }

    /**
     * For details about the ArkWeb kernel version, see
     * [Adaptation Guide for the M114 Kernel on OpenHarmony 6.0](https://gitcode.com/openharmony-tpc/chromium_src/blob/132_trunk/web/ReleaseNote/CompatibleWithLegacyWebEngine.md)
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum ArkWebEngineVersion {
        /**
         * Default system kernel. For OpenHarmony 6.0, the default kernel is M132.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        SYSTEM_DEFAULT = 0,
        /**
         * Legacy kernel of OpenHarmony 6.0. You can select this legacy kernel. If it does not exist, the setting is
         * invalid.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        M114 = 1,
        /**
         * Evergreen kernel of OpenHarmony 6.0, which is M132 by default. If it does not exist, the setting is invalid.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        M132 = 2,
        /**
         * ArkWeb M144 version.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 26.0.0 static
         */
        M144 = 3,
        /**
         * Evergreen kernel, which is the latest kernel of the system. You can choose to use the latest kernel for each
         * system version. This setting takes effect for OpenHarmony 6.1 and later versions.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        ARKWEB_EVERGREEN = 99999
    }

    /**
     * Enumerates the playback states on the current web page.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum MediaPlaybackState {
        /**
         * No audio or video playback is started on the page.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        NONE = 0,
        /**
         * The audio and video on the page are being played.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        PLAYING = 1,
        /**
         * The audio and video on the page are paused.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        PAUSED = 2,
        /**
         * The audio and video on the page are stopped.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        STOPPED = 3
    }

    /**
     * Enumerates the memory pressure levels. When an application clears the cache occupied by the **Web** component,
     * the **Web** kernel releases the cache based on the memory pressure level.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum PressureLevel {
        /**
         * Moderate memory pressure level. At this level, the **Web** kernel attempts to release the cache that has low
         * reallocation overhead and does not need to be used immediately.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        MEMORY_PRESSURE_LEVEL_MODERATE = 1,
        /**
         * Critical memory pressure level. At this level, the **Web** kernel attempts to release all possible memory
         * caches.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        MEMORY_PRESSURE_LEVEL_CRITICAL = 2
    }

    /**
     * Provides element information of the click area. related to {@link getLastHitTest} method.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    interface HitTestValue {
        /**
         * Get the hit test type.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        type: WebHitTestType;
        /**
         * Get the hit test extra data.
         * If the clicked area is an image or a link, the additional parameter information is it's URL address.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        extra: string;
    }

    /**
     * Defines the configuration of web custom scheme, related to {@link customizeSchemes} method.
     *
     * @typedef WebCustomScheme
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    interface WebCustomScheme {
        /**
         * Name of the custom scheme.
         *
         * @type { string }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        schemeName: string;

        /**
         * Whether Cross-Origin Resource Sharing is supported.
         *
         * @type { boolean }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        isSupportCORS: boolean;

        /**
         * Whether fetch request is supported.
         *
         * @type { boolean }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        isSupportFetch: boolean;

        /**
         * If isStandard is true, the scheme will be handled as a standard scheme. The standard
         * schemes needs to comply with the URL normalization and parsing rules defined in Section 3.1 of RFC 1738,
         * which can be found in the http://www.ietf.org/rfc/rfc1738.txt.
         *
         * @type { ?boolean }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        isStandard?: boolean;

        /**
         * If isLocal is true, the same security rules as those applied to the "file" URL will be
         * used to handle the scheme.
         *
         * @type { ?boolean }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        isLocal?: boolean;

        /**
         * If isDisplayIsolated is true, then the scheme can only be displayed from other content
         * hosted using the same scheme.
         *
         * @type { ?boolean }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        isDisplayIsolated?: boolean;

        /**
         * If isSecure is true, the same security rules as those applied to the "https" URL will be
         * used to handle the scheme.
         *
         * @type { ?boolean }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        isSecure?: boolean;

        /**
         * If isCspBypassing is true, then this scheme can bypass Content Security Policy (CSP)
         * checks. In most cases, this value should not be true when isStandard is true.
         *
         * @type { ?boolean }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        isCspBypassing?: boolean;

        /**
         * If isCodeCacheSupported is true, then the js of this scheme can generate code cache.
         *
         * @type { ?boolean }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        isCodeCacheSupported?: boolean;
    }

    /**
     * Defines the callback of createPdf, related to {@link createPDF} method.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    class PdfData {
        /**
         * Return the data stream generated by the webpage.
         *
         * @returns { Uint8Array } return pdf data.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        pdfArrayBuffer(): Uint8Array;
    }

    /**
     * Defines the configuration of creating pdf, related to {@Link createPdf} method.
     *
     * @typedef PdfConfiguration
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    interface PdfConfiguration {
        /**
         * Number of the width. Unit: in.
         *
         * @type { double }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        width: double;

        /**
         * Number of the height. Unit: in.
         *
         * @type { double }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        height: double;

        /**
         * Number of the marginTop. Unit: in.
         *
         * @type { double }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        marginTop: double;

        /**
         * Number of the marginBottom. Unit: in.
         *
         * @type { double }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        marginBottom: double;

        /**
         * Number of the marginRight. Unit: in.
         *
         * @type { double }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        marginRight: double;

        /**
         * Number of the marginLeft. Unit: in.
         *
         * @type { double }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        marginLeft: double;

        /**
         * Number of the scaling.
         *
         * @type { ?double }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        scale?: double;

        /**
         * Whether background should be printed when creating pdf.
         *
         * @type { ?boolean }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        shouldPrintBackground?: boolean;
    }

    /**
     * Provides usage information of the Web SQL Database.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    interface WebStorageOrigin {
        /**
         * Index of the origin.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        origin: string;
        /**
         * Storage usage of the origin.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        usage: double;
        /**
         * Storage quota of the origin.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        quota: double;
    }

    /**
     * Defines the Web's request info.
     *
     * @typedef RequestInfo
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    interface RequestInfo {
        /**
         * Gets the url of the request.
         * @type { string }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        url: string;

        /**
         * Gets the method of the request.
         * @type { string }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        method: string;

        /**
         * Gets the form data of the request.
         * @type { string }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        formData: string;
    }

    /**
     * Defines the scroll offset of the webpage in view port, the unit is virtual pixel.
     * Related to {@link getScrollOffset} method.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    interface ScrollOffset {
        /**
         * Get the horizontal offset. The unit is vp
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        x: double;
        /**
         * Get the vertical offset. The unit is vp
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        y: double;
    }

    /**
     * Subscribe to a callback of a specified type of web event once.
     *
     * @param {string} type Types of web event.
     * @param {Callback<void>} callback Indicate callback used to receive the web event.
     *
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
     * <br>2. Incorrect parameter types. 3.Parameter verification failed.
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    function once(type: string, callback: Callback<void>): void;

    /**
     * Implements a **WebStorage** object to manage the Web SQL database and HTML5 Web Storage APIs. All **Web**
     * components in an application share a **WebStorage** object.
     *
     * > **NOTE**
     * >
     * > - The sample effect is subject to the actual device.
     * >
     * > - You must load the **Web** component before calling the APIs in **WebStorage**.
     * >
     * > - After the ArkWeb kernel is upgraded to M132, the Web SQL database management becomes invalid because the
     * > kernel discards Web SQL. For details about the ArkWeb kernel version, see
     * > [Constraints](docroot://web/web-component-overview.md#constraints).
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    class WebStorage {
        /**
         * Deletes all storage data used by JavaScript storage APIs, including the Web SQL Database and HTML5-supported
         * Web storage APIs.
         *
         * @param { boolean } [incognito] - Whether to delete all data in the Web SQL Database in incognito mode. The
         *     value **true** means to delete all data in the Web SQL Database in incognito mode, and **false** means
         *     the opposite.<br>Default value: **false**.<br>If **undefined** or **null** is passed, the value is
         *     **false**.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static deleteAllData(incognito?: boolean): void;
        /**
         * Deletes all data in the specified origin.
         *
         * @param { string } origin - Index of the origin, which is obtained through
         *     [getOrigins]{@link webview.WebStorage.static getOrigins(callback: AsyncCallback<Array<WebStorageOrigin>>)}
         *     .
         * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
         *     <br>1. Mandatory parameters are left unspecified.
         *     <br>2. Incorrect parameter types.
         *     <br>3. Parameter verification failed.
         * @throws { BusinessError } 17100011 - Invalid origin.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static deleteOrigin(origin: string): void;
        /**
         * Obtains information about origins that are currently using the Web SQL Database and HTML5-supported Web
         * Storage APIs. This API uses a promise to return the result.
         *
         * @returns { Promise<Array<WebStorageOrigin>> } Promise used to return the information about the
         *     origins.
         * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
         *     <br>1. Mandatory parameters are left unspecified.
         *     <br>2. Incorrect parameter types.
         *     <br>3. Parameter verification failed.
         * @throws { BusinessError } 17100012 - Invalid web storage origin.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static getOrigins(): Promise<Array<WebStorageOrigin>>;
        /**
         * Obtains information about origins that are currently using the Web SQL Database and HTML5-supported Web
         * Storage APIs. This API uses an asynchronous callback to return the result.
         *
         * @param { AsyncCallback<Array<WebStorageOrigin>> } callback - Callback used to return the information about
         *     the origins.
         * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
         *     <br>1. Mandatory parameters are left unspecified.
         *     <br>2. Incorrect parameter types.
         *     <br>3. Parameter verification failed.
         * @throws { BusinessError } 17100012 - Invalid web storage origin.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static getOrigins(callback: AsyncCallback<Array<WebStorageOrigin>>): void;
        /**
         * Get the web storage quota with the origin.
         * @param { string } origin -  The origin which to be inquired.
         * @returns { Promise<double> } - the promise returned by the function. Unit: byte.
         * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
         *     <br>1. Mandatory parameters are left unspecified.
         *     <br>2. Incorrect parameter types.
         *     <br>3. Parameter verification failed.
         * @throws { BusinessError } 17100011 - Invalid origin.
         * @static
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static getOriginQuota(origin: string): Promise<double>;
        /**
         * Obtains the storage quota of an origin in Web SQL Database and HTML5-supported Web Storage APIs, in bytes.
         * This API uses an asynchronous callback to return the result.
         *
         * @param { string } origin - Index of the origin.
         * @param { AsyncCallback<double> } callback - The origin which to be inquired.
         *     - Storage quota of the origin.<br>**number** is a long integer
         *     ranging from -2,147,483,648 to 2,147,483,647.
         * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
         *     <br>1. Mandatory parameters are left unspecified.
         *     <br>2. Incorrect parameter types.
         *     <br>3. Parameter verification failed.
         * @throws { BusinessError } 17100011 - Invalid origin.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static getOriginQuota(origin: string, callback: AsyncCallback<double>): void;
        /**
         * Obtains the storage usage of an origin in the Web SQL Database and HTML5-supported Web Storage APIs, in
         * bytes. This API uses a promise to return the result.
         *
         * @param { string } origin - Index of the origin.
         * @returns { Promise<double> } Promise used to return the storage usage of the origin.
         * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
         *     <br>1. Mandatory parameters are left unspecified.
         *     <br>2. Incorrect parameter types.
         *     <br>3. Parameter verification failed.
         * @throws { BusinessError } 17100011 - Invalid origin.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static getOriginUsage(origin: string): Promise<double>;
        /**
         * Obtains the storage usage of an origin in the Web SQL Database and HTML5-supported Web Storage APIs, in
         * bytes. This API uses an asynchronous callback to return the result.
         *
         * @param { string } origin - Index of the origin.
         * @param { AsyncCallback<double> } callback - Storage usage of the origin.
         * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
         *     <br>1. Mandatory parameters are left unspecified.
         *     <br>2. Incorrect parameter types.
         *     <br>3. Parameter verification failed.
         * @throws { BusinessError } 17100011 - Invalid origin.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static getOriginUsage(origin: string, callback: AsyncCallback<double>): void;
    }

    /**
     * Implements a **WebDataBase** object.
     *
     * > **NOTE**
     * >
     * > - The sample effect is subject to the actual device.
     * >
     * > - You must load the **Web** component before calling the APIs in **WebDataBase**.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    class WebDataBase {
        /**
         * Checks whether any saved HTTP authentication credentials exist. This API returns the result synchronously.
         *
         * @returns { boolean } Whether any saved HTTP authentication credentials exist.
         *     <br>**true** is returned if any saved HTTP authentication credentials exist; otherwise, **false** is returned.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static existHttpAuthCredentials(): boolean;
        /**
         * Deletes all HTTP authentication credentials saved in the cache. This API returns the result synchronously.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static deleteHttpAuthCredentials(): void;
        /**
         * Retrieves HTTP authentication credentials for a given host and realm. This API returns the result
         * synchronously.
         *
         * @param { string } host - Host to which the HTTP authentication credential is applied.
         * @param { string } realm - Realm to which the HTTP authentication credential is applied.
         * @returns { Array<string> } Array of the matching user names and passwords is returned if the operation is
         *     successful; otherwise, an empty array is returned.
         * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
         *     <br>1. Mandatory parameters are left unspecified.
         *     <br>2. Incorrect parameter types.
         *     <br>3. Parameter verification failed.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static getHttpAuthCredentials(host: string, realm: string): Array<string>;
        /**
         * Saves HTTP authentication credentials for a given host and realm. This API returns the result synchronously.
         *
         * @param { string } host - Host to which the HTTP authentication credential is applied.
         * @param { string } realm - Realm to which the HTTP authentication credential is applied.
         * @param { string } username - User name.
         * @param { string } password - Password.
         * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
         *     <br>1. Mandatory parameters are left unspecified.
         *     <br>2. Incorrect parameter types.
         *     <br>3. Parameter verification failed.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static saveHttpAuthCredentials(host: string, realm: string, username: string, password: string): void;
    }

    /**
     * Implements a GeolocationPermissions object.
     *
     * <p><strong>API Note</strong>:<br>
     * You must load the Web component before calling the APIs in GeolocationPermissions.
     * </p>
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    class GeolocationPermissions {
        /**
         * Allows the specified origin to use the geolocation information.
         * @param { string } origin - Index of the origin.
         * @param { boolean } incognito - Whether to allow the specified origin to use the geolocation information
         *                                in incognito mode. {@code true} means to allow the specified origin to use the
         *                                geolocation information in incognito mode; {@code false} means to allow the
         *                                specified origin to use the geolocation information in normal non-incognito mode.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100011 - Invalid origin.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static allowGeolocation(origin: string, incognito?: boolean): void;

        /**
         * Delete geolocation permissions for specifies source.
         * @param { string } origin - Url source.
         * @param { boolean } incognito - {@code true} delete geolocation permissions for specifies source
         *                                in incognito mode; {@code false} otherwise.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100011 - Invalid origin.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static deleteGeolocation(origin: string, incognito?: boolean): void;

        /**
         * Clears the geolocation permission status of all sources.
         *
         * @param { boolean } incognito - Whether to clear the geolocation permission status of all sources in incognito
         *                                mode. {@code true} means to clear the geolocation permission status of
         *                                all sources in incognito mode; {@code false} means to clear the geolocation
         *                                permission status of all sources in normal non-incognito mode.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static deleteAllGeolocation(incognito?: boolean): void;

        /**
         * Gets the geolocation permission status of the specified source.
         * @param { string } origin - Url source.
         * @param { boolean } incognito - {@code true} gets the geolocation permission status of the
         *                                specified source in incognito mode; {@code false} otherwise.
         * @returns { Promise<boolean> } A Promise instance that obtains the permission
         *                               status of the specified source and obtains successfully,
         *                               true for authorization, false for access denial. Failed
         *                               to get, indicating that the permission status of the
         *                               specified source does not exist.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100011 - Invalid origin.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static getAccessibleGeolocation(origin: string, incognito?: boolean): Promise<boolean>;

        /**
         * Gets the geolocation permission status of the specified source.
         * @param { string } origin - Url source.
         * @param { AsyncCallback<boolean> } callback - Returns the geolocation permission status for
         *                                              the specified source. Successful acquisition,
         *                                              true means authorized, false means access is
         *                                              denied. Failed to get, indicating that the
         *                                              permission status of the specified source does
         *                                              not exist.
         * @param { boolean } incognito - {@code true} gets the geolocation permission status of the
         *                                specified source in incognito mode; {@code false} otherwise.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100011 - Invalid origin.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static getAccessibleGeolocation(origin: string, callback: AsyncCallback<boolean>, incognito?: boolean): void;

        /**
         * Get all stored geolocation permission url source.
         * @param { boolean } incognito - {@code true} get all stored geolocation permission url source
         *                                in incognito mode; {@code false} otherwise.
         * @returns { Promise<Array<string>> } A Promise instance that gets all source information about
         *                                     the stored geolocation permission state.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static getStoredGeolocation(incognito?: boolean): Promise<Array<string>>;

        /**
         * Get all stored geolocation permission url source.
         * @param { AsyncCallback<Array<string>> } callback - Returns all source information for
         *                                                    stored geolocation permission states.
         * @param { boolean } incognito - {@code true} gets all stored geolocation permission url
         *                                source in incognito mode; {@code false} otherwise.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static getStoredGeolocation(callback: AsyncCallback<Array<string>>, incognito?: boolean): void;
    }

    /**
     * Provides methods for managing the web cookies.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    class WebCookieManager {
        /**
         * Gets all cookies for the given URL.
         *
         * @param { string } url - The URL for which the cookies are requested.
         * @param { boolean } incognito - {@code true} gets all cookies for the given URL
         *                                in incognito mode; {@code false} otherwise.
         * @returns { string } - The cookie value for the given URL.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @throws { BusinessError } 17100002 - URL error. No valid cookie found for the specified URL.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static fetchCookieSync(url: string, incognito?: boolean): string;

        /**
         * Gets all cookies for the given URL Asynchronously.
         *
         * @param { string } url - The URL for which the cookies are requested.
         * @returns { Promise<string> } - A promise resolved after the cookies of given URL have been gotten.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @throws { BusinessError } 17100002 - URL error. No valid cookie found for the specified URL.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static fetchCookie(url: string): Promise<string>;

        /**
         * Gets all cookies for the given URL Asynchronously.
         *
         * @param { string } url - The URL for which the cookies are requested.
         * @param { boolean } incognito - {@code true} gets all cookies for the given URL
         *                                in incognito mode; {@code false} otherwise.
         * @returns { Promise<string> } - A promise resolved after the cookies of given URL have been gotten.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @throws { BusinessError } 17100002 - URL error. No valid cookie found for the specified URL.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static fetchCookie(url: string, incognito: boolean): Promise<string>;

        /**
         * Gets all cookies for the given URL Asynchronously.
         *
         * @param { string } url - The URL for which the cookies are requested.
         * @param { AsyncCallback<string> } callback - Called after the cookies of given URL have been gotten.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @throws { BusinessError } 17100002 - URL error. No valid cookie found for the specified URL.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static fetchCookie(url: string, callback: AsyncCallback<string>): void;

        /**
         * Set a single cookie (key-value pair) for the given URL.
         *
         * @param { string } url - The URL for which the cookie is to be set.
         * @param { string } value - The cookie as a string, using the format of the 'Set-Cookie' HTTP response header.
         * @param { boolean } incognito - {@code true} set a single cookie (key-value pair) for the given URL
         *                                in incognito mode; {@code false} otherwise.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @throws { BusinessError } 17100002 - URL error. No valid cookie found for the specified URL.
         * @throws { BusinessError } 17100005 - The provided cookie value is invalid. It must follow the format specified
         * <br>in RFC 6265.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static configCookieSync(url: string, value: string, incognito?: boolean): void;

        /**
         * Set a single cookie (key-value pair) for the given URL.
         *
         * @param { string } url - The URL for which the cookie is to be set.
         * @param { string } value - The cookie as a string, using the format of the 'Set-Cookie' HTTP response header.
         * @param { boolean } incognito - {@code true} set a single cookie (key-value pair) for the given URL
         *                                in incognito mode; {@code false} otherwise.
         * @param { boolean } includeHttpOnly - {@code true} HTTP-only cookies can also be overwritten;
         *                                      {@code false} otherwise.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @throws { BusinessError } 17100002 - URL error. No valid cookie found for the specified URL.
         * @throws { BusinessError } 17100005 - The provided cookie value is invalid. It must follow the format specified
         * <br>in RFC 6265.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static configCookieSync(url: string, value: string, incognito: boolean, includeHttpOnly: boolean): void;

        /**
         * Set a single cookie (key-value pair) for the given URL Asynchronously.
         *
         * @param { string } url - The URL for which the cookie is to be set.
         * @param { string } value - The cookie as a string, using the format of the 'Set-Cookie' HTTP response header.
         * @returns { Promise<void> } - A promise resolved after the cookies of given URL have been set.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @throws { BusinessError } 17100002 - URL error. No valid cookie found for the specified URL.
         * @throws { BusinessError } 17100005 - The provided cookie value is invalid. It must follow the format specified
         * <br>in RFC 6265.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static configCookie(url: string, value: string): Promise<void>;

        /**
         * Set a single cookie (key-value pair) for the given URL Asynchronously.
         *
         * @param { string } url - The URL for which the cookie is to be set.
         * @param { string } value - The cookie as a string, using the format of the 'Set-Cookie' HTTP response header.
         * @param { boolean } incognito - {@code true} set a single cookie (key-value pair) for the given URL
         *                                in incognito mode; {@code false} otherwise.
         * @param { boolean } includeHttpOnly - {@code true} HTTP-only cookies can also be overwritten;
         *                                      {@code false} otherwise.
         * @returns { Promise<void> } - A promise resolved after the cookies of given URL have been set.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @throws { BusinessError } 17100002 - URL error. No valid cookie found for the specified URL.
         * @throws { BusinessError } 17100005 - The provided cookie value is invalid. It must follow the format specified
         * <br>in RFC 6265.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static configCookie(url: string, value: string, incognito: boolean, includeHttpOnly: boolean): Promise<void>;

        /**
         * Set a single cookie (key-value pair) for the given URL Asynchronously.
         *
         * @param { string } url - The URL for which the cookie is to be set.
         * @param { string } value - The cookie as a string, using the format of the 'Set-Cookie' HTTP response header.
         * @param { AsyncCallback<void> } callback - Called after the cookies have been set.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @throws { BusinessError } 17100002 - URL error. No valid cookie found for the specified URL.
         * @throws { BusinessError } 17100005 - The provided cookie value is invalid. It must follow the format specified
         * <br>in RFC 6265.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static configCookie(url: string, value: string, callback: AsyncCallback<void>): void;

        /**
         * Save the cookies synchronously.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static saveCookieSync(): void;

        /**
         * Save the cookies Asynchronously.
         * @returns { Promise<void> } - A promise resolved after the cookies have been saved.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static saveCookieAsync(): Promise<void>;

        /**
         * Save the cookies Asynchronously.
         * @param { AsyncCallback<void> } callback - Called after the cookies have been saved.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static saveCookieAsync(callback: AsyncCallback<void>): void;

        /**
         * Get whether the instance can send and accept cookies.
         *
         * @returns { boolean } True if the instance can send and accept cookies else false.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static isCookieAllowed(): boolean;

        /**
         * Set whether the instance should send and accept cookies.
         * By default this is set to be true.
         *
         * @param { boolean } accept - Whether the instance should send and accept cookies.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static putAcceptCookieEnabled(accept: boolean): void;

        /**
         * Get whether the instance can send and accept thirdparty cookies.
         *
         * @returns { boolean } True if the instance can send and accept thirdparty cookies else false.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static isThirdPartyCookieAllowed(): boolean;

        /**
         * Set whether the instance should send and accept thirdparty cookies.
         * By default this is set to be false.
         *
         * @param { boolean } accept - Whether the instance should send and accept thirdparty cookies.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static putAcceptThirdPartyCookieEnabled(accept: boolean): void;

        /**
         * Check whether exists any cookies.
         *
         * @param { boolean } incognito - {@code true} check whether exists any cookies.
         *                                in incognito mode; {@code false} otherwise.
         * @returns { boolean } True if exists more than one cookie else false;
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static existCookie(incognito?: boolean): boolean;

        /**
         * Remove all cookies.
         *
         * @param { boolean } incognito - {@code true} remove all cookies in incognito mode;
         *                                {@code false} otherwise.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static clearAllCookiesSync(incognito?: boolean): void;

        /**
         * Remove all cookies Asynchronously.
         * @returns { Promise<void> } - A promise resolved after the cookies have been deleted.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static clearAllCookies(): Promise<void>;

        /**
         * Remove all cookies Asynchronously.
         * @param { AsyncCallback<void> } callback - Called after the cookies have been deleted.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static clearAllCookies(callback: AsyncCallback<void>): void;

        /**
         * Delete the session cookies.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static clearSessionCookieSync(): void;

        /**
         * Delete the session cookies Asynchronously.
         * @returns { Promise<void> } - A promise resolved after the cookies have been deleted.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static clearSessionCookie(): Promise<void>;

        /**
         * Delete the session cookies Asynchronously.
         * @param { AsyncCallback<void> } callback - Called after the cookies have been deleted.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static clearSessionCookie(callback: AsyncCallback<void>): void;

        /**
         * Delays the initialization of the web engine. By default, the web engine is initialized
         * when the CookieManager interface is called. By setting the 'lazy' parameter to true,
         * the web engine will not be initialized when the CookieManager interface is called.
         * Instead, the web engine will be initialized either when the web component is created
         * or when initializeWebEngine is called.
         *
         * > **NOTE**
         * >
         * > -Since API version 26.0.1, when set to **true**, CookieManager interfaces can be used in asynchronous threads.
         *
         * @param { boolean } lazy - Controls whether to delay the initialization of the web engine.
         * @static
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static setLazyInitializeWebEngine(lazy: boolean): void;

        /**
         * Fetches all stored cookies asynchronously.
         *
         * @param { boolean } incognito - {@code true} Gets all cookies in incognito context; {@code false} otherwise.
         * @returns { Promise<Array<WebHttpCookie>> } - A promise resolved after the cookies gotten.
         * @static
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static fetchAllCookies(incognito: boolean): Promise<Array<WebHttpCookie>>;

        /**
         * Gets all cookies for the given URL Asynchronously.
         *
         * @param { string } url - The URL for which to fetch cookies.
         * @param { boolean } incognito - Whether to fetch cookies in incognito mode.
         * @param { boolean } includePartitionedCookies - If true, allows fetching first-party partitioned cookies.
         * @returns { Promise<string> } A promise resolved with the cookie string.
         * @throws { BusinessError } 17100002 - URL error. No valid cookie found for the specified URL.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.0.0 static
         */
        static fetchCookie(url: string, incognito: boolean, includePartitionedCookies: boolean): Promise<string>;

        /**
         * Gets all cookies for the given URL.
         *
         * @param { string } url - The URL for which the cookies are requested.
         * @param { boolean } [incognito] - {@code true} gets all cookies for the given URL
         *     in incognito mode; {@code false} otherwise.
         * @param { boolean } [includePartitionedCookies] - If true, allows fetching first-party partitioned
         *     cookies.
         * @returns { string } - The cookie value for the given URL.
         * @throws { BusinessError } 17100002 - URL error. No valid cookie found for the specified URL.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.0.0 static
         */
        static fetchCookieSync(url: string, incognito?: boolean, includePartitionedCookies?: boolean): string;
    }

    /**
     * Enum type supplied to {@link onMessageEventExt} for indicating the type of web message.
     *
     * @enum {number}
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum WebMessageType {
        /**
         * Unsupported data type.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        NOT_SUPPORT,

        /**
         * The string data type.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        STRING,

        /**
         * The number data type.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        NUMBER,

        /**
         * The boolean data type.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        BOOLEAN,

        /**
         * The arraybuffer data type.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        ARRAY_BUFFER,

        /**
         * The array data type.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        ARRAY,

        /**
         * The error data type.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        ERROR
    }

    /**
     * The message received or sent from web message port.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    class WebMessageExt {
        /**
         * Get the type of the web message.
         * @returns { WebMessageType } - Returns data of WebMessageType type
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getType(): WebMessageType;

        /**
         * Get the string value of the web message.
         * @returns { string } - Returns data of string type
         * @throws { BusinessError } 17100014 - The type and value of the message do not match.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getString(): string;

        /**
         * Get the number value of the web message.
         * @returns { double | long } - Returns data of number type
         * @throws { BusinessError } 17100014 - The type and value of the message do not match.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getNumber(): double | long;

        /**
         * Get the boolean value of the web message.
         * @returns { boolean } - Returns data of Boolean type
         * @throws { BusinessError } 17100014 - The type and value of the message do not match.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getBoolean(): boolean;

        /**
         * Get the array buffer value of the web message.
         * @returns { ArrayBuffer } - Returns data of ArrayBuffer type
         * @throws { BusinessError } 17100014 - The type and value of the message do not match.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getArrayBuffer(): ArrayBuffer;

        /**
         * Get the array value of the web message.
         * @returns { Array<string | double | long | boolean> } - Returns data of Array type
         * @throws { BusinessError } 17100014 - The type and value of the message do not match.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getArray(): Array<string | double | long | boolean>;

        /**
         * Get the error value of the web message.
         * @returns { Error } - Returns data of Error type
         * @throws { BusinessError } 17100014 - The type and value of the message do not match.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getError(): Error;

        /**
         * Set the type of the web message.
         * @param { WebMessageType } type - set WebMessageType type data
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100014 - The type and value of the message do not match.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setType(type: WebMessageType): void;

        /**
         * Set the string value of the web message.
         * @param { string } message - set string type data
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100014 - The type and value of the message do not match.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setString(message: string): void;

        /**
         * Set the number value of the web message.
         * @param { double } message - set number type data
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100014 - The type and value of the message do not match.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setNumber(message: double): void;

        /**
         * Set the boolean value of the web message.
         * @param { boolean } message - set boolean type data
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100014 - The type and value of the message do not match.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setBoolean(message: boolean): void;

        /**
         * Set the array buffer value of the web message.
         * @param { ArrayBuffer } message - set ArrayBuffer type data
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100014 - The type and value of the message do not match.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setArrayBuffer(message: ArrayBuffer): void;

        /**
         * Set the array value of the web message.
         * @param { Array<string | double | long | boolean> } message - set Array type data
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100014 - The type and value of the message do not match.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setArray(message: Array<string | double | long | boolean>): void;

        /**
         * Set the error value of the web message.
         * @param { Error } message - set Error type data
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100014 - The type and value of the message do not match.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setError(message: Error): void;
    }

    /**
     * WebMessage type supplied to {@link onMessageEventExt} for indicating the type of web message.
     *
     * @typedef { ArrayBuffer | string }
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    type WebMessage = ArrayBuffer | string;

    /**
     * Define html web message port.
     * @typedef WebMessagePort
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    interface WebMessagePort {
        /**
         * The flag indicates whether more formats are supported than string and array buffers.
         *
         * @type { ?boolean }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        isExtentionType?: boolean;

        /**
         * Close port.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        close(): void;

        /**
         * Post a message to other port.
         * @param { WebMessage } message - Message to send.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100010 - Failed to post messages through the port.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        postMessageEvent(message: WebMessage): void;

        /**
         * Receive message from other port.
         * @param { function } callback - Callback function for receiving messages.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100006 - Failed to register a message event for the port.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        onMessageEvent(callback: (result: WebMessage) => void): void;

        /**
         * Post a message to other port.
         * @param { WebMessageExt } message - Message to send.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100010 - Failed to post messages through the port.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        postMessageEventExt(message: WebMessageExt): void;

        /**
         * Receive message from other port.
         * @param { function } callback - Callback function for receiving messages.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100006 - Failed to register a message event for the port.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        onMessageEventExt(callback: (result: WebMessageExt) => void): void;
    }

    /**
     * Provides information for history item in BackForwardList.
     * @typedef HistoryItem
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    interface HistoryItem {
        /**
         * Pixelmap of icon.
         * @type { image.PixelMap }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        icon: image.PixelMap;

        /**
         * Url of this history item.
         * @type { string }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        historyUrl: string;

        /**
         * Original request url of this history item.
         * @type { string }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        historyRawUrl: string;

        /**
         * Title of this history item.
         * @type { string }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        title: string;
    }

    /**
     * Provides back and forward history list information method. related to {@link HistoryItem}.
     * @typedef BackForwardList
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    interface BackForwardList {
        /**
         * Current index in BackForwardList.
         * @type { int }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        currentIndex: int;

        /**
         * Size of in BackForwardList.
         * @type { int }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        size: int;

        /**
         * Get history entry at given index.
         *
         * @param { int } index Index of back forward list entry.
         * @returns { HistoryItem } HistoryItem at given index in back forward list.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getItemAtIndex(index: int): HistoryItem;
    }

    /**
     * Defines the snapshot info.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    interface SnapshotInfo {
        /**
         * Id of the snapshot.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        id?: string;

        /**
         * Size for web rendering.
         * The maximum size is 16000 px × 16000 px. The length unit can be px, vp, or %.
         * The length unit must be the consistent across parameters. The default unit is vp.
         * If the size exceeds the specifications, the maximum size is returned.
         * (Example: width: '100px', height: '200px' or width: '20%', height'30%'. If only digits are written, the unit is vp.)
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        size?: SizeOptions;
    }

    /**
     * Represents a full drawing result.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    interface SnapshotResult {
        /**
         * Id of the snapshot.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        id?: string;

        /**
         * The status of the snapshot.
         * The value can be true (normal) or false (failure). If the full drawing result fails to be obtained,
         * the width and height of the returned size are both 0, and the map is empty.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        status?: boolean;

        /**
         * Actual size drawn on the web page.
         * The value is of the number type, and the unit is vp.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        size?: SizeOptions;

        /**
         * Full drawing result in image.PixelMap format.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        imagePixelMap?: image.PixelMap;
    }

    /**
     * Enum type supplied to {@link runJavaScriptExt} for indicating the result of JavaScript code execution.
     * @enum {number}
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum JsMessageType {
        /**
         * Unsupported data type.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        NOT_SUPPORT,

        /**
         * The string data type.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        STRING,

        /**
         * The number data type.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        NUMBER,

        /**
         * The boolean data type.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        BOOLEAN,

        /**
         * The arraybuffer data type.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        ARRAY_BUFFER,

        /**
         * The array data type.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        ARRAY
    }

    /**
     * The message for indicating the of result of JavaScript code execution.
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    class JsMessageExt {
        /**
         * Get the type of the JavaScript code execution result.
         * @returns { JsMessageType } - Returns data of JsMessageType type
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getType(): JsMessageType;

        /**
         * Get the string value of the JavaScript code execution result.
         * @returns { string } - Returns data of string type
         * @throws { BusinessError } 17100014 - The type and value of the message do not match.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getString(): string;

        /**
         * Get the number value of the JavaScript code execution result.
         * @returns { double | long } - Returns data of number type
         * @throws { BusinessError } 17100014 - The type and value of the message do not match.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getNumber(): double | long;

        /**
         * Get the boolean value of the JavaScript code execution result.
         * @returns { boolean } - Returns data of Boolean type
         * @throws { BusinessError } 17100014 - The type and value of the message do not match.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getBoolean(): boolean;

        /**
         * Get the array buffer value of the JavaScript code execution result.
         * @returns { ArrayBuffer } - Returns data of ArrayBuffer
         * @throws { BusinessError } 17100014 - The type and value of the message do not match.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getArrayBuffer(): ArrayBuffer;

        /**
         * Get the array value of the the JavaScript code execution result.
         * @returns { Array<string | double | long | boolean> } - Returns data of Array type
         * @throws { BusinessError } 17100014 - The type and value of the message do not match.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getArray(): Array<string | double | long | boolean>;

        /**
         * Get the exception or object of the the JavaScript code execution result and serialize it into a string.
         * @returns { string | null } - if an exception occurs, or the returned type is object, return the
         *     serialized string in the format of "Not support type: <{exception|object}>", Parts exceeding a length of
         *     2048 will be truncated; otherwise, return null.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getErrorDescription(): string | null;
    }

    /**
     * Defines the render process mode.
     *
     * @enum {number}
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum RenderProcessMode {
        /**
         * ArkWeb single rendering subprocess mode. In this mode, multiple Web pages reuse a rendering subprocess.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        SINGLE = 0,

        /**
         * ArkWeb multi-rendering subprocess mode. In this mode, there is one rendering subprocess per Web.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        MULTIPLE,
    }

    /**
     * Options of generating code cache
     * @typedef CacheOptions
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    interface CacheOptions {
        /**
         * Response headers used to configure the validation key of code cache.
         * Currently only support E-Tag and Last-Modified.
         *
         * @type { Array<WebHeader> }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        responseHeaders: Array<WebHeader>;
    }

    /**
     * Enum type supplied to {@link OfflineResourceMap} for indicating the type of resource.
     * @enum {number}
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum OfflineResourceType {
        /**
         * Resource of the image type.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        IMAGE,

        /**
         * Resource of the CSS type.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        CSS,

        /**
         * Javascript resource loaded through the <script src="" /> tag.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        CLASSIC_JS,

        /**
         * Javascript resource loaded through the <script src="" type="module" /> tag.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        MODULE_JS
    }

    /**
     * Define offline resource's content and info.
     * @typedef OfflineResourceMap
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    interface OfflineResourceMap {
        /**
         * Url list of resource. Url of urlList must be HTTP/HTTPS protocol and no longer than 2048.
         *
         * @type { Array<string> }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        urlList: Array<string>,

        /**
         * Arraybuffer of resource. Size must less than 10Mb and cannot be empty.
         *
         * @type { Uint8Array }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        resource: Uint8Array,

        /**
         * Response headers of resource.
         *
         * @type { Array<WebHeader> }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        responseHeaders: Array<WebHeader>,

        /**
         * Resource type
         *
         * @type { OfflineResourceType }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        type: OfflineResourceType
    }

    /**
     * Enum type supplied to {@link setScrollable} for indicating the type of scroll.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum ScrollType {
        /**
         * Indicates scrolling the web page through scroll event, include touch screen, touch pad, and mouse wheel.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        EVENT = 0
    }

    /**
     * Enum type supplied to {@link getAttachState} for indicating the attach state of controller.
     *
     * @enum { number }
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum ControllerAttachState {
        /**
         * Indicates webviewController is not attached a web component.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        UNATTACHED = 0,

        /**
         * Indicates webviewController is attached a web component.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        ATTACHED = 1
    }

    /**
     * Enumerates the error codes of blankless. For details, see {@link setBlanklessLoadingWithKey} or {@link
     * BlanklessInfo}.
     *
     * @enum { number }
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum WebBlanklessErrorCode {
        /**
         * The operation is successful.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        SUCCESS = 0,

        /**
         * Unknown error.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        ERR_UNKNOWN = -1,

        /**
         * Invalid parameter.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        ERR_INVALID_PARAM = -2,

        /**
         * The web controller is not bound to any component.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        ERR_CONTROLLER_NOT_INITED = -3,

        /**
         * The key value is not matched. This error code is returned when the key values of
         * setBlanklessLodingWithKey and getBlanklessInfoWithKey are not matched.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        ERR_KEY_NOT_MATCH = -4,

        /**
         * The system determines that the change is too large when the similarity is less than 0.33. As a result,
         * the setBlanklessLodingWithKey API fails to enable frame interpolation.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        ERR_SIGNIFICANT_CHANGE = -5,

        /**
         * The value of BlanklessLoadingParam.duration is out of the valid value range.
         *
         * Device behavior differences: Only the mobile phone is supported. For other devices, 801 is returned.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 23 static
         */
        ERR_DURATION_OUT_OF_RANGE = -6,

        /**
         * The value of BlanklessLoadingParam.expirationTime is invalid.
         *
         * Device behavior differences: Only the mobile phone is supported. For other devices, 801 is returned.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 23 static
         */
        ERR_EXPIRATION_TIME_OUT_OF_RANGE = -7
    }

    /**
     * Enumerates the frame interpolation states.
     *
     * <strong>ArkWeb Dual Web Engine Versioning Convention</strong>:
     * <p>See [ArkWeb Dual Web Engine Versioning Convention] for switching between Legacy and Evergreen Web Engine.
     *
     * Device behavior differences: Only the mobile phone is supported. For other devices, 801 is returned.
     *
     * @enum { number }
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 23 static
     */
    enum BlanklessFrameInterpolationState {
        /**
         * Frame interpolation succeeded.
         *
         * Device behavior differences: Only the mobile phone is supported. For other devices, 801 is returned.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 23 static
         */
        FRAME_INTERPOLATION_SUCCEEDED = 0,

        /**
         * Frame interpolation failed.
         *
         * Device behavior differences: Only the mobile phone is supported. For other devices, 801 is returned.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 23 static
         */
        FRAME_INTERPOLATION_FAILED = 1,

        /**
         * The frame interpolation is removed.
         *
         * Device behavior differences: Only the mobile phone is supported. For other devices, 801 is returned.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 23 static
         */
        FRAME_INTERPOLATION_REMOVED = 2
    }

    /**
     * Indicates the keyboard behavior mode of the web component, default value is DEFAULT.
     * @enum {int}
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum WebSoftKeyboardBehaviorMode {
        /**
         * Soft keyboard will not be hidden or shown automatically when web comes into pause/continue or blur/focus state.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        DEFAULT = 0,

        /**
         * Soft keyboard will not be hidden or shown automatically when web comes into pause/continue state
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        DISABLE_AUTO_KEYBOARD_ON_ACTIVE = 1
    }

    /**
     * Defines the blankless information.
     *
     * @typedef BlanklessInfo
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    interface BlanklessInfo {
        /**
         * Defines the error codes of blankless.
         * @type { WebBlanklessErrorCode }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        errCode: WebBlanklessErrorCode;

        /**
         * Obtains the similarity of snapshots generated by the blankless loading solution based on the last
         * several snapshots. The value ranges from 0 to 1.0. The value 1.0 indicates that the snapshots are the same. A
         * value closer to 1 indicates higher similarity. This value has a certain lag, meaning that the similarity of
         * the current loading will only be reflected in the next loading. It is recommended that the frame interpolation
         * functionality be disabled when the similarity is 0.
         * @type { double }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        similarity: double;

        /**
         * Obtains the loading time based on the historical loading time. The unit is ms and the value is greater
         * than 0.
         *
         * @type { int }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        loadingTime: int;
    }

    /**
     * Defines the frame interpolation information.
     *
     * Device behavior differences: Only the mobile phone is supported. For other devices, 801 is returned.
     *
     * @typedef BlanklessFrameInterpolationInfo
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 23 static
     */
    interface BlanklessFrameInterpolationInfo {
        /**
         * Key value that uniquely identifies the page.
         *
         * Device behavior differences: Only the mobile phone is supported. For other devices, 801 is returned.
         *
         * @type { string }
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 23 static
         */
        key: string;

        /**
         * Current frame interpolation state.
         *
         * Device behavior differences: Only the mobile phone is supported. For other devices, 801 is returned.
         *
         * @type { BlanklessFrameInterpolationState }
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 23 static
         */
        state: BlanklessFrameInterpolationState;

        /**
         * Time when a frame is interpolated or removed.
         *
         * Device behavior differences: Only the mobile phone is supported. For other devices, 801 is returned.
         * The value must be an integer.
         * <br>Unit: ms.
         *
         * @type { int }
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 23 static
         */
        timestamp: int;

        /**
         * Reason for the frame interpolation failure.
         *
         * Device behavior differences: Only the mobile phone is supported. For other devices, 801 is returned.
         *
         * @type { string }
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 23 static
         */
        reason: string;
    }

    /**
     * Defines the blankless loading parameter.
     *
     * Device behavior differences: Only the mobile phone is supported. For other devices, 801 is returned.
     *
     * @typedef BlanklessLoadingParam
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 23 static
     */
    interface BlanklessLoadingParam {
        /**
         * Whether to enable frame interpolation. The value true indicates to enable frame interpolation, and false
         * indicates the opposite.
         *
         * Device behavior differences: Only the mobile phone is supported. For other devices, 801 is returned.
         *
         * @type { boolean }
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 23 static
         */
        enable: boolean;

        /**
         * Duration of the frame interpolation. The valid range is the union of {0} and [200, 2000].
         *
         * Device behavior differences: Only the mobile phone is supported. For other devices, 801 is returned.
         * The value must be an integer.
         * <br>Unit: ms.
         *
         * @type { ?int }
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 23 static
         */
        duration?: int;

        /**
         * Expiration time of the historical frame, in ms (UTC time). T indicates the current UTC time. If the
         * expiration time is 30 days, the value is 2592000000 ms.
         * The value range is the union of (T, T + 2592000000] and {0}.
         * 0 indicates that the expiration time is not specified and the default expiration time (7 days) is used.
         *
         * Device behavior differences: Only the mobile phone is supported. For other devices, 801 is returned.
         *
         * @type { ?int }
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 23 static
         */
        expirationTime?: int;

        /**
         * Callback for the blankless frame interpolation, which is used to return the blankless frame interpolation
         * information.
         *
         * Device behavior differences: Only the mobile phone is supported. For other devices, 801 is returned.
         *
         * @type { ?Callback<BlanklessFrameInterpolationInfo> }
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 23 static
         */
        callback?: Callback<BlanklessFrameInterpolationInfo>;
    }

  /**
   * Defines the parameters for enableAdvancedSecurityMode.
   *
   * @syscap SystemCapability.Web.Webview.Core
   * @stagemodelonly
   * @since 26.0.0 static
   */
  interface SecurityParams {  
    /**
     * Decide whether JIT is disabled, the default value is false.
     *
     * Read-only: No
     * 
     * Optioanl: Yes
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.0.0 static
     */
    disableJITCompilation?: boolean;
    /**
     * Decide whether WASM is disabled, the default value is false.
     *
     * Read-only: No
     * 
     * Optioanl: Yes
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.0.0 static
     */
    disableWebAssembly?: boolean;
    /**
     * Decide whether WebGL is disabled, the default value is false.
     *
     *
     * Read-only: No
     * 
     * Optioanl: Yes
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.0.0 static
     */
    disableWebGL?: boolean;
    /**
     * Decide whether PDFViewer is disabled, the default value is false.
     *
     *
     * Read-only: No
     * 
     * Optioanl: Yes
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.0.0 static
     */
    disablePDFViewer?: boolean;
    /**
     * Decide whether MathML is disabled, the default value is false.
     *
     *
     * Read-only: No
     * 
     * Optioanl: Yes
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.0.0 static
     */
    disableMathML?: boolean;
    /**
     * Decide whether ServiceWorker is disabled, the default value is false.
     *
     *
     * Read-only: No
     * 
     * Optioanl: Yes
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.0.0 static
     */
    disableServiceWorker?: boolean;
    /**
     * Decide whether NonProxyUDP is disabled, the default value is false.
     *
     *
     * Read-only: No
     * 
     * Optioanl: Yes
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.0.0 static
     */
    disableNonProxyUDP?: boolean;
  }

    /**
     * WebviewController can control various behaviors of Web components
     * (including page navigation, declaring cycle state, JavaScript interaction and so on).
     * A WebviewController object can only control one Web component,
     * and methods on the Webviewcontroller (except static methods) can only be called
     * after the web component is bound to the WebviewController.
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    class WebviewController {
        /**
         * A constructor used to create a WebviewController object.
         *
         * @param { string } [webTag] - specified the name of the web component, Empty by default.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        constructor(webTag?: string);

        /**
         * Initialize the web engine before loading the Web components.
         * This is a global static API that must be called on the UI thread, and it will have no effect if any
         * Web components are loaded.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static initializeWebEngine(): void;

        /**
         * Set web engine to use HttpDns server to resolve dns.
         * @param { SecureDnsMode } secureDnsMode - using HttpDns.
         * @param { string } secureDnsConfig - The configuration of the HttpDns server.
         *                   Must be https protocol and only allow one server to be configured.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3. Parameter verification failed.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static setHttpDns(secureDnsMode: SecureDnsMode, secureDnsConfig: string): void;

        /**
         * Sets whether to enable web debugging. By default, web debugging is disabled.
         * For details, see Debugging Frontend Pages by Using DevTools.
         *
         * <p><strong>API Note</strong>:<br>
         * Enabling web debugging allows users to check and modify the internal status of the web page,
         * which poses security risks. Therefore, you are advised not to enable this function
         * in the officially released version of the app.
         * </p>
         *
         * @param { boolean } webDebuggingAccess - Sets whether to enable web debugging.{@code true} enable web debugging;
                                                {@code false} disable web debugging. The default value is false.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static setWebDebuggingAccess(webDebuggingAccess: boolean): void;

        /**
         * Enable the ability to check website security risks.
         * Illegal and fraudulent websites are mandatory enabled and can't be disabled by this function.
         * @param { boolean } enable - {@code true} enable check the website security risks; {@code false} otherwise.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        enableSafeBrowsing(enable: boolean): void;

        /**
         * Get whether checking website security risks is enabled.
         * @returns { boolean } True if enable the ability to check website security risks else false.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        isSafeBrowsingEnabled(): boolean;

        /**
         * Sets the ArkWeb kernel version. If the system does not support the specified version, the setting is invalid.
         * This API is a global static API and must be called before **initializeWebEngine** is called. If any **Web**
         * component has been loaded, the setting of this API is invalid.
         *
         * > **NOTE**
         * >
         * > - **setActiveWebEngineVersion** cannot be called in an asynchronous thread.
         *
         * > - **setActiveWebEngineVersion** takes effect globally and needs to be called only once in an application
         * > lifecycle.
         *
         * @param {ArkWebEngineVersion} engineVersion - ArkWeb kernel version.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static setActiveWebEngineVersion(engineVersion: ArkWebEngineVersion): void;

        /**
         * Obtains the current ArkWeb kernel version.
         *
         * @returns {ArkWebEngineVersion} The ArkWeb kernel version defined by
         *     [ArkWebEngineVersion]{@link @ohos.web.webview:webview.ArkWebEngineVersion}.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static getActiveWebEngineVersion(): ArkWebEngineVersion;

        /**
         * Checks whether the system is using the evergreen kernel, that is, the latest kernel.
         *
         * @returns {boolean} Whether the system is using the evergreen kernel. If the system is using the evergreen
         *     kernel, **true** is returned. Otherwise, **false** is returned.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static isActiveWebEngineEvergreen(): boolean;
        /**
         * Sets the data directory suffix for the WebEngine in current process.
         * 
         * The provided suffix is appended to the data directory path to achieve data isolation for different processes.
         * If this API is not called, no suffix will be used. The WebEngine in current process uses the default data directory.
         * This API must be called before WebEngine is initialized.
         * 
         * @param { string } suffix - The data directory suffix.
         *     <br>The maximum length is 128.
         *     <br>Must not contain a path separator.
         *     <br>This value cannot be null.
         * @throws { BusinessError } 17100025 - Engine already initialized.
         *     The suffix must be set before the web engine is initialized.
         * @throws { BusinessError } 17100026 - Data directory suffix has already been set.
         *     Only one suffix can be set per process.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        static setDataDirectorySuffix(suffix: string): void;

        /**
         * Obtains the data directory suffix for current process.
         * 
         * If the data directory suffix has not been set, an empty string is returned.
         *
         * @returns { string } The current data directory suffix, or an empty string if not set.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        static getDataDirectorySuffix(): string;

        /**
         * Checks whether the web page can go forward.
         * @returns { boolean } True if the web page can go forward else false.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        accessForward(): boolean;

        /**
         * Checks whether the web page can go back.
         * @returns { boolean } True if the web page can go back else false.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        accessBackward(): boolean;

        /**
         * Checks whether the web page can go back or forward the given number of steps.
         *
         * @param { int } step - The number of steps.
         * @returns { boolean } True if the web page can go back else false.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        accessStep(step: int): boolean;

        /**
         * Goes forward in the history of the web page.
         *
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        forward(): void;

        /**
         * Goes back in the history of the web page.
         *
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        backward(): void;

        /**
         * Clears the history in the Web.
         *
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        clearHistory(): void;

        /**
         * Call this interface to notify the Web component to enter the foreground activation state.
         * The activation state is the state in which the application interacts with the user.
         * The application will remain in this state until something happens,
         * such as receiving an incoming call or closing the screen of the device,
         * to shift the focus away from the application.
         *
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        onActive(): void;

        /**
         * Call this interface to notify the Web component to enter the inactive state.
         * In this callback, the developer can realize the appropriate behavior when the application loses focus.
         * In this state, any content that can be safely paused will be paused as much as possible,
         * such as animation and geographical location. However, JavaScript will not be paused.
         * To pause JavaScript globally, please use {@link pauseAllTimers}.To reactivate the Web component, call onActive.
         *
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        onInactive(): void;

        /**
         * Refreshes the current URL.
         *
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        refresh(): void;

        /**
         * Refreshes the current URL.
         *
         * @param { boolean } ignoreCache - If set to true, it indicates an end-to-end request with "pragma: no-cache";
         *     otherwise, it performs a normal refresh.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 24 static
         */
        refresh(ignoreCache: boolean): void;

        /**
         * Loads the data or URL.
         *
         * @param { string } data - A string encoded according to "Base64" or "URL".
         * @param { string } mimeType - Media type. For example: "text/html".
         * @param { string } encoding - Encoding type. For example: "UTF-8".
         * @param { string } [baseUrl] - A specified URL path ("http"/"https"/"data" protocol),
         *                             which is assigned to window.origin by the Web component.
         * @param { string } [historyUrl] - History URL. When it is not empty, it can be managed by
         *                                history records to realize the back and forth function.
         *                                This property is invalid when baseUrl is empty.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        loadData(data: string, mimeType: string, encoding: string, baseUrl?: string, historyUrl?: string): void;

        /**
         * Loads the data or URL.
         *
         * @param { string | Resource } url - The URL to load.
         * @param { Array<WebHeader> } [headers] - Additional HTTP request header for URL.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @throws { BusinessError } 17100002 - URL error. The webpage corresponding to the URL is invalid.
         * @throws { BusinessError } 17100003 - Invalid resource path or file type.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        loadUrl(url: string | Resource, headers?: Array<WebHeader>): void;

        /**
         * Stores the current page as a web archive.
         *
         * @param { string } baseName - Where the generated offline webpage is stored, This value cannot be null.
         * @param { boolean } autoName - Decide whether to automatically generate the file name. If false, it is
         *                               stored by the file name of baseName. If true, the file name is
         *                               automatically generated based on the current URL and stored in the file
         *                               directory of baseName.
         * @returns { Promise<string> } a promise resolved after the web archive has been stored. The parameter
         *                              will either be the filename under which the file was stored, or empty
         *                              if storing the file failed.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3. Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @throws { BusinessError } 17100003 - Invalid resource path or file type.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        storeWebArchive(baseName: string, autoName: boolean): Promise<string>;

        /**
         * Stores the current page as a web archive.
         *
         * @param { string } baseName - Where the generated offline webpage is stored, This value cannot be null.
         * @param { boolean } autoName - Decide whether to automatically generate the file name. If false, it is
         *                               stored by the file name of baseName. If true, the file name is
         *                               automatically generated based on the current URL and stored in the file
         *                               directory of baseName.
         * @param { AsyncCallback<string> } callback - called after the web archive has been stored. The parameter
         *                                             will either be the filename under which the file was stored,
         *                                             or empty if storing the file failed.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3. Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @throws { BusinessError } 17100003 - Invalid resource path or file type.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        storeWebArchive(baseName: string, autoName: boolean, callback: AsyncCallback<string>): void;

        /**
         * Zooms in or out of this web page. This API is effective only when zoomAccess is true.
         *
         * @param { double } factor - Relative zoom ratio. The value must be greater than 0.
         *     The value 1 indicates that the page is not zoomed.
         *     A value smaller than 1 indicates zoom-out, and a value greater than 1 indicates zoom-in.
         *     <br>Value range: (0, 100].
         * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
         *     <br>1. Mandatory parameters are left unspecified.
         *     <br>2. Incorrect parameter types.
         *     <br>3. Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @throws { BusinessError } 17100004 - Function not enabled.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        zoom(factor: double): void;
        /**
         * Zooms in on this web page by 25%.
         *
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @throws { BusinessError } 17100004 - Function not enabled.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        zoomIn(): void;
        /**
         * Zooms out of this web page by 20%.
         *
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @throws { BusinessError } 17100004 - Function not enabled.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        zoomOut(): void;

        /**
         * Gets the index value of the current Web component for the management of multiple Web components.
         * @returns { int } Returns the index value of the current Web component.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getWebId(): int;

        /**
         * Gets the default user agent.
         * @returns { string } Return user agent information.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getUserAgent(): string;

        /**
         * Gets the title of current Web page.
         * @returns { string } Return to File Selector Title.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getTitle(): string;

        /**
         * Obtains the height of this web page.
	 *
         * @returns { int } Height of the current web page. Unit: vp.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getPageHeight(): int;

        /**
         * Goes forward or back backOrForward in the history of the web page.
         *
         * @param { int } step - Steps to go forward or backward.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        backOrForward(step: int): void;

        /**
         * Gets the request focus.
         *
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        requestFocus(): void;

        /**
         * Create web message ports
         * @param { boolean } isExtentionType - Set whether the web message port supports extention type.
         * @returns { Array<WebMessagePort> } An array represent 2 WebMessagePort, then can use
         *                                    those ports to communication with html pages.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        createWebMessagePorts(isExtentionType?: boolean): Array<WebMessagePort>;

        /**
         * Post web message port to html
         *
         * @param { string } name - Data name information to send.
         * @param { Array<WebMessagePort> } ports - Port number array information to send.
         * @param { string } uri - URI to receive this information.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        postMessage(name: string, ports: Array<WebMessagePort>, uri: string): void;

        /**
         * Stops the current load.
         *
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        stop(): void;

        /**
         * Registers the supplied ArkTS object into this Web component.
         * The object is registered into all frames of the web page, including all iframes, using the specified name.
         * This allows the methods of the ArkTS object to be accessed from JavaScript.
         * <p><strong>API Note</strong>:<br>
         * Registed objects will not appear in JavaScript until the page is next (re)load.
         * To avoid memory leaks, registerJavaScriptProxy must be used together with deleteJavaScriptProxy.
         * To avoid security risks, it is recommended that registerJavaScriptProxy be used with trusted web components.
         * If the same method is registered repeatedly in both synchronous and asynchronous list, it will default to an asynchronous method.
         * The synchronous function list and asynchronous function list cannot be empty at the same time.<br>
         * otherwise, this registration will fail.
         *  <p>
         *
         * @param { object } jsObject - Application side JavaScript objects participating in registration.
         * @param { string } name - The name of the registered object, which is consistent with the
         *                          object name called in the window.
         * @param { Array<string> } methodList - The method of the application side JavaScript object participating
         *                                       in the registration.
         * @param { Array<string> } [asyncMethodList] - The async method of the application side JavaScript object
         *                                            participating in the registration.
         * @param { string } [permission] - permission configuration defining web page URLs that can access JavaScriptProxy methods.
         *                                The configuration can be defined at two levels, object level and method level.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        registerJavaScriptProxy(jsObject: object, name: string, methodList: Array<string>,
            asyncMethodList?: Array<string>, permission?: string): void;

        /**
         * Deletes a registered JavaScript object with given name.
         *
         * @param { string } name - The name of a registered JavaScript object to be deleted.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @throws { BusinessError } 17100008 - Failed to delete JavaScriptProxy because it does not exist.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        deleteJavaScriptRegister(name: string): void;

        /**
         * Search all instances of 'searchString' on the page and highlights them,
         * result will be notify through callback onSearchResultReceive.
         *
         * @param { string } searchString - String to be search.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *                         The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        searchAllAsync(searchString: string): void;

        /**
         * Clears the highlighting surrounding text matches created by searchAllAsync.
         *
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        clearMatches(): void;

        /**
         * Highlights and scrolls to the next match search.
         *
         * @param { boolean } forward - Step of search is back or forward.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        searchNext(forward: boolean): void;

        /**
         * Clears the ssl cache in the Web.
         *
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        clearSslCache(): void;

        /**
         * Clears the client authentication certificate cache in the Web.
         *
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        clearClientAuthenticationCache(): void;

        /**
         * Asynchronously execute JavaScript in the context of the currently displayed page.
         * The result of the script execution will be returned through a via Promise.
         * This method must be used on the UI thread, and the callback will also be invoked on the UI thread.
         * <p><strong>API Note</strong>:<br>
         * The state of JavaScript is no longer persisted across navigations like loadUrl.
         * For example, global variables and functions defined before calling loadUrl will not exist in the loaded page.<br>
         * It is recommended that applications use registerJavaScriptProxy to ensure that the JavaScript state can be persisted across page navigations.<br>
         * If you cannot obtain the return value by executing the asynchronous method,
         * you need to determine whether to use synchronous or asynchronous mode based on the specific situation.
         * <p>
         *
         * @param { string } script - JavaScript Script.
         * @returns { Promise<string> } A promise is solved after the JavaScript script is executed.
         *                              This parameter will be the result of JavaScript script execution.
         *                              If the JavaScript script fails to execute or has no return value,
         *                              null will be returned.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @throws { BusinessError } 17100003 - Calling a JS method that returns an empty ArrayBuffer via runJavaScript.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        runJavaScript(script: string): Promise<string>;

        /**
         * Asynchronously execute JavaScript in the context of the currently displayed page.
         * The result of the script execution will be returned through an asynchronous callback.
         * This method must be used on the UI thread, and the callback will also be invoked on the UI thread.
         * <p><strong>API Note</strong>:<br>
         * The state of JavaScript is no longer persisted across navigations like loadUrl.
         * For example, global variables and functions defined before calling loadUrl will not exist in the loaded page.
         * It is recommended that applications use registerJavaScriptProxy to ensure that the JavaScript state can be persisted across page navigations.
         * <p>
         *
         * @param { string } script - JavaScript Script.
         * @param { AsyncCallback<string> } callback - Callbacks execute JavaScript script results.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @throws { BusinessError } 17100003 - Calling a JS method that returns an empty ArrayBuffer via runJavaScript.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        runJavaScript(script: string, callback: AsyncCallback<string>): void;

        /**
         * Execute JavaScript code in the context of the currently displayed page, and return the result.
         *
         * @param { string | ArrayBuffer } script - JavaScript Script.
         * @returns { Promise<JsMessageExt> } A promise is solved after the JavaScript script is executed.
         *                              This parameter will be the result of JavaScript script execution.
         *                              If the JavaScript script fails to execute or has no return value,
         *                              a none type value will be returned.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        runJavaScriptExt(script: string | ArrayBuffer): Promise<JsMessageExt>;

        /**
         * Execute JavaScript code in the context of the currently displayed page, and return the result.
         *
         * @param { string | ArrayBuffer } script - JavaScript Script.
         * @param { AsyncCallback<JsMessageExt> } callback - Callbacks execute JavaScript script results.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        runJavaScriptExt(script: string | ArrayBuffer, callback: AsyncCallback<JsMessageExt>): void;

        /**
         * Rendering current Web page into Pdf data, return the result in async mode.
         *
         * @param { PdfConfiguration } configuration - configuration for createPdf,
         *                                             including page width and height, etc.
         *                                             {@Link PdfConfiguration}
         * @param { AsyncCallback<PdfData> } callback - Callbacks execute createPdf results.
         *                                              PdfData is pdf data stream of current web page in Uint8Array
         *                                              {@Link PdfData}.
         * @throws { BusinessError } 401 - Invalid input parameter.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        createPdf(configuration: PdfConfiguration, callback: AsyncCallback<PdfData>): void;

        /**
         * Rendering current Web page into Pdf data, return the result in promise mode.
         *
         * @param { PdfConfiguration } configuration - configuration for createPdf,
         *                                             including page width and height, etc.
         *                                             {@Link PdfConfiguration}
         * @returns { Promise<PdfData> } The promise returned by the function.
         *                               PdfData is pdf data stream of current web page in Uint8Array
         *                               {@Link PdfData}.
         *                               If createPdf fails or no return value,
         *                               a none type value will be returned.
         * @throws { BusinessError } 401 - Invalid input parameter.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        createPdf(configuration: PdfConfiguration): Promise<PdfData>;

        /**
         * Gets the url of current Web page.
         * @returns { string } Return the url of the current page.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getUrl(): string;

        /**
         * Scroll the contents of this Webview up by half the view size.
         *
         * @param { boolean } top - Whether to jump to the top of the page, if set to false,
         *     the page content will scroll up half the size of the view frame,
         *     and when set to true, it will jump to the top of the page.
         * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
         *     <br>1. Mandatory parameters are left unspecified.
         *     <br>2. Incorrect parameter types.
         *     <br>3. Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        pageUp(top: boolean): void;
        /**
         * Scroll the contents of this Webview down by half the view size.
         *
         * @param { boolean } bottom - Whether to jump to the bottom of the page, if set to false,
         *     the page content will scroll down half the size of the view frame,
         *     and when set to true, it will jump to the bottom of the page.
         * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
         *     <br>1. Mandatory parameters are left unspecified.
         *     <br>2. Incorrect parameter types.
         *     <br>3. Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        pageDown(bottom: boolean): void;

        /**
         * Gets the original url of current Web page.
         * @returns { string } Return the original url of the current page.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getOriginalUrl(): string;

        /**
         * Gets the favicon of current Web page.
         * @returns { image.PixelMap } Return the favicon bitmap of the current page.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getFavicon(): image.PixelMap;

        /**
         * Put network state for web. Which is used to set window.navigator.onLine property in
         * JavaScript.
         * @param { boolean } enable - Whether enable window.navigator.onLine.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setNetworkAvailable(enable: boolean): void;

        /**
         * Checks whether this page contains images. This API uses a promise to return the result.
         *
         * @returns { Promise<boolean> } Promise used to return the result.
         *     <br> The value **true** indicates that this page contains images,
         *     and the value **false** indicates the opposite.
         * @throws { BusinessError } 401 - Parameter error. Possible causes:
         *     1. Mandatory parameters are left unspecified.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        hasImage(): Promise<boolean>;

        /**
         * Checks whether this page contains images. This API uses an asynchronous callback to return the result.
         *
         * @param { AsyncCallback<boolean> } callback - Callback used to return the result.<br> The value **true**
         *     indicates that this page contains images, and the value **false** indicates the opposite.
         * @throws { BusinessError } 401 - Parameter error. Possible causes:
         *     1. Mandatory parameters are left unspecified.
         *     2. Incorrect parameter types.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        hasImage(callback: AsyncCallback<boolean>): void;

        /**
         * Get back forward stack list from current webview.
         * @returns { BackForwardList } Back forward list for current webview.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getBackForwardEntries(): BackForwardList;

        /**
        * Clears the cache in the application. This API will clear the cache for all webviews in the same application.
        *
        * <p><strong>API Note</strong>:<br>
        * You can view the Webview cache in the data/storage/el2/base/cache/web/Cache directory.
        * </p>
        *
        * @param { boolean } clearRom - Whether to clear the cache in the ROM and RAM at the same time.
        *                               {@code true} means to clear the cache in the ROM and RAM at the same time;
        *                               {@code false} means to only clear the cache in the RAM.
        * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
        * <br>2. Incorrect parameter types.
        * @throws { BusinessError } 17100001 - Init error.
        *                           The WebviewController must be associated with a Web component.
        * @syscap SystemCapability.Web.Webview.Core
          * @since 23 static
        */
        removeCache(clearRom: boolean): void;

        /**
        * Remove resource cache in application. So this method will remove all cache for all web components in the
        * same application.
        *
        * @param { boolean } clearRom - Remove cache in both rom and ram if true. Otherwise only clear cache
        *                               in ram.
        * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
        * <br>2. Incorrect parameter types.
        * @syscap SystemCapability.Web.Webview.Core
        * @since 23 static
        */
        static removeAllCache(clearRom: boolean): void;

        /**
         * Scroll to the position within specified time.
         *
         * @param { double } x - the x of the position
         *     <br>Unit: vp.
         * @param { double } y - the y of the position
         *     <br>Unit: vp.
         * @param { int } [duration] - the scroll animation duration.
         *     <br>Unit: millisecond, The value range is all integers, If the value is not passed, or is negative or 0,
         *     there is no
         *     animation.
         * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
         *     <br>1. Mandatory parameters are left unspecified.
         *     <br>2. Incorrect parameter types.
         *     <br>3. Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        scrollTo(x: double, y: double, duration?: int): void;

        /**
         * Scroll by the delta position within specified time.
         *
         * @param { double } deltaX - the delta x of the position
         *     <br>Unit: vp.
         * @param { double } deltaY - the delta y of the position
         *     <br>Unit: vp.
         * @param { int } [duration] - the scroll animation duration.
         *     <br>Unit: millisecond, The value range is all integers,
         *     If the value is not passed, or is negative or 0, there is no animation.
         * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
         *     <br>1. Mandatory parameters are left unspecified.
         *     <br>2. Incorrect parameter types.
         *     <br>3. Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        scrollBy(deltaX: double, deltaY: double, duration?: int): void;

        /**
         * Slide by the speed.
         *
         * @param { double } vx - the x speed of the speed. The unit is vp/s.
         * @param { double } vy - the y speed of the speed. The unit is vp/s.
         * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
         *     <br>1. Mandatory parameters are left unspecified.
         *     <br>2. Incorrect parameter types.
         *     <br>3. Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        slideScroll(vx: double, vy: double): void;

        /**
         * Serialize the access stack of the web, that is, the history of access.
         * @returns { Uint8Array } Web access stack after serialization.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        serializeWebState(): Uint8Array;

        /**
         * Restoring the web access stack, that is, the history of access.
         * @param { Uint8Array } state - Web access stack after serialization.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        restoreWebState(state: Uint8Array): void;

        /**
         * Register Web custom schemes.
         * @param { Array<WebCustomScheme> } schemes - Configuration of web custom scheme.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @throws { BusinessError } 17100020 - Failed to register custom schemes.
         *     Custom schemes cannot be registered after the WebView engine has been initialized.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static customizeSchemes(schemes: Array<WebCustomScheme>): void;

        /**
         * Register Web custom schemes.
         *
         * @param { Array<WebCustomScheme> } schemes - Configuration of web custom scheme.
         * @param { boolean } lazyInitWebEngine - When true: The interface internally skips initializing WebEngine and
         *     temporarily stores the registered schemes, which will be passed to WebEngine when it actually
         *     initializes. When false: The interface automatically performs WebEngine initialization internally.
         * @throws { BusinessError } 17100020 - Failed to register custom schemes.
         *     Custom schemes cannot be registered after the WebView engine has been initialized.
         * @throws { BusinessError } 401 - Parameter error. Possible causes:
         *     1. The length of the schemes array is greater than 10.
         *     2. The character length of the scheme is greater than 32.
         *     3. The character in the scheme is not within the allowed range of lowercase English letters, numbers,
         *     and the symbols ".", "+", "-".
         * @static
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static customizeSchemes(schemes: Array<WebCustomScheme>, lazyInitWebEngine: boolean): void

        /**
         * Get certificate for the current website.
         * @returns { Promise<Array<cert.X509Cert>> } the promise of the current website's certificate.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getCertificate(): Promise<Array<cert.X509Cert>>;

        /**
         * Get certificate for the current website.
         * @param {AsyncCallback<Array<cert.X509Cert>>} callback - the callback of getCertificate.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getCertificate(callback: AsyncCallback<Array<cert.X509Cert>>): void;

        /**
         * Mutes this web page.
         *
         * @param { boolean } mute - Whether to mute the web page.<br>The value **true** means to mute the web page, and
         *     **false** means the opposite.
         * @throws { BusinessError } 401 - Parameter error. Possible causes:
         *     1. Mandatory parameters are left unspecified.
         *     2. Incorrect parameter types.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setAudioMuted(mute: boolean): void;

        /**
         * Prefetch the resources required by the page, but will not execute js or render the page.
         * @param { string } url - Which url to preresolve/preconnect.
         * @param { Array<WebHeader> } [additionalHeaders] - Additional HTTP request header of the URL.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @throws { BusinessError } 17100002 - URL error. The webpage corresponding to the URL is invalid, or the URL
         *     length exceeds 2*1024*1024.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        prefetchPage(url: string, additionalHeaders?: Array<WebHeader>): void;

        /**
         * Preresolve or Preconnect the url. This API can be called before loading the url to make loading faster.
         * @param { string } url - Which url to preresolve/preconnect.
         * @param { boolean } preconnectable - Indicates whether to preconnect.
         * @param { int } numSockets - If preconnectable is true, this parameter indicates the number of sockets to be preconnected.
         * @throws { BusinessError } 17100002 - URL error. The webpage corresponding to the URL is invalid, or the URL
         *                           length exceeds 2048.
         * @throws { BusinessError } 17100013 - The number of preconnect sockets is invalid.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static prepareForPageLoad(url: string, preconnectable: boolean, numSockets: int): void;

        /**
         * Set custom user agent.
         * @param { string } userAgent - User custom agent information.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setCustomUserAgent(userAgent: string): void;

    /**
     * Set NavigationThrottle to intercept navigation requests in multiple phases.
     *
     * NavigationThrottle provides callbacks for four navigation phases: `willStartRequest`, `willRedirectRequest`,
     * `willProcessResponse`, `willFailRequest`. Each callback can return whether it isPROCEED, CANCEL, or DEFER.
     * When DEFER is returned, navigation pauses until `proceed()` or `cancel()` of DeferThrottleCallback is called.
     *
     * > **Description* *
     * >
     * > - Invoking this interface replaces the previously set NavigationThrottle, and the original navigationThrottle
     * > is no longer invoked.
     * > - This interface does not affect {@link onOverrideUrlLoading}. When both are set,
     * > Invoke {@link onOverrideUrlLoading} and then the NavigationThrottle callback.
     *
     * @param { NavigationThrottle | null } throttle - The NavigationThrottle instance used to intercept navigation.
     * Pass **null** to clear the current NavigationThrottle.
     * @throws { BusinessError } 17100001 - Init error.
     *     The WebviewController must be associated with a Web component.
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    setNavigationThrottle(throttle: NavigationThrottle | null): void;

        /**
         * Prefetch the resources required by the page, but will not execute js or render the page.
         * <p><strong>API Note</strong>:<br>
         * ‌prefetchPage‌ does not cache resources with Cache-Control: no-store by default,
         * and only allows one prefetch within 500ms.
         * Prefetch behavior can be customized via ‌prefetchOptions‌, including ignoring Cache-Control:
         * no-store and adjusting the throttling interval.
         *
         * @param { string } url - Which url to preresolve/preconnect.
         * @param { Array<WebHeader> } [additionalHeaders] - Additional HTTP request header of the URL.
         * @param { PrefetchOptions } [prefetchOptions] - Prefetch behavior can be customized via ‌prefetchOptions‌,
         *     including ignoring Cache-Control: no-store and adjusting the throttling interval.
         * @throws { BusinessError } 17100001 - Init error. The WebviewController must be associated with
         *     a Web component.
         * @throws { BusinessError } 17100002 - URL error. The webpage corresponding to the URL is invalid, or the URL
         *     length exceeds 2*1024*1024.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        prefetchPage(url: string, additionalHeaders?: Array<WebHeader>, prefetchOptions?: PrefetchOptions): void;

        /**
         * Get custom user agent.
         * @returns { string } Get custom User agent information.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getCustomUserAgent(): string;

        /**
         * Set web engine socket connection timeout. Unit: seconds.
         * 
         * @param { int } timeout - Socket connection timeout.
         *     The value should be an integer.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3. Parameter verification failed.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static setConnectionTimeout(timeout: int): void;

        /**
         * Set delegate for download.
         * Used to notify the progress of the download triggered from web.
         * @param { WebDownloadDelegate } delegate - Delegate used for download triggered from web.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setDownloadDelegate(delegate: WebDownloadDelegate): void;

        /**
         * Start a download.
         * @param { string } url - The download url.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @throws { BusinessError } 17100002 - URL error. The webpage corresponding to the URL is invalid, or the URL
         *     length exceeds 2 *1024 *1024.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        startDownload(url: string): void;

        /**
         * Loads the URL use "POST" method with post data.
         *
         * @param { string } url - Request the URL use "POST" method.
         * @param { ArrayBuffer } postData - This data will passed to "POST" request.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @throws { BusinessError } 17100002 - URL error. The webpage corresponding to the URL is invalid.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        postUrl(url: string, postData: ArrayBuffer): void;

        /**
         * Creates a PrintDocumentAdapter instance to provide content for printing.
         * @param { string } jobName - Name of the file to print.
         * @returns { print.PrintDocumentAdapter } Return PrintDocumentAdapter instance created.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        createWebPrintDocumentAdapter(jobName: string): print.PrintDocumentAdapter;

        /**
         * Get the security level of the current page.
         *
         * @returns { SecurityLevel } the security level of current page.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getSecurityLevel(): SecurityLevel;

        /**
         * Whether the incognito mode is set.
         *
         * @returns { boolean } {@code true} has been set the incognito mode; {@code false} otherwise.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        isIncognitoMode(): boolean;

        /**
         * Set whether scroll is allowed; default is true.
         *
         * @param { boolean } enable - Set whether scrolling is allowed
         *     {@code true} means scrolling is allowed.
         *     {@code false} means scrolling is disabled.
         * @param { ScrollType } [type] - Enable scrolling type
         *     When the input parameter enable is false, it indicates that scrolling of the ScrollType type is prohibited.
         *     When ScrollType is not specified,it indicates that all types of webpage scrolling are prohibited.
         *     When the input parameter enable is true, regardless of whether ScrollType is specified, it indicates that
         *     all types of webpage scrolling are allowed.
         * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
         *     <br>1. Mandatory parameters are left unspecified.
         *     <br>2. Incorrect parameter types.
         *     <br>3. Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setScrollable(enable: boolean, type?: ScrollType): void;
        /**
         * Get whether scrolling is allowed.
         *
         * @returns { boolean } Get scrolling is allowed information.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getScrollable(): boolean;

        /**
         * Set whether print web page background.
         *
         * @param { boolean } enable - Set whether print web page background
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setPrintBackground(enable: boolean): void;

        /**
         * Get whether print web page background.
         * @returns { boolean } Get whether print web page background.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getPrintBackground(): boolean;

        /**
         * Get the url of the last frame that calls the JavaScriptProxy.
         * This should be called on the UI thread.
         *
         * @returns { string } The url of the last frame that calls the JavaScriptProxy.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getLastJavascriptProxyCallingFrameUrl(): string;

        /**
         * Enables the camera capture of the current web page. Before using the camera, add the
         * **ohos.permission.CAMERA** permission to **module.json5**. For details about how to add the permission, see
         * [Declaring Permissions in the Configuration File](docroot://security/AccessToken/declare-permissions.md).
         *
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        startCamera(): void;

        /**
         * Stops the camera capture of the current web page.
         *
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        stopCamera(): void;

        /**
         * Disables the camera capture of the current web page.
         *
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        closeCamera(): void;

        /**
         * Pause all WebView timers.
         *
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static pauseAllTimers(): void;

        /**
         * Resume all timers suspended from the pauseAllTimers() interface.
         *
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static resumeAllTimers(): void;

        /**
         * Stops all audio and video on a web page.
         *
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        stopAllMedia(): void;

        /**
         * Resumes the playback of the audio and video that are paused by the pauseAllMedia interface.
         *
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        resumeAllMedia(): void;

        /**
         * Pauses all audio and video on a web page.
         *
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        pauseAllMedia(): void;

        /**
         * Closes all full-screen videos on a web page.
         *
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        closeAllMediaPresentations(): void;

        /**
         * Queries the audio and video playback status of the current web page.
         *
         * @returns { MediaPlaybackState } Playback control status of the current web page. The options are **NONE**,
         *     **PLAYING**, **PAUSED**, and **STOPPED**.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getMediaPlaybackState(): MediaPlaybackState;

        /**
         * Set web scheme handler for specific scheme. This is only used for related web component.
         *
         * @param { string } scheme - String value for url scheme.
         * @param { WebSchemeHandler } handler - Web scheme handler.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Incorrect parameter types.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setWebSchemeHandler(scheme: string, handler: WebSchemeHandler): void;

        /**
         * Clear all web scheme handlers for related web component.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        clearWebSchemeHandler(): void;

        /**
         * Set web scheme handler for specific scheme. This is used for service worker.
         * @param { string } scheme - String value for url scheme.
         * @param { WebSchemeHandler } handler - Web scheme handler.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Incorrect parameter types.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static setServiceWorkerWebSchemeHandler(scheme: string, handler: WebSchemeHandler): void;

        /**
         * Clear all web service worker scheme handlers.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static clearServiceWorkerWebSchemeHandler(): void;

        /**
         * Enable the ability to use Intelligent Tracking Prevention; default is disabled.
         *
         * @param { boolean } enable {@code true} enable Intelligent Tracking Prevention; {@code false} otherwise.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @throws { BusinessError } 801 - Capability not supported.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        enableIntelligentTrackingPrevention(enable: boolean): void;

        /**
         * Get whether Intelligent Tracking Prevention is enabled.
         *
         * @returns { boolean } True if enable the Intelligent Tracking Prevention; else false.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @throws { BusinessError } 801 - Capability not supported.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        isIntelligentTrackingPreventionEnabled(): boolean;

        /**
         * Add bypassing hosts for Intelligent Tracking Prevention.
         *
         * @param { Array<string> } hostList - Hosts that bypass the Intelligent Tracking Prevention.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @throws { BusinessError } 801 - Capability not supported.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static addIntelligentTrackingPreventionBypassingList(hostList: Array<string>): void;

        /**
         * Remove bypassing hosts for Intelligent Tracking Prevention.
         *
         * @param { Array<string> } hostList - Hosts needs to remove from bypass list.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @throws { BusinessError } 801 - Capability not supported.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static removeIntelligentTrackingPreventionBypassingList(hostList: Array<string>): void;

        /**
         * Clear bypassing hosts for Intelligent Tracking Prevention.
         *
         * @throws { BusinessError } 801 - Capability not supported.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static clearIntelligentTrackingPreventionBypassingList(): void;

        /**
         * Get the default user agent.
         *
         * @returns {string} The default user agent string.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static getDefaultUserAgent(): string;

        /**
         * Obtains the default user agent without initializing the ArkWeb kernel.
         *
         * Unlike getDefaultUserAgent, this API does not trigger web engine initialization, so it can be
         * called during application startup to report the user agent to a server without extra memory
         * cost. If the ArkWeb engine library is unavailable, an empty string is returned.
         *
         * @returns {string} The default user agent string.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        static getDefaultUserAgentLite(): string;

        /**
         * Called when the
         * [application takes over media playback of the web page](docroot://reference/apis-arkweb/arkts-basic-components-web-attributes.md#enablenativemediaplayer12)
         * and a media file is played on the web page.
         *
         * If the application does not take over media playback on the web page, this callback is not invoked.
         *
         * @param { CreateNativeMediaPlayerCallback } callback - Callback when the application
         *      takes over media playback on the web page.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        onCreateNativeMediaPlayer(callback: CreateNativeMediaPlayerCallback): void;

        /**
         * Enables the full drawing capability for the web page.
         * This API works only during Web component initialization.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static enableWholeWebPageDrawing(): void;

        /**
         * Web page snapshot.
         *
         * <p><strong>API Note</strong>:<br>
         * Only screenshots of assets on the rendering process are supported: still images and text.
         * If there is a video on the page, the placeholder image of the video will be displayed when you take a screenshot,
         * and blank if there is no placeholder.
         * </p>
         *
         * @param { SnapshotInfo } info - The snapshot info.
         * @param { AsyncCallback<SnapshotResult> } callback - the callback of snapshot.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        webPageSnapshot(info: SnapshotInfo, callback: AsyncCallback<SnapshotResult>): void;

        /**
         * Prefetches resource requests based on specified request information and additional HTTP request headers,
         * saves the requests to the memory cache, and specifies the cache key and validity period to accelerate loading.
         * Currently, only POST requests whose Content-Type is application/x-www-form-urlencoded are supported.
         * A maximum of six POST requests can be pre-obtained. To prefetch the seventh post request,
         * call API{@link clearPrefetchedResource} to clear the cache of unnecessary post requests.
         * Otherwise, the cache of the earliest prefetched POST request will be automatically cleared.
         * To use the prefetched resource cache, you need to add the key value ArkWebPostCacheKey to the header of the
         * POST request. The content of the key value is the cacheKey of the corresponding cache.
         * @param { RequestInfo } request - The information of the request.
         * @param { Array<WebHeader> } [additionalHeaders] - Additional HTTP request header of the request.
         * @param { string } [cacheKey] - The key for memory cache. Default value is the url of the request.
         *     Only support number and letters.
         * @param { int } [cacheValidTime] - The valid time of the cache for request, ranges greater than 0.
         *     The unit is second. Default value is 300s.
         *     The value of cacheValidTime must between 1 and 2147483647.
         * @throws { BusinessError } 17100002 - URL error. The webpage corresponding to the URL is invalid, or the URL
         *     length exceeds 2 *1024 *1024.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static prefetchResource(request: RequestInfo, additionalHeaders?: Array<WebHeader>, cacheKey?: string,
        cacheValidTime?: int): void;

        /**
         * Clears the cache of prefetched resources based on the specified cache key list.
         * The cache key in the input parameter must be the prefetched resource cache key specified by API{@link prefetchResource}.
         * @param { Array<string> } cacheKeyList - The keys for memory cache.
         *    The key in cacheKeyList only support number and letters.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static clearPrefetchedResource(cacheKeyList: Array<string>): void;

        /**
         * Set render process mode of the ArkWeb.
         *
         * @param { RenderProcessMode } mode - The render process mode for the ArkWeb.
         *        Call {@link getRenderProcessMode} to get the ArkWeb rendering subprocess mode of the current device.
         *        The enumerated value  * *0 * * indicates the single render subprocess mode,
         *        and  * *1 * * indicates the multi-render subprocess mode.
         *        If an invalid number other than the enumerated value of  * *RenderProcessMode * * is passed,
         *        the multi-render subprocess mode is used by default.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static setRenderProcessMode(mode: RenderProcessMode): void;

        /**
         * Get render process mode of the ArkWeb.
         *
         * @returns { RenderProcessMode } mode - The render process mode of the ArkWeb.
         *          Call {@link getRenderProcessMode} to get the ArkWeb rendering subprocess mode of the current device,
         *          with an enumeration value of 0 as a single subprocess mode and an enumeration value of 1 as a multi-subprocess mode.
         *          If the obtained value is not within the range of the RenderProcessMode enumeration value,
         *          it defaults to the multi-rendering subprocess mode.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static getRenderProcessMode(): RenderProcessMode;

        /**
         * Destroy the rendering process.
         * Calling this interface will actively destroy the associated rendering process.
         * If the rendering process has not been started or destroyed, it has no effect.
         * In addition, destroying the rendering process will also affect all other instances associated with
         * the rendering process.
         *
         * @returns { boolean } true if it was possible to terminate the render process, otherwise false.
         *         Calling this on a not yet started, or an already terminated render will have no effect.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        terminateRenderProcess(): boolean;

        /**
         * Compile javascript and generate code cache.
         * @param { string } url - Url of the javascript. Only support HTTP/HTTPS protocol and length no longer than 2048.
         * @param { string | Uint8Array } script - Javascript source code. script must not be empty.
         * @param { CacheOptions } cacheOptions - Generate code cache option.
         * @returns { Promise<int> } - The promise returned by the function.
         *    0 means generate code cache successfully, -1 means internal error.
         * @throws { BusinessError } 401 - Invalid input parameter.
         *    Possible causes: 1. Mandatory parameters are left unspecified.
         *    2. Incorrect parameter types. 3. Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *    The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        precompileJavaScript(url: string, script: string | Uint8Array, cacheOptions: CacheOptions): Promise<int>;

        /**
         * Set IP address for host name.
         *
         * @param { string } hostName - Which host name to be resolved.
         * @param { string } address - Resolved IP address.
         * @param { int } aliveTime - The validity seconds for resolve cache.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static setHostIP(hostName: string, address: string, aliveTime: int): void;

        /**
         * Clear the host name IP address.
         *
         * @param { string } hostName - Which host name to be cleared.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static clearHostIP(hostName: string): void;

        /**
         * Warmup the registered service worker associated the url.
         * @param { string } url - The url.
         * @throws { BusinessError } 17100002 - URL error. The webpage corresponding to the URL is invalid, or the URL
         *                           length exceeds 2048.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static warmupServiceWorker(url: string): void;

        /**
         * Inject offline resources into cache.
         *
         * @param { Array<OfflineResourceMap> } resourceMaps - Array of offline resource info maps.
         *     The count of array must between 1 and 30.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @throws { BusinessError } 17100002 - URL error. The webpage corresponding to the URL is invalid, or the URL
         *     length exceeds 2 *1024 *1024.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        injectOfflineResources(resourceMaps: Array<OfflineResourceMap>): void;

        /**
         * Enable the ability to block Ads, disabled by default.
         *
         * @param { boolean } enable {@code true} Enable Ads block; {@code false} otherwise.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Parameter string is too long. 3.Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @throws { BusinessError } 801 - Capability not supported.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        enableAdsBlock(enable: boolean): void;

        /**
         * Get whether Ads block is enabled.
         *
         * @returns { boolean } True if the ability of AdsBlock is enabled; else false.
         * @throws { BusinessError } 801 - Capability not supported.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        isAdsBlockEnabled(): boolean;

        /**
         * Get whether Ads block is enabled for current Webpage.
         *
         * @returns { boolean } True if the ability of AdsBlock is enabled for current Webpage; else false.
         * @throws { BusinessError } 801 - Capability not supported.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        isAdsBlockEnabledForCurPage(): boolean;

        /**
         * Get the ID of the surface created by ArkWeb. This ID can be used for web page screenshots.
         *
         * @returns { string } The ID of the surface created by ArkWeb.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getSurfaceId(): string;

        /**
         * Sets the URL trust list for the ArkWeb.
         *
         * <p><strong>API Note</strong>:<br>
         * When the URL trust list is set, only the URLs in the list can be accessed.
         *
         * Example of the urlTrustList:
         *
         * {
         *   "UrlPermissionList": [
         *     {
         *       "scheme": "https",
         *       "host": "www.example1.com",
         *       "port": 443,
         *       "path": "pathA/pathB"
         *     },
         *     {
         *       "scheme": "http",
         *       "host": "*.example2.com",
         *       "port": 80,
         *       "path": "test1/test2/test3"
         *     }
         *   ]
         * }
         * </p>
         *
         * @param { string } urlTrustList - The URL trust list in JSON format.
         *     An empty string means all URLs are allowed.
         * @param { boolean } allowOpaqueOrigin - If true, loading of opaque origin URLs (e.g., javascript, data) is
         *     allowed. If false, it is not allowed.
         * @param { boolean } supportWildcard - If true, wildcard matching is supported (e.g., *.example.com matches all
         *     subdomains). If false, wildcard matching is not supported.
         * @throws { BusinessError } 401 Parameter error, possible causes:
         *     1. Mandatory parameters are left unspecified
         *     2. JSON string exceeds 10MB limit
         *     3. JSON parsing failed (syntax errors, etc.)
         *     4. UrlPermissionList field is missing
         *     5. URL rule validation failed:
         *        - scheme must be http or https
         *        - host cannot be empty
         *        - port must be between 0-65535
         *        - path length cannot exceed 65536 characters
         * @throws { BusinessError } 17100001 - Initialization error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 24 static
         */
        setUrlTrustList(urlTrustList: string, allowOpaqueOrigin: boolean, supportWildcard: boolean): void

        /**
         * Set the URL trust list for the ArkWeb.
         * When the URL trust list has been set, only the URLs in the list can be accessed.
         *
         * @param { string } urlTrustList - the URL trust list in JSON format.
         *     An empty string means that all URLs are allowed to access.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Parameter string is too long. 3.Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setUrlTrustList(urlTrustList: string): void;

        /**
         * Sets a path list. When the file protocol accesses resources in the path list, cross-origin access to local
         * files and other online resources is allowed. In addition, when a path list is set, the file protocol can
         * access only the resources in the path list. The behavior of
         * [fileAccess]{@link WebAttribute.fileAccess} will be
         * overwritten by that of this API. The paths in the list must be any of the following:
         *
         * 1. The path of subdirectory of the application file directory.
         * (The application file directory is obtained using
         * [Context.filesDir]{@link ./application/Context:Context#filesDir}
         * in the Ability Kit.) For example:
         *
         * * /data/storage/el2/base/files/example
         * * /data/storage/el2/base/haps/entry/files/example
         *
         * 2. The path of application resource directory or its subdirectory.
         * (The application resource directory is obtained from
         * [Context.resourceDir]{@link ./application/Context:Context#resourceDir}
         * in the Ability Kit.) For example:
         *
         * * /data/storage/el1/bundle/entry/resources/resfile
         * * /data/storage/el1/bundle/entry/resources/resfile/example
         *
         * 3. Since API version 21, the application cache directory and its subdirectories are also supported.
         * (The application cache directory is obtained through
         * [Context.cacheDir]{@link ./application/Context:Context#cacheDir}
         * in Ability Kit). For example:
         *
         * * /data/storage/el2/base/cache
         * * /data/storage/el2/base/haps/entry/cache/example
         * * The **cache/web** directory is not allowed. If it is included, an exception with the code **401** will be
         * thrown. If the **cache** directory is set, **cache/web** cannot be accessed.
         *
         * 4. Since API version 21, the temporary application directory and its subdirectories are also supported.
         * (The temporary application directory is obtained through
         * [Context.tempDir]{@link ./application/Context:Context#tempDir}
         * in Ability Kit). For example:
         *
         * * /data/storage/el2/base/temp
         * * /data/storage/el2/base/haps/entry/temp/example
         *
         * If a path in the list is not of the preceding paths, error code 401 is reported and the path list fails to be
         * set. When the path list is set to empty, the accessible files for the file protocol are subject to the
         * behavior of the
         * [fileAccess]{@link WebAttribute.fileAccess}.
         *
         * @param { Array<string> } pathList - The path list.
         * @throws { BusinessError } 401 - Parameter error. Possible causes:
         *     1. Mandatory parameters are left unspecified.
         *     2. Parameter string is too long.
         *     3. Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setPathAllowingUniversalAccess(pathList: Array<string>): void;

        /**
         * Clears the cache occupied by **Web** component based on the specified memory pressure level.
         *
         * @param { PressureLevel } level - Pressure level of the memory to be cleared.
         * @throws { BusinessError } 401 - Parameter error. Possible causes:
         *     1. Mandatory parameters are left unspecified.
         *     2. Parameter string is too long.
         *     3. Parameter verification failed.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static trimMemoryByPressureLevel(level: PressureLevel): void;

        /**
         * Enable the BackForwardCache and indicate features that are allowed to enter BackForwardCache.
         * Default is disabled.
         *
         * @param { BackForwardCacheSupportedFeatures } [features] - The features that supports BackForwardCache.
         * @static
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static enableBackForwardCache(features?: BackForwardCacheSupportedFeatures): void;

        /**
         * Configure the BackForwardCache.
         *
         * @param { BackForwardCacheOptions } [options] - The configuration of BackForwardCache.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setBackForwardCacheOptions(options?: BackForwardCacheOptions): void;
        /**
         * Get the scroll offset of the webpage in view port, the coordinates of the top left corner
         * of the view port are X: 0, Y: 0.
         * And the unit is virtual pixel.
         *
         * @returns { ScrollOffset } scroll offset
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getScrollOffset(): ScrollOffset;
        /**
         * Scrolls by the specified delta position and returns a result indicating whether the scrolling operation was
         * successful or not.
         *
         * @param { double } deltaX - the delta x of the position. The unit is vp
         * @param { double } deltaY - the delta y of the position. The unit is vp
         * @returns { boolean } true if the scroll operation is successful, otherwise false.
         *     Return value scenario: when the Web page is in the touch state, return false, otherwise return true.
         *     In the same layer rendering scene, when the same layer rendering area of ??the Web is in the touching
         *     state, the return value is true.
         *     In a nested scrolling scenario, calling scrollByWithResult will not trigger nested scrolling of the
         *     parent component.
         *     This interface does not guarantee sliding frame rate performance.
         * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
         *     <br>1. Mandatory parameters are left unspecified.
         *     <br>2. Incorrect parameter types.
         *     <br>3. Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        scrollByWithResult(deltaX: double, deltaY: double): boolean;

        /**
         * Gets the last hit test value of HitTest.
         *
         * @returns { HitTestValue } Return the element information of the clicked area.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getLastHitTest(): HitTestValue;

        /**
         * Get the page offset. And the unit is virtual pixel.
         *
         * @returns { ScrollOffset } page offset
         * @throws { BusinessError } 801 - Capability not supported. Possible causes:
         *     <br>1. The hardware does not support the capability.
         *     <br>2. The chip does not support the capability.
         *     <br>3. A dependent service feature is not supported.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getPageOffset(): ScrollOffset;

        /**
         * Set the default User-Agent for the application.
         *
         * <p><strong>API Note</strong>:<br>
         * Unlike setCustomUserAgent, which only takes effect in the current web context, the
         * priority for pages loaded in the web is as follows:
         * 1. The User-Agent set by setCustomUserAgent is used first.
         * 2. If not set, it will check whether a specific User-Agent has been
         *    assigned to the current page via setUserAgentForHosts.
         * 3. If no specific User-Agent is assigned, the application will fall back
         *    to using the User-Agent set by setAppCustomUserAgent.
         * 4. If the app's default User-Agent is also not specified, the web's default
         *    User-Agent will be used as the final fallback.
         * </p>
         *
         * @param { string } userAgent - The User-Agent string.
         * @static
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static setAppCustomUserAgent(userAgent: string) : void;

        /**
         * Set the User-Agent to be used for specified hosts, with a maximum of 20,000 hosts.
         * <p><strong>API Note</strong>:<br>
         * Setting the same host list multiple times for the same User-Agent will override
         * the previous settings. That is, if you want to cancel certain hosts from using
         * the specified User-Agent, you need to reset the host list for that User-Agent.
         * </p>
         *
         * @param { string } userAgent - The User-Agent string.
         * @param { Array<string> } hosts - The hosts to which the User-Agent apply.
         * @static
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static setUserAgentForHosts(userAgent: string, hosts : Array<string>) : void;

        /**
         * Enable the User-Agent Client Hints.
         *
         * @param { boolean } enabled - User-Agent Client Hints will enabled when set true.
         * @static
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 24 static
         */
        static setUserAgentClientHintsEnabled(enabled: boolean): void;

        /**
         * Get if the User-Agent Client Hints enabled.
         *
         * @returns { boolean } If User-Agent Client Hints was enabled.
         * @static
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 24 static
         */
        static getUserAgentClientHintsEnabled(): boolean;

        /**
         * Sets the User-Agent metadata corresponding to the User-Agent.
         *
         * <p><strong>API Note</strong>:<br>
         * This User-Agent metadata will be used to populate the User-Agent client hints, They can provide the client's
         * branding and version information, the underlying  operating system's branding and major version, as well as
         * details about the underlying device.
         *
         * The User-Agent can be set with setCustomUserAgent or setAppCustomUserAgent or setUserAgentForHosts.
         *
         * If the UserAgentMetadata is not found according to the overridden User-Agent and the overridden User-Agent
         * contains the system default User-Agent, the system default value will be used.
         *
         * If the UserAgentMetadata is not found according to the overridden User-Agent but the overridden User-Agent
         * does not contain the system default User-Agent, only the low-entry User-Agent client hints will be generated.
         * </p>
         *
         * @param { string } userAgent - The User-Agent string.
         * @param { UserAgentMetadata } metaData - The UserAgentMetadata for the userAgent.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 24 static
         */
        setUserAgentMetadata(userAgent: string, metaData: UserAgentMetadata): void;

        /**
         * Get the User-Agent metadata corresponding to the User-Agent.
         *
         * @param { string } userAgent - The User-Agent string.
         * @returns { UserAgentMetadata } The UserAgentMetadata for the userAgent.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 24 static
         */
        getUserAgentMetadata(userAgent: string): UserAgentMetadata;

        /**
         * Get whether webviewController is attached to a web component.
         * @returns { ControllerAttachState } the attach state of controller
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getAttachState(): ControllerAttachState;

        /**
         * Register the callback for controller attach state change.
         *
         * @param { Callback<ControllerAttachState> } callback Callback used to return the controller attach state.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        onControllerAttachStateChange(callback: Callback<ControllerAttachState>): void;

        /**
         * Unregister the callback for controller attach state change.
         *
         * @param { Callback<ControllerAttachState> } [callback] Callback used to return the controller attach state.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        offControllerAttachStateChange(callback?: Callback<ControllerAttachState>): void;

        /**
         * Wait for the controller to attach a web component until timeout.
         *
         * @param { int } timeout - the wait timeout, if timeout reach, promise will return, the unit is millisecond.
         * @returns { Promise<ControllerAttachState> } Promise used to return the state of attach.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        waitForAttached(timeout: int): Promise<ControllerAttachState>;

        /**
         * Enables debugging of web contents.
         * <p><strong>API Note</strong>:<br>
         * The port numbers from 0 to 1024 are prohibited. Ports less than 0 or greater than 65535 are considered invalid.
         * If an attempt is made to set these disabled or invalid ports, an exception will be thrown.
         * </p>
         *
         * @param { boolean } webDebuggingAccess {@code true} enables debugging of web contents; {@code false} otherwise.
         * @param { int } port Indicates the port of the devtools server. After the port is specified, a tcp server
         * socket is created instead of a unix domain socket.
         * @throws { BusinessError } 17100023 - The port number is not within the allowed range.
         * @static
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static setWebDebuggingAccess(webDebuggingAccess: boolean, port: int): void;

        /**
         * Gets the loading progress for the current page.
         *
         * @returns { int } The loading progress for the current page.
         * @throws { BusinessError } 801 - Capability not supported.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getProgress() : int;

        /**
         * Sets the bottom avoidance height of the web visible viewport.
         * When setting non-zero height, the position and size of the web component remain unchanged,
         * <br>and the visible viewport upward avoids avoidHeight, as manifested by the web page content raising avoidHeight.
         * <br>This interface is generally used for customizing the bottom avoidance area, and it is not recommended for
         * <br>simultaneous use with clicking the editable area of the web page showing the keyboard.
         * <br>In this case, the keyboardAvoidMode will be OVERLAYS_CONTENT.
         * When setting zero, web page content can be restored and the keyboardAvoidMode will be the value set by keyboardAvoidMode().
         *
         * @param { int } avoidHeight - the height value of the visible viewport avoidance.
         *     The valid interval of avoidHeight is [0, the height of web component].
         *     When avoidHeight is out of the valid interval, it takes the boundary value of the interval.
         *     <br>Unit: vp.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @throws { BusinessError } 801 - Capability not supported. Possible causes:
         *     <br>1. The hardware does not support the capability;
         *     <br>2. The chip does not support the capability;
         *     <br>3. A dependent service feature is not supported.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        avoidVisibleViewportBottom(avoidHeight: int): void;

        /**
         * Obtains the prediction information about the blankless loading solution and enables the generation of
         * the transition frame for the current loading. The application determines whether to enable the blankless
         * loading solution based on the information.
         *
         * @param { string } key  The key value that uniquely identifies the page.
         * Default value: N/A.
         * The value cannot be empty or exceed 2048 characters.
         * When an invalid value is set, this API does not take effect.
         * @returns { BlanklessInfo } The prediction information about the blankless loading solution.
         * @throws { BusinessError } 801 - Capability not supported because blankless loading is available only on mobile devices.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getBlanklessInfoWithKey(key: string) : BlanklessInfo;

        /**
         * Sets whether to enable blankless page loading. This API must be used in pair with the
         * getBlanklessInfoWithKey API.
         *
         * @param { string } key  The key value that uniquely identifies the current page. It must be the same as
         * the key value of the getBlanklessInfoWithKey API.
         * Default value: N/A.
         * The value cannot be empty or exceed 2048 characters.
         * When an invalid value is set, the error code WebBlanklessErrorCode is returned, and the API does not
         * take effect.
         * @param { boolean } is_start  Whether to enable frame interpolation. The value true indicates to enable
         * frame interpolation, and the value false indicates the opposite.
         * The default value is false.
         * The value can be true or false.
         * Action for setting an invalid value: N/A.
         * @returns { WebBlanklessErrorCode } WebBlanklessErrorCode.
         * @throws { BusinessError } 801 - Capability not supported because blankless loading is available only on mobile devices.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setBlanklessLoadingWithKey(key: string, is_start: boolean) : WebBlanklessErrorCode;

        /**
         * Triggers frame interpolation and sets frame interpolation parameters. This API must be used in pair
         * with the getBlanklessInfoWithKey API.
         *
         * Device behavior differences: Only the mobile phone is supported. For other devices, 801 is
         * returned.
         *
         * @param { string } key - Key value that uniquely identifies the current page. The key value must be
         *     the same as that of getBlanklessInfoWithKey.
         *     <br>Value range: (0, 2048]
         *     <br>Value range: (0, 2048]
         *     <br>which must be the same as the key value in getBlanklessInfoWithKey
         * @param { BlanklessLoadingParam } param - The parameter of blankless.
         *     For details see {@Link BlanklessLoadingParam}.
         *     <br>na
         * @returns { WebBlanklessErrorCode } WebBlanklessErrorCode.
         * @throws { BusinessError } 801 - Capability not supported because blankless loading is available only on mobile devices.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 23 static
         */
        setBlanklessLoadingWithParams(key: string,
            param: BlanklessLoadingParam) : WebBlanklessErrorCode;

        /**
         * Clears the blankless loading cache of the page with a specified key value.
         *
         * @param { Array<string> } [keys]  The list of key values of pages cached in the blankless loading
         * solution. These key values are specified in getBlanklessInfoKey.
         * The default value is the list of key values of all pages cached in the blankless loading solution.
         * The key length cannot exceed 2048 characters, and the number of keys must be less than or equal to 100.
         * The URL is the same as that input to the Web component during page loading.
         * When the key length exceeds 2048 characters, the key does not take effect. When the number of keys
         * exceeds 100, the first 100 keys are used. If these parameters are left empty, the default values are used.
         * @throws { BusinessError } 801 - Capability not supported because blankless loading is available only on mobile devices.
         * @static
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static clearBlanklessLoadingCache(keys?: Array<string>) : void;

        /**
         * Sets the cache capacity of the blankless loading solution and returns the value that takes effect. If
         * this API is not called, the default capacity 30 MB is used. The maximum capacity cannot exceed 100 MB.
         *
         * @param { int } capacity  Cache capacity, in MB. The maximum value is 100 MB.
         * The default value is 30 MB.
         * The value ranges from 0 to 100. If this parameter is set to 0, no cache capacity is available and the
         * functionality is disabled globally.
         * When the value is set to a number smaller than 0, the value 0 takes effect. When the value is set to a
         * number greater than 100, the value 100 takes effect.
         * @returns { int } The effective value that ranges from 0 MB to 100 MB.
         * @throws { BusinessError } 801 - Capability not supported because blankless loading is available only on mobile devices.
         * @static
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static setBlanklessLoadingCacheCapacity(capacity: int) : int;

        /**
         * Get whether default error page feature is enabled.
         *
         * @returns  { boolean } -  True if enable the default error page feature; else false.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getErrorPageEnabled(): boolean;

        /**
         * Set whether enable the error page. onOverrideErrorPage will be triggered when the page error.
         *
         * @param { boolean } enable - Whether to enable the default error page feature.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setErrorPageEnabled(enable: boolean): void;

        /**
         * Set whether to enable error page. onOverrideErrorPage will be triggered when the page error.
         *
         * @param { boolean } enable - Whether enable error page.
         * @param { boolean } includeSubframe - If true, error page is displayed in iframe
         *     when a subframe fails to load.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.0.0 static
         */
        setErrorPageEnabled(enable: boolean, includeSubframe: boolean): void;

        /**
         * Get whether default error page feature is enabled for subframes.
         *
         * @returns { boolean } - True if the default error page function of the subframe
         *     is enabled; Otherwise, the value is false.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.0.0 static
         */
        getSubframeErrorPageEnabled(): boolean;

        /**
         * Enables or disables automatic reload for error pages.
         *
         * When enabled, the Web component automatically retries loading on network errors
         * using a retry backoff sequence: 1s → 5s → 30s → 1min → 5min → 10min → 30min.
         * Retries stop after 7 attempts with increasing delays.
         *
         * > **NOTE**
         * >
         * > - Only network errors trigger auto-reload. The following are excluded:
         * > certificate errors, SSL (Secure Sockets Layer) protocol errors, authentication errors,
         * > POST requests, non-HTTP(S) protocols, and errors blocked by the client.
         * > - Auto-reload does not affect the {@link onOverrideErrorPage} callback.
         * > - When auto-reload is triggered, the {@link onErrorReceive} callback will be
         * > invoked again for each retry attempt.
         *
         * @param { boolean } enable - Whether to enable automatic reload. The value **true** enables it,
         *     and **false** disables it.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         *     Ensure that the WebviewController is associated with a Web component before calling this API.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        enableAutoReload(enable: boolean): void;

        /**
         * Returns whether automatic reload for error pages is enabled.
         *
         * @returns { boolean } Whether automatic reload is enabled. Returns **true** if enabled, **false** otherwise.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         *     Ensure that the WebviewController is associated with a Web component before calling this API.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        isAutoReloadEnabled(): boolean;

        /**
         * After enable PrivateNetworkAccess feature, ArkWeb will send a CORS preflight request before issuing any
         * sub-resource private network requests to request explicit permission from the target server.
         * After disable PrivateNetworkAccess, ArkWeb will no longer check whether the private network request
         * is legitimate.
         *
         * @param {boolean} enable - {@code true} enable the private network access check; {@code false} otherwise.
         * @static
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static enablePrivateNetworkAccess(enable: boolean): void;

        /**
         * Get whether PrivateNetworkAccess is enabled.
         *
         * @returns {boolean} True is enable the ability to check private network access else false.
         * @static
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static isPrivateNetworkAccessEnabled(): boolean;

        /**
         * Set web destroy mode.
         * @param { WebDestroyMode } mode web destroy mode, default NORMAL_MODE.
         * @static
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static setWebDestroyMode(mode: WebDestroyMode): void;

        /**
         * Configure whether to enable automatic pre-connection to high-frequency URLs accessed during the application's
         * previous lifecycle after web initialization.
         * @param { boolean } enabled - Enable if true, disable if false.
         * @static
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static setAutoPreconnect(enabled: boolean): void;

        /**
         * ‌Retrieve whether the automatic pre-connection feature is enabled‌.
         *
         * @returns { boolean } Return true if enabled, false if disabled.
         * @static
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static isAutoPreconnectEnabled(): boolean;

        /**
         * Set the site isolation mode.
         *
         * @param { SiteIsolationMode } mode The site isolation mode of the application,
         *      default value depends on different devices type.
         * @throws { BusinessError } 17100001 - Init error. Possible causes:
         *     1. Site Isolation mode is already set by the developer.
         *     2. Site Isolation mode cannot be strict in single-render-process mode.
         *     3. Site Isolation mode cannot be changed while Secure Shield mode is active.
         * @static
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static setSiteIsolationMode(mode: SiteIsolationMode): void;

        /**
         * Get the site isolation mode.
         *
         * @returns { SiteIsolationMode } The site isolation mode of the application.
         * @static
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static getSiteIsolationMode(): SiteIsolationMode;

        /**
         * Set web engine socket idle timeout.
         * <p><strong>API Note</strong>:<br>
         * Unit: seconds, minimum 30s, maximum 5 minutes. If not set, the default is five minutes.
         * </p>
         *
         * @param { int } timeout - Socket idle timeout.
         * @static
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static setSocketIdleTimeout(timeout: int): void;

        /**
         * Set the WebSoftKeyboardBehaviorMode to decide whether the keyboard will be shown/hidden automatically
         * in particular situation, for example, when web is inactive or active.
         *
         * @param { WebSoftKeyboardBehaviorMode } mode - The WebSoftKeyboardBehaviorMode of this web.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setSoftKeyboardBehaviorMode(mode: WebSoftKeyboardBehaviorMode): void;

        /**
         * Sets whether to switch web scrollbar mode.
         *
         * @param { ScrollbarMode } scrollbarMode - web scrollbar mode, default OVERLAY_LAYOUT_SCROLLBAR.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static setScrollbarMode(scrollbarMode: ScrollbarMode): void;

        /**
         * Enable the application disable some features such as PDFViewer to enhance the security level of web application
         *
         * @param { SecurityParams } securityParams - The options means which supported option or item will be disabled.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.0.0 static
         */
        static enableAdvancedSecurityMode(securityParams: SecurityParams): void;

        /**
         * Resumes microphone capture on the current web page. Before using the microphone , add the
         * **ohos.permission.MICROPHONE** permission to **module.json5**. For details about how to add the permission,
         * see [Declaring Permissions in the Configuration File](docroot://security/AccessToken/declare-permissions.md).
         *
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        resumeMicrophone(): void;

        /**
         * Pauses microphone capture on the current web page.
         *
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        pauseMicrophone(): void;

        /**
         * Stops microphone capture on the current web page.
         *
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        stopMicrophone(): void;

        /**
         * Asynchronously executes AI page command operations.
         *
         * @param { string } command - JSON-formatted command parameter.
         * @returns { Promise<string> } A promise that resolves after the command is executed.
         *                              This JSON-formatted value will be the result of command execution.
         * @throws { BusinessError } 17100001 - Init error.
         *                           The WebviewController must be associated with a Web component.
         * @throws { BusinessError } 17100024 - Command format error.
         *                           The command parameter does not conform to the JSON format requirements.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.0.0 static
         */
        executeAIPageCommand(command: string): Promise<string>;

        /**
         * Sets the browser zoom factor of this web page. Both text and images are scaled simultaneously, and the page
         * is re-laid out (reflow) to fit the width of the **Web** component.
         * This API works independently of {@link zoom}, {@link zoomIn}, and {@link zoomOut} (visual scaling without
         * re-layout) and {@link textZoomRatio} (text-only scaling). The zoom factor takes effect on the current web
         * component instance only and is retained after in-page cross-document navigation.
         *
         * @param { double } zoomFactor - Browser zoom factor to set. The value **1** indicates that the page is not
         *     zoomed. A value smaller than **1** indicates zoom-out, and a value greater than **1** indicates zoom-in.
         *     <br>Value range: [0.25, 5].
         *     <br>Values beyond this range are clamped to the boundary.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        setZoomFactor(zoomFactor: double): void;

        /**
         * Gets the current browser zoom factor of this web page.
         *
         * @returns { double } Current browser zoom factor. The value **1** indicates that the page is not zoomed.
         *     <br>Value range: [0.25, 5.0]. The default value is **1**.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        getZoomFactor(): double;

        /**
         * Register the instance-level website configuration query callback. It is mainly used in normal web page
         * navigation scenarios. When ArkWeb performs this type of navigation,
         * This callback is invoked synchronously to obtain the website configuration. The callback input parameter is
         * the {@link webview.WebSiteConfigParams} object. One object must be returned.
         * {@link webview.WebSiteConfigResult} object.
         *
         * > **Description* *
         * >
         * > - The callback is invoked synchronously by the UI thread. Do not perform time-consuming operations during
         * > the callback.
         * > - When the userAgent returned by the callback is empty, the default User-Agent of ArkWeb is used.
         * > - The default viewport width is used when the viewportWidth returned by the callback is 0.
         * > - Only one callback is retained. Repeated calls overwrite the previously registered callback. Pass
         * > **null** to clear the current callback.
         *
         * @param { OnQueryWebSiteConfigCallback | null } callback - Website configuration query callback.
         * Pass **null** to clear the currently registered callback.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        setWebSiteConfigCallback(callback: OnQueryWebSiteConfigCallback | null): void

        /**
         * Register the static global website configuration query callback. Mainly used in scenarios where specific Web
         * components cannot be determined, such as
         * ServiceWorker request or independent download, etc. This callback is called synchronously when ArkWeb
         * performs such navigation.
         * Website configuration. The callback input parameter is the {@link webview.WebSiteConfigParams} object. One
         * object must be returned.
         * {@link webview.WebSiteConfigResult} object.
         *
         * > **Description* *
         * >
         * > - The callback is invoked synchronously by the UI thread. Do not perform time-consuming operations during
         * > the callback.
         * > - When the userAgent returned by the callback is empty, the default User-Agent of ArkWeb is used.
         * > - The default viewport width is used when the viewportWidth returned by the callback is 0.
         * > - Only one callback is retained. Repeated calls will overwrite the previously registered callback. Pass
         * > **null** to clear the current callback.
         *
         * @param { OnQueryWebSiteConfigCallback | null } callback - Global website configuration query callback.
         * Pass **null** to clear the currently registered callback.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        static setGlobalWebSiteConfigCallback(callback: OnQueryWebSiteConfigCallback | null): void

        /**
         * Sets a key-value pair of user data on the current navigation entry.
         *
         * The user data is associated with the NavigationEntry lifecycle. The current navigation entry
         * refers to the active entry in the navigation history. When the entry is destroyed
         * (e.g., via history navigation or clearHistory), the user data is cleared. If a value with
         * the same key already exists, it will be overwritten.
         *
         * @param { string } key - Key of the user data.
         * @param { string } value - Value of the user data.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         *     Ensure that the WebviewController is associated with a Web component before calling this API.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        setNavigationEntryUserData(key: string, value: string): void;

        /**
         * Obtains the user data value associated with the specified key on the current navigation entry.
         *
         * @param { string } key - Key of the user data.
         * @returns { string } Value of the user data, or an empty string if the key does not exist.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         *     Ensure that the WebviewController is associated with a Web component before calling this API.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        getNavigationEntryUserData(key: string): string;

        /**
         * Removes the user data associated with the specified key from the current navigation entry.
         * If the key does not exist, this API does nothing.
         *
         * @param { string } key - Key of the user data to remove.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         *     Ensure that the WebviewController is associated with a Web component before calling this API.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        removeNavigationEntryUserData(key: string): void;

        /**
         * Sets the WebDevicePermissionDelegate for the current Web component. Repeated calls will replace previously
         * registered delegates.
         *
         * @param { WebDevicePermissionDelegate } delegate - This interface is used to receive device permission events.
         * @throws { BusinessError } 17100001 - Init error.
         *     <br>The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        setDevicePermissionDelegate(delegate: WebDevicePermissionDelegate): void;

        /**
         * Revoke permissions on all websites and devices of a specified hardware type.
         *
         * @param { WebHardwareType } hardwareType - Hardware device type.
         * @param { boolean } [incognito] - Whether it is in traceless mode. Default value: false.
         * @throws { BusinessError } 801 - Capability not supported. Possible causes:
         *     <br>1. The hardware does not support the capability.
         *     <br>2. The chip does not support the capability.
         *     <br>3. A dependent service feature is not supported.
         * @throws { BusinessError } 17100001 - Init error. The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        revokeDevicePermissions(hardwareType: WebHardwareType, incognito?: boolean): void;

        /**
         * This interface is used to revoke all device permissions on a specified website of a specified hardware type.
         *
         * @param { WebHardwareType } hardwareType - Hardware device type.
         * @param { string } origin - Website. The value must comply with RFC 6454 and contains a maximum of 512
         *     characters.
         *     <br>Throws 17100011 if the value is invalid or too long.
         * @param { boolean } [incognito] - Whether it is in traceless mode. Default value: false.
         * @throws { BusinessError } 801 - Capability not supported. Possible causes:
         *     <br>1. The hardware does not support the capability.
         *     <br>2. The chip does not support the capability.
         *     <br>3. A dependent service feature is not supported.
         * @throws { BusinessError } 17100001 - Init error. The WebviewController must be associated with a Web component.
         * @throws { BusinessError } 17100011 - Invalid origin.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        revokeDevicePermissions(hardwareType: WebHardwareType, origin: string, incognito?: boolean): void;

        /**
         * This interface is used to revoke the permission of a specified device on a specified website of a specified
         * hardware type.
         *
         * @param { WebHardwareType } hardwareType - Hardware device type.
         * @param { string } origin - Website. The value must comply with RFC 6454 and contains a maximum of 512
         *     characters.
         *     <br>Throws 17100011 if the value is invalid or too long.
         * @param { WebDeviceIdentifier } device - Device ID.
         * @param { boolean } [incognito] - Whether it is in traceless mode. Default value: false.
         * @throws { BusinessError } 801 - Capability not supported. Possible causes:
         *     <br>1. The hardware does not support the capability.
         *     <br>2. The chip does not support the capability.
         *     <br>3. A dependent service feature is not supported.
         * @throws { BusinessError } 17100001 - Init error. The WebviewController must be associated with a Web component.
         * @throws { BusinessError } 17100011 - Invalid origin.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        revokeDevicePermissions(hardwareType: WebHardwareType, origin: string, device: WebDeviceIdentifier, incognito?: boolean): void;

        /**
         * Set a device access protection policy for a specified hardware type.
         *
         * @param { WebHardwareType } hardwareType - Hardware device type.
         * @param { WebDeviceGuardPolicy } policy - Indicates the protection policy. When origin is specified, the
         *     value can be Ask, Block, or Default.
         *     <br>If the origin is not specified(the global policy is set), only Ask/BLOCK can be used. If the origin
         *     is set to Default, Ask is used.
         * @param { string } [origin] - Web site. RFC 6454 compliant.
         *     <br>The maximum length is 512 characters.
         *     <br>If this parameter is not specified, set the global policy. Throw 17100011 if the value is invalid or
         *     the value is too long.
         * @param { boolean } [incognito] - Whether it is in traceless mode.
         *     <br>Default value: false.
         * @throws { BusinessError } 801 - Capability not supported. Possible causes:
         *     <br>1. The hardware does not support the capability.
         *     <br>2. The chip does not support the capability.
         *     <br>3. A dependent service feature is not supported.
         * @throws { BusinessError } 17100001 - Init error. The WebviewController must be associated with a Web component.
         * @throws { BusinessError } 17100011 - Invalid origin.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        setDeviceGuardPolicy(hardwareType: WebHardwareType, policy: WebDeviceGuardPolicy, origin?: string, incognito?: boolean): void;

        /**
         * This interface is used to query the current device access protection policies of a specified hardware type
         * and a specified website.
         *
         * @param { WebHardwareType } hardwareType - Hardware device type.
         * @param { string } [origin] - Web site. RFC 6454 compliant.
         *     <br>The maximum length is 512 characters.
         *     <br>If this parameter is not specified, the global policy is queried. Throw 17100011 if the value is
         *     invalid or the value is too long.
         * @param { boolean } [incognito] - Whether it is in traceless mode.
         *     <br>Default value: false.
         * @returns { WebDeviceGuardPolicy } Indicates the current protection policy. The website level can be Ask,
         *     Block, or Default. Only Ask/BLOCK is returned globally.
         * @throws { BusinessError } 801 - Capability not supported. Possible causes:
         *     <br>1. The hardware does not support the capability.
         *     <br>2. The chip does not support the capability.
         *     <br>3. A dependent service feature is not supported.
         * @throws { BusinessError } 17100001 - Init error. The WebviewController must be associated with a Web component.
         * @throws { BusinessError } 17100011 - Invalid origin.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        getDeviceGuardPolicy(hardwareType: WebHardwareType, origin?: string, incognito?: boolean): WebDeviceGuardPolicy;

        /**
         * Removes visited link records that changed after the specified date.
         * This API uses an asynchronous callback to return the result.
         *
         * @param { Date } date - The time point for the data removal.
         *     The visited link records remove data that changed after the date.
         * @param { Callback<void> } callback - Callback used to return the result.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        static removeVisitedLinksSince(date: Date, callback: Callback<void>): void;

        /**
         * Removes visited link records that changed after the specified date.
         * This API uses a promise to return the result.
         *
         * @param { Date } date - The time point for the data removal.
         *     The visited link records remove data that changed after the date.
         * @returns { Promise<void> } Promise that returns no value.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        static removeVisitedLinksSince(date: Date): Promise<void>;

        /**
         * Obtains the URL of the frame that last sent a postMessage to the application.
         * 
         * This API returns the frame URL of the sender of the most recent postMessage received through
         * {@link WebMessagePort#onMessageEvent} or {@link WebMessagePort#onMessageEventExt}.
         * If no postMessage has been received, an empty string is returned.
         * 
         * @returns { string } URL of the frame that last sent a postMessage. If no postMessage has been
         *     received, an empty string is returned.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         *     Ensure that the WebviewController is associated with a Web component before calling this method.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        getLastPostMessageUrl(): string;
    }

    /**
     * Defines the state for download.
     * @enum {number}
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum WebDownloadState {
        /**
         * The web download is in progress.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        IN_PROGRESS = 0,

        /**
         * The web download has been completed.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        COMPLETED,

        /**
         * The web download was canceled.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        CANCELED,

        /**
         * The web download was interrupted.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        INTERRUPTED,

        /**
         * The web download is pending.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        PENDING,

        /**
         * The web download has been paused.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        PAUSED,

        /**
         * Unknown state.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        UNKNOWN,
    }

    /**
     * Defines the error code for download.
     * @enum {number}
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum WebDownloadErrorCode {
        /**
         * Unknown error.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        ERROR_UNKNOWN = 0,

        /**
         * Generic file operation failure.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        FILE_FAILED = 1,

        /**
         * The file cannot be accessed due to certain restrictions.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        FILE_ACCESS_DENIED = 2,

        /**
         * There is not enough disk space.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        FILE_NO_SPACE = 3,

        /**
         * The file name is too long.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        FILE_NAME_TOO_LONG = 5,

        /**
         * The file is too large.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        FILE_TOO_LARGE = 6,

        /**
         * Some temporary problems occurred, such as not enough memory, files in use, and too many files open at the same time.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        FILE_TRANSIENT_ERROR = 10,

        /**
         * The file is blocked from accessing because of some local policy.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        FILE_BLOCKED = 11,

        /**
         * When trying to resume the download, Found that the file is not long enough, maybe the file no longer exists.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        FILE_TOO_SHORT = 13,

        /**
         * Hash mismatch.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        FILE_HASH_MISMATCH = 14,

        /**
         * The file already exists.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        FILE_SAME_AS_SOURCE = 15,

        /**
         * Generic network error.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        NETWORK_FAILED = 20,

        /**
         * The network operation timed out.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        NETWORK_TIMEOUT = 21,

        /**
         * The network was disconnected.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        NETWORK_DISCONNECTED = 22,

        /**
         * Server down.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        NETWORK_SERVER_DOWN = 23,

        /**
         * Invalid network requests，may redirect to unsupported scheme or an invalid URL.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        NETWORK_INVALID_REQUEST = 24,

        /**
         * The server returned a generic error.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        SERVER_FAILED = 30,

        /**
         * The server does not support range requests.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        SERVER_NO_RANGE = 31,

        /**
         * The server does not have the requested data.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        SERVER_BAD_CONTENT = 33,

        /**
         * The server does not allow the file to be downloaded.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        SERVER_UNAUTHORIZED = 34,

        /**
         * Server certificate error.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        SERVER_CERT_PROBLEM = 35,

        /**
         * Server access forbidden.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        SERVER_FORBIDDEN = 36,

        /**
         * Server unreachable.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        SERVER_UNREACHABLE = 37,

        /**
         * The received data does not match content-length.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        SERVER_CONTENT_LENGTH_MISMATCH = 38,

        /**
         * An unexpected cross-origin redirect happened.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        SERVER_CROSS_ORIGIN_REDIRECT = 39,

        /**
         * User cancel.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        USER_CANCELED = 40,

        /**
         * User shut down the application.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        USER_SHUTDOWN = 41,

        /**
         * Application crash.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        CRASH = 50,
    }

    /**
     * Represents a download task, You can use this object to operate the corresponding download task.
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    class WebDownloadItem {
        /**
         * Get guid.
         * @returns { string } - Returns the download's guid.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getGuid(): string;

        /**
         * Get current speed, in bytes per second.
         * @returns { int } - Returns the current download speed.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getCurrentSpeed(): int;

        /**
         * Get percent complete.
         * @returns { int } - Returns -1 if progress is unknown. 100 if the download is already complete.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getPercentComplete(): int;

        /**
         * Get total bytes.
         * @returns { long } - Returns the total bytes received, -1 if the total size is unknown.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getTotalBytes(): long;

        /**
         * Get state of the web download.
         * @returns { WebDownloadState } - Returns the current download state.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getState(): WebDownloadState;

        /**
         * Get last error code of the web download.
         * @returns { WebDownloadErrorCode } - Returns the last error code.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getLastErrorCode(): WebDownloadErrorCode;

        /**
         * Get http method of the web download request.
         * @returns { string } - Returns the http request method.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getMethod(): string;

        /**
         * Get mime type of the web download.
         * @returns { string } - Returns the mimetype.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getMimeType(): string;

        /**
         * Get url of the web download request.
         * @returns { string } - Returns the url.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getUrl(): string;

        /**
         * Get suggested file name of the web download request.
         * @returns { string } - Returns the suggested file name.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getSuggestedFileName(): string;

        /**
         * Get the original url of the web download.
         *
         * @returns { string } - Returns the original url of the download.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 24 static
         */
        getOriginalUrl(): string;

        /**
         * Get the referrer url of the web download.
         *
         * @returns { string } - Returns the referrer url of the download.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 24 static
         */
        getReferrerUrl(): string;

        /**
         * Start the web download.
         * Used in onBeforeDownload, If you want to start the current download, call this function.
         * @param { string } downloadPath - The content will be downloaded to this file.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Incorrect parameter types.
         * <br>2. Parameter verification failed.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        start(downloadPath: string): void;

        /**
         * Cancel the web download.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        cancel(): void;

        /**
         * Pause the web download.
         * @throws { BusinessError } 17100019 - The download task is not started yet.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        pause(): void;

        /**
         * Resume the web download.
         * Use WebDownloadManager.resumeDownload to resume deserialized downloads.
         * WebDownloadItem.resume is only used to resume the currently paused download.
         * @throws { BusinessError } 17100016 - The download task is not paused.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        resume(): void;

        /**
         * Get received bytes.
         * @returns { long } - Returns the received bytes.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getReceivedBytes(): long;

        /**
         * Get full path of the web download.
         * @returns { string } - Returns the full path of the download.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getFullPath(): string;

        /**
         * Serialize web download to typed array.
         * @returns { Uint8Array } - Returns the serialized data.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        serialize(): Uint8Array;

        /**
         * Deserialize web download from typed array.
         * @param { Uint8Array } serializedData - The serialized data.
         * @returns { WebDownloadItem } - Deserialize the serialized data into a WebDownloadItem.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Incorrect parameter types.
         * <br>2. Parameter verification failed.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static deserialize(serializedData: Uint8Array): WebDownloadItem;
    }

    /**
     * The download state is notified through this delegate.
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    class WebDownloadDelegate {
        /**
         * Callback will be triggered before web download start.
         * @param { Callback<WebDownloadItem> } callback - The callback of download will be start.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        onBeforeDownload(callback: Callback<WebDownloadItem>): void;

        /**
         * Callback will be triggered when web download is processing.
         * @param { Callback<WebDownloadItem> } callback - The callback of download did update.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        onDownloadUpdated(callback: Callback<WebDownloadItem>): void;

        /**
         * Callback will be triggered when web download is completed.
         * @param { Callback<WebDownloadItem> } callback - The callback of download did finish.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        onDownloadFinish(callback: Callback<WebDownloadItem>): void;

        /**
         * Callback will be triggered when web download is interrupted or canceled.
         * @param { Callback<WebDownloadItem> } callback - The callback of download did fail.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        onDownloadFailed(callback: Callback<WebDownloadItem>): void;
    }

    /**
     * You can trigger download manually through this interface, or resume failed or canceled downloads.
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    class WebDownloadManager {
        /**
         * Set a delegate used to receive the progress of the download triggered from WebDownloadManager.
         * @param { WebDownloadDelegate } delegate - Delegate used for download triggered from WebDownloadManager.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static setDownloadDelegate(delegate: WebDownloadDelegate): void;

        /**
         * Resume the canceled or failed download.
         * @param { WebDownloadItem } webDownloadItem - Download that need to be resume.
         * @throws { BusinessError } 17100018 - No WebDownloadDelegate has been set yet.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static resumeDownload(webDownloadItem: WebDownloadItem): void;
    }

    /**
     * The http body stream of the request.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    class WebHttpBodyStream {
        /**
         * Initialize data stream.
         *
         * @returns { Promise<void> } The promise of data stream is initialized.
         * @throws { BusinessError } 17100022 - Failed to initialize the HTTP body stream.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        initialize(): Promise<void>;
        /**
         * Read the data stream to the buffer. Unit: bytes.
         *
         * @param { int } size - Read size.
         *     The value should be an integer.
         * @returns { Promise<ArrayBuffer> } Read array buffer of result.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types. 3.Parameter verification failed.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        read(size: int): Promise<ArrayBuffer>;
        /**
         * Get the total size of the data stream. When data is chunked, always return zero. Unit: bytes.
         *
         * @returns { long } Return size of data stream size.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getSize(): long;
        /**
         * Get the current position of the data stream. Unit: bytes.
         *
         * @returns { long } Return position in post data stream.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getPosition(): long;
        /**
         * Whether data stream is chunked.
         *
         * @returns { boolean } Whether data stream is chunked.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        isChunked(): boolean;
        /**
         * Whether all data stream has been consumed. For chunked uploads,
         * returns false until the first read attempt.
         *
         * @returns { boolean } Whether data stream has been consumed.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        isEof(): boolean;
        /**
         * Returns true if the upload data in the stream is entirely in memory, and all read requests will succeed
         * synchronously. Expected to return false for chunked requests.
         *
         * @returns { boolean } Whether the data stream is in memory.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        isInMemory(): boolean;
    }

    /**
     * Defines the resource type of request.
     * @enum {number}
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum WebResourceType {
        /**
         * Top level page.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        MAIN_FRAME = 0,

        /**
         * Frame or Iframe.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        SUB_FRAME = 1,

        /**
         * CSS stylesheet.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        STYLE_SHEET = 2,

        /**
         * External script.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        SCRIPT = 3,

        /**
         * Image (jpg/gif/png/etc).
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        IMAGE = 4,

        /**
         * Font.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        FONT_RESOURCE = 5,

        /**
         * Some other subresource. This is the default type if the actual type is unknown.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        SUB_RESOURCE = 6,

        /**
         * Object (or embed) tag for a plugin, or a resource that a plugin requested.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        OBJECT = 7,

        /**
         * Media resource.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        MEDIA = 8,

        /**
         * Main resource of a dedicated worker.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        WORKER = 9,

        /**
         * Main resource of a shared worker.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        SHARED_WORKER = 10,

        /**
         * Explicitly requested prefetch.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        PREFETCH = 11,

        /**
         * Favicon.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        FAVICON = 12,

        /**
         * XMLHttpRequest.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        XHR = 13,

        /**
         * Ping request for <a ping>/sendBeacon.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        PING = 14,

        /**
         * The main resource of a service worker.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        SERVICE_WORKER = 15,

        /**
         * Report of Content Security Policy violations.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        CSP_REPORT = 16,

        /**
         * Resource that a plugin requested.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        PLUGIN_RESOURCE = 17,

        /**
         * A main-frame service worker navigation preload request.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        NAVIGATION_PRELOAD_MAIN_FRAME = 19,

        /**
         * A sub-frame service worker navigation preload request.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        NAVIGATION_PRELOAD_SUB_FRAME = 20,
    }

    /**
     * Defines the Web resource request used for scheme handler.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    class WebSchemeHandlerRequest {
        /**
         * Gets request headers.
         *
         * @returns { Array<WebHeader> } Return the request headers.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getHeader(): Array<WebHeader>;
        /**
         * Gets the request URL.
         *
         * @returns { string } Return the request URL.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getRequestUrl(): string;
        /**
         * Get request method.
         *
         * @returns { string } Return the request method.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getRequestMethod(): string;
        /**
         * Get referrer of request.
         *
         * @returns { string } Return referrer of request.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getReferrer(): string;
        /**
         * Check whether the request is for getting the main frame.
         *
         * @returns { boolean } Whether request is main frame.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        isMainFrame(): boolean;
        /**
         * Check whether the request is associated with gesture.
         *
         * @returns { boolean } Whether request has user gesture.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        hasGesture(): boolean;
        /**
         * Get http body stream.
         *
         * @returns { WebHttpBodyStream | null } Return http body stream. If request has no http body stream, return null.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getHttpBodyStream(): WebHttpBodyStream | null;
        /**
         * Get request's resource type.
         *
         * @returns { WebResourceType } Return the request's resource type.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getRequestResourceType(): WebResourceType;
        /**
         * Gets the URL of frame which trigger this request.
         *
         * @returns { string } Return the URL of frame which trigger this request.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getFrameUrl(): string;
    }

    /**
     * Defines the Web resource response used for scheme handler.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    class WebSchemeHandlerResponse {
        /**
         * Constructor.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        constructor();
        /**
         * Set the resolved URL after redirects or changed as a result of HSTS.
         *
         * @param { string } url - Set response url for redirects.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Incorrect parameter types.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setUrl(url: string): void;
        /**
         * Get the resolved URL after redirects or changed as a result of HSTS.
         *
         * @returns { string } Return response url for redirects.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getUrl(): string;
        /**
         * Set net error code.
         * @param { WebNetErrorList } code - Set net error code.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setNetErrorCode(code: WebNetErrorList): void;
        /**
         * Get net error code.
         *
         * @returns { WebNetErrorList } Return response error code.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getNetErrorCode(): WebNetErrorList;
        /**
         * Set http status code.
         *
         * @param { int } code - Http status code.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Incorrect parameter types.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setStatus(code: int): void;
        /**
         * Get http status code.
         *
         * @returns { int } Return http status code.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getStatus(): int;
        /**
         * Set status text.
         *
         * @param { string } text - Status text.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Incorrect parameter types.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setStatusText(text: string): void;
        /**
         * Get status text.
         *
         * @returns { string } Return http status text.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getStatusText(): string;
        /**
         * Set mime type.
         *
         * @param { string } type - Mime type.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Incorrect parameter types.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setMimeType(type: string): void;
        /**
         * Get mime type.
         *
         * @returns { string } Return mime type of response.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getMimeType(): string;
        /**
         * Set the response encoding.
         *
         * @param { string } encoding - Encoding.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Incorrect parameter types.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setEncoding(encoding: string): void;
        /**
         * Get the response encoding.
         *
         * @returns { string } Return encoding of response.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getEncoding(): string;
        /**
         * Set response hander value by name.
         *
         * @param { string } name - Header name.
         * @param { string } value - Header value.
         * @param { boolean } overwrite - Whether to overwrite.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setHeaderByName(name: string, value: string, overwrite: boolean): void;
        /**
         * Get the header value by name from the response.
         *
         * @param { string } name - Header name.
         * @returns { string } Return header value by name.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getHeaderByName(name: string): string
        /**
         * Set the custom error code for the Web response.
         *
         * @param { int } customErrorCode - The custom error code for this response, Web engine will pass the custom
         *     error code directly to the application through onErrorReceive.
         *     <br>The value should be an integer.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.0.1 static
         */
        setCustomErrorCode(customErrorCode: int): void;
        /**
         * Get the custom error code of the Web response.
         *
         * @returns { int } Return the custom error code that was set for this response.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.0.1 static
         */
        getCustomErrorCode(): int;
    }

    /**
     * Used to intercept url requests. Response headers and body can be sent through
     * WebResourceHandler.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    class WebResourceHandler {
        /**
         * Pass response headers to intercepted requests.
         *
         * @param { WebSchemeHandlerResponse } response - Set response header to intercept.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * @throws { BusinessError } 17100021 - The resource handler is invalid.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        didReceiveResponse(response: WebSchemeHandlerResponse): void;
        /**
         * Pass response body data to intercepted requests.
         *
         * @param { ArrayBuffer } data - Set response body to intercept.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * @throws { BusinessError } 17100021 - The resource handler is invalid.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        didReceiveResponseBody(data: ArrayBuffer): void;
        /**
         * Notify that this request should be finished and there is no more data available.
         *
         * @throws { BusinessError } 17100021 - The resource handler is invalid.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        didFinish(): void;
        /**
         * Notify that this request should be failed.
         *
         * @param { WebNetErrorList } code - Set response error code to intercept.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Incorrect parameter types.
         * @throws { BusinessError } 17100021 - The resource handler is invalid.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        didFail(code: WebNetErrorList): void;
        /**
         * Notify that this request should be failed.
         *
         * @param { WebNetErrorList } code - Set response error code to intercept.
         * @param { boolean } completeIfNoResponse - If completeIfNoResponse is true, when DidFailWithError is called, if
         *                                           DidReceiveResponse has not been called, a response is automatically
         *                                           constructed and the current request is terminated.
         * @throws { BusinessError } 17100101 - The errorCode is either ARKWEB_NET_OK or outside the range of error codes
         *                                      in WebNetErrorList.
         * @throws { BusinessError } 17100021 - The resource handler is invalid.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        didFail(code: WebNetErrorList, completeIfNoResponse: boolean): void;
        /**
         * Notify that this request should be failed.
         *
         * @param { WebNetErrorList } code - Set response error code to intercept.
         * @param { boolean } completeIfNoResponse - If completeIfNoResponse is true, when DidFailWithError is called,
         *     if DidReceiveResponse has not been called, a response is automatically constructed and the current
         *     request is terminated.
         * @param { int } customErrorCode - The custom error code for this response, Web engine will pass the custom
         *     error code directly to the application through onErrorReceive.
         * @throws { BusinessError } 17100021 - The resource handler is invalid.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 26.0.1 static
         */
        didFail(code: WebNetErrorList, completeIfNoResponse: boolean, customErrorCode: int): void;
    }

    /**
     * This class is used to intercept requests for a specified scheme.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    class WebSchemeHandler {
        /**
         * Callback for handling the request.
         *
         * @param { function } callback - Callback of handling the request. If callback return false,
         *                                it means no interception.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        onRequestStart(
        callback: (request: WebSchemeHandlerRequest, handler: WebResourceHandler) => boolean): void;

        /**
         * Callback when the request is completed.
         *
         * @param { Callback<WebSchemeHandlerRequest> } callback - Callback of request is completed.
         * @throws { BusinessError } 401 - Invalid input parameter.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        onRequestStop(callback: Callback<WebSchemeHandlerRequest>): void;
    }

    /**
     * Enumerates the playback statuses of the player, which is an input parameter of the
     * [handleStatusChanged](docroot://reference/apis-arkweb/arkts-apis-webview-NativeMediaPlayerHandler.md#handlestatuschanged12)
     * API.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum PlaybackStatus {
        /**
         * Paused.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        PAUSED = 0,
        /**
         * Playing.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        PLAYING = 1
    }

    /**
     * Enumerates the network statuses of the player.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum NetworkState {
        /**
         * The player has not started downloading data.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        EMPTY = 0,
        /**
         * The player's network activity is idle. This could mean that the download of a media segment is complete, and
         * the player is waiting to start downloading the next segment.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        IDLE = 1,
        /**
         * The player is downloading media data.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        LOADING = 2,
        /**
         * A network error occurs.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        NETWORK_ERROR = 3
    }

    /**
     * Enumerates the cache states of the player.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum ReadyState {
        /**
         * There is no data cached.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        HAVE_NOTHING = 0,
        /**
         * Only media metadata is cached.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        HAVE_METADATA = 1,
        /**
         * Data up to the current playback position is cached.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        HAVE_CURRENT_DATA = 2,
        /**
         * Data beyond the current playback position is cached, but there might still be stutters during playback.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        HAVE_FUTURE_DATA = 3,
        /**
         * Sufficient data has been cached to ensure smooth playback.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        HAVE_ENOUGH_DATA = 4
    }

    /**
     * Enumerates the error types of the player.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum MediaError {
        /**
         * Network error.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        NETWORK_ERROR = 1,
        /**
         * Media format error.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        FORMAT_ERROR = 2,
        /**
         * Decoding error.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        DECODE_ERROR = 3
    }

  /**
   * NavigationThrottle callback action enumeration.
   *
   * @syscap SystemCapability.Web.Webview.Core
   * @stagemodelonly
   * @since 26.1.0 static
   */
  enum NavigationThrottleAction {
    /**
     *Allow navigation to continue. This action is used by default when the callback is not implemented or an invalid
     * value is returned.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    PROCEED = 0,

    /**
     * Cancel navigation. Use when navigation should be blocked.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    CANCEL = 1,
    /**
    :: Suspend decision-making. Navigation pauses until `proceed()` or `cancel()` is called on
     * {@link DeferThrottleCallback}.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    DEFER = 2
  }

  /**
   * Navigation information passed to the {@link NavigationThrottle} callback. Different fields are valid in different
   * callback phases:
   * - **willStartRequest**: url, isMainFrame, hasUserGesture, pageTransition, requestMethod, and isRendererInitiated
   * are valid.
   * - **willRedirectRequest**: url (redirect target), isMainFrame, hasUserGesture, isRedirect, pageTransition,
   * requestMethod and isRendererInitiated are valid.
   * - **willProcessResponse**: URL, isMainFrame, statusCode, mimeType, and contentDisposition are valid.
   * - **willFailRequest**: URL, isMainFrame, errorCode, and errorDescription are valid.
   *
   * @syscap SystemCapability.Web.Webview.Core
   * @stagemodelonly
   * @since 26.1.0 static
   */
  interface NavigationInfo {
    /**
     * URL of the navigation request.
     *
     * @group Navigation Request Information
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    url: string;

    /**
     * Whether to navigate the main frame.
     *
     * @group Navigation Request Information
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    isMainFrame: boolean;

    /**
     * Whether navigation is triggered by user gestures.
     *
     * @group Navigation Request Information
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    hasUserGesture: boolean;

    /**
     * Indicates whether redirection is performed on the server. This parameter is valid only in willRedirectRequest.
     *
     * @group Navigation Request Information
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    isRedirect: boolean;

    /**
     * Page redirection value, which is obtained by bitwise ORing the core type and modifier flag defined in
     * [PageTransition]{@link webview.PageTransition}.
     * The mask constants(`CORE_MASK`, `QUALATOR_MASK`, and `IS_REDIRECT_MASK`) can be used for disassembly. The value
     * must be an integer.
     *
     * @group Navigation Request Information
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    pageTransition: int;

    /**
     * HTTP method of the navigation request, such as `GET` and `POST`.
     * Valid for the first time in the willStartRequest phase; It may be updated in the willRedirectRequest phase(for
     * example, redirection may change the method). The subsequent phases remain the same.
     *
     * @group Navigation Request Information
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    requestMethod: string;

    /**
     * Whether navigation is initiated by the rendering process. `true` indicates that it is initiated by the rendering
     * process(such as clicking a link or redirecting a script).
     * `false` indicates that the request is initiated by a browser process (for example, through an API).
     * Valid for the first time in the willStartRequest phase; The subsequent phases remain the same.
     *
     * @group Navigation Request Information
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    isRendererInitiated: boolean;

    /**
     * HTTP status code of the response. The value ranges from 100 to 599. This parameter is valid only in
     * willProcessResponse.
     * The value must be an integer.
     *
     * @group Navigation Response Information
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    statusCode: int;

    /**
     * MIME(Multipurpose Internet Mail Extensions) type of the response. This parameter is valid only in
     * willProcessResponse.
     *
     * @group Navigation Response Information
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    mimeType: string;

    /**
     * Content-Disposition header of the response. This parameter is valid only in willProcessResponse.
     *
     * @group Navigation Response Information
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    contentDisposition: string;

    /**
     * Network error code. This parameter is valid only in willFailRequest. For details, see {@link WebNetErrorList}.
     *
     * @group Navigation Failure Information
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    errorCode: WebNetErrorList;

    /**
     * Error description. This parameter is valid only in willFailRequest.
     *
     * @group Navigation Failure Information
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    errorDescription: string;
  }

  /**
   * Provide asynchronous decision capabilities for {@link NavigationThrottle} callbacks that return DEFER.
   *
   * Navigation pauses when the NavigationThrottle callback returns {@link NavigationThrottleAction}.DEFER. Second of
   * NavigationThrottle callback method
   * The parameter is DeferThrottleCallback. Call `proceed()` to resume navigation, or call `cancel()` to cancel
   * navigation.
   *
   * @syscap SystemCapability.Web.Webview.Core
   * @stagemodelonly
   * @since 26.1.0 static
   */
  interface DeferThrottleCallback {
    /**
     *Resumes suspended navigation. Repeated calls, or after `cancel()`, are invalid.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    proceed(): void;

    /**
     * Unsuspended navigation. Repeated calls, or after `proceed()`, have no effect.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    cancel(): void;
  }

  /**
   * Interface to intercept navigation requests at multiple stages.
   *
   * Set the NavigationThrottle for the Web component through {@link WebviewController#setNavigationThrottle}. Each
   * callback receives one
   * {@link NavigationInfo} and a {@link DeferThrottleCallback}, and returns a {@link NavigationThrottleAction}.
   *
   * > **Description* *
   * >
   * > - When the callback is not implemented or an invalid value(for example, undefined) is returned, the default
   * > value PROCEED is used.
   * > - Navigation pauses when the callback returns to DEFER, resumes or cancels asynchronously using
   * > {@link DeferThrottleCallback}.
   *
   * @syscap SystemCapability.Web.Webview.Core
   * @stagemodelonly
   * @since 26.1.0 static
   */
  interface NavigationThrottle {
    /**
     * Called when the navigation request is about to start.
     *
     * @param { NavigationInfo } info - Navigation information.
     * @param { DeferThrottleCallback } callback - DeferThrottleCallback for asynchronous decision, used when DEFER
     *     is returned.
     * @returns { NavigationThrottleAction }The action to be performed.
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    willStartRequest(info: NavigationInfo, callback: DeferThrottleCallback): NavigationThrottleAction;

    /**
     * This interface is invoked when the navigation is redirected by the server.
     *
     * @param { NavigationInfo } info - Navigation information. The **url** field is the redirect target.
     * @param { DeferThrottleCallback } callback - DeferThrottleCallback for asynchronous decision, used when DEFER
     *     is returned.
     * @returns { NavigationThrottleAction }The action to be performed.
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    willRedirectRequest(info: NavigationInfo, callback: DeferThrottleCallback): NavigationThrottleAction;

    /**
     * This interface is invoked when a response from the navigation server is received.
     *
     * @param { NavigationInfo } info - Navigation information. **statusCode**, **mimeType**, and
     *     **contentDisposition** are valid.
     * @param { DeferThrottleCallback } callback - DeferThrottleCallback for asynchronous decision, used when DEFER
     *     is returned.
     * @returns { NavigationThrottleAction }The action to be performed.
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    willProcessResponse(info: NavigationInfo, callback: DeferThrottleCallback): NavigationThrottleAction;

    /**
     * Invoked when navigation fails.
     *
     * @param { NavigationInfo } info - Navigation information. **errorCode** and **errorDescription** are valid.
     * @param { DeferThrottleCallback } callback - DeferThrottleCallback for asynchronous decision, used when DEFER
     *     is returned.
     * @returns { NavigationThrottleAction }The action to be performed.
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    willFailRequest(info: NavigationInfo, callback: DeferThrottleCallback): NavigationThrottleAction;
  }

    /**
     * Implements a **NativeMediaPlayerHandler** object used as a parameter of the
     * [CreateNativeMediaPlayerCallback](docroot://reference/apis-arkweb/arkts-apis-webview-t.md#createnativemediaplayercallback12)
     * callback. The application uses this object to report the player status to the ArkWeb engine.
     *
     * > **NOTE**
     * >
     * > - The sample effect is subject to the actual device.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    interface NativeMediaPlayerHandler {
        /**
         * Called to notify the ArkWeb engine of the playback status of the player when the playback status changes.
         *
         * @param { PlaybackStatus } status - Player status.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        handleStatusChanged(status: PlaybackStatus): void;
        /**
         * Called to notify the ArkWeb engine of the volume of the player when the volume changes.
         *
         * @param { double } volume - Volume of the player. The value range is [0, 1.0].
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        handleVolumeChanged(volume: double): void;
        /**
         * Called to notify the ArkWeb engine of the muted status of the player when the muted status changes.
         *
         * @param { boolean } muted - Whether the player is muted.<br>The value **true** indicates that the player is
         *     muted, and **false** indicates the opposite.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        handleMutedChanged(muted: boolean): void;
        /**
         * Called to notify the ArkWeb engine of the playback rate of the player when the playback rate changes.
         *
         * @param { double } playbackRate - Playback rate. The value range is [0, +��).
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        handlePlaybackRateChanged(playbackRate: double): void;
        /**
         * Called to notify the ArkWeb engine of the total duration of the media.
         *
         * @param { double } duration - Total duration of the media.<br>Unit: second. Value range: [0,+��)
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        handleDurationChanged(duration: double): void;
        /**
         * Called to notify the ArkWeb engine of the playback progress when the playback progress changes.
         *
         * @param { double } currentPlayTime - Current progress.<br>Unit: second. Value range: [0, duration]
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        handleTimeUpdate(currentPlayTime: double): void;
        /**
         * Called to notify the ArkWeb engine of the buffer time when the buffer time changes.
         *
         * @param { double } bufferedEndTime - Duration of media data in the buffer.<br>Unit: second. Value range:
         *     [0, duration]
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        handleBufferedEndTimeChanged(bufferedEndTime: double): void;
        /**
         * Called to notify the ArkWeb engine that the media playback ends.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        handleEnded(): void;
        /**
         * Called to notify the ArkWeb engine of the network status of the player when the network status changes.
         *
         * @param { NetworkState } state - Network status of the player.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        handleNetworkStateChanged(state: NetworkState): void;
        /**
         * Called to notify the ArkWeb engine of the cache status of the player when the cache status changes.
         *
         * @param { ReadyState } state - Cache status of the player.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        handleReadyStateChanged(state: ReadyState): void;
        /**
         * Called to notify the ArkWeb engine of the full screen status of the player when the full screen status
         * changes.
         *
         * @param { boolean } fullscreen - Whether the player is in full screen.<br>The value **true** means that the
         *     player is in full screen, and **false** means the opposite.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        handleFullscreenChanged(fullscreen: boolean): void;
        /**
         * Called to notify the ArkWeb engine that the player enters the seek state.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        handleSeeking(): void;
        /**
         * Called to notify the ArkWeb engine that the seek operation is complete.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        handleSeekFinished(): void;
        /**
         * Called to notify the ArkWeb engine that an error occurs with the player.
         *
         * @param { MediaError } error - Error object type.
         * @param { string } errorMessage - Error message.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        handleError(error: MediaError, errorMessage: string): void;
        /**
         * Called to notify the ArkWeb engine of the video size of the player.
         *
         * @param { double } width - Video width, in pixels. Value range: [0,+��)
         * @param { double } height - Video height, in pixels. Value range: [0,+��)
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        handleVideoSizeChanged(width: double, height: double): void;
    }

    /**
     * Enumerates the suspension types of the player.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum SuspendType {
        /**
         * The page enters the BFCache.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        ENTER_BACK_FORWARD_CACHE = 0,
        /**
         * The page is displayed in the background.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        ENTER_BACKGROUND,
        /**
         * The page is automatically cleaned up by the system.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        AUTO_CLEANUP
    }

    /**
     * The function of reusme media play.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    type ResumePlayerFn = () => void;

    /**
     * The function of suspend media play.
     *
     * @param { SuspendType } type - The scenario for suspending the media player.
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    type SuspendPlayerFn = (type: SuspendType) => void;

    /**
     * The function of the rect of video tag has changed.
     *
     * @param { double } x - The x position of video tag in web component.
     * @param { double } y - The y position of video tag in web component.
     * @param { double } width - The width of video tag.
     * @param { double } height - The height of video tag.
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    type UpdateRectFn = (x: double, y: double, width: double, height: double) => void;

    /**
     * Implements a **CreateNativeMediaPlayerCallback** object to control the player created by the application for
     * taking over the web page media playback. This object is a return value type of the
     * [CreateNativeMediaPlayerCallback](docroot://reference/apis-arkweb/arkts-apis-webview-t.md#createnativemediaplayercallback12)
     * callback.
     *
     * > **NOTE**
     * >
     * > - The sample effect is subject to the actual device.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    interface NativeMediaPlayerBridge {
        /**
         * Updates the surface position information.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        updateRect: UpdateRectFn;
        /**
         * Plays this video.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 23 static
         */
        play: ZeroParamFn<void>;
        /**
         * Pauses playback.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 23 static
         */
        pause: ZeroParamFn<void>;
        /**
         * Seeks to a specific time point in the media.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        seek: OneParamFn<double>;
        /**
         * Sets the playback volume.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setVolume: OneParamFn<double>;
        /**
         * Sets the muted status.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setMuted: OneParamFn<boolean>;
        /**
         * Sets the playback rate.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setPlaybackRate: OneParamFn<double>;
        /**
         * Releases this player.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 23 static
         */
        release: ZeroParamFn<void>;
        /**
         * Enables the player to enter full screen mode.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 23 static
         */
        enterFullscreen: ZeroParamFn<void>;
        /**
         * Enables the player to exit full screen mode.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 23 static
         */
        exitFullscreen: ZeroParamFn<void>;
        /**
         * Resumes the player and its status information.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        resumePlayer?: ResumePlayerFn;
        /**
         * Suspends the player and save its status information.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        suspendPlayer?: SuspendPlayerFn;
    }

    /**
     * Enumerates the media types.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum MediaType {
        /**
         * Video.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        VIDEO = 0,
        /**
         * Audio.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        AUDIO = 1
    }

    /**
     * Enumerates the media source types.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum SourceType {
        /**
         * URL.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        URL = 0,
        /**
         * Blob.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        MSE = 1
    }

    /**
     * Implements a **MediaSourceInfo** object to provide the information about the media source.
     *
     * > **NOTE**
     * >
     * > - The sample effect is subject to the actual device.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    class MediaSourceInfo {
        /**
         * Type of the media source.
         *
         * Read-only: No
         *
         * Optional: No
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        type: SourceType;
        /**
         * Address of the media source.
         *
         * Read-only: No
         *
         * Optional: No
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        source: string;
        /**
         * Format of the media source, which may be empty. You need to determine the format by yourself.
         *
         * Read-only: No
         *
         * Optional: No
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        format: string;
    }

    /**
     * Defines a rectangle.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    interface RectEvent {
        /**
         * X-axis coordinate of the upper left corner of the rectangle.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        x: double;
        /**
         * Y-axis coordinate of the upper left corner of the rectangle.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        y: double;
        /**
         * Width of the rectangle.
         *
         * Unit: px.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        width: double;
        /**
         * Height of the rectangle.
         *
         * Unit: px.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        height: double;
    }

    /**
     * Implements a **NativeMediaPlayerSurfaceInfo** object to provide the surface information used for same-layer
     * rendering [when the application takes over the media playback of the web page]
     * (docroot://reference/apis-arkweb/arkts-basic-components-web-attributes.md#enablenativemediaplayer12).
     *
     * > **NOTE**
     * >
     * > - The sample effect is subject to the actual device.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    class NativeMediaPlayerSurfaceInfo {
        /**
         * Surface ID, which is the **psurfaceid** of the native image used for
         * rendering at the same layer.<br>For details, see
         * [NativeEmbedDataInfo]{@link ./@internal/component/ets/web:NativeEmbedDataInfo}.
         *
         * Read-only: No
         *
         * Optional: No
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        id: string;
        /**
         * Position information of the surface, used to specify the display position and size of the surface during same-
         * layer rendering.
         *
         * Read-only: No
         *
         * Optional: No
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        rect: RectEvent;
    }

    /**
     * Enumerates how the player preloads media data.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum Preload {
        /**
         * No media data is preloaded.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        NONE = 0,
        /**
         * Only the metadata of the media is preloaded.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        METADATA = 1,
        /**
         * A sufficient amount of media data is preloaded to ensure smooth playback
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        AUTO = 2
    }

    /**
     * Represents a **MediaInfo** object used as a parameter of the
     * [CreateNativeMediaPlayerCallback](docroot://reference/apis-arkweb/arkts-apis-webview-t.md#createnativemediaplayercallback12)
     * callback. The object contains information about media on the web page. The application may create, based on the
     * information, a player that takes over media playback of the web page.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    interface MediaInfo {
        /**
         * ID of **<video>** or **<audio>** on the web page.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        embedID: string,
        /**
         * Type of the media.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        mediaType: MediaType,
        /**
         * Source of the media. There may be multiple sources. The application needs to select a supported source to
         * play.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        mediaSrcList: MediaSourceInfo[],
        /**
         * Surface information used for same-layer rendering.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        surfaceInfo: NativeMediaPlayerSurfaceInfo,
        /**
         * Whether the **controls** attribute exists in **<video>** or **<audio>**.
         *
         * The value **true** means that the **controls** attribute exists in **<video>** or **<audio>**, and **false**
         * means the opposite.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        controlsShown: boolean,
        /**
         * Value of the **controlslist** attribute in **<video>** or **<audio>**.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        controlList: string[],
        /**
         * Whether to mute the player.
         *
         * The value **true** means to mute the player, and **false** means the opposite.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        muted: boolean,
        /**
         * URL of a poster.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        posterUrl: string,
        /**
         * Whether preloading is required.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        preload: Preload,
        /**
         * HTTP headers that need to be included in the player's request for media resources.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        headers: Record<string, string>,
        /**
         * Attributes in **<video>** or **<audio>**.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        attributes: Record<string, string>,
    }

    /**
     * Defines a **CreateNativeMediaPlayerCallback** object used as a parameter of the
     * [onCreateNativeMediaPlayer](docroot://reference/apis-arkweb/arkts-apis-webview-WebviewController.md#oncreatenativemediaplayer12)
     * callback. This object is used to create a player to take over media playback of the web page.
     *
     * @param { NativeMediaPlayerHandler } handler - Object used to report the player status to the ArkWeb engine.
     * @param { MediaInfo } mediaInfo - Information about the media on the web page.
     * @returns { NativeMediaPlayerBridge } Instance of the interface class between the player that takes over web media
     *     and the ArkWeb kernel.
     *     <br>The application needs to implement this interface class.
     *     <br> The ArkWeb engine uses an object of this interface class to control the player
     *     created by the application to take over web page media.
     *     <br>If the application returns **null**, the application does not take over the media playback,
     *     and the media will be played by the ArkWeb engine.
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    type CreateNativeMediaPlayerCallback =
        (handler: NativeMediaPlayerHandler, mediaInfo: MediaInfo) => NativeMediaPlayerBridge;

    /**
     * This class is used to set adblock config.
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    class AdsBlockManager {
        /**
         * set Ads Block ruleset file, containing easylist rules.
         * @param {string} rulesFile - absolute file path contains app customized ads block rules.
         * @param {boolean} replace - (@code true)replace internal rules;(@code false) add to internal rules.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @throws { BusinessError } 801 - Capability not supported.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static setAdsBlockRules(rulesFile: string, replace: boolean): void;

        /**
         * Add items to Ads Block Disallow list.
         * @param { Array<string> } domainSuffixes - list of domain suffix, if web page url matches someone in the list,
         * Ads Block will be disallowed for the web page.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @throws { BusinessError } 801 - Capability not supported.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static addAdsBlockDisallowedList(domainSuffixes: Array<string>): void;

        /**
         * Add items to Ads Block Allow list.
         * By default, ads block is allowed for all pages unless they are added to the
         * disallow list. The priority of allowlist is higher than the disallowlist. It is
         * used to re-enable ads block on the page that matches disallow list.
         * @param { Array<string> } domainSuffixes - list of domain suffix, if web page url matches someone in the list,
         * Ads Block will be allowed for the web page.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @throws { BusinessError } 801 - Capability not supported.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static addAdsBlockAllowedList(domainSuffixes: Array<string>): void;

        /**
         * remove items from Ads Block Disallowed list.
         * @param { Array<string> } domainSuffixes - list of domain suffix needed be removed from disallow list
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @throws { BusinessError } 801 - Capability not supported.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static removeAdsBlockDisallowedList(domainSuffixes: Array<string>): void;

        /**
         * remove items from Ads Block Allowed list.
         * @param { Array<string> } domainSuffixes - list of domain suffix needed be removed from allow list
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @throws { BusinessError } 801 - Capability not supported.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static removeAdsBlockAllowedList(domainSuffixes: Array<string>): void;

        /**
         * clear Ads Block Disallowed list.
         * @throws { BusinessError } 801 - Capability not supported.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static clearAdsBlockDisallowedList(): void;

        /**
         * clear Ads Block Allowed list.
         * @throws { BusinessError } 801 - Capability not supported.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static clearAdsBlockAllowedList(): void;
    }

    /**
     * This class is used to enable back forward cache supported features.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    class BackForwardCacheSupportedFeatures {
        /**
         * Whether cache the pages that use native embed.
         * Default is false;
         *
         * @type { boolean }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        nativeEmbed: boolean;

        /**
         * Whether cache the pages that use media take over.
         * Default is false;
         *
         * @type { boolean }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        mediaTakeOver: boolean;

        /**
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        constructor();
    }

    /**
     * This class is used to set back forward cache options.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    class BackForwardCacheOptions {
        /**
         * Set the maximum size of pages that can cache.
         * Default is 1, max is 50.
         *
         * @type { int }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        size: int;

        /**
         * Set the lifetime in seconds in the BackForwardCache.
         * The value should be an integer.Unit: seconds. Default is 600.
         *
         * @type { int }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        timeToLive: int;

        /**
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        constructor();
    }

    /**
     * Defines the PrefetchOptions class.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    class PrefetchOptions {

        /**
         * ‌Set prefetch page interval limit.
         * <p><strong>API Note</strong>:<br>
         * Unit: ms. Default 500ms (ensures only one successful prefetch within 500ms).
         * The interval throttles prefetch frequency to balance performance and resource usage.
         *
         * @type { int }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        minTimeBetweenPrefetchesMs: int;

        /**
         * Set whether to ignore Cache-Control: no-store‌.
         * <p><strong>API Note</strong>:<br>
         * This setting controls whether prefetch operations bypass the HTTP Cache-Control: no-store directive.
         * Important‌: Default behavior (false) aligns with HTTP security standards. Overriding (true) requires explicit risk
         * assessment for non-sensitive resources.
         *
         * @type { boolean }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        ignoreCacheControlNoStore: boolean;

        /**
         * Constructor for PrefetchOptions.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        constructor();
    }

    /**
     * Enum type supplied to {@link insertProxyRule} for indicating the scheme filter for proxy.
     * @enum { number }
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum ProxySchemeFilter {
        /**
         * This indicates all the schemes will use the proxy.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        MATCH_ALL_SCHEMES = 0,
        /**
         * This indicates only the HTTP requests will use the proxy.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        MATCH_HTTP = 1,
        /**
         * This indicates only the HTTPS requests will use the proxy.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        MATCH_HTTPS = 2,
    }

    /**
     * The ProxyConfig used by applyProxyOverride.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    class ProxyConfig {
        /**
         * Insert a bypass rule that indicates URLs that should skip the override proxy and connect the server directly instead.
         * These maybe URLs or IP addresses and wildcards are supported. e.g. " *.example.com" means that requests to
         * "https://www.example.com" and "http://test.example.com" will connect the server directly.
         *
         * @param { string } bypassRule - The bypass rule.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        insertBypassRule(bypassRule: string): void;

        /**
         * Insert a proxy rule that indicates URLs that match the schemeFilter will connect the server directly.
         *
         * @param { ProxySchemeFilter } schemeFilter - The scheme filter for this rule.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        insertDirectRule(schemeFilter?: ProxySchemeFilter): void;

        /**
         * Insert a proxy rule which indicates that requests matching the schemeFilter should use an override proxy, all requests will
         * use the proxy rule if schemeFilter is null.
         *
         * The format for proxy is [scheme://]host[:port]. Scheme is optional and must be HTTP, HTTPS, or SOCKS if present. Scheme defaults to HTTP.
         * Host is an IPv6 literal with brackets, an IPv4 literal or one or more labels seperated by a period. Port number is optional and defaults
         * to 80 for HTTP, 443 for HTTPS and 1080 for SOCKS.
         *
         * e.g. example.com host: example.com
         *      https://example.com  scheme: https  host: example.com
         *      example.com:8888     host: example.com  port: 8888
         *      https://example.com:8888  scheme:https  host: example.com  port:8888
         *      192.168.1.1  host: 192.168.1.1
         *      192.168.1.1:8888  host:192.168.1.1 port: 8888
         *      [10:20:30:40:50:60:70:80]
         *
         * @param { string } proxyRule - The proxy rule.
         * @param { ProxySchemeFilter } schemeFilter - The scheme filter for this rule.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        insertProxyRule(proxyRule: string, schemeFilter?: ProxySchemeFilter): void;

        /**
         * Hostnames without a period in them (and that are not IP literals) will skip the proxy and connect the server directly.
         * Examples: "abc", "local", "some-domain".
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        bypassHostnamesWithoutPeriod(): void;

        /**
         * By default, certain hostnames implicitly bypass the proxy if they are link-local IPs, or localhost addresses. For instance
         * hostnames matching any of (non-exhaustive list): localhost  *.localhost [::1] 127.0.0.1/8 169.254/16 [FE80::]/10
         * Call this function to override the default behavior and force localhost and link-local URLs to be sent through the proxy.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        clearImplicitRules(): void;

        /**
         * Reverse the bypass rules.
         *
         * If false all URLs will use proxy settings except URLs match the bypass rules.
         * If true only URLs in the bypass list will use proxy, and all other URLs will be connected to directly.
         *
         * @param { boolean } reverse - If reverse the bypass rule.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        enableReverseBypass(reverse: boolean): void;

        /**
         * Returns the bypass rules.
         *
         * @returns { Array<string> } The bypass rules.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getBypassRules(): Array<string>;

        /**
         * Returns the proxy rules.
         *
         * @returns { Array<ProxyRule> } The proxy rules.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getProxyRules(): Array<ProxyRule>;

        /**
         * Returns if reverse bypass rules.
         *
         * @returns { boolean } If reverse bypass enabled.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        isReverseBypassEnabled(): boolean;
    }

    /**
     * The ProxyRule used by insertProxyRule.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    class ProxyRule {
        /**
         * Returns the scheme filter used for this rule.
         *
         * @returns { ProxySchemeFilter } The scheme filter used for this rule.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getSchemeFilter(): ProxySchemeFilter;

        /**
         * Returns the proxy URL.
         *
         * @returns { string } The proxy URL.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        getUrl(): string;
    }

    /**
     * Enum type supplied to {@link SetWebDestroyMode} for indicating the web component destroy mode.
     * @enum { number }
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum WebDestroyMode {
        /**
         * The normal destroy mode, when the web component triggers destroy,
         * the resources will be released at the appropriate time.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        NORMAL_MODE = 0,

        /**
         * The fast destroy mode, when the web component triggers destroy, the resources will be immediately released.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        FAST_MODE = 1
    }

    /**
     * Indicates the site isolation mode of the application, default value depends on different devices type.
     * @enum {number}
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum SiteIsolationMode {
        /**
         * The partial site isolation mode
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        PARTIAL = 0,

        /**
         * The strict site isolation mode
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        STRICT = 1
    }

    /**
     * Enum type supplied to {@link setScrollbarMode} for indicating the web component scrollbar mode.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum ScrollbarMode {
        /**
         * The normal scrollbar mode, A scrollbar suspended above the content,
         * appearing when scrolling and automatically hiding when stationary.
         * Draw using layout viewport, which can be dragged and dropped.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        OVERLAY_LAYOUT_SCROLLBAR = 0,

        /**
         * The Resident scrollbar mode, Always display a fixed position scrollbar in the content area.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        FORCE_DISPLAY_SCROLLBAR = 1,

        /**
        * Overlay VisualViewport scrollbars: appear on scroll, hide when idle. Rendered via Visual Viewport, non-draggable.
        *
        * @syscap SystemCapability.Web.Webview.Core
        * @stagemodelonly
        * @since 26.0.0 static
        */
        OVERLAY_VISUAL_SCROLLBAR = 2
    }

    /**
     * The callback for proxy changed.
     *
     * @typedef { function }
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    type OnProxyConfigChangeCallback = () => void;

    /**
     * This class is used for set proxy for ArkWeb.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    class ProxyController {
        /**
         * Sets ProxyConfig which will be used by all Webs in the app. URLs that match patterns in the bypass list will connect the server directly.
         * Instead, the request will use the proxy specified by the config. Requests are not guaranteed to use the new proxy immediately; wait for
         * the listener before loading a page. This listener will be called on the UI thread.
         * Note: calling applyProxyOverride will cause any existing system wide setting to be ignored.
         *
         * @param { ProxyConfig } proxyConfig - The proxy config.
         * @param { OnProxyConfigChangeCallback } callback - Called when the proxy has been changed.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static applyProxyOverride(proxyConfig: ProxyConfig, callback: OnProxyConfigChangeCallback): void;

        /**
         * Remove the proxy config. Requests are not guaranteed to not use the proxy; Wait for the listener before loading a page. This listener
         * will be called on the UI thread.
         *
         * @param { OnProxyConfigChangeCallback } callback - Called when the proxy has been changed.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Incorrect parameter types.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static removeProxyOverride(callback: OnProxyConfigChangeCallback): void;
    }

    /**
     * Indicates whether to restrict cookies so that only requests sent back to the same site that
     * created them can carry them.
     *
     * @enum { number }
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum WebHttpCookieSameSitePolicy {
        /**
         * Cookies marked as Secure are allowed to be carried in cross-site requests.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        NONE = 0,

        /**
         * Allow specific cross-site requests to carry cookies.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        LAX = 1,

        /**
         * Prohibit cross-site requests from carrying cookies.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        STRICT = 2
    }

    /**
     * The form factors for User-Agent metadata.
     *
     * @enum { string }
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 24 static
     */
    enum UserAgentFormFactor {
        /**
         * Form factor option: Automotive.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 24 static
         */
        AUTOMOTIVE = 'Automotive',
        /**
         * Form factor option: Desktop.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 24 static
         */
        DESKTOP = 'Desktop',
        /**
         * Form factor option: Mobile.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 24 static
         */
        MOBILE = 'Mobile',
        /**
         * Form factor option: EInk.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 24 static
         */
        EINK = 'EInk',
        /**
         * Form factor option: Tablet.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 24 static
         */
        TABLET = 'Tablet',
        /**
         * Form factor option: Watch.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 24 static
         */
        WATCH = 'Watch',
        /**
         * Form factor option: XR.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 24 static
         */
        XR = 'XR'
    }

    /**
     * Class that holds brand name, major version and full version. Brand name and major version used to generated
     * User-Agent client hints sec-cu-ua. Brand name and full version used to generated user-agent client hint
     * sec-ch-ua-full-version-list.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 24 static
     */
    class UserAgentBrandVersion {
      /**
       * Sets the brand. Should not be blank.
       *
       * @param { string } brand - The brand.
       * @syscap SystemCapability.Web.Webview.Core
       * @stagemodelonly
       * @since 24 static
       */
      setBrand(brand: string): void;

      /**
       * Get the brand info.
       *
       * @returns { string } - Returns brand info of UserAgentBrandVersion.
       * @syscap SystemCapability.Web.Webview.Core
       * @stagemodelonly
       * @since 24 static
       */
      getBrand(): string;

      /**
       * Sets the major version. Should not be blank.
       *
       * @param { string } majorVersion - The major version.
       * @syscap SystemCapability.Web.Webview.Core
       * @stagemodelonly
       * @since 24 static
       */
      setMajorVersion(majorVersion: string): void;

      /**
       * Get the major version.
       *
       * @returns { string } - Returns major version of UserAgentBrandVersion.
       * @syscap SystemCapability.Web.Webview.Core
       * @stagemodelonly
       * @since 24 static
       */
      getMajorVersion(): string;

      /**
       * Sets the full version. Should not be blank.
       *
       * @param { string } fullVersion - The full version.
       * @syscap SystemCapability.Web.Webview.Core
       * @stagemodelonly
       * @since 24 static
       */
      setFullVersion(fullVersion: string): void;

      /**
       * Get the full version.
       *
       * @returns { string } - Returns full version of UserAgentBrandVersion.
       * @syscap SystemCapability.Web.Webview.Core
       * @stagemodelonly
       * @since 24 static
       */
      getFullVersion(): string;
    }

    /**
     * Holds User-Agent metadata information and uses to generate User-Agent client hints.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 24 static
     */
    class UserAgentMetadata {
      /**
       * Sets User-Agent metadata brands and their versions.
       *
       * <p><strong>API Note</strong>:<br>
       * The default value is an empty list which means the system default User-Agent metadata brands and versions will be
       * used to generate the User-Agent client hints.
       * </p>
       *
       * @param { Array<UserAgentBrandVersion> } brandVersionList - The brandVersionList is used to generate User-Agent
       *     client hints sec-ch-ua-full-version-list.
       * @syscap SystemCapability.Web.Webview.Core
       * @stagemodelonly
       * @since 24 static
       */
      setBrandVersionList(brandVersionList: Array<UserAgentBrandVersion>): void;

      /**
       * Returns the current list of UserAgentBrandVersion which are used to generate the User-Agent client hints
       * sec-ch-ua and sec-ch-ua-full-version-list.
       *
       * @returns { Array<UserAgentBrandVersion> } - Returns the current list of UserAgentBrandVersion.
       * @syscap SystemCapability.Web.Webview.Core
       * @stagemodelonly
       * @since 24 static
       */
      getBrandVersionList(): Array<UserAgentBrandVersion>;

      /**
       * Sets User-Agent metadata architecture.
       *
       * <p><strong>API Note</strong>:<br>
       * The default value is empty string which means the system default value will be used.
       * </p>
       *
       * @param { string } arch - The arch is used to generate User-Agent client hints sec-ch-ua-architecture.
       * @syscap SystemCapability.Web.Webview.Core
       * @stagemodelonly
       * @since 24 static
       */
      setArchitecture(arch: string): void;

      /**
       * Gets the value for sec-ch-ua-architecture.
       *
       * @returns { string } - Returns the value for sec-ch-ua-architecture.
       * @syscap SystemCapability.Web.Webview.Core
       * @stagemodelonly
       * @since 24 static
       */
      getArchitecture(): string;

      /**
       * Sets User-Agent metadata bitness default is "".
       *
       * @param { string } bitness - The bitness is used to generate User-Agent client hints sec-ch-ua-bitness.
       * @syscap SystemCapability.Web.Webview.Core
       * @stagemodelonly
       * @since 24 static
       */
      setBitness(bitness: string): void;

      /**
       * Gets the value for the sec-ch-ua-bitness.
       *
       * @returns { string } - Returns the value for the sec-ch-ua-bitness.
       * @syscap SystemCapability.Web.Webview.Core
       * @stagemodelonly
       * @since 24 static
       */
      getBitness(): string;

      /**
       * Sets User-Agent metadata form factors.
       *
       * <p><strong>API Note</strong>:<br>
       * The default value is empty list which means the system default value will be used.
       * Form factor value should be one or more of DESKTOP, AUTOMOTIVE, MOBILE, TABLET, XR, EINK, WATCH.
       * </p>
       *
       * @param { Array<UserAgentFormFactor> } formFactors - The formFactors is used to generate User-Agent client hints
       *     sec-ch-ua-form-factors.
       * @syscap SystemCapability.Web.Webview.Core
       * @stagemodelonly
       * @since 24 static
       */
      setFormFactors(formFactors: Array<UserAgentFormFactor>): void;

      /**
       * Gets the value for the sec-ch-ua-form-factors.
       *
       * @returns { Array<UserAgentFormFactor> } - Returns the form factors.
       * @syscap SystemCapability.Web.Webview.Core
       * @stagemodelonly
       * @since 24 static
       */
      getFormFactors(): Array<UserAgentFormFactor>;

      /**
       * Sets User-Agent metadata full version.
       *
       * <p><strong>API Note</strong>:<br>
       * The default value is empty string which means the system default value will be used.
       * </p>
       *
       * @param { string } fullVersion - The fullVersion is used to generate User-Agent client hints
       *     sec-ch-ua-full-version.
       * @syscap SystemCapability.Web.Webview.Core
       * @stagemodelonly
       * @since 24 static
       */
      setFullVersion(fullVersion: string): void;

      /**
       * Gets the value for the sec-ch-ua-full-version.
       *
       * @returns { string } - Returns the value for the sec-ch-ua-full-version.
       * @syscap SystemCapability.Web.Webview.Core
       * @stagemodelonly
       * @since 24 static
       */
      getFullVersion(): string;

      /**
       * Sets User-Agent metadata mobile, default is true.
       *
       * @param { boolean } isMobile - The isMobile is used to generate User-Agent client hints sec-ch-ua-mobile.
       * @syscap SystemCapability.Web.Webview.Core
       * @stagemodelonly
       * @since 24 static
       */
      setMobile(isMobile: boolean): void;

      /**
       * Gets the value for the sec-ch-ua-mobile.
       *
       * @returns { boolean } - Returns the value for the sec-ch-ua-mobile.
       * @syscap SystemCapability.Web.Webview.Core
       * @stagemodelonly
       * @since 24 static
       */
      getMobile(): boolean;

      /**
       * Sets User-Agent metadata model.
       *
       * <p><strong>API Note</strong>:<br>
       * The default value is empty string which means the system default value will be used.
       * </p>
       *
       * @param { string } model - The model is used to generate User-Agent client hints sec-ch-ua-model.
       * @syscap SystemCapability.Web.Webview.Core
       * @stagemodelonly
       * @since 24 static
       */
      setModel(model: string): void;

      /**
       * Gets the value for the sec-ch-ua-model.
       *
       * @returns { string } - Returns the value for the sec-ch-ua-model.
       * @syscap SystemCapability.Web.Webview.Core
       * @stagemodelonly
       * @since 24 static
       */
      getModel(): string;

      /**
       * Sets User-Agent metadata platform.
       *
       * <p><strong>API Note</strong>:<br>
       * The default value is empty string which means the system default value will be used.
       * </p>
       *
       * @param { string } platform - The platform is used to generate User-Agent client hints sec-ch-ua-platform.
       * @syscap SystemCapability.Web.Webview.Core
       * @stagemodelonly
       * @since 24 static
       */
      setPlatform(platform: string): void;

      /**
       * Gets the value for the sec-ch-ua-platform.
       *
       * @returns { string } - Returns the value for the sec-ch-ua-platform.
       * @syscap SystemCapability.Web.Webview.Core
       * @stagemodelonly
       * @since 24 static
       */
      getPlatform(): string;

      /**
       * Sets User-Agent metadata platform version.
       *
       * <p><strong>API Note</strong>:<br>
       * The default value is empty string which means the system default value will be used.
       * </p>
       *
       * @param { string } platformVersion - The platformVersion is used to generate User-Agent client hints
       *     sec-ch-ua-platform-version.
       * @syscap SystemCapability.Web.Webview.Core
       * @stagemodelonly
       * @since 24 static
       */
      setPlatformVersion(platformVersion: string): void;

      /**
       * Gets the value for the sec-ch-ua-platform-version.
       *
       * @returns { string } - Returns the value for the sec-ch-ua-platform-version.
       * @syscap SystemCapability.Web.Webview.Core
       * @stagemodelonly
       * @since 24 static
       */
      getPlatformVersion(): string;

      /**
       * Sets User-Agent metadata wow64, default is false.
       *
       * @param { boolean } isWow64 - The wow64 is used to generate User-Agent client hints sec-ch-ua-wow64.
       * @syscap SystemCapability.Web.Webview.Core
       * @stagemodelonly
       * @since 24 static
       */
      setWow64(isWow64: boolean): void;

      /**
       * Gets the value for the sec-ch-ua-wow64.
       *
       * @returns { boolean } - Returns the value for the sec-ch-ua-wow64.
       * @syscap SystemCapability.Web.Webview.Core
       * @stagemodelonly
       * @since 24 static
       */
      getWow64(): boolean;
    }

    /**
     * Defines the Web's HTTPCookie.
     * <p><strong>API Note</strong>:<br>
     * The maximum length allowed for each attribute value in a cookie string is 1024.
     * </p>
     *
     * @typedef WebHttpCookie
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    interface WebHttpCookie {
        /**
         * Gets the cookie's samesite policy.
         *
         * @type { WebHttpCookieSameSitePolicy } The samesite policy.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        samesitePolicy: WebHttpCookieSameSitePolicy;

        /**
         * Gets the cookie's expiration date.
         *
         * @type { string } The cookie's expiration date.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        expiresDate: string;

        /**
         * Gets the cookie's name.
         *
         * @type { string } The cookie's name.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        name: string;

        /**
         * Gets if the cookie is session cookie.
         *
         * @type { boolean } True if the cookie is session cookie.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        isSessionCookie: boolean;

        /**
         * Gets the cookie's value.
         *
         * @type { string } The cookie's value.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        value: string;

        /**
         * Gets the cookie's path.
         *
         * @type { string } The cookie's path.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        path: string;

        /**
         * Gets whether the current cookie is marked as HttpOnly.
         *
         * @type { boolean } True if the cookie is marked as HttpOnly.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        isHttpOnly: boolean;

        /**
         * Gets whether the current cookie is marked as Secure.
         *
         * @type { boolean } True if the cookie is secure.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        isSecure: boolean;

        /**
         * Gets the domain of the cookie.
         *
         * @type { string } The cookie's domain.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        domain: string;
    }

    /**
     * The function with zero parameter.
     *
     * @returns { V } The return value.
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    type ZeroParamFn<V=void> = () => V;

    /**
     * The function with one parameter.
     *
     * @param { T } param - the first param.
     * @returns { V } The return value.
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    type OneParamFn<T,V=void> = (param: T) => V;

    /**
     * Hardware device type supported by the device permission. A specific device is identified by WebDeviceIdentifier.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    enum WebHardwareType {
        /**
         * USB device type.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        USB = 0,

        /**
         * Serial port device type.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        SERIAL = 1,

        /**
         * Human Interface Device type.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        HID = 2,

        /**
         * Bluetooth device type.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        BLUETOOTH = 3
    }

    /**
     * Device access protection policy.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    enum WebDeviceGuardPolicy {
        /**
         * Ask the user for comments on each device access request.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        ASK = 0,

        /**
         * Block device access without asking the user for advice.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        BLOCK = 1,

        /**
         * When configuring a website policy, follow the global policy in real time. Configuring a global policy is
         * equivalent to configuring an Ask policy.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        DEFAULT = 2
    }

    /**
     * Update the device list authorized by the device.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    enum WebDeviceListUpdateAction {
        /**
         * Add the new device to the device authorization list.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        ADD = 0,

        /**
         * Deletes a device from the device authorization list.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        REMOVE = 1
    }

    /**
     * Enumerates the sources that trigger the website configuration query.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    enum WebSiteSource {
        /**
         * The query is triggered by a web page navigation.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        WEB_PAGE = 1,

        /**
         * The query is triggered by a ServiceWorker request.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        SERVICE_WORKER = 2,

        /**
         * The query is triggered by a download request.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        DOWNLOAD = 3,

        /**
         * The query is triggered by an extension.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        EXTENSIONS = 4,

        /**
         * The query is triggered by another source.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        OTHER = 5
    }

    /**
     * Represents the parameters passed to the website configuration query callback registered by
     * {@link WebviewController#setWebSiteConfigCallback} or
     * {@link WebviewController#setGlobalWebSiteConfigCallback}.
     *
     * The `url` and `source` fields are always present. The optional fields are populated only
     * when the instance-level callback is invoked; they are not provided when the static global
     * callback is invoked.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    interface WebSiteConfigParams {
        /**
         * Complete request URL.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        url: string;

        /**
         * Source that triggers the website configuration query. See {@link WebSiteSource}.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        source: WebSiteSource;

        /**
         * Whether the navigation is for the main frame. The value true means main frame and
         * false means subframe. This field is optional and is set only when the instance-level
         * callback is invoked.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        isMainFrame?: boolean;

        /**
         * Top-level frame URL. For main-frame navigations, this is the same as `url`; for
         * subframe navigations, this is the URL of the top-level page that contains the subframe.
         * This field is optional and is set only when the instance-level callback is invoked.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        topFrameUrl?: string;

        /**
         * Redirect chain. Each element is a URL string. This field is optional and is set only
         * when the instance-level callback is invoked.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        redirectChain?: Array<string>;

        /**
         * Source page URL (referrer). This field is optional and is set only when the
         * instance-level callback is invoked.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        referrer?: string;

        /**
         * Page transition value, formed by OR'ing a core type with qualifier flags defined in
         * {@link PageTransition}. Use the mask constants (`CORE_MASK`, `QUALIFIER_MASK`,
         * `IS_REDIRECT_MASK`) to decompose it. This field is optional and is set only when the
         * instance-level callback is invoked.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        pageTransition?: int;
    }

    /**
     * Represents the result returned by the
     * {@link WebviewController#setWebSiteConfigCallback} callback.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    interface WebSiteConfigResult {
        /**
         * Complete User-Agent string. An empty string indicates that the ArkWeb default User-Agent is used.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        userAgent: string;

        /**
         * Viewport width, in px. The value 0 indicates that the default viewport width is used.
         * The value range is [0, +∞), where 0 means using the default viewport width.
         * Unit: px. The value should be an integer.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        viewportWidth: int;
    }

    /**
     * Enumerates the page transition types. The `PageTransition` value consists of two parts:
     *
     * **Core type** (low byte, values 0–10): Represents the primary navigation cause, such as
     * {@link LINK}, {@link TYPED}, {@link FORM_SUBMIT}, {@link RELOAD}, {@link AUTO_SUBFRAME}, etc.
     * Each navigation has exactly one core type.
     *
     * **Qualifier flags** (high bits): Represent additional navigation characteristics, such as
     * {@link FORWARD_BACK} (back/forward navigation), {@link FROM_API} (API-triggered),
     * {@link CLIENT_REDIRECT} (JavaScript/meta redirect), {@link SERVER_REDIRECT} (HTTP redirect), etc.
     * A navigation can have zero or more qualifier flags.
     *
     * A combined transition value is formed by OR'ing a core type with qualifier flags. Use the mask
     * constants to decompose it: `CORE_MASK` extracts the core type, `QUALIFIER_MASK` extracts the
     * qualifier flags, and `IS_REDIRECT_MASK` checks whether the navigation involves a redirect.
     *
     * For example, `TYPED | FROM_ADDRESS_BAR` produces a combined value of `0x02000001`.
     * Use `combined & CORE_MASK` (result: `0x01`) to extract the core type `TYPED`;
     * use `combined & QUALIFIER_MASK` (result: `0x02000000`) to extract the qualifier `FROM_ADDRESS_BAR`;
     * use `(combined & FROM_ADDRESS_BAR) !== 0` to check whether the navigation was triggered from the address bar;
     * use `(combined & IS_REDIRECT_MASK) !== 0` to check whether the navigation involves a redirect.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    enum PageTransition {
        /**
         * The user navigated to this page by clicking a link on another page.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        LINK = 0,

        /**
         * The user navigated to this page by typing the address in the URL bar.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        TYPED = 1,

        /**
         * This value indicates a subframe navigation. It refers to content automatically loaded in a non-toplevel frame.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        AUTO_SUBFRAME = 3,

        /**
         * The user explicitly requested a subframe navigation that generates new navigation entries in the back/forward list.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        MANUAL_SUBFRAME = 4,

        /**
         * This value indicates a toplevel navigation. It refers to content automatically loaded in a toplevel frame.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        AUTO_TOPLEVEL = 6,

        /**
         * The user filled out values in a form and submitted it.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        FORM_SUBMIT = 7,

        /**
         * The user reloaded the page, either by pressing the reload button or by pressing Enter in the address bar.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        RELOAD = 8,

        /**
         * Mask to extract the core page transition type from a combined transition value.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        CORE_MASK = 0xFF,

        /**
         * The user used the Forward or Back button to navigate among browsing history.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        FORWARD_BACK = 0x01000000,

        /**
         * The user used the address bar to trigger this navigation.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        FROM_ADDRESS_BAR = 0x02000000,

        /**
         * The transition originated from an external application.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        FROM_API = 0x08000000,

        /**
         * The beginning of a navigation chain.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        CHAIN_START = 0x10000000,

        /**
         * The last transition in a redirect chain.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        CHAIN_END = 0x20000000,

        /**
         * Redirects caused by JavaScript or a meta refresh tag on the page.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        CLIENT_REDIRECT = 0x40000000,

        /**
         * Redirection sent by the server via HTTP header.
         * The value is 0x80000000 in hexadecimal notation. The value is expressed in signed decimal notation because it
         * exceeds the maximum value of int32.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        SERVER_REDIRECT = -2147483648,

        /**
         * Mask, which is used to determine whether a redirection is a redirection(client or server). The combined jump
         * value is bitwise ANDed with, and the result is a non-zero result indicating that the navigation contains
         * redirection.
         * The mask is obtained by the bitwise OR of {@link CLIENT_REDIRECT} | {@link SERVER_REDIRECT}.
         * The value is 0xC0000000 in hexadecimal notation. The value is expressed in signed decimal notation because it
         * exceeds the maximum value of int32.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        IS_REDIRECT_MASK = -1073741824,

        /**
         * mask used to extract the modifier flag bits from the combined jump value.
         * The value is 0xFFFFFF00 in hexadecimal notation. The value is expressed in signed decimal notation because it
         * exceeds the maximum value of int32.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        QUALIFIER_MASK = -256
    }

    /**
     * Represents the callback triggered by
     * {@link WebviewController#setWebSiteConfigCallback} or
     * {@link WebviewController#setGlobalWebSiteConfigCallback} to obtain the website configuration.
     * When invoked by the instance-level callback, all optional fields of
     * {@link WebSiteConfigParams} are populated; when invoked by the static global callback, only
     * `url` and `source` are populated.
     *
     * @param { WebSiteConfigParams } params - Website configuration parameters, including the
     *     request URL and the source that triggers the query. Optional fields are populated only
     *     when the instance-level callback is invoked.
     * @returns { WebSiteConfigResult } Website configuration result.
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    type OnQueryWebSiteConfigCallback =
        (params: WebSiteConfigParams) => WebSiteConfigResult;

    /**
     * Basic information about device authorization.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    interface WebDevicePermissionRequestInfo {
        /**
         * Hardware device type authorized by the device.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        hardwareType: WebHardwareType;

        /**
         * Top-level website that triggers device authorization. Complies with RFC 6454. The maximum length is 512
         * characters.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        origin: string;

        /**
         * Indicates whether the device authorization is from traceless mode.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        incognito: boolean;
    }

    /**
     * Indicates a specific hardware device. Its type is one of WebHardwareType. Forged app identifiers cannot match
     * real devices, and related operations will be ignored.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    interface WebDeviceIdentifier {
        /**
         * Indicates the vendor ID of a device. It should be copied from the identity provided by ArkWeb and should not
         * be forged. The value must be an integer ranging from 0 to 65535.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        vendorId: int;

        /**
         * Device product ID. It should be copied from the identity provided by ArkWeb and should not be forged. The
         * value must be an integer ranging from 0 to 65535.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        productId: int;

        /**
         * Anonymized identifier of a device. It should be copied from the identity provided by ArkWeb and should not be
         * forged. The value contains a maximum of 256 characters.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        deviceKey: string;

        /**
         * Indicates the device name, which is reported by the device. It should be copied from the identity provided by
         * ArkWeb and should not be forged. The value contains a maximum of 256 characters.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        deviceName: string;
    }

    /**
     * Indicates the event data when the device permission is revoked.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    interface WebDevicePermissionRevokeEvent {
        /**
         * Hardware device type.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        hardwareType: WebHardwareType;

        /**
         * Website whose permission is revoked. The maximum length is 512 characters.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        origin: string;

        /**
         * ID of the device whose permission is revoked.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        device: WebDeviceIdentifier;

        /**
         * Whether it is in traceless mode.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        incognito: boolean;
    }

    /**
     * Data for the device list update event during the device authorization display.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    interface WebDeviceListUpdateEvent {
        /**
         * Unique request ID that matches the device authorization. The value contains a maximum of 64 characters.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        requestId: string;

        /**
         * Update Type.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        action: WebDeviceListUpdateAction;

        /**
         * Incremental device list. The maximum length of the array is 256.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        devices: Array<WebDeviceIdentifier>;
    }

    /**
     * Query object used to obtain the complete device permission configuration.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    interface WebDevicePermissionQuery {
        /**
         * Provides complete device permission configuration, which overwrites the existing configuration. If the
         * hardware type is not displayed, it is regarded as unauthorized and the protection policy uses the default
         * value ASK. The same hardware type can be used only once. If the hardware type is repeated, only the first
         * hardware type is used. If config is an empty array, all permissions are cleared. This parameter is mutually
         * exclusive with cancel. The first invoking is the final decision. After the invoking, the query ends and the
         * next invoking is ignored.
         *
         * @param { Array<WebDevicePermissionConfig> } config - Complete device permission configuration.
         *     <br>The maximum length of the array is the enumerated number of WebHardwareTypes.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        reply(config: Array<WebDevicePermissionConfig>): void;

        /**
         * Cancel the configuration query. ArkWeb retains the current configuration. In the first query, the value is no
         * authorization. The default value of the defense policy is ASK. The first invoking is the final decision,
         * which is mutually exclusive with reply. After the invoking, the query ends and the next invoking is ignored.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        cancel(): void;
    }

    /**
     * Complete device permission configuration for a single hardware type.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    interface WebDevicePermissionConfig {
        /**
         * Hardware device type. The same hardware type can be used only once. If the enumerated value is invalid, this
         * configuration item is ignored.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        hardwareType: WebHardwareType;

        /**
         * List of authorization records of the hardware type. The maximum length is 1024 characters. Constructed by the
         * application in reply(); The device field should be copied from the identity provided by ArkWeb and should not
         * be falsified. Each record indicates the authorization relationship between a website and a device. There is a
         * many-to-many relationship between a website and a device.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        permissionList: Array<WebDevicePermissionItem>;

        /**
         * Protection policy configuration of the hardware type.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        guard: WebDeviceGuardConfig;
    }

    /**
     * A device authorization record indicates the authorization relationship between a website and a device.
     * Constructed by the application in reply(); The device field should be copied from the identity provided by ArkWeb
     * and should not be falsified. Many-to-many relationship between websites and devices: A device can be authorized
     * to multiple websites, and a website can access multiple devices.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    interface WebDevicePermissionItem {
        /**
         * Indicates the vendor ID of a device. It should be copied from the identity provided by ArkWeb and should not
         * be forged. The record is ignored when it is out of range. The value must be an integer ranging from 0 to
         * 65535.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        vendorId: int;

        /**
         * Device product ID. It should be copied from the identity provided by ArkWeb and should not be forged. The
         * record is ignored when it is out of range. The value must be an integer ranging from 0 to 65535.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        productId: int;

        /**
         * Anonymized identifier of a device. It should be copied from the identity provided by ArkWeb and should not be
         * forged. The value contains a maximum of 256 characters. If the record is too long, the record is ignored.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        deviceKey: string;

        /**
         * Authorized website. The value must comply with RFC 6454 and contains a maximum of 512 characters. If the
         * record is invalid or too long, the record is ignored.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        origin: string;

        /**
         * Whether it is in traceless mode. Default value: false.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        incognito?: boolean;
    }

    /**
     * Protection policy configuration for a single hardware type.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    interface WebDeviceGuardConfig {
        /**
         * Indicates the global protection policy. Only Ask or Block can be selected. When the default value is
         * obtained, the value of this parameter is as follows:
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        globalPolicy: WebDeviceGuardPolicy;

        /**
         * List of website-level coverage policies. The value contains a maximum of 256 characters. The same origin can
         * appear only once. Only the first one is used when repeating.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        sitePolicies: Array<WebDeviceSiteGuardPolicy>;
    }

    /**
     * Website-level protection policy.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    interface WebDeviceSiteGuardPolicy {
        /**
         * Website. The value must comply with RFC 6454 and contains a maximum of 512 characters. If the policy is
         * invalid or the length exceeds the upper limit, the policy is ignored.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        origin: string;

        /**
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        policy: WebDeviceGuardPolicy;

        /**
         * Whether it is in traceless mode. Default value: false.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        incognito?: boolean;
    }

    /**
     * Represents device authorization from ArkWeb. The application can invoke the method on this object to submit the
     * user selection result.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    interface WebDevicePermissionRequest {
        /**
         * This interface is used to obtain basic information about device authorization.
         *
         * @returns { WebDevicePermissionRequestInfo } Basic information about device authorization.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        getRequestInfo(): WebDevicePermissionRequestInfo;

        /**
         * Gets the unique request ID, used to match subsequent device list updates.
         *
         * @returns { string } Unique request identifier.
         *     <br>The maximum length is 64 characters.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        getRequestId(): string;

        /**
         * This interface is used to obtain the list of available devices.
         *
         * @returns { Array<WebDeviceIdentifier> } List of devices that can be authorized.
         *     <br>The maximum length of the array is 256. An empty array is returned when there is no device.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        getDeviceList(): Array<WebDeviceIdentifier>;

        /**
         * Select a device for authorization. This interface and cancel are mutually exclusive and can be invoked only
         * once.
         *
         * @param { WebDeviceIdentifier } device - The device selected by the user.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        select(device: WebDeviceIdentifier): void;

        /**
         * Cancel device authorization. This interface is mutually exclusive with select and can be invoked only once.
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        cancel(): void;
    }

    /**
     * Web device permission delegation class, which is used to process device permission interaction between ArkWeb and
     * applications. The delegation method is executed synchronously in the UI thread. The application must respond in
     * time. Do not perform time-consuming operations.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    class WebDevicePermissionDelegate {
        /**
         * This interface is invoked when the ArkWeb needs to obtain the complete device permission configuration.
         *
         * @param { Callback<WebDevicePermissionQuery> } query - Indicates the device permission configuration to be
         *     queried.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        onQueryDevicePermission(query: Callback<WebDevicePermissionQuery>): void;

        /**
         * This interface is invoked by the ArkWeb when the device permission needs to be revoked.
         *
         * @param { Callback<WebDevicePermissionRevokeEvent> } event - Permission revocation event.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        onDevicePermissionRevoke(event: Callback<WebDevicePermissionRevokeEvent>): void;

        /**
         * This API is invoked when the ArkWeb requests the user to authorize the device.
         *
         * @param { Callback<WebDevicePermissionRequest> } request - This time, the device is authorized.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        onDeviceSelect(request: Callback<WebDevicePermissionRequest>): void;

        /**
         * This interface is invoked by the ArkWeb when the device list needs to be updated.
         *
         * @param { Callback<WebDeviceListUpdateEvent> } event - Indicates the device list update event.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        onDeviceListUpdate(event: Callback<WebDeviceListUpdateEvent>): void;
    }

}

export default webview;
