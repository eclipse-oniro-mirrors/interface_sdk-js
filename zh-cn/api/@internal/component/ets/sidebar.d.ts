/*
 * Copyright (c) 2021-2023 Huawei Device Co., Ltd.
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
* 容器内侧边栏样式枚举。
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 8 dynamic
 */
declare enum SideBarContainerType {

  /**
   * 侧边栏嵌入到组件内，和内容区并列显示。适用于需要同时展示侧边栏和内容区的场景。
   *
   * 整体容器大小不变时，显示侧边栏会导致内容区缩小，隐藏侧边栏会扩大内容区。
   *
   * 组件尺寸小于[minContentWidth]{@link SideBarContainerAttribute#minContentWidth} +
   * [minSideBarWidth]{@link SideBarContainerAttribute#minSideBarWidth(value: number)}，并且未设置showSideBar时，默认不显示侧边栏。
   *
   * 设置了showSideBar属性时，以showSideBar属性设置的值为准。
   * 
   * 未设置minSideBarWidth或minContentWidth时，采用对应接口的默认值进行计算。
   *
   * 组件在自动隐藏后，如果通过点击控制按钮唤出侧边栏，则侧边栏悬浮在内容区上显示。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  Embed = 0,

  /**
   * 侧边栏浮在内容区上面，不会影响内容区的大小。适用于需要临时展示侧边栏的场景。<br/>组件尺寸小于minContentWidth时，内容区会被截断显示。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  Overlay = 1,

  /**
   * 组件尺寸大于等于minSideBarWidth + minContentWidth时，采用Embed模式显示。
   *
   * 组件尺寸小于minSideBarWidth + minContentWidth时，采用Overlay模式显示。适用于需要响应式布局或多设备适配的场景。
   *
   * 未设置minSideBarWidth或minContentWidth时，会使用未设置接口的默认值进行计算，若计算的值小于600vp，则使用600vp作为模式切换的临界值。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  AUTO = 2,

  /**
   * 侧边栏和内容区并列显示，内容区超出部分移出组件外。侧边栏展开时，内容区显示灰色蒙层（颜色为#33000000）并被禁用事件，点击内容区可收起侧边栏。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  DISPLACE = 3
}

/**
* 侧边栏显示位置。
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 9 dynamic
 */
declare enum SideBarPosition {

  /**
   * 侧边栏位于容器左侧。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  Start,

  /**
   * 侧边栏位于容器右侧。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  End
}

/**
* 设置侧边栏控制按钮的图标。
*
* > **说明：**
*
* > 为规范匿名对象的定义，API 18版本修改了此处的元素定义。其中，保留了历史匿名对象的起始版本信息，会出现外层元素@since版本号高于内层元素版本号的情况，但这不影响接口的使用。
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 18 dynamic
 */
declare interface ButtonIconOptions {

  /**
   * 设置侧边栏显示时控制按钮的图标。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  shown: string | PixelMap | Resource;

  /**
   * 设置侧边栏隐藏时控制按钮的图标。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  hidden: string | PixelMap | Resource;

  /**
   * 设置侧边栏显示和隐藏状态切换时控制按钮的图标。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  switching?: string | PixelMap | Resource;
}

/**
* 设置侧边栏控制按钮的样式。
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 8 dynamic
 */
declare interface ButtonStyle {

  /**
   * 设置侧边栏控制按钮距离容器左界限的间距。
   *
   * 默认值：16vp
   *
   * 单位：vp
   *
   * 取值范围：[0, +∞)
   *
   * 异常值时取默认值。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  left?: number;

  /**
   * 设置侧边栏控制按钮距离容器上界限的间距。
   *
   * 默认值：48vp
   *
   * 单位：vp
   *
   * 取值范围：[0, +∞)
   *
   * 异常值时取默认值。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  top?: number;

  /**
   * 设置侧边栏控制按钮的宽度。
   *
   * 默认值：
   *
   * API version 9及之前版本：32vp
   *
   * 从API version 10开始：24vp
   *
   * 单位：vp
   *
   * 取值范围：[0, +∞)
   *
   * 异常值时取默认值。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  width?: number;

  /**
   * 设置侧边栏控制按钮的高度。
   *
   * 默认值：
   *
   * API version 9及之前版本：32vp
   *
   * 从API version 10开始：24vp
   *
   * 单位：vp
   *
   * 取值范围：[0, +∞)
   *
   * 异常值时取默认值。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  height?: number;

  /**
   * 设置侧边栏控制按钮的图标。
   *
   * 资源获取错误以及未设置该属性时，使用默认图标。
   *
   * @type { ?object } [since 8 - 17]
   * @type { ?ButtonIconOptions } [since 18]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  icons?: ButtonIconOptions;
}

/**
* 提供侧边栏可以显示和隐藏的容器，通过子组件定义侧边栏和内容区，第一个子组件表示侧边栏，第二个子组件表示内容区。
* 支持侧边栏导航布局场景，通过控制按钮或手势切换侧边栏显隐，可提升应用导航效率。
*
* > **说明：**
*
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 8 dynamic
 * @noninterop
 */
interface SideBarContainerInterface {

  /**
   * 创建侧边栏容器。
   *
   * @param { SideBarContainerType } type - 设置侧边栏的显示类型。<br/>默认值：SideBarContainerType.Embed
   * @returns { SideBarContainerAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  (type?: SideBarContainerType): SideBarContainerAttribute;
}

/**
* 设置分割线的样式。
*
* > **说明：**
*
* > 针对侧边栏子组件设置[通用属性宽高]{@link CommonMethod}时，宽高都不生效。
*
* > 针对侧边栏内容区设置[通用属性宽高]{@link CommonMethod}时，宽高都不生效，默认占满SideBarContainer的剩余空间。
*
* > 当[showSideBar]{@link SideBarContainerAttribute#showSideBar}属性未设置时，依据组件大小进行自动显示：
*
* > - 小于[minSideBarWidth]{@link SideBarContainerAttribute#minSideBarWidth(value: number)} +
* > [minContentWidth]{@link SideBarContainerAttribute#minContentWidth}：默认不显示侧边栏。
* >
* > - 大于等于minSideBarWidth + minContentWidth：默认显示侧边栏。
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
interface DividerStyle {

  /**
   * 分割线的线宽。
   *
   * 默认值：1vp
   *
   * 单位：vp
   *
   * 取值范围：[0, +∞)
   *
   * 异常值时取默认值。
   *
   * **说明**：
   *
   * 分割线的宽度不支持百分比设置。优先级低于[通用属性height]{@link CommonMethod#height(value: Length)}，超过通用属性设置大小时，按照通用属性进行裁切。部分设备硬件中存在1像素取整后分割
   * 线不显示问题，建议使用2像素。
   *
   * @default 1vp
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  strokeWidth: Length;

  /**
   * 分割线的颜色。
   *
   * 默认值：#000000，3%，黑色。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  color?: ResourceColor;

  /**
   * 分割线与侧边栏顶端的距离。
   *
   * 默认值：0
   *
   * 单位：vp
   *
   * 取值范围：[0, +∞)
   *
   * 异常值时取默认值。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  startMargin?: Length;

  /**
   * 分割线与侧边栏底端的距离。
   *
   * 默认值：0
   *
   * 单位：vp
   *
   * 取值范围：[0, +∞)
   *
   * 异常值时取默认值。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  endMargin?: Length;
}

/**
* 除支持[通用属性]{@link CommonMethod}外，还支持以下属性：
*
* 除支持[通用事件]{@link CommonMethod}外，还支持以下事件：
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 8 dynamic
 * @noninterop
 */
declare class SideBarContainerAttribute extends CommonMethod<SideBarContainerAttribute> {

  /**
   * 设置是否显示侧边栏。设置该属性值后会触发侧边栏的显示/隐藏动画。 当showSideBar属性未设置时，依据组件大小进行自动显示：小于minSideBarWidth + minContentWidth时默认不显示侧边栏，大于等于时默认显示侧边栏。 从API version 10开始，该属性支持$$双向绑定变量。
   * 
   * 当showSideBar属性未设置时，依据组件大小进行自动显示：小于minSideBarWidth + minContentWidth时默认不显示侧边栏，大于等于时默认显示侧边栏。
   *
   * 从API version 10开始，该属性支持[$$](docroot://ui/state-management/arkts-two-way-sync.md)双向绑定变量。
   *
   * @param { boolean } value - 是否显示侧边栏。<br/>true：显示侧边栏<br/>false：不显示侧边栏<br/>默认值：true
   * @returns { SideBarContainerAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  showSideBar(value: boolean): SideBarContainerAttribute;

  /**
   * 设置侧边栏控制按钮的属性。控制按钮用于切换侧边栏的显示和隐藏状态。
   *
   * @param { ButtonStyle } value - 侧边栏控制按钮的样式，用于配置控制按钮的位置、大小和图标。
   * @returns { SideBarContainerAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  controlButton(value: ButtonStyle): SideBarContainerAttribute;

  /**
   * 设置是否显示控制按钮。控制按钮用于控制showSideBar属性的切换，点击可显示或隐藏侧边栏，并更新showSideBar属性值。
   *
   * 通过控制按钮切换侧边栏的显隐会触发侧边栏的显示/隐藏动画。
   *
   * @param { boolean } value - 是否显示控制按钮。<br/>true：显示控制按钮<br/>false：不显示控制按钮<br/>默认值：true
   * @returns { SideBarContainerAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  showControlButton(value: boolean): SideBarContainerAttribute;

  /**
   * 当侧边栏的状态在显示和隐藏之间切换时触发回调。
   *
   * 触发该事件的条件：
   *
   * 1. showSideBar属性值变换时。
   * 2. showSideBar属性自适应行为变化时。
   * 3. 分割线拖拽触发[autoHide]{@link SideBarContainerAttribute#autoHide}时。
   *
   * @param { function } callback - true表示显示，false表示隐藏。
   * @returns { SideBarContainerAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  onChange(callback: (value: boolean) => void): SideBarContainerAttribute;

  /**
   * 设置侧边栏的宽度。设置为小于0的值时按默认值显示。受minSideBarWidth和maxSideBarWidth限制，当设置的值不在限制范围内时，取最近的边界值。
   *
   * 从API version 18开始，该参数支持[!!](docroot://ui/state-management/arkts-new-binding.md)双向绑定变量。
   *
   * @param { number } value - 侧边栏的宽度。<br/>默认值：240vp<br/>单位：vp<br/>取值范围：
   *     [0, +∞)<br/>异常值时取默认值。<br/>**说明：** <br/>API version 10以下版本的默认值为200vp，API version 10及以上版本的默认值为240vp。
   * @returns { SideBarContainerAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  sideBarWidth(value: number): SideBarContainerAttribute;

  /**
   * 设置侧边栏最小宽度。设置为小于0的值时按默认值显示。值不能超过侧边栏容器本身宽度，超过则使用侧边栏容器本身宽度。
   *
   * minSideBarWidth优先于侧边栏子组件minWidth，minSideBarWidth未设置时默认值优先级高于侧边栏子组件minWidth。
   *
   * @param { number } value - 侧边栏最小宽度。<br/>默认值：API version 9及以下版本默认值为200vp，API version 10及以上版本的默认值为240vp。<br/>单位：vp<br/>取值范围：[0, +∞)<br/>异常值时取默认值。
   * @returns { SideBarContainerAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  minSideBarWidth(value: number): SideBarContainerAttribute;

  /**
   * 设置侧边栏最大宽度。设置为小于0的值时按默认值显示。值不能超过侧边栏容器本身宽度，超过则使用侧边栏容器本身宽度。
   *
   * maxSideBarWidth优先于侧边栏子组件maxWidth，maxSideBarWidth未设置时默认值优先级高于侧边栏子组件maxWidth。
   *
   * @param { number } value - 侧边栏最大宽度。<br/>默认值：280vp<br/>单位：vp<br/>取值范围：
   *     [0, +∞)<br/>异常值时取默认值。<br/>值不能超过侧边栏容器本身宽度，超过则使用侧边栏容器本身宽度。
   * @returns { SideBarContainerAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  maxSideBarWidth(value: number): SideBarContainerAttribute;

  /**
   * 设置侧边栏的宽度。设置为小于0的值时按默认值显示。受minSideBarWidth和maxSideBarWidth限制，当设置的值不在限制范围内时，取最近的边界值。
   * 与[sideBarWidth](#sidebarwidth)相比，value参数新增了对百分比字符串和其他[像素单位](ts-pixel-units.md)的支持。
   *
   * 从API version 18开始，该参数支持[!!](docroot://ui/state-management/arkts-new-binding.md)双向绑定变量。
   *
   * @param { Length } value - 侧边栏的宽度。<br/>默认值：240vp<br/>单位：vp<br/>取值范围：
   *     [0, +∞)<br/>异常值时取默认值。<br/>**说明：** <br/>API version 9的默认值为200vp，API version 10及以上版本的默认值为240vp。
   * @returns { SideBarContainerAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  sideBarWidth(value: Length): SideBarContainerAttribute;

  /**
   * 设置侧边栏最小宽度。设置为小于0的值时按默认值显示。值不能超过侧边栏容器本身宽度，超过则使用侧边栏容器本身宽度。与
   * [minSideBarWidth]{@link SideBarContainerAttribute#minSideBarWidth(value: number)}相比，value参数新增了对百分比字符串和其他
   * [像素单位]{@link CommonMethod}的支持。
   *
   * minSideBarWidth优先于侧边栏子组件minWidth，minSideBarWidth未设置时默认值优先级高于侧边栏子组件minWidth。
   *
   * @param { Length } value - 侧边栏最小宽度。<br/>默认值：API version 9及以下版本默认值为200vp，
   *     API version 10的默认值为240vp。<br/>单位：vp<br/>取值范围：[0, +∞)<br/>异常值时取默认值。
   * @returns { SideBarContainerAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  minSideBarWidth(value: Length): SideBarContainerAttribute;

  /**
   * 设置侧边栏最大宽度。设置为小于0的值时按默认值显示。值不能超过侧边栏容器本身宽度，超过则使用侧边栏容器本身宽度。与
   * [maxSideBarWidth]{@link SideBarContainerAttribute#maxSideBarWidth(value: number)}相比，value参数新增了对百分比字符串和其他
   * [像素单位]{@link CommonMethod}的支持。
   *
   * maxSideBarWidth优先于侧边栏子组件maxWidth，maxSideBarWidth未设置时默认值优先级高于侧边栏子组件maxWidth。
   *
   * @param { Length } value - 侧边栏最大宽度。<br/>默认值：280vp<br/>单位：vp<br/>取值范围：
   *     [0, +∞)<br/>异常值时取默认值。<br/>值不能超过侧边栏容器本身宽度，超过则使用侧边栏容器本身宽度。
   * @returns { SideBarContainerAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  maxSideBarWidth(value: Length): SideBarContainerAttribute;

  /**
   * 设置当侧边栏拖拽到小于最小宽度后，是否自动隐藏。受minSideBarWidth属性方法影响，minSideBarWidth属性方法未设置值使用默认值。
   * 自动隐藏后showSideBar属性值同步更新为false，并触发onChange事件。
   *
   * 拖拽过程中判断是否要自动隐藏。小于最小宽度时需要拖拽越界一定距离（具体距离由系统实现决定）后触发自动隐藏，具有阻尼效果，避免误操作。
   *
   * @param { boolean } value - 侧边栏拖拽到小于最小宽度后，是否自动隐藏。<br/>true：会自动隐藏<br/>false：不会自动隐藏<br/>默认值：true
   * @returns { SideBarContainerAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  autoHide(value: boolean): SideBarContainerAttribute;

  /**
   * 设置侧边栏显示位置。
   *
   * @param { SideBarPosition } value - 侧边栏显示位置。<br/>默认值：SideBarPosition.Start
   * @returns { SideBarContainerAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  sideBarPosition(value: SideBarPosition): SideBarContainerAttribute;

  /**
   * 设置分割线的样式。
   *
   * @param { DividerStyle | null } value - 分割线的样式。<br/>默认为DividerStyle：显示分割线。<br/>- null或undefined：行为不做处理，分割线样式保持默认值，不做任何改
   *     变。<br/>**说明：** <br/>API version 11及以下版本，null效果为不显示分割线。
   * @returns { SideBarContainerAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  divider(value: DividerStyle | null): SideBarContainerAttribute;

  /**
   * 设置SideBarContainer组件内容区可显示的最小宽度。
   *
   * 设置为小于0，内容区显示的最小宽度为360vp，未设置该属性时，组件内容区的可缩小到0。
   *
   * Embed场景下，增大组件尺寸时仅增大内容区的尺寸。
   *
   * 缩小组件尺寸时，先缩小内容区的尺寸至minContentWidth。继续缩小组件尺寸时，保持内容区宽度minContentWidth不变，优先缩小侧边栏的尺寸。
   *
   * 当缩小侧边栏的尺寸至minSideBarWidth后，继续缩小组件尺寸时，
   *
   * - 如果[autoHide]{@link SideBarContainerAttribute#autoHide}属性为false，则会保持侧边栏宽度
   * [minSideBarWidth]{@link SideBarContainerAttribute#minSideBarWidth(value: number)}和内容区宽度minContentWidth不变，但内容区会被截断显
   * 示；
   * - 如果autoHide属性为true，则会优先隐藏侧边栏，然后继续缩小至内容区宽度minContentWidth后，内容区宽度保持不变，但内容区会被截断显示。
   *
   * minContentWidth优先于侧边栏的[maxSideBarWidth]{@link SideBarContainerAttribute#maxSideBarWidth(value: number)}与
   * sideBarWidth属性，minContentWidth未设置时默认值优先级低于设置的minSideBarWidth与maxSideBarWidth属性。
   *
   * @param { Dimension } value - SideBarContainer组件内容区可显示的最小宽度。<br/>默认值：360vp<br/>取值范围：[0, +∞)<br/>设置为小于0时按默认值处理。
   * @returns { SideBarContainerAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  minContentWidth(value: Dimension): SideBarContainerAttribute;

  /**
   * 设置是否支持通过手势滑动来显示或隐藏侧边栏。未通过该接口设置时，不支持通过手势滑动显示或隐藏侧边栏。
   *
   * > **说明：**
   *
   * > - 手势滑动生效范围为侧边栏+内容区（不含分割线），滑动距离达到100vp时改变侧边栏显示或隐藏状态，最大可滑动距离等于侧边栏宽度。
   * >
   * > - 当侧边栏位于容器左侧时：
   * > >   - 侧边栏隐藏时可向右滑动展开侧边栏。
   * > >   - 侧边栏显示时可向左滑动关闭侧边栏。
   * >
   * > - 当侧边栏位于容器右侧时：
   * > >   - 侧边栏隐藏时可向左滑动展开侧边栏。
   * > >   - 侧边栏显示时可向右滑动关闭侧边栏。
   *
   * @param { boolean } value - 设置是否支持通过手势滑动显示或隐藏侧边栏。<br/>true：支持手势滑动控制。<br/>false：不支持手势滑动控制。<br/>默认值：false
   * @returns { SideBarContainerAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  showSideBarWithGesture(value: boolean): SideBarContainerAttribute;
}

/**
* 提供侧边栏可以显示和隐藏的容器，通过子组件定义侧边栏和内容区，第一个子组件表示侧边栏，第二个子组件表示内容区。
*
* > **说明：**
*
*
* ###### 子组件
*
* 可以包含子组件。
*
* > **说明：**
* >
* > - 子组件类型：系统组件和自定义组件，不支持渲染控制类型（[if/else](docroot://ui/rendering-control/arkts-rendering-control-ifelse.md)、
* > [ForEach](docroot://ui/rendering-control/arkts-rendering-control-foreach.md)和
* > [LazyForEach](docroot://ui/rendering-control/arkts-rendering-control-lazyforeach.md)）。
* >
* > - 子组件个数：必须且仅包含2个子组件。
* >
* > - 子组件个数异常时：3个或以上子组件，显示第一个和第二个。1个子组件，显示侧边栏，内容区为空白。
* >
* > - SideBarContainer走焦时，先在内容区走焦，再在侧边栏走焦。
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 8 dynamic
 * @noninterop
 */
declare const SideBarContainer: SideBarContainerInterface;

/**
* Defines SideBarContainer Component instance.
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 8 dynamic
 * @noninterop
 */
declare const SideBarContainerInstance: SideBarContainerAttribute;