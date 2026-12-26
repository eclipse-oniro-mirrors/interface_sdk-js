/*
 * Copyright (c) 2024 Huawei Device Co., Ltd.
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
 * limitations under the License.@
 */

/**
 * 分段按钮组件用于创建页签型、单选或多选的胶囊型分段按钮，支持文本、图标、Symbol等多种选项类型及图文混合配置，可自定义字体、颜色、圆角等样式。页签型分段按钮适用于页签切换场景，单选胶囊型分段按钮适用于单选切换场景，多选胶囊型分段按
 * 钮适用于多选筛选场景。
 *
 * ###### 子组件
 *
 * 无
 *
 * ###### 属性
 *
 * 不支持[通用属性]{@link CommonMethod}。
 *
 * ###### 事件
 *
 * 不支持[通用事件]{@link CommonMethod}。
 *
 * @file
 * @kit ArkUI
 */

import { ColorMetrics, LengthMetrics } from '@ohos.arkui.node';

import { ImageModifier, SymbolGlyphModifier, TextModifier } from '@ohos.arkui.modifier';

import { SizeT } from '@ohos.arkui.node';

import uiMaterial from './@ohos.arkui.uiMaterial';

/**
 * 拖拽交互模式枚举，用于设置单选分段按钮的拖拽方式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export declare enum SegmentButtonV2InteractionMode {
  /**
   * 跟手拖拽。从当前选中项开始拖拽时，选中项背景连续跟随手指移动，选中项下标在拖拽过程中保持不变，
   * 在手指抬起时通过$selectedIndex通知更新。未配置backgroundSystemMaterial时，开启该模式不会增加材质形变或光源效果。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  FOLLOWING_DRAG = 0,

  /**
   * 普通拖拽。从当前选中项开始拖拽时，选中项背景按选项位置过渡，在手指拖拽跨项时通过$selectedIndex通知更新选中项下标。
   * 配置backgroundSystemMaterial时，保留原材质反馈（包括配置的光源效果）。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  NORMAL_DRAG = 1
}

/**
* 配置分段按钮选项参数。
*
* > **说明**
* >
* > 1. 当配置`symbol`和`icon`时，`symbol`的显示优先级更高。
* >
* > 2. 当`symbol`和`symbolModifier`同时设置HM Symbol资源时，`symbolModifier`设置的资源具有更高的显示优先级。
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 18 dynamic
 * @noninterop
 */
export interface SegmentButtonV2ItemOptions {
  /**
   * 分段按钮选项文本。
   *
   * 默认值：undefined
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  text?: ResourceStr;

  /**
   * 分段按钮选项图片类型图标。
   *
   * 默认值：undefined
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  icon?: ResourceStr;

  /**
   * 分段按钮选项的HM Symbol类型图标。
   *
   * 默认值：undefined
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  symbol?: Resource;

  /**
   * 分段按钮选项是否可用。
   *
   * 默认值：true
   *
   * true：可用；false：不可用。
   *
   * 值为undefined时，按默认值处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  enabled?: boolean;

  /**
   * 分段按钮选项文本属性样式修改器。
   *
   * 默认值：undefined
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  textModifier?: TextModifier;

  /**
   * 分段按钮选项图片类型图标属性的样式修改器。
   *
   * 默认值：undefined
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  iconModifier?: ImageModifier;

  /**
   * 分段按钮选项HM Symbol类型图标属性样式修改器。
   *
   * 默认值：undefined
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  symbolModifier?: SymbolGlyphModifier;

  /**
   * 分段按钮选项的无障碍文本[accessibilityText]{@link CommonMethod#accessibilityText(value: string)}。
   *
   * 默认值：""
   *
   * 值为undefined时，按默认值处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  accessibilityText?: ResourceStr;

  /**
   * 分段按钮选项无障碍说明[accessibilityDescription]{@link CommonMethod#accessibilityDescription(value: string)}。
   *
   * 默认值：""
   *
   * 值为undefined时，按默认值处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  accessibilityDescription?: ResourceStr;

  /**
   * 分段按钮选项无障碍重要性[accessibilityLevel]{@link CommonMethod#accessibilityLevel}。
   *
   * 默认值："auto"
   *
   * 值为undefined时，按默认值处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  accessibilityLevel?: string;
}

/**
* 单选分段按钮选中项变更时调用的回调函数类型。
*
 * @param { number } selectedIndex - 分段按钮选项下标。第一项编号为0，之后按顺序递增。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 18 dynamic
 * @noninterop
 */
export type OnSelectedIndexChange = (selectedIndex: number) => void;

/**
* 多选分段按钮选中项变更时调用的回调函数类型。
*
 * @param { number[] } selectedIndexes - 分段按钮被选中项的下标集合，第一项编号为0，之后按顺序递增。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 18 dynamic
 * @noninterop
 */
export type OnSelectedIndexesChange = (selectedIndexes: number[]) => void;

/**
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 18 dynamic
 * @noninterop
 */
@ObservedV2
export declare class SegmentButtonV2Item {
  /**
   * 分段按钮选项文本。<br/>
   * 默认值：undefined
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Trace
  text?: ResourceStr;

  /**
   * 分段按钮选项图片类型图标。<br/>
   * 默认值：undefined
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Trace
  icon?: ResourceStr;

  /**
   * 分段按钮选项的HM Symbol类型图标。<br/>
   * 默认值：undefined
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Trace
  symbol?: Resource;

  /**
   * 分段按钮选项是否可用。<br/>
   * 默认值：true<br/>
   * true：可用；false：不可用。<br/>
   * 值为undefined时，按默认值处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Trace
  enabled: boolean;

  /**
   * 分段按钮选项文本属性样式修改器。<br/>
   * 默认值：undefined
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Trace
  textModifier?: TextModifier;

  /**
   * 分段按钮选项图片类型图标属性的样式修改器。<br/>
   * 默认值：undefined
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Trace
  iconModifier?: ImageModifier;

  /**
   * 分段按钮选项HM Symbol类型图标属性样式修改器。<br/>
   * 默认值：undefined
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Trace
  symbolModifier?: SymbolGlyphModifier;

  /**
   * 分段按钮选项的无障碍文本[accessibilityText]{@link CommonMethod#accessibilityText(value: string)}。<br/>
   * 默认值：""<br/>
   * 值为undefined时，按默认值处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Trace
  accessibilityText?: ResourceStr;

  /**
   * 分段按钮选项的无障碍说明[accessibilityDescription]{@link CommonMethod#accessibilityDescription(value: string)}。
   * <br/>
   * 默认值：""<br/>
   * 值为undefined时，按默认值处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Trace
  accessibilityDescription?: ResourceStr;

  /**
   * 分段按钮选项的无障碍重要性[accessibilityLevel]{@link CommonMethod#accessibilityLevel}。<br/>
   * 默认值："auto"<br/>
   * 值为undefined时，按默认值处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Trace
  accessibilityLevel?: string;

  /**
   * 构造函数。
   *
   * @param { SegmentButtonV2ItemOptions } options - 分段按钮选项配置参数。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  constructor(options: SegmentButtonV2ItemOptions);

  /**
   * 检查分段按钮选项是否已配置文本和图标。与[hasHybrid]{@link SegmentButtonV2Items#hasHybrid}的区别：hasHybrid用于检查整个选项集合是否包含图文混合选项，本接口用于检查单个选
   * 项是否已配置文本和图标。
   *
   * @returns { boolean } 选项是否有图文混合配置。<br>
   *     true：有图文混合配置；false：无图文混合配置。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  get isHybrid(): boolean;
}

/**
 * 分段按钮选项集合。
 *
 * 继承自 Array\<SegmentButtonV2Item>
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 18 dynamic
 * @noninterop
 */
@ObservedV2
export declare class SegmentButtonV2Items extends Array<SegmentButtonV2Item> {
  /**
   * 构造函数。
   *
   * @param { SegmentButtonV2ItemOptions[] } items - 分段按钮选项配置参数集合。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  constructor(items: SegmentButtonV2ItemOptions[]);

  /**
   * 是否包含图文混合选项。
   * 
   * @returns { boolean } 是否包含图文混合选项。<br>
   *     true：有图文混合选项；false：无图文混合选项。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  get hasHybrid(): boolean;
}

/**
 * > **说明：**
 * >
 * > 从API版本26.0.0开始，backgroundSystemMaterial设置自动反色的系统材质时，itemFontColor、itemSelectedFontColor、
 * > itemIconFillColor、itemSelectedIconFillColor、itemSymbolFontColor、
 * > itemSelectedSymbolFontColor使用支持反色的特殊系统资源，颜色自动适配到材质背景色的反色。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 18 dynamic
 * @noninterop
 */
@ComponentV2
export declare struct TabSegmentButtonV2 {
  /**
   * 配置分段按钮的选项集合信息。<br/>
   * 值为undefined时，不显示选项信息。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Require
  @Param
  readonly items: SegmentButtonV2Items;

  /**
   * 配置分段按钮被选中的选项下标，第一项的编号为0，之后顺序增加。<br/>
   * 取值范围：[0, items长度-1]<br/>
   * 值为undefined时，不选中任何选项。传入有效数值（包括0）时，选中对应下标的选项；传入数值大于items长度-1时，
   * 选中items长度-1项；传入数值小于0时，选中索引为0项。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Require
  @Param
  readonly selectedIndex: number;

  /**
   * 配置分段按钮选中项变更时触发的回调函数。<br/>
   * 默认值：undefined，未设置时不触发回调。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Event
  $selectedIndex?: OnSelectedIndexChange;

  /**
   * 配置分段按钮选项被单击时触发的回调函数。回调参数为number类型，表示被单击选项的下标，第一项编号为0，之后按顺序递增。
   * <br/>
   * 默认值：undefined，未设置时不触发回调。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Event
  onItemClicked?: Callback<number>;

  /**
   * 配置分段按钮选项文字大小的最小字体缩放倍数。<br/>
   * 取值范围：[0, 1]<br/>
   * 默认值：0<br/>
   * **说明：** <br/>
   * 设置的最小字体缩放值小于0时，按值为0处理，设置的最小字体缩放值大于1时，按值为1处理，异常值默认不生效。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemMinFontScale?: number | Resource;

  /**
   * 配置分段按钮选项文字大小的最大字体缩放倍数。<br/>
   * 取值范围：[1, 2]<br/>
   * 默认值：1<br/>
   * **说明：** <br/>
   * 设置的值小于1时，按值为1处理；设置的值大于2时，按值为2处理；异常值默认不生效。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemMaxFontScale?: number | Resource;

  /**
   * 配置分段按钮选项之间的间隔。<br/>
   * 取值范围：[0, +∞)<br/>
   * 默认值：`LengthMetrics.vp(0)`<br/>
   * **说明：** <br/>
   * 不支持设置百分比类型，异常值按默认值处理。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemSpace?: LengthMetrics;

  /**
   * 配置分段按钮非选中的选项字体大小。<br/>
   * 取值范围：[0, +∞)<br/>
   * 默认值：`14fp`<br/>
   * **说明：** <br/>
   * 不支持设置百分比类型，异常值按默认值处理。<br/>
   * items设置textModifier/fontSize属性值时，itemFontSize不生效。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemFontSize?: LengthMetrics;

  /**
   * 配置分段按钮选中的选项字体大小。<br/>
   * 取值范围：[0, +∞)<br/>
   * 默认值：`14fp`<br/>
   * **说明：** <br/>
   * 不支持设置百分比类型，异常值按默认值处理。<br/>
   * items设置textModifier/fontSize属性值时，itemSelectedFontSize不生效。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemSelectedFontSize?: LengthMetrics;

  /**
   * 配置分段按钮非选中选项的字体颜色。<br/>
   * 默认值：`$r('sys.color.font_secondary')`<br/>
   * 值为undefined时，按默认值处理。<br/>
   * **说明：**<br/>
   * items设置textModifier/fontColor属性值时，itemFontColor不生效。<br/>
   * backgroundSystemMaterial设置自动反色的系统材质时，该属性使用支持反色的特殊系统资源，
   * 颜色自动适配到材质背景色的反色。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemFontColor?: ColorMetrics;

  /**
   * 配置分段按钮选中项的字体颜色。<br/>
   * 默认值：`$r('sys.color.font_primary')`<br/>
   * 值为undefined时，按默认值处理。<br/>
   * **说明：**<br/>
   * items设置textModifier/fontColor属性值时，itemSelectedFontColor不生效。<br/>
   * backgroundSystemMaterial设置自动反色的系统材质时，该属性使用支持反色的特殊系统资源，
   * 颜色自动适配到材质背景色的反色。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemSelectedFontColor?: ColorMetrics;

  /**
   * 配置分段按钮非选中选项的字体字重。<br/>
   * 默认值：FontWeight.Medium<br/>
   * 超出取值范围按默认值处理。<br/>
   * **说明：**<br/>
   * items设置textModifier/fontWeight属性值时，itemFontWeight不生效。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemFontWeight?: FontWeight;

  /**
   * 配置分段按钮选中项的字体字重。<br/>
   * 默认值：FontWeight.Medium<br/>
   * 超出取值范围按默认值处理。<br/>
   * **说明：**<br/>
   * items设置textModifier/fontWeight属性值时，itemSelectedFontWeight不生效。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemSelectedFontWeight?: FontWeight;

  /**
   * 配置分段按钮选项的圆角大小。<br/>
   * 取值范围：[0, +∞)<br/>
   * 默认值：`$r('sys.float.segment_button_v2_selected_corner_radius')`<br/>
   * 超出取值范围按默认值处理。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemBorderRadius?: LengthMetrics;

  /**
   * 配置分段按钮选中的选项背景颜色。<br/>
   * 默认值：`$r('sys.color.segment_button_v2_tab_selected_item_background')`<br/>
   * 值为undefined时，按默认值处理。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemSelectedBackgroundColor?: ColorMetrics;

  /**
   * 配置分段按钮选项中Image类型的图标大小。<br/>
   * 取值范围：[0, +∞)<br/>
   * 默认值：`{ width: LengthMetrics.vp(24), height: LengthMetrics.vp(24) }`<br/>
   * 超出取值范围按默认值处理。<br/>
   * **说明：**<br/>
   * items设置iconModifier/width、height属性值时，itemIconSize不生效。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemIconSize?: SizeT<LengthMetrics>;

  /**
   * 配置分段按钮非选中的选项图标颜色。<br/>
   * 默认值：`$r('sys.color.font_secondary')`<br/>
   * 值为undefined时，按默认值处理。<br/>
   * **说明：**<br/>
   * items设置iconModifier/fillColor属性值时，itemIconFillColor不生效。<br/>
   * backgroundSystemMaterial设置自动反色的系统材质时，该属性使用支持反色的特殊系统资源，
   * 颜色自动适配到材质背景色的反色。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemIconFillColor?: ColorMetrics;

  /**
   * 配置分段按钮选中的选项图标颜色。<br/>
   * 默认值：`$r('sys.color.font_primary')`<br/>
   * 值为undefined时，按默认值处理。<br/>
   * **说明：**<br/>
   * items设置iconModifier/fillColor属性值时，itemSelectedIconFillColor不生效。<br/>
   * backgroundSystemMaterial设置自动反色的系统材质时，该属性使用支持反色的特殊系统资源，
   * 颜色自动适配到材质背景色的反色。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemSelectedIconFillColor?: ColorMetrics;

  /**
   * 配置分段按钮选项中HM Symbol类型图标大小。<br/>
   * 取值范围：[0, +∞)<br/>
   * 默认值：`20fp`<br/>
   * **说明：**<br/>
   * 不支持设置百分比类型，异常值按默认值处理。<br/>
   * items设置symbolModifier/fontSize属性值时，itemSymbolFontSize不生效。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemSymbolFontSize?: LengthMetrics;

  /**
   * 配置分段按钮非选中选项HM Symbol类型图标的颜色。<br/>
   * 默认值：`$r('sys.color.font_secondary')`<br/>
   * 值为undefined时，按默认值处理。<br/>
   * **说明：**<br/>
   * items设置symbolModifier/fontColor属性值时，itemSymbolFontColor不生效。<br/>
   * backgroundSystemMaterial设置自动反色的系统材质时，该属性使用支持反色的特殊系统资源，
   * 颜色自动适配到材质背景色的反色。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemSymbolFontColor?: ColorMetrics;

  /**
   * 配置分段按钮选中选项的HM Symbol类型图标颜色。<br/>
   * 默认值：`$r('sys.color.font_primary')`<br/>
   * 值为undefined时，按默认值处理。<br/>
   * **说明：**<br/>
   * items设置symbolModifier/fontColor属性值时，itemSelectedSymbolFontColor不生效。<br/>
   * backgroundSystemMaterial设置自动反色的系统材质时，该属性使用支持反色的特殊系统资源，
   * 颜色自动适配到材质背景色的反色。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemSelectedSymbolFontColor?: ColorMetrics;

  /**
   * 配置分段按钮选项最小高度。<br/>
   * 取值范围：[0, +∞)<br/>
   * 默认值：<br/>
   * 只有纯文本或者纯图标选项时：`$r('sys.float.segment_button_v2_singleline_selected_height')`；有图文混合的选项时：
   * `$r('sys.float.segment_button_v2_doubleline_selected_height')`<br/>
   * 超出取值范围按默认值处理。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemMinHeight?: LengthMetrics;

  /**
   * 配置分段按钮选项内边距。<br/>
   * 默认值：`{ top: LengthMetrics.resource($r('sys.float.padding_level2')), bottom: LengthMetrics.resource($r('sys.float.padding_level2')), start: LengthMetrics.resource($r('sys.float.padding_level4')), end: LengthMetrics.resource($r('sys.float.padding_level4')) }`<br/>
   * 值为undefined时，按默认值处理。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemPadding?: LocalizedPadding;

  /**
   * 配置分段按钮选项阴影。<br/>
   * 默认值：ShadowStyle.OUTER_DEFAULT_XS<br/>
   * 超出取值范围按默认值处理。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemShadow?: ShadowOptions | ShadowStyle;

  /**
   * 配置分段按钮背板颜色。<br/>
   * 默认值：`$r('sys.color.segment_button_v2_tab_button_background')`<br/>
   * 值为undefined时，按默认值处理。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly buttonBackgroundColor?: ColorMetrics;

  /**
   * 配置分段按钮背板模糊材质。<br/>
   * 默认值：undefined<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly buttonBackgroundBlurStyle?: BlurStyle;

  /**
   * 配置分段按钮背板模糊材质配置参数。<br/>
   * 默认值：undefined<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly buttonBackgroundBlurStyleOptions?: BackgroundBlurStyleOptions;

  /**
   * 配置分段按钮背板效果配置参数。<br/>
   * 默认值：undefined<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly buttonBackgroundEffect?: BackgroundEffectOptions;

  /**
   * 配置分段按钮背板的圆角大小。<br/>
   * 取值范围：[0, +∞) <br/>
   * 默认值：`$r('sys.float.segment_button_v2_background_corner_radius')`<br/>
   * 超出取值范围按默认值处理。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly buttonBorderRadius?: LengthMetrics;

  /**
   * 配置分段按钮最小高度。<br/>
   * 取值范围：[0, +∞) <br/>
   * 默认值：只有纯文本或者纯图标选项时：`$r('sys.float.segment_button_v2_singleline_background_height')`；
   * 有图文混合的选项时：`$r('sys.float.segment_button_v2_doubleline_background_height')`<br/>
   * 超出取值范围按默认值处理。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly buttonMinHeight?: LengthMetrics;

  /**
   * 配置分段按钮内边距。<br/>
   * 取值范围：[0, +∞)<br/>
   * 默认值：`$r('sys.float.padding_level1')`<br/>
   * 超出取值范围按默认值处理。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly buttonPadding?: LengthMetrics;

  /**
   * 配置分段按钮的布局方向。<br/>
   * 默认值：Direction.Auto<br/>
   * 超出取值范围按默认值处理。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly languageDirection?: Direction;

  /**
   * 分段按钮组件的背景板的系统材质。需要将组件放置在Navigation或NavDestination的标题栏，或横向Tabs的底部TabBar中，
   * 沉浸光感效果才会生效。不同系统材质包含不同的属性影响效果。传入材质后，SegmentButtonV2的动效发生改变。<br/>
   * 分段按钮在使用系统材质时，默认支持选中项背景跟随手指拖拽，选中项下标在拖拽过程中保持不变，在拖拽结束时更新。
   * 从API版本26.1.0开始，可通过interactionMode选择拖拽模式，同时保留原材质反馈。<br/>
   * 默认值：无材质效果。 <br/>
   * 该成员只读，不支持更改。
   *
   * @type { ?uiMaterial.Material } material - System-styled material. [since 23 - 24]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi [since 23 - 24]
   * @publicapi [since 26.0.0]
   * @stagemodelonly
   * @crossplatform [since 26.0.0]
   * @atomicservice [since 26.0.0]
   * @since 23 dynamic
   */
  @Param
  readonly backgroundSystemMaterial?: uiMaterial.Material;

  /**
   * 分段按钮的拖拽交互模式。<br/>
   * 默认值：undefined<br/>
   * 未设置、值为undefined或非法值时，配置了backgroundSystemMaterial则使用跟手拖拽，否则使用普通拖拽。<br/>
   * 切换拖拽模式不改变原材质外观、背景板缩放和微量位移、选中项形变或配置的光源效果。未配置backgroundSystemMaterial时，
   * 跟手拖拽不会增加材质效果。<br/>
   * 拖拽不触发onItemClicked。<br/>
   * 选中项更新通过$selectedIndex回调通知，需要由父组件更新selectedIndex，或使用!!进行双向绑定。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  @Param
  readonly interactionMode?: SegmentButtonV2InteractionMode;

  /**
   * 设置当通过变量修改selectedIndex值时，是否开启分段按钮的属性动画。<br/>
   * true表示开启分段按钮的属性动画；未配置该属性或值为false时表示不开启分段按钮的属性动画，使用组件默认的切换动画效果。
   * <br/>
   * 默认值：false<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 24 dynamic
   */
  @Param
  readonly enableStateAnimation?: boolean;

  /**
   * 设置选中态的提亮压暗模式。设置后选中态背板和前景设计元素（图标/文本）做提亮或压暗，以提升通透材质背景下可读性。
   * 仅在中高算力设备上生效，可通过[uiMaterial.getGlobalMaterialLevel]{@link @ohos.arkui.uiMaterial:uiMaterial.getGlobalMaterialLevel}接口获取设备算力等级。
   * 默认值：VibrancyMode.DISABLED。当值未配置、undefined或无效时使用默认值。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic
   */
  @Param
  readonly selectedVibrancyMode?: VibrancyMode;

  /**
   * 页签型分段按钮构造方法。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  build(): void;
}

/**
 * > **说明：**
 * >
 * > 从API版本26.0.0开始，backgroundSystemMaterial设置自动反色的系统材质时，itemFontColor、itemSelectedFontColor、
 * > itemIconFillColor、itemSelectedIconFillColor、itemSymbolFontColor、
 * > itemSelectedSymbolFontColor使用支持反色的特殊系统资源，颜色自动适配到材质背景色的反色。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 18 dynamic
 * @noninterop
 */
@ComponentV2
export declare struct CapsuleSegmentButtonV2 {
  /**
   * 配置分段按钮的选项集合信息。<br/>
   * 值为undefined时，不显示选项信息。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Require
  @Param
  readonly items: SegmentButtonV2Items;

  /**
   * 配置分段按钮被选中的选项下标，第一项的编号为0，之后顺序增加。<br/>
   * 取值范围：[0, items长度-1]<br/>
   * 值为undefined时，不选中任何选项。传入有效数值（包括0）时，选中对应下标的选项；传入数值大于items长度-1时，
   * 选中items长度-1项；传入数值小于0时，选中索引为0项。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Require
  @Param
  readonly selectedIndex: number;

  /**
   * 配置分段按钮选中项变更时触发的回调函数。<br/>
   * 默认值：undefined，未设置时不触发回调。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Event
  $selectedIndex?: OnSelectedIndexChange;

  /**
   * 配置分段按钮选项被单击时触发的回调函数。回调参数为number类型，表示被单击选项的下标，第一项编号为0，之后按顺序递增。
   * <br/>
   * 默认值：undefined，未设置时不触发回调。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Event
  onItemClicked?: Callback<number>;

  /**
   * 配置分段按钮选项文字大小的最小字体缩放倍数。<br/>
   * 取值范围：[0, 1]<br/>
   * 默认值：0<br/>
   * **说明：** <br/>
   * 设置的最小字体缩放值小于0时，按值为0处理，设置的最小字体缩放值大于1时，按值为1处理，异常值默认不生效。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemMinFontScale?: number | Resource;

  /**
   * 配置分段按钮选项文字大小的最大字体缩放倍数。<br/>
   * 取值范围：[1, 2]<br/>
   * 默认值：1<br/>
   * **说明：** <br/>
   * 设置的值小于1时，按值为1处理；设置的值大于2时，按值为2处理；异常值默认不生效。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemMaxFontScale?: number | Resource;

  /**
   * 配置分段按钮选项之间的间隔。<br/>
   * 取值范围：[0, +∞)<br/>
   * 默认值：`LengthMetrics.vp(0)`<br/>
   * **说明：** <br/>
   * 不支持设置百分比类型，异常值按默认值处理。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemSpace?: LengthMetrics;

  /**
   * 配置分段按钮非选中的选项字体颜色。<br/>
   * 默认值：`$r('sys.color.font_secondary')`<br/>
   * 值为undefined时，按默认值处理。<br/>
   * **说明：**<br/>
   * items设置textModifier/fontColor属性值时，itemFontColor不生效。<br/>
   * backgroundSystemMaterial设置自动反色的系统材质时，该属性使用支持反色的特殊系统资源，
   * 颜色自动适配到材质背景色的反色。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemFontColor?: ColorMetrics;

  /**
   * 配置分段按钮选中的选项字体颜色。<br/>
   * 默认值：`$r('sys.color.font_on_primary')`<br/>
   * 值为undefined时，按默认值处理。<br/>
   * **说明：**<br/>
   * items设置textModifier/fontColor属性值时，itemSelectedFontColor不生效。<br/>
   * backgroundSystemMaterial设置自动反色的系统材质时，该属性使用支持反色的特殊系统资源，
   * 颜色自动适配到材质背景色的反色。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemSelectedFontColor?: ColorMetrics;

  /**
   * 配置分段按钮非选中的选项字体大小。<br/>
   * 取值范围：[0, +∞)<br/>
   * 默认值：`14fp`<br/>
   * **说明：** <br/>
   * 不支持设置百分比类型，异常值按默认值处理。<br/>
   * items设置textModifier/fontSize属性值时，itemFontSize不生效。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemFontSize?: LengthMetrics;

  /**
   * 配置分段按钮选中的选项字体大小。<br/>
   * 取值范围：[0, +∞)<br/>
   * 默认值：`14fp`<br/>
   * **说明：** <br/>
   * 不支持设置百分比类型，异常值按默认值处理。<br/>
   * items设置textModifier/fontSize属性值时，itemSelectedFontSize不生效。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemSelectedFontSize?: LengthMetrics;

  /**
   * 配置分段按钮非选中的选项字体字重。<br/>
   * 默认值：FontWeight.Medium<br/>
   * 超出取值范围按默认值处理。<br/>
   * **说明：**<br/>
   * items设置textModifier/fontWeight属性值时，itemFontWeight不生效。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemFontWeight?: FontWeight;

  /**
   * 配置分段按钮选中的选项字体字重。<br/>
   * 默认值：FontWeight.Medium<br/>
   * 超出取值范围按默认值处理。<br/>
   * **说明：**<br/>
   * items设置textModifier/fontWeight属性值时，itemSelectedFontWeight不生效。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemSelectedFontWeight?: FontWeight;

  /**
   * 配置分段按钮选项的圆角大小。<br/>
   * 取值范围：[0, +∞)<br/>
   * 默认值：`$r('sys.float.segment_button_v2_selected_corner_radius')`<br/>
   * 超出取值范围按默认值处理。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemBorderRadius?: LengthMetrics;

  /**
   * 配置分段按钮选中的选项背景颜色。<br/>
   * 默认值：`$r('sys.color.comp_background_emphasize')`<br/>
   * 值为undefined时，按默认值处理。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemSelectedBackgroundColor?: ColorMetrics;

  /**
   * 配置分段按钮选项中Image类型图标大小。<br/>
   * 取值范围：[0, +∞)<br/>
   * 默认值：`{ width: LengthMetrics.vp(24), height: LengthMetrics.vp(24) }`<br/>
   * 超出取值范围按默认值处理。<br/>
   * **说明：**<br/>
   * items设置iconModifier/width、height属性值时，itemIconSize不生效。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemIconSize?: SizeT<LengthMetrics>;

  /**
   * 配置分段按钮非选中的选项图标颜色。<br/>
   * 默认值：`$r('sys.color.font_secondary')`<br/>
   * 值为undefined时，按默认值处理。<br/>
   * **说明：**<br/>
   * items设置iconModifier/fillColor属性值时，itemIconFillColor不生效。<br/>
   * backgroundSystemMaterial设置自动反色的系统材质时，该属性使用支持反色的特殊系统资源，
   * 颜色自动适配到材质背景色的反色。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemIconFillColor?: ColorMetrics;

  /**
   * 配置分段按钮选中的选项图标颜色。<br/>
   * 默认值：`$r('sys.color.font_on_primary')`<br/>
   * 值为undefined时，按默认值处理。<br/>
   * **说明：**<br/>
   * items设置iconModifier/fillColor属性值时，itemSelectedIconFillColor不生效。<br/>
   * backgroundSystemMaterial设置自动反色的系统材质时，该属性使用支持反色的特殊系统资源，
   * 颜色自动适配到材质背景色的反色。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemSelectedIconFillColor?: ColorMetrics;

  /**
   * 配置分段按钮选项中HM Symbol类型图标大小。<br/>
   * 取值范围：[0, +∞)<br/>
   * 默认值：`20fp`<br/>
   * **说明：**<br/>
   * 不支持设置百分比类型，异常值按默认值处理。<br/>
   * items设置symbolModifier/fontSize属性值时，itemSymbolFontSize不生效。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemSymbolFontSize?: LengthMetrics;

  /**
   * 配置分段按钮非选中的选项中HM Symbol类型图标颜色。<br/>
   * 默认值：`$r('sys.color.font_secondary')`<br/>
   * 值为undefined时，按默认值处理。<br/>
   * **说明：**<br/>
   * items设置symbolModifier/fontColor属性值时，itemSymbolFontColor不生效。<br/>
   * backgroundSystemMaterial设置自动反色的系统材质时，该属性使用支持反色的特殊系统资源，
   * 颜色自动适配到材质背景色的反色。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemSymbolFontColor?: ColorMetrics;

  /**
   * 配置分段按钮选中的选项中HM Symbol类型图标颜色。<br/>
   * 默认值：`$r('sys.color.font_on_primary')`<br/>
   * 值为undefined时，按默认值处理。<br/>
   * **说明：**<br/>
   * items设置symbolModifier/fontColor属性值时，itemSelectedSymbolFontColor不生效。<br/>
   * backgroundSystemMaterial设置自动反色的系统材质时，该属性使用支持反色的特殊系统资源，
   * 颜色自动适配到材质背景色的反色。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemSelectedSymbolFontColor?: ColorMetrics;

  /**
   * 配置分段按钮选项的最小高度。<br/>
   * 取值范围：[0, +∞)<br/>
   * 默认值：<br/>
   * 只有纯文本或者纯图标选项时：`$r('sys.float.segment_button_v2_singleline_selected_height')`；有图文混合的选项时：
   * `$r('sys.float.segment_button_v2_doubleline_selected_height')`<br/>
   * 超出取值范围按默认值处理。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemMinHeight?: LengthMetrics;

  /**
   * 配置分段按钮选项的内边距。<br/>
   * 默认值：`{ top: LengthMetrics.resource($r('sys.float.padding_level2')), bottom: LengthMetrics.resource($r('sys.float.padding_level2')), start: LengthMetrics.resource($r('sys.float.padding_level4')), end: LengthMetrics.resource($r('sys.float.padding_level4')) }`<br/>
   * 值为undefined时，按默认值处理。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemPadding?: LocalizedPadding;

  /**
   * 配置分段按钮选项的阴影。<br/>
   * 默认值：ShadowStyle.OUTER_DEFAULT_XS<br/>
   * 超出取值范围按默认值处理。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemShadow?: ShadowOptions | ShadowStyle;

  /**
   * 配置分段按钮背板颜色。<br/>
   * 默认值：`$r('sys.color.segment_button_v2_tab_button_background')`<br/>
   * 值为undefined时，按默认值处理。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly buttonBackgroundColor?: ColorMetrics;

  /**
   * 配置分段按钮背板模糊材质。<br/>
   * 默认值：undefined<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly buttonBackgroundBlurStyle?: BlurStyle;

  /**
   * 配置分段按钮背板模糊材质配置参数。<br/>
   * 默认值：undefined<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly buttonBackgroundBlurStyleOptions?: BackgroundBlurStyleOptions;

  /**
   * 配置分段按钮背板效果配置参数。<br/>
   * 默认值：undefined<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly buttonBackgroundEffect?: BackgroundEffectOptions;

  /**
   * 配置分段按钮背板的圆角大小。<br/>
   * 取值范围：[0, +∞) <br/>
   * 默认值：`$r('sys.float.segment_button_v2_background_corner_radius')`<br/>
   * 超出取值范围按默认值处理。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly buttonBorderRadius?: LengthMetrics;

  /**
   * 配置分段按钮最小的高度。<br/>
   * 取值范围：[0, +∞) <br/>
   * 默认值：只有纯文本或者纯图标选项时：`$r('sys.float.segment_button_v2_singleline_background_height')`；
   * 有图文混合的选项时：`$r('sys.float.segment_button_v2_doubleline_background_height')`<br/>
   * 超出取值范围按默认值处理。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly buttonMinHeight?: LengthMetrics;

  /**
   * 配置分段按钮的内边距。<br/>
   * 取值范围：[0, +∞)<br/>
   * 默认值：`$r('sys.float.padding_level1')`<br/>
   * 超出取值范围按默认值处理。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly buttonPadding?: LengthMetrics;

  /**
   * 配置分段按钮的布局方向。<br/>
   * 默认值：Direction.Auto<br/>
   * 超出取值范围按默认值处理。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly languageDirection?: Direction;

  /**
   * 分段按钮组件的背景板的系统材质。需要将组件放置在Navigation或NavDestination的标题栏，或横向Tabs的底部TabBar中，
   * 沉浸光感效果才会生效。不同系统材质包含不同的属性影响效果。传入材质后，SegmentButtonV2的动效发生改变。<br/>
   * 分段按钮在使用系统材质时，默认支持选中项背景跟随手指拖拽，选中项下标在拖拽过程中保持不变，在拖拽结束时更新。
   * 从API版本26.1.0开始，可通过interactionMode选择拖拽模式，同时保留原材质反馈。<br/>
   * 默认值：无材质效果。 <br/>
   * 该成员只读，不支持更改。
   *
   * @type { ?uiMaterial.Material } material - System-styled material. [since 23 - 24]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi [since 23 - 24]
   * @publicapi [since 26.0.0]
   * @stagemodelonly
   * @crossplatform [since 26.0.0]
   * @atomicservice [since 26.0.0]
   * @since 23 dynamic
   */
  @Param
  readonly backgroundSystemMaterial?: uiMaterial.Material;

  /**
   * 分段按钮的拖拽交互模式。<br/>
   * 默认值：undefined<br/>
   * 未设置、值为undefined或非法值时，配置了backgroundSystemMaterial则使用跟手拖拽，否则使用普通拖拽。<br/>
   * 切换拖拽模式不改变原材质外观、背景板缩放和微量位移、选中项形变或配置的光源效果。未配置backgroundSystemMaterial时，
   * 跟手拖拽不会增加材质效果。<br/>
   * 拖拽不触发onItemClicked。<br/>
   * 选中项更新通过$selectedIndex回调通知，需要由父组件更新selectedIndex，或使用!!进行双向绑定。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  @Param
  readonly interactionMode?: SegmentButtonV2InteractionMode;

  /**
   * 设置当通过变量修改selectedIndex值时，是否开启分段按钮的属性动画。<br/>
   * true表示开启分段按钮的属性动画；未配置该属性或值为false时表示不开启分段按钮的属性动画，使用组件默认的切换动画效果。
   * <br/>
   * 默认值：false<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 24 dynamic
   */
  @Param
  readonly enableStateAnimation?: boolean;

  /**
   * 设置选中态的提亮压暗模式。设置后选中态背板和前景设计元素（图标/文本）做提亮或压暗，以提升通透材质背景下可读性。
   * 仅在中高算力设备上生效，可通过[uiMaterial.getGlobalMaterialLevel]{@link @ohos.arkui.uiMaterial:uiMaterial.getGlobalMaterialLevel}接口获取设备算力等级。
   * 默认值：VibrancyMode.DISABLED。当值未配置、undefined或无效时使用默认值。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic
   */
  @Param
  readonly selectedVibrancyMode?: VibrancyMode;

  /**
   * 单选胶囊型分段按钮构造方法。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  build(): void;
}

/**
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 18 dynamic
 * @noninterop
 */
@ComponentV2
export declare struct MultiCapsuleSegmentButtonV2 {
  /**
   * 配置分段按钮的选项集合信息。<br/>
   * 值为undefined时，不显示选项信息。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Require
  @Param
  readonly items: SegmentButtonV2Items;

  /**
   * 配置分段按钮被选中的选项下标集合，第一项的编号为0，之后顺序增加。<br/>
   * 值为undefined时，不选中任何选项。<br/>
   * **说明：**<br/>
   * 仅支持有效的按钮编号（第一个按钮编号为0，之后按顺序累加，取值范围：[0, items长度-1]），
   * 如没有选中项可传入空数组`[]`。传入无效编号（小于0或大于items长度-1）时，该编号不选中对应选项。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Require
  @Param
  readonly selectedIndexes: number[];

  /**
   * 配置分段按钮选中项变更时触发的回调函数。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Event
  $selectedIndexes: OnSelectedIndexesChange;

  /**
   * 配置分段按钮选项被单击时触发的回调函数。回调参数为number类型，表示被单击选项的下标，第一项编号为0，之后按顺序递增。
   * <br/>
   * 默认值：undefined，未设置时不触发回调。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Event
  onItemClicked?: Callback<number>;

  /**
   * 配置分段按钮选项文字大小的最小字体缩放倍数。<br/>
   * 取值范围：[0, 1]<br/>
   * 默认值：0<br/>
   * **说明：** <br/>
   * 设置的最小字体缩放值小于0时，按值为0处理，设置的最小字体缩放值大于1时，按值为1处理，异常值默认不生效。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemMinFontScale?: number | Resource;

  /**
   * 配置分段按钮选项文字大小的最大字体缩放倍数。<br/>
   * 取值范围：[1, 2]<br/>
   * 默认值：1<br/>
   * **说明：** <br/>
   * 设置的值小于1时，按值为1处理；设置的值大于2时，按值为2处理；异常值默认不生效。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemMaxFontScale?: number | Resource;

  /**
   * 配置分段按钮选项之间的间隔。<br/>
   * 取值范围：[0, +∞)<br/>
   * 默认值：`LengthMetrics.vp(1)`<br/>
   * **说明：** <br/>
   * 不支持设置百分比类型，异常值按默认值处理。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemSpace?: LengthMetrics;

  /**
   * 配置分段按钮非选中的选项字体颜色。<br/>
   * 默认值：`$r('sys.color.font_secondary')`<br/>
   * 值为undefined时，按默认值处理。<br/>
   * **说明：**<br/>
   * items设置textModifier/fontColor属性值时，itemFontColor不生效。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemFontColor?: ColorMetrics;

  /**
   * 配置分段按钮选中的选项字体颜色。<br/>
   * 默认值：`$r('sys.color.font_on_primary')`<br/>
   * 值为undefined时，按默认值处理。<br/>
   * **说明：**<br/>
   * items设置textModifier/fontColor属性值时，itemSelectedFontColor不生效。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemSelectedFontColor?: ColorMetrics;

  /**
   * 配置分段按钮非选中的选项字体大小。<br/>
   * 取值范围：[0, +∞)<br/>
   * 默认值：`14fp`<br/>
   * **说明：** <br/>
   * 不支持设置百分比类型，异常值按默认值处理。<br/>
   * items设置textModifier/fontSize属性值时，itemFontSize不生效。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemFontSize?: LengthMetrics;

  /**
   * 配置分段按钮选中的选项字体大小。<br/>
   * 取值范围：[0, +∞)<br/>
   * 默认值：`14fp`<br/>
   * **说明：** <br/>
   * 不支持设置百分比类型，异常值按默认值处理。<br/>
   * items设置textModifier/fontSize属性值时，itemSelectedFontSize不生效。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemSelectedFontSize?: LengthMetrics;

  /**
   * 配置分段按钮非选中的选项字体字重。<br/>
   * 默认值：FontWeight.Medium<br/>
   * 超出取值范围按默认值处理。<br/>
   * **说明：**<br/>
   * items设置textModifier/fontWeight属性值时，itemFontWeight不生效。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemFontWeight?: FontWeight;

  /**
   * 配置分段按钮选中的选项字体字重。<br/>
   * 默认值：FontWeight.Medium<br/>
   * 超出取值范围按默认值处理。<br/>
   * **说明：**<br/>
   * items设置textModifier/fontWeight属性值时，itemSelectedFontWeight不生效。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemSelectedFontWeight?: FontWeight;

  /**
   * 配置分段按钮选项的圆角大小。<br/>
   * 取值范围：[0, +∞)<br/>
   * 默认值：`$r('sys.float.segment_button_v2_multi_corner_radius')`<br/>
   * 超出取值范围按默认值处理。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemBorderRadius?: LengthMetrics;

  /**
   * 配置分段按钮非选中的选项背板颜色。<br/>
   * 默认值：`$r('sys.color.segment_button_v2_multi_capsule_button_background')`<br/>
   * 值为undefined时，按默认值处理。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemBackgroundColor?: ColorMetrics;

  /**
   * 配置分段按钮选项的背板效果。<br/>
   * 默认值：undefined<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemBackgroundEffect?: BackgroundEffectOptions;

  /**
   * 配置分段按钮选项的模糊材质。<br/>
   * 默认值：undefined<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemBackgroundBlurStyle?: BlurStyle;

  /**
   * 配置分段按钮选项的模糊材质配置参数。<br/>
   * 默认值：undefined<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemBackgroundBlurStyleOptions?: BackgroundBlurStyleOptions;

  /**
   * 配置分段按钮选中的选项背景颜色。<br/>
   * 默认值：`$r('sys.color.comp_background_emphasize')`<br/>
   * 值为undefined时，按默认值处理。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemSelectedBackgroundColor?: ColorMetrics;

  /**
   * 配置分段按钮选项中Image类型图标大小。<br/>
   * 取值范围：[0, +∞)<br/>
   * 默认值：`{ width: LengthMetrics.vp(24), height: LengthMetrics.vp(24) }`<br/>
   * 超出取值范围按默认值处理。<br/>
   * **说明：**<br/>
   * items设置iconModifier/width、height属性值时，itemIconSize不生效。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemIconSize?: SizeT<LengthMetrics>;

  /**
   * 配置分段按钮非选中的选项图标颜色。<br/>
   * 默认值：`$r('sys.color.font_secondary')`<br/>
   * 值为undefined时，按默认值处理。<br/>
   * **说明：**<br/>
   * items设置iconModifier/fillColor属性值时，itemIconFillColor不生效。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemIconFillColor?: ColorMetrics;

  /**
   * 配置分段按钮选中的选项图标颜色。<br/>
   * 默认值：`$r('sys.color.font_on_primary')`<br/>
   * 值为undefined时，按默认值处理。<br/>
   * **说明：**<br/>
   * items设置iconModifier/fillColor属性值时，itemSelectedIconFillColor不生效。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemSelectedIconFillColor?: ColorMetrics;

  /**
   * 配置分段按钮选项中HM Symbol类型图标大小。<br/>
   * 取值范围：[0, +∞)<br/>
   * 默认值：`20fp`<br/>
   * **说明：**<br/>
   * 不支持设置百分比类型，异常值按默认值处理。<br/>
   * items设置symbolModifier/fontSize属性值时，itemSymbolFontSize不生效。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemSymbolFontSize?: LengthMetrics;

  /**
   * 配置分段按钮非选中的选项中HM Symbol类型图标颜色。<br/>
   * 默认值：`$r('sys.color.font_secondary')`<br/>
   * 值为undefined时，按默认值处理。<br/>
   * **说明：**<br/>
   * items设置symbolModifier/fontColor属性值时，itemSymbolFontColor不生效。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemSymbolFontColor?: ColorMetrics;

  /**
   * 配置分段按钮选中的选项中HM Symbol类型图标颜色。<br/>
   * 默认值：`$r('sys.color.font_on_primary')`<br/>
   * 值为undefined时，按默认值处理。<br/>
   * **说明：**<br/>
   * items设置symbolModifier/fontColor属性值时，itemSelectedSymbolFontColor不生效。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemSelectedSymbolFontColor?: ColorMetrics;

  /**
   * 配置分段按钮选项的最小高度。<br/>
   * 取值范围：[0, +∞)<br/>
   * 默认值：<br/>
   * 只有纯文本或者纯图标选项时：`$r('sys.float.segment_button_v2_singleline_selected_height')`；有图文混合的选项时：
   * `$r('sys.float.segment_button_v2_doubleline_selected_height')`<br/>
   * 超出取值范围按默认值处理。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemMinHeight?: LengthMetrics;

  /**
   * 配置分段按钮选项的内边距。<br/>
   * 默认值：`{ top: LengthMetrics.resource($r('sys.float.padding_level2')), bottom:
   * LengthMetrics.resource($r('sys.float.padding_level2')), start:
   * LengthMetrics.resource($r('sys.float.padding_level4')), end: LengthMetrics.resource($r('sys.float.padding_level4'))
   * }`<br/>
   * 值为undefined时，按默认值处理。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly itemPadding?: LocalizedPadding;

  /**
   * 配置分段按钮的布局方向。<br/>
   * 默认值：Direction.Auto<br/>
   * 超出取值范围按默认值处理。<br/>
   * 该成员只读，不支持更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  @Param
  readonly languageDirection?: Direction;

  /**
   * 设置选中态的提亮压暗模式。设置后选中态背板和前景设计元素（图标/文本）做提亮或压暗，以提升通透材质背景下可读性。
   * 仅在中高算力设备上生效，可通过[uiMaterial.getGlobalMaterialLevel]{@link @ohos.arkui.uiMaterial:uiMaterial.getGlobalMaterialLevel}接口获取设备算力等级。
   * 默认值：VibrancyMode.DISABLED。当值未配置、undefined或无效时使用默认值。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic
   */
  @Param
  readonly selectedVibrancyMode?: VibrancyMode;

  /**
   * 多选胶囊型分段按钮构造方法。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  build(): void;
}