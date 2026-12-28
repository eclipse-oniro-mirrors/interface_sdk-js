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
  * @file WebView控制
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
  * WebView模块是HarmonyOS ArkWeb框架提供的Web控制能力模块，用于在应用侧对Web组件的行为进行编程式控制。
  * 该模块不涉及网页的显示渲染（显示能力由Web组件提供），而是聚焦于Web组件运行
  * 过程中的控制逻辑，包括页面加载与导航、JavaScript脚本执行与双向消息通信、Cookie管理、数据库管理、
  * Web组件存储操作、下载任务管理、网络请求拦截与自定义响应、代理配置、地理位置权限管理、广告过滤、
  * 前进后退缓存、媒体播放托管、PDF生成等能力。
  *
  * 开发者在使用Web组件展示网页内容时，如需在应用侧对网页行为进行干预、监听或扩展（例如：向网页发送
  * 消息、拦截特定Scheme请求并返回本地资源、管理下载流程、配置代理、控制缓存策略等），应通过本模块
  * 提供的Controller和各类Manager/Delegate来实现。
  *
  * 网页显示的能力请参考[组件描述]{@link @global:Web}。
  *
  * <!--RP1--><!--RP1End-->
  *
  * > **说明：**
  * >
  * > - 本模块首批接口从API version 9开始支持。后续版本如有新增内容，则采用上角标单独标记该内容的起始版本。
  * >
  * > - 示例效果请以真机运行为准。
  * >
  * > - 本模块中的静态方法必须在用户界面（UI）线程上调用，否则可能导致异常。
  * >
  * > - 本模块同时支持ArkTS-Dyn、ArkTS-Sta。
  *
  * ## 需要权限
  *
  * 访问在线网页时需添加网络权限：ohos.permission.INTERNET，具体申请方式请参考[声明权限](docroot://security/AccessToken/declare-permissions.md)。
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
     * ArkWeb内核版本，请参考
     * [M114内核在OpenHarmony 6.0系统上的适配指导](https://gitcode.com/openharmony-tpc/chromium_src/blob/master/web/ReleaseNote/CompatibleWithLegacyWebEngine_6.0.md)
     * ，
     * [M132内核在OpenHarmony 7.0系统上的适配指导](https://gitcode.com/openharmony-tpc/chromium_src/blob/master/web/ReleaseNote/CompatibleWithLegacyWebEngine_7.0.md)
     * 。
     *
   * @syscap SystemCapability.Web.Webview.Core
   * @since 23 static
   */
  enum ArkWebEngineVersion {
    /**
         * 系统默认内核，OpenHarmony 6.0版本默认为M132，OpenHarmony 7.0版本默认为M144。
         *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    SYSTEM_DEFAULT = 0,
    /**
         * OpenHarmony 6.0版本的遗留内核。开发者可选择此遗留内核，若系统版本上不存在此内核则设置无效。
         *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    M114 = 1,
    /**
         * OpenHarmony 6.0版本的常青内核（OpenHarmony 7.0版本的遗留内核），M132为OpenHarmony 6.0版本的默认内核。若系统版本上不存在此内核则设置无效。
         *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    M132 = 2,
    /**
         * OpenHarmony 7.0版本的常青内核，M144为OpenHarmony 7.0版本的默认内核。若系统版本上不存在此内核则设置无效。
         *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 26.0.0 static
     */
    M144 = 3,
    /**
         * 常青内核，系统的最新内核。开发者可选择在每个系统版本上都使用最新的内核，OpenHarmony开发套件（基于API 23）及之后所有系统版本都生效。
         *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    ARKWEB_EVERGREEN = 99999
    }

    /**
     * 当前网页的播控状态。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum MediaPlaybackState {
        /**
         * 页面无音视频启播。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        NONE = 0,
        /**
         * 页面音视频播放中。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        PLAYING = 1,
        /**
         * 页面音视频暂停。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        PAUSED = 2,
        /**
         * 页面音视频停止。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        STOPPED = 3
    }

    /**
     * The memory pressure level that can be set.
     * @enum {number}
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum PressureLevel {
        /**
         * Modules are advised to free buffers that are cheap to re-allocate and not immediately needed.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        MEMORY_PRESSURE_LEVEL_MODERATE = 1,

        /**
         * At this level, modules are advised to free all possible memory.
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
     * Number of the width.
     *
     * @type { double }
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    width: double;
    /**
     * Number of the height.
     *
     * @type { double }
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    height: double;
    /**
     * Number of the marginTop.
     *
     * @type { double }
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    marginTop: double;
    /**
     * Number of the marginBottom.
     *
     * @type { double }
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    marginBottom: double;
    /**
     * Number of the marginRight.
     *
     * @type { double }
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    marginRight: double;
    /**
     * Number of the marginLeft.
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
     * Provides basic information of web storage.
     *
     * @typedef WebStorageOrigin
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    interface WebStorageOrigin {
        /**
         * Url source.
         *
         * @type { string }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        origin: string;
        /**
         * Specify the amount of storage for the source. Unit: byte.
         *
         * @type { double }
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        usage: double;
        /**
         * the callback of getOriginUsage. Unit: byte.
         *
         * @type { double }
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
     * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
     *     1. Mandatory parameters are left unspecified.
     *     2. Incorrect parameter types.
     *     3. Parameter verification failed.
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    function once(type: string, callback: Callback<void>): void;

    /**
     * Implements a WebStorage object to manage the Web SQL database and HTML5 Web Storage APIs.
     * All Web components in an application share a WebStorage object.
     *
     * <p><strong>API Note</strong>:<br>
     * You must load the Web component before calling the APIs in WebStorage.
     * </p>
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    class WebStorage {
        /**
         * Deletes all data in the Web SQL Database.
         *
         * @param { boolean } incognito - Whether to delete all data in the Web SQL Database in incognito mode.
         *                                {@code true} means to delete all data in the Web SQL Database in incognito mode;
         *                                {@code false} means to delete all data in the Web SQL Database in normal non-incognito mode.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static deleteAllData(incognito?: boolean): void;

        /**
         * Deletes all data in the specified origin.
         *
         * @param { string } origin - Index of the origin, which is obtained through {@link getOrigins}.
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
         * Obtains information about all origins that are currently using the Web SQL Database.
         * This API uses a promise to return the result.
         *
         * @returns { Promise<Array<WebStorageOrigin>> } - Promise used to return the information about the origins.
         *                                                 For details, see {@link WebStorageOrigin}.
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
         * Obtains information about all origins that are currently using the Web SQL Database.
         * This API uses an asynchronous callback to return the result.
         *
         * @param { AsyncCallback<Array<WebStorageOrigin>> } callback - Callback used to return the information about the
         *                                                              origins. For details, see {@link WebStorageOrigin}.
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
         * Get the web storage quota with the origin.
         * @param { string } origin -  The origin which to be inquired.
         * @param { AsyncCallback<double> } callback - the callback of getOriginQuota.
         * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
         *     <br>1. Mandatory parameters are left unspecified.
         *     <br>2. Incorrect parameter types.
         *     <br>3. Parameter verification failed.
         * @throws { BusinessError } 17100011 - Invalid origin.
         * @static
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static getOriginQuota(origin: string, callback: AsyncCallback<double>): void;

        /**
         * Get the web amount of storage with the origin.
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
        static getOriginUsage(origin: string): Promise<double>;

        /**
         * Get the web amount of storage with the origin.
         * @param { string } origin -  The origin which to be inquired.
         * @param { AsyncCallback<double> } callback - the callback of getOriginUsage.
         * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
         *     <br>1. Mandatory parameters are left unspecified.
         *     <br>2. Incorrect parameter types.
         *     <br>3. Parameter verification failed.
         * @throws { BusinessError } 17100011 - Invalid origin.
         * @static
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        static getOriginUsage(origin: string, callback: AsyncCallback<double>): void;
    }

    /**
     * Implements a WebDataBase object.
     *
     * <p><strong>API Note</strong>:<br>
     * You must load the Web component before calling the APIs in WebDataBase.
     * </p>
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    class WebDataBase {
        /**
         * Get whether instances holds any http authentication credentials.
         * @returns { boolean } true if instances saved any http authentication credentials otherwise false.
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
         * Get http authentication credentials.
         * @param { string } host - The host to which the credentials apply.
         * @param { string } realm - The realm to which the credentials apply.
         * @returns { Array<string> } Return an array containing username and password.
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
         * @param { string } host - Host to which HTTP authentication credentials apply.
         * @param { string } realm - Realm to which HTTP authentication credentials apply.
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
     * 只读：否
     * 
     * 可选：是
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.0.0 static
     */
    disableJITCompilation?: boolean;
    /**
     * Decide whether WASM is disabled, the default value is false.
     *
     * 只读：否
     * 
     * 可选：是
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
     * 只读：否
     * 
     * 可选：是
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.0.0 static
     */
    disableWebGL?: boolean;
    /**
     * 是否禁用PDF查看器。true表示禁用，false表示不禁用。默认值：false。
     * 内置PDF解析引擎在解析复杂二进制格式和嵌入式脚本时容易存在漏洞，攻击者可构造特殊PDF文件利用字体解析或内存破坏漏洞控制应用主进程。
     * 禁用后无法在ArkWeb中加载PDF。非文档办公类App建议禁用，引导用户使用外部应用打开PDF。
     *
     *
     * 只读：否
     * 
     * 可选：是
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
     * 只读：否
     * 
     * 可选：是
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
     * 只读：否
     * 
     * 可选：是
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
     * 只读：否
     * 
     * 可选：是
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
         * 设置ArkWeb内核版本。若系统不支持指定版本，则设置无效。该接口为全局静态API，须在调用initializeWebEngine前执行，若已加载任何Web组件，则该设置无效。
         *
         * > **说明：**
         * >
         * > - setActiveWebEngineVersion不支持在异步线程中调用。
         * >
         * > - setActiveWebEngineVersion全局生效，在整个APP生命周期中调用一次即可，不需要重复调用。
         *
     * @param {ArkWebEngineVersion} engineVersion - ArkWeb内核版本。
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    static setActiveWebEngineVersion(engineVersion: ArkWebEngineVersion): void;

        /**
         * 获取当前ArkWeb内核版本。
         *
     * @returns {ArkWebEngineVersion} 返回由[ArkWebEngineVersion]{@link @ohos.web.webview:webview.ArkWebEngineVersion}所定义的当
         *     前使用的ArkWeb内核版本。
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    static getActiveWebEngineVersion(): ArkWebEngineVersion;

        /**
         * 判断当前系统是否正在使用常青内核，即系统的最新内核。
         *
     * @returns {boolean} 表示是否正在使用常青内核。正在使用返回true，否则返回false。
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    static isActiveWebEngineEvergreen(): boolean;

        /**
         * 设置当前进程WebEngine的数据目录后缀。
         * 
         * 设置的后缀会被追加到数据目录路径上，以实现不同进程间的数据隔离。若未调用本接口，则不使用后缀，
         * 当前进程WebEngine使用默认数据目录。本接口必须在WebEngine初始化之前调用。
         *
         * @param { string } suffix - 数据目录后缀。
         *     <br>最大长度为128。
         *     <br>不能包含路径分隔符。
         *     <br>该值不能为空。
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
         * 获取当前进程的数据目录后缀。
         * 
         * 若未设置数据目录后缀，则返回空字符串。
         *
         * @returns { string } 当前的数据目录后缀，未设置时返回空字符串。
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
     *     including page width and height, etc.
     *     {@Link PdfConfiguration}
     * @param { AsyncCallback<PdfData> } callback - Callbacks execute createPdf results.
     *     PdfData is pdf data stream of current web page in Uint8Array
     *     {@Link PdfData}.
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
     *     including page width and height, etc.
     *     {@Link PdfConfiguration}
     * @returns { Promise<PdfData> } The promise returned by the function.
     *     PdfData is pdf data stream of current web page in Uint8Array
     *     {@Link PdfData}.
     *     If createPdf fails or no return value, a none type value will be returned.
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
         * 通过Promise方式异步查找当前页面是否存在图像。
         *
         * @returns { Promise<boolean> } Promise实例，返回查找页面是否存在图像。
             *     <br> true表示页面存在图像；false表示页面不存在图像。
         * @throws { BusinessError } 401 - Parameter error. Possible causes:
         *     1. Mandatory parameters are left unspecified.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        hasImage(): Promise<boolean>;

        /**
         * 通过Callback方式异步查找当前页面是否存在图像。
         *
         * @param { AsyncCallback<boolean> } callback - 返回查找页面是否存在图像。<br> true表示页面存在图像；false表示页面不存在图像。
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
         * 设置网页静音。
         *
         * @param { boolean } mute - 表示是否将网页设置为静音状态。<br>true表示将网页设置为静音状态，false表示将网页取消静音状态。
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
         * 设置 NavigationThrottle，用于在多个阶段拦截导航请求。
         *
         * NavigationThrottle 提供四个导航阶段的回调：`willStartRequest`、`willRedirectRequest`、
         * `willProcessResponse`、`willFailRequest`。每个回调可返回 PROCEED、CANCEL 或 DEFER。
         * 返回 DEFER 时，导航暂停，直到调用 DeferThrottleCallback 的`proceed()`或`cancel()`。
         *
         * > **说明**
         * >
         * > - 调用本接口会替换之前设置的 NavigationThrottle，原 throttle 不再被调用。
         * > - 本接口不影响{@link onOverrideUrlLoading}。两者同时设置时，
         * >   先调用{@link onOverrideUrlLoading}，再调用 NavigationThrottle 回调。
         *
         * @param { NavigationThrottle | null } throttle - 用于拦截导航的 NavigationThrottle 实例。
         *     传入**null**清除当前 NavigationThrottle。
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
         * 开启当前网页摄像头捕获。使用摄像头功能前请在module.json5中添加权限: ohos.permission.CAMERA，具体权限的添加方法请参考
         * [在配置文件中声明权限](docroot://security/AccessToken/declare-permissions.md#在配置文件中声明权限)。
         *
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        startCamera(): void;

        /**
         * 停止当前网页摄像头捕获。
         *
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        stopCamera(): void;

        /**
         * 关闭当前网页摄像头捕获。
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
         * 控制网页所有音视频停止。
         *
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        stopAllMedia(): void;

        /**
         * 控制网页被pauseAllMedia接口暂停的音视频继续播放。
         *
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        resumeAllMedia(): void;

        /**
         * 控制网页所有音视频暂停。
         *
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        pauseAllMedia(): void;

        /**
         * 控制网页所有全屏视频关闭。
         *
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        closeAllMediaPresentations(): void;

        /**
         * 查询当前网页音视频播放状态。
         *
         * @returns { MediaPlaybackState } 当前网页的播放状态，具体值为NONE、PLAYING、PAUSED、STOPPED。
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
         * 注册回调函数，开启
         * [应用接管网页媒体播放功能](docroot://reference/apis-arkweb/arkts-basic-components-web-attributes.md#enablenativemediaplayer12)
         * 后，当网页中有播放媒体时，触发注册的回调函数。
         *
         * 如果应用接管网页媒体播放功能未开启，则注册的回调函数不会被触发。
         *
         * @param { CreateNativeMediaPlayerCallback } callback - 接管网页媒体播放的回调函数。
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
         * @throws { BusinessError } 401 - [Sync] Parameter error. Possible causes:
         *        1. Mandatory parameters are left unspecified.
         *        2. Incorrect parameter types.
         *        3. Parameter verification failed.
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
         * <br>2. Parameter string is too long. 3. Parameter verification failed.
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
         * <br>2. Parameter string is too long. 3. Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setUrlTrustList(urlTrustList: string): void;

        /**
         * Sets a path list. When a file protocol accesses resources in the path list, it can access the local files across
         * domains. In addition, when a path list is set, the file protocol can access only the resources in the path list.
         * The behavior of {@link fileAccess} will be overwritten by that of this API.
         *
         * The paths in the list must be any of the following(sub path and module name must be provided):
         *
         * 1. The path of subdirectory of the application file directory, like "/data/storage/el2/base/files/example"
         *    or "/data/storage/el2/base/haps/entry/files/example".
         *    The application file directory is obtained using Context.filesDir in the Ability Kit.
         * 2. The path of application resource directory or its subdirectory, like "/data/storage/el1/bundle/entry/resource/resfile"
         *    or "/data/storage/el1/bundle/entry/resource/resfile/example".
         *    The application resource directory is obtained from Context.resourceDir in the Ability Kit.
         *
         * If a path in the list is not of the preceding paths, error code 401 is reported and the path list fails
         * to be set. When the path list is set to empty, the accessible files for the file protocol are subject to
         * the behavior of the {@link fileAccess}.
         *
         * @param { Array<string> } pathList - The path list allow universal access.
         * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified.
         * <br>2. Parameter string is too long. 3. Parameter verification failed.
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setPathAllowingUniversalAccess(pathList: Array<string>): void;

        /**
         * Trim memory by different memory pressure level.
         *
         * @param { PressureLevel } level - The memory pressure level for the ArkWeb.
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
         * 设置是否启用错误页面的自动重载。
         *
         * 启用后，Web组件会在出现网络错误时自动重试加载，
         * 使用重试退避序列：1s → 5s → 30s → 1min → 5min → 10min → 30min。
         * 最多重试7次后停止。
         *
         * > **说明**
         * >
         * > - 只有网络错误才会触发自动重新加载。不包括以下内容：
         * > 证书错误、SSL（安全套接字层）协议错误、身份验证错误、
         * > POST请求、非HTTP(S)协议和客户端拦截的错误。
         * > - 自动重新加载不会影响{@link onOverrideErrorPage}回调。
         * > - 当触发自动重新加载时，{@link onErrorReceive}回调将被
         * > 每次重试都会重新调用。
         *
         * @param { boolean } enable - 是否启用自动重载。值**true**启用它，
         *     和**false**禁用它。
         * @throws { BusinessError } 17100001 - 初始化错误。
         *     WebviewController必须与Web组件关联。
         *     调用该接口前，请确保WebviewController关联了Web组件。
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        enableAutoReload(enable: boolean): void;

        /**
         * 获取是否启用错误页面的自动重载。
         *
         * @returns { boolean } 是否使能自动重新加载。如果启用，则返回**true**，否则返回**false**。
         * @throws { BusinessError } 17100001 - 初始化错误。
         *     WebviewController必须与Web组件关联。
         *     调用该接口前，请确保WebviewController关联了Web组件。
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
         * 恢复当前网页麦克风捕获。使用麦克风功能前请在module.json5中添加权限: ohos.permission.MICROPHONE，具体权限的添加方法请参考
         * [在配置文件中声明权限](docroot://security/AccessToken/declare-permissions.md#在配置文件中声明权限)。
         *
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        resumeMicrophone(): void;

        /**
         * 暂停当前网页麦克风捕获。
         *
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        pauseMicrophone(): void;
        /**
         * 停止当前网页麦克风捕获。
         *
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        stopMicrophone(): void;

        /**
         * 异步执行AI页面命令操作。
         *
         * @param { string } command - JSON格式的命令参数。
         * @returns { Promise<string> } Promise对象。返回JSON格式的命令执行结果。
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
         * 调用此接口设置当前网页的页面缩放倍率。文字与图片同时缩放，页面重新布局（reflow）以适应Web组件宽度。
         * 该接口与{@link zoom}、{@link zoomIn}、{@link zoomOut}（仅视觉缩放，不触发重新布局）以及
         * {@link textZoomRatio}（仅缩放文字）相互独立。缩放倍率仅作用于当前Web组件实例，页面内跨文档跳转后保持不变。
         *
         * @param { double } zoomFactor - 要设置的页面缩放倍率。**1**表示不缩放，小于**1**表示缩小，大于**1**表示放大。
         *     <br>取值范围：[0.25, 5]。
         *     <br>超出该范围的值会被裁剪到边界值。
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        setZoomFactor(zoomFactor: double): void;

        /**
         * 获取当前网页的页面缩放倍率。
         *
         * @returns { double } 当前页面缩放倍率。**1**表示不缩放。
         *     <br>取值范围：[0.25, 5.0]，默认值为**1**。
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        getZoomFactor(): double;

        /**
         * 注册实例级网站配置查询回调。主要用于正常网页导航场景。当 ArkWeb 执行此类导航时，
         * 会同步调用此回调获取网站配置。回调入参为{@link webview.WebSiteConfigParams}对象，必须返回一个
         * {@link webview.WebSiteConfigResult}对象。
         *
         * > **说明**
         * >
         * > - 回调在 UI 线程同步调用，回调中不要执行耗时操作。
         * > - 回调返回的 userAgent 为空时，使用 ArkWeb 默认 User-Agent。
         * > - 回调返回的 viewportWidth 为 0 时，使用默认视口宽度。
         * > - 仅保留一个回调，重复调用会覆盖之前注册的回调。传入**null**可清除当前回调。
         *
         * @param { OnQueryWebSiteConfigCallback | null } callback - 网站配置查询回调。
         *     传入**null**清除当前已注册的回调。
         * @throws { BusinessError } 17100001 - Init error.
         *     The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        setWebSiteConfigCallback(callback: OnQueryWebSiteConfigCallback | null): void

        /**
         * 注册静态全局网站配置查询回调。主要用于无法确定特定 Web 组件的场景，如
         * ServiceWorker 请求或独立下载等。当 ArkWeb 执行此类导航时，会同步调用此回调获取
         * 网站配置。回调入参为{@link webview.WebSiteConfigParams}对象，必须返回一个
         * {@link webview.WebSiteConfigResult}对象。
         *
         * > **说明**
         * >
         * > - 回调在 UI 线程同步调用，回调中不要执行耗时操作。
         * > - 回调返回的 userAgent 为空时，使用 ArkWeb 默认 User-Agent。
         * > - 回调返回的 viewportWidth 为 0 时，使用默认视口宽度。
         * > - 仅保留一个回调，重复调用会覆盖之前注册的回调。传入**null**可清除当前回调。
         *
         * @param { OnQueryWebSiteConfigCallback | null } callback - 全局网站配置查询回调。
         *     传入**null**清除当前已注册的回调。
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        static setGlobalWebSiteConfigCallback(callback: OnQueryWebSiteConfigCallback | null): void

        /**
         * 在当前导航条目上设置用户数据的键值对。
         *
         * 用户数据与导航入口生命周期相关联。当前导航条目
         * 指导航历史记录中的活动条目。当条目被销毁时
         * （例如，通过历史导航或clearHistory）清除用户数据。如果一个具有
         * 相同的键已经存在，它将被覆盖。
         *
         * @param { string } key - 用户数据的密钥。
         * @param { string } value - 用户数据的价值。
         * @throws { BusinessError } 17100001 - 初始化错误。
         *     WebviewController必须与Web组件关联。
         *     调用该接口前，请确保WebviewController关联了Web组件。
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        setNavigationEntryUserData(key: string, value: string): void;

        /**
         * 获取与当前导航条目上的指定键关联的用户数据值。
         *
         * @param { string } key - 用户数据的密钥。
         * @returns { string } 用户数据的值，如果键不存在，则为空字符串。
         * @throws { BusinessError } 17100001 - 初始化错误。
         *     WebviewController必须与Web组件关联。
         *     调用该接口前，请确保WebviewController关联了Web组件。
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        getNavigationEntryUserData(key: string): string;

        /**
         * 从当前导航条目中删除与指定键关联的用户数据。
         * 如果密钥不存在，则此API不执行任何操作。
         *
         * @param { string } key - 要删除的用户数据的密钥。
         * @throws { BusinessError } 17100001 - 初始化错误。
         *     WebviewController必须与Web组件关联。
         *     调用该接口前，请确保WebviewController关联了Web组件。
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        removeNavigationEntryUserData(key: string): void;

        /**
         * 为当前Web组件设置WebDevicePermissionDelegate。
         * 重复调用会替换之前注册的 delegate。
         *
         * @param { WebDevicePermissionDelegate } delegate - 用于接收设备权限事件。
         * @throws { BusinessError } 17100001 - Init error.
         *     <br>The WebviewController must be associated with a Web component.
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        setDevicePermissionDelegate(delegate: WebDevicePermissionDelegate): void;

        /**
         * 撤销指定硬件类型下所有网站、所有设备的权限。
         *
         * @param { WebHardwareType } hardwareType - 硬件设备类型。
         * @param { boolean } [incognito] - 是否处于无痕模式。默认值：false。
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
         * 撤销指定硬件类型下指定网站的所有设备权限。
         *
         * @param { WebHardwareType } hardwareType - 硬件设备类型。
         * @param { string } origin - 网站。须符合 RFC 6454，最大长度为512。
         *     <br>非法或超长时抛出 17100011。
         * @param { boolean } [incognito] - 是否处于无痕模式。默认值：false。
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
         * 撤销指定硬件类型下指定网站中指定设备的权限。
         *
         * @param { WebHardwareType } hardwareType - 硬件设备类型。
         * @param { string } origin - 网站。须符合 RFC 6454，最大长度为512。
         *     <br>非法或超长时抛出 17100011。
         * @param { WebDeviceIdentifier } device - 设备标识。
         * @param { boolean } [incognito] - 是否处于无痕模式。默认值：false。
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
         * 设置指定硬件类型的设备访问防护策略。
         *
         * @param { WebHardwareType } hardwareType - 硬件设备类型。
         * @param { WebDeviceGuardPolicy } policy - 防护策略。指定 origin 时可取 ASK/BLOCK/DEFAULT。
         *     <br>未指定 origin（设置全局策略）时只能取 ASK/BLOCK，取 DEFAULT 时按 ASK 处理。
         * @param { string } [origin] - 网站。须符合 RFC 6454。
         *     <br>最大长度为512。
         *     <br>未指定时设置全局策略；非法或超长时抛出 17100011。
         * @param { boolean } [incognito] - 是否处于无痕模式。
         *     <br>默认值：false。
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
         * 查询指定硬件类型、指定网站的当前设备访问防护策略。
         *
         * @param { WebHardwareType } hardwareType - 硬件设备类型。
         * @param { string } [origin] - 网站。须符合 RFC 6454。
         *     <br>最大长度为512。
         *     <br>未指定时查询全局策略；非法或超长时抛出 17100011。
         * @param { boolean } [incognito] - 是否处于无痕模式。
         *     <br>默认值：false。
         * @returns { WebDeviceGuardPolicy } 当前防护策略。网站级可取 ASK/BLOCK/DEFAULT；全局只返回 ASK/BLOCK。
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
         * 删除指定日期之后发生变化的已访问链接记录。
         * 该接口使用异步回调返回结果。
         *
         * @param { Date } date - 数据删除的时间点。
         *     已访问链接记录删除该日期后发生变化的数据。
         * @param { Callback<void> } callback - 回调函数，用于返回结果。
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        static removeVisitedLinksSince(date: Date, callback: Callback<void>): void;

        /**
         * 删除指定日期之后发生变化的已访问链接记录。
         * 该接口使用Promise异步回调。
         *
         * @param { Date } date - 数据删除的时间点。
         *     已访问链接记录删除该日期后发生变化的数据。
         * @returns { Promise<void> } Promise对象，无返回结果。
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        static removeVisitedLinksSince(date: Date): Promise<void>;

        /**
         * 获取上次向应用程序发送postMessage的帧的URL。
         * 
         * 此接口返回通过接收到的最近一次postMessage的发送者的帧的URL。
         * {@link WebMessagePort#onMessageEvent}或{@link WebMessagePort#onMessageEventExt}。
         * 如果没有收到postMessage，则返回空字符串。
         * 
         * @returns { string } 上次发送postMessage的帧的URL。如果没有收到postMessage，
         *     返回空字符串。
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
     * [handleStatusChanged](docroot://reference/apis-arkweb/arkts-apis-webview-NativeMediaPlayerHandler.md#handlestatuschanged12)
     * 接口参数， 用于表示播放器的播放状态。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum PlaybackStatus {
        /**
         * 播放状态为暂停状态，表示媒体已暂停。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        PAUSED = 0,
        /**
         * 播放状态为播放状态，表示媒体正在播放。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        PLAYING = 1
    }

    /**
     * 播放器的网络状态。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum NetworkState {
        /**
         * 播放器还没有开始下载数据。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        EMPTY = 0,
        /**
         * 播放器网络状态空闲，比如媒体分片下载完成，下一个分片还没有开始下载。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        IDLE = 1,
        /**
         * 播放器正在下载媒体数据。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        LOADING = 2,
        /**
         * 发生了网络错误。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        NETWORK_ERROR = 3
    }

    /**
     * 播放器的缓存状态。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum ReadyState {
        /**
         * 没有缓存。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        HAVE_NOTHING = 0,
        /**
         * 只缓存了媒体元数据。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        HAVE_METADATA = 1,
        /**
         * 只缓存到当前的播放进度。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        HAVE_CURRENT_DATA = 2,
        /**
         * 缓存时长超过了当前的播放进度, 但是仍有可能导致卡顿。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        HAVE_FUTURE_DATA = 3,
        /**
         * 缓存了足够的数据，保证播放流畅。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        HAVE_ENOUGH_DATA = 4
    }

    /**
     * 播放器的错误类型。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum MediaError {
        /**
         * 网络错误。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        NETWORK_ERROR = 1,
        /**
         * 媒体格式错误。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        FORMAT_ERROR = 2,
        /**
         * 解码错误。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        DECODE_ERROR = 3
    }

  /**
   * NavigationThrottle 回调可执行的动作枚举。
   *
   * @syscap SystemCapability.Web.Webview.Core
   * @stagemodelonly
   * @since 26.1.0 static
   */
  enum NavigationThrottleAction {  
        /**
         * 允许导航继续。当回调未实现或返回无效值时，默认使用此动作。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        PROCEED = 0,
 
        /**
         * 取消导航。当导航应被阻止时使用。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        CANCEL = 1,
 
        /**
         * 暂缓决策。导航暂停，直到在{@link DeferThrottleCallback}上调用`proceed()`或`cancel()`。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        DEFER = 2
    }

    /**
     * 传递给{@link NavigationThrottle}回调的导航信息。不同字段在不同回调阶段有效：
     * - **willStartRequest**：url、isMainFrame、hasUserGesture、pageTransition、requestMethod、isRendererInitiated 有效。
     * - **willRedirectRequest**：url（重定向目标）、isMainFrame、hasUserGesture、isRedirect、pageTransition、
     *   requestMethod、isRendererInitiated 有效。
     * - **willProcessResponse**：url、isMainFrame、statusCode、mimeType、contentDisposition 有效。
     * - **willFailRequest**：url、isMainFrame、errorCode、errorDescription 有效。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    interface NavigationInfo {
        /**
         * 导航请求的URL。
         *
         * @group Navigation Request Information[导航请求信息]
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        url: string;
 
        /**
         * 是否为主帧导航。
         *
         * @group Navigation Request Information[导航请求信息]
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        isMainFrame: boolean;
 
        /**
         * 导航是否由用户手势触发。
         *
         * @group Navigation Request Information[导航请求信息]
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        hasUserGesture: boolean;
 
        /**
         * 是否为服务端重定向。仅在 willRedirectRequest 中有效。
         *
         * @group Navigation Request Information[导航请求信息]
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        isRedirect: boolean;
 
        /**
         * 页面跳转值，由[PageTransition]{@link webview.PageTransition}中定义的核心类型与修饰标志按位或得到。
         * 可使用掩码常量（`CORE_MASK`、`QUALIFIER_MASK`、`IS_REDIRECT_MASK`）进行拆解。取值限定为整数。
         *
         * @group Navigation Request Information[导航请求信息]
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        pageTransition: int;
    
        /**
         * 导航请求的 HTTP 方法，如`GET`、`POST`。
         * 在 willStartRequest 阶段首次有效；在 willRedirectRequest 阶段可能更新（如重定向可能改变方法）；后续阶段保持不变。
         *
         * @group Navigation Request Information[导航请求信息]
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        requestMethod: string;

        /**
         * 导航是否由渲染进程发起。`true`表示由渲染进程发起（如点击链接或脚本重定向），
         * `false`表示由浏览器进程发起（如通过 API 调用）。
         * 在 willStartRequest 阶段首次有效；后续阶段保持不变。
         *
         * @group Navigation Request Information[导航请求信息]
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        isRendererInitiated: boolean;

        /**
         * 响应的HTTP状态码，有效范围【100,599】。仅在willProcessResponse中有效。
         * 取值限定为整数。
         *
         * @group Navigation Response Information[导航响应信息]
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        statusCode: int;
 
        /**
         * 响应的MIME（多用途Internet邮件扩展）类型。仅在willProcessResponse中有效。
         *
         * @group Navigation Response Information[导航响应信息]
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        mimeType: string;
 
        /**
         * 响应的Content-Disposition头。仅在willProcessResponse中有效。
         *
         * @group Navigation Response Information[导航响应信息]
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        contentDisposition: string;
 
        /**
         * 网络错误码。仅在 willFailRequest 中有效。详情参见{@link WebNetErrorList}。
         *
         * @group Navigation Failure Information[导航失败信息]
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        errorCode: WebNetErrorList;
 
        /**
         * 错误描述。仅在willFailRequest中有效。
         *
         * @group Navigation Failure Information[导航失败信息]
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        errorDescription: string;
    }

    /**
     * 为返回 DEFER 的{@link NavigationThrottle}回调提供异步决策能力。
     *
     * 当 NavigationThrottle 回调返回{@link NavigationThrottleAction}.DEFER 时，导航暂停。NavigationThrottle 回调方法的第二个
     * 参数为 DeferThrottleCallback。调用`proceed()`恢复导航，或调用`cancel()`取消导航。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    interface DeferThrottleCallback {    
        /**
         * 恢复暂缓的导航。重复调用，或在`cancel()`之后调用，均无效。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        proceed(): void;
 
        /**
         * 取消暂缓的导航。重复调用，或在`proceed()`之后调用，均无效。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        cancel(): void;
    }

    /**
     * 在多个阶段拦截导航请求的接口。
     *
     * 通过{@link WebviewController#setNavigationThrottle}为 Web 组件设置 NavigationThrottle。每个回调接收一个
     * {@link NavigationInfo}和一个{@link DeferThrottleCallback}，并返回一个{@link NavigationThrottleAction}。
     *
     * > **说明**
     * >
     * > - 回调未实现或返回无效值（如 undefined）时，默认使用 PROCEED。
     * > - 回调返回 DEFER 时导航暂停，使用{@link DeferThrottleCallback}异步恢复或取消。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    interface NavigationThrottle {    
        /**
         * 导航请求即将开始时调用。
         *
         * @param { NavigationInfo } info - 导航信息。
         * @param { DeferThrottleCallback } callback - 用于异步决策的 DeferThrottleCallback，返回 DEFER 时使用。
         * @returns { NavigationThrottleAction } 要执行的动作。
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        willStartRequest(info: NavigationInfo, callback: DeferThrottleCallback): NavigationThrottleAction;
 
        /**
         * 导航被服务端重定向时调用。
         *
         * @param { NavigationInfo } info - 导航信息。**url**字段是重定向目标。
         * @param { DeferThrottleCallback } callback - 用于异步决策的 DeferThrottleCallback，返回 DEFER 时使用。
         * @returns { NavigationThrottleAction } 要执行的动作。
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        willRedirectRequest(info: NavigationInfo, callback: DeferThrottleCallback): NavigationThrottleAction;
 
        /**
         * 收到导航的服务端响应时调用。
         *
         * @param { NavigationInfo } info - 导航信息。**statusCode**、**mimeType**、**contentDisposition**有效。
         * @param { DeferThrottleCallback } callback - 用于异步决策的 DeferThrottleCallback，返回 DEFER 时使用。
         * @returns { NavigationThrottleAction } 要执行的动作。
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        willProcessResponse(info: NavigationInfo, callback: DeferThrottleCallback): NavigationThrottleAction;
 
        /**
         * 导航失败时调用。
         *
         * @param { NavigationInfo } info - 导航信息。**errorCode**和**errorDescription**有效。
         * @param { DeferThrottleCallback } callback - 用于异步决策的 DeferThrottleCallback，返回 DEFER 时使用。
         * @returns { NavigationThrottleAction } 要执行的动作。
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        willFailRequest(info: NavigationInfo, callback: DeferThrottleCallback): NavigationThrottleAction;
    }

    /**
     * [CreateNativeMediaPlayerCallback](docroot://reference/apis-arkweb/arkts-apis-webview-t.md#createnativemediaplayercallback12)
     * 回调函数的参数。应用通过该对象，将播放器的状态通知给 ArkWeb 内核。
     *
     * > **说明：**
     * >
     * > - 本Interface首批接口从API version 12开始支持。
     * >
     * > - 示例效果请以真机运行为准。
     *
   * @syscap SystemCapability.Web.Webview.Core
   * @since 23 static
   */
  interface NativeMediaPlayerHandler {
        /**
         * 当播放器的播放状态发生变化时，调用该方法将播放状态通知给 ArkWeb 内核。
         *
         * @param { PlaybackStatus } status - 播放器的播放状态。
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        handleStatusChanged(status: PlaybackStatus): void;
        /**
         * 当播放器的音量发生变化时，调用该方法将音量通知给 ArkWeb 内核。
         *
         * @param { double } volume - 播放器的音量，取值范围：[0, 1.0]。
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        handleVolumeChanged(volume: double): void;
        /**
         * 当播放器的静音状态发生变化时，调用该方法将静音状态通知给 ArkWeb 内核。
         *
         * @param { boolean } muted - 当前播放器是否静音。<br>true表示当前播放器静音，false表示当前播放器未静音。
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        handleMutedChanged(muted: boolean): void;
        /**
         * 当播放器的播放速率发生变化时，调用该方法将播放速率通知给 ArkWeb 内核。
         *
         * @param { double } playbackRate - 播放速率，取值范围：[0, +∞)
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        handlePlaybackRateChanged(playbackRate: double): void;
        /**
         * 当播放器解析出媒体的总时长时，调用该方法将媒体的总时长通知给 ArkWeb 内核。
         *
         * @param { double } duration - 媒体的总时长。<br>单位：秒，取值范围：[0, +∞)
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        handleDurationChanged(duration: double): void;
        /**
         * 当媒体的播放进度发生变化时，调用该方法将媒体的播放进度通知给 ArkWeb 内核。
         *
         * @param { double } currentPlayTime - 当前播放时间。<br>单位：秒，取值范围：[0, duration]
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        handleTimeUpdate(currentPlayTime: double): void;
        /**
         * 当媒体的缓冲时长发生变化时，调用该方法将媒体的缓冲时长通知给 ArkWeb 内核。
         *
         * @param { double } bufferedEndTime - 媒体缓冲的时长。<br>单位：秒，取值范围：[0, duration]
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        handleBufferedEndTimeChanged(bufferedEndTime: double): void;
        /**
         * 当媒体播放结束时，调用该方法将播放结束事件通知给 ArkWeb 内核。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        handleEnded(): void;
        /**
         * 当播放器的网络状态发生变化时，调用该方法将播放器的网络状态通知给 ArkWeb 内核。
         *
         * @param { NetworkState } state - 播放器的网络状态。
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        handleNetworkStateChanged(state: NetworkState): void;
        /**
         * 当播放器的缓存状态发生变化时，调用该方法将播放器的缓存状态通知给 ArkWeb 内核。
         *
         * @param { ReadyState } state - 播放器的缓存状态。
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        handleReadyStateChanged(state: ReadyState): void;
        /**
         * 当播放器的全屏状态发生变化时，调用该方法将播放器的全屏状态通知给 ArkWeb 内核。
         *
         * @param { boolean } fullscreen - 是否全屏。<br>true表示全屏，false表示未全屏。
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        handleFullscreenChanged(fullscreen: boolean): void;
        /**
         * 当播放器进入seek状态时，调用该方法将seek进入事件通知 ArkWeb 内核。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        handleSeeking(): void;
        /**
         * 当播放器seek完成后，调用该方法将seek完成事件通知 ArkWeb 内核。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        handleSeekFinished(): void;
        /**
         * 当播放器发生错误时，调用该方法将错误通知 ArkWeb 内核。
         *
         * @param { MediaError } error - 错误类型。
         * @param { string } errorMessage - 错误的详细描述。
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        handleError(error: MediaError, errorMessage: string): void;
        /**
         * 当播放器解析出视频的尺寸时， 调用该方法将视频尺寸通知 ArkWeb 内核。
         *
         * @param { double } width - 视频的宽，单位：像素，取值范围：[0, +∞)
         * @param { double } height - 视频的高，单位：像素，取值范围：[0, +∞)
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        handleVideoSizeChanged(width: double, height: double): void;
    }

    /**
     * 表示播放器的挂起类型。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum SuspendType {
        /**
         * 页面进入BFCache。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        ENTER_BACK_FORWARD_CACHE = 0,
        /**
         * 页面进入后台。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        ENTER_BACKGROUND,
        /**
         * 系统自动清理。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        AUTO_CLEANUP
    }

    /**
     * The function of reusme media play.
     *
     * @typedef { function } ResumePlayerFn
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    type ResumePlayerFn = () => void;

    /**
     * The function of suspend media play.
     *
     * @typedef { function } SuspendPlayerFn
     * @param { SuspendType } type - The scenario for suspending the media player.
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    type SuspendPlayerFn = (type: SuspendType) => void;

    /**
     * The function of the rect of video tag has changed.
     *
     * @typedef { function } UpdateRectFn
     * @param { double } x - The x position of video tag in web component.
     * @param { double } y - The y position of video tag in web component.
     * @param { double } width - The width of video tag.
     * @param { double } height - The height of video tag.
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    type UpdateRectFn = (x: double, y: double, width: double, height: double) => void;

    /**
     * [CreateNativeMediaPlayerCallback](docroot://reference/apis-arkweb/arkts-apis-webview-t.md#createnativemediaplayercallback12)
     * 回调函数的返回值类型。接管网页媒体的播放器和ArkWeb内核之间的一个接口类。
     *
     * ArkWeb内核通过该接口类的实例对象来控制应用创建的用来接管网页媒体的播放器。
     *
     * > **说明：**
     * >
     * > - 本模块同时支持ArkTS-Dyn、ArkTS-Sta。
     * >
     * > - 本Interface首批接口从API version 12开始支持。
     * >
     * > - 示例效果请以真机运行为准。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    interface NativeMediaPlayerBridge {
        /**
         * 更新surface位置信息。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        updateRect: UpdateRectFn;
        /**
         * 播放视频。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        play: ZeroParamFn<>;
        /**
         * 暂停播放。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        pause: ZeroParamFn<>;
        /**
         * 播放跳转到某个时间点。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        seek: OneParamFn<double>;
        /**
         * 设置播放器音量值。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setVolume: OneParamFn<double>;
        /**
         * 设置静音状态。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setMuted: OneParamFn<boolean>;
        /**
         * 设置播放速度。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        setPlaybackRate: OneParamFn<double>;
        /**
         * 销毁播放器。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        release: ZeroParamFn<>;
        /**
         * 播放器进入全屏。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        enterFullscreen: ZeroParamFn<>;
        /**
         * 播放器退出全屏。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        exitFullscreen: ZeroParamFn<>;
        /**
         * 通知应用销毁应用内播放器，并保存应用内播放器的状态信息。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        resumePlayer?: ResumePlayerFn;
        /**
         * 通知应用销毁应用内播放器，并保存应用内播放器的状态信息。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        suspendPlayer?: SuspendPlayerFn;
    }

    /**
     * 表示媒体类型。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum MediaType {
        /**
         * 视频。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        VIDEO = 0,
        /**
         * 音频。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        AUDIO = 1
    }

    /**
     * 表示媒体源的类型。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
  enum SourceType {
        /**
         * 媒体源的类型是URL。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        URL = 0,
        /**
         * 媒体源的类型是blob。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        MSE = 1
    }

    /**
     * 表示媒体源的信息。
     *
     * > **说明：**
     * >
     * > - 本模块同时支持ArkTS-Dyn、ArkTS-Sta。
     * >
     * > - 本Class首批接口从API version 12开始支持。
     * >
     * > - 示例效果请以真机运行为准。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    class MediaSourceInfo {
        /**
         * 媒体源的类型。
         *
         * 只读：否
         *
         * 可选：否
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        type: SourceType;
        /**
         * 媒体源地址。
         *
         * 只读：否
         *
         * 可选：否
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        source: string;
        /**
         * 媒体源格式，可能为空，需要开发者自行判断格式。
         *
         * 只读：否
         *
         * 可选：否
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        format: string;
    }

    /**
     * 矩形定义。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    interface RectEvent {
        /**
         * 矩形区域左上角x坐标。
         *
         * 单位：px。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        x: double;
        /**
         * 矩形区域左上角y坐标。
         *
         * 单位：px。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        y: double;
        /**
         * 矩形的宽度。
         *
         * 单位：px。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        width: double;
        /**
         * 矩形的高度。
         *
         * 单位：px。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        height: double;
    }

    /**
     * [应用接管网页媒体播放功能](docroot://reference/apis-arkweb/arkts-basic-components-web-attributes.md#enablenativemediaplayer12)
     * 中用于同层渲染的 surface 信息。
     *
     * > **说明：**
     * >
     * > - 本模块同时支持ArkTS-Dyn、ArkTS-Sta。
     * >
     * > - 本Class首批接口从API version 12开始支持。
     * >
     * > - 示例效果请以真机运行为准。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    class NativeMediaPlayerSurfaceInfo {
        /**
         * surface的id，用于同层渲染的NativeImage的surfaceId。
         *
         * 详见[NativeEmbedDataInfo]{@link ./@internal/component/ets/web:NativeEmbedDataInfo}。
         *
         * 只读：否
         *
         * 可选：否
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        id: string;
        /**
         * surface的位置信息，用于指定同层渲染时 surface 的显示位置和尺寸。
         *
         * 只读：否
         *
         * 可选：否
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        rect: RectEvent;
    }

    /**
     * 播放器预加载媒体数据。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    enum Preload {
        /**
         * 不预加载。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        NONE = 0,
        /**
         * 只预加载媒体的元数据。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        METADATA = 1,
        /**
         * 预加载足够多的媒体数据，以保证能流畅地播放。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @since 23 static
         */
        AUTO = 2
    }

    /**
     * [CreateNativeMediaPlayerCallback](docroot://reference/apis-arkweb/arkts-apis-webview-t.md#createnativemediaplayercallback12)
     * 回调函数的一个参数。包含了网页中媒体的信息。应用可以根据这些信息来创建接管网页媒体播放的播放器。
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
     * [onCreateNativeMediaPlayer](docroot://reference/apis-arkweb/arkts-apis-webview-WebviewController.md#oncreatenativemediaplayer12)
     * 方法的参数。一个回调函数，创建一个播放器，用于接管网页中的媒体播放。
     *
     * @param { NativeMediaPlayerHandler } handler - 通过该对象，将播放器的状态报告给 ArkWeb 内核。
     * @param { MediaInfo } mediaInfo - 网页媒体的信息。
     * @returns { NativeMediaPlayerBridge } 接管网页媒体的播放器和 ArkWeb 内核之间的一个接口类。<br/>应用需要实现该接口类。<br/> ArkWeb 内核通过该接口类的对象来控制应用创
     *     建的用来接管网页媒体的播放器。<br/>如果应用返回了 null，则表示应用不接管这个媒体的播放，由 ArkWeb 内核来播放该媒体。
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
     * @typedef { function } zeroParamFn
     * @returns { V } The return value.
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    type ZeroParamFn<V=void> = () => V;

    /**
     * The function with one parameter.
     *
     * @typedef { function } oneParamFn
     * @param { T } param - the first param.
     * @returns { V } The return value.
     * @syscap SystemCapability.Web.Webview.Core
     * @since 23 static
     */
    type OneParamFn<T,V=void> = (param: T) => V;

    /**
     * 设备权限支持的硬件设备类型。具体设备由 WebDeviceIdentifier 表示。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    enum WebHardwareType {
        /**
         * USB设备类型。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        USB = 0,

        /**
         * 串口设备类型。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        SERIAL = 1,

        /**
         * 人机接口设备类型。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        HID = 2,

        /**
         * 蓝牙设备类型。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        BLUETOOTH = 3
    }

    /**
     * 设备访问防护策略。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    enum WebDeviceGuardPolicy {
        /**
         * 每次设备访问请求时询问用户意见。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        ASK = 0,

        /**
         * 不询问用户意见，直接阻止设备访问。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        BLOCK = 1,

        /**
         * 配置网站策略时，实时跟随全局策略。
         * 配置全局策略时，等价于配置 ASK。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        DEFAULT = 2
    }

    /**
     * 设备授权的设备列表更新操作。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    enum WebDeviceListUpdateAction {
        /**
         * 将新设备添加到设备授权列表中。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        ADD = 0,

        /**
         * 从设备授权列表中删除设备。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        REMOVE = 1
    }

    /**
     * 网站配置查询触发来源枚举。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    enum WebSiteSource {
        /**
         * 由网页导航触发。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        WEB_PAGE = 1,

        /**
         * 由 ServiceWorker 请求触发。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        SERVICE_WORKER = 2,

        /**
         * 由下载请求触发。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        DOWNLOAD = 3,

        /**
         * 由扩展触发。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        EXTENSIONS = 4,

        /**
         * 由其他来源触发。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        OTHER = 5
    }

    /**
     * 传递给{@link WebviewController#setWebSiteConfigCallback}或
     * {@link WebviewController#setGlobalWebSiteConfigCallback}回调的参数。
     *
     * `url`和`source`字段始终存在。可选字段仅在实例级回调触发时填充；静态全局回调触发时不带这些可选字段。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    interface WebSiteConfigParams {
        /**
         * 完整的请求 URL。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        url: string;

        /**
         * 网站配置查询的触发来源。参见{@link WebSiteSource}。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        source: WebSiteSource;

        /**
         * 是否为主帧导航。值为 true 表示主帧，值为 false 表示子帧。
         * 此字段为可选字段，仅在实例级回调触发时设置。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        isMainFrame?: boolean;

        /**
         * 顶层帧 URL。主帧导航时与`url`相同；子帧导航时为包含该子帧的顶层页面 URL。
         * 此字段为可选字段，仅在实例级回调触发时设置。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        topFrameUrl?: string;

        /**
         * 重定向链。每个元素为一个 URL 字符串。此字段为可选字段，仅在实例级回调触发时设置。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        redirectChain?: Array<string>;

        /**
         * 来源页面 URL（referrer）。此字段为可选字段，仅在实例级回调触发时设置。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        referrer?: string;

        /**
         * 页面跳转值，由{@link PageTransition}中定义的核心类型与修饰标志按位或得到。
         * 可使用掩码常量（`CORE_MASK`、`QUALIFIER_MASK`、`IS_REDIRECT_MASK`）进行拆解。
         * 此字段为可选字段，仅在实例级回调触发时设置。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        pageTransition?: int;
    }

    /**
     * {@link WebviewController#setWebSiteConfigCallback}回调返回的结果。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    interface WebSiteConfigResult {
        /**
         * 完整的 User-Agent 字符串。空字符串表示使用 ArkWeb 默认 User-Agent。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        userAgent: string;

        /**
         * 视口宽度，单位 px。值为 0 表示使用默认视口宽度。
         * 取值范围 [0, +∞)，0 表示使用默认视口宽度。
         * 单位：px。该值应为整数。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        viewportWidth: int;
    }

    /**
     * 页面跳转类型枚举。`PageTransition`值由两部分组成：
     *
     * **核心类型**（低字节，取值 0–10）：表示主要的导航原因，如
     * {@link LINK}、{@link TYPED}、{@link FORM_SUBMIT}、{@link RELOAD}、{@link AUTO_SUBFRAME}等。
     * 每次导航有且仅有一个核心类型。
     *
     * **修饰标志**（高位）：表示额外的导航特征，如
     * {@link FORWARD_BACK}（前进/后退导航）、{@link FROM_API}（API 触发）、
     * {@link CLIENT_REDIRECT}（JavaScript/meta 重定向）、{@link SERVER_REDIRECT}（HTTP 重定向）等。
     * 一次导航可包含零个或多个修饰标志。
     *
     * 组合跳转值由核心类型与修饰标志按位或得到。可使用掩码常量进行拆解：
     * `CORE_MASK`提取核心类型，`QUALIFIER_MASK`提取修饰标志，`IS_REDIRECT_MASK`判断是否包含重定向。
     *
     * 例如，`TYPED | FROM_ADDRESS_BAR`得到的组合值为`0x02000001`。
     * 使用`combined & CORE_MASK`（结果`0x01`）提取核心类型`TYPED`；
     * 使用`combined & QUALIFIER_MASK`（结果`0x02000000`）提取修饰标志`FROM_ADDRESS_BAR`；
     * 使用`(combined & FROM_ADDRESS_BAR) !== 0`判断是否由地址栏触发；
     * 使用`(combined & IS_REDIRECT_MASK) !== 0`判断是否包含重定向。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    enum PageTransition {
        /**
         * 用户通过点击其他页面上的链接跳转到本页面。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        LINK = 0,

        /**
         * 用户在地址栏输入地址跳转到本页面。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        TYPED = 1,

        /**
         * 子帧导航。指在非顶层帧中自动加载的内容。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        AUTO_SUBFRAME = 3,

        /**
         * 用户显式请求的子帧导航，会在前进/后退列表中生成新的导航条目。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        MANUAL_SUBFRAME = 4,

        /**
         * 顶层导航。指在顶层帧中自动加载的内容。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        AUTO_TOPLEVEL = 6,

        /**
         * 用户填写表单并提交。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        FORM_SUBMIT = 7,

        /**
         * 用户重新加载页面，可通过点击刷新按钮或在地址栏按回车触发。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        RELOAD = 8,

        /**
         * 掩码，用于从组合跳转值中提取核心跳转类型。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        CORE_MASK = 0xFF,

        /**
         * 用户通过前进或后退按钮在浏览历史中导航。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        FORWARD_BACK = 0x01000000,

        /**
         * 用户通过地址栏触发本次导航。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        FROM_ADDRESS_BAR = 0x02000000,

        /**
         * 跳转由外部应用发起。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        FROM_API = 0x08000000,

        /**
         * 导航链的起始。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        CHAIN_START = 0x10000000,

        /**
         * 重定向链中的最后一次跳转。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        CHAIN_END = 0x20000000,

        /**
         * 由 JavaScript 或页面 meta refresh 标签触发的重定向。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        CLIENT_REDIRECT = 0x40000000,

        /**
         * 由服务器通过 HTTP 头发送的重定向。
         * 十六进制表示为 0x80000000。因超出 int32 最大值，使用带符号十进制表示。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        SERVER_REDIRECT = -2147483648,

        /**
         * 掩码，用于判断跳转是否为重定向（客户端或服务端）。与组合跳转值按位与，结果非 0 表示导航包含重定向。
         * 该掩码由 {@link CLIENT_REDIRECT} | {@link SERVER_REDIRECT} 按位或得到。
         * 十六进制表示为 0xC0000000。因超出 int32 最大值，使用带符号十进制表示。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        IS_REDIRECT_MASK = -1073741824,

        /**
         * 掩码，用于从组合跳转值中提取修饰标志位。
         * 十六进制表示为 0xFFFFFF00。因超出 int32 最大值，使用带符号十进制表示。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        QUALIFIER_MASK = -256
    }

    /**
     * 由{@link WebviewController#setWebSiteConfigCallback}或
     * {@link WebviewController#setGlobalWebSiteConfigCallback}触发、用于获取网站配置的回调。
     * 实例级回调触发时，{@link WebSiteConfigParams}的所有可选字段均会填充；静态全局回调触发时，
     * 仅填充`url`和`source`。
     *
     * @param { WebSiteConfigParams } params - 网站配置参数，包含请求 URL 和触发来源。可选字段仅在实例级回调触发时填充。
     * @returns { WebSiteConfigResult } 网站配置结果。
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    type OnQueryWebSiteConfigCallback =
        (params: WebSiteConfigParams) => WebSiteConfigResult;

    /**
     * 设备授权的基本信息。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    interface WebDevicePermissionRequestInfo {
        /**
         * 设备授权的硬件设备类型。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        hardwareType: WebHardwareType;

        /**
         * 触发设备授权的顶层网站。须符合 RFC 6454。
         * 最大长度为512。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        origin: string;

        /**
         * 设备授权是否来自无痕模式。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        incognito: boolean;
    }

    /**
     * 表示一个具体的硬件设备，其类型为 WebHardwareType 之一。
     * 应用伪造的标识无法匹配真实设备，相关操作将被忽略。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    interface WebDeviceIdentifier {
        /**
         * 设备厂商ID。应从ArkWeb提供的标识中复制，不应伪造。
         * 取值应为[0,65535]内的整数。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        vendorId: int;

        /**
         * 设备产品ID。应从ArkWeb提供的标识中复制，不应伪造。
         * 取值应为[0,65535]内的整数。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        productId: int;

        /**
         * 设备的匿名化标识。应从ArkWeb提供的标识中复制，不应伪造。
         * 最大长度为256。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        deviceKey: string;

        /**
         * 便于显示的设备名称，由设备上报。应从ArkWeb提供的标识中复制，不应伪造。
         * 最大长度为256。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        deviceName: string;
    }

    /**
     * 撤销设备权限时的事件数据。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    interface WebDevicePermissionRevokeEvent {
        /**
         * 硬件设备类型。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        hardwareType: WebHardwareType;

        /**
         * 被撤销权限的网站。
         * 最大长度为512。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        origin: string;

        /**
         * 被撤销权限的设备标识。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        device: WebDeviceIdentifier;

        /**
         * 是否处于无痕模式。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        incognito: boolean;
    }

    /**
     * 在设备授权显示期间设备列表更新事件的数据。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    interface WebDeviceListUpdateEvent {
        /**
         * 与设备授权匹配的唯一请求ID。
         * 最大长度为64。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        requestId: string;

        /**
         * 更新类型。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        action: WebDeviceListUpdateAction;

        /**
         * 本次变化的增量设备列表。
         * 数组最大长度为256。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        devices: Array<WebDeviceIdentifier>;
    }

    /**
     * 用于获取完整设备权限配置的查询对象。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    interface WebDevicePermissionQuery {
        /**
         * 提供完整的设备权限配置，全量覆盖现有配置。
         * 未出现的 hardwareType 视为无授权、防护策略取默认值 ASK。
         * 同一 hardwareType 只允许出现一次，重复时仅采用第一个。
         * config 为空数组时等价于清空全部权限。
         * 与 cancel 互斥，第一次调用即最终决策，调用后本次查询结束，再次调用被忽略。
         *
         * @param { Array<WebDevicePermissionConfig> } config - 完整的设备权限配置。
         *     <br>数组最大长度为 WebHardwareType 枚举数量。
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        reply(config: Array<WebDevicePermissionConfig>): void;

        /**
         * 取消本次配置查询。ArkWeb 保留当前配置；首次查询时为无授权、防护策略取默认值 ASK。
         * 第一次调用即最终决策，与 reply 互斥，调用后本次查询结束，再次调用被忽略。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        cancel(): void;
    }

    /**
     * 单个硬件类型的完整设备权限配置。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    interface WebDevicePermissionConfig {
        /**
         * 硬件设备类型。同一 hardwareType 只允许出现一次；非法枚举值时该配置项被忽略。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        hardwareType: WebHardwareType;

        /**
         * 该硬件类型下的授权记录列表。最大长度为1024。
         * 由应用在 reply() 中构造；设备字段应从ArkWeb提供的标识中复制，不应伪造。
         * 每条记录表示一个网站与一个设备的授权关系，网站与设备为多对多关系。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        permissionList: Array<WebDevicePermissionItem>;

        /**
         * 该硬件类型的防护策略配置。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        guard: WebDeviceGuardConfig;
    }

    /**
     * 单条设备授权记录，表示一个网站与一个设备的授权关系。
     * 由应用在 reply() 中构造；设备字段应从ArkWeb提供的标识中复制，不应伪造。
     * 网站与设备为多对多关系：同一设备可授权给多个网站，同一网站也可访问多个设备。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    interface WebDevicePermissionItem {
        /**
         * 设备厂商ID。应从ArkWeb提供的标识中复制，不应伪造。
         * 超出范围时该记录被忽略。取值应为[0,65535]内的整数。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        vendorId: int;

        /**
         * 设备产品ID。应从ArkWeb提供的标识中复制，不应伪造。
         * 超出范围时该记录被忽略。取值应为[0,65535]内的整数。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        productId: int;

        /**
         * 设备的匿名化标识。应从ArkWeb提供的标识中复制，不应伪造。
         * 最大长度为256；超长时该记录被忽略。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        deviceKey: string;

        /**
         * 被授权的网站。须符合 RFC 6454，最大长度为512；非法或超长时该记录被忽略。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        origin: string;

        /**
         * 是否处于无痕模式。
         * 默认值：false。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        incognito?: boolean;
    }

    /**
     * 单个硬件类型的防护策略配置。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    interface WebDeviceGuardConfig {
        /**
         * 全局防护策略。只能取 ASK 或 BLOCK；取 DEFAULT 时按 ASK 处理。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        globalPolicy: WebDeviceGuardPolicy;

        /**
         * 网站级覆盖策略列表。最大长度为256。
         * 同一 origin 只能出现一次；重复时仅采用第一个。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        sitePolicies: Array<WebDeviceSiteGuardPolicy>;
    }

    /**
     * 网站级防护策略。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    interface WebDeviceSiteGuardPolicy {
        /**
         * 网站。须符合 RFC 6454，最大长度为512；非法或超长时该条策略被忽略。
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
         * 是否处于无痕模式。
         * 默认值：false。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        incognito?: boolean;
    }

    /**
     * 表示来自ArkWeb的设备授权。
     * 应用可以调用此对象上的方法来提交用户选择结果。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    interface WebDevicePermissionRequest {
        /**
         * 获取设备授权的基本信息。
         *
         * @returns { WebDevicePermissionRequestInfo } 设备授权基本信息。
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        getRequestInfo(): WebDevicePermissionRequestInfo;

        /**
         * 获取用于匹配后续设备列表更新的唯一请求ID。
         *
         * @returns { string } 唯一的请求标识符。
         *     <br>最大长度为64。
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        getRequestId(): string;

        /**
         * 获取可选设备列表。
         *
         * @returns { Array<WebDeviceIdentifier> } 可进行授权的设备列表。
         *     <br>数组最大长度为256；无设备时返回空数组。
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        getDeviceList(): Array<WebDeviceIdentifier>;

        /**
         * 选择设备进行授权。与 cancel 互斥，只能调用一次。
         *
         * @param { WebDeviceIdentifier } device - 用户选择的设备。
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        select(device: WebDeviceIdentifier): void;

        /**
         * 取消设备授权。与 select 互斥，只能调用一次。
         *
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        cancel(): void;
    }

    /**
     * Web设备权限委托类，用于处理 ArkWeb 与应用之间的设备权限交互。
     * 委托方法在 UI 线程同步执行，应用须及时应答，请勿执行耗时操作。
     *
     * @syscap SystemCapability.Web.Webview.Core
     * @stagemodelonly
     * @since 26.1.0 static
     */
    class WebDevicePermissionDelegate {
        /**
         * ArkWeb 需要获取完整设备权限配置时调用。
         *
         * @param { Callback<WebDevicePermissionQuery> } query - 本次查询的设备权限配置。
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        onQueryDevicePermission(query: Callback<WebDevicePermissionQuery>): void;

        /**
         * ArkWeb 需要撤销设备权限时调用。
         *
         * @param { Callback<WebDevicePermissionRevokeEvent> } event - 本次权限撤销事件。
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        onDevicePermissionRevoke(event: Callback<WebDevicePermissionRevokeEvent>): void;

        /**
         * ArkWeb 请求应用让用户授权设备时调用。
         *
         * @param { Callback<WebDevicePermissionRequest> } request - 本次设备授权。
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        onDeviceSelect(request: Callback<WebDevicePermissionRequest>): void;

        /**
         * ArkWeb 需要通知设备列表更新时调用。
         *
         * @param { Callback<WebDeviceListUpdateEvent> } event - 本次设备列表更新事件。
         * @syscap SystemCapability.Web.Webview.Core
         * @stagemodelonly
         * @since 26.1.0 static
         */
        onDeviceListUpdate(event: Callback<WebDeviceListUpdateEvent>): void;
    }
}

export default webview;
