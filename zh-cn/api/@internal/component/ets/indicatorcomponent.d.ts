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
 * limitations under the License.
 */

/**
  * @file
  * @kit ArkUI
 */

/**
 * Indicator组件的控制器，可以将此对象绑定至Indicator组件来控制翻页。通过将同一IndicatorComponentController
 * 实例传入IndicatorComponent的构造函数和Swiper组件的indicator属性，可实现Indicator与Swiper的绑定联动。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 15 dynamic
 */
declare class IndicatorComponentController {
  /**
   * IndicatorComponentController的构造函数。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 15 dynamic
   */
  constructor();

  /**
   * 跳转到下一导航点。当与Swiper组件绑定时，同时会控制Swiper切换至下一页面。适用于通过按钮或其他交互方式控制导航点切换的场景。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 15 dynamic
   */
  showNext():void;

  /**
   * 跳转到上一导航点。当与Swiper组件绑定时，同时会控制Swiper切换至上一页面。适用于通过按钮等交互方式控制导航点切换的场景。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 15 dynamic
   */
  showPrevious():void;

   /**
   * 翻至指定导航点。使用该方法前须确保该控制器已绑定至Indicator组件。适用于需要跳转到指定导航点的场景。
   *
   * @param { number } index - 指定导航点在Swiper中的索引值。<br/>**说明：** <br/>设置的值小于0或大于最大导航点索引时，取0。
   * @param { boolean } [useAnimation] - 设置翻至指定导航点时是否有动效，true表示有动效，false表示没有动效。<br/>默认值：false。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 15 dynamic
   */
  changeIndex(index: number, useAnimation?: boolean):void;
}

/**
 * 提供指示器的接口。
 *
 * @interface IndicatorComponentInterface
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 15 dynamic
 */
interface IndicatorComponentInterface {
   
  /**
   * 设置指示器时调用。
   *
   * @param { IndicatorComponentController } controller - indicator component controller.
   * @returns { IndicatorComponentAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 15 dynamic
   */
  (controller?: IndicatorComponentController): IndicatorComponentAttribute;
}

/**
 * 除支持[通用属性]{@link CommonMethod}外，还支持以下属性。
 *
 * @extends CommonMethod<IndicatorComponentAttribute>
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 15 dynamic
 */
declare class IndicatorComponentAttribute extends CommonMethod<IndicatorComponentAttribute> {
 /**
   * 设置首次显示时当前导航点的索引值。传入值小于0或大于等于导航点数量时，按照默认值0处理。
   * 
   * 单独导航点组件和Swiper绑定的时候，该属性不生效。
   *
   * @param { number } index - 首次显示的导航点索引。<br/>默认值：0。
   * @returns { IndicatorComponentAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 15 dynamic
   */
  initialIndex(index: number): IndicatorComponentAttribute;

  /**
   * 设置导航点总数量。未与Swiper绑定时，可通过该接口自定义导航点数量。 Indicator组件与Swiper绑定时，以Swiper的页面数量为准。
   * 
   * 单独导航点组件和Swiper绑定的时候，以Swiper的页面数量为准。
   *
   * @param { number } totalCount - 导航点总数量。<br/>未与Swiper绑定时，总数至少为2。<br/>默认值：2，传入0、1或负数时按2处理。
   * @returns { IndicatorComponentAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 15 dynamic
   */
  count(totalCount: number): IndicatorComponentAttribute;

  /**
   * 设置可选导航点指示器样式。
   *
   * @param { DotIndicator | DigitIndicator } indicatorStyle - 导航点指示器样式。<br/> - DotIndicator：圆点指示器样式，适用于展示简洁的位置提示。<br/> - DigitIndicator：数字指示器样式，适用于需要明确显示当前位置的场景。<br/>&nbsp;&nbsp;默认类型：DotIndicator。<br/>未与Swiper绑定且为DotIndicator时，maxDisplayCount从API版本26.0.1起生效，之前版本不生效。
   * @returns { IndicatorComponentAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 15 dynamic
   */
  style(indicatorStyle: DotIndicator | DigitIndicator): IndicatorComponentAttribute;

  /**
   * 设置是否开启循环。
   * 
   * 单独导航点组件和Swiper绑定的时候，该属性不生效。
   *
   * @param { boolean } isLoop - 是否开启循环。true为开启循环，false为不开启循环。<br/>默认值：true。
   * @returns { IndicatorComponentAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 15 dynamic
   */
  loop(isLoop: boolean): IndicatorComponentAttribute;

  /**
   * 设置导航点是否为纵向排列。 Indicator组件与Swiper绑定时，该属性不生效。
   *
   * @param { boolean } isVertical - 是否为纵向排列。true为纵向排列，false为横向排列。<br/>默认值：false。
   * @returns { IndicatorComponentAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 15 dynamic
   */
  vertical(isVertical: boolean): IndicatorComponentAttribute;

  /**
   * 当前显示元素索引变化时触发该事件，返回值为当前显示元素的索引值。 Swiper组件结合LazyForEach使用时，不能在onChange事件里触发子页面UI的刷新。
   *
   * > **说明：**
   * >
   * > - 如果是动画引起的索引变化，回调在动画结束时触发。
   * >
   * > - 与onSelected的区别：onSelected在选中状态改变时立即触发，onChange在动画结束后触发。
   *
   * @param { Callback<number> } event - 当前显示元素的索引。
   * @returns { IndicatorComponentAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 15 dynamic
   */
  onChange(event: Callback<number>): IndicatorComponentAttribute;
}

/**
 * Defines IndicatorComponent.
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 15 dynamic
 */
declare const IndicatorComponent: IndicatorComponentInterface;

/**
 * Defines IndicatorComponent instance.
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 15 dynamic
 */
declare const IndicatorComponentInstance: IndicatorComponentAttribute;