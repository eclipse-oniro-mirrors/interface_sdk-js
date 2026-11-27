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
 * @file
 * @kit ArkUI
 */
 
import common2D from '@ohos.graphics.common2D';
import colorSpaceManager from '@ohos.graphics.colorSpaceManager';
 
/**
 * Global color picking result object, containing the basic information of the picked color.
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export interface PickedColorInfo {
  /**
   * Color value.
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  color: common2D.Color;
 
  /**
   * Color space.
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  colorSpace: colorSpaceManager.ColorSpace;
 
  /**
   * Timestamp, elapsed time since system startup, in ms.
   * Unit: ms.
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  timestamp: number;
 
  /**
   * Color brightness, in nit.
   * Available when the picked pixel is HDR content.
   * Unit: nit. Default value: 0.
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  brightness?: number;
}
 
/**
 * The **colorPickerController** module provides global color picking capability.
 * After an application calls {@link colorPickerController.pickForResult} to start the color picking
 * process, a color ring appears on the screen at the specified initial position.
 * The ring follows the user's finger or stylus movement.
 * When the user lifts the finger or stylus, the color of the last pointing position is returned.
 *
 * This API supports both SDR and HDR color formats.
 * The returned {@link PickedColorInfo.brightness} is available when the picked pixel is HDR content.
 *
 * > **NOTE**
 * > - Only touchscreen/stylus devices are supported.
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
declare namespace colorPickerController {
  /**
   * Picks color globally, supporting both SDR and HDR formats.
   * A color ring appears on the screen at the specified initial position and follows the user's
   * finger or stylus movement.
   * When the user lifts the finger or stylus, the color of the last pointing position is returned.
   * Uses Promise for asynchronous callback.
   *
   * @param { number } [x] - Initial x-axis coordinate of the color picker.
   *     Value range: 0 to actual screen width.
   *     If the value exceeds the upper limit, the actual screen width is used.
   *     <br>Unit: px. Default value: 100.
   * @param { number } [y] - Initial y-axis coordinate of the color picker.
   *     Value range: 0 to actual screen height.
   *     If the value exceeds the upper limit, the actual screen height is used.
   *     <br>Unit: px. Default value: 100.
   * @param { boolean } [showValue] - Whether to display RGB values in real time.
   *     true: display; false: do not display.
   *     <br>Default value: false.
   * @returns { Promise<PickedColorInfo> } Promise used to return the color picking result.
   * @throws { BusinessError } 801 - Capability not supported on current device.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  function pickForResult(x?: number, y?: number, showValue?: boolean): Promise<PickedColorInfo>;
}
 
export default colorPickerController;
