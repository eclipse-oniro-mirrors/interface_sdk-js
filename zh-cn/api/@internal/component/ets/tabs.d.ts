/*
 * Copyright (c) 2021-2025 Huawei Device Co., Ltd.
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
* 系统材质模块。在设置tabBar悬浮样式系统材质属性时使用其中的ImmersiveMaterial类型。
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare type UIMaterial = import('../api/@ohos.arkui.uiMaterial').uiMaterial;

/**
* CommonModifier类型用于设置Tabs组件参数。
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 15 dynamic
 * @noninterop
 */
declare type CommonModifier = import('../api/arkui/CommonModifier').CommonModifier;

/**
* TabBar布局模式枚举。
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 7 dynamic
 */
declare enum BarMode {

  /**
   * 每一个TabBar均使用实际布局宽度，超过总长度（横向Tabs的[barWidth]{@link TabsAttribute#barWidth}，纵向Tabs的
   * [barHeight]{@link TabsAttribute#barHeight(value: Length)}）后可滑动。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  Scrollable = 0,

  /**
   * 所有TabBar平均分配barWidth宽度（纵向时平均分配barHeight高度）。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  Fixed = 1
}

/**
* 点击[TabBar]{@link TabContentAttribute#tabBar(options: string | Resource | CustomBuilder | TabBarOptions)}页签时切换
* TabContent的动画形式枚举。
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare enum AnimationMode {

  /**
   * 先加载目标页内容，再开始切换动画。适用于需要先确保内容加载完成再展示动画的场景，可避免动画过程中出现空白内容，推荐用于内容加载较快、需要平滑过渡的场景。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  CONTENT_FIRST = 0,

  /**
   * 先开始切换动画，再加载目标页内容；生效需要同时需要满足：Tabs的height、width没有设置成auto。适用于需要立即响应用户操作、快速开始动画的场景，推荐用于内容加载较慢但希望提供快速视觉反馈的场景。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  ACTION_FIRST = 1,

  /**
   * 关闭默认动画。调用TabsController的[changeIndex]{@link TabsController#changeIndex}接口切换TabContent时该枚举值不生效。
   *
   * 可以通过设置[animationDuration]{@link TabsAttribute#animationDuration}为0实现调用TabsController的changeIndex接口时不带动画。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  NO_ANIMATION = 2,

  /**
   * 先加载目标页内容，再无动画跳转到目标页附近，最后有动画跳转到目标页。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  CONTENT_FIRST_WITH_JUMP = 3,

  /**
   * 先无动画跳转到目标页附近，再有动画跳转到目标页，最后加载目标页内容。此项生效需要同时需要满足：Tabs的height、width没有设置成auto。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  ACTION_FIRST_WITH_JUMP = 4
}

/**
* Tabs页签位置枚举。
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 7 dynamic
 */
declare enum BarPosition {

  /**
   * vertical属性设置为true时，页签位于容器左侧；vertical属性设置为false时，页签位于容器顶部。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  Start,

  /**
   * vertical属性设置为true时，页签位于容器右侧；vertical属性设置为false时，页签位于容器底部。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  End
}

/**
* [Scrollable]{@link TabsAttribute#barMode(value: BarMode, options?: ScrollableBarModeOptions)}模式下不滚动时的页签排布方式枚举。
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare enum LayoutStyle {

  /**
   * 当页签内容超过TabBar宽度时，TabBar可滚动。
   *
   * 当页签内容不超过TabBar宽度时，TabBar不可滚动，页签紧凑居中。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  ALWAYS_CENTER = 0,

  /**
   * 当页签内容超过TabBar宽度时，TabBar可滚动。
   *
   * 当页签内容不超过TabBar宽度时，TabBar不可滚动，且所有页签平均分配TabBar宽度。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  ALWAYS_AVERAGE_SPLIT = 1,

  /**
   * 当页签内容超过TabBar宽度时，TabBar可滚动。
   *
   * 当页签内容不超过TabBar宽度但超过TabBar宽度一半时，TabBar不可滚动，页签紧凑居中。
   *
   * 当页签内容不超过TabBar宽度一半时，TabBar不可滚动，页签居中排列，页签之间的间距相等，所有页签的总宽度占用TabBar宽度的一半。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  SPACE_BETWEEN_OR_CENTER = 2
}

/**
 * TabBar与TabContent的重叠模式枚举。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
declare enum BarOverlapMode {

  /**
   * TabBar不与TabContent重叠，TabContent高度等于Tabs高度减去TabBar高度。等价于[barOverlap]{@link TabsAttribute#barOverlap}(false)。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  STANDARD = 0,

  /**
   * TabBar叠加在TabContent之上，TabContent占满全部空间。等价于barOverlap(true)。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  STACK = 1,

  /**
   * TabBar区域成为TabContent的安全区内边距（[safeAreaPadding]{@link CommonMethod#safeAreaPadding}），TabContent可延伸到TabBar区域，同时TabBar背后变模糊。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  SAFE_AREA_PADDING = 2
}
/**
* 子组件的缓存模式。
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 19 dynamic
 */
declare enum TabsCacheMode {

  /**
   * 缓存当前显示的子组件和其两侧的子组件。即当设置cachedMaxCount属性的count值为n时，最多缓存2n+1个子组件。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamic
   */
  CACHE_BOTH_SIDE = 0,

  /**
   * 缓存当前显示的子组件和最近切换过的子组件。即当设置cachedMaxCount属性的count值为n时，最多缓存n+1个子组件。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamic
   */
  CACHE_LATEST_SWITCHED = 1
}

/**
 * 侧边栏展示模式枚举。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.1 dynamic
 */
declare enum TabsSidebarDisplayStyle {
  /**
   * 嵌入模式。侧边栏嵌入到容器内，与内容区并列显示。显示侧边栏时内容区宽度相应减少，侧边栏与内容区共同占满容器宽度。适用于需要同时展示侧边栏和内容区的场景。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  EMBED = 0,

  /**
   * 推挤模式。内容区宽度保持不变，显示侧边栏时将内容区部分区域挤出容器外。适用于需要保持内容区宽度不变的场景。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  DISPLACE = 1
}
/**
* Tabs组件和父组件的嵌套滚动模式枚举。
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 24 dynamic
 */
declare enum TabsNestedScrollMode {

  /**
   * Tabs自身滚动，不与父组件联动。适用于Tabs组件内部有完整滚动功能、需要独立控制滚动行为的场景。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 24 dynamic
   */
  SELF_ONLY = 0,

  /**
   * Tabs自身先滚动，自身滚动到边缘以后父组件滚动。父组件滚动到边缘以后，如果父组件有边缘效果，则父组件触发边缘效果，否则Tabs触发边缘效果。适用于Tabs作为主要滚动区域、滚动到边缘后需要与父组件联动的嵌套滚动场景。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 24 dynamic
   */
  SELF_FIRST = 1
}

/**
* Tabs组件的控制器，用于控制Tabs组件进行页签切换。不支持一个TabsController控制多个Tabs组件。
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 7 dynamic
 */
declare class TabsController {

  /**
   * TabsController的构造函数。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  constructor();

  /**
   * 控制Tabs切换到指定页签。在需要通过按钮、下拉菜单或其他控件实现页签跳转功能时使用，例如点击“上一页”/“下一页”按钮切换页签。
   *
   * > **说明：**
   * >
   * > - 当animationMode设置为AnimationMode.NO_ANIMATION时，调用此接口切换TabContent时默认动画不生效，可通过设置animationDuration为0实现不带动画切换。
   *
   * @param { number } value - 页签在Tabs里的索引值，索引值从0开始。取值范围：[0, 页签总数-1]。设置范围外的值时按0处理。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  changeIndex(value: number): void;

  /**
   * 控制Tabs预加载指定子节点。调用该接口后会一次性加载所有指定的子节点，因此为了性能考虑，建议分批加载子节点。适用于需要提前加载某些页签以提高切换性能的场景，如某些页签内容较复杂或资源较多时，可预加载以优化用户体验。
   *
   * > **说明：**
   *
   * > - Tabs的preloadItems需要在Tabs创建之后去调用，首次预加载推荐在Tabs的[onAppear]{@link CommonMethod#onAppear}生命周期中去控制。
   * >
   * > - 如果TabsController对象未绑定任何Tabs组件，直接调用该接口，会抛出JS异常。因此使用该接口时，建议通过try-catch捕获异常。
   * >
   * > - 使用preloadItems预加载标签页时，若需自定义TabBar上的显示内容，推荐使用ComponentContent实现，使用示例请参考
   * > [示例9](docroot://reference/apis-arkui/arkui-ts/ts-container-tabcontent.md#示例9通过componentcontent设置tabbar)。
   *
   * @param { Optional<Array<number>> } indices - 需预加载的子节点的下标数组。<br/>默认值：空数组。
   * @returns { Promise<void> } Promise对象，无返回结果。
   * @throws { BusinessError } 401 - Parameter invalid. Possible causes:
   *     <br> 1. The parameter type is not Array<number>.
   *     <br> 2. The parameter is an empty array.
   *     <br> 3. The parameter contains an invalid index.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  preloadItems(indices: Optional<Array<number>>): Promise<void>;

  /**
   * 设置TabBar的平移距离。适用于需要实现TabBar动态位置调整的场景，如TabBar滑动隐藏显示效果、配合页面滚动实现沉浸式体验等。
   *
   * > **说明：**
   *
   * > 当使用
   * > [bindTabsToScrollable]{@link UIContext#bindTabsToScrollable}或
   * > [bindTabsToNestedScrollable]{@link UIContext#bindTabsToNestedScrollable}
   * > 等接口绑定了Tabs组件和可滚动容器组件后，在滑动可滚动容器组件时，会触发所有与其绑定的Tabs组件的TabBar的显示和隐藏动效，调用setTabBarTranslate接口设置的TabBar平移距离会失效。因此不建议同时使
   * > 用bindTabsToScrollable、bindTabsToNestedScrollable和setTabBarTranslate接口。
   *
   * @param { TranslateOptions } translate - 设置TabBar的平移距离。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 13 dynamic
   */
  setTabBarTranslate(translate: TranslateOptions): void;

  /**
   * 设置TabBar的不透明度。适用于需要调整TabBar显示透明度的场景，如TabBar渐隐渐显效果、降低TabBar视觉干扰突出内容等。
   *
   * > **说明：**
   *
   * > 当使用
   * > [bindTabsToScrollable]{@link UIContext#bindTabsToScrollable}或
   * > [bindTabsToNestedScrollable]{@link UIContext#bindTabsToNestedScrollable}
   * > 等接口绑定了Tabs组件和可滚动容器组件后，在滑动可滚动容器组件时，会触发所有与其绑定的Tabs组件的TabBar的显示和隐藏动效，调用setTabBarOpacity接口设置的TabBar不透明度会失效。因此不建议同时使用
   * > bindTabsToScrollable、bindTabsToNestedScrollable和setTabBarOpacity接口。
   *
   * @param { number } opacity - 设置TabBar的不透明度，值为1.0表示完全不透明，值为0.0表示完全透明。取值范围为[0.0, 1.0]，设置的值小于0.0时，按0.0处理，设置的值大于1.0时，按1.0处理。<br> 默认值：1.0。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 13 dynamic
   */
  setTabBarOpacity(opacity: number): void;

  /**
   * 获取选项卡的当前显示模式。
   *
   * @returns { TabBarDisplayMode } 当前显示模式。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  getBarDisplayMode(): TabBarDisplayMode;
}

/**
 * Tabs组件参数，设置Tabs的页签位置，当前显示页签的索引，Tabs控制器和页签栏（TabBar）的[通用属性]{@link CommonMethod}。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 15 dynamic
 * @noninterop
 */
declare interface TabsOptions {

  /**
   * 设置Tabs的页签位置。
   *
   * 默认值：BarPosition.Start。
   *
   * @default BarPosition.Start [since 11]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  barPosition?: BarPosition;

  /**
   * 设置当前显示页签的索引。
   *
   * 默认值：0
   *
   * **说明：**
   *
   * 设置为小于0的值时按默认值显示。
   *
   * 可选值为[0, TabContent子节点数量-1]。
   *
   * 直接修改index跳页时，切换动效不生效。 使用TabController的[changeIndex]{@link TabsController#changeIndex}时，默认生效切换动效，可以设置
   * [animationDuration]{@link TabsAttribute#animationDuration}为0关闭动画。
   *
   * 从API version 10开始，该参数支持[$$](docroot://ui/state-management/arkts-two-way-sync.md)双向绑定变量。
   *
   * Tabs重建、系统资源切换（如系统字体切换、系统深浅色切换）或者组件属性变化时，会跳转到index对应的页面。若需要在上述情况下不跳转，建议使用双向绑定。
   *
   * @default 0 [since 11]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  index?: number;

  /**
   * 设置Tabs控制器。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  controller?: TabsController;

  /**
   * 设置TabBar的[通用属性]{@link CommonMethod}，用于通过CommonModifier统一管理TabBar的样式、布局等通用属性。
   * 当需要动态修改TabBar的通用属性或实现属性的状态管理时传入此参数，不传入时TabBar使用默认样式和布局，无额外通用属性设置。
   *
   * **说明：**
   *
   * 动态置为undefined时会保持当前状态不变，不会重置各通用属性。
   *
   * 由一个CommonModifier切换为另一个CommonModifier时，重复属性会进行覆盖，非重复属性会同时生效，不会重置前一个CommonModifier的通用属性。
   *
   * Tabs的[barWidth]{@link TabsAttribute#barWidth}、[barHeight]{@link TabsAttribute#barHeight(value: Length)}、
   * [barBackgroundColor]{@link TabsAttribute#barBackgroundColor}、
   * [barBackgroundBlurStyle]{@link TabsAttribute#barBackgroundBlurStyle(style: BlurStyle, options: BackgroundBlurStyleOptions)}
   * 、[barBackgroundEffect]{@link TabsAttribute#barBackgroundEffect}属性会覆盖CommonModifier的
   * [width]{@link CommonMethod#width(value: Length)}、[height]{@link CommonMethod#height(value: Length)}、
   * [backgroundColor]{@link CommonMethod#backgroundColor(color: Optional<ResourceColor>)}、
   * [backgroundBlurStyle]{@link CommonMethod#backgroundBlurStyle(style: Optional<BlurStyle>, options?: BackgroundBlurStyleOptions)}
   * 、[backgroundEffect]{@link CommonMethod#backgroundEffect(options: Optional<BackgroundEffectOptions>)}属性。
   *
   * [align]{@link CommonMethod#align(value: Alignment)}属性仅在
   * [BarMode.Scrollable]{@link TabsAttribute#barMode(value: BarMode.Scrollable, options: ScrollableBarModeOptions)}模式下生
   * 效，且Tabs为横向时还需[nonScrollableLayoutStyle]{@link ScrollableBarModeOptions}未设置或设置为异常值时才能生效。
   *
   * [TabContent]{@link @global:TabContent}组件的
   * [tabBar]{@link TabContentAttribute#tabBar(content: ComponentContent | SubTabBarStyle | BottomTabBarStyle | string | Resource | CustomBuilder |  TabBarOptions)}
   * 属性为底部页签样式时不支持拖拽功能。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  barModifier?: CommonModifier;
}

/**
 * 通过页签进行内容视图切换的容器组件，每个页签对应一个内容视图。适用于常见的标签栏和内容切换场景。
 *
 * > **说明：**
 *
 * > - 该组件从API version 11开始，支持安全区域避让特性，其[expandSafeArea]{@link CommonMethod#expandSafeArea}属性的默认值为expandSafeArea(
 * > [SafeAreaType.SYSTEM], [SafeAreaEdge.BOTTOM])。开发者可通过重写该属性覆盖默认行为。对于API version 11之前的版本，则需配合expandSafeArea属性手动实现安全区域避
 * > 让。
 *
 *  @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 7 dynamic
 * @noninterop
 */
interface TabsInterface {

  /**
   * 创建Tabs容器。
   *
   * @param { object } value [since 7 - 14]
   * @param { TabsOptions } [options] - Tabs组件参数。 默认值：undefined，不设置参数时使用默认配置。[since 15]
   * @returns { TabsAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  (options?: TabsOptions): TabsAttribute;
}

/**
* 分割线样式对象。
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 * @noninterop
 */
interface DividerStyle {

  /**
   * 分割线的线宽（不支持百分比设置）。
   *
   * 默认值：0.0
   *
   * 单位：vp
   *
   * 取值范围：[0, +∞)。设置为小于0的值时，按默认值显示。
   *
   * @default 0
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
   * 默认值：#33182431
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  color?: ResourceColor;

  /**
   * 分割线与侧边栏顶端的距离（不支持百分比设置）。
   *
   * 默认值：0.0
   *
   * 单位：vp
   *
   * 取值范围：[0, +∞)。设置为小于0的值时，按默认值显示。
   *
   * @default 0
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  startMargin?: Length;

  /**
   * 分割线与侧边栏底端的距离（不支持百分比设置）。
   *
   * 默认值：0.0
   *
   * 单位：vp
   *
   * 取值范围：[0, +∞)。设置为小于0的值时，按默认值显示。
   *
   * @default 0
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  endMargin?: Length;
}

/**
* Tabs组件动画相关信息集合。
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare interface TabsAnimationEvent {

  /**
   * Tabs当前显示元素在主轴方向上，相对于Tabs起始位置的位移。单位vp，默认值为0。
   *
   * @default 0.0 vp
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  currentOffset: number;

  /**
   * Tabs动画目标元素在主轴方向上，相对于Tabs起始位置的位移。单位vp，默认值为0。
   *
   * @default 0.0 vp
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  targetOffset: number;

  /**
   * Tabs离手动画开始时的离手速度。单位vp/s，默认值为0。
   *
   * @default 0.0 vp/s
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  velocity: number;
}

/**
* TabBar栅格化方式设置的对象，包括栅格模式下的column边距和间隔，以及小、中、大屏下，页签占用的columns数量。
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
interface BarGridColumnOptions {

  /**
   * 小屏下，页签占用的columns数量。非负偶数或-1（-1表示页签占用TabBar全部宽度）。小屏为大于等于320vp但小于600vp。
   *
   * 默认值为-1，代表页签占用TabBar全部宽度。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  sm?: number;

  /**
   * 中屏下，页签占用的columns数量，非负偶数或-1（-1表示页签占用TabBar全部宽度）。中屏为大于等于600vp但小于800vp。
   *
   * 默认值为-1，代表页签占用TabBar全部宽度。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  md?: number;

  /**
   * 大屏下，页签占用的columns数量，非负偶数或-1（-1表示页签占用TabBar全部宽度）。大屏为大于等于840vp但小于1024vp。
   *
   * 默认值为-1，代表页签占用TabBar全部宽度。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  lg?: number;

  /**
   * 栅格模式下的column边距。不支持百分比设置，取值范围：[0, +∞)。
   *
   * 默认值：24.0
   *
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  margin?: Dimension;

  /**
   * 栅格模式下的column间隔。不支持百分比设置，取值范围：[0, +∞)。
   *
   * 默认值：24.0
   *
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  gutter?: Dimension;
}

/**
* Scrollable模式下的TabBar的布局样式对象。
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
interface ScrollableBarModeOptions {

  /**
   * Scrollable模式下的TabBar的左右边距（不支持百分比设置）。
   *
   * 默认值：0.0
   *
   * 单位：vp
   *
   * 取值范围：[0, +∞)。设置为小于0的值时，按默认值显示。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  margin?: Dimension;

  /**
   * Scrollable模式下不滚动时的页签排布方式，仅水平模式下有效。
   *
   * 默认值：LayoutStyle.ALWAYS_CENTER
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  nonScrollableLayoutStyle?: LayoutStyle;
}

/**
* 提供了一个接口，用于设置不同断点处的tab宽度的浮动栏宽度。
*
* > **说明：**
*
* > - barWidth生效优先级高于该接口，barWidth和该接口都没有生效时，TabBar宽度使用默认计算规则。
*
* > - TabBar宽度默认计算规则如下：子节点数量等于4个时，TabBar最大宽度为328vp；子节点数量大于等于5个时，TabBar最大宽度为360vp；Tabs宽度大于等于1140vp时，TabBar的宽高会放大到1.15倍。
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
interface FloatingTabBarWidth {

  /**
   * 小设备的条形宽度。不能以百分比形式设置。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  smallBarWidth?: Length;

  /**
   * 介质设备的条形宽度。不能以百分比形式设置。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  mediumBarWidth?: Length;

  /**
   * 大型设备的条形宽度。不能以百分比形式设置。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  largeBarWidth?: Length;
}

/**
* 提供浮动条模式选项的接口。
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
interface FloatingTabBarStyle {

  /**
   * 不同断点处的tab宽度的条形宽度。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  barWidth?: FloatingTabBarWidth;

  /**
   * 条形的左右边距的宽度。不能以百分比形式设置。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  barSideMargin?: Length;

  /**
   * 栏与选项卡底部之间的距离。不能以百分比形式设置。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  barBottomMargin?: Length;

  /**
   * 蒙版的颜色。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  maskColor?: ResourceColor;

  /**
   * 遮罩的高度。不能以百分比形式设置。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  maskHeight?: Length;

  /**
   * 是否适应手感。
   *
   * @default false
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  adaptToHandedness?: boolean;

  /**
   * 材质的样式。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  systemMaterial?: UIMaterial.ImmersiveMaterial;

  /**
   * 页签栏的最大宽度。不能以百分比形式设置。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  maxWidth?: Length;

  /**
   * 条形的偏移量。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  offset?: Position | Edges | LocalizedEdges;

  /**
   * 页签栏中选中页签内的文本和图标的提亮压暗模式。
   *
   * 默认值：**VibrancyMode.DISABLED**
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic
   */
  vibrancyMode?: VibrancyMode;
  /**
   * 页签图标与文本的布局是否随断点变化自适应切换。设置为true时，会跟随断点变化在上下布局和水平布局间切换。设置为false时，不跟随切换。
   *
   * 默认值：false。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  adaptiveTabItemLayout?: boolean;
}
/**
 * TabBar顶部悬浮样式的配置选项。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
interface TopFloatingTabBarStyle {
  /**
   * TabBar的宽度。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  barWidth?: Length;
  /**
   * TabBar左右边距。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  barSideMargin?: Length;
  /**
   * TabBar距离Tabs顶部的距离。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  barTopMargin?: Length;
  /**
   * 蒙层的颜色。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  maskColor?: ResourceColor;
  /**
   * 蒙层的高度。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  maskHeight?: Length;
  /**
   * TabBar的最大宽度。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  maxWidth?: Length;
  /**
   * TabBar的偏移量。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  offset?: Position | Edges | LocalizedEdges;
}

/**
* 切换动画开始时触发的回调。
*
 * @param { number } index - 当前显示元素的索引，索引从0开始。
 * @param { number } targetIndex - 切换动画目标元素的索引，索引从0开始。
 * @param { TabsAnimationEvent } extraInfo - 动画相关信息，包括主轴方向上当前显示元素和目标元素相对Tabs起始位置的位移，以及离手速度。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 18 dynamic
 */
declare type OnTabsAnimationStartCallback = (index: number, targetIndex: number, extraInfo: TabsAnimationEvent) => void;

/**
* 切换动画结束时触发的回调。
*
 * @param { number } index - 当前显示元素的索引，索引从0开始。
 * @param { TabsAnimationEvent } extraInfo - 动画相关信息，只返回主轴方向上当前显示元素相对于Tabs起始位置的位移。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 18 dynamic
 */
declare type OnTabsAnimationEndCallback = (index: number, extraInfo: TabsAnimationEvent) => void;

/**
* 在页面跟手滑动过程中，逐帧触发的回调。
*
 * @param { number } index - 当前显示元素的索引，索引从0开始。 <br/>取值范围：[0, 页签总数-1]
 * @param { TabsAnimationEvent } extraInfo - 动画相关信息，只返回主轴方向上当前显示元素相对于Tabs起始位置的位移。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 18 dynamic
 */
declare type OnTabsGestureSwipeCallback = (index: number, extraInfo: TabsAnimationEvent) => void;

/**
* 自定义Tabs页面切换动画开始时触发的回调。
*
 * @param { number } from - 动画开始时，当前页面的index值，索引从0开始。<br/>取值范围：[0, 页签总数-1]，当设置的值超过索引值或小于0时无转场动画。
 * @param { number } to - 动画开始时，目标页面的index值，索引从0开始。<br/>取值范围：[0, 页签总数-1]，当设置的值超过索引值或小于0时无转场动画。
 * @returns { TabContentAnimatedTransition | undefined } 自定义切换动画相关信息。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 18 dynamic
 */
declare type TabsCustomContentTransitionCallback = (from: number, to: number) => TabContentAnimatedTransition | undefined;

/**
* 自定义Tabs页面切换拦截事件能力，新页面即将显示时触发的回调。
*
 * @param { number } currentIndex - 当前显示页面的index索引，索引从0开始计算。
 * @param { number } comingIndex - 将要显示的新页面的index索引，索引从0开始计算。
 * @returns { boolean } 当回调函数handler的返回值为true时，Tabs可以切换到新页面。<br/>当回调函数handler的返回值为false时，Tabs无法切换到新页面，仍然显示原来页面内容。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 18 dynamic
 */
declare type OnTabsContentWillChangeCallback = (currentIndex: number, comingIndex: number) => boolean;

/**
* Tabs滑动时触发的回调。
* > **说明：**
* > - 例如，当前选中的页签索引为0，从第0页切换到第1页的动画过程中，每帧都会对视窗内所有页面触发回调，当视窗内有第0页和第1页两页时，每帧会触发两次回调。其中，第一次回调的selectedIndex为0、index为0、
* > position为当前帧第0页相对于动画开始前第0页的移动比例，mainAxisLength为主轴方向上第0页的长度。第二次回调的selectedIndex仍为0、index为1、position为当前帧第1页相对于动画开始前第0
* > 页的移动比例，mainAxisLength为主轴方向上第1页的长度。
* >
* > - 若动画曲线为弹簧插值曲线，从第0页切换到第1页的动画过程中，可能会因为离手时的位置和速度，先过滑到第2页，再回弹到第1页，该过程中每帧会对视窗内第1页和第2页触发回调。
*
 * @param { number } selectedIndex - 当前选中页面的索引。例如，当前选中的页签索引为0，从第0页切换到第1页的动画过程中，每一次回调的selectedIndex都为0。
 * @param { number } index - 视窗内页面的索引。例如，页面滑动过程中，视窗内有第0页和第1页两页时，每帧会触发两次回调。其中，第一次回调的index为0，第二次回调的index为1。
 * @param { number } position - index页面相对于Tabs主轴起始位置（selectedIndex对应页面的起始位置）的移动比例。例如，一个横向Tabs中，当前选中的页签索引为0，从第0页往左切换到第1页的动画过程中，若刚好有一帧第0页和第1页分别占用视窗的30%和70%时，当前帧会触发两次回调。其中，第一次回调的position为-0.7，表示当前帧第0页在Tabs主轴起始位置的左侧，且第0页左侧位置距离Tabs主轴起始位置为视窗的70%，即第0页往左移动了视窗70%的距离。第二次回调的position为0.3，表示当前帧第1页在Tabs主轴起始位置的右侧，且第1页左侧位置距离Tabs主轴起始位置为视窗的30%，实际上第1页也是往左移动了视窗70%的距离。
 * @param { number } mainAxisLength - index对应页面在主轴方向上的长度，单位：vp。例如，某一次回调的index为0，这一次回调的mainAxisLength为360，则表示当前帧第0页在主轴方向上的长度为360vp。横向Tabs代表的是页面宽度，竖向Tabs代表的是页面高度。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 23 dynamic
 */
declare type OnTabsContentDidScrollCallback = (selectedIndex: number, index: number, position: number, mainAxisLength: number) => void;

/**
 * 枚举标签栏的显示样式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.1 dynamic
 */
declare enum TabBarStyle {
  /**
   * 底部标签栏样式。标签栏的位置可以通过**Tabs***的**垂直**属性来调整。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  BOTTOM = 0,

  /**
   * 侧边栏样式。标签栏显示为侧边栏。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  SIDEBAR = 1,

  /**
   * 可适应的侧边栏样式。标签栏可以在底部标签栏和侧边栏模式之间切换
   * 基于Tabs容器的大小。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  SIDEBAR_ADAPTABLE = 2,

  /**
   * 顶部浮动页签栏样式。页签栏始终以浮动形式显示在顶部。
   * 使用此样式时，**BarPosition**设置将被忽略。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  TOP = 3,

  /**
   * 自适应的顶部浮动页签栏样式。页签栏的位置会自动切换到
   * 基于Tabs容器大小断点的顶部和底部浮动。
   * 使用此样式时，**BarPosition**设置将被忽略。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  TOP_ADAPTABLE = 4
}

/**
 * Tabs侧边页签栏搜索框的搜索过滤函数。
 *
 * @param { number } tabIndex - 待判断是否进行过滤的页签索引。<br/>取值范围：[0, 页签总数-1]，页签包含被搜索过滤隐藏的页签和通过tabBarVisibility属性隐藏的页签。
 * @param { string } text - 当前搜索文本。
 * @returns { boolean } 如果选项卡与搜索条件匹配，则返回**true**，否则返回**false**。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.1 dynamic
 */
declare type TabsSidebarSearchFilterCallback = (tabIndex: number, text: string) => boolean;

/**
 * 定义可搜索侧边栏标签栏的选项。
 *
 * > **说明：**
 * >
 * > - 页签默认搜索规则：在页签对应的文本信息中查找搜索输入框的内容（忽略大小写），如果能够找到，则认为页签匹配搜索条件，页签会显示；如果找不到则认为不匹配，页签不显示。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.1 dynamic
 */
declare interface TabsSidebarSearchableOptions {
  /**
   * 设置搜索文本框中的文本输入。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  searchText?: ResourceStr;

  /**
   * 搜索输入为空时显示的占位符文本。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  placeholder?: ResourceStr;

  /**
   * 当搜索文本发生变化时触发的回调。
   *
   * @param { string } text - The current search text.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  searchCallback?: (text: string) => void;

  /**
   * 过滤器函数，用于根据搜索文本确定是否应显示选项卡。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  searchFilter?: TabsSidebarSearchFilterCallback;
}

/**
 * 不同Tabs容器断点下页签栏的实际显示模式枚举。该枚举用于[barDisplayModeBreakpoint]{@link TabsAttribute#barDisplayModeBreakpoint}接口指定不同断点下的显示模式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.1 dynamic
 */
declare enum TabBarDisplayMode {
  /**
   * 底部显示标签栏。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  BOTTOM_TABBAR = 0,

  /**
   * 标签栏显示为侧边栏。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  SIDEBAR = 1,

  /**
   * 页签栏显示为顶部浮动栏。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  TOP_TABBAR = 2
}

/**
 * 侧边页签栏显示状态枚举。该枚举用于[onSidebarStatusChange]{@link TabsAttribute#onSidebarStatusChange}回调，通知开发者侧边页签栏在隐藏、折叠、展开状态之间切换。仅在页签栏以侧边栏样式显示时有效。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
declare enum TabsSidebarStatus {
  /**
   * 隐藏状态。侧边页签栏完全隐藏，不可见。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  HIDDEN = 0,

  /**
   * 折叠状态。侧边页签栏以固定96vp宽度显示。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  COLLAPSED = 1,

  /**
   * 展开状态。侧边页签栏以大于96vp的宽度显示。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  EXPANDED = 2
}
/**
 * 定义不同Tabs容器大小的值类型。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.1 dynamic
 */
declare interface TabsBreakpointType<T> {
  /**
   * 小Tabs容器大小的值。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  sm?: T;

  /**
   * 中等Tabs容器大小的值。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  md?: T;

  /**
   * 大Tabs容器大小的值。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  lg?: T;
}

/**
 * 侧边页签栏标题栏的配置选项。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
declare interface TabsSidebarTitleBarOptions<T> {
  /**
   * 标题栏的图标。未设置时不显示图标。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  icon?: ResourceStr;

  /**
   * 标题栏的文本。未设置时不显示文本。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  text?: ResourceStr;
}

/**
 * Tabs侧边页签栏的自定义配置。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
interface TabViewCustomization {
  /**
   * 页签可见性配置，仅作用于侧边页签栏。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  visibilityMap?: Map<number, TabVisibility>;

  /**
   * 页签的分组配置，仅作用于侧边页签栏。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  sectionMap?: Map<number, SidebarSection>;

  /**
   * 页签的排序配置，仅作用于侧边页签栏。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  orderMap?: Map<number, number>;
}
/**
* 除支持[通用属性]{@link CommonMethod}外，还支持以下属性：
*
* 除支持[通用事件]{@link CommonMethod}外，还支持以下事件：
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 7 dynamic
 * @noninterop
 */
declare class TabsAttribute extends CommonMethod<TabsAttribute> {

  /**
   * 设置是否为纵向Tabs。横向Tabs（默认）适用于底部导航栏、顶部页签切换等场景；纵向Tabs适用于侧边栏导航、设置页面分类等场景。
   *
   * @param { boolean } value - 是否为纵向Tabs。<br/>默认值：false，横向Tabs，为true时纵向Tabs。<br/>当横向Tabs设置height为auto时，Tabs组件高度自适应子组件高
   *     度，即为[tabBar]{@link TabContentAttribute#tabBar(options: string | Resource | CustomBuilder | TabBarOptions)}高度+
   *     divider线宽+TabContent高度+Tabs组件的上下padding值+Tabs组件的上下border宽度。<br/>当纵向Tabs设置width为auto时，Tabs组件宽度自适应子组件宽度，即为tabBar宽度+divider线宽+
   *     TabContent宽度+左右padding值+左右border宽度。<br/>尽量保持每一个页面中的子组件尺寸大小一致，避免滑动页面时出现页面切换动画跳动现象。
   * @returns { TabsAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  vertical(value: boolean): TabsAttribute;

  /**
   * 设置Tabs的页签位置。
   *
   * @param { BarPosition } value - 设置Tabs的页签位置。页签的具体位置受vertical属性影响：vertical为true时Start位于左侧、End位于右侧；
   *       vertical为false时Start位于顶部、End位于底部。默认值：垂直Tabs为BarPosition.End，非垂直Tabs为BarPosition.Start
   * @returns { TabsAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  barPosition(value: BarPosition): TabsAttribute;

  /**
   * 设置是否可以通过滑动页面进行页面切换。配合自定义导航按钮或TabBar页签控制切换时，建议设置为false，避免手势滑动与自定义导航逻辑冲突。
   *
   * @param { boolean } value - 是否可以通过滑动页面进行页面切换。<br/>默认值：true，可以通过滑动页面进行页面切换。为false时不可滑动切换页面。
   * @returns { TabsAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  scrollable(value: boolean): TabsAttribute;

  /**
   * 设置TabBar布局模式为BarMode.Fixed。
   *
   * @param { BarMode.Fixed } value - 所有TabBar会平均分配barWidth宽度（纵向时平均分配barHeight高度）。
   * @returns { TabsAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  barMode(value: BarMode.Fixed): TabsAttribute;

  /**
   * 设置TabBar布局模式为BarMode.Scrollable。
   *
   * @param { BarMode.Scrollable } value - 所有TabBar都使用实际布局宽度，超过总宽度（横向Tabs的barWidth，纵向Tabs的barHeight）后可滑动。
   * @param { ScrollableBarModeOptions } [options] - Scrollable模式下的TabBar的布局样式。<br/>**说明：** <br/>仅水平模式下有效。
   * @returns { TabsAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  barMode(value: BarMode.Scrollable, options: ScrollableBarModeOptions): TabsAttribute;

  /**
   * 设置TabBar布局模式。Fixed模式适用于页签数量固定且较少的场景；Scrollable模式适用于页签数量较多或文本长度不固定的场景。
   *
   * @param { BarMode } value - 布局模式。<br/>默认值：BarMode.Fixed
   * @param { ScrollableBarModeOptions } [options] - Scrollable模式下的TabBar的布局样式。<br/>**说明：** <br/>仅Scrollable且水平模式下有
   *     效。 [since 10]
   * @returns { TabsAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  barMode(value: BarMode, options?: ScrollableBarModeOptions): TabsAttribute;

  /**
   * 设置TabBar的宽度值。设置为小于0或大于Tabs宽度值时，按默认值显示。设置为负值或undefined时按默认值处理。
   *
   * @param { number } value - Width of the tab bar.<br>Default value:<br>If the tab bar has the **vertical** attribute
   *     set to **false** and does not have [SubTabBarStyle]{@link SubTabBarStyle} or
   *     [BottomTabBarStyle]{@link BottomTabBarStyle} specified, the default value is the width of the **Tabs**
   *     component.<br>If neither **SubTabBarStyle** nor **BottomTabBarStyle** is set, and the **vertical** attribute is
   *     **true**, the default value is 56 vp.<br>If **SubTabBarStyle** is set, and the **vertical** attribute is
   *     **false**, the default value is the width of the **Tabs** component.<br>If **SubTabBarStyle** is set, and the
   *     **vertical** attribute is **true**, the default value is 56 vp.<br>If **BottomTabBarStyle** is set, and the
   *     **vertical** attribute is **true**, the default value is 96 vp.<br>If **BottomTabBarStyle** is set, and the
   *     **vertical** attribute is **false**, the default value is the width of the **Tabs** component. [since 7 - 7]
   * @param { Length } value - TabBar的宽度值。<br/>默认值：<br/>未设置[SubTabBarStyle]{@link SubTabBarStyle}和
   *     [BottomTabBarStyle]{@link BottomTabBarStyle}的TabBar且vertical属性为false时，默认值为Tabs的宽度。<br/>未设置SubTabBarStyle和
   *     BottomTabBarStyle的TabBar且vertical属性为true时，默认值为56vp。<br/>设置SubTabBarStyle样式且vertical属性为false时，默认值为Tabs的宽度。<br/>设
   *     置SubTabBarStyle样式且vertical属性为true时，默认值为56vp。<br/>设置BottomTabBarStyle样式且vertical属性为true时，默认值为96vp。<br/>设置
   *     BottomTabBarStyle样式且vertical属性为false时，默认值为Tabs的宽度。 [since 8]
   * @returns { TabsAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  barWidth(value: Length): TabsAttribute;

  /**
   * 设置TabBar的高度值。横向Tabs可以设置height为'auto'，让TabBar自适应子组件高度。height设置为小于0或大于Tabs高度值时，按默认值显示。设置为负值或undefined时按默认值处理。
   *
   * API version 14之前的版本，若设置barHeight为固定值后，TabBar无法扩展底部安全区。从API version 14开始支持配合
   * [safeAreaPadding]{@link CommonMethod#safeAreaPadding}属性，当safeAreaPadding不设置bottom或者bottom设置为0时，可以实现扩展安全区。
   *
   * @param { number } value - Height of the tab bar.<br>Default value:<br>If no style is set or **CustomBuilder** is
   *     used to set a custom style for the **TabBar**, and **vertical** is set to **false**, the default value is 56
   *     vp.<br>If no style is set or **CustomBuilder** is used to set a custom style for the **TabBar**, and
   *     **vertical** is set to **true**, the default value is the height of the **Tabs** component.<br>If
   *     [SubTabBarStyle]{@link SubTabBarStyle} is set, and the **vertical** attribute is **false**, the default value
   *     is 56 vp.<br>If **SubTabBarStyle** is set, and the **vertical** attribute is **true**, the default value is the
   *     height of the **Tabs** component.<br>If [BottomTabBarStyle]{@link BottomTabBarStyle} is set, and the
   *     **vertical** attribute is **true**, the default value is the height of the **Tabs** component.<br>If
   *     **BottomTabBarStyle** is set, and the **vertical** attribute is **false**, the default value is 56 vp in
   *     versions earlier than API version 12 and 48 vp since API version 12. [since 7 - 7]
   * @param { Length } value - TabBar的高度值。<br/>默认值：<br/>未设置样式或者通过CustomBuilder设置自定义样式的TabBar且vertical属性为false时，默认值为56vp。
   *     <br/>未设置样式或者通过CustomBuilder设置自定义样式的TabBar且vertical属性为true时，默认值为Tabs的高度。<br/>设置
   *     [SubTabBarStyle]{@link SubTabBarStyle}样式且vertical属性为false时，默认值为56vp。<br/>设置SubTabBarStyle样式且vertical属性为true时，默认
   *     值为Tabs的高度。<br/>设置[BottomTabBarStyle]{@link BottomTabBarStyle}样式且vertical属性为true时，默认值为Tabs的高度。<br/>设置
   *     BottomTabBarStyle样式且vertical属性为false时，默认值为56vp，从API version 12开始，默认值变更为48vp。 [since 8]
   * @returns { TabsAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  barHeight(value: Length): TabsAttribute;

  /**
   * 设置TabBar的高度值。横向Tabs可以设置height为'auto'，让TabBar自适应子组件高度，并通过设置noMinHeightLimit为true让自适应高度可以小于TabBar默认高度。height设置为小于0或大于
   * Tabs高度值时，按默认值显示。
   *
   * @param { Length } height - TabBar的高度值。<br/>默认值：<br/>未设置样式或者通过CustomBuilder设置自定义样式的TabBar且vertical属性为false时，默认值为56
   *     vp。<br/>未设置样式或者通过CustomBuilder设置自定义样式的TabBar且vertical属性为true时，默认值为Tabs的高度。<br/>设置
   *     [SubTabBarStyle]{@link SubTabBarStyle}样式且vertical属性为false时，默认值为56vp。<br/>设置SubTabBarStyle样式且vertical属性为true时，默认
   *     值为Tabs的高度。<br/>设置[BottomTabBarStyle]{@link BottomTabBarStyle}样式且vertical属性为true时，默认值为Tabs的高度。<br/>设置
   *     BottomTabBarStyle样式且vertical属性为false时，默认值为48vp。
   * @param { boolean } noMinHeightLimit - height设置为'auto'时，设置是否取消TabBar的最小高度限制。默认值为false。<br/>**说明：** <br/>值为true表示取消
   *     TabBar的最小高度限制，即TabBar的高度值可以小于默认值。<br/>值为false表示限制TabBar的最小高度，即TabBar的最小高度值等于默认值。
   * @returns { TabsAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  barHeight(height: Length, noMinHeightLimit: boolean): TabsAttribute;

  /**
   * 设置Tabs翻页动画曲线。常用曲线参考[Curve]{@link Curve}，也可以通过[插值计算]{@link @ohos.curves:curves}模块提供的接口创建自定义的插值曲线对象。
   *
   * @param { Curve | ICurve } curve - Tabs翻页的动画曲线。<br/>默认值：<br/>滑动TabContent翻页时，默认值为interpolatingSpring(-1, 1, 228, 30
   *     )。<br/>点击TabBar页签和调用TabsController的changeIndex接口翻页时，默认值为cubicBezierCurve(0.2, 0.0, 0.1, 1.0)。<br/>设置自定义动画曲线时，滑动
   *     翻页和点击页签、调用changeIndex翻页都使用设置的动画曲线。
   * @returns { TabsAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  animationCurve(curve: Curve | ICurve): TabsAttribute;

  /**
   * 设置Tabs翻页动画时长。
   *
   * animationCurve不设置时，由于滑动TabContent翻页动画曲线interpolatingSpring(-1, 1, 228, 30)时长只受曲线自身参数影响，animationDuration只能控制点击
   * TabBar页签和调用TabsController的changeIndex接口切换TabContent的动画时长。
   *
   * 不受animationDuration控制的曲线可以查阅[插值计算]{@link @ohos.curves:curves}模块，比如
   * [springMotion]{@link @ohos.curves:curves.springMotion}、
   * [responsiveSpringMotion]{@link @ohos.curves:curves.responsiveSpringMotion}和
   * [interpolatingSpring]{@link @ohos.curves:curves.interpolatingSpring}类型的曲线。
   *
   * @param { number } value - Tabs翻页的动画时长。<br/>默认值：<br/>API version 10及以前，不设置该属性或设置为null时，默认值为0，即Tabs翻页无动画。设置为小于0或
   *     undefined时，默认值为300。<br/>API version 11及以后，不设置该属性或设置为异常值，且设置TabBar为BottomTabBarStyle样式时，默认值为0。设置TabBar为其他样式时，默认值
   *     为300。<br/>单位：ms<br/>取值范围：[0, +∞)
   * @returns { TabsAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  animationDuration(value: number): TabsAttribute;

  /**
   * 设置点击TabBar页签或调用TabsController的changeIndex接口时切换TabContent的动画形式。
   *
   * > **说明：**
   *
   * > 此属性不支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { Optional<AnimationMode> } mode - 点击TabBar页签或调用TabsController的changeIndex接口时切换TabContent的动画形式。<br/>默认值：
   *     AnimationMode.CONTENT_FIRST，表示在点击TabBar页签或调用TabsController的changeIndex接口切换TabContent时，先加载目标页内容，再开始切换动画。
   * @returns { TabsAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  animationMode(mode: Optional<AnimationMode>): TabsAttribute;

  /**
   * 设置边缘滑动效果。当滑动到边缘时，根据设置的边缘效果类型执行相应的回弹动作：Spring模式使用弹簧曲线实现弹性回弹效果，Fade模式使用渐变透明度实现视觉反馈，None模式不执行任何边缘效果。边缘效果的触发条件为滑动内容超出容器边界。
   *
   * > **说明：**
   *
   * > 从API version 17开始，该接口支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { Optional<EdgeEffect> } edgeEffect - 边缘滑动效果。<br/>默认值：EdgeEffect.Spring
   * @returns { TabsAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  edgeEffect(edgeEffect: Optional<EdgeEffect>): TabsAttribute;

  /**
   * Tab页签切换后触发的事件。
   *
   * 满足以下任一条件，即可触发该事件：
   *
   * 1、滑动页面进行页面切换时，组件滑动动画结束后触发。
   *
   * 2、通过[控制器]{@link TabsController}调用[changeIndex]{@link TabsController#changeIndex}接口，Tab页签切换后触发。
   *
   * 3、动态修改[状态变量](docroot://ui/state-management/arkts-state.md)构造的index属性值，Tab页签切换后触发。
   *
   * 4、点击TabBar页签，Tab页签切换后触发。
   *
   * > **说明：**
   *
   * > 使用自定义页签时，在onChange事件中联动可能会导致滑动页面切换后才执行页签联动，引起自定义页签切换效果延迟。建议在
   * > [onAnimationStart]{@link TabsAttribute#onAnimationStart}中监听并刷新当前索引，以确保动效能够及时触发。具体实现可参考
   * > [示例3](docroot://reference/apis-arkui/arkui-ts/ts-container-tabs.md#示例3自定义页签切换联动)。
   * >
   * > 如果在动画过程中index参数发生变化，将使用最新值触发回调。
   *
   * @param { function } event - Index of the active tab. The index starts from 0. [since 7 - 17]
   * @param { Callback<number> } event - 当前显示页签的索引值，从0开始计算。 [since 18]
   * @returns { TabsAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  onChange(event: Callback<number>): TabsAttribute;

  /**
   * 当选中元素改变时触发该回调，返回值为当前选中的元素的索引值。
   *
   * 满足以下任一条件，即可触发该事件：
   *
   * 1. 滑动离手时满足翻页阈值，开始切换动画时触发。
   *
   * 2. 通过[TabsController控制器]{@link TabsController}调用[changeIndex]{@link TabsController#changeIndex}接口，开始切换动画时触发。
   *
   * 3. 动态修改[状态变量](docroot://ui/state-management/arkts-state.md)构造的index属性值后触发。
   *
   * 4. 通过页签处点击触发。
   *
   * > **说明：**
   *
   * > onSelected回调中不可通过[TabsOptions]{@link TabsOptions}的index设置当前显示页的索引，不可调用TabsController.changeIndex()方法。
   *
   * @param { Callback<number> } event - 当前选中元素的索引。
   * @returns { TabsAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  onSelected(event: Callback<number>): TabsAttribute;

  /**
   * Tab页签点击后触发的事件。
   *
   * @param { function } event - Index of the clicked tab. The index starts from 0. [since 10 - 17]
   * @param { Callback<number> } event - 被点击页签的索引值，从0开始计算。 [since 18]
   * @returns { TabsAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  onTabBarClick(event: Callback<number>): TabsAttribute;

  /**
   * 当选中元素改变时触发该回调，返回值为将要隐藏的元素的索引值。
   *
   * 满足以下任一条件，即可触发该事件：
   *
   * 1. 滑动离手时满足翻页阈值，开始切换动画时触发。
   *
   * 2. 通过[TabsController控制器]{@link TabsController}调用[changeIndex]{@link TabsController#changeIndex}接口，开始切换动画时触发。
   *
   * 3. 动态修改[状态变量](docroot://ui/state-management/arkts-state.md)构造的index属性值后触发。
   *
   * 4. 通过页签处点击触发。
   *
   * > **说明：**
   *
   * > onUnselected回调中不可通过TabsOptions的index设置当前显示页的索引，不可调用TabsController.changeIndex()方法。
   *
   * @param { Callback<number> } event - 将要隐藏元素的索引。
   * @returns { TabsAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  onUnselected(event: Callback<number>): TabsAttribute;

  /**
   * 切换动画开始时触发该回调。当[animationDuration]{@link TabsAttribute#animationDuration}为0时动画关闭且
   * [scrollable]{@link TabsAttribute#scrollable}为false时，不触发该回调。
   *
   * @param { function } handler - Callback triggered when the transition animation starts. [since 11 - 17]
   * @param { OnTabsAnimationStartCallback } handler - 切换动画开始时触发的回调。 [since 18]
   * @returns { TabsAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  onAnimationStart(handler: OnTabsAnimationStartCallback): TabsAttribute;

  /**
   * 切换动画结束时触发该回调，包括动画过程中手势中断。当animationDuration为0（关闭动画）时，不触发该回调。
   *
   * @param { function } handler - Callback triggered upon animation completion or interruption. [since 11 - 17]
   * @param { OnTabsAnimationEndCallback } handler - 切换动画结束时触发的回调。 [since 18]
   * @returns { TabsAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  onAnimationEnd(handler: OnTabsAnimationEndCallback): TabsAttribute;

  /**
   * 在页面跟手滑动过程中，逐帧触发该回调，用于监听当前显示页面的实时滑动状态。
   *
   * > **说明：**
   * >
   * > - 当使用customContentTransition自定义切换动画时，此事件不触发。
   *
   * @param { function } handler - Triggered on a frame-by-frame basis during swipe gestures for tab
   *     switching. [since 11 - 17]
   * @param { OnTabsGestureSwipeCallback } handler - 在页面跟手滑动过程中，逐帧触发，用于监听当前显示页面的实时滑动状态。 [since 18]
   * @returns { TabsAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  onGestureSwipe(handler: OnTabsGestureSwipeCallback): TabsAttribute;

  /**
   * 设置页签超过容器宽度时是否渐隐消失。建议配合[barBackgroundColor](#barbackgroundcolor10)属性一起使用，
   * 未定义barBackgroundColor属性时，默认显示页签末端为白色的渐隐效果。
   *
   * @param { boolean } value - 页签超过容器宽度时是否渐隐消失。<br />默认值：true，页签超过容器宽度时会渐隐消失。设置为false时，页签超过容器宽度直接截断显示。若未设置[barBackgroundColor](#barbackgroundcolor10)属性，页签末端仍会显示默认的白色渐隐效果。
   * @returns { TabsAttribute } the attribute of the tabs
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  fadingEdge(value: boolean): TabsAttribute;

  /**
   * 设置区分TabBar和TabContent的分割线样式。如TabBar与TabContent之间需要视觉分隔，可通过divider添加分割线。
   *
   * @param { DividerStyle | null } value - 分割线样式，默认不显示分割线。<br/>DividerStyle：分割线的样式；<br/>null：不显示分割线。
   * @returns { TabsAttribute } the attribute of the tabs
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  divider(value: DividerStyle | null): TabsAttribute;

  /**
   * 设置TabBar是否背后变模糊并叠加在TabContent之上。适用于需要沉浸式UI效果的场景。
   *
   * @param { boolean } value - TabBar是否背后变模糊并叠加在TabContent之上。当barOverlap设置为true时，TabBar背后变模糊并叠加在TabContent之上，并且TabBar默认
   *     模糊材质的[BlurStyle]{@link BlurStyle}值修改为'BlurStyle.COMPONENT_THICK'。当barOverlap设置为false时，无模糊和叠加效果。<br />默认值：false
   * @returns { TabsAttribute } the attribute of the tabs
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  barOverlap(value: boolean): TabsAttribute;
  /**
   * 设置TabBar与TabContent的重叠模式。未通过该接口设置时，默认为false。
   *
   * @param { BarOverlapMode | boolean } value - TabBar与TabContent的重叠模式。
   * @returns { TabsAttribute } Tabs的属性
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  barOverlap(value: BarOverlapMode | boolean): TabsAttribute;


  /**
   * 设置TabBar的背景颜色。该接口也可以设置Tabs侧边页签栏的背景颜色，具体情况请参考sidebarBackgroundColor接口的说明。
   *
   * @param { ResourceColor } value - TabBar的背景颜色。<br />**说明：**<br/>建议配合[fadingEdge](#fadingedge10)属性一起使用，
   *      以避免页签末端显示白色渐隐效果。<br/>默认值：Color.Transparent，透明
   * @returns { TabsAttribute } the attribute of the tabs
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  barBackgroundColor(value: ResourceColor): TabsAttribute;

  /**
   * 以栅格化方式设置TabBar的可见区域。具体参见BarGridColumnOptions对象。仅水平模式下有效，
   * [不适用于XS、XL和XXL设备](docroot://ui/arkts-layout-development-grid-layout.md#栅格容器断点)。
   *
   * @param { BarGridColumnOptions } value - 以栅格化方式设置TabBar的可见区域。
   * @returns { TabsAttribute } the attribute of the tabs
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  barGridAlign(value: BarGridColumnOptions): TabsAttribute;

  /**
   * 自定义Tabs页面切换动画。适用场景：需要个性化页签切换动效时使用，如翻转、淡入淡出、缩放等。
   *
   * 使用说明：
   *
   * 1. 当使用自定义切换动画时，Tabs组件自带的默认切换动画会被禁用，同时，页面也无法跟手滑动。
   * 2. 当设置为undefined时，表示不使用自定义切换动画，仍然使用组件自带的默认切换动画。
   * 3. 当前自定义切换动画不支持打断。
   * 4. 目前自定义切换动画只支持两种场景触发：点击页签和调用TabsController.changeIndex()接口。
   * 5. 当使用自定义切换动画时，Tabs组件支持的事件中，除了onGestureSwipe，其他事件均支持。
   * 6. [onChange]{@link TabsAttribute#onChange}和[onAnimationEnd]{@link TabsAttribute#onAnimationEnd}事件的触发时机需要特殊说明：如果在第一次自定义动画执行过程中，触发了第二次自定义动画，那么在开始第二次自定义动画时，就会触发第一次自定义动画的onChange和onAnimationEnd事件。
   * 7. 当使用自定义动画时，参与动画的页面布局方式会改为[Stack]{@link @global:Stack}布局。如果开发者未主动设置相关页面的[zIndex]{@link CommonMethod#zIndex}属性，那么所有页面的zIndex值是一样的，页面的渲染层级会按照在组件树上的顺序（即页面的index值顺序）确定。因此，开发者需要主动修改页面的zIndex属性，来控制页面的渲染层级。
   * 8. 此属性不支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * > **说明：**
   *
   * > 从API version 20开始，该接口支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { function } delegate - Callback invoked when the custom tab transition animation starts. [since 11 - 17]
   * @param { TabsCustomContentTransitionCallback } delegate - 自定义Tabs页面切换动画开始时触发的回调。 [since 18]
   * @returns { TabsAttribute } The attribute of the tabs.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  customContentTransition(delegate: TabsCustomContentTransitionCallback): TabsAttribute;

  /**
   * 设置TabBar的背景模糊材质。适用于需要为TabBar添加模糊背景效果的场景。
   *
   * > **说明：**
   *
   * > 从API version 12开始，该接口支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { BlurStyle } value - TabBar的背景模糊材质。<br />默认值：BlurStyle.NONE
   * @returns { TabsAttribute } the attribute of the tabs
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 11 dynamic
   */
  barBackgroundBlurStyle(value: BlurStyle): TabsAttribute;

  /**
   * 设置鼠标滚轮翻页模式。
   *
   * @param { Optional<PageFlipMode> } mode - 鼠标滚轮翻页模式。<br/>默认值：PageFlipMode.CONTINUOUS
   * @returns { TabsAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  pageFlipMode(mode: Optional<PageFlipMode>): TabsAttribute;

  /**
   * 设置TabBar背景模糊能力，通过枚举值封装不同的模糊半径、蒙版颜色、蒙版透明度、饱和度、亮度。
   *
   * @param { BlurStyle } style - 背景模糊样式。模糊样式中封装了模糊半径、蒙版颜色、蒙版透明度、饱和度、亮度五个参数。
   * @param { BackgroundBlurStyleOptions } options - 背景模糊选项，用于自定义模糊效果。
   * @returns { TabsAttribute } the attribute of the tabs
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  barBackgroundBlurStyle(style: BlurStyle, options: BackgroundBlurStyleOptions): TabsAttribute;

  /**
   * 设置TabBar背景属性，包含背景模糊半径，亮度，饱和度，颜色等参数。适用于需要精细化控制TabBar背景视觉效果的场景。
   *
   * @param { BackgroundEffectOptions } options - 设置TabBar背景属性包括：模糊半径，亮度，饱和度，颜色等。
   * @returns { TabsAttribute } the attribute of the tabs
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  barBackgroundEffect(options: BackgroundEffectOptions): TabsAttribute;

  /**
   * 设置子组件的最大缓存个数及缓存模式。未设置该属性时默认缓存所有子组件且缓存后不会释放。建议根据页签数量和子组件内容复杂度设置count值。
   *
   * @param { number } count - 子组件的最大缓存个数。<br/>取值范围：[0, +∞)。设置为小于0的值时，子组件不受缓存管理。超出缓存个数时自动释放不再需要的子组件。
   * @param { TabsCacheMode } mode - 子组件的缓存模式。<br/>默认值：TabsCacheMode.CACHE_BOTH_SIDE
   * @returns { TabsAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamic
   */
  cachedMaxCount(count: number, mode: TabsCacheMode): TabsAttribute;

  /**
   * 自定义Tabs页面切换拦截事件能力，新页面即将显示时触发该回调。
   *
   * 满足以下任一条件，即可触发该事件：
   *
   * 1、滑动TabContent切换新页面时触发。
   *
   * 2、通过TabsController.[changeIndex]{@link TabsController#changeIndex}接口切换新页面时触发。
   *
   * 3、通过动态修改index属性值切换新页面时触发。
   *
   * 4、通过点击TabBar页签切换新页面时触发。
   *
   * 5、TabBar页签获焦后，通过键盘左右方向键等切换新页面时触发。
   *
   * > **说明：**
   *
   * > 从API version 20开始，该接口支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { function } handler - Callback triggered when a new page is about to be displayed. [since 12 - 17]
   * @param { OnTabsContentWillChangeCallback } handler - 自定义Tabs页面切换拦截事件能力，新页面即将显示时触发的回调。 [since 18]
   * @returns { TabsAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onContentWillChange(handler: OnTabsContentWillChangeCallback): TabsAttribute;

  /**
   * 监听Tabs页面滑动事件。
   *
   * 在页面滑动过程中，会对视窗内所有页面逐帧触发[OnTabsContentDidScrollCallback]{@link OnTabsContentDidScrollCallback}回调。例如，当视窗内有下标为0、1的两个页面
   * 时，会每帧触发两次index值分别为0和1的回调。
   *
   * @param { OnTabsContentDidScrollCallback | undefined } handler - Tabs滑动时触发的回调，undefined会解绑原有回调。
   * @returns { TabsAttribute } - the attribute of the Tabs.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  onContentDidScroll(handler: OnTabsContentDidScrollCallback | undefined): TabsAttribute;

  /**
   * 设置Tabs组件与其父组件的嵌套滚动模式。未设置时默认嵌套滚动模式为[SELF_ONLY]{@link TabsNestedScrollMode}。
   *
   * @param { TabsNestedScrollMode | undefined } value - Tabs组件和父组件的嵌套滚动模式。<br/>设置undefined时，Tabs自身滚动，不与父组件联动。
   * @returns { TabsAttribute } -the attribute of the tabs.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 24 dynamic
   */
  nestedScroll(value: TabsNestedScrollMode | undefined): TabsAttribute;

  /**
   * 为页签栏启用浮动样式。
   *
   * 底部悬浮栏生效需同时满足以下条件：barOverlap设置为true、vertical设置为false、barPosition设置为End。
   *
   * @param { Optional<FloatingTabBarStyle> } style - TabBar的悬浮样式配置。<br/>设置undefined时，取消悬浮样式，恢复默认样式。
   * @returns { TabsAttribute } - 选项卡的属性。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  barFloatingStyle(style: Optional<FloatingTabBarStyle>): TabsAttribute;

  /**
   * 设置TabBar的顶部悬浮样式。仅当[barStyle]{@link TabsAttribute#barStyle}设置为TabBarStyle.TOP时生效。
   *
   * @param { Optional<TopFloatingTabBarStyle> } style - TabBar的顶部悬浮样式配置。设置undefined时，取消顶部悬浮样式，恢复默认样式。
   * @returns { TabsAttribute } -选项卡的属性。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  topBarFloatingStyle(style: Optional<TopFloatingTabBarStyle>): TabsAttribute;
  /**
   * 设置tab bar的显示样式。
   *
   * @param { Optional<TabBarStyle> } style - 标签栏显示样式.BOTTOM**。
   * @returns { TabsAttribute } -选项卡的属性。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  barStyle(style: Optional<TabBarStyle>): TabsAttribute;

  /**
   * 设置侧边栏标签栏的位置。
   * 侧边栏标签栏的位置不受**垂直***属性的影响。
   * 它始终位于Tabs容器的开始或结束一侧，无论**垂直**设置如何。
   *
   * @param { Optional<BarPosition> } position - 侧边页签栏的显示位置。<br/>设置undefined时，恢复默认显示位置。
   * @returns { TabsAttribute } -选项卡的属性。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  sidebarPosition(position: Optional<BarPosition>): TabsAttribute;

  /**
   * 设置侧边页签栏的头部内容，未通过该接口设置时，侧边页签栏不显示自定义头部区域。
   *
   * @param { Optional<ComponentContent> } header - 侧边页签栏的头部内容。<br/>设置undefined时，侧边页签栏不显示自定义头部区域。
   * @returns { TabsAttribute } -选项卡的属性。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  sidebarHeader(header: Optional<ComponentContent>): TabsAttribute;

  /**
   * 设置侧边页签栏的搜索选项。
   *
   * @param { TabsSidebarSearchableOptions } [searchOptions] - 侧边页签栏的搜索选项。不设置时不显示搜索框。
   * @returns { TabsAttribute } -选项卡的属性。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  sidebarSearchable(searchOptions?: TabsSidebarSearchableOptions): TabsAttribute;

  /**
   * 设置不同Tabs容器断点下页签栏的显示模式，仅当barStyle属性设置为TabBarStyle.SIDEBAR_ADAPTABLE时生效。未通过该接口设置时，显示模式默认值为：{ sm: TabBarDisplayMode.BOTTOM_TABBAR, md: TabBarDisplayMode.BOTTOM_TABBAR, lg: TabBarDisplayMode.SIDEBAR }。
   *
   * @param { Optional<TabsBreakpointType<TabBarDisplayMode>> } style - 不同Tabs容器断点下页签栏的显示模式。<br/>设置undefined时，恢复默认显示模式。
   * @returns { TabsAttribute } -选项卡的属性。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  barDisplayModeBreakpoint(style: Optional<TabsBreakpointType<TabBarDisplayMode>>): TabsAttribute;

  /**
   * 页签栏显示模式切换事件。使用callback异步回调。
   *
   * @param { Optional<Callback<TabBarDisplayMode>> } callback - 显示模式变更回调。
   * @returns { TabsAttribute } -选项卡的属性。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  onBarDisplayModeChange(callback: Optional<Callback<TabBarDisplayMode>>): TabsAttribute;

  /**
   * 设置Tabs侧边页签栏中页签图标的选中态颜色。
   *
   * > **说明：**
   * >
   * > - 该属性只适用于Symbol、SVG类型图片。
   * > - 当页签样式为BottomTabBarStyle时，其iconStyle属性中TabBarIconStyle的selectedColor优先级高于sidebarSelectedIconColor。
   *
   * @param { Optional<ResourceColor> } value - Tabs侧边页签栏中页签图标的选中态颜色，只适用于Symbol、SVG类型图片。<br/>设置undefined时，恢复系统默认颜色。<br>默认值：**#ff182431**。
   * @returns { TabsAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  sidebarSelectedIconColor(value: Optional<ResourceColor>): TabsAttribute;

  /**
   * 设置Tabs侧边页签栏中页签文本的选中态颜色。
   *
   * > **说明：**
   * >
   * > - 当页签样式为SubTabBarStyle或BottomTabBarStyle时（二者作为tabBar参数互斥使用），其labelStyle属性中LabelStyle的selectedColor优先级高于sidebarSelectedTextColor。
   *
   * @param { Optional<ResourceColor> } value - Tabs侧边页签栏中页签文本的选中态颜色。<br/>设置undefined时，恢复系统默认颜色。<br>默认值：**#ff182431**。
   * @returns { TabsAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  sidebarSelectedTextColor(value: Optional<ResourceColor>): TabsAttribute;

  /**
   * 设置Tabs侧边页签栏中页签图标的非选中态颜色。
   *
   * > **说明：**
   * >
   * > - 该属性只适用于Symbol、SVG类型图片。
   * > - 当页签样式为BottomTabBarStyle时，其iconStyle属性中TabBarIconStyle的unselectedColor优先级高于sidebarUnselectedIconColor。
   *
   * @param { Optional<ResourceColor> } value - Tabs侧边页签栏中页签图标的非选中态颜色，只适用于Symbol、SVG类型图片。<br/>设置undefined时，恢复系统默认颜色。<br>默认值：**#99182431**。
   * @returns { TabsAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  sidebarUnselectedIconColor(value: Optional<ResourceColor>): TabsAttribute;

  /**
   * 设置Tabs侧边页签栏中页签文本的非选中态颜色。
   *
   * > **说明：**
   * >
   * > - 当页签样式为SubTabBarStyle或BottomTabBarStyle时（二者作为tabBar参数互斥使用），其labelStyle属性中LabelStyle的unselectedColor优先级高于sidebarUnselectedTextColor。
   *
   * @param { Optional<ResourceColor> } value - Tabs侧边页签栏中页签文本的非选中态颜色。<br/>设置undefined时，恢复系统默认颜色。<br>默认值：**#99182431**。
   * @returns { TabsAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  sidebarUnselectedTextColor(value: Optional<ResourceColor>): TabsAttribute;

  /**
   * 设置Tabs侧边页签栏中页签的背板颜色。
   *
   * @param { Optional<ResourceColor> } value - Tabs侧边页签栏中页签的背板颜色。<br/>设置undefined时，恢复系统默认颜色。<br>默认值：**#19007DFF**。
   * @returns { TabsAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  sidebarSelectedBoardColor(value: Optional<ResourceColor>): TabsAttribute;

  /**
   * 设置Tabs侧边页签栏的宽度。
   *
   * @param { Optional<Length> } value - Tabs侧边页签栏的宽度。
   * @returns { TabsAttribute } -选项卡的属性。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  sidebarWidth(value: Optional<Length>): TabsAttribute;

  /**
   * 设置Tabs侧边页签栏在分割线拖拽场景中的最小宽度。未开启无级拖拽功能且不使用该接口设置时，不限制最小宽度，最小宽度默认为0。从API版本26.1.0开始，设置[sidebarResizable()]{@link TabsAttribute#sidebarResizable}属性开启无级拖拽功能时，最小宽度默认为96vp。分割线拖拽规格详见[sidebarDivider()]{@link TabsAttribute#sidebarDivider}属性说明。
   *
   * @param { Optional<Length> } value - Tabs侧边页签栏的最小宽度。未开启无级拖拽功能时，若设置undefined或者异常值，则不限制最小宽度，最小宽度为0。
   * @returns { TabsAttribute } -选项卡的属性。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  minSidebarWidth(value: Optional<Length>): TabsAttribute;

  /**
   * 设置Tabs侧边页签栏在分割线拖拽场景中的最大宽度，不使用该接口设置时不限制最大宽度，此时最大可达到Tabs容器的宽度。分割线拖拽规格详见[sidebarDivider]{@link TabsAttribute#sidebarDivider}属性说明。
   *
   * @param { Optional<Length> } value - Tabs侧边页签栏的最大宽度。设置undefined或者异常值时，不限制最大宽度，最大可达到Tabs容器的宽度。
   * @returns { TabsAttribute } -选项卡的属性。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  maxSidebarWidth(value: Optional<Length>): TabsAttribute;

  /**
   * 设置Tabs显示侧边页签栏模式时，在分割线拖拽场景中内容区的最小宽度。不使用该接口设置属性时不限制最小宽度，此时最小宽度默认为0。分割线拖拽规格详见[sidebarDivider]{@link TabsAttribute#sidebarDivider}属性说明。
   *
   * @param { Optional<Length> } value - 设置Tabs显示侧边页签栏模式时，内容区的最小宽度。设置undefined或者异常值时，不限制最小宽度，最小宽度为0。
   * @returns { TabsAttribute } -选项卡的属性。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  minContentWidth(value: Optional<Length>): TabsAttribute;

  /**
   * 设置Tabs侧边页签栏背景颜色。
   *
   * @param { Optional<ResourceColor> } value - Tabs侧边页签栏背景颜色。
   * @returns { TabsAttribute } -选项卡的属性。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  sidebarBackgroundColor(value: Optional<ResourceColor>): TabsAttribute;

  /**
   * 设置Tabs侧边页签栏背景模糊样式。
   *
   * @param { Optional<BlurStyle> } value - Tabs侧边页签栏背景模糊样式。
   * @returns { TabsAttribute } -选项卡的属性。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  sidebarBackgroundBlurStyle(value: Optional<BlurStyle>): TabsAttribute;
  /**
   * 设置侧边栏是否启用沉浸式材质。
   *
   * @param { Optional<boolean> } value - 侧边栏是否启用沉浸式材质。
   * @returns { TabsAttribute } -tabs的属性。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  enableSidebarImmersiveMaterial(value: Optional<boolean>): TabsAttribute;

  /**
   * 设置Tabs侧边页签栏与内容区之间的分割线样式。
   *
   * @param { Optional<DividerStyle> } value - Tabs侧边页签栏与内容区之间的分割线样式。设置undefined时，不显示分割线。
   * @returns { TabsAttribute } -选项卡的属性。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  sidebarDivider(value: Optional<DividerStyle>): TabsAttribute;

  /**
   * 设置Tabs的侧边栏展示模式。未通过该接口设置时，展示模式默认为TabsSidebarDisplayStyle.EMBED。
   *
   * @param { Optional<TabsSidebarDisplayStyle> } style - 侧边栏展示模式。设置undefined时，恢复默认展示模式。
   * @returns { TabsAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  sidebarDisplayStyle(style: Optional<TabsSidebarDisplayStyle>): TabsAttribute;

  /**
   * 设置侧边页签栏的尾部内容，该区域随页签列表滚动，未通过该接口设置时，侧边页签栏不显示自定义尾部区域。
   *
   * @param { Optional<ComponentContent> } footer - 侧边页签栏的尾部内容，该区域随页签列表滚动。设置undefined时，侧边页签栏不显示自定义尾部区域。
   * @returns { TabsAttribute } -选项卡的属性。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  sidebarFooter(footer: Optional<ComponentContent>): TabsAttribute;

  /**
   * 设置侧边页签栏的固定底部内容，未通过该接口设置时，侧边页签栏不显示自定义固定底部区域。
   *
   * @param { Optional<ComponentContent> } bottomBar - 侧边页签栏的固定底部内容。设置undefined时，侧边页签栏不显示自定义固定底部区域。
   * @returns { TabsAttribute } -选项卡的属性。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  sidebarBottomBar(bottomBar: Optional<ComponentContent>): TabsAttribute;

  /**
   * 设置是否显示控制侧边页签栏展开或收起的按钮。点击该按钮可以控制侧边页签栏展开或收起。未通过该接口设置时，默认不显示按钮。
   *
   * @param { Optional<boolean> } value - 侧边页签栏是否显示控制按钮。true表示显示按钮；false表示不显示按钮。设置undefined时，取默认值false。
   * @returns { TabsAttribute } -选项卡的属性。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  showSidebarControlButton(value: Optional<boolean>): TabsAttribute;

  /**
   * 设置侧边页签栏的标题栏，标题栏显示在[sidebarHeader]{@link TabsAttribute#sidebarHeader}设置的头部区域上方。设置标题栏后，[showSidebarControlButton]{@link TabsAttribute#showSidebarControlButton}控制的展开或收起按钮会从其显示时的默认左侧位置移动到标题栏的右侧。未通过该接口设置时，侧边页签栏不显示标题栏。
   *
   * @param { Optional<TabsSidebarTitleBarOptions> } value - 侧边页签栏的标题栏配置。设置undefined时，侧边页签栏不显示标题栏。
   * @returns { TabsAttribute } -tabs的属性。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  sidebarTitleBar(value: Optional<TabsSidebarTitleBarOptions>): TabsAttribute;

  /**
   * 设置Tabs侧边页签栏自定义配置，主要用于控制页签可见性、分组、排序。
   *
   * @param { Optional<TabViewCustomization> } value - 侧边页签栏自定义配置项，设置为undefined时清空自定义配置。
   * @returns { TabsAttribute } -Tabs的属性。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  tabViewCustomization(value: Optional<TabViewCustomization>): TabsAttribute;
  /**
   * 提供一个回调来设置**Tabs**组件的内置手势与
   * 响应链中其他组件的手势。
   *
   * @param { Optional<ShouldBuiltInRecognizerParallelWithCallback> } callback - 使用了一个回调实例
   *     当组件进行触摸测试时。
   * @returns { TabsAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  onShouldBuiltInRecognizerParallelWith(callback: Optional<ShouldBuiltInRecognizerParallelWithCallback>): TabsAttribute;
  /**
   * 当用户通过侧边页签栏控制按钮收起侧边页签栏时，设置是否同步显示底部页签栏。未通过该接口设置时，不同步显示底部页签栏。
   *
   * @param { Optional<boolean> } value - 收起侧边页签栏时是否同步显示底部页签栏。true表示会显示底部页签栏；false表示不会显示底部页签栏。设置undefined时，取默认值false。
   * @returns { TabsAttribute } - 选项卡的属性。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  showBottomBarOnSidebarCollapse(value: Optional<boolean>): TabsAttribute;

  /**
   * 设置是否开启侧边页签栏的无级拖拽功能。开启后，侧边页签栏支持通过无级拖拽调整宽度，并在折叠、展开状态之间切换；若同时设置了显示侧边页签栏的展开或收起按钮，还可切换至隐藏状态。未通过该接口设置时，不开启无级拖拽功能。
   *
   * @param { Optional<boolean> } value - 是否开启侧边页签栏的无级拖拽功能。true表示开启无级拖拽功能；false表示关闭无级拖拽功能。设置undefined时，取默认值false。
   * @returns { TabsAttribute } - 选项卡的属性。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  sidebarResizable(value: Optional<boolean>): TabsAttribute;

  /**
   * 侧边页签栏显示状态变化时触发该回调。仅在开启侧边页签栏的无级拖拽功能（即[sidebarResizable]{@link TabsAttribute#sidebarResizable}设置为true）时才会触发该回调。
   *
   * @param { Optional<Callback<TabsSidebarStatus>> } callback - 当侧边页签栏显示状态变化时，触发该回调。回调返回当前的侧边页签栏显示状态。
   * @returns { TabsAttribute } - 选项卡的属性。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  onSidebarStatusChange(callback: Optional<Callback<TabsSidebarStatus>>): TabsAttribute;
}

/**
* Tabs自定义切换动画相关信息。
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare interface TabContentAnimatedTransition {

  /**
   * 自定义切换动画超时时间。如果到达该时间后，开发者仍未调用[TabContentTransitionProxy]{@link TabContentTransitionProxy}的
   * finishTransition接口通知Tabs组件自定义动画结束，那么组件就会认为此次自定义动画已结束，直接执行后续操作。
   *
   * 默认值：1000
   *
   * 单位：ms
   *
   * 取值范围：[0, +∞)。设置为小于0的值时，按默认值显示。
   *
   * @default 1000 ms
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  timeout?: number;

  /**
   * 自定义切换动画具体内容。
   *
   * @type { function } [since 11 - 17]
   * @type { Callback<TabContentTransitionProxy> } [since 18]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  transition: Callback<TabContentTransitionProxy>;
}

/**
* Tabs自定义切换动画执行过程中，返回给开发者的proxy对象。开发者可通过该对象获取自定义动画的起始和目标页面信息，同时，也可以通过调用该对象的finishTransition接口通知Tabs组件自定义动画已结束。
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare interface TabContentTransitionProxy {

  /**
   * 自定义动画起始页面对应的index值，索引从0开始。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  from: number;

  /**
   * 自定义动画目标页面对应的index值，索引从0开始。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  to: number;

  /**
   * 通知Tabs组件，此页面的自定义动画已结束。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  finishTransition(): void;
}

/**
* 通过页签进行内容视图切换的容器组件，每个页签对应一个内容视图。适用于应用底部导航栏、顶部页签切换、侧边栏导航等需要在不同内容视图间快速切换的场景。使用Tabs组件可以简化多视图导航的实现，提升用户切换效率。
*
* > **说明：**
*
* > - 该组件从API version 11开始，支持安全区域避让特性，其[expandSafeArea]{@link CommonMethod#expandSafeArea}属性的默认值为expandSafeArea(
* > [SafeAreaType.SYSTEM], [SafeAreaEdge.BOTTOM])。开发者可通过重写该属性覆盖默认行为。对于API version 11之前的版本，则需配合expandSafeArea属性手动实现安全区域避
* > 让。
*
* ###### 子组件
*
* 仅支持子组件[TabContent]{@link @global:TabContent}，以及渲染控制类型
* [if/else](docroot://ui/rendering-control/arkts-rendering-control-ifelse.md)和
* [ForEach](docroot://ui/rendering-control/arkts-rendering-control-foreach.md)，不建议自定义组件作为子组件。并且if/else和ForEach下也仅支持
* TabContent作为子组件，不建议自定义组件作为子组件。
*
* > **说明：**
* >
* > Tabs子组件设置了通用属性[visibility]{@link CommonMethod#visibility}的值为None，或者设置值为Hidden时，对应子组件不显示，但依然会在视窗内占位。
* >
* > 已经显示的Tabs子组件TabContent后续隐藏时不会被销毁，若需要页面懒加载和释放，可以参考
* > [示例13]{@link @global:Tabs}。
* >
* > Tabs设置[height]{@link CommonMethod#height(value: Length)}为auto时，可根据子组件高度自适应高度大小。设置
* > [width]{@link CommonMethod#width(value: Length)}为auto时，可根据子组件宽度自适应宽度大小。
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 7 dynamic
 * @noninterop
 */
declare const Tabs: TabsInterface;

/**
* Defines Tabs Component instance.
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 7 dynamic
 * @noninterop [since 11]
 */
declare const TabsInstance: TabsAttribute;
