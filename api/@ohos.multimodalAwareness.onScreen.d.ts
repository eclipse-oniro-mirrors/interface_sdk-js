/*
 * Copyright (c) 2025 Huawei Device Co., Ltd.
 * Licensed under the Apache License, Version 2.0 (the "License"),
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

/**
 * @file Onscreen awareness
 * @kit MultimodalAwarenessKit
 */

import { BusinessError, Callback } from './@ohos.base';

/**
 * This module provides the capability of apperceiving on-screen content, including obtaining page content,
 * links, screenshots, and other information, identifying application scenarios such as reading and short
 * video, providing entity information such as article titles and body text, as well as interaction
 * information such as clicks and scrolling.
 * 
 * > **NOTE**
 * >
 * > 1.The initial APIs of this module are supported since API version 20. Newly added APIs will be marked
 * with a superscript to indicate their earliest API version.
 *
 * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
 * @since 20 dynamic
 * @since 23 static
 */

declare namespace onScreen {
  /**
   * Enumerates the scenarios of the onscreen content.
   *
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @since 20 dynamic
   * @since 23 static
   */
  export enum Scenario {
    /**
     * Unknown scenario.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    UNKNOWN = 0,
    /**
     * Article scenario.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    ARTICLE = 1,
  }

  /**
   * Enumerates the control event types.
   *
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @since 20 dynamic
   * @since 23 static
   */
  export enum EventType {
    /**
     * Scrolling to the hook.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    SCROLL_TO_HOOK = 1,
  }

  /**
   * Defines the paragraph information.
   *
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @systemapi
   * @since 20 dynamic
   * @since 23 static
   */
  export interface Paragraph {
    /**
     * Hook ID of the paragraph, which is the identifier of each main paragraph.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    hookId?: long,
    /**
     * Chapter ID of the paragraph, which is the identifier of each subchapter.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    chapterId?: int,
    /**
     * Title of the paragraph.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    title?: string,
    /**
     * Content of the paragraph.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    text?: string
  }

  /**
   * Defines the options for obtaining the onscreen content.
   *
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @systemapi
   * @since 20 dynamic
   * @since 23 static
   */
  export interface ContentOptions {
    /**
     * Window ID of the content to be obtained. If not assigned or assigned **undefined**, the
     * full-screen window is obtained by default.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    windowId?: int,
    /**
     * Whether to perform content understanding. The value **true** means yes, and **false** means no.
     * The default value is **false**.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    contentUnderstand?: boolean,
    /**
     * Whether to obtain the revisit link. The value **true** means to obtain it, and **false** means
     * not to obtain it. The default value is **false**.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    pageLink?: boolean,
    /**
     * Whether to obtain only text and divide it into paragraphs. The value **true** means yes,
     * and **false** means no. The default value is **false**.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    textOnly?: boolean,
  }

  /**
   * Defines the onscreen content.
   *
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @systemapi
   * @since 20 dynamic
   * @since 23 static
   */
  export interface PageContent {
    /**
     * Window ID of the onscreen content.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    windowId: int,
    /**
     * Session ID, which identifies the call action.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    sessionId: long,
    /**
     * Bundle name of the onscreen content.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    bundleName: string,
    /**
     * Scenario of the onscreen content. This parameter is available only when **options.contentUnderstand** is set to 
     * **True**.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    scenario?: Scenario,
    /**
     * Title of the onscreen content. This parameter is available only when **options.contentUnderstand** is set to 
     * **True**.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    title?: string,
    /**
     * Body of the onscreen content. This parameter is available only when **options.contentUnderstand** is set to 
     * **True**.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    content?: string,
    /**
     * Page link of the onscreen content. This parameter is available only when **options.pageLink** is set to **True**.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    pageLink?: string,
    /**
     * Paragraph information of the onscreen content. This parameter is available only when **options.textOnly** is set 
     * to **True**.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    paragraphs?: Paragraph[],
  }

  /**
   * Defines a control event.
   *
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @systemapi
   * @since 20 dynamic
   * @since 23 static
   */
  export interface ControlEvent {
    /**
     * ID of the window to be operated.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    windowId: int,
    /**
     * ID of the session to be operated. The hook ID and the session ID can be obtained from 
     * [PageContent]{@link onScreen.PageContent} of a session.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    sessionId: long,
    /**
     * Control event type.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    eventType: EventType,
    /**
     * Hook ID corresponding to the control event. The hook ID and the session ID can be obtained from 
     * [PageContent]{@link onScreen.PageContent} of a session.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    hookId?: long,
  }

  /**
   * Obtains the onscreen content when a window is displayed on the screen.
   *
   * @permission ohos.permission.GET_SCREEN_CONTENT
   * @param { ContentOptions } [options] - Options for obtaining the onscreen content. By default, the window ID
   *     is not specified, and other options are **false**.
   * @returns { Promise<PageContent> } Indicates the promise which carries retrieved page content
   * @throws { BusinessError } 201 - Permission denied. An attempt was made to get page content forbidden by
   *     <br> permission: ohos.permission.GET_SCREEN_CONTENT.
   * @throws { BusinessError } 202 - Permission check failed. A non-system application uses the system API.
   * @throws { BusinessError } 801 - Capability not supported. Function can not work correctly due to limited
   *     <br> device capabilities.
   * @throws { BusinessError } 34000001 - Service exception.
   * @throws { BusinessError } 34000002 - The application or page is not supported.
   * @throws { BusinessError } 34000003 - The window ID is invalid. Possible causes: 1. window id is not passed
   *     <br> when screen is split. 2. passed window id is not on screen or floating.
   * @throws { BusinessError } 34000004 - The page is not ready.
   * @throws { BusinessError } 34000006 - The request timed out.
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @systemapi
   * @since 20 dynamic
   * @since 23 static
   */
  function getPageContent(options?: ContentOptions): Promise<PageContent>;

  /**
   * If the target window is displayed on the screen, you can use this API to send screen control events based on the 
   * paragraph information obtained via [onScreen.getPageContent]{@link onScreen.getPageContent}.
   *
   * @permission ohos.permission.SIMULATE_USER_INPUT
   * @param { ControlEvent } event - Onscreen control event.
   * @returns { Promise<void> } the promise returned by the function.
   * @throws { BusinessError } 201 - Permission denied. An attempt was made to get page content forbidden by
   *     <br> permission: ohos.permission.SIMULATE_USER_INPUT.
   * @throws { BusinessError } 202 - Permission check failed. A non-system application uses the system API.
   * @throws { BusinessError } 801 - Capability not supported. Function can not work correctly due to limited
   *     <br> device capabilities.
   * @throws { BusinessError } 34000001 - Service exception.
   * @throws { BusinessError } 34000005 - The target is not found.
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @systemapi
   * @since 20 dynamic
   * @since 23 static
   */
  function sendControlEvent(event: ControlEvent): Promise<void>;

  /**
   * On-screen awareness capabilities (including but not limited to reading scenario awareness, OCR
   * recognition, and other functions).
   *
   * Parameter constraint description:<br>
   * Users can use the on-screen awareness feature through capability items (**capList**) or group IDs (**groupId**).
   * * Logical relationship: **capList** and **groupId** are complementary required items. At least one of them must be provided and must not be empty.<br>
   * * Validation rule: When the API is called, the system checks capList and groupId separately.<br>
   * * Capability list: Use the on-screen awareness feature by capability item or group ID. The specific definitions are as follows.
   *   * capList Supported Capability List<br>
   *     Capabilities preset for specific business scenarios, which can be subscribed to or triggered individually, as follows:
   *     |capList Capability List|Description|
   *     | ---- | ------ |
   *     |Article|Obtains the awareness information of the reading scenario.|
   *     |ShortVideo|Obtains the awareness information of the short video scenario.|
   *     |Todo|Obtains the awareness information of the to-do scenario.|
   *     |Activity|Obtains the awareness information of basic services.|
   *     |UiImage|Obtains the sub-image information within the page.|
   *     |JumpContext|Highlights and jumps to the specified context.|
   *     |QuickSnap|Obtains single screenshot information.<br> **Usage Specification**: Takes effect only when used with the **capture** API and when **capList** passes only "QuickSnap". Other APIs return error code 401.|
   *     |UiTree|Obtains the JSON tree information within the page.<br> **Since:** 26.0.0|
   *     |InjectEvent|Injects events.<br> **Since:** 26.0.0|
   *     |CollectStrategy|Obtains the screen collection strategy.<br> **Since:** 26.0.0|
   *     |SmartAutoFill|Intelligently fills the content of the page input box.<br> **Since:** 26.0.0|
   *     |SmartAutoFillSwitch|Subscribes to or unsubscribes from the smart fill switch status of page content.<br> **Usage Specification**: Only the smart fill application (com.huawei.hms.textautofill) is allowed to call this API. Calling by non-trustlisted applications returns error code 34000002.<br> **Since:** 26.0.0|
   *     |PrivacyWindow|Listen for whether there is a privacy window.<br> **Since:** 26.1.0|
   *     |ModalDialog|Listen for whether there is a system modal dialog.<br> **Since:** 26.1.0|
   *     |SystemNotification|Listen for whether there is a system notification.<br> **Since:** 26.1.0|
   *     |MagicPointerClick|Magic Pointer click; obtain perception information within the clicked area.<br> **Since:** 26.1.0|
   *     |MagicPointerAreaSelect|Magic Pointer area selection; obtain perception information within the selected area.<br> **Since:** 26.1.0|
   *     |SceneModel|Invoke the scene classification model.<br> **Since:** 26.1.0|
   *     |FullScreenshot|Obtain a full-screen screenshot.<br> **Since:** 26.1.0|
   *
   *   * groupId Capability List<br>
   *     A set of capabilities preset for business scenarios. Business scenarios can be subscribed to in a unified manner, as follows:
   *
   *     |groupId Capability List|Corresponding Sub-Item Capability|Description|
   *     | ---- | ------ | ------|
   *     |SmartEdge|Article|Obtains the awareness information of the reading scenario.|
   *     |SmartEdge|ShortVideo|Obtains the awareness information of the short video scenario.|
   *     |SmartEdge|Todo|Obtains the awareness information of the to-do scenario.|
   *     |SmartEdge|Activity|Obtains the awareness information of basic services.|
   *     |CeliaMemory|Article|Obtains the awareness information of the reading scenario.|
   *     |SmartBar|SmartAutoFill|Intelligently fills the content of the page input box.|
   *     |StateAwareness|PrivacyWindow|Listen for whether there is a privacy window.|
   *     |StateAwareness|ModalDialog|Listen for whether there is a system modal dialog.|
   *     |StateAwareness|SystemNotification|Listen for whether there is a system notification.|
   *     |MagicPointer|NA|Magic Pointer hover perception.|
   *
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @systemapi
   * @stagemodelonly
   * @since 23 dynamic&static
   */
  export interface OnscreenAwarenessCap {
    /**
     * Capability list, including the capabilities for obtaining page content, page link, and text selection.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    capList?: string[];
    /**
     * Service group ID.
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    groupId?: string;
  }

  /**
   * Defines the list of onscreen awareness parameters, which is used to obtain onscreen information in specific 
   * scenarios. For example, a window ID is provided to collect application UI content and links.
   *
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @systemapi
   * @stagemodelonly
   * @since 23 dynamic&static
   */
  export interface OnscreenAwarenessOptions {  
    /**
     * List of awareness parameters. The parameter result is a key-value data object.
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    parameters?: Record<string, Object>;
  }

  /**
   * Defines a page information collection policy.
   *
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @systemapi
   * @stagemodelonly
   * @since 23 dynamic&static
   */
  export enum CollectStrategy {  
    /**
     * Collection is supported.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    ALLOW = 1 << 0,
    /**
     * Collection policy of the split-screen window on the application.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    SPLIT_SCREEN = 1 << 1,
    /**
     * Automatic collection is not supported.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    UNSUPPORTED_APP = 1 << 2,
    /**
     * Privacy window of the application.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    PRIVATE_WINDOW = 1 << 3,
    /**
     * VM application, which is a non-HarmonyOS application.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    ANCO_APP = 1 << 4,
    /**
     * Collection policies can be configured.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    ALLOW_USER_CHANGE = 1 << 5,
    /**
     * Application data can be collected.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    BUSINESS_APP = 1 << 6,
    /**
     * Floating window.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    FLOAT_SCREEN = 1 << 7,
    /**
     * Picture-in-picture mode.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    PIP_SCREEN = 1 << 8,
    /**
     * Desktop application.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    LAUNCHER = 1 << 9
  }

  /**
   * Provides page information, which includes:
   * 
   * * Basic page information, such as page content, links, and screenshots.
   * * Page entity information, such as the title and body of a page article.
   * * Page interaction information, such as clicks and scrolling.
   *
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @systemapi
   * @stagemodelonly
   * @since 23 dynamic&static
   */
  export interface AwarenessItem {  
    /**
     * Entity information of the awareness result, including the content, links, screenshots, and other entity 
     * information.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    itemInfo: Record<string, Object>;
  }

  /**
   * Provides entity information perceived, including content, links, images, and other types of entities.
   *
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @systemapi
   * @stagemodelonly
   * @since 23 dynamic&static
   */
  export interface EntityInfo {  
    /**
     * Name of the perceived entity, which is fixed.
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    entityName: string;
    /**
     * Entity information of the awareness result, including the content, links, images, and other entity information.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    entityInfo: Record<string, Object>;
  }
  
  /**
   * Returns the list of onscreen awareness information.
   *
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @systemapi
   * @stagemodelonly
   * @since 23 dynamic&static
   */
  export interface OnscreenAwarenessInfo {  
    /**
     * Return code. The default value **0** indicates success.
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    resultCode: int;
    /**
     * Timestamp for accessing a specified page, in milliseconds.
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    timestamp: long;
    /**
     * Application UID.
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    uid?: string;
    /**
     * Application bundle name.
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    bundleName?: string;
    /**
     * Application name.
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    appName?: string;
    /**
     * Mini program ID, for example, the mini program ID of a third-party application such as WeChat
     * or Alipay.
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    miniProgramId?: string;
    /**
     * Name of a third-party mini program.
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    miniProgramName?: string;
    /**
     * Application index.
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    appIndex?: int;
    /**
     * Application page ID.
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    pageId?: string;
    /**
     * Collection record ID.
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    sampleId?: string;
    /**
     * Page collection policy, which is the bitwise OR operation combination of
     * [CollectStrategy]{@link onScreen. CollectStrategy}.
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    collectStrategy?: int;
    /**
     * Display ID.
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    displayId?: long;
    /**
     * Window ID.
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    windowId?: int;
    /**
     * Page language information.
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    languageInfo?: string;
    /**
     * Page tag information.
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    pageTags?: string[];
    /**
     * Data item information.
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    items?: AwarenessItem[];
    /**
     * Entity information.
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    entityInfo?: EntityInfo[];
  }

  /**
   * Enumerates the screen page scenarios for data donation.
   *
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export enum OnscreenPageItemName {
    /**
     * Live streaming scenario.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    LIVE = 0,
  }

  /**
   * Enumerates the data item types of the screen page for data donation.
   *
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export enum OnscreenPageItemType {
    /**
     * Onscreen awareness.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    ONSCREEN_SCENARIO = 0,
  }

  /**
   * Enumerates the live streaming status.
   *
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export enum OnscreenLiveStatus {
    /**
     * Live streaming starts.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    START = 0,
    /**
     * Live streaming stops.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    STOP = 1,
    /**
     * Live streaming pauses.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    PAUSE = 2,
    /**
     * Live streaming resumes.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    RESUME = 3,
  }

  /**
   * Provides data donation data item information.
   *
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export interface OnscreenPageItemInfo {
    /**
     * Data item name.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    itemName: OnscreenPageItemName;
    /**
     * Data item type.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    itemType: OnscreenPageItemType;
    /**
     * Live streaming status.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    liveStatus?: OnscreenLiveStatus;
  }

  /**
   * Defines the data donation content of the onscreen page.
   *
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export interface OnscreenPageItem {
    /**
     * Data item information.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    itemInfo: OnscreenPageItemInfo;
  }

  /**
   * Provides onscreen page information.
   *
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export interface OnscreenPageInfo {
    /**
     * Application bundle name.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    bundleName: string;
    /**
     * Application name.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    appName: string;
    /**
     * Applet ID, for example, the ID of a WeChat or Alipay mini program. If this parameter is not set, the page is
     * not a mini-program page.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    miniProgramId?: string;
    /**
     * Name of a third-party mini program. If this parameter is not set, the page is not a mini-program page.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    miniProgramName?: string;
    /**
     * Application session ID.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    sessionId: long;
    /**
     * Data item information, which contains at least 1 and at most 50 data donation data items.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    items: OnscreenPageItem[];
  }

  /**
   * Provides the page information entry to update, which consists of the unique key of the page information
   * returned by declarePageInfo and the new page information.
   *
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export interface OnscreenPageInfoEntry {
    /**
     * Unique key of the page information returned by declarePageInfo.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    key: string;
    /**
     * Page information.
     *
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    info: OnscreenPageInfo;
  }

  /**
   * Enables proactive awareness on screen content and subscribes to a screen awareness result.
   *
   * @permission ohos.permission.GET_SCREEN_CONTENT [since 23 - 24]
   * @permission ohos.permission.GET_SCREEN_CONTENT or ohos.permission.ONSCREEN_AWARENESS [since 26.0.0]
   * @param { OnscreenAwarenessCap } capability - Onscreen awareness capability list.
   * @param { Callback<OnscreenAwarenessInfo[]> } callback - Callback function, which returns the onscreen
   *     <br> awareness result. The returned onscreen awareness information list **OnscreenAwarenessInfo[]**
   *     <br> contains a maximum of two awareness information items.
   * @param { OnscreenAwarenessOptions } [options] - Onscreen awareness parameter list.
   * @throws { BusinessError } 201 - Permission denied. An attempt was made to get page content forbidden by
   *     <br> permission: ohos.permission.GET_SCREEN_CONTENT or ohos.permission.ONSCREEN_AWARENESS.
   * @throws { BusinessError } 202 - Permission check failed. A non-system application uses the system API.
   * @throws { BusinessError } 801 - Capability not supported. Function can not work correctly due to limited
   *     <br> device capabilities.
   * @throws { BusinessError } 34000001 - Service exception.
   * @throws { BusinessError } 34000002 - The application or page is not supported.
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @systemapi
   * @stagemodelonly
   * @since 23 dynamic&static
   */
  function subscribe(capability: OnscreenAwarenessCap,
                     callback: Callback<OnscreenAwarenessInfo[]>, 
                     options?: OnscreenAwarenessOptions): void;

  /**
   * Disables proactive awareness on screen content and unsubscribes from a screen awareness result.
   *
   * @permission ohos.permission.GET_SCREEN_CONTENT [since 23 - 24]
   * @permission ohos.permission.GET_SCREEN_CONTENT or ohos.permission.ONSCREEN_AWARENESS [since 26.0.0]
   * @param { OnscreenAwarenessCap } capability - Onscreen awareness capability list.
   * @param { Callback<OnscreenAwarenessInfo[]> } [callback] - Callback to be unsubscribed. If omitted,
   *     <br> all callbacks of this awareness capability are removed. The returned onscreen awareness
   *     <br> information list **OnscreenAwarenessInfo[]** contains a maximum of two awareness
   *     <br> information items.
   * @throws { BusinessError } 201 - Permission denied. An attempt was made to get page content forbidden by
   *     <br> permission: ohos.permission.GET_SCREEN_CONTENT or ohos.permission.ONSCREEN_AWARENESS.
   * @throws { BusinessError } 202 - Permission check failed. A non-system application uses the system API.
   * @throws { BusinessError } 801 - Capability not supported. Function can not work correctly due to limited
   *     <br> device capabilities.
   * @throws { BusinessError } 34000001 - Service exception.
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @systemapi
   * @stagemodelonly
   * @since 23 dynamic&static
   */
  function unsubscribe(capability: OnscreenAwarenessCap, callback?: Callback<OnscreenAwarenessInfo[]>): void;

  /**
   * Proactively triggers screen content awareness and obtains the current screen awareness result.
   *
   * @permission ohos.permission.GET_SCREEN_CONTENT [since 23 - 24]
   * @permission ohos.permission.GET_SCREEN_CONTENT or ohos.permission.ONSCREEN_AWARENESS [since 26.0.0]
   * @param { OnscreenAwarenessCap } capability - Onscreen awareness capability list.
   * @param { OnscreenAwarenessOptions } [options] - Onscreen awareness parameter list.
   * @returns { Promise<OnscreenAwarenessInfo> } Promise used to return the onscreen awareness result.
   * @throws { BusinessError } 201 - Permission denied. An attempt was made to get page content forbidden by
   *     <br> permission: ohos.permission.GET_SCREEN_CONTENT or ohos.permission.ONSCREEN_AWARENESS.
   * @throws { BusinessError } 202 - Permission check failed. A non-system application uses the system API.
   * @throws { BusinessError } 801 - Capability not supported. Function can not work correctly due to limited
   *     <br> device capabilities.
   * @throws { BusinessError } 34000001 - Service exception.
   * @throws { BusinessError } 34000002 - The application or page is not supported.
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @systemapi
   * @stagemodelonly
   * @since 23 dynamic&static
   */
  function trigger(capability: OnscreenAwarenessCap, 
                   options?: OnscreenAwarenessOptions): Promise<OnscreenAwarenessInfo>;

  /**
   * Proactively triggers screen content awareness to obtain page information.
   *
   * The capList capability list supported by the capture API is as follows:
   * |capList Capability List|Description|
   * | ---- | ------ |
   * |UiImage|Obtains the sub-image information in the page.|
   * |QuickSnap|Obtains the screenshot information.|
   * |UiTree|Obtains the page JSON tree information.<br> **Since:** 26.0.0|
   *
   * @permission ohos.permission.GET_SCREEN_CONTENT [since 23 - 24]
   * @permission ohos.permission.GET_SCREEN_CONTENT or ohos.permission.ONSCREEN_AWARENESS [since 26.0.0]
   * @param { OnscreenAwarenessCap } capability - Onscreen awareness capability list. For details, see
   *     <br> the following supported capability list.
   * @param { OnscreenAwarenessOptions } [options] - Onscreen awareness parameter list.
   * @returns { Promise<OnscreenAwarenessInfo[]> } Promise used to return the onscreen awareness result.
   *     <br>The returned onscreen awareness information list **OnscreenAwarenessInfo[]** contains a
   *     <br> maximum of two awareness information items.
   * @throws { BusinessError } 201 - Permission denied. An attempt was made to get page content forbidden by
   *     <br> permission: ohos.permission.GET_SCREEN_CONTENT or ohos.permission.ONSCREEN_AWARENESS.
   * @throws { BusinessError } 202 - Permission check failed. A non-system application uses the system API.
   * @throws { BusinessError } 801 - Capability not supported. Function can not work correctly due to limited
   *     <br> device capabilities.
   * @throws { BusinessError } 34000001 - Service exception.
   * @throws { BusinessError } 34000002 - The application or page is not supported.
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @systemapi
   * @stagemodelonly
   * @since 23 dynamic&static
   */
  function capture(capability: OnscreenAwarenessCap, 
                   options?: OnscreenAwarenessOptions): Promise<OnscreenAwarenessInfo[]>;
  
  /**
   * Proactively triggers screen behavior interaction to identify screen behaviors and return behavior receipts. For
   * example, after a link is clicked, the system accurately jumps to the specified paragraph and
   * highlights the text based on the receipt information.
   *
   * The capList capability list supported by the interact API is as follows:
   * |capList Capability List|Description|
   * | ---- | ------ |
   * |JumpContext|Highlights and jumps to the specified context.|
   * |InjectEvent|Injects an event. When the capList capability list is **InjectEvent**, the options field is mandatory, and its content must comply with the **InjectEvent** option specification (see the example for details). If options does not comply with the specification, the injection operation fails and error code 34000001 is returned.<br> **Since:** 26.0.0|
   * |SmartAutoFill|Intelligently fills in the page input box content. When the capList capability list is **SmartAutoFill**, options must contain the **autoFillItems** array (see the example for details); otherwise, the fill operation fails and error code 34000001 is returned.<br> **Since:** 26.0.0|
   *
   * @permission ohos.permission.GET_SCREEN_CONTENT [since 23 - 24]
   * @permission ohos.permission.GET_SCREEN_CONTENT or ohos.permission.ONSCREEN_AWARENESS [since 26.0.0]
   * @param { OnscreenAwarenessCap } capability - Onscreen awareness capability list. For details, see the following
   *     <br> supported capability list.
   * @param { OnscreenAwarenessOptions } [options] - Onscreen awareness parameter list.
   * @returns { Promise<OnscreenAwarenessInfo[]> } Promise used to return the onscreen awareness result. The returned
   *     <br> onscreen awareness information list **OnscreenAwarenessInfo[]** contains a maximum of two awareness
   *     <br> information items.
   * @throws { BusinessError } 201 - Permission denied. An attempt was made to get page content forbidden by
   *     <br> permission: ohos.permission.GET_SCREEN_CONTENT or ohos.permission.ONSCREEN_AWARENESS.
   * @throws { BusinessError } 202 - Permission check failed. A non-system application uses the system API.
   * @throws { BusinessError } 801 - Capability not supported. Function can not work correctly due to limited
   *     <br> device capabilities.
   * @throws { BusinessError } 34000001 - Service exception.
   * @throws { BusinessError } 34000002 - The application or page is not supported.
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @systemapi
   * @stagemodelonly
   * @since 23 dynamic&static
   */
  function interact(capability: OnscreenAwarenessCap, 
                   options?: OnscreenAwarenessOptions): Promise<OnscreenAwarenessInfo[]>;

   /**
    * Proactively triggers screen content awareness to obtain the screen content for snapshot analysis.
    *
    * The groupId capability list supported by the apperceive API is as follows:
    * |groupId Capability List|Corresponding Sub-Item Capability|Description|
    * | ---- | ------ | ------|
    * |SmartEdge|Article|Obtains the reading scenario awareness information.|
    * |SmartEdge|ShortVideo|Obtains the short video scenario awareness information.|
    * |SmartEdge|Todo|Obtains the to-do scenario awareness information.|
    * |SmartEdge|Activity|Obtains the basic service awareness information.|
    * |CeliaMemory|Article|Obtains the reading scenario awareness information.|
    * |MagicPointer|MagicPointerClick|Obtain perception information within the clicked area.|
    * |MagicPointer|MagicPointerAreaSelect|Obtain perception information within the selected area.|
    *
    * @permission ohos.permission.GET_SCREEN_CONTENT [since 23 - 24]
    * @permission ohos.permission.GET_SCREEN_CONTENT or ohos.permission.ONSCREEN_AWARENESS [since 26.0.0]
    * @param { OnscreenAwarenessCap } capability - Onscreen awareness capability list. For details, see the following
    *     <br> supported capability list.
    * @param { OnscreenAwarenessOptions } [options] - Onscreen awareness parameter list.
    * @returns { Promise<OnscreenAwarenessInfo[]> } Promise used to return the onscreen awareness result. The returned
    *     <br> onscreen awareness information list **OnscreenAwarenessInfo[]** contains a maximum of two awareness
    *     <br> information items.
    * @throws { BusinessError } 201 - Permission denied. An attempt was made to get page content forbidden by
    *     <br> permission: ohos.permission.GET_SCREEN_CONTENT or ohos.permission.ONSCREEN_AWARENESS.
    * @throws { BusinessError } 202 - Permission check failed. A non-system application uses the system API.
    * @throws { BusinessError } 801 - Capability not supported. Function can not work correctly due to limited
    *     <br> device capabilities.
    * @throws { BusinessError } 34000001 - Service exception.
    * @throws { BusinessError } 34000002 - The application or page is not supported.
    * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
    * @systemapi
    * @stagemodelonly
    * @since 23 dynamic&static
    */
   function apperceive(capability: OnscreenAwarenessCap, 
                   options?: OnscreenAwarenessOptions): Promise<OnscreenAwarenessInfo[]>;

  /**
   * Returns the status of the permission for reading screen information.
   *
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @systemapi
   * @stagemodelonly
   * @since 23 dynamic&static
   */
  export interface ReadingScreenPermissionStatus {  
    /**
     * Whether screen reading is allowed. **0**: no; **1**: yes.
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    readingState: int;
    /**
     * If the screen cannot be read, the corresponding status code is returned. For details, see
     * CollectStrategy.
     * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
     * @systemapi
     * @stagemodelonly
     * @since 23 dynamic&static
     */
    readingCode?: int;
  }
  
  /**
   * Enables the screen content access permission monitoring and returns the permission status in real time.
   *
   * @permission ohos.permission.GET_SCREEN_CONTENT
   * @param { Callback<ReadingScreenPermissionStatus> } callback - Callback used to return the status of the permission
   *     <br> for reading screen information.
   * @throws { BusinessError } 201 - Permission denied. An attempt was made to get page content forbidden by
   *     <br> permission: ohos.permission.GET_SCREEN_CONTENT.
   * @throws { BusinessError } 202 - Permission check failed. A non-system application uses the system API.
   * @throws { BusinessError } 801 - Capability not supported. Function can not work correctly due to limited
   *     <br> device capabilities.
   * @throws { BusinessError } 34000001 - Service exception.
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @systemapi
   * @stagemodelonly
   * @since 23 dynamic&static
   */
  function onReadingScreenPermissionListener(callback: Callback<ReadingScreenPermissionStatus>): void;

  /**
   * Disables the screen content access permission monitoring.
   *
   * @permission ohos.permission.GET_SCREEN_CONTENT
   * @param { Callback<ReadingScreenPermissionStatus> } [callback] - Callback for the screen content access permission
   *     <br> event. The callback to be unsubscribed from must be the same as the one passed in during subscription. If
   *     <br> this parameter is not specified, all callbacks currently listening for this event are unsubscribed from.
   * @throws { BusinessError } 201 - Permission denied. An attempt was made to get page content forbidden by
   *     <br> permission: ohos.permission.GET_SCREEN_CONTENT.
   * @throws { BusinessError } 202 - Permission check failed. A nonsystem application uses the system API.
   * @throws { BusinessError } 801 - Capability not supported. Function can not work correctly due to limited
   *     <br> device capabilities.
   * @throws { BusinessError } 34000001 - Service exception.
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @systemapi
   * @stagemodelonly
   * @since 23 dynamic&static
   */
  function offReadingScreenPermissionListener(callback?: Callback<ReadingScreenPermissionStatus>): void;

  /**
   * Declares the current page status.
   *
   * @param { OnscreenPageInfo } info - Page information.
   * @returns { Promise<string> } Promise used to return the system-generated unique key of the page information.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 34000001 - Service exception.
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function declarePageInfo(info: OnscreenPageInfo): Promise<string>;

  /**
   * Updates the current page status.
   *
   * @param { OnscreenPageInfoEntry[] } infoList - Page information entry list. Each entry consists of the unique key
   *     <br> of the page information returned by declarePageInfo and the new page information. The list contains
   *     <br> 1 to 50 entries.
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 34000001 - Service exception.
   * @syscap SystemCapability.MultimodalAwareness.OnScreenAwareness
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function updatePageInfo(infoList: OnscreenPageInfoEntry[]): Promise<void>;
}
export default onScreen;
