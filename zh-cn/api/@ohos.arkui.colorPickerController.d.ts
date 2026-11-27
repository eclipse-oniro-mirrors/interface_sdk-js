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
 * 全局取色结果对象，包含取色的基本信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export interface PickedColorInfo {
  /**
   * 色值。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  color: common2D.Color;
 
  /**
   * 色域空间。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  colorSpace: colorSpaceManager.ColorSpace;
 
  /**
   * 时间戳，自系统启动以来经过的时间，单位：ms。
   * 单位为：毫秒。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  timestamp: number;
 
  /**
   * 颜色的亮度。
   * 单位为：尼特。默认值：0。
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
 * **colorPickerController**模块提供全局取色能力。
 * 应用程序调用{@link colorPickerController.pickForResult}启动取色流程后，
 * 屏幕上在指定初始位置出现取色环，并跟随用户手指或手写笔移动。
 * 当用户抬起手指或手写笔时，返回最后一次指向位置的颜色值。
 *
 * 本接口同时支持SDR和HDR色彩格式。
 * 当取色像素为HDR内容时，返回的{@link PickedColorInfo.brightness}可用。
 *
 * > **说明**
 * >
 * > -仅支持触摸屏/手写笔设备。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
declare namespace colorPickerController {
  /**
   * 全局取色，支持SDR和HDR格式。
   * 屏幕上在指定初始位置出现取色环，并跟随用户手指或手写笔移动。
   * 当用户抬起手指或手写笔时，返回最后一次指向位置的颜色值。
   * 使用Promise异步回调。
   *
   * @param { number } [x] - 颜色拾取器的初始x轴坐标。
   *     取值范围：0~屏幕的实际宽度，取值超出上限取屏幕的实际宽度。
   *     <br>单位为：像素（px）。默认值：100。
   * @param { number } [y] - 取色器初始位置的y轴坐标。
   *     取值范围：0~屏幕的实际高度，取值超出上限取屏幕的实际高度。
   *     <br>单位为：像素（px）。默认值：100。
   * @param { boolean } [showValue] - 是否显示RGB值。
   *     true：显示RGB值，false：不显示RGB值。
   *     <br>默认值：默认值：false。
   * @returns { Promise<PickedColorInfo> } Promise对象，返回取色执行的结果。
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
