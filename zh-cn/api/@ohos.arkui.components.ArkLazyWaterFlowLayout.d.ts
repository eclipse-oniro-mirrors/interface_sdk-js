/*
 * Copyright (c) 2026 Huawei Device Co., Ltd.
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

/**
 * 定义懒加载垂直瀑布流布局组件。
 *
 * @interface LazyVWaterFlowLayoutInterface
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
export interface LazyVWaterFlowLayoutInterface {
  /**
   * 构造懒加载垂直瀑布流属性。
   *
   * @returns { LazyVWaterFlowLayoutAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  (): LazyVWaterFlowLayoutAttribute;
}

/**
 * 定义懒加载瀑布流布局属性。
 *
 * @extends CommonMethod<T>
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
export declare class LazyWaterFlowLayoutAttribute<T> extends CommonMethod<T> {
  /**
   * 行之间的间距。
   *
   * @param { LengthMetrics | undefined } value - 行之间的间距。
   *     <br>默认值：LengthMetrics.vp(0)
   * @returns { T }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  rowsGap(value: LengthMetrics | undefined): T;

  /**
   * 列之间的间距。
   *
   * @param { LengthMetrics | undefined } value - 列之间的间距。
   *     <br>默认值：LengthMetrics.vp(0)
   * @returns { T }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  columnsGap(value: LengthMetrics | undefined): T;

  /**
   * 设置懒加载瀑布流布局的header。
   *
   * @param { CustomBuilder | undefined } builder - header生成器函数
   *     <br>传递undefined将删除header。
   * @returns { T }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  header(builder: CustomBuilder | undefined): T;

  /**
   * 设置懒加载瀑布流布局的footer。
   *
   * @param { CustomBuilder | undefined } builder - footer生成器函数
   *     <br>传递undefined将删除footer。
   * @returns { T }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  footer(builder: CustomBuilder | undefined): T;

  /**
   * 设置header和footer的吸顶吸底样式。
   *
   * @param { StickyStyle | undefined } sticky - header和footer的吸顶吸底样式
   * @returns { T }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  sticky(sticky: StickyStyle | undefined): T;

  /**
   * 当组件中显示的第一个或最后一个项目更改时调用。
   * 它在组件初始化时会触发一次。
   *
   * @param { OnVisibleIndexesChangeCallback | undefined } callback - 回调函数，当可见区域中子组件的索引发生变化时触发。
   *     <br>传递undefined将取消注册回调。
   * @returns { T }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  onVisibleIndexesChange(callback: OnVisibleIndexesChangeCallback | undefined): T;
}

/**
 * 定义懒加载垂直瀑布流布局属性。
 *
 * @extends LazyWaterFlowLayoutAttribute<LazyVWaterFlowLayoutAttribute>
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
export declare class LazyVWaterFlowLayoutAttribute extends LazyWaterFlowLayoutAttribute<LazyVWaterFlowLayoutAttribute> {
  /**
     * 该参数用于指定当前瀑布流布局中的列数。
     *
     * - value设置为string类型时，可设置当前LazyVWaterFlowLayout的列数、固定列宽或最小列宽值。典型取值及对应含义如下，使用效果请参考[示例3](#示例3设置自适应列数)：
     *   1. columnsTemplate('1fr 1fr 2fr')可将LazyVWaterFlowLayout分为3列，组件宽度分为4等份，第1列占1份，第2列占1份，第3列占2份。
     *   2. columnsTemplate('repeat(auto-fit, track-size)')是设置最小列宽值为track-size，自动计算列数和实际列宽。
     *   3. columnsTemplate('repeat(auto-fill, track-size)')是设置固定列宽值为track-size，自动计算列数。
     *   4. columnsTemplate('repeat(auto-stretch, track-size)')是设置固定列宽值为track-size，使用[columnsGap](#columnsgap)作为最小列间距，自动计算列数和实际列间距。
     *
     *   其中，repeat、auto-fit、auto-fill、auto-stretch为关键字。track-size为列宽，支持的单位包括px、vp、%或有效数字，默认单位为vp，track-size至少包括一个有效列宽。
     *
     *   auto-fit模式和auto-stretch模式只支持track-size为一个有效列宽值，并且auto-stretch模式中的track-size只支持px、vp和有效数字，不支持%。
     *   auto-fill模式支持一个或多个有效列宽，如columnsTemplate('repeat(auto-fill, 20)')、columnsTemplate('repeat(auto-fill, 20 80px)')。
     *
     *   非repeat形式的模板串中每项仅支持'数字+fr'、'数字+px'、'数字+%'三种格式，不支持vp（如columnsTemplate('100vp 100vp')）。
     *   需要按固定vp尺寸自动计算列数时，应使用repeat(auto-fill, track-size)。
     * - value设置为ItemFillPolicy类型时，将根据LazyVWaterFlowLayout组件宽度对应的
     *   [断点类型](../../../ui/arkts-layout-development-grid-layout.md#栅格容器断点)确定列数。
     *   例如，ItemFillPolicy的fillType属性设置为PresetFillType.BREAKPOINT_DEFAULT时，在组件宽度属于sm及更小的断点区间时显示2列，
     *   属于md断点区间时显示3列，属于lg及更大的断点区间时显示5列，且每列均为1fr（表示每列占用1等份可用宽度）。
     * - value设置undefined时，恢复为默认值（1列）。
     *
   * @param { string | ItemFillPolicy | undefined } value - 布局中的列数。
   * @returns { LazyVWaterFlowLayoutAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  columnsTemplate(value: string | ItemFillPolicy | undefined): LazyVWaterFlowLayoutAttribute;
}

/**
 * 定义LazyVWaterFlowLayout组件。
 *
 * @type { LazyVWaterFlowLayoutInterface }
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @uicomponent
 * @since 26.0.0 dynamic
 */
export declare const LazyVWaterFlowLayout: LazyVWaterFlowLayoutInterface;

/**
 * 定义LazyVWaterFlowLayout组件实例。
 *
 * @type { LazyVWaterFlowLayoutAttribute }
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
export declare const LazyVWaterFlowLayoutInstance: LazyVWaterFlowLayoutAttribute;