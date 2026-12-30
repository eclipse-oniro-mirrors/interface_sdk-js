'use static';
/*
 * Copyright (c) 2025 Huawei Device Co., Ltd.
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
 * @file
 * @kit ArkUI
 */
import { ResourceColor, BorderRadiuses, LocalizedBorderRadiuses } from './units';
import { CommonMethod, PickerComponentTextStyle } from './common';
import { LengthMetrics } from './../Graphics';
import { AttributeModifier } from './common';
import { ComponentBuilder, CustomBuilder, CustomBuilderT, Builder } from './builder';
/**
 * Defines the options of Picker.
 *
 * @interface UIPickerComponentOptions
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface UIPickerComponentOptions {
  /**
   * Current selected subscript.
   *
   * @type { ?int }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  selectedIndex?: int;
}

/**
 * Callback of Picker item is selected event.
 *
 * @typedef {function} OnUIPickerComponentCallback
 * @param { int } selectedIndex - Index of the selected item.
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare type OnUIPickerComponentCallback = (selectedIndex: int) => void;

/**
 * PickerIndicatorType
 *
 * @enum { int }
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare enum PickerIndicatorType {
  /**
   * Background marks the selected item.
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  BACKGROUND = 0,
  /**
   * Divider marks the selected item.
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  DIVIDER = 1
}

/**
 * Defines the options of Indicator style.
 *
 * @interface PickerIndicatorStyle
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface PickerIndicatorStyle {
  /**
   * The type of indicator.
   *
   * @type { PickerIndicatorType } type
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  type: PickerIndicatorType;

  /**
   * The width of Divider stroke.
   *
   * @type { ?LengthMetrics } strokeWidth
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  strokeWidth?: LengthMetrics;

  /**
   * The color of Divider.
   *
   * @type { ?ResourceColor } dividerColor
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  dividerColor?: ResourceColor;

  /**
   * The startMargin of Divider.
   *
   * @type { ?LengthMetrics } startMargin
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  startMargin?: LengthMetrics;

  /**
   * The endMargin of Divider.
   *
   * @type { ?LengthMetrics } endMargin
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  endMargin?: LengthMetrics;

  /**
   * Define the background color of selected item.
   *
   * @type { ?ResourceColor } backgroundColor
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  backgroundColor?: ResourceColor;

  /**
   * Defines the border radius of selected items.
   *
   * @type { ?(LengthMetrics | BorderRadiuses | LocalizedBorderRadiuses) } borderRadius
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  borderRadius?: LengthMetrics | BorderRadiuses | LocalizedBorderRadiuses;
}

/**
 * Defines the Picker component attributes.
 *
 * @extends CommonMethod
 * @interface UIPickerComponentAttribute
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface UIPickerComponentAttribute extends CommonMethod {
  /**
   * Sets the UI picker component options.
   *
   * @param { UIPickerComponentOptions } [options] - picker options.
   * @returns { UIPickerComponentAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @unpublished
   * @stagemodelonly
   * @since 26.0.1 staticonly
   */
  default setUIPickerComponentOptions(options?: UIPickerComponentOptions): this;
  /**
   * This event is triggered when a Picker item is selected.
   *
   * @param { OnUIPickerComponentCallback | undefined } callback - The callback of onChange.
   * @returns { UIPickerComponentAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  default onChange(callback: OnUIPickerComponentCallback | undefined): UIPickerComponentAttribute;

  /**
   * This event is triggered when a Picker item is selected and scrolling has stopped.
   *
   * @param { OnUIPickerComponentCallback | undefined } callback - The callback of onScrollStop.
   * @returns { UIPickerComponentAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  default onScrollStop(callback: OnUIPickerComponentCallback | undefined): UIPickerComponentAttribute;

  /**
   * Can scroll loop if true is set, on the contrary it can not.
   *
   * @param { boolean | undefined } isLoop
   * @returns { UIPickerComponentAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  default canLoop(isLoop: boolean | undefined): UIPickerComponentAttribute;

  /**
   * Sets whether to enable haptic feedback.
   *
   * To enable haptic feedback, you must declare the following permission under **requestPermissions** in
   * **module** in **src/main/module.json5** of the project.
   * "requestPermissions": [{"name": "ohos.permission.VIBRATE"}]
   *
   * @param { boolean | undefined } enable - Whether to enable haptic feedback.
   * <br/>- **true**: Enable haptic feedback.
   * <br/>- **false**: Disable haptic feedback.
   * <br/>Default value: **true**
   * <br/>If the value of **enable** is **undefined**, the default value is used.
   * <br/>After this function is enabled, whether haptic feedback is available depends on the hardware support of the system.
   * @returns { UIPickerComponentAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  default enableHapticFeedback(enable: boolean | undefined): UIPickerComponentAttribute;

  /**
   * Sets the indicator's type and style.
   *
   * @param { PickerIndicatorStyle | undefined } style
   * @returns { UIPickerComponentAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  default selectionIndicator(style: PickerIndicatorStyle | undefined): UIPickerComponentAttribute;

  /**
   * Set the attribute modifier
   *
   * @param { AttributeModifier<UIPickerComponentAttribute> | AttributeModifier<CommonMethod> | undefined } modifier
   * @returns { UIPickerComponentAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  default attributeModifier(modifier: AttributeModifier<UIPickerComponentAttribute> | AttributeModifier<CommonMethod> | undefined): this;
  /**
   * Sets the height of each item.
   *
   * @param { LengthMetrics | undefined } height - Height of each item.
   * @returns { UIPickerComponentAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 26.0.0 static
   */
  default itemHeight(height: LengthMetrics | undefined): this;

  /**
   * Sets the total number of visible items.
   *
   * @param { int | undefined } count - The total number of visible items.
   * @returns { UIPickerComponentAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 26.0.0 static
   */
  default displayedItemCount(count: int | undefined): this;

  /**
   * Sets the text style of the selected item.
   *
   * Default value:
   * {
   * color: $r('sys.color.font_primary'),
   * font: {
   * size: '20fp',
   * weight: FontWeight.Normal
   * },
   * overflow: TextOverflow.Clip
   * }
   *
   * @param { PickerComponentTextStyle | undefined } style
   * @returns { UIPickerComponentAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 26.1.0 static
   */
  default selectedTextStyle(style: PickerComponentTextStyle | undefined): UIPickerComponentAttribute;
}

/**
 * Defines the Picker container.
 *
 * @param { UIPickerComponentOptions } [options] - picker options.
 * @param { CustomBuilder } [content_]
 * @returns { UIPickerComponentAttribute } - The attribute of the Picker.
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
@ComponentBuilder
export declare function UIPickerComponent(
    options?: UIPickerComponentOptions,
    content_?: CustomBuilder
): UIPickerComponentAttribute;
/**
 * Defines the UIPickerComponent component. It requires call setUIPickerComponentOptions at start of the component
 * attribute set-up. and it requires call applyAttributeFinish at the end of the component attribute set-up.
 *
 * @param { CustomBuilderT<UIPickerComponentAttribute> } style - the callback to set up component's attribute.
 * @param { CustomBuilder } [content_]
 * @returns { UIPickerComponentAttribute } The attribute of the UIPickerComponent.
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @unpublished
 * @stagemodelonly
 * @since 26.0.1 staticonly
 * @noninterop
 */
@Builder
export declare function UIPickerComponent(
  style: CustomBuilderT<UIPickerComponentAttribute>,
  content_?: CustomBuilder
): UIPickerComponentAttribute;
