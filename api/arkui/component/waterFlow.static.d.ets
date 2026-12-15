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
 * @file
 * @kit ArkUI
 */
import { AttributeModifier, UIScrollableCommonEvent, ScrollableCommonMethod, NestedScrollOptions, CommonMethod, OnWillScrollCallback, OnScrollCallback } from './common';
import { Builder, CustomBuilder, ComponentBuilder, CustomBuilderT } from './builder';
import { Length, Dimension, Margin, ConstraintSizeOptions, Resource, ItemFillPolicy } from './units';
import { Scroller, OnScrollFrameBeginCallback } from "./scroll";
import { ScrollSnapAlign, ScrollState, StickyStyle } from "./list";
import { ScrollSnapOffsetProvider } from './scrollCommon';
import { PlaceholderProvider } from '../../@ohos.arkui.placeholderRegister';
import { FlexDirection } from './enums';
import { ComponentContentBase } from '../../arkui/ComponentContent';
/**
 * function that returns item main size by index.
 *
 * @param { int } index - Index of the target water flow item.
 *     <br>Value range: [0, total number of child nodes - 1].
 * @returns { double } main size of the FlowItem at index
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export type GetItemMainSizeByIndex = (index: int) => double;

/**
 * Describes the configuration of the water flow item section.
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare class SectionOptions {

  /**
   * The number of FlowItems in this section.
   * The value should be an integer.
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  itemsCount: int;

  /**
   * The columns of this section in vertical layout, or rows in horizontal layout.
   * The value should be an integer.
   *
   * @default 1 one column in vertical layout, or one row in horizontal layout
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  crossCount?: int;

  /**
   * Callback used to obtain the main axis size,in vp, of the water flow item at a specified index during
   * the layout process of the WaterFlow component.
   * <p><strong>NOTE</strong>.
   * <br>1. When both <em>onGetItemMainSizeByIndex</em>
   * and the width or height attribute of the water flow item are used,
   * the main axis size is determined by the return value of <em>onGetItemMainSizeByIndex</em>,
   * which will override the main axis length of water flow item.
   * <br>2. Using <em>onGetItemMainSizeByIndex</em> can improve the efficiency of jumping to a specific position
   * or index in the <em>WaterFlow</em> component.
   * Avoid mixing the use of <em>onGetItemMainSizeByIndex</em> with sections that do not have it set,
   * as this can cause layout exceptions.
   * <br>3. If <em>onGetItemMainSizeByIndex</em> returns a negative number, the height of the water flow item is 0.
   * </p>
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  onGetItemMainSizeByIndex?: GetItemMainSizeByIndex;

  /**
   * Gap between columns. If this parameter is not set, the value of columnsGap for the water flow is used.
   * If this parameter is set to an invalid value, 0 vp is used.
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  columnsGap?: Dimension;

  /**
   * Gap between rows. If this parameter is not set, the value of <em>rowsGap</em> for the water flow is used.
   * If this parameter is set to an invalid value, 0 vp is used.
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  rowsGap?: Dimension;

  /**
   * Padding of the section. A value of the Length type specifies the margin for all the four sides.
   *
   * @default {top: 0, right: 0, bottom: 0, left: 0}
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  margin?: Margin | Dimension;
}

/**
 * Describes the water flow item sections.
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare class WaterFlowSections {

  /**
   * A constructor used to create a <em>WaterFlowSections</em> object.
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  constructor();

  /**
   * Changes sections by removing or replacing an existing section and/or adding a section.
   *
   * @param { int } start - Zero-based index at which the changing starts. The value is converted to an integer.
   *     <br>The value should be an integer.
   *     <br><em>NOTE</em>
   *     <br>1. A negative index counts back from the end of the section list. If -<em>WaterFlowSections.length()</em>
   *     <= <em>start</em> < <em>0</em>, <em>start</em> + <em>array.length</em> is used.
   *     <br>2. If <em>start</em> < -<em>WaterFlowSections.length()</em>, <em>0</em> is used.
   *     <br>3. If <em>start</em> >= <em>WaterFlowSections.length()</em>, a new section is added at the end.
   * @param { int } [deleteCount] - Number of sections to be deleted from the position specified by <em>start</em>.
   *     <br>The value should be an integer.
   *     <br><em>NOTE</em>
   *     <br>1. If <em>deleteCount</em> is omitted, or if its value is greater than or equal to the number of sections
   *     from
   *     the position specified by <em>start</em> to the end of the <em>WaterFlowSections</em>,
   *     then all sections from the position specified by <em>start</em> to the end of the <em>WaterFlowSections</em>
   *     will be deleted.
   *     <br>2. If <em>deleteCount</em> is <em>0</em> or a negative number, no sections are deleted.
   * @param { Array<SectionOptions> } [sections] - Sections to add to the section list, beginning from the position
   *     specified by <em>start</em>.
   *     If no section is specified, <em>splice()</em> will only delete sections from the <em>WaterFlow</em>
   *     component.
   * @returns { boolean } Whether the splice was successful.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  splice(start: int, deleteCount?: int, sections?: Array<SectionOptions>): boolean;

  /**
   * Adds the specified sections to the end of the <em>WaterFlow</em> component.
   *
   * @param { SectionOptions } section - Sections to add to the end of the <em>WaterFlow</em> component.
   * @returns { boolean } Whether the push was successful.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  push(section: SectionOptions): boolean;

  /**
   * Updates the configuration of a specified water flow item section.
   *
   * @param { int } sectionIndex - Zero-based index of the water flow item section to update. The value is converted
   *     to an integer.
   *     <br>The value should be an integer.
   *     <br><em>NOTE</em>
   *     <br>1. A negative index counts back from the end of the section list. If -<em>WaterFlowSections.length()</em>
   *     <= <em>sectionIndex</em> < <em>0</em>, <em>sectionIndex</em> + <em>array.length</em> is used.
   *     <br>2. If <em>sectionIndex</em> < -<em>WaterFlowSections.length()</em>, <em>0</em> is used.<br>3. If <em>
   *     sectionIndex</em> >= <em>WaterFlowSections.length()</em>, a new section is added at the end.
   * @param { SectionOptions } section - New section configuration.
   * @returns { boolean } Whether the update was successful.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  update(sectionIndex: int, section: SectionOptions): boolean;

  /**
   * Obtains the configuration of all sections in the <em>WaterFlow</em> component.
   *
   * @returns { Array<SectionOptions> } Returns all the section options in the WaterFlow.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  values(): Array<SectionOptions>;

  /**
   * Obtains the number of sections in the <em>WaterFlow</em> component.
   *
   * @returns { int } Returns section counts in the WaterFlow.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  length(): int;
}

/**
 * Declare layout modes of WaterFlow.
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare enum WaterFlowLayoutMode {

  /**
   * Default layout mode where water flow items are arranged from top to bottom. Items in the viewport depend on the
   * layout of all items above them.
   * As such, in cases of redirection or switching the number of columns, the layout of all items above the viewport
   * must be recalculated.
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  ALWAYS_TOP_DOWN = 0,

  /**
   * Sliding window mode. This mode only takes into account the layout in the viewport,
   * without depending on water flow items above the viewport.
   *
   * <p><strong>NOTE</strong>
   * <br> 1. During a non-animated redirection to a distant location, water flow items are laid out forward or backward based on the target position.
   * If the user then swipes back to the position prior to the redirection, the layout of the content may not be consistent with its previous state.
   * This can lead to misalignment of the top nodes when the user swipes back to the top after the redirection.
   * To counteract this issue, in this layout mode, the layout will be automatically adjusted after reaching the top of the viewport to ensure that the top is aligned.
   * If there are multiple sections, adjustments will be made to the sections within the viewport when scrolling ends.
   * <br> 2. The total offset returned by the currentOffset API of scroller is inaccurate after a redirection or data update. This offset will be recalibrated when the user swipes back to the top.
   * <br> 3. If a jump action (for example, by calling scrollToIndex without animation or scrollEdge) and
   * an input offset (such as from a swipe gesture or a scrolling animation) are both initiated within the same frame, both will be executed.
   * <br> 4. If the scrollToIndex API is called without animation to jump to a distant position (beyond the range of visible water flow items in the window),
   * the total offset is calculated in the sliding window mode.
   * </p>
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  SLIDING_WINDOW = 1
}

/**
 * Provides parameters of the <em>WaterFlow</em> component.
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface WaterFlowOptions {

  /**
   * Footer of the WaterFlow component.
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  footer?: CustomBuilder;

  /**
   * Footer of the WaterFlow component.
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  footerContent?: ComponentContentBase;

  /**
   * Controller of the scrollable component, bound to the scrollable component.
   * <p><strong>NOTE</strong>.
   * <br>The scroller cannot be bound to other scrollable components, such as ArcList, List, Grid, or Scroll.
   * </p>
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  scroller?: Scroller;

  /**
   * Water flow item sections. Different sections can have different numbers of columns.
   * <p><strong>NOTE</strong>.
   * <br>1. When <em>sections</em> is used, the <em>columnsTemplate</em>
   * and <em>rowsTemplate</em> attributes are ignored.
   * <br>2. When <em>sections</em> is used, the footer cannot be set separately.
   * The last section can function as the footer.
   * </p>
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  sections?: WaterFlowSections;

  /**
   * Layout mode of the <em>WaterFlow</em> component.
   *
   * @default ALWAYS_TOP_DOWN
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  layoutMode?: WaterFlowLayoutMode;
}

/**
 * Defines a UIWaterFlowEvent which is used to set event to target component.
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 26.0.0 static
 */
export declare interface UIWaterFlowEvent extends UIScrollableCommonEvent {

  /**
   * Set or reset the callback which is triggered when the WaterFlow will scroll.
   *
   * @param { OnWillScrollCallback | undefined } callback - callback function, triggered when the WaterFlow will scroll.
   *     Passing undefined will unregister the callback.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 26.0.0 static
   */
  setOnWillScroll(callback: OnWillScrollCallback | undefined): void;

  /**
   * Set or reset the callback which is triggered when WaterFlow view did scroll.
   *
   * @param { OnScrollCallback | undefined } callback - callback function, triggered when the WaterFlow did scroll.
   *     Passing undefined will unregister the callback.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 26.0.0 static
   */
  setOnDidScroll(callback: OnScrollCallback | undefined): void;

  /**
   * Set or reset the callback which is triggered when the start and end positions of the display change.
   *
   * @param { OnWaterFlowScrollIndexCallback | undefined } callback - callback function, triggered when start or
   *     end positions of the display change. Passing undefined will unregister the callback.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 26.0.0 static
   */
  setOnScrollIndex(callback: OnWaterFlowScrollIndexCallback | undefined): void;
}

/**
 * Defines the callback type used in onScrollIndex.
 *
 * @param { int } first - the first index in visible content.
 * @param { int } last - the last index in visible content.
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 26.0.0 static
 */
export declare type OnWaterFlowScrollIndexCallback = (first: int, last: int) => void;

/**
 * The WaterFlowAttribute.
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 * @noninterop
 */
export declare interface WaterFlowAttribute extends ScrollableCommonMethod {
  /**
   * Sets the number of columns in the layout. If this attribute is not set, one column is used by default.
   *
   * @param { string | ItemFillPolicy | undefined } value - Number of columns in the layout.
   *     <br>Default value: <em>'1fr'</em>. Passing undefined will restore the default value.
   * @returns { this }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  default columnsTemplate(value: string | ItemFillPolicy | undefined): this;

  /**
   * Sets the size constraints of the child components during layout.
   *
   * @param { ConstraintSizeOptions | undefined } value - Size constraints of the child components during layout.
   *     If the value specified is less than 0, this parameter does not take effect.
   * @returns { this }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  default itemConstraintSize(value: ConstraintSizeOptions | undefined): this;

  /**
   * Sets the number of rows in the layout. If this attribute is not set, one row is used by default.
   *
   * @param { string | undefined } value - Number of rows in the layout.<br>Default value: <em>'1fr'</em>
   * @returns { this }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  default rowsTemplate(value: string | undefined): this;

  /**
   * Sets the gap between columns.
   *
   * @param { Length | undefined } value - Gap between columns.
   *     <br>The value must be greater than or equal to 0. Default value: <em>0</em>
   *     <br>Value range: [0, +∞).
   * @returns { this }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  default columnsGap(value: Length | undefined): this;

  /**
   * Sets the gap between rows.
   *
   * @param { Length | undefined } value - Gap between rows.<br>Default value: <em>0</em>
   * @returns { this }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  default rowsGap(value: Length | undefined): this;

  /**
   * Sets the main axis direction of the layout.
   *
   * @param { FlexDirection | undefined } value -  Main axis direction of the layout.<br>Default value: <em>
   *     FlexDirection.Column</em>
   * @returns { this }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  default layoutDirection(value: FlexDirection | undefined): this;

  /**
   * Sets the scroll snap strategy used after user scrolling in the WaterFlow.
   *
   * Supports top-down, segmented, and sliding-window layouts. START, CENTER, and END align items
   * with the start, center, and end of the viewport along the scrolling axis.
   * A custom provider calculates the approach distance and absolute final scroll target in vp.
   * Targets are constrained to the legal scroll range. No snapping is enabled by default.
   * NONE or undefined clears the strategy and restores the default scrolling behavior.
   *
   * @param { ScrollSnapAlign | ScrollSnapOffsetProvider | undefined } strategy - Built-in alignment or custom provider.
   * @returns { this } The WaterFlow attribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 26.1.0 static
   */
  default scrollSnapStrategy(strategy: ScrollSnapAlign | ScrollSnapOffsetProvider | undefined): this;

  /**
   * Sets the number of items to be cached.
   *
   * @param { int | undefined } value - Number of water flow items to be preloaded (cached).
   *     <br>Default value: number of nodes visible on the screen, with the maximum value of 16
   *     <br>Value range: [0, +∞).
   *     <br>Values less than 0 are treated as <em>1</em>.
   * @returns { this } the attribute of the water flow.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  default cachedCount(value: int | undefined): this;

  /**
   * Sets the number of water flow items to be cached (preloaded) and specifies whether to display the cached nodes.
   *
   * @param { int | undefined } count - Number of water flow items to be preloaded (cached).
   *     <br>Default value: number of nodes visible on the screen, with the maximum value of 16
   *     <br>Value range: [0, +∞).
   *     <br>Values less than 0 are treated as <em>1</em>.
   * @param { boolean | undefined } show - Whether to display the cached water flow items.
   * @returns { this } the attribute of the water flow.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  default cachedCount(count: int | undefined, show: boolean | undefined): this;

  /**
   * Sets whether to synchronously load all child components in the WaterFlow.
   *
   * @param { boolean | undefined } enable - Whether to synchronously load all child components in the WaterFlow.
   *     <br>Default value: true. Passing undefined will restore the default value.
   * @returns { this } The attribute of the WaterFlow.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 26.0.0 static
   */
  default syncLoad(enable: boolean | undefined): this;

  /**
   * Sets whether empty branches are supported in lazy loading.
   *
   * @param { boolean | undefined } supported - Indicates whether empty branches are supported in lazy loading.
   *     <br>Default value: false, passing undefined will restore the default value.
   *     <br>If set to false, LazyForEach or Repeat with virtualScroll does not allow empty branches.
   *     <br>If set to true, an empty branch of LazyForEach or Repeat with virtualScroll is treated as a node of
   *     zero size.
   * @returns { this } the attribute of the WaterFlow.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 26.0.0 static
   */
  default supportEmptyBranchInLazyLoading(supported: boolean | undefined): this;

  /**
   * Called when scrolling begin each frame.
   * Anonymous Object Rectification.
   *
   * @param { OnScrollFrameBeginCallback | undefined } event - callback function, triggered when the scrolling begin
   *     each frame.
   * @returns { this } the attribute of the water flow.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  default onScrollFrameBegin(event: OnScrollFrameBeginCallback | undefined): this;

  /**
   * Triggered when the first or last item displayed in the component changes.
   * It is triggered once when the component is initialized.
   *
   * @param { function | undefined } event - Callback function, triggered when the first or last item
   *     displayed in the waterflow changes.
   *     "first": the index of the first item displayed in the waterflow,
   *     "last": the index of the last item displayed in the waterflow.
   * @returns { this } the attribute of the water flow.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  default onScrollIndex(event: ((first: int, last: int) => void) | undefined): this;

  /**
   * Called when the scrollable will scroll.
   *
   * @param { OnWillScrollCallback | undefined } handler - callback of scrollable.
   * @returns { this }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  default onWillScroll(handler: OnWillScrollCallback | undefined): this;

  /**
   * Called when the scrollable did scroll.
   *
   * @param { OnScrollCallback | undefined } handler - callback of scrollable,
   *     scrollOffset is offset this frame did scroll, scrollState is current scroll state.
   * @returns { this }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  default onDidScroll(handler: OnScrollCallback | undefined): this;

  /**
   * Set WaterFlow options.
   *
   * @param { WaterFlowOptions } [options] - WaterFlow constructor options
   * @returns { WaterFlowAttribute } Returns the instance of the WaterFlowAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @unpublished
   * @stagemodelonly
   * @since 26.0.1 staticonly
   */
  default setWaterFlowOptions(options?: WaterFlowOptions): this;

  /**
   * Sets a scroll placeholder provider for the **WaterFlow** component. When the framework predicts
   * that creating the next item within the remaining frame budget would overrun the frame, it first
   * displays a placeholder for that item and creates the real item across frames on the UI thread.
   *
   * The provider returns the placeholder description of an item: **id** refers to a template
   * registered through getPlaceholderRegister().register and **size** is a layout suggestion.
   * If the provider returns **undefined**, or the returned **id** is missing or not registered,
   * the system default placeholder is used and scrolling is not interrupted.
   *
   * <br>**NOTE**<br>
   * 1. This attribute is opt-in: if it is not set, the **WaterFlow** component keeps the current
   * behavior, including the semantics of **syncLoad**.
   * 2. The placeholder template must be a global, parameterless
   * **@Builder({ isPlaceholder: true })** function that performs read-only static rendering.
   * 3. After the real item has been created, it is re-laid out under the normal layout constraints of
   * the water flow item and replaces the placeholder, keeping the scroll anchor.
   *
   * @param { PlaceholderProvider | undefined } provider - Placeholder provider of the item at the
   *     given index.
   * @returns { this } The WaterFlow attribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 26.1.0 static
   */
  default scrollPlaceholder(provider: PlaceholderProvider | undefined): this;

  /**
   * Set the header component of the WaterFlow component. The head assembly is displayed at the start position of the
   * main axis of the waterfall flow, taking into account the total size of the waterfall flow content and the
   * rollable range.
   * When the size of the header component changes, the total content size and scrollable range are updated
   * accordingly.
   *
   * > **Note: * *
   * >
   * > Currently, only vertical waterfall flows are supported, i.e.
   * > [layoutDirection]{@link WaterFlowAttribute#layoutDirection} is set to FlexDirection.Column(default) or
   * > FlexDirection.ColumnReverse; In landscape layout(FlexDirection.Row or FlexDirection.RowReverse), the header
   * > component is not displayed.
   *
   *
   * @param { CustomBuilder | ComponentContentBase | undefined } builder - Constructor of the header component.
   *     <br>Default value: undefined, indicating that the header component is not displayed.
   *     <br>When the value is undefined, if the header component already exists, it will also be removed.
   * @returns { this }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 26.1.0 static
   */
  default header(builder: CustomBuilder | ComponentContentBase | undefined): this;

  /**
   * Sets the tail component of the WaterFlow component. The tail assembly is displayed at the end of the main axis of
   * the waterfall flow, taking into account the total size of the waterfall flow content and the rollable range.
   * When the size of the tail component changes, the total content size and scrollable range are updated accordingly.
   *
   * The priority of this attribute is higher than that of footer and footerContent in
   * [WaterFlowOptions]{@link WaterFlowOptions}. If both of them are set, the tail component of this attribute is
   * used,
   * The tail component set by footer and footerContent does not take effect.
   *
   * > **Note: * *
   * >
   * > - Currently only vertical waterfall flows are supported, i.e.
   * > [layoutDirection]{@link WaterFlowAttribute#layoutDirection} is set to FlexDirection.Column(default) or
   * > FlexDirection.ColumnReverse; In a horizontal layout(FlexDirection.Row or FlexDirection.RowReverse), the tail
   * > component set by this attribute is not displayed.
   * > - The footer and footerContent in [WaterFlowOptions]{@link WaterFlowOptions} are not restricted by the above
   * > directions, and the tail components set in the horizontal waterfall flow can still be displayed;
   * > If this attribute is set at the same time, this attribute has a higher priority, and footer and footerContent
   * > do not take effect. In this case, the tail component in the horizontal waterfall flow is not displayed.
   * > - You can also use this attribute to set the tail component when using the grouping mixed layout.
   *
   *
   * @param { CustomBuilder | ComponentContentBase | undefined } builder - Constructor of the tail component.
   *     <br>Default value: undefined, indicating that the tail component is not displayed.
   *     <br>If the value is undefined, the tail component will be removed if it already exists.
   * @returns { this }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 26.1.0 static
   */
  default footer(builder: CustomBuilder | ComponentContentBase | undefined): this;

  /**
   * Sets whether the head set by [header]{@link WaterFlowAttribute#header} is attached to the start position of the
   * viewport of the scrolling parent container during scrolling,
   * and whether the tail, set by [footer]{@link WaterFlowAttribute#footer}, is stuck at the end of the scroll parent
   * container viewport.
   * This attribute is valid only when the head or tail component is set.
   *
   * > **Note: * *
   * >
   * > - The first scrolling parent container found by the WaterFlow is valid. The scrolling parent container must be
   * > a valid scrolling parent container, such as Scroll, List, scrollable Grid, or WaterFlow.
   * > Vertically scroll the container. The non-scrolling container(for example, Column) in the middle does not affect
   * > the search. If the first scrolling container found in the search is of another type(invalid), this attribute
   * > does not take effect.
   * > - The tail component set by footer or footerContent in [WaterFlowOptions]{@link WaterFlowOptions} is not
   * > affected by this property and does not participate in bottoming.
   *
   *
   * @param { StickyStyle | undefined } style - Adsorption mode of the head assembly and tail assembly. Can be set
   *     to StickyStyle.Header(head assembly ceiling),
   *     StickyStyle.Footer or StickyStyle.BOTH (Both head assembly ceiling and tail assembly bottom suction)
   *     Setting StickyStyle.Header | StickyStyle.Footer can also achieve the effect of simultaneously supporting the
   *     head assembly ceiling and tail assembly bottom suction.
   *     <br>When the value is undefined, the default value StickyStyle.None is restored and the adsorption effect is
   *     disabled.
   *     <br>Default value: StickyStyle.None.
   * @returns { this }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 26.1.0 static
   */
  default sticky(style: StickyStyle | undefined): this;

  /**
   * Called attributeModifier.
   *
   * @param { AttributeModifier<WaterFlowAttribute> | AttributeModifier<CommonMethod> | undefined } modifier
   * @returns { this }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 static
   */
  default attributeModifier(modifier: AttributeModifier<WaterFlowAttribute> | AttributeModifier<CommonMethod> | undefined): this;
}

/**
 * Defines WaterFlow Component.
 *
 * @param { WaterFlowOptions } [options] - options
 * @param { CustomBuilder } [content_] - container
 * @returns { WaterFlowAttribute }
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 * @noninterop
 */
@ComponentBuilder
export declare function WaterFlow(
    options?: WaterFlowOptions,
    content_?: CustomBuilder,
): WaterFlowAttribute;

/**
 * Defines WaterFlow Component.
 *
 * @param { CustomBuilderT<WaterFlowAttribute> } style_ - The style to create a WaterFlow.
 * @param { CustomBuilder } [content_]
 * @returns { WaterFlowAttribute } The attribute of the WaterFlow.
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @unpublished
 * @stagemodelonly
 * @since 26.0.1 staticonly
 * @noninterop
 */
@Builder
export declare function WaterFlow(
    style_: CustomBuilderT<WaterFlowAttribute>,
    content_?: CustomBuilder
): WaterFlowAttribute;
