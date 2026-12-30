
'use static';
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
 * @file
 * @kit ArkUI
 */

import { RecordData } from './@ohos.base';

import { VoidCallback } from '@ohos.arkui.component';

import { Callback } from './@ohos.base';

/**
 * Used to do observer layout and draw event for component.
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
declare namespace inspector {

  /**
   * The ComponentObserver is used to listen for layout, draw and drawChildren events.
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  interface ComponentObserver {

    /**
     * Registers a callback with the corresponding query condition by using the handle.
     * This callback is triggered when the component layout complete.
     *
     * @param { VoidCallback } callback - callback of the listened event.
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    onLayout(callback: VoidCallback): void;

    /**
     * Deregisters a callback with the corresponding query condition by using the handle.
     * This callback is not triggered when the component layout complete.
     *
     * @param { VoidCallback } [callback] - callback of the listened event.
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    offLayout(callback?: VoidCallback): void;

    /**
     * Registers a callback with the corresponding query condition by using the handle.
     * This callback is triggered when the component draw complete.
     *
     * @param { VoidCallback } callback - callback of the listened event.
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    onDraw(callback: VoidCallback): void;

    /**
     * Deregisters a callback with the corresponding query condition by using the handle.
     * This callback is not triggered when the component draw complete.
     *
     * @param { VoidCallback } [callback] - callback of the listened event.
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    offDraw(callback?: VoidCallback): void;

    /**
     * Registers a callback with the corresponding query condition by using the handle.
     * This callback is triggered when the child of component draw complete.
     *
     * @param { VoidCallback } callback - callback of the listened event.
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    onDrawChildren(callback: VoidCallback): void;

    /**
     * Deregisters a callback with the corresponding query condition by using the handle.
     * This callback is not triggered when the child of component draw complete.
     *
     * @param { VoidCallback } [callback] - callback of the listened event.
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    offDrawChildren(callback?: VoidCallback): void;

    /**
     * Registers a callback with the corresponding query condition by using the handle.
     * This callback is triggered when the child of component draw complete.
     *
     * @param { Callback<int[]> } callback - callback of the listened event.
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 24 static
     */
    onDrawChildren(callback: Callback<int[]>): void;

    /**
     * Deregisters a callback with the corresponding query conditiion by using the handle.
     * This callback is not triggered when the child of component draw complete.
     *
     * @param { Callback<int[]> } [callback] - callback of the listened event.
     *     <br>Default value undefined
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 24 static
     */
    offDrawChildren(callback?: Callback<int[]>): void;

    /**
     * Registers a callback with the corresponding query condition by using the handle.
     * This callback is triggered when the child of component layout complete.
     *
     * @param { VoidCallback } callback - callback of the listened event.
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    onLayoutChildren(callback: VoidCallback): void;

    /**
     * Deregisters a callback with the corresponding query condition by using the handle.
     * This callback is not triggered when the child of component layout complete.
     *
     * @param { VoidCallback } [callback] - callback of the listened event.
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    offLayoutChildren(callback?: VoidCallback): void;
  }

  /**
   * Obtains all attributes of the component with the specified ID, excluding the information about child
   * components.
   *
   * This API is intended for application testing purposes only. It is recommended that you call this API after
   * application startup and layout completion. The API requires significant processing time. Avoid using it.
   *
   * @param { string } id - ID of the component whose attributes are to be obtained.
   * @returns { string } JSON string of the component attribute list.<br>**Note:**<br>The string information contains
   *     the tag and ID of the component, the position information (coordinates relative to the upper left corner of
   *     the window), and the attribute information contained in the component (for test inspection). For the meaning
   *     of each field in the component, see the return value description of getInspectorInfo.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   * @test
   */
  function getInspectorByKey(id: string): string;

  /**
   * Obtains the component tree and component attributes.
   *
   * This API is intended for application testing purposes only. It is recommended that you call this API after
   * application startup and layout completion. The API requires significant processing time. Avoid using it.
   *
   * @returns { RecordData } JSON object of the component tree and component attribute list. For details about each
   *     field in the component, see the return value description of getInspectorInfo.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   * @test
   */
  function getInspectorTree(): RecordData;

  /**
   * Sends an event to the component with the specified ID.
   *
   * @param { string } id - ID of the component for which the event is to be sent.
   * @param { int } action - Type of the event to be sent. The options are as follows: Click event: 10 LongClick: 11.
   * @param { string } params - Event parameters. If there is no parameter, pass an empty string "".
   * @returns { boolean }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   * @test
   */
  function sendEventByKey(id: string, action: int, params: string): boolean;
}

export default inspector;

/**
 * export function getInspectorByKey from inspector namespace and provide it for kit ArkUI.
 * @constant
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare const GETINSPECTORBYKEY: (id: string) => string;

/**
 * export function getInspectorTree from inspector namespace and provide it for kit ArkUI.
 * @constant
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare const GETINSPECTORTREE: () => RecordData;

/** 
 * export function sendEventByKey from inspector namespace and provide it for kit ArkUI. 
 * @constant 
 * @syscap SystemCapability.ArkUI.ArkUI.Full 
 * @stagemodelonly 
 * @since 23 static 
 */ 
export declare const SENDEVENTBYKEY: (id: string, action: int, params: string) => boolean;