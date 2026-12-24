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

import { LengthMetrics, ColorMetrics } from '@ohos.arkui.node';
import { SymbolGlyphModifier } from '@ohos.arkui.modifier';
import { AdvancedToolBarV2Item, AdvancedToolBarV2Modifier } from '@ohos.arkui.advanced.ToolBarV2';

/**
 * 拖拽开始或结束回调类型。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export declare type ToolBarDragStateCallback = () => void;
/**
 * 拖拽位置回调类型。
 *
 * @param { number } x - 悬浮球左上角相对ToolBarContainer内容区左上角的横向坐标，单位为vp。
 * @param { number } y - 悬浮球左上角相对ToolBarContainer内容区左上角的纵向坐标，单位为vp。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export declare type ToolBarDragOffsetCallback = (x: number, y: number) => void;
/**
 * 工具栏状态变化回调类型。
 *
 * @param { ToolBarState } state - 切换完成后的新状态。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export declare type ToolBarStateCallback = (state: ToolBarState) => void;
/**
 * 工具栏停靠变化回调类型。
 *
 * @param { DockArea } area - 新的停靠位置。
 * @param { Axis } direction - 新的布局方向。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export declare type ToolBarDockCallback = (area: DockArea, direction: Axis) => void;
/**
 * 跟手模式枚举。适配仅在容器宽度大于600vp、容器内只有一个工具栏且工具栏不处于FIXED状态时生效，
 * 与ToolBarFloatingConfigs中的draggable是否开启无关。垂直停靠在左右侧时，工具栏根据操作手调整到对应侧；水平停靠时，
 * 工具栏调整到操作手对应边的相邻角。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export enum HandednessAdaptationMode {
  /**
   * 不启用跟手。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  NONE = 0,
  /**
   * 启用跟手。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  DEFAULT = 1
}
/**
 * 工具栏状态枚举。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export enum ToolBarState {
  /**
   * 工具栏固定在当前位置，不响应拖拽和跟手，可通过setDock()调整停靠位置。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  FIXED = 0,
  /**
   * 工具栏处于浮动状态，可被拖拽。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  FLOATING = 1,
  /**
   * 工具栏被最小化为悬浮球。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  MINIMIZED = 2
}

/**
 * 工具栏滚动隐藏模式，用于配置ToolBarScrollController在滚动时隐藏或显示工具栏的行为。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export declare enum ToolBarHideMode {
  /**
   * 不跟随滚动隐藏/显示。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  DEFAULT = 0,
  /**
   * 内容向上滚动时隐藏工具栏。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  SCROLL_UP = 1,
  /**
   * 内容向下滚动时隐藏工具栏。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  SCROLL_DOWN = 2,
  /**
   * 内容向上滚动时隐藏工具栏，并支持最小化为浮标的工具栏隐藏。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  SCROLL_UP_WITHMINI = 3,
  /**
   * 内容向下滚动时隐藏工具栏，并支持最小化为浮标的工具栏隐藏。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  SCROLL_DOWN_WITHMINI = 4
}

/**
 * 工具栏停靠位置枚举。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export enum DockArea {
  /**
   * 容器上边。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  TOP = 0,
  /**
   * 容器下边。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  BOTTOM = 1,
  /**
   * 容器左边。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  LEFT = 2,
  /**
   * 容器右边。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  RIGHT = 3,
  /**
   * 容器左上角。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  TOP_LEFT = 4,
  /**
   * 容器右上角。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  TOP_RIGHT = 5,
  /**
   * 容器左下角。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  BOTTOM_LEFT = 6,
  /**
   * 容器右下角。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  BOTTOM_RIGHT = 7
}

/**
 * 角热区类型枚举。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export enum DockCornerMode {
  /**
   * 最小化型角热区。拖拽释放到角后切换为MINIMIZED状态。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  MINIMIZE = 0,
  /**
   * 展开型角热区。拖拽释放到角后保持展开状态并贴角停靠。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  EXPAND = 1
}

/**
 * 业务内容避让策略枚举。效果请参考示例2。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export enum ToolBarSafeAreaMode {
  /**
   * 不进行避让，工具栏覆盖在业务内容上方。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  NONE = 0,
  /**
   * 通过内边距使业务内容和背景均避开工具栏区域。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  PADDING = 1,
  /**
   * 通过安全区内边距使可交互内容避开工具栏区域，业务内容背景可通过对背景节点设置宽高LayoutPolicy.matchParent及ignoreLayoutSafeArea()延伸至工具栏下方。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  SAFEAREA_PADDING = 2
}

/**
 * 构建ToolBarFloatingConfigs对象。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export interface ToolBarFloatingOptions {
  /**
   * 是否允许拖拽。true表示允许拖拽；false表示不允许拖拽。<br/>
   * 默认值：true。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  draggable?: boolean;
  /**
   * 拖拽释放时允许停靠的热区集合。<br/>
   * 默认值：DockArea的全部边和角。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  dockAreas?: DockArea[];
  /**
   * 最小化配置。<br/>
   * 默认值：undefined，即使用默认最小化配置。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  minimizeConfigs?: ToolBarMinimizeConfigs;
  /**
   * 角热区类型。<br/>
   * 默认值：DockCornerMode.MINIMIZE。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  cornerMode?: DockCornerMode;
}

/**
 * 定义工具栏的悬浮行为。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
@ObservedV2
export class ToolBarFloatingConfigs {
  /**
   * 是否允许拖拽。true表示允许FLOATING和MINIMIZED状态的工具栏拖拽；false表示忽略拖拽手势，且不触发拖拽回调。<br/>
   * 默认值：true。<br/>
   * 当工具栏数量大于2时，仅拖拽手势不生效，停靠、避让等其余能力不受影响。<br/>
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  @Trace
  draggable?: boolean;
  /**
   * 拖拽释放时允许停靠的热区集合。该配置不影响setDock命令。<br/>
   * 默认值：DockArea的全部边和角。<br/>
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  @Trace
  dockAreas?: DockArea[];
  /**
   * 最小化配置。<br/>
   * 默认值：undefined，即使用默认最小化配置。<br/>
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  @Trace
  minimizeConfigs?: ToolBarMinimizeConfigs;
  /**
   * 角热区类型。<br/>
   * 默认值：DockCornerMode.MINIMIZE。<br/>
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  @Trace
  cornerMode?: DockCornerMode;
  /**
   * ToolBarFloatingConfigs的构造函数。
   *
   * @param { ToolBarFloatingOptions } [options] - 悬浮行为配置。未传入时使用默认配置。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  constructor(options?: ToolBarFloatingOptions);
}

/**
 * 构建ToolBarMinimizeConfigs对象。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export interface ToolBarMinimizeOptions {
  /**
   * 悬浮球文本。builder未配置时生效。<br/>
   * 默认值：undefined。当悬浮球图标来源于工具栏子项时，显示该子项的文本；否则不显示文本。<br/>
   * 仅在配置了minimizeConfigs的自定义内容时生效。<br/>
   * 异常值按默认值处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  text?: ResourceStr;
  /**
   * 悬浮球图标。builder未配置时生效；未配置时，优先使用当前组首个激活态子项的图标，
   * 无激活态子项时使用当前组首个非激活态子项的图标。<br/>
   * 默认值：undefined。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  icon?: ResourceStr | SymbolGlyphModifier;
  /**
   * 悬浮球文本颜色。<br/>
   * 默认值：undefined，使用$r('sys.color.font_primary')。<br/>
   * 仅在配置了minimizeConfigs的自定义内容时生效。<br/>
   * 异常值按默认值处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  textColor?: ColorMetrics;
  /**
   * 悬浮球图标颜色。<br/>
   * 默认值：undefined，使用$r('sys.color.icon_primary')。<br/>
   * 仅在配置了minimizeConfigs的自定义内容时生效。<br/>
   * 异常值按默认值处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  iconColor?: ColorMetrics;
  /**
   * 悬浮球自定义内容构造器。配置后icon和text不生效。<br/>
   * 默认值：undefined，即不使用自定义内容。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  builder?: CustomBuilder;
  /**
   * 图标尺寸。<br/>
   * 单位：vp。<br/>
   * 默认值：undefined，取对应工具栏上图标的尺寸。<br/>
   * 异常值按默认值处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  iconSize?: LengthMetrics;
  /**
   * 最小化悬浮球的直径。<br/>
   * 单位：vp。<br/>
   * 默认值：undefined，取工具栏的交叉轴长度。<br/>
   * 异常值按默认值处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  buoySize?: LengthMetrics;
}

/**
 * 定义最小化悬浮球的文本、图标、自定义内容和尺寸。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
@ObservedV2
export class ToolBarMinimizeConfigs {
  /**
   * 悬浮球文本。builder未配置时生效。<br/>
   * 默认值：undefined。当悬浮球图标来源于工具栏子项时，显示该子项的文本；否则不显示文本。<br/>
   * 仅在配置了minimizeConfigs的自定义内容时生效。<br/>
   * 异常值按默认值处理。<br/>
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  @Trace
  text?: ResourceStr;
  /**
   * 悬浮球图标。builder未配置时生效；未配置时，优先使用当前组首个激活态子项的图标，
   * 无激活态子项时使用当前组首个非激活态子项的图标。<br/>
   * 默认值：undefined。<br/>
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  @Trace
  icon?: ResourceStr | SymbolGlyphModifier;
  /**
   * 悬浮球文本颜色。<br/>
   * 默认值：undefined，使用$r('sys.color.font_primary')。<br/>
   * 仅在配置了minimizeConfigs的自定义内容时生效。<br/>
   * 异常值按默认值处理。<br/>
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  @Trace
  textColor?: ColorMetrics;
  /**
   * 悬浮球图标颜色。<br/>
   * 默认值：undefined，使用$r('sys.color.icon_primary')。<br/>
   * 仅在配置了minimizeConfigs的自定义内容时生效。<br/>
   * 异常值按默认值处理。<br/>
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  @Trace
  iconColor?: ColorMetrics;
  /**
   * 悬浮球自定义内容构造器。配置后icon和text不生效。<br/>
   * 默认值：undefined，即不使用自定义内容。<br/>
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  @Trace
  builder?: CustomBuilder;
  /**
   * 图标尺寸。<br/>
   * 单位：vp。<br/>
   * 默认值：undefined，取对应工具栏上图标的尺寸。<br/>
   * 异常值按默认值处理。<br/>
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  @Trace
  iconSize?: LengthMetrics;
  /**
   * 最小化悬浮球的直径。<br/>
   * 单位：vp。<br/>
   * 默认值：undefined，取工具栏的交叉轴长度。<br/>
   * 异常值按默认值处理。<br/>
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  @Trace
  buoySize?: LengthMetrics;
  /**
   * ToolBarMinimizeConfigs的构造函数。
   *
   * @param { ToolBarMinimizeOptions } [options] - 最小化配置。未传入时使用默认配置。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  constructor(options?: ToolBarMinimizeOptions);
}

/**
 * 工具栏控制器。开发者持有控制器实例并传入ToolBarConfigs后，可通过该实例切换状态、
 * 设置停靠位置以及查询当前状态和布局方向。不合法的命令会被静默忽略，不触发状态变化回调，也不抛出异常。
 * 若控制器未绑定到工具栏，getDockArea()返回DockArea.BOTTOM，getDirection()返回Axis.Horizontal，getState()
 * 返回ToolBarState.FLOATING，其余void返回值的方法调用不生效。不支持将同一个ToolBarController绑定到多个工具栏。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export class ToolBarController {
  /**
   * 设置工具栏的停靠位置和布局方向。该命令不受ToolBarFloatingConfigs的dockAreas配置限制。停靠到边时忽略direction，
   * 由停靠边确定布局方向；停靠到角且省略direction时保持当前方向。目标位置和方向均未变化时不触发onDock。
   *
   * @param { DockArea } area - 目标停靠位置。
   * @param { Axis } [direction] - 目标布局方向。停靠到角时有效；省略时保持当前方向。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  setDock(area: DockArea, direction?: Axis): void;
  /**
   * 将工具栏切换为FIXED状态。FIXED状态下调用无效果；FLOATING或MINIMIZED状态下切换为FIXED状态，并触发一次onStateChange。
   * 切换后停靠位置和方向不变。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  pin(): void;
  /**
   * 取消固定并将工具栏切换为FLOATING状态。仅FIXED状态下生效；FLOATING或MINIMIZED状态下调用无效果。
   * 切换后停靠位置和方向不变。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  unpin(): void;
  /**
   * 将工具栏切换为MINIMIZED状态并显示悬浮球。仅FLOATING状态下生效；其他状态下调用无效果。
   * 边停靠的工具栏最小化后悬浮球沿该边居中，角停靠的工具栏最小化后悬浮球保持在同一角。切换后停靠位置和方向不变。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  minimize(): void;
  /**
   * 将MINIMIZED状态的工具栏切换为FLOATING状态。仅MINIMIZED状态下生效；其他状态下调用无效果。切换后停靠位置和方向不变。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  restore(): void;
  /**
   * 查询工具栏当前状态。未绑定到工具栏时，返回ToolBarState.FLOATING。
   *
   * @returns { ToolBarState } 当前工具栏状态。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  getState(): ToolBarState;
  /**
   * 查询工具栏当前停靠位置。未绑定到工具栏时，返回DockArea.BOTTOM。
   *
   * @returns { DockArea } 当前停靠的边或角。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  getDockArea(): DockArea;
  /**
   * 查询工具栏当前布局方向。未绑定到工具栏时，返回Axis.Horizontal。
   *
   * @returns { Axis } 当前布局方向。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  getDirection(): Axis;
}

/**
 * 工具栏显隐控制器。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export declare class ToolBarHideController {
  /**
   * 获取当前显隐状态。
   *
   * @returns { Visibility } 当前显隐状态。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  getVisibility(): Visibility;
  /**
   * 隐藏工具栏。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  hide(): void;
  /**
   * 显示工具栏。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  show(): void;
}

/**
 * 跟随滚动事件控制工具栏显隐的控制器。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
@ObservedV2
export declare class ToolBarScrollController extends ToolBarHideController {
  /**
   * 当前隐藏模式。<br/>
   * 默认值：ToolBarHideMode.DEFAULT。<br/>
   * 异常值按默认值处理。<br/>
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  @Trace
  hideMode: ToolBarHideMode;
  /**
   * 驱动显隐的滚动控制器。<br/>
   * 默认值：undefined，表示无滚动控制器。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  scroller?: Scroller;
  /**
   * 触发隐藏/显示的滚动偏移阈值。<br/>
   * 默认值：56vp。<br/>
   * 异常值按默认值处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  hideOffsetThreshold: LengthMetrics;
  /**
   * 驱动显隐的滚动回调。与通用滚动组件的onWillScroll回调匹配，可直接传它们的onWillScroll属性。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  readonly onWillScroll: OnWillScrollCallback;
  /**
   * 驱动显隐的滚动停止回调。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  readonly onScrollStop: VoidCallback;
  /**
   * 驱动显隐的滚动边缘回调。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  readonly onScrollEdge: OnScrollEdgeCallback;
  /**
   * 构造ToolBarScrollController实例。
   *
   * @param { ToolBarHideMode } [hideMode] - 初始隐藏模式。<br/>默认值：ToolBarHideMode.DEFAULT。 
   * @param { Scroller } [scroller] - 驱动显隐的滚动控制器。<br/>默认值：undefined，表示无滚动控制器。
   * @param { LengthMetrics } [hideOffsetThreshold] - 偏移阈值，默认单位为vp。<br/>默认值：56vp。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  constructor(hideMode?: ToolBarHideMode, scroller?: Scroller, hideOffsetThreshold?: LengthMetrics);
}

/**
 * 定义工具栏的初始停靠位置、布局和状态。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export interface ToolBarInitialParams {
  /**
   * 初始停靠位置，支持四条边和四个角。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  dockArea: DockArea;
  /**
   * 初始布局方向。停靠到TOP或BOTTOM时为Axis.Horizontal，停靠到LEFT或RIGHT时为Axis.Vertical。<br/>
   * 默认值：Axis.Horizontal。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  direction?: Axis;
  /**
   * 初始状态。<br/>
   * 默认值：ToolBarState.FLOATING。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  state?: ToolBarState;
}

/**
 * 定义单个工具栏的回调集合。所有回调均可选，未配置时不影响工具栏的状态切换、拖拽和停靠行为。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export class ToolBarCallbacks {
  /**
   * 停靠位置或布局方向实际变化时触发。回弹、容器尺寸变化引起的位置重校准以及仅展开或最小化形态变化不触发该回调。<br/>
   * 默认值：undefined，即不注册该回调。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  onDock?: ToolBarDockCallback;
  /**
   * 拖拽会话建立时触发一次，先于首次onDrag。<br/>
   * 默认值：undefined，即不注册该回调。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  onDragStart?: ToolBarDragStateCallback;
  /**
   * 拖拽过程中持续触发，用于报告悬浮球当前位置。<br/>
   * 默认值：undefined，即不注册该回调。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  onDrag?: ToolBarDragOffsetCallback;
  /**
   * 拖拽会话结束时触发一次。该回调不提供释放坐标，最终停靠结果通过getDockArea()和getDirection()查询。<br/>
   * 默认值：undefined，即不注册该回调。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  onDragEnd?: ToolBarDragStateCallback;
  /**
   * 工具栏逻辑状态成功切换时触发一次。非法或重复命令以及拖拽过程中的临时悬浮球形态不触发该回调。<br/>
   * 默认值：undefined，即不注册该回调。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  onStateChange?: ToolBarStateCallback;
}

/**
 * 构建ToolBarConfigs对象。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export interface ToolBarParams {
  /**
   * 工具栏子项列表。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  toolBarList: AdvancedToolBarV2Item[];
  /**
   * 工具栏初始停靠位置、布局和状态。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  initialParams: ToolBarInitialParams;
  /**
   * 高级工具栏属性。<br/>
   * 默认值：undefined。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  advancedToolBarModifier?: AdvancedToolBarV2Modifier;
  /**
   * 悬浮行为配置。<br/>
   * 默认值：undefined，即使用默认悬浮行为。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  floatingConfigs?: ToolBarFloatingConfigs;
  /**
   * 工具栏控制器。<br/>
   * 默认值：undefined，即不传入控制器。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  controller?: ToolBarController;
  /**
   * 工具栏回调集合。<br/>
   * 默认值：undefined，即不注册回调。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  callbacks?: ToolBarCallbacks;
  /**
   * 用于控制工具栏显隐的控制器。<br/>
   * 默认值：undefined，即不控制工具栏显隐。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  hideController?: ToolBarHideController;
}

/**
 * 定义单个工具栏的完整配置。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
@ObservedV2
export class ToolBarConfigs {
  /**
   * 工具栏子项列表，子项能力与普通ToolBarV2高级工具栏一致。<br/>
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  @Trace
  toolBarList: AdvancedToolBarV2Item[];
  /**
   * 工具栏初始停靠位置、布局和状态。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  initialParams: ToolBarInitialParams;
  /**
   * 高级工具栏属性，用于设置主轴长度、交叉轴长度、布局方向、工具栏样式和溢出菜单样式。<br/>
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  @Trace
  advancedToolBarModifier: AdvancedToolBarV2Modifier;
  /**
   * 悬浮行为配置，包括拖拽开关、可停靠热区、角热区类型和最小化配置。<br/>
   * 默认值：undefined，即使用默认悬浮行为。<br/>
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  @Trace
  floatingConfigs?: ToolBarFloatingConfigs;
  /**
   * 工具栏控制器，用于命令式切换状态、停靠和查询当前状态。<br/>
   * 默认值：undefined，即不传入控制器。需要主动控制工具栏时，应传入由开发者持有的控制器实例。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  controller?: ToolBarController;
  /**
   * 工具栏回调集合。<br/>
   * 默认值：undefined，即不注册回调。<br/>
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  @Trace
  callbacks?: ToolBarCallbacks;
  /**
   * 用于控制工具栏显隐的控制器。<br/>
   * 默认值：undefined，即不控制工具栏显隐。<br/>
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  hideController?: ToolBarHideController;
  /**
   * ToolBarConfigs的构造函数。
   *
   * @param { ToolBarParams } params - 单个工具栏的配置参数。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  constructor(params: ToolBarParams);
}

/**
 * 定义工具栏相对容器四条边的停靠偏移。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export interface ToolBarDockOffsetOptions {
  /**
   * 工具栏与容器上边的偏移。<br/>
   * 默认值：16vp。<br/>
   * 负值按默认值处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  top?: LengthMetrics;
  /**
   * 工具栏与容器右边的偏移。<br/>
   * 默认值：根据容器宽度自适应调整。<br/>
   * 负值按默认值处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  right?: LengthMetrics;
  /**
   * 工具栏与容器下边的偏移。<br/>
   * 默认值：16vp。<br/>
   * 负值按默认值处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  bottom?: LengthMetrics;
  /**
   * 工具栏与容器左边的偏移。<br/>
   * 默认值：根据容器宽度自适应调整。<br/>
   * 负值按默认值处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  left?: LengthMetrics;
}

/**
 * 定义业务内容在容器四条边上的避让策略。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export interface ToolBarSafeAreaOptions {
  /**
   * 上边的避让策略。<br/>
   * 默认值：ToolBarSafeAreaMode.NONE。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  top?: ToolBarSafeAreaMode;
  /**
   * 右边的避让策略。<br/>
   * 默认值：ToolBarSafeAreaMode.NONE。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  right?: ToolBarSafeAreaMode;
  /**
   * 下边的避让策略。<br/>
   * 默认值：ToolBarSafeAreaMode.NONE。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  bottom?: ToolBarSafeAreaMode;
  /**
   * 左边的避让策略。<br/>
   * 默认值：ToolBarSafeAreaMode.NONE。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  left?: ToolBarSafeAreaMode;
}

/**
 * 构建ToolBarContainerConfigs对象。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export interface ToolBarContainerOptions {
  /**
   * 工具栏与容器各边之间的停靠偏移。<br/>
   * 单位：vp。<br/>
   * 默认值：undefined，即各边使用默认偏移。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  dockOffset?: ToolBarDockOffsetOptions;
  /**
   * 工具栏之间的避让间隔。<br/>
   * 单位：vp。<br/>
   * 默认值：根据容器宽度自适应调整。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  gutter?: LengthMetrics;
  /**
   * 业务内容的逐边避让策略。<br/>
   * 默认值：undefined，即四边均为ToolBarSafeAreaMode.NONE。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  safeArea?: ToolBarSafeAreaOptions;
  /**
   * 跟手模式。<br/>
   * 默认值：HandednessAdaptationMode.NONE。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  adaptToHandedness?: HandednessAdaptationMode;
}

/**
 * 定义多个工具栏共享的容器级配置。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
@ObservedV2
export class ToolBarContainerConfigs {
  /**
   * 工具栏与容器各边之间的停靠偏移。边停靠时使用对应边的偏移，角停靠时分别使用两条邻边的偏移。<br/>
   * 单位：vp。<br/>
   * 默认值：undefined，即各边使用默认偏移。<br/>
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  @Trace
  dockOffset?: ToolBarDockOffsetOptions;
  /**
   * 工具栏之间的避让间隔。<br/>
   * 单位：vp。<br/>
   * 默认值：根据容器宽度自适应调整。<br/>
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  @Trace
  gutter?: LengthMetrics;
  /**
   * 业务内容的逐边避让策略，用于容器内业务内容与工具栏之间的布局避让。<br/>
   * 默认值：undefined，即四边均为ToolBarSafeAreaMode.NONE。<br/>
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  @Trace
  safeArea?: ToolBarSafeAreaOptions;
  /**
   * 跟手模式。<br/>
   * 默认值：HandednessAdaptationMode.NONE。<br/>
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  @Trace
  adaptToHandedness?: HandednessAdaptationMode;
  /**
   * ToolBarContainerConfigs的构造函数。
   *
   * @param { ToolBarContainerOptions } [options] - 容器级配置参数。未传入时使用默认配置。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  constructor(options?: ToolBarContainerOptions);
}

/**
 * ToolBarContainer组件，用于承载一个或多个浮动工具栏，支持停靠、安全区避让和跟手。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
@ComponentV2
export struct ToolBarContainer {
  /**
   * 工具栏配置列表。最多支持4个工具栏，超出部分不生效。每个元素对应一个独立的工具栏实例。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  @Require
  @Param
  toolbars: ToolBarConfigs[];
  /**
   * 容器级配置，包括停靠偏移、工具栏间距、内容避让和跟手。<br/>
   * 默认值：undefined，即使用各项默认配置。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  @Param
  containerConfigs?: ToolBarContainerConfigs;
  /**
   * 业务内容构建器。内容显示在容器内，工具栏覆盖在其上方。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  @BuilderParam
  content: Callback<void>;
}
