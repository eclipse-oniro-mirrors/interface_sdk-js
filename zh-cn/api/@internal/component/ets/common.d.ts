/*
 * Copyright (c) 2021-2026 Huawei Device Co., Ltd.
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
*
*
 * @syscap SystemCapability.WindowManager.WindowManager.Core
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic&static
 */
type window = import('../api/@ohos.window').default;

/**
 * 定义回调上下文信息的类，用于在悬停检测回调中传递给应用程序，使其能访问拖拽状态。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 20 dynamic
 */
declare type SpringLoadingContext = import('../api/@ohos.arkui.dragController').default.SpringLoadingContext;

/**
 * 定义拖拽的悬停检测配置参数的接口。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 20 dynamic
 */
declare type DragSpringLoadingConfiguration = import('../api/@ohos.arkui.dragController').default.DragSpringLoadingConfiguration;

/**
 * 自定义组件参数，用于配置是否支持组件冻结和全局复用池，适用于需要优化自定义组件性能表现和提升组件复用效率的场景。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare interface ComponentOptions {
  /**
   * 配置自定义组件支持组件冻结。true：开启组件冻结，false：不开启组件冻结。当开发者未指定ComponentOptions时，freezeWhenInactive将使用false作为默认值。
   * 
   * 从API version 11开始，支持通过此参数配置[@Component](docroot://ui/state-management/arkts-create-custom-components.md#component)组
   * 件冻结。示例可见[自定义组件冻结](docroot://ui/state-management/arkts-custom-components-freeze.md)。
   * 
   * 从API version 12开始，支持通过此参数配置
   * [@ComponentV2](docroot://ui/state-management/arkts-create-custom-components.md#componentv2)组件冻结。示例可见
   * [自定义组件冻结](docroot://ui/state-management/arkts-custom-components-freezeV2.md)。
   *
   * @default false
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  freezeWhenInactive : boolean;

  /**
   * 在自定义组件上配置全局复用池的类型，适用于应用中存在多个同类型可复用自定义组件、需要在组件实例间共享或隔离复用资源以提升复用效率的场景。如果不传入，则全局复用池不会生效。reusePool需与poolAccepts配合使用，
   * reusePool参数被设置时，poolAccepts必须为非空数组，否则全局复用不生效。
   *
   * @default perInstance
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  reusePool?: ReusePoolOwnership;

  /**
   * 指定全局复用池可以接纳（即允许被复用）的自定义组件名称列表。当reusePool参数被设置时，系统会根据poolAccepts中列出的组件名称，将匹配的可复用组件缓存到该全局复用池中供后续复用。reusePool参数被设置时，
   * poolAccepts必须为非空数组，单独设置poolAccepts不会使全局复用生效。当poolAccepts和reusePool都没有赋值时，全局复用不生效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  poolAccepts?: Function[];
}

/**
 * 全局复用池的持有类型。
 *
 * 'shared'：\@Component/\@ComponentV2类的所有实例共享同一个复用池实例。适用于多个同类型组件实例间需要复用相同资源的场景，可最大化复用池利用率，减少内存占用。
 * 'perInstance'：\@Component/\@ComponentV2的每个实例拥有独立的复用池实例。适用于需要隔离各组件实例复用资源的场景，避免不同实例间的复用资源相互影响。
 *
 * @group Custom Component Parameters
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare type ReusePoolOwnership = 'shared' | 'perInstance';

/**
 * 可复用自定义组件内存优化策略枚举。
 *
 * @enum { number }
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare enum ReusableMemOptStrategy {

  /**
   * 无内存优化策略。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  DEFAULT = 0,

  /**
   * 自动内存优化策略。建议在需要降低可复用自定义组件内存使用量的场景下使用此策略。
   * 
   * 满足以下任一条件时，释放复用池内的所有该类型自定义组件：
   * 
   * - 应用退后台时。
   * - 复用池所在组件不可见时（[visibility]{@link CommonMethod#visibility}属性设置为[Visible]{@link Visibility}以外的值，或组件面积为0，不考虑遮挡）。
   * - 整机低内存时（[MemoryLevel]{@link @ohos.app.ability.AbilityConstant:AbilityConstant.MemoryLevel}达到MEMORY_LEVEL_LOW或
   * MEMORY_LEVEL_CRITICAL）。
   * 
   * 当复用池中相同ReuseId的该类型自定义组件数量超过8，且5分钟内不再增加时，保留8个组件，释放其余组件。
   * 
   * 在释放节点时，会触发[自定义组件生命周期](docroot://ui/state-management/arkts-page-custom-components-lifecycle.md)。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  ENABLE_AUTO_CACHE_OPTIMIZATION = 1 << 0
}

/**
 * 可复用自定义组件的参数，用于配置内存优化策略，适用于需要降低可复用自定义组件内存使用量的场景。
 *
 * @interface ReusableOptions
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare interface ReusableOptions {
  /**
   * 可复用自定义组件的内存优化策略。该参数在创建可复用自定义组件时设定，不支持动态修改。传入[ENABLE_AUTO_CACHE_OPTIMIZATION]{@link ReusableMemOptStrategy}时可启用自动内存优
   * 化，在应用退后台、组件不可见或整机低内存等场景下自动释放复用池中的组件；不传入时使用默认值[DEFAULT]{@link ReusableMemOptStrategy}（无内存优化策略）。
   *
   * @type { ?ReusableMemOptStrategy }
   * @default ReusableMemOptStrategy.DEFAULT
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  memoryOptimizationStrategy?: ReusableMemOptStrategy;
}

/**
 * 计数器的配置项。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare interface InputCounterOptions {
  /**
   * thresholdPercentage是可输入字符数占最大字符限制的百分比值。字符计数器显示的样式为当前输入字符数/最大字符数。当输入字符数大于最大字符数乘百分比值时，显示字符计数器。thresholdPercentage值的有效
   *  值区间为[1,100]，数值为小数时，向下取整，如果设置的number超出有效值区间内，不显示字符计数器。thresholdPercentage设置为undefined，显示字符计数器，但此参数不生效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  thresholdPercentage?: number;

  /**
   * 如果用户设置计数器时不设置InputCounterOptions，那么当前输入字符数达到最大字符数时，边框和计数器下标将变为红色。如果用户设置显示字符计数器同时thresholdPercentage参数数值在有效区间内，那么当输入
   * 字符数超过最大字符数时，边框和计数器下标将变成红色。如果此参数为true，则显示红色边框，参数为false则不显示。
   *
   * @default true
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  highlightBorder?: boolean;

  /**
   * 设置组件中字符计数器的文本颜色。当用户输入字符数大于最大字符数乘百分比值时，计数器会显示当前输入的字符数，并且计数器的文本颜色为counterTextColor指定的颜色。如果不设置counterTextColor，则计数器的文本
   * 颜色为默认颜色，默认颜色为灰色。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 22 dynamic
   */
  counterTextColor?: ColorMetrics;

  /**
   * 设置组件中字符计数器在溢出时的文本颜色。当用户输入的字符数超过计数器最大长度时，计数器的文本颜色和边框的颜色会切换为counterTextOverflowColor指定的颜色，以提醒用户输入已超出限制。如果不设置counterTe
   * xtOverflowColor，则计数器和边框在溢出时的文本颜色为默认颜色，默认颜色为红色。
   * **说明：**
   * 当设置了[InputCounterOptions]{@link InputCounterOptions}的highlightBorder属性时，边框颜色才会被同步更改。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 22 dynamic
   */
  counterTextOverflowColor?: ColorMetrics;
}

/**
 * 文本装饰线的配置项。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface TextDecorationOptions {
  /**
   * 文本装饰线类型。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  type: TextDecorationType;

  /**
   * 文本装饰线颜色。
   * 默认值：Color.Black。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  color?: ResourceColor;

  /**
   * 文本装饰线样式。
   * 默认值：TextDecorationStyle.SOLID。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  style?: TextDecorationStyle;

  /**
   * 文本装饰线的粗细缩放比例。
   * 取值约束：负值按默认值处理。默认值：1。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  thicknessScale?: number;
}

/**
 * \@Component装饰器能装饰struct关键字声明的结构体。struct被\@Component装饰后具备组件化的能力，可实现UI的封装与复用，适用于构建可复用的自定义组件、拆分复杂界面等场景。
 * 使用时需要实现build方法描述UI，一个struct只能被一个\@Component装饰。
 * 
 * 开发指南参考：[创建自定义组件](docroot://ui/state-management/arkts-create-custom-components.md)。
 * 
 * > **说明：**
 * >
 * > - 从API version 11开始，\@Component可以接受一个可选的[ComponentOptions]{@link ComponentOptions}类型参数。
 * >
 * > - 从API版本26.0.0开始，ComponentOptions中可以接受可选参数`reusePool`和`poolAccepts`，用于配置全局复用池，
 * > 开发指南参考：[全局复用：集中化的组件回收与复用](docroot://ui/state-management/arkts-global-reuse-pool.md)。
 *
 * options：\@Component装饰器选项，用于配置组件冻结和全局复用。可通过freezeWhenInactive控制组件冻结（适用于页面路由、TabContent、LazyForEach、Navigation等组件非激活时
 * 冻结UI刷新以减少不必要刷新、优化性能的场景），通过reusePool和poolAccepts配置全局复用池（适用于多个父组件共用同类可复用组件、通过if等切换时需跨父组件复用已回收实例的场景），具体属性详见
 * ComponentOptions。缺省时关闭组件冻结和全局复用功能。
 * ClassDecorator：类装饰器，开发者无需关注该返回值。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 7 dynamic
 * @noninterop
 */
declare const Component: ClassDecorator & ((options: ComponentOptions) => ClassDecorator);

/**
 * @ComponentV2主要配合状态管理V2使用，相比[\@Component](docroot://ui/state-management/arkts-create-custom-components.md#component)，
 * @ComponentV2支持对象的深度观测和深度监听，装饰器易用性高、拓展性强，适用于需要深度观测嵌套对象状态的场景。除非特别说明，@ComponentV2装饰的自定义组件将与@Component装饰的自定义组件保持相同的行为。
 *
 * 开发指南参考：[\@ComponentV2](docroot://ui/state-management/arkts-create-custom-components.md#componentv2)。
 *
 * > **说明：**
 * >
 * > - 从API版本26.0.0开始，\@ComponentV2的[ComponentOptions]{@link ComponentOptions}参数支持
 * > 可选属性`reusePool`和`poolAccepts`，用于配置全局复用池，
 * > 开发指南参考：[全局复用：集中化的组件回收与复用](docroot://ui/state-management/arkts-global-reuse-pool.md)。
 *
 * options：\@ComponentV2装饰器选项。当需要开启组件冻结或全局复用功能时传入此参数进行自定义配置；缺省时关闭组件冻结和全局复用功能。
 * ClassDecorator：类装饰器，开发者无需关注该返回值。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form [since 23]
 * @atomicservice
 * @since 12 dynamic
 * @noninterop
 */
declare const ComponentV2: ClassDecorator & ((options: ComponentOptions) => ClassDecorator);

/**
 * 页面入口配置选项，用于在\@Entry装饰页面时配置路由名称、状态存储和共享存储等参数。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform [since 23]
 * @form
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare interface EntryOptions {
  /**
   * 表示作为命名路由页面的名称。当需要通过命名路由方式跳转到此页面时，需设置此参数作为路由名称。不传入时，该页面不会注册为命名路由页面，无法通过命名路由方式跳转访问，仅作为默认入口页面加载。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 23]
   * @form
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  routeName? : string;

  /**
   * 页面级的UI状态存储。当需要在页面外部预先创建并管理UI状态、或需要将已有的LocalStorage实例绑定到此页面以实现状态共享时，传入此参数。当未传入时，框架会创建一个新的LocalStorage实例作为默认值。当
   * useSharedStorage设置为true且storage已赋值时，useSharedStorage的值优先级更高。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 23]
   * @form
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  storage? : LocalStorage;

  /**
   * 是否使用
   * [loadContent]{@link @ohos.window:window.WindowStage.loadContent(path: string, storage: LocalStorage, callback: AsyncCallback<void>)}
   * 传入的LocalStorage实例。默认值false。true：使用共享的LocalStorage实例（前提条件：需确保loadContent接口已传入LocalStorage实例；若未传入，则创建新的LocalStorage实例
   * ）。false：不使用共享的LocalStorage实例。当useSharedStorage设置为true且storage已赋值时，useSharedStorage的值优先级更高。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 12 dynamic
   */
  useSharedStorage? : boolean;
}

/**
 * \@Entry装饰的自定义组件将作为UI页面的入口，被框架识别为页面的根组件，适用于构建独立UI页面的场景。
 *
 * 在单个UI页面中，仅允许存在一个由\@Entry装饰的自定义组件作为页面的入口。
 *
 * @group Custom Component Decorators
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 7 dynamic
 * @noninterop
 */
declare const Entry: ClassDecorator & ((options?: LocalStorage | EntryOptions) => ClassDecorator);

/**
 * \@Observed是类装饰器，用于[状态管理V1](docroot://ui/state-management/arkts-state-management-overview.md#状态管理v1)中，观察嵌套类对象的属性变化。
 * 
 * 开发指南参考：[\@Observed装饰器和\@ObjectLink装饰器：嵌套类对象属性变化](docroot://ui/state-management/arkts-observed-and-objectlink.md)。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 7 dynamic
 * @noninterop
 */
declare const Observed: ClassDecorator;

/**
 * @ObservedV2是类装饰器，用于[状态管理V2](docroot://ui/state-management/arkts-state-management-overview.md#状态管理v2)中。
 * @ObservedV2与[@Trace]{@link Trace}配套使用，装饰类以及类中的属性，使得被装饰的类和属性具有深度观测的能力。
 * 相较于[状态管理V1](docroot://ui/state-management/arkts-state-management-overview.md#状态管理v1)的[@Observed]{@link Observed}，
 * @ObservedV2提供了更细粒度的属性级深度观测能力，适用于需要精确追踪嵌套对象属性变化并驱动UI更新的场景，能够有效提升状态管理的性能和灵活性。
 *
 * 开发指南参考：[\@ObservedV2装饰器和\@Trace装饰器：类属性变化观测](docroot://ui/state-management/arkts-new-observedV2-and-trace.md)。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 12 dynamic
 * @noninterop
 */
declare const ObservedV2: ClassDecorator;

/**
 * 定义预览类装饰器。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 7 dynamic
 * @noninterop
 */
declare const Preview: ClassDecorator & ((value: PreviewParams) => ClassDecorator);

/**
 * \@Require装饰器用于校验[\@Prop](docroot://ui/state-management/arkts-prop.md)、
 * [\@State](docroot://ui/state-management/arkts-state.md)、
 * [\@Provide](docroot://ui/state-management/arkts-provide-and-consume.md)、
 * [\@BuilderParam](docroot://ui/state-management/arkts-builderparam.md)、
 * [\@Param](docroot://ui/state-management/arkts-new-param.md)和普通变量（无状态装饰器装饰的变量）是否需要构造传参。
 * 使用该装饰器装饰的变量，要求父组件在构造子组件时必须传入对应参数，否则在编译阶段报错，从而避免因参数缺失导致的运行时异常，适用于需要确保自定义组件必需参数被正确初始化的场景。
 *
 * 开发指南参考：[\@Require装饰器：校验构造传参](docroot://ui/state-management/arkts-require.md)。
 *
 * > **说明：**
 * >
 * > - 从API version 11开始对\@Prop/\@BuilderParam进行校验。
 * >
 * > - 从API version 12开始对\@State/\@Provide/\@Param/普通变量（无状态装饰器装饰的变量）进行校验。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 11 dynamic
 * @noninterop
 */
declare const Require: PropertyDecorator;

/**
 * \@BuilderParam用于装饰指向[@Builder]{@link Builder}函数的变量，使自定义组件能够接收外部传入的\@Builder函数，实现UI内容的自定义渲染。
 * 适用于需要将父组件的UI构建逻辑传递给子组件、实现组件内容动态定制的场景。
 * 
 * 开发指南参考：[@BuilderParam装饰器：引用@Builder函数](docroot://ui/state-management/arkts-builderparam.md)。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 7 dynamic
 * @noninterop
 */
declare const BuilderParam: PropertyDecorator;

/**
 * @Local用于状态管理V2中，表示组件内部的状态，使得自定义组件内部的变量具有观测能力。适用于需要在自定义组件内部维护和观测局部状态的场景（如计数器、开关状态等）。使用@Local可以简化组件内部状态管理逻辑，
 * 当状态变化时自动触发UI刷新，无需手动管理。
 *
 * 开发指南参考：[@Local装饰器：组件内部状态](docroot://ui/state-management/arkts-new-local.md)。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form [since 23]
 * @atomicservice
 * @since 12 dynamic
 * @noninterop
 */
declare const Local: PropertyDecorator;

/**
 * @Param在[状态管理V2](docroot://ui/state-management/arkts-state-management-overview.md#状态管理v2)中用于接收外部输入，实现父子组件之间的单向数据同步。
 * 适用于父组件需要向子组件单向传递状态数据的场景，能够简化组件间通信，保证数据流向清晰。@Param装饰的变量不允许在组件内部直接修改，
 * 如需子组件向父组件同步数据，请配合[@Event]{@link Event}使用。
 * 
 * 开发指南参考：[@Param：组件外部输入](docroot://ui/state-management/arkts-new-param.md)。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form [since 23]
 * @atomicservice
 * @since 12 dynamic
 * @noninterop
 */
declare const Param: PropertyDecorator;

/**
 * @Once作为辅助装饰器，用于状态管理V2中，需要搭配[@Param](docroot://ui/state-management/arkts-new-param.md)使用，适用于仅从外部初始化一次且不接受后续同步变化的场景。
 * 若未与@Param配合使用，@Once单独使用将编译报错。
 *
 * 开发指南参考：[@Once：初始化同步一次](docroot://ui/state-management/arkts-new-once.md)。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form [since 23]
 * @atomicservice
 * @since 12 dynamic
 * @noninterop
 */
declare const Once: PropertyDecorator;

/**
 * @Event装饰回调方法，用于状态管理V2中，作为自定义组件的输出。@Event通常与@Param配合使用，@Param负责由父组件向子组件传递数据，@Event负责定义子组件向父组件传递消息的回调接口，
 * 适用于需要在子组件中触发父组件状态变更或事件处理的场景。
 *
 * 开发指南参考：[@Event：规范组件输出](docroot://ui/state-management/arkts-new-event.md)。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form [since 23]
 * @atomicservice
 * @since 12 dynamic
 * @noninterop
 */
declare const Event: PropertyDecorator;

/**
 * @State用于[状态管理V1](docroot://ui/state-management/arkts-state-management-overview.md#状态管理v1)，将自定义组件内的普通变量转变为状态变量，
 * 当状态变量变化时，触发组件内UI重新渲染。适用于需要在组件内管理可变状态的场景。
 *
 * 开发指南参考：[@State装饰器：组件内状态](docroot://ui/state-management/arkts-state.md)。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 7 dynamic
 * @noninterop
 */
declare const State: PropertyDecorator;

/**
 * @Track用于状态管理V1中，通过装饰class对象的指定属性实现属性级精准观测。当被@Track装饰的属性发生变化时，系统仅更新依赖该属性的UI组件，从而减少不必要的UI重渲染。适用于class对象包含较多属性，
 * 需要减少冗余UI刷新、优化渲染性能的场景。
 *
 * 开发指南参考：[@Track装饰器：class对象属性级更新](docroot://ui/state-management/arkts-track.md)。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice [since 12]
 * @since 11 dynamic
 * @noninterop
 */
declare const Track: PropertyDecorator;

/**
 * @Trace是属性装饰器，用于[状态管理V2](docroot://ui/state-management/arkts-state-management-overview.md#状态管理v2)中。
 * [@ObservedV2]{@link ObservedV2}与@Trace配套使用，装饰类以及类中的属性，使被装饰的类和属性具有深度观测能力，即能够深度观测嵌套对象中属性值的变化，并触发UI自动刷新，
 * 适用于需要精确观测和管理类属性变化状态的场景。
 *
 * 开发指南参考：[@ObservedV2装饰器和@Trace装饰器：类属性变化观测](docroot://ui/state-management/arkts-new-observedV2-and-trace.md)。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 12 dynamic
 * @noninterop
 */
declare const Trace: PropertyDecorator;

/**
 * @Prop用于[状态管理V1](docroot://ui/state-management/arkts-state-management-overview.md#状态管理v1)，接收外部传入值，并与父组件建立单向同步关系。
 * 当父组件中[@State]{@link State}等装饰的状态变量发生变化时，会同步更新到子组件中对应的@Prop变量，触发子组件重新渲染。@Prop采用单向数据流机制，子组件对@Prop变量的修改仅在子组件内部生效，
 * 不会反向同步到父组件。适用于子组件需要响应父组件状态变化但不需要反向修改的场景。
 *
 * 开发指南参考：[@Prop装饰器：父子单向同步](docroot://ui/state-management/arkts-prop.md)。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 7 dynamic
 * @noninterop
 */
declare const Prop: PropertyDecorator;

/**
 * @Link用于[状态管理V1](docroot://ui/state-management/arkts-state-management-overview.md#状态管理v1)，接收父组件传入的状态变量的引用，
 * 建立父子组件间的双向数据绑定。适用于需要在子组件中直接修改父组件状态、简化父子组件通信的场景。
 *
 * 开发指南参考：[@Link装饰器：父子双向同步](docroot://ui/state-management/arkts-link.md)。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 7 dynamic
 * @noninterop
 */
declare const Link: PropertyDecorator;

/**
 * @ObjectLink用于状态管理V1中，接收\@Observed装饰的类的实例，并与父组件中的数据源建立双向数据绑定，适用于在子组件中独立观察并监听嵌套类属性并触发UI刷新的场景。
 *
 * 开发指南参考：[\@Observed装饰器和\@ObjectLink装饰器：嵌套类对象属性变化](docroot://ui/state-management/arkts-observed-and-objectlink.md)。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 7 dynamic
 * @noninterop
 */
declare const ObjectLink: PropertyDecorator;

/**
 * ProvideOptions是\@Provide的选项。允许在同一组件树上通过allowOverride重写同名的\@Provide，适用于子组件需要覆盖父组件同名\@Provide值的场景，提高了跨层级状态管理的灵活性。具体例子可见
 * [\@Provide支持allowOverride参数](docroot://ui/state-management/arkts-provide-and-consume.md#provide支持allowoverride参数)。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 11 dynamic
 */
declare interface ProvideOptions {
  /**
   * 允许@Provide重写的别名。允许在同一组件树下通过allowOverride重写同名的@Provide。
   * 
   * 缺省时表示@Provide不允许重写。若在未设置allowOverride的情况下定义同名@Provide，运行时会报错。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 11 dynamic
   */
  allowOverride?: string;
}

/**
 * \@Provide和[@Consume]{@link Consume}配套使用，
 * 用于[状态管理V1](docroot://ui/state-management/arkts-state-management-overview.md#状态管理v1)，实现跨组件层级的双向同步，适用于需要跨越多层组件传递状态、
 * 避免逐层传递的场景，能够解决组件层级较深时状态传递繁琐的问题。\@Provide装饰的变量作为数据源，通过别名或变量名与\@Consume装饰的变量建立双向绑定关系。
 * 当\@Provide或\@Consume装饰的变量发生变化时，变化会自动同步到对方。
 * 
 * 开发指南参考：[@Provide装饰器和@Consume装饰器：与后代组件双向同步](docroot://ui/state-management/arkts-provide-and-consume.md)。
 *
 * value：用于设置别名或允许重写的别名。
 * <br>类型为string时，将直接作为别名，后代组件可通过该别名访问数据。
 * <br>类型为ProvideOptions时，若设置了allowOverride，allowOverride的值将作为别名且该别名允许重写；若未设置allowOverride，则别名为变量名，不允许重写。
 * <br>value缺省时别名为变量名，不允许重写。若此时定义同名\@Provide，运行时会报错。
 * PropertyDecorator：属性装饰器，开发者无需关注该返回值。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 7 dynamic
 * @noninterop
 */
declare const Provide: PropertyDecorator & ((value: string | ProvideOptions) => PropertyDecorator);

/**
 * @Provider和[@Consumer]{@link Consumer}搭配使用，
 * 用于[状态管理V2](docroot://ui/state-management/arkts-state-management-overview.md#状态管理v2)中，实现跨组件层级的数据双向同步。
 * @Provider装饰数据提供方，为子组件提供数据，适用于组件层级较深、需要跨多层组件共享状态且避免逐层传递数据的场景，
 * 可简化状态管理流程，降低组件间的耦合度。
 *
 * 开发指南参考：[@Provider装饰器和@Consumer装饰器：跨组件层级双向同步](docroot://ui/state-management/arkts-new-provider-and-consumer.md)。
 *
 * 用于状态管理V2中，需与@Consumer搭配使用，实现跨组件层级的数据双向同步；装饰数据提供方，为子组件提供数据。
 *
 * aliasName：用于设置别名，作为\@Provider与\@Consumer之间数据双向同步的匹配标识，需与\@Consumer的别名一致；缺省时为变量名。
 * PropertyDecorator：属性装饰器。开发者无需关注该返回值。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form [since 23]
 * @atomicservice
 * @since 12 dynamic
 * @noninterop
 */
declare const Provider: (aliasName?: string) => PropertyDecorator;

/**
 * 系统环境变量Key对应的类型。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare class SystemEnvKey<T> {

  /**
   * 系统环境变量Key对应值的数据类型，默认值为undefined。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  private type?: T;

  /**
   * 用于创建该类的实例对象。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  protected constructor();
}

/**
 * 定义可写的系统环境变量Key，继承自[SystemEnvKey\<T\>]{@link SystemEnvKey}。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare class WritableSystemEnvKey<T> extends SystemEnvKey<T> {}

/**
 * 定义只读的系统环境变量Key，继承自[SystemEnvKey\<T\>]{@link SystemEnvKey}。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare class ReadonlySystemEnvKey<T> extends SystemEnvKey<T> {}

/**
 * 自定义环境变量的Key的类型。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare class CustomEnvKey<S> {

  /**
   * 自定义环境变量Key的类型。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  private type?: S;

  /**
   * 创建一个自定义环境变量Key，作为\@CustomEnv装饰器的参数。
   *
   * @returns { CustomEnvKey<T> } 自定义环境变量Key，用于标识要获取的自定义环境变量。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  static create<T>(): CustomEnvKey<T>;

  /**
   * 用于创建该类的实例对象。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  protected constructor();
}

/**
 * 定义可写的系统环境变量Key集合，用于通过@Env装饰器获取对应的系统环境变量。可通过
 * [WithEnv]{@link CommonMethod#WithEnv}中的
 * [env]{@link CommonMethod#env}方法设置局部环境变量值以影响后代组件渲染，具体示例请参见
 * [示例2（设置局部布局方向）](docroot://reference/apis-arkui/arkui-ts/ts-container-with-env.md#示例2设置局部布局方向)。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare class WritableEnvKey {

  /**
   * [@Env](docroot://reference/apis-arkui/arkui-ts/ts-env-system-property.md#env)变量参数，通过@Env(WritableEnvKey.DIRECTION)可
   * 获取[Direction]{@link Direction}枚举类型的值。
   * 
   * 当该装饰器声明在[@Component](docroot://ui/state-management/arkts-create-custom-components.md#component)或
   * [@ComponentV2](docroot://ui/state-management/arkts-create-custom-components.md#componentv2)中时，用于获取窗口所在屏幕的布局方向。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  static readonly DIRECTION: WritableSystemEnvKey<Direction>;

  /**
   * [@Env](docroot://reference/apis-arkui/arkui-ts/ts-env-system-property.md#env)变量参数，通过@Env(WritableEnvKey.FONT_SCALE)
   * 可获取number类型的值，取值无上限，小于等于0的值按0处理。
   * 
   * 当该装饰器声明在[@Component](docroot://ui/state-management/arkts-create-custom-components.md#component)或
   * [@ComponentV2](docroot://ui/state-management/arkts-create-custom-components.md#componentv2)中时，用于为后代组件提供局部字体缩放倍数。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  static readonly FONT_SCALE: WritableSystemEnvKey<double>;
}

/**
 * 定义只读系统环境键。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare class ReadonlyEnvKey {

  /**
   * 系统环境变量避让区域键，用于获取窗口的避让区域，单位为vp。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 26.0.1]
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  static readonly WINDOW_AVOID_AREA: ReadonlySystemEnvKey<window.UIEnvWindowAvoidAreaInfoVP>;

  /**
   * 系统环境变量避让区域键，用于获取窗口的避让区域，单位px。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 26.0.1]
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  static readonly WINDOW_AVOID_AREA_PX: ReadonlySystemEnvKey<window.UIEnvWindowAvoidAreaInfoPX>;

  /**
   * 系统环境变量窗口尺寸键，用于获取窗口的大小，单位为vp。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 26.0.1]
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  static readonly WINDOW_SIZE: ReadonlySystemEnvKey<window.SizeInVP>;

  /**
   * 系统环境变量窗口尺寸键，用于获取窗口大小，单位px。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 26.0.1]
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  static readonly WINDOW_SIZE_PX: ReadonlySystemEnvKey<window.Size>;

  /**
   * 系统环境变量屏幕ID键，用于获取窗口的屏幕ID。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  static readonly WINDOW_DISPLAY_ID: ReadonlySystemEnvKey<long>;

  /**
   * 系统环境变量系统DPI键，用于获取窗口所在屏幕的系统DPI。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  static readonly WINDOW_SYSTEM_DENSITY: ReadonlySystemEnvKey<double>;

  /**
   * 系统环境变量窗口焦点键，用于获取窗口是否获焦。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 26.0.0 dynamic
   */
  static readonly WINDOW_IS_FOCUSED: ReadonlySystemEnvKey<boolean>;

  /**
   * 系统环境变量窗口激活键，用于获取窗口是否被激活。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 26.0.0 dynamic
   */
  static readonly WINDOW_IS_HIGHLIGHTED: ReadonlySystemEnvKey<boolean>;
}
/**
 * 用于获取自定义环境变量。
 * 
 * 开发者指南见：[\@CustomEnv开发者指南](docroot://ui/arkts-custom-env-property.md)。
 *
 * @param { CustomEnvKey<T> } key - 自定义环境变量Key，用于标识要获取的自定义环境变量。
 * @returns { PropertyDecorator } 属性装饰器，开发者无需关注该返回值。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare function CustomEnv<T>(key: CustomEnvKey<T>): PropertyDecorator;

/**
 * 定义EnvDecorator属性装饰器类型。
 *
 * @param { SystemProperties } value - 环境变量属性名，用于指定要获取的系统环境变量。
 * @returns { PropertyDecorator } 属性装饰器，开发者无需关注该返回值。
 * @throws { BusinessError } 140000 - Invalid key for @Env
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice
 * @since 22 dynamic
 */
declare type EnvDecorator = (value: SystemProperties) => PropertyDecorator;

/**
 * 定义Env PropertyDecorator。
 *
 * @param { SystemProperties } key - key value input by the user. [since 22 - 24]
 * @param { SystemEnvKey<T> | SystemProperties } key - 用户输入的键值。【自22至26】
 * @returns { PropertyDecorator } 环境装饰器
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform [since 26.0.0]
 * @atomicservice
 * @since 22 dynamic
 */
declare function Env<T>(key: SystemEnvKey<T> | SystemProperties): PropertyDecorator;

/**
 * 定义系统环境变量枚举值
 *
 * @enum { string }
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform [since 26.0.1]
 * @atomicservice
 * @since 22 dynamic
 */
declare enum SystemProperties {

  /**
   * 系统断点环境变量key，用于获取窗口宽和高的断点
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 22 dynamic
   */
  BREAK_POINT = 'system.arkui.breakpoint',

  /**
   * 系统环境避让区域键，用于获取窗口的避让区域，单位为视点单位（vp）。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 dynamic
   */
  /**
   * 系统环境避让区域键，用于获取窗口的避让区域，单位为视点单位（vp）。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 26.0.1]
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  WINDOW_AVOID_AREA = 'system.window.avoidarea',

  /**
   * 系统环境避让区域键，用于获取窗口的避让区域，单位为像素（px）。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 dynamic
   */
  /**
   * 系统环境避让区域键，用于获取窗口的避让区域，单位为像素（px）。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 26.0.1]
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  WINDOW_AVOID_AREA_PX = 'system.window.avoidarea.px',

  /**
   * 系统环境窗口大小键，用于获取窗口的尺寸，单位为视点单位（vp）。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 dynamic
   */
  /**
   * 系统环境窗口大小键，用于获取窗口的尺寸，单位为视点单位（vp）。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 26.0.1]
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  WINDOW_SIZE = 'system.window.size',

  /**
   * 系统环境窗口大小键，用于获取窗口的尺寸，单位为像素（px）。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @since 23 dynamic
   */
  /**
   * 系统环境窗口大小键，用于获取窗口的尺寸，单位为像素（px）。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 26.0.1]
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  WINDOW_SIZE_PX = 'system.window.size.px'
}

/**
 * [@Provide]{@link Provide}和\@Consume配套使用，
 * 用于[状态管理V1](docroot://ui/state-management/arkts-state-management-overview.md#状态管理v1)，实现跨组件层级的双向同步，
 * 适用于需要在多层嵌套组件间共享状态的场景，能够避免逐层传递的繁琐，简化组件间的通信逻辑。\@Consume装饰的变量作为数据消费方，通过别名或变量名与\@Provide装饰的变量建立双向绑定关系。
 * 当\@Provide或\@Consume装饰的变量发生变化时，变化会自动同步到对方。匹配规则：优先使用别名匹配，若未设置别名则使用变量名匹配。
 *
 * 开发指南参考：[@Provide装饰器和@Consume装饰器：与后代组件双向同步](docroot://ui/state-management/arkts-provide-and-consume.md)。
 *
 * > **说明：**
 * >
 * > 从API version 20开始，@Consume装饰的变量支持设置默认值。当查找不到@Provide的匹配结果时，@Consume装饰的变量会使用默认值进行初始化；当查找到@Provide的匹配结果时，
 * > @Consume装饰的变量会优先使用@Provide匹配结果的值，默认值不生效。
 * >
 * > 从API version 20开始，支持跨BuilderNode配对@Provide/@Consume。在BuilderNode场景下，BuilderNode会在上树前构造节点，
 * > 所以BuilderNode内部定义的@Consume需要设置默认值，并在BuilderNode上树后，重新获取最近的@Provide数据，与之建立双向同步关系。
 *
 * value：用于设置别名，缺省时默认为变量名。设置别名后，@Consume通过别名与@Provide装饰的变量进行匹配绑定；未设置别名时，通过变量名进行匹配绑定，实现跨组件层级的数据双向同步。
 * PropertyDecorator：属性装饰器，开发者无需关注该返回值。
 *
 * @group State Management V1 Decorators
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 7 dynamic
 * @noninterop
 */
declare const Consume: PropertyDecorator & ((value: string) => PropertyDecorator);

/**
 * [@Provider]{@link Provider}和@Consumer搭配使用，
 * 用于[状态管理V2](docroot://ui/state-management/arkts-state-management-overview.md#状态管理v2)中，实现跨组件层级的数据双向同步。
 * @Consumer装饰数据消费方，从数据源获取数据，适用于多层嵌套组件间需要共享和同步状态的场景，可避免通过多层组件逐级传递数据的繁琐操作，简化跨组件层级状态管理。如果@Consumer在组件树中未找到别名匹配的@Provider，
 * 将使用自身初始值，不进行数据同步。
 *
 * 开发指南参考：[@Provider装饰器和@Consumer装饰器：跨组件层级双向同步](docroot://ui/state-management/arkts-new-provider-and-consumer.md)。
 *
 * aliasName：用于设置别名，作为\@Consumer与\@Provider匹配的标识，需与\@Provider的别名一致；缺省时为变量名。
 * PropertyDecorator：属性装饰器。开发者无需关注该返回值。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form [since 23]
 * @atomicservice
 * @since 12 dynamic
 * @noninterop
 */
declare const Consumer: (aliasName?: string) => PropertyDecorator;

/**
 * @Computed为方法装饰器，用于状态管理V2中，装饰getter方法，使其变为计算属性，其返回值会被缓存，仅当依赖的源数据发生变化时才重新计算，减少重复计算带来的开销。
 *
 * 开发指南参考：[@Computed装饰器：计算属性](docroot://ui/state-management/arkts-new-computed.md)。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form [since 23]
 * @atomicservice
 * @since 12 dynamic
 * @noninterop
 */
declare const Computed: MethodDecorator;

/**
 * @StorageProp用于[状态管理V1](docroot://ui/state-management/arkts-state-management-overview.md#状态管理v1)中，
 * 与[AppStorage]{@link AppStorage}中对应的属性建立单向数据同步。AppStorage中对应属性的变化会同步到@StorageProp装饰的变量，
 * 但仅修改@StorageProp装饰的变量不会同步回AppStorage。适用于需要跨页面、跨[Ability]{@link ability}感知AppStorage全局状态变化且仅保持单向数据流的场景，可避免不必要的数据回写。
 *
 * 开发指南参考：[AppStorage：应用全局的UI状态存储](docroot://ui/state-management/arkts-appstorage.md)。
 *
 * value：AppStorage中的属性键名，用于与该键名对应的属性建立单向数据同步。
 * 若AppStorage中已存在该键名对应的属性，则\@StorageProp装饰变量的本地初始值将被AppStorage中对应属性的值覆盖；
 * 若AppStorage中不存在该键名对应的属性，则使用\@StorageProp装饰变量的本地初始值在AppStorage中创建该属性。
 * PropertyDecorator：属性装饰器，开发者无需关注该返回值。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 7 dynamic
 * @noninterop
 */
declare const StorageProp: (value: string) => PropertyDecorator;

/**
 * @StorageLink是[状态管理V1](docroot://ui/state-management/arkts-state-management-overview.md#状态管理v1)的装饰器，
 * 用于与[AppStorage]{@link AppStorage}中指定键名的属性建立双向数据同步：当@StorageLink装饰的变量发生变化时，变更会同步到AppStorage中该键名对应的属性；
 * 当AppStorage中该键名对应的属性发生变化时，变更也会同步回@StorageLink装饰的变量。
 * 适用于需要跨页面、跨[Ability]{@link ability}共享AppStorage全局状态并与AppStorage保持双向数据同步的场景，
 * 可避免逐层传递状态数据，保证数据一致性。
 *
 * 开发指南参考：[AppStorage：应用全局的UI状态存储](docroot://ui/state-management/arkts-appstorage.md)。
 *
 * value：AppStorage中的属性键名，用于与该键名对应的属性建立双向数据同步。
 * 若AppStorage中已存在该键名对应的属性，则\@StorageLink装饰变量的本地初始值将被AppStorage中对应属性的值覆盖；
 * 若AppStorage中不存在该键名对应的属性，则以\@StorageLink装饰变量的本地初始值在AppStorage中创建对应属性。
 * PropertyDecorator：属性装饰器，开发者无需关注该返回值。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 7 dynamic
 * @noninterop
 */
declare const StorageLink: (value: string) => PropertyDecorator;

/**
 * @Watch装饰器用于[状态管理V1](docroot://ui/state-management/arkts-state-management-overview.md#状态管理v1)中，监听状态变量的变化，
 * 并在变量变化时触发指定回调函数。适用于状态变量变化时需要自动执行联动逻辑、数据同步或计算衍生值的场景。
 *
 * 开发指南参考：[@Watch装饰器：状态变量更改通知](docroot://ui/state-management/arkts-watch.md)。
 *
 * value：监听状态变量变化的回调函数名，函数签名为`(propertyName: string) => void`，`propertyName`为变化的属性名。
 * PropertyDecorator：属性装饰器，开发者无需关注该返回值。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 7 dynamic
 * @noninterop
 */
declare const Watch: (value: string) => PropertyDecorator;

/**
 * 定义BuilderDecoratorConfig接口。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 26.1.0 dynamic
 */
declare interface BuilderDecoratorConfig {
  /**
   * 是否开启占位符功能。
   * 设置为true表示开启占位符功能，设置为false表示关闭该功能。
   * 默认值为false。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  isPlaceholder: boolean;
}

/**
 * 定义带配置的Builder装饰器类型。
 *
 * @param { BuilderDecoratorConfig } value
 * @returns { MethodDecorator } 方法装饰器。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 26.1.0 dynamic
 */
declare type BuilderMethodDecorator = (value: BuilderDecoratorConfig) => MethodDecorator;

/**
 * \@Builder装饰的函数也称为“自定义构建函数”，用于封装可复用的UI构建逻辑，可在自定义组件中多次调用，从而减少代码重复、提升UI构建的可维护性，适用于需要复用相同UI结构的场景。
 *
 * 开发指南参考：[@Builder装饰器：自定义构建函数](docroot://ui/state-management/arkts-builder.md)。
 *
 * @type { MethodDecorator } [since 8 - 26.0.1]
 * @type { MethodDecorator & BuilderMethodDecorator } [since 26.1.0]
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 7 dynamic
 * @noninterop
 */
declare const Builder: MethodDecorator & BuilderMethodDecorator;

/**
 * `@LocalBuilder`拥有和局部[`@Builder`]{@link Builder}相同的功能，且比局部`@Builder`能够更好地确定组件的父子关系和状态管理的父子关系。
 * 适用于需要在自定义构建函数中维持组件父子关系，并保持状态管理同步的场景。
 * 开发指南参考：[`@LocalBuilder`装饰器：维持组件关系](docroot://ui/state-management/arkts-localBuilder.md)。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 12 dynamic
 * @noninterop
 */
declare const LocalBuilder: MethodDecorator;

/**
 * 定义VersionCondition接口。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 26.1.0 dynamic
 */
declare interface VersionCondition {
  /**
   * 样式或扩展生效的最小API版本。
   * 表示运行时的设备版本，取值为数字或字符串。
   * 默认值：undefined，此时版本限制不生效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  minApiVersion?: number | string;

  /**
   * 样式或扩展生效的最大API版本。
   * 表示运行时的设备版本，取值为数字或字符串。
   * 默认值：undefined，此时版本限制不生效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  maxApiVersion?: number | string;
}

/**
 * 定义带版本控制的Styles装饰器类型。
 *
 * @param { VersionCondition } versionCondition
 * @returns { MethodDecorator } Styles装饰器。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 26.1.0 dynamic
 */
declare type StylesVersionDecorator = (versionCondition: VersionCondition) => MethodDecorator;

/**
 * 定义带版本控制的Extend装饰器类型。
 *
 * @param { any } value
 * @param { VersionCondition } versionCondition
 * @returns { MethodDecorator } Extend装饰器。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 26.1.0 dynamic
 */
declare type ExtendVersionDecorator = (value: any, versionCondition: VersionCondition) => MethodDecorator;

/**
 * \@Styles装饰器用于将多条样式设置提炼为一个方法，在组件声明处直接调用，实现自定义样式的定义与复用。适用于多个组件需要共享相同样式、减少重复代码、提升样式一致性维护效率的场景。
 *
 * 开发指南参考：[\@Styles装饰器：定义组件重用样式](docroot://ui/state-management/arkts-style.md)。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 8 dynamic
 * @noninterop
 */
declare const Styles: MethodDecorator;

/**
 * \@Extend装饰器用于扩展指定组件的样式，支持在装饰的函数中统一定义多个样式属性，并可通过参数传递实现样式的灵活复用，适用于需要将相同样式应用到多个组件、减少样式代码重复的场景。
 *
 * 开发指南参考：[\@Extend装饰器：定义扩展组件样式](docroot://ui/state-management/arkts-extend.md)。
 *
 * value：指定要扩展样式的目标内置UI组件类型（如Text、Column），传入组件的类型而非组件实例，不支持自定义组件。@Extend装饰器内定义的样式属性将绑定到该组件类型，使其可在该组件上以链式方式调用。
 * MethodDecorator：方法装饰器，开发者无需关注该返回值。
 *
 * @type { MethodDecorator & ((value: any) => MethodDecorator) } [since 8 - 26.0.1]
 * @type { MethodDecorator & ((value: any) => MethodDecorator) & ExtendVersionDecorator } [since 26.1.0]
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 7 dynamic
 * @noninterop
 */
declare const Extend: MethodDecorator
  & ((value: any) => MethodDecorator) & ExtendVersionDecorator;

/**
 * @AnimatableExtend装饰器用于自定义可动画的属性方法，该装饰器内定义的函数需要配合animation属性使用，且必须在animation属性前调用，改变该属性值时才能使animation属性的动画效果生效。在动画过程中该函数会被逐帧调用，直到动画结束。该装饰器的常见用途有： 1. 使不可动画属性变为可动画属性，自定义数据运算规则使得属性能进行插值运算（即在动画起始值与终止值之间，按一定规则计算每一帧的中间值），再由动画驱动属性从起点值逐渐过渡到终点值。 2. 使属性逐帧变化，实现逐帧布局的效果。 - 可动画属性：属性方法在animation属性前调用时，改变该属性的值可使animation属性的动画效果生效，产生动画过渡效果。例如height、width、backgroundColor、translate属性，以及Text组件的fontSize属性等。 - 不可动画属性：属性方法在animation属性前调用时，改变该属性的值不能使animation属性的动画效果生效，属性突变无动画过渡效果。例如Polyline组件的points属性等。
 *
 * > **说明：**
 * >
 * > - 使用@AnimatableExtend装饰的属性方法时，该方法需在同一组件的animation属性之前调用，动画过渡效果才能生效。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @noninterop
 * @since 10 dynamic
 */
declare const AnimatableExtend: MethodDecorator & ((value: Object) => MethodDecorator);

/**
 * @Monitor装饰器在状态管理V2中用于监听状态变量修改，使得状态变量支持深度监听。适用于需要在状态变量或其嵌套属性发生变化时执行自定义逻辑（如数据同步、UI刷新、日志记录等）的场景。相比状态管理V1的@Watch，
 * @Monitor支持深度监听嵌套对象属性的变化，并从API版本26.0.0开始支持通配符能力，可更灵活地匹配状态变量路径。
 *
 * 开发指南参考：[@Monitor装饰器：状态变量修改异步监听](docroot://ui/state-management/arkts-new-monitor.md)。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form [since 23]
 * @atomicservice
 * @since 12 dynamic
 * @noninterop
 */
declare const Monitor: MonitorDecorator;

/**
 * @Monitor装饰器的实际类型。
 *
 * @param { string } value - Monitored path input by the user [since 12 - 24]
 * @param { string[] } args - 用于监听的状态变量名路径数组，路径以点号（.）分隔表示嵌套属性（如'a.b.c'），内容由开发者指定。
 *     当开发者已使用MonitorDecoratorOptions或传入多个字符串时，入参为该类型。不传该参数时默认为空，当value为string类型时，仅监听value参数指定的状态变量路径；
 *     当value为MonitorDecoratorOptions类型时，需通过该参数指定监听的状态变量路径。传入undefined时，对应的监听不生效。
 * @param { string | MonitorDecoratorOptions } value - 从API版本26.0.0开始，该参数也可以为MonitorDecoratorOptions类型的对象，
 *     用于配置通配符能力。 [since 26.0.0]
 * @returns { MethodDecorator } 方法装饰器，开发者无需关注该返回值。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form [since 23]
 * @atomicservice
 * @since 12 dynamic
 * @noninterop
 */
declare type MonitorDecorator = (value: string | MonitorDecoratorOptions, ...args: string[]) => MethodDecorator;

/**
 * @Monitor装饰器的配置选项。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare interface MonitorDecoratorOptions {
  /**
   * 是否支持通配符能力。true：使能通配符能力，路径中可使用通配符（'*'）进行模糊监听；false：关闭通配符能力。默认值为true。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  enableWildcard?: boolean;
}

/**
 * 当监听的状态变量变化时，状态管理框架侧将回调开发者注册的函数，并传入变化信息。变化信息的类型为IMonitor。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form [since 23]
 * @atomicservice
 * @since 12 dynamic
 */
declare interface IMonitor {
  /**
   * 被监听的状态变量中发生变化的属性路径数组，路径格式与@Monitor装饰器指定的状态变量名路径一致，支持点号分隔的嵌套属性路径（如'a.b.c'）。从API版本26.0.0开始，当通配符能力开启时，该数组中可能包含通配符路径，
   * 通过[value]{@link IMonitor#value}()方法查询通配符路径将返回undefined。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form [since 23]
   * @atomicservice
   * @since 12 dynamic
   */
  dirty: Array<string>;

  /**
   * 获取指定path的变化信息。
   *
   * @param { string } [path] - 被监听的状态变量路径名。未指定时默认使用变化路径数组dirty中的第一个路径。从API版本26.0.0开始，默认使用dirty中第一个非通配符路径。
   *     当指定路径为通配符路径时，返回undefined。
   * @returns { IMonitorValue<T> | undefined } @Monitor监听状态变量的路径以及变化前后值信息。
   *     <br>T为监听状态变量的类型。
   *     <br>当监听的路径不存在时，返回undefined。
   *     <br>API版本26.0.0之前，当未指定路径时，默认返回变化路径数组dirty中第一个路径对应的信息。
   *     <br>从API版本26.0.0开始，当未指定路径时，默认返回变化路径数组dirty中第一个非通配符路径对应的信息。
   *     <br>当指定路径为通配符路径时，返回undefined。
   *     <br>当未指定路径，且变化路径数组dirty中所有路径均为通配符路径时，返回undefined。
   * @stagemodelonly
   * @crossplatform
   * @form [since 23]
   * @atomicservice
   * @since 12 dynamic
   */
  value<T>(path?: string): IMonitorValue<T> | undefined;
}

/**
 * @Monitor监听状态变量变化的具体信息，通过IMonitor的value接口获取。T为状态变量类型。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form [since 23]
 * @atomicservice
 * @since 12 dynamic
 */
declare interface IMonitorValue<T> {
  /**
   * 状态变量变化前的值。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form [since 23]
   * @atomicservice
   * @since 12 dynamic
   */
  before: T;

  /**
   * 状态变量当前的值。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form [since 23]
   * @atomicservice
   * @since 12 dynamic
   */
  now: T;

  /**
   * 状态变量的路径。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form [since 23]
   * @atomicservice
   * @since 12 dynamic
   */
  path: string;
}

/**
 * \@SyncMonitor用于[状态管理V2](docroot://ui/state-management/arkts-state-management-overview.md#状态管理v2)，同步监听状态变量修改，使得状态变量
 * 支持深度监听。适用于需要精确监听对象嵌套属性变化、数组元素修改等深层状态变化的场景，解决了传统监听方式无法感知深层属性变化的问题，提升状态管理的精确性和开发效率。
 *
 * 开发指南参考：[@SyncMonitor装饰器：状态变量修改同步监听](docroot://ui/state-management/arkts-new-syncmonitor.md)。
 *
 * @throws { BusinessError } 130001 - @SyncMonitor failed to initialize, path type not valid, path(s) must be of type
 *     string
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 23 dynamic
 */
declare const SyncMonitor: MonitorDecorator;

/**
 * 该接口定义非number数据类型的动画运算规则。对非number类型的数据（如数组、结构体、颜色等）做动画，需要实现AnimatableArithmetic\<T\>接口中加法、减法、乘法和判断相等函数，使得该数据能参与动画的插值运算
 * 和识别该数据是否发生改变。即定义它们为实现了AnimatableArithmetic\<T\>接口的类型。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare interface AnimatableArithmetic<T> {
  /**
   * 定义该数据类型的加法运算规则。需与AnimatableArithmetic\<T\>接口的其他方法一同实现，才能使自定义数据类型参与动画的插值运算。
   *
   * @param { AnimatableArithmetic<T> } rhs - 与自身进行加法运算的另一个数据对象，应与当前对象为相同的具体类型实例。
   * @returns { AnimatableArithmetic<T> } 加法运算的结果，用于动画插值过程中计算两个数据之间的中间值。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  plus(rhs: AnimatableArithmetic<T>): AnimatableArithmetic<T>;

  /**
   * 定义该数据类型的减法运算规则，在动画插值运算中用于计算起始值与目标值之间的差值，差值将作为乘法运算的输入。需与AnimatableArithmetic\<T\>接口的其他方法一同实现，才能使自定义数据类型参与动画的插值运算。
   *
   * @param { AnimatableArithmetic<T> } rhs - 与自身进行减法运算的另一个数据对象，应与当前对象为相同的具体类型实例。
   * @returns { AnimatableArithmetic<T> } 减法运算的结果，用于动画插值过程中计算数据差值以得到中间帧数据。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  subtract(rhs: AnimatableArithmetic<T>): AnimatableArithmetic<T>;

  /**
   * 定义该数据类型的乘法运算规则，在动画插值运算中用于按动画进度比例（0到1之间）对差值进行缩放，缩放后的差值将通过plus运算加到起始值上。需与AnimatableArithmetic\<T\>接口的其他方法一同实现，才能使自定义数
   * 据类型参与动画的插值运算。
   *
   * @param { number } scale - 乘法运算的系数，取值范围为[0, +∞)，动画插值时典型取值范围为[0, 1]。
   * @returns { AnimatableArithmetic<T> } 乘法运算的结果，用于动画插值过程中按系数缩放数据以计算中间帧数据。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  multiply(scale: number): AnimatableArithmetic<T>;

  /**
   * 定义该数据类型的相等判断规则，在动画过程中用于识别数据是否发生改变，若当前值与目标值相等则不再触发动画过渡。需与AnimatableArithmetic\<T\>接口的其他方法一同实现，才能使自定义数据类型参与动画的插值运算。
   *
   * @param { AnimatableArithmetic<T> } rhs - 与当前对象判断是否相等的另一个数据对象。
   * @returns { boolean } 是否相等。返回true表示相等，返回false表示不相等。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  equals(rhs: AnimatableArithmetic<T>): boolean;
}

/**
 * Defining Concurrent MethodDecorator
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @since 9
 */
/**
 * Defining Concurrent MethodDecorator
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform
 * @since 10
 */
/**
 * Defining Concurrent MethodDecorator
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform
 * @atomicservice
 * @since 11 dynamic
 */
declare const Concurrent: MethodDecorator;

/**
 * Defining Sendable ClassDecorator
 * The Sendable decorator can be used only for classes. A class with this decorator is marked as sendable, and the class object can be shared globally.
 * Since 12, the Sendable decorator can be used for function and typeAlias also.
 * A function with this decorator is marked as sendable, and the function can be an shareable property of sendable-class object.
 * A typeAlias with this decorator is marked as sendable, and the typeAlias can be used to declare properties, variables,
 * and arguments that need to be assigned with sendable-function.
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 11 dynamic
 */
declare const Sendable: ClassDecorator;

/**
 * Defining  CustomDialog ClassDecorator
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 7 dynamic
 */
declare const CustomDialog: ClassDecorator;

/**
 * @LocalStorageLink在[状态管理V1](docroot://ui/state-management/arkts-state-management-overview.md#状态管理v1)中使用，
 * 用于与[LocalStorage]{@link LocalStorage}中指定键名对应的属性建立双向数据同步：@LocalStorageLink装饰的变量与LocalStorage中对应属性任一方发生变化时，
 * 变更均会同步到另一方。适用于需要在多个组件间共享UI状态并与LocalStorage保持数据实时同步的场景，可避免逐层传递数据，保证跨组件数据一致性。
 *
 * 开发指南参考：[LocalStorage：页面级UI状态存储](docroot://ui/state-management/arkts-localstorage.md)。
 *
 * value：LocalStorage中的属性键名，用于与该键名对应的属性建立双向数据同步。若LocalStorage中已存在该键名对应的属性，则\@LocalStorageLink装饰变量的本地初始值将被LocalStorage中对应属性的值覆盖；若LocalStorage中不存在该键名对应的属性，则使用\@LocalStorageLink装饰变量的本地初始值在LocalStorage中创建该属性。
 * PropertyDecorator：属性装饰器，开发者无需关注该返回值。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 9 dynamic
 * @noninterop
 */
declare const LocalStorageLink: (value: string) => PropertyDecorator;

/**
 * @LocalStorageProp在[状态管理V1](docroot://ui/state-management/arkts-state-management-overview.md#状态管理v1)中使用，
 * 用于与[LocalStorage]{@link LocalStorage}中指定键名对应的属性建立单向数据同步：LocalStorage中对应属性值的变更会同步到@LocalStorageProp装饰的变量，
 * 但仅修改@LocalStorageProp装饰的变量不会同步回LocalStorage。适用于需要在多个组件间共享LocalStorage且仅保持单向数据流的场景，可避免不必要的数据回写。
 *
 * 开发指南参考：[LocalStorage：页面级UI状态存储](docroot://ui/state-management/arkts-localstorage.md)。
 *
 * value：LocalStorage中的属性键名，用于与该键名对应的属性建立单向数据同步。
 * 若LocalStorage中已存在该键名对应的属性，则\@LocalStorageProp装饰变量的本地初始值将被LocalStorage中对应属性的值覆盖；
 * 若LocalStorage中不存在该键名对应的属性，则使用\@LocalStorageProp装饰变量的本地初始值在LocalStorage中创建该属性。
 * PropertyDecorator：属性装饰器，开发者无需关注该返回值。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform [since 10]
 * @form
 * @atomicservice [since 11]
 * @since 9 dynamic
 * @noninterop
 */
declare const LocalStorageProp: (value: string) => PropertyDecorator;

/**
 * Obtains the Context object associated with a component on the page.
 *
 * @param { Object } component - indicate the component on the page.
 * If no component is passed in or the passed-in parameter type is invalid, the default context is returned.
 * The default context is the context obtained by tracing the call chain of the API.
 * If this API is used in an asynchronous callback or not initially called on the current page, the context of the
 * instance may fail to be traced. In this case, undefined is returned.
 * @returns { Context }
 * The context type depends on the ability type.
 * For example, if this API is called on a page of the UIAbility, the return value type is UIAbilityContext;
 * if this API is called on a page of the ExtensionAbility, the return value type is ExtensionContext.
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @StageModelOnly
 * @since 9
 */
/**
 * Obtains the Context object associated with a component on the page.
 *
 * @param { Object } component - indicate the component on the page.
 * If no component is passed in or the passed-in parameter type is invalid, the default context is returned.
 * The default context is the context obtained by tracing the call chain of the API.
 * If this API is used in an asynchronous callback or not initially called on the current page, the context of the
 * instance may fail to be traced. In this case, undefined is returned.
 * @returns { Context }
 * The context type depends on the ability type.
 * For example, if this API is called on a page of the UIAbility, the return value type is UIAbilityContext;
 * if this API is called on a page of the ExtensionAbility, the return value type is ExtensionContext.
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @StageModelOnly
 * @crossplatform
 * @since 10
 */
/**
 * 获取与页面上下文组件关联的Context对象。
 *
 * @param { Object } component - 当前自定义组件的实例。当需要获取指定自定义组件关联的Context时，传入该组件实例；不传入component或传入的参数类型非法时，返回默认上下文。默认上下文是指通过追溯当前方法的调用链所跟踪到的Context。传入component时返回该组件关联的Context，不传入时返回通过当前方法调用链跟踪到的默认上下文。
 * @returns { Context } - 返回当前组件所在Ability的Context，Context的具体类型为当前Ability关联的Context对象。
 *     例如：在UIAbility（用户界面Ability）窗口中的页面调用该接口，返回类型为UIAbilityContext；在ExtensionAbility（扩展Ability）窗口中的页面调用该接口，返回类型为ExtensionContext。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @StageModelOnly
 * @crossplatform
 * @atomicservice
 * @since 11 dynamiconly
 * @deprecated since 18
 * @useinstead ohos.arkui.UIContext.UIContext#getHostContext
 */
declare function getContext(component?: Object): Context;

/**
 * 为了降低反复创建销毁自定义组件带来的性能开销，开发者可以使用\@Reusable装饰\@Component装饰的自定义组件，实现组件复用。\@Reusable支持通过reuseId标识不同类型的可复用组件，提供
 * aboutToReuse回调接收复用参数，并支持配置内存优化策略。该装饰器适用于列表滚动、频繁切换组件显示与隐藏等需要反复创建销毁组件的场景。
 * 
 * 开发指南参考：[@Reusable装饰器：组件复用](docroot://ui/state-management/arkts-reusable.md)。
 *
 * options：可复用自定义组件的参数，用于配置内存优化策略，缺省时无内存优化策略。
 * 建议在组件频繁创建销毁的场景下配置该参数以获得内存优化效果。**起始版本：** 26.0.0
 *
 * @group Component Extension Decorators
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 * @noninterop
 */
declare const Reusable: ClassDecorator & ((options: ReusableOptions) => ClassDecorator);

/**
 * 为了降低反复创建销毁自定义组件带来的性能开销，开发者可以使用\@ReusableV2装饰[\@ComponentV2]{@link ComponentV2}装饰的自定义组件，达成组件复用的效果，
 * 适用于列表滚动、频繁切换组件显示/隐藏等需要反复创建和销毁组件的场景，支持通过参数配置内存优化策略。
 * 
 * 开发指南参考：[\@ReusableV2装饰器：组件复用](docroot://ui/state-management/arkts-new-reusableV2.md)。
 * 
 * 组件复用的原理与适用场景参考：[组件复用最佳实践](https://developer.huawei.com/consumer/cn/doc/best-practices/bpta-component-reuse)。
 *
 * options：可复用自定义组件的配置参数，用于配置内存优化策略，
 * 在复用组件数量较多（例如同一页面中复用组件实例达到数十个以上）或设备内存有限、应用内存占用较高的场景下可配置此参数进行优化；缺省时无内存优化策略。**起始版本：** 26.0.0
 * ClassDecorator：类装饰器。开发者无需关注该返回值。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 18 dynamic
 * @noninterop
 */
declare const ReusableV2: ClassDecorator & ((options: ReusableOptions) => ClassDecorator);

/**
 * 获取复用标识ID的回调方法。
 *
 * @returns { string } 复用标识ID，由开发者指定。
 *     <br>未指定或使用空字符串`''`作为复用标识ID时，将默认使用自定义组件名。
 *     <br>在API版本26.0.0之前，当该回调不是显式返回字符串字面量时，实际复用标识ID将为自定义组件名，回调返回值不生效；在API版本26.0.0及以后，回调的实际返回结果将作为复用标识ID。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 18 dynamic
 */
declare type ReuseIdCallback = () => string;

/**
 * 复用选项，用于配置复用标识ID，相同复用标识ID的组件会被互相复用，提高复用匹配的精确度。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 18 dynamic
 */
declare interface ReuseOptions {
  /**
   * 复用标识ID，相同复用标识ID的V2自定义组件会被互相复用。默认的复用标识ID为自定义组件名。
   * 
   * 在API版本26.0.0之前，当reuseId不是显式返回字符串字面量的回调方法时，实际的复用标识ID为该自定义组件的名称。例如，`Child().reuse({ reuseId: () => getReuseId() })`的实
   * 际复用标识ID为`"Child"`。
   * 
   * 在API版本26.0.0及以后，支持将非显式返回字符串字面量形式的reuseId作为实际的复用标识ID。例如，`Child().reuse({ reuseId: () => getReuseId() })`的实际复用标识ID为
   * `getReuseId()`的返回结果。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  reuseId? : ReuseIdCallback;
}
/**
 * 返回当前组件所在Ability的Context，Context的具体类型为当前Ability关联的Context对象。例如：在UIAbility窗口中的页面调用该接口，返回类型为UIAbilityContext。在ExtensionAbility窗口中的页面调用该接口，返回类型为ExtensionContext。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @StageModelOnly
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 9 dynamic
 */
declare type Context = import('../api/application/Context').default;

/**
 * 执行函数内部的交互，处理component和action对象的相关操作。
 *
 * ###### action参数说明
 *
 * | **参数名** | **类型** |  **必填** | **说明** |
 * | -------- | -------- | -------- | -------- |
 * | action | string | 是 |action的类型，支持以下预定义的类型：<br/>-&nbsp;router：跳转到
 *   提供方应用的指定UIAbility，只允许在点击事件中触发。
 *   <br/>-&nbsp;message：自定义消息，触发后会调用提供方FormExtensionAbility的
 *   [onFormEvent()]{@link @ohos.app.form.FormExtensionAbility#onFormEvent}生命周期回调。
 *   <br/>-&nbsp;call：后台启动提供方应用。触发后会拉起提供方应用的指定UIAbility（仅支持
 *   launchType为singleton的[UIAbility]{@link @ohos.app.ability.UIAbility}，即启动模式为
 *   单实例的UIAbility），但不会调度到前台。提供方应用需要具备后台运行权限
 *   ohos.permission.KEEP_BACKGROUND_RUNNING。
 *   <!--Del--><br/>-&nbsp;insightIntent：通过[意图框架]{@link @ohos.app.ability.insightIntent}
 *   执行意图跳转到提供方应用，只允许在点击事件中触发，仅拥有意图执行权限
 *   ohos.permission.EXECUTE_INSIGHT_INTENT 的系统应用支持。
 *   <br/>**起始版本：** 26.0.1<!--DelEnd--> |
 * | bundleName | string | 否 | action为router&nbsp;/&nbsp;call&nbsp;类型时跳转的包名。
 *   <!--Del-->action为insightIntent&nbsp;类型时可指定意图跳转目标的包名，
 *   缺省时使用卡片提供方应用的包名。<!--DelEnd--> |
 * | moduleName | string | 否 | action为router&nbsp;/&nbsp;call&nbsp;类型时跳转的模块名。
 *   <!--Del-->action为insightIntent&nbsp;类型时可指定意图跳转目标的模块名，
 *   缺省时使用卡片提供方应用的模块名。<!--DelEnd--> |
 * | abilityName | string | 否 | action为router&nbsp;/&nbsp;call&nbsp;类型时跳转的UIAbility名。
 *   <!--Del-->action为insightIntent&nbsp;类型时可指定意图跳转目标的UIAbility名，
 *   缺省时使用提供方应用[module.json5配置文件](../../quick-start/module-configuration-file.md)
 *   中入口UIAbility对应的名称。<!--DelEnd--> |
 * | uri<sup>11+</sup> | string | 否 | action为router&nbsp;类型时跳转的UIAbility的
 *   统一资源标识符。uri和abilityName同时存在时，abilityName优先。
 *   <!--Del-->enableRouteSecondPage为true时，uri可与abilityName同时生效，
 *   用于跳转到提供方应用的二级页面，仅系统应用支持。<!--DelEnd--> |<!--Del-->
 * | enableRouteSecondPage | boolean | 否 | action为router&nbsp;类型时是否允许uri与
 *   abilityName同时生效，以跳转到提供方应用的二级页面，默认为false，仅系统应用支持。
 *   <br/>**起始版本：** 26.0.1 |
 * | intentName | string | 否 | action为insightIntent&nbsp;类型时指定要执行的意图名称，
 *   缺省时会导致无法找到对应意图名称，仅拥有意图执行权限
 *   ohos.permission.EXECUTE_INSIGHT_INTENT 的系统应用支持。
 *   <br/>**起始版本：** 26.0.1 |<!--DelEnd-->
 * | params | Object | 否 | 当前action携带的额外参数，内容使用JSON格式的键值对形式。
 *   <!--Del-->action为insightIntent&nbsp;类型时，"params"中可填入参数'intentParams'和
 *   'executeMode'，详见下方说明。<!--DelEnd--> |
 * 
 * ###### 说明
 * 
 * "action"为"call" 类型时，"params"需填入参数'method'，且类型需为string类型，用于触发UIAbility中对应的方法。
 * <!--Del-->"action"为"insightIntent" 类型时，"intentName"类型需为string类型，用于指定要执行的意图名称；
 * "params"中可填入参数'intentParams'和'executeMode'：'intentParams'类型为object，
 * 用于承载意图执行所需的业务参数，参数值仅支持string、number和boolean类型；'executeMode'类型为number，
 * 用于指定意图的执行模式，取值参考[ExecuteMode]{@link @ohos.app.ability.insightIntent:ExecuteMode}，
 * 缺省为0，当前仅支持取值为0（UI_ABILITY_FOREGROUND），即前台拉起；意图执行场景不支持隐式uri类型，
 * 跳转目标仅支持通过bundleName、moduleName、abilityName显式指定。使用insightIntent类型时，提供方应用需申请
 * ohos.permission.EXECUTE_INSIGHT_INTENT权限。<!--DelEnd-->
 * 
 * @param { Object } component - 自定义组件的实例，通常传入this。
 * @param { Object } action - action的具体描述，参考action参数说明。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @StageModelOnly
 * @crossplatform [since 10]
 * @form
 * @atomicservice [since 11]
 * @since 9 dynamiconly
 */
declare function postCardAction(component: Object, action: Object): void;

/**
 * Defines the data type of the interface restriction.
 *
 * @interface Configuration
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @since 7
 */
/**
 * Defines the data type of the interface restriction.
 *
 * @interface Configuration
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @form
 * @since 9
 */
/**
 * Defines the data type of the interface restriction.
 *
 * @interface Configuration
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform
 * @form
 * @since 10
 */
/**
 * 数据类型。用于设置颜色模式和字体缩放倍数。
 *
 * @interface Configuration
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform
 * @form
 * @atomicservice
 * @since 11 dynamic
 */
declare interface Configuration {

  /**
   * Set colorMode.
   *
   * @type { string }
   * @readonly
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @since 7
   */
  /**
   * Set colorMode.
   *
   * @type { string }
   * @readonly
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @form
   * @since 9
   */
  /**
   * Set colorMode.
   *
   * @type { string }
   * @readonly
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform
   * @form
   * @since 10
   */
  /**
   * 颜色模式。
   *
   * @type { string }
   * @readonly
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform
   * @form
   * @atomicservice
   * @since 11 dynamic
   */
  readonly colorMode: string;

  /**
   * Set fontScale.
   *
   * @type { number }
   * @readonly
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @since 7
   */
  /**
   * Set fontScale.
   *
   * @type { number }
   * @readonly
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @form
   * @since 9
   */
  /**
   * Set fontScale.
   *
   * @type { number }
   * @readonly
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform
   * @form
   * @since 10
   */
  /**
   * 字体缩放。
   *
   * @type { number }
   * @readonly
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform
   * @form
   * @atomicservice
   * @since 11 dynamic
   */
  readonly fontScale: number;
}

/**
 * 矩形区域类型。
 * 
 * > **说明：**
 * >
 * > - x和y可以设置正负值百分比。当x设置为'100%'时表示热区往右偏移组件本身宽度大小，当x设置为'-100%'时表示热区往左偏移组件本身宽度大小。当y设置为'100%'时表示热区往下偏移组件本身高度大小，当y设置为
 * > '-100%'时表示热区往上偏移组件本身高度大小。
 * >
 * > - width和height设置百分比时，只能设置正值百分比。width：'100%'表示热区宽度设置为该组件本身的宽度。比如组件本身宽度是100vp，那么'100%'表示热区宽度也为100vp。height：'100%'表示热区
 * > 高度设置为该组件本身的高度。
 * >
 * > - 百分比相对于组件自身宽高进行计算。
 * >
 * > - 当父组件设置[clip]{@link CommonMethod#clip(value: boolean)}(true)时，子组件的响应会受到父组件触摸热区的影响，不在父组件触摸热区内的子组件无法响应手势和事件。
 * >
 * > - width和height不支持calc()的动态计算。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 8 dynamic
 */
declare interface Rectangle {

  /**
   * 触摸点相对于组件左上角的x轴坐标。
   * 
   * 默认值：0vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  x?: Length;

  /**
   * 触摸点相对于组件左上角的y轴坐标。
   * 
   * 默认值：0vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  y?: Length;

  /**
   * 触摸热区的宽度。
   * 
   * 默认值：'100%'
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  width?: Length;

  /**
   * 触摸热区的高度。
   * 
   * 默认值：'100%'
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  height?: Length;
}

/**
 * 由输入工具类型、触摸位置和大小组成的触摸热区。
 *
 *   >  **说明：**
 *   >
 *   > - 当父组件设置[clip]{@link CommonMethod#clip(value: boolean)}为true时，子组件的响应会受到父组件触摸热区的影响，不在父组件触摸热区内的子组件无法响应手势和事件。
 *   >
 *   > - 如果触摸热区未配置输入工具类型、触摸位置或大小，对应项采用默认值。
 *   >
 *   > - x和y的计算结果为正值时，分别代表向右偏移和向下偏移；当计算结果为负值时，分别代表向左偏移和向上偏移。
 *   >
 *   > - width和height采用string类型时，string需采用小写字符，否则不生效，支持calc()的动态计算。指定calc()的入参字符串格式为'宽高缩放比例 ± 宽高增量'，宽高缩放比例为百分比，宽高增量单位为px或vp；格式不符合要求或使用其他单位时不生效。例如'calc(80% + 10vp)'中，80%为宽高缩放比例、10vp为宽高增量。width和height采用LengthMetrics类型且单位为percent时，相对于组件自身宽高进行计算，percent(1)代表100%。当计算结果为负值时，采用默认值。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 22 dynamic
 */
declare interface ResponseRegion {

  /**
   * 触摸热区适用的输入工具类型。
   * 
   * 默认值：ResponseRegionSupportedTool.ALL
   *
   * @default ResponseRegionSupportedTool.ALL
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 22 dynamic
   */
  tool?: ResponseRegionSupportedTool;

  /**
   * 触摸点相对于组件左上角的x轴坐标。
   * 
   * 默认值：LengthMetrics.vp(0)
   *
   * @default LengthMetrics.vp(0)
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 22 dynamic
   */
  x?: LengthMetrics;

  /**
   * 触摸点相对于组件左上角的y轴坐标。
   * 
   * 默认值：LengthMetrics.vp(0)
   *
   * @default LengthMetrics.vp(0)
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 22 dynamic
   */
  y?: LengthMetrics;

  /**
   * 触摸热区的宽度。
   * 
   * 默认值：LengthMetrics.percent(1)
   *
   * @default LengthMetrics.percent(1)
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 22 dynamic
   */
  width?: LengthMetrics | string;

  /**
   * 触摸热区的高度。
   * 
   * 默认值：LengthMetrics.percent(1)
   *
   * @default LengthMetrics.percent(1)
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 22 dynamic
   */
  height?: LengthMetrics | string;
}

/**
 * 设置动画期望的帧率。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform [since 19]
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare interface ExpectedFrameRateRange {
  /**
   * 期望的最小帧率，单位为帧/秒（fps）。
   * 
   * 取值范围为[0, 设备最大帧率]。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 19]
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  min: number,
  /**
   * 期望的最大帧率，单位为帧/秒（fps）。
   * 
   * 取值范围为[min, 设备最大帧率]。设备最大帧率取决于设备屏幕的刷新率，例如60Hz屏幕的设备最大帧率为60fps，120Hz屏幕的设备最大帧率为120fps。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 19]
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  max: number,
  /**
   * 期望的最优帧率，单位为帧/秒（fps）。
   * 
   * 取值范围为[min, max]，超出范围时不生效。设置为0时，将跟随应用的帧率。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 19]
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  expected: number,
}

/**
 * $r全局函数，用于创建Resource类型对象。
 *
 * @param { string } value
 * 取值格式为'belonging.type.name'。
 * belonging：资源所属组，取值为'sys'或'app'。
 * type：资源类型，取值为'boolean'、'color'、'float'、'intarray'、'integer'、'pattern'、'plural'、
 * 'strarray'、'string'或'media'。
 * name：资源名称，在资源定义时确定。
 * @param { any[] } params
 * @returns { Resource }
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @since 7
 */
/**
 * $r全局函数，用于创建Resource类型对象。
 *
 * @param { string } value
 * 取值格式为'belonging.type.name'。
 * belonging：资源所属组，取值为'sys'或'app'。
 * type：资源类型，取值为'boolean'、'color'、'float'、'intarray'、'integer'、'pattern'、'plural'、
 * 'strarray'、'string'或'media'。
 * name：资源名称，在资源定义时确定。
 * @param { any[] } params
 * @returns { Resource }
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @form
 * @since 9
 */
/**
 * $r全局函数，用于创建Resource类型对象。
 *
 * @param { string } value
 * 取值格式为'belonging.type.name'。
 * belonging：资源所属组，取值为'sys'或'app'。
 * type：资源类型，取值为'boolean'、'color'、'float'、'intarray'、'integer'、'pattern'、'plural'、
 * 'strarray'、'string'或'media'。
 * name：资源名称，在资源定义时确定。
 * @param { any[] } params
 * @returns { Resource }
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform
 * @form
 * @since 10
 */
/**
 * $r全局函数，用于创建Resource类型对象。
 *
 * @param { string } value
 * 取值格式为'belonging.type.name'。
 * belonging：资源所属组，取值为'sys'或'app'。
 * type：资源类型，取值为'boolean'、'color'、'float'、'intarray'、'integer'、'pattern'、'plural'、
 * 'strarray'、'string'或'media'。
 * name：资源名称，在资源定义时确定。
 * @param { any[] } params
 * @returns { Resource }
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform
 * @form
 * @atomicservice
 * @since 11 dynamic
 */
declare function $r(value: string, ...params: any[]): Resource;

/**
 * $rawfile全局函数，用于创建Resource类型对象。
 *
 * @param { string } value
 
 * @returns { Resource }
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @since 7
 */
/**
 * $rawfile全局函数，用于创建Resource类型对象。
 *
 * @param { string } value
 
 * @returns { Resource }
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @form
 * @since 9
 */
/**
 * $rawfile全局函数，用于创建Resource类型对象。
 *
 * @param { string } value
 
 * @returns { Resource }
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform
 * @form
 * @since 10
 */
/**
 * $rawfile全局函数，用于创建Resource类型对象。
 *
 * @param { string } value
 
 * @returns { Resource }
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform
 * @form
 * @atomicservice
 * @since 11 dynamic
 */
declare function $rawfile(value: string): Resource;

/**
 * 当前跨进程嵌入式显示的组件和宿主应用的同page模式。
 * @enum { number }
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 18 dynamic
 */
declare enum AccessibilitySamePageMode {

  /**
   * 跨进程嵌入式显示的组件拉起来的进程的page事件中如果是首次加载页面或者该事件页面的根节点发送的page事件会被忽略。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  SEMI_SILENT = 0,

  /**
   * 跨进程嵌入式显示的组件将忽略所有的page事件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  FULL_SILENT = 1
}

/**
 * 定义组件的屏幕朗读功能角色类型。
 * @enum { number }
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 18 dynamic
 */
declare enum AccessibilityRoleType {

  /**
   * 列表弹窗。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  ACTION_SHEET = 0,

  /**
   * 显示警告弹窗组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  ALERT_DIALOG = 1,

  /**
   * 索引器组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  INDEXER_COMPONENT = 2,

  /**
   * 信息标记组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  BADGE_COMPONENT = 3,

  /**
   * 空白填充组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  BLANK = 4,

  /**
   * 按钮。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  BUTTON = 5,

  /**
   * 大图页返回按钮。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  BACK_BUTTON = 6,

  /**
   * 滑动条。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  SHEET_DRAG_BAR = 7,

  /**
   * 日历选择器组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  CALENDAR_PICKER = 8,

  /**
   * 日历。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  CALENDAR = 9,

  /**
   * 提供画布组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  CANVAS = 10,

  /**
   * 渐变对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  CANVAS_GRADIENT = 11,

  /**
   * 通过指定图像和重复方式创建图片填充的模板。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  CANVAS_PATTERN = 12,

  /**
   * 提供多选框组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  CHECKBOX = 13,

  /**
   * 多选框群组。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  CHECKBOX_GROUP = 14,

  /**
   * 用于绘制圆形的组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  CIRCLE = 15,

  /**
   * 将子组件纵向布局，并在每个子组件之间插入一根横向的分割线。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  COLUMN_SPLIT = 16,

  /**
   * 沿垂直方向布局的容器。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  COLUMN = 17,

  /**
   * 用于在画布组件上绘制矩形、文本、图片等。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  CANVAS_RENDERING_CONTEXT_2D = 18,

  /**
   * 图表组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  CHART = 19,

  /**
   * 计数器组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  COUNTER = 20,

  /**
   * 模态容器。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  CONTAINER_MODAL = 21,

  /**
   * 数据面板组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  DATA_PANEL = 22,

  /**
   * 选择日期的滑动选择器组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  DATE_PICKER = 23,

  /**
   * 弹出框。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  DIALOG = 24,

  /**
   * 提供分隔器组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  DIVIDER = 25,

  /**
   * 拖拽条。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  DRAG_BAR = 26,

  /**
   * 特效合并容器组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  EFFECT_COMPONENT = 27,

  /**
   * 椭圆绘制组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  ELLIPSE = 28,

  /**
   * 以弹性方式布局子组件的容器组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  FLEX = 29,

  /**
   * 瀑布流组件的子组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  FLOW_ITEM = 30,

  /**
   * 提供卡片组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  FORM_COMPONENT = 31,

  /**
   * 静态卡片交互组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  FORM_LINK = 32,

  /**
   * 数据量规图表组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  GAUGE = 33,

  /**
   * 网格容器。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  GRID = 34,

  /**
   * 栅格子组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  GRID_COL = 35,

  /**
   * 纵向排布栅格布局容器。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  GRID_CONTAINER = 36,

  /**
   * 网格容器中单项内容容器。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  GRID_ITEM = 37,

  /**
   * 栅格容器组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  GRID_ROW = 38,

  /**
   * 超链接组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  HYPERLINK = 39,

  /**
   * 图片组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  IMAGE = 40,

  /**
   * 提供帧动画组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  IMAGE_ANIMATOR = 41,

  /**
   * 存储canvas渲染的像素数据。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  IMAGE_BITMAP = 42,

  /**
   * 存储canvas渲染的像素数据。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  IMAGE_DATA = 43,

  /**
   * 用于显示行内图片。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  IMAGE_SPAN = 44,

  /**
   * 标签。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  LABEL = 45,

  /**
   * 线型。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  LINE = 46,

  /**
   * 列表。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  LIST = 47,

  /**
   * 用来展示列表具体item。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  LIST_ITEM = 48,

  /**
   * 用来展示列表item分组。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  LIST_ITEM_GROUP = 49,

  /**
   * 用于显示加载动效的组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  LOADING_PROGRESS = 50,

  /**
   * 跑马灯组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  MARQUEE = 51,

  /**
   * 矩阵对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  MATRIX2D = 52,

  /**
   * 菜单。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  MENU = 53,

  /**
   * 菜单项。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  MENU_ITEM = 54,

  /**
   * 菜单项分组。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  MENU_ITEM_GROUP = 55,

  /**
   * 显示Navigation的内容区。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  NAV_DESTINATION = 56,

  /**
   * 导航组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  NAV_ROUTER = 57,

  /**
   * 路由导航的根视图容器。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  NAVIGATION = 58,

  /**
   * 导航栏。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  NAVIGATION_BAR = 59,

  /**
   * 导航菜单。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  NAVIGATION_MENU = 60,

  /**
   * 路由容器组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  NAVIGATOR = 61,

  /**
   * 用于自定义绘制图形。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  OFFSCREEN_CANVAS = 62,

  /**
   * 2D绘制对象，用于在画布组件上绘制矩形、文本、图片等。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  OFFSCREEN_CANVAS_RENDERING_CONTEXT2D = 63,

  /**
   * 具体项目。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  OPTION = 64,

  /**
   * 可滑动面板。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  PANEL = 65,

  /**
   * 页面。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  PAPER_PAGE = 66,

  /**
   * 路径绘制组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  PATH = 67,

  /**
   * 路径对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  PATH2D = 68,

  /**
   * 图案密码锁组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  PATTERN_LOCK = 69,

  /**
   * 选择器。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  PICKER = 70,

  /**
   * 选择器视图。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  PICKER_VIEW = 71,

  /**
   * 新增插件组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  PLUGIN_COMPONENT = 72,

  /**
   * 多边形绘制组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  POLYGON = 73,

  /**
   * 折线绘制组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  POLYLINE = 74,

  /**
   * 显示特定样式气泡。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  POPUP = 75,

  /**
   * 进度条组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  PROGRESS = 76,

  /**
   * 二维码。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  QRCODE = 77,

  /**
   * 单选框。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  RADIO = 78,

  /**
   * 提供在给定范围内选择评分的组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  RATING = 79,

  /**
   * 矩形绘制组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  RECT = 80,

  /**
   * 下拉刷新容器组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  REFRESH = 81,

  /**
   * 相对布局组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  RELATIVE_CONTAINER = 82,

  /**
   * 远程控制窗口组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  REMOTE_WINDOW = 83,

  /**
   * 支持图文混排和文本交互式编辑的组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  RICH_EDITOR = 84,

  /**
   * 富文本组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  RICH_TEXT = 85,

  /**
   * 分页。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  ROLE_PAGER = 86,

  /**
   * 沿水平方向布局容器。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  ROW = 87,

  /**
   * 将子组件横向布局，并在每个子组件之间插入一根纵向的分割线。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  ROW_SPLIT = 88,

  /**
   * 可滚动的容器组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  SCROLL = 89,

  /**
   * 滚动条。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  SCROLL_BAR = 90,

  /**
   * 搜索框组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  SEARCH = 91,

  /**
   * 搜索框。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  SEARCH_FIELD = 92,

  /**
   * 下拉选择菜单组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  SELECT = 93,

  /**
   * 绘制组件的父组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  SHAPE = 94,

  /**
   * 提供侧边栏可以显示和隐藏的侧边栏容器。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  SIDEBAR_CONTAINER = 95,

  /**
   * 滑动条组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  SLIDER = 96,

  /**
   * 用于显示行内文本的组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  SPAN = 97,

  /**
   * 堆叠容器。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  STACK = 98,

  /**
   * 步骤导航器组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  STEPPER = 99,

  /**
   * 用作Stepper组件的页面子组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  STEPPER_ITEM = 100,

  /**
   * 滑块视图容器。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  SWIPER = 101,

  /**
   * 定义 Swiper 组件的导航指示器。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  SWIPER_INDICATOR = 102,

  /**
   * 开关。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  SWITCH = 103,

  /**
   * 显示图标小符号的组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  SYMBOL_GLYPH = 104,

  /**
   * 仅在Tabs中使用，对应一个切换页签的内容视图。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  TAB_CONTENT = 105,

  /**
   * 页签栏。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  TAB_BAR = 106,

  /**
   * 通过页签进行内容视图切换的容器组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  TABS = 107,

  /**
   * 文本。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  TEXT = 108,

  /**
   * 文本时钟组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  TEXT_CLOCK = 109,

  /**
   * 文本输入。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  TEXT_ENTRY = 110,

  /**
   * 输入框组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  TEXT_INPUT = 111,

  /**
   * 文本类滑动选择器组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  TEXT_PICKER = 112,

  /**
   * 通过文本显示计时信息并控制其计时器状态的组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  TEXT_TIMER = 113,

  /**
   * 输入区域组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  TEXT_AREA = 114,

  /**
   * 文本框。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  TEXT_FIELD = 115,

  /**
   * 时间选择组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  TIME_PICKER = 116,

  /**
   * 标题栏。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  TITLE_BAR = 117,

  /**
   * 状态组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  TOGGLER = 118,

  /**
   * 用户界面扩展组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  UI_EXTENSION_COMPONENT = 119,

  /**
   * 用于播放视频文件并控制其播放状态的组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  VIDEO = 120,

  /**
   * 瀑布流容器。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  WATER_FLOW = 121,

  /**
   * 加载网页组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  WEB = 122,

  /**
   * 自定义渲染。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  XCOMPONENT = 123,

  /**
   * NULL。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  ROLE_NONE = 124
}

/**
 * 定义onAccessibilityFocus中使用的回调类型。
 *
 * @typedef {function} AccessibilityFocusCallback
 * @param { boolean } isFocus - 用于表示组件是否获焦。<br>true：当前组件获焦。<br>false：当前组件失焦。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 18 dynamic
 */
declare type AccessibilityFocusCallback = (isFocus: boolean) => void;

/**
 * 定义组件当前触发的无障碍控制操作类型。
 *
 * @enum { number }
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 20 dynamic
 */
declare enum AccessibilityAction {

  /**
   * 未定义的操作类型
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 20 dynamic
   */
  UNDEFINED_ACTION = 0,

  /**
   * 辅助功能单击操作
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 20 dynamic
   */
  ACCESSIBILITY_CLICK = 1
}

/**
 * 定义AccessibilityActionInterceptCallback的无障碍控制操作拦截结果。
 *
 * @enum { number }
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 20 dynamic
 */
declare enum AccessibilityActionInterceptResult {

  /**
   * 拦截无障碍Action
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 20 dynamic
   */
  ACTION_INTERCEPT = 0,

  /**
   * continue action动作
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 20 dynamic
   */
  ACTION_CONTINUE = 1,

  /**
   * 需要冒泡向上透传的类型枚举
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 20 dynamic
   */
  ACTION_RISE = 2
}

/**
 * 定义onAccessibilityActionIntercept中使用的回调类型。
 *
 * @typedef { function } AccessibilityActionInterceptCallback
 * @param { AccessibilityAction } action - 当前触发的无障碍控制操作类型。
 * @returns { AccessibilityActionInterceptResult } 无障碍控制操作拦截结果，用于决定是否拦截当前组件的无障碍控制操作及后续处理方式。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 20 dynamic
 */
declare type AccessibilityActionInterceptCallback = (action: AccessibilityAction) => AccessibilityActionInterceptResult;

/**
 * 动画中定义onFinish回调的类型。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare enum FinishCallbackType {
  /**
   * 当整个动画结束并被移除时，将触发回调。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  REMOVED = 0,
  /**
   * 当动画在逻辑上已经完成但可能仍处于长尾状态时触发回调。即动画的主要运动逻辑已完成时触发onFinish回调，但动画可能仍有长尾效果（如弹簧曲线的余震衰减）继续运行，此回调在逻辑完成时即触发，而非等待长尾效果完全消失。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  LOGICALLY = 1
}

/**
 * 事件派发策略。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare enum TouchTestStrategy {

  /**
   * 自定义分发不产生影响，系统按当前节点命中状态分发事件。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  DEFAULT = 0,

  /**
   * 应用指定分发事件到某个子节点，其他兄弟节点是否分发事件交由系统决定。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  FORWARD_COMPETITION = 1,

  /**
   * 应用指定分发事件到某个子节点，系统不再分发事件到其他兄弟节点。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  FORWARD = 2
}

/**
 * 动画效果相关参数。
 * 
 * > **PlayMode说明：**
 * >
 * > - PlayMode推荐使用PlayMode.Normal和PlayMode.Alternate，此场景下动画的第一轮是正向播放的。如使用PlayMode.Reverse和PlayMode.AlternateReverse，则动画
 * > 的第一轮是逆向播放的，在动画刚开始时会跳变到终止状态，然后逆向播放动画。
 * >
 * > - 使用PlayMode.Alternate或PlayMode.AlternateReverse时，开发者应保证动画最终状态和状态变量的取值一致，即应保证动画的最后一轮是正向播放的。使用PlayMode.Alternate时，
 * > iterations应为奇数，否则动画最终状态和状态变量的取值可能不一致。使用PlayMode.AlternateReverse时，iterations应为偶数，否则动画最终状态和状态变量的取值可能不一致。
 * >
 * > - 不推荐使用PlayMode.Reverse，此场景下不仅会导致动画刚开始就跳变到终止状态，也会导致动画最终状态和状态变量的取值不同。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 7 dynamic
 */
declare interface AnimateParam {
  /**
   * 动画持续时间，单位为ms（毫秒）。
   * 
   * 取值范围：[0, +∞)
   * 
   * 默认值：1000
   * 
   * **说明**：1. API版本26.0.0之前，在ArkTS卡片上最大动画持续时间为1000毫秒，若超出则固定为1000毫秒。从API版本26.0.0开始，在ArkTS卡片上最大动画持续时间调整为2000毫秒。
   * 
   * 2. 可以通过在持续时间为0的动画闭包函数中改变属性，以实现停止该属性动画的效果。
   * 3. 设置小于0的值时按0处理。
   * 4. 设置浮点类型的值时，截断取整。例如，设置值为1.2，按照1处理。
   * 5. curve配置[springMotion]{@link @ohos.curves:curves.springMotion}、[responsiveSpringMotion]{@link @ohos.curves:curves.responsiveSpringMotion}、[interpolatingSpring]{@link @ohos.curves:curves.interpolatingSpring}曲线时，duration不生效，动画持续时间由弹簧曲线自身的物理参数（mass、stiffness、damping等）决定。
   *
   * @default 1000
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  duration?: number;
  /**
   * 动画播放速度，值越大动画播放越快，值越小播放越慢，为0时无动画效果。
   * 
   * 当设置为+∞时，动画会在当前帧结束，动画结束回调会立即执行。
   * 
   * 默认值：1.0
   * 
   * 取值范围：[0, +∞)
   * 
   * **说明**：当设置小于0的值时按1处理。
   *
   * @default 1.0
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  tempo?: number;
  /**
   * 动画曲线。
   * 
   * 推荐以Curve或ICurve形式指定。
   * 
   * 当类型为string时，为动画插值曲线，仅支持以下可选值：
   * 
   * "linear"：动画线性变化。
   * 
   * "ease"：动画开始和结束时的速度较慢，cubic-bezier(0.25, 0.1, 0.25, 1.0)。
   * 
   * "ease-in"：动画播放速度先慢后快，cubic-bezier(0.42, 0.0, 1.0, 1.0)。
   * 
   * "ease-out"：动画播放速度先快后慢，cubic-bezier(0.0, 0.0, 0.58, 1.0)。
   * 
   * "ease-in-out"：动画播放速度先加速后减速，cubic-bezier(0.42, 0.0, 0.58, 1.0)。
   * 
   * "fast-out-slow-in"：标准曲线，cubic-bezier(0.4, 0.0, 0.2, 1.0)。
   * 
   * "linear-out-slow-in"：减速曲线，cubic-bezier(0.0, 0.0, 0.2, 1.0)。
   * 
   * "fast-out-linear-in"：加速曲线，cubic-bezier(0.4, 0.0, 1.0, 1.0)。
   * 
   * "friction"：阻尼曲线，cubic-bezier(0.2, 0.0, 0.2, 1.0)。
   * 
   * "extreme-deceleration"：急缓曲线，cubic-bezier(0.0, 0.0, 0.0, 1.0)。
   * 
   * "rhythm"：节奏曲线，cubic-bezier(0.7, 0.0, 0.2, 1.0)。
   * 
   * "sharp"：锐利曲线，cubic-bezier(0.33, 0.0, 0.67, 1.0)。
   * 
   * "smooth"：平滑曲线，cubic-bezier(0.4, 0.0, 0.4, 1.0)。
   * 
   * "cubic-bezier(x1, y1, x2, y2)"：三次贝塞尔曲线，x1、x2的值必须处于0-1之间。例如"cubic-bezier(0.42, 0.0, 0.58, 1.0)"。
   * 
   * "steps(number,step-position)"：阶梯曲线，number必须设置，为正整数，step-position参数可选，支持设置start或end，默认值为end。例如"steps(3,start)"。
   * 
   * "interpolating-spring(velocity,mass,stiffness,damping)"：具体参数含义参考插值弹簧曲线
   * [curves.interpolatingSpring]{@link @ohos.curves:curves.interpolatingSpring}。
   * 
   * "responsive-spring-motion(response,dampingFraction,overlapDuration)"：具体参数含义参考弹性跟手动画曲线
   * [curves.responsiveSpringMotion]{@link @ohos.curves:curves.responsiveSpringMotion}。
   * 
   * "spring(velocity,mass,stiffness,damping)"：具体参数含义参考弹簧曲线[curves.springCurve]{@link @ohos.curves:curves.springCurve}。
   * 
   * "spring-motion(response,dampingFraction,overlapDuration)"：具体参数含义参考弹性动画曲线
   * [curves.springMotion]{@link @ohos.curves:curves.springMotion}。
   * 
   * 默认值：Curve.EaseInOut
   * 
   * **说明：** 当curve传入的string值不在上述可选值范围内时，使用默认值Curve.EaseInOut。当curve配置为弹簧类曲线（interpolating-spring、responsive-spring-
   * motion、spring-motion）时，duration参数不生效。
   *
   * @type { ?(Curve | string) } [since 7 - 8]
   * @type { ?(Curve | string | ICurve) } [since 9]
   * @default Curve.EaseInOut
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  curve?: Curve | string | ICurve;

  /**
   * 动画延迟播放时间，单位为ms（毫秒），默认不延迟播放。
   * 
   * 默认值：0
   * 
   * 取值范围：(-∞, +∞)
   * 
   * **说明**：1.delay>=0为延迟播放，delay<0表示提前播放。对于delay<0的情况：当delay的绝对值小于实际动画时长，动画将在开始后第一帧直接运动到delay绝对值的时刻的状态；当delay的绝对值大于等于实际
   * 动画时长，动画将在开始后第一帧直接运动到终点状态。其中实际动画时长等于单次动画时长乘以动画播放次数，同时受tempo（播放速度）影响。
   * 
   * 2. 设置浮点类型的值时，截断取整。例如，设置值为1.2，按照1处理。
   *
   * @default 0
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  delay?: number;

  /**
   * 动画播放次数。默认播放一次，设置为-1时表示无限次播放。设置为0时表示无动画效果。使用PlayMode.Alternate时iterations应为奇数，使用PlayMode.AlternateReverse时iterations
   * 应为偶数，以保证动画最终状态和状态变量的取值一致，详见PlayMode说明。
   * 
   * 默认值：1 
   * 
   * 取值范围：[-1, +∞)
   * 
   * **说明**：设置浮点类型的值时，截断取整。例如，设置值为1.2，按照1处理。
   *
   * @default 1
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  iterations?: number;

  /**
   * 动画播放模式。各模式完整行为说明：PlayMode.Normal每轮正向播放，播放完成后从头开始重复；PlayMode.Alternate正逆交替播放，第一轮正向，第二轮逆向，依次交替；PlayMode.Reverse每轮逆向播
   * 放，动画开始时跳变到终止状态后逆向播放；PlayMode.AlternateReverse逆正交替播放，第一轮逆向（动画开始时跳变到终止状态），第二轮正向，依次交替。
   * 
   * 默认值：PlayMode.Normal
   * 
   * 相关使用约束请参考PlayMode说明。
   *
   * @default PlayMode.Normal
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  playMode?: PlayMode;

  /**
   * 动画播放完成回调，回调触发时机受finishCallbackType参数影响，详见finishCallbackType说明。UIAbility从前台切换至后台时会立即结束仍在步进中的有限循环动画，触发播放完成回调。
   * 
   * 在系统设置的开发者选项中关闭过渡动画，以及tempo设置为+∞时，动画播放完成回调会立即执行。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  onFinish?: () => void;

  /**
   * 在动画中定义onFinish回调的类型，需先设置onFinish回调，此参数才有效。
   * 
   * 默认值：FinishCallbackType.REMOVED
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  finishCallbackType?: FinishCallbackType;

  /**
   * 设置动画的期望帧率。相关使用约束请参考ExpectedFrameRateRange说明。设置为0时，期望帧率将跟随应用的帧率；超出取值范围时自动修正为边界值。未设置时，动画将按应用默认帧率运行。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  expectedFrameRateRange?: ExpectedFrameRateRange;
}

/**
 * 曲线对象。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @form
 * @atomicservice [since 11]
 * @since 9 dynamic
 */
interface ICurve {
  /**
   * 插值曲线的插值计算函数，可以通过传入的归一化时间参数返回当前的插值。对于springMotion、responsiveSpringMotion、interpolatingSpring等物理曲线，时间不能归一化，调用interpolate函数无法获得有效插值。
   *
   * @param { number } fraction - 当前的归一化时间参数。
   *     <br>取值范围：[0,1]
   *     <br>**说明：** 
   *     <br>设置的值小于0时，按0处理；设置的值大于1时，按1处理。
   * @returns { number } 返回归一化时间点对应的曲线插值。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  interpolate(fraction : number) : number;
}

/**
 * 路径动画的运动路径参数选项。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 7 dynamic
 */
declare interface MotionPathOptions {
  /**
   * 位移动画的运动路径，使用[svg路径字符串]{@link PathOptions#commands}。path中支持使用
   * start和end进行起点和终点的替代，如：'Mstart.x start.y L50 50 Lend.x end.y Z'，更多说明请参考
   * [绘制路径](docroot://ui/ui-js-components-svg-path.md)。
   * 
   * 设置为空字符串时相当于不设置路径动画，传入不符合SVG路径规范的字符串时路径动画不生效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  path: string;

  /**
   * 运动路径的起点位置比例。
   * 
   * 默认值：0.0
   * 
   * 取值范围：[0.0, 1.0]
   * 
   * 设置小于0.0或大于1.0的值时，按默认值0.0处理。
   * 
   * from的处理值会约束to的取值，需满足to值 >= from的处理值。当from等于to时（无论是开发者主动设置还是因超出范围被修正），组件在路径上不产生位移。
   *
   * @default 0.0
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  from?: number;

  /**
   * 运动路径的终止位置比例。
   * 
   * 取值原则：数值表示路径上的比例位置，0.0为路径起点，1.0为路径终点，中间值为路径上的对应比例位置。
   * 
   * 默认值：1.0
   * 
   * 取值范围：[0.0, 1.0]
   * 
   * 设置小于0.0或大于1.0的值时，按默认值1.0处理，且满足to值 >= 异常值处理后的from值。当处理后的to值小于异常值处理后的from值时，to值会被修正为等于异常值处理后的from值，即to被向上修正至与from相同。当
   * from等于to时（无论是开发者主动设置还是因超出范围被修正），组件在路径上不产生位移。
   *
   * @default 1.0
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  to?: number;

  /**
   * 是否跟随路径进行旋转。true代表组件沿运动方向自动旋转（旋转角度由路径切线方向决定），false代表不跟随路径进行旋转。
   * 
   * 默认值：false
   *
   * @default false
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  rotatable?: boolean;
}

/**
 * 共享元素转场动效参数。
 * 
 * > **说明：**
 * >
 * > type为SharedTransitionEffectType.Exchange时motionPath才会生效。
 * >
 * > type为SharedTransitionEffectType.Exchange时，效果为对匹配的共享元素产生位置、大小的过渡（可通过配置组件的border观察），不支持组件绘制内容的过渡效果（可通过为共享元素组件配置border
 * > 属性来观察位置和大小变化的过渡范围）。例如，Text组件在两个页面上使用不同的fontSize属性值，即绘制内容有大小差异，在sharedTransition动画结束后的最后一帧，Text的fontSize效果会突变为跳转目标页
 * > fontSize的效果。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 7 dynamic
 */
declare interface sharedTransitionOptions {
  /**
   * 描述共享元素转场动效播放时长。
   * 
   * 默认值：1000 
   * 
   * 单位：毫秒
   * 
   * 取值范围：[0, +∞)
   *
   * @default 1000
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  duration?: number;

  /**
   * 动画曲线。
   * 
   * 推荐以Curve或ICurve形式指定。
   * 
   * 当类型为string时，为动画插值曲线，取值参考
   * [AnimateParam]{@link AnimateParam}的curve参数。
   * 
   * 默认值：Curve.Linear
   *
   * @default Curve.Linear
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  curve?: Curve | string | ICurve;

  /**
   * 延迟播放时间。
   * 
   * 取值范围：[0, +∞)
   * 
   * 默认值：0 
   * 
   * 单位：毫秒
   *
   * @default 0
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  delay?: number;

  /**
   * 运动路径信息，用于定义共享元素转场时的运动轨迹。不设置时不启用运动路径效果。仅在type为SharedTransitionEffectType.Exchange时生效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  motionPath?: MotionPathOptions;

  /**
   * 设置共享元素在转场动画期间的Z轴堆叠顺序。
   * 
   * 取值范围：(-∞, +∞)
   * 
   * 默认值：0
   * 
   * 数值越大，该共享元素在转场过程中越靠前（显示在上层），越不容易被其他共享元素遮挡。此zIndex仅在共享元素转场动画期间生效，控制共享元素相对于其他同时参与转场的共享元素在Z轴上的堆叠顺序，不参与页面内普通组件的静态布局层级控制（
   * 页面内组件的静态布局层级由组件通用属性[zIndex]{@link CommonMethod#zIndex}控制）。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  zIndex?: number;

  /**
   * 动画类型，决定共享元素转场时的过渡方式。Exchange类型产生位置、大小的过渡动画（不支持内容过渡效果），其他类型详见
   * [SharedTransitionEffectType]{@link SharedTransitionEffectType}。
   * 
   * 默认值：SharedTransitionEffectType.Exchange
   *
   * @default SharedTransitionEffectType.Exchange
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  type?: SharedTransitionEffectType;
}

/**
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare interface GeometryTransitionOptions {
  /**
   * 仅用于if范式下标记始终在组件树上的组件是否跟随共享元素转场。if范式是指在build()方法中使用if条件语句控制组件显隐的声明式UI开发模式。true表示跟随共享元素转场，false表示不跟随共享元素转场。
   * 
   * 默认值：false
   *
   * @default false
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  follow?: boolean;
  /**
   * 决定共享元素动画过程中in/out组件在组件树上层级位置的移动策略，默认值：TransitionHierarchyStrategy.ADAPTIVE。
   * 
   * 实际影响绑定的in/out组件相对其他组件的前后重叠关系，常规情况下慎重修改。
   * 
   * 建议在发现共享元素动画过程中出现组件前后重叠关系错误时需要调整再设置此参数。
   * 
   * **系统接口：** 此接口为系统接口。
   *
   * @default TransitionHierarchyStrategy.ADAPTIVE
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @atomicservice [since 12 - 12]
   * @since 12 dynamic
   */
  hierarchyStrategy?: TransitionHierarchyStrategy;
}

/**
 * 线性渐变的参数。
 * 
 * > **说明：**
 * >
 * > 为规范匿名对象的定义，API 18版本修改了此处的元素定义。其中，保留了历史匿名对象的起始版本信息，会出现外层元素@since版本号高于内层元素版本号的情况，但这不影响接口的使用。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 18 dynamic
 */
declare interface LinearGradientOptions {
  /**
   * 线性渐变的角度，number类型时单位为度（°）。角度为0度时渐变方向从下往上，顺时针旋转为正向角度。
   * 
   * 取值范围：(-∞,+∞)，设置的值大于0时，按顺时针方向，小于0时，按逆时针方向。
   * 
   * 默认值：180
   * 
   * 角度为字符串时，合法的取值为数字（默认单位为度，即deg）或数字后带"deg"（度）、"rad"（弧度）、"grad"（梯度）、"turn"（圈）单位，例如："90"、 "90deg"、"1.57rad"。传入非法格式的字符串时，
   * 按默认值180处理。
   *
   * @default 180 [since 18]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  angle?: number | string;

  /**
   * 线性渐变的方向，设置angle为非undefined后，direction不生效。设置为GradientDirection.None时，按默认方向渐变。默认值：GradientDirection.Bottom。
   *
   * @default GradientDirection.Bottom [since 18]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  direction?: GradientDirection;

  /**
   * 指定渐变色和其对应的百分比位置的数组，设置不符合ResourceColor格式要求的颜色值时，该颜色项直接跳过不生效。设置metricsColors时此参数失效。ResourceColor表示颜色，number表示该颜色所处的位
   * 置，取值范围为[0, 1.0]，设置的值小于0时，按0处理，设置的值大于1.0时，按1.0处理。0表示需要设置渐变色的开始处，1.0表示渐变色的结束处。为了实现多个颜色渐变效果，多个数组中的number类型参数应递增设置。如果后一
   * 个数组中的number类型参数小于前一个数组的number类型参数，将按照等于前一个数组number值处理。
   * 
   * 默认值：[]，无渐变效果。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  colors: Array<[ResourceColor, number]>;

  /**
   * 设置渐变颜色是否在组件范围内循环重复填充。
   * 
   * 默认值：false。
   * 
   * true：渐变效果在组件范围内循环重复。
   * 
   * false：渐变效果仅在指定范围内显示一次。
   *
   * @default false [since 18]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  repeating?: boolean;
}

/**
 * 角度渐变参数。
 * 
 * > **说明：**
 * >
 * > 为规范匿名对象的定义，API 18版本修改了此处的元素定义。其中，保留了历史匿名对象的起始版本信息，会出现外层元素@since版本号高于内层元素版本号的情况，但这不影响接口的使用。
 * > > **说明：**
 * >
 * > metricsColors参数的约束：
 * >
 * > [ColorMetrics]{@link @ohos.arkui.node:ColorMetrics}表示填充的颜色，可以使用
 * > [colorWithSpace]{@link @ohos.arkui.node:ColorMetrics.colorWithSpace}方法构造指定色域属性的颜色。number表示指定颜色所处的位置，取值范围为
 * > [0, 1.0]，设置的值小于0时，按0处理，设置的值大于1.0时，按1.0处理。0表示当前组件渐变区域的开始处，1.0表示渐变区域的结束处。为了实现多个颜色渐变效果，多个数组中的number类型参数应递增设置。如果后一个数组中的
 * > number类型参数小于前一个数组的number类型参数，将按照等于前一个数组number值处理。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 18 dynamic
 */
declare interface SweepGradientOptions {
  /**
   * 为角度渐变的中心点，即相对于当前组件左上角的坐标，number类型时单位为vp。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  center: [Length, Length];

  /**
   * 角度渐变的起点。未设置start时，默认值为0，即起始角度为0度。
   * 
   * 角度为字符串时，合法的取值为数字（默认单位为度，即deg）或数字后带"deg"（度）、"rad"（弧度）、"grad"（梯度）、"turn"（圈）单位。例如："90"、 "90deg"、"1.57rad"。传入非法格式的字符串时，
   * 按默认值0处理。取值有0到360度的限制，转换为度的单位之后，值在0到360度之间，设置为小于0度的值时，按值为0度处理，设置为大于360度的值时，按值为360度处理。
   *
   * @default 0 [since 18]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  start?: number | string;

  /**
   * 角度渐变的终点。取值范围：[0, 360]。转换为度的单位之后，设置为小于0度的值时，按值为0度处理，设置为大于360度的值时，按值为360度处理。默认值：0。
   * 
   * 角度为字符串时，合法的取值为数字（默认单位为度，即deg）或数字后带"deg"（度）、"rad"（弧度）、"grad"（梯度）、"turn"（圈）单位。例如："90"、 "90deg"、"1.57rad"。传入非法格式的字符串时，
   * 按默认值0处理。
   *
   * @default 0 [since 18]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  end?: number | string;

  /**
   * 角度渐变的旋转角度。未设置rotation时，默认值为0，即不旋转。
   * 
   * 角度为字符串时，合法的取值为数字或数字后带"deg"（度）、"rad"（弧度）、"grad"（梯度）、"turn"（圈）单位。例如："90"、 "90deg"、"1.57rad"。传入非法格式的字符串时，按默认值0处理。取值有0到
   * 360度的限制，转换为度的单位之后，值在0到360度之间，设置为小于0度的值时，按值为0度处理，设置为大于360度的值时，按值为360度处理。
   *
   * @default 0 [since 18]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  rotation?: number | string;

  /**
   * 指定渐变色和其对应的百分比位置的数组，设置不符合ResourceColor格式要求的颜色值时，该颜色项直接跳过不生效。设置metricsColors时此参数失效。ResourceColor表示颜色。number表示该颜色所处的位
   * 置，取值范围为[0, 1.0]，设置的值小于0时，按0处理，设置的值大于1.0时，按1.0处理。0表示需要设置渐变色的开始处，1.0表示渐变色的结束处。为了实现多个颜色渐变效果，多个数组中的number类型参数应递增设置。如果后一
   * 个数组中的number类型参数小于前一个数组的number类型参数，将按照等于前一个数组number值处理。
   * 
   * 默认值：[]，无渐变效果。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  colors: Array<[ResourceColor, number]>;

  /**
   * 设置渐变颜色是否在组件范围内循环重复填充。
   * 
   * 默认值：false。
   * 
   * true：渐变效果在组件范围内循环重复。
   * 
   * false：渐变效果仅在指定范围内显示一次。
   *
   * @default false [since 18]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  repeating?: boolean;

  /**
   * 指定渐变颜色和其对应的百分比位置的数组，设置非法颜色直接跳过。当需要使用广色域（如P3色域）颜色时，应使用metricsColors代替colors。设置metricsColors时colors失效。每个渐变
   * ColorMetrics的色域属性应当统一，设置不同色域属性则认为非法。使用广色域（如DISPLAY_P3）时，需先通过setColorSpace接口将当前窗口设置为广色域。默认不设置，不设置时使用colors参数。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  metricsColors?: Array<[ColorMetrics, number]>;
}

/**
 * 径向渐变参数。
 * 
 * > **说明：**
 * >
 * > 为规范匿名对象的定义，API 18版本修改了此处的元素定义。其中，保留了历史匿名对象的起始版本信息，会出现外层元素@since版本号高于内层元素版本号的情况，但这不影响接口的使用。
 * > > **说明：**
 * >
 * > colors参数的约束：
 * >
 * > [ResourceColor]{@link ResourceColor}表示填充的颜色，number表示指定颜色所处的位置，取值范围为[0,1.0]，设置的值小于0时，按0处理，设置的值大于1.0时，按1.0处理。0表示当前组件渐
 * > 变区域的开始处，1.0表示渐变区域的结尾处。为了实现多个颜色渐变效果，多个数组中的number类型参数应递增设置，如果后一个数组中的number类型参数小于前一个数组的number类型参数，将按照等于前一个数组number值处理。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 18 dynamic
 */
declare interface RadialGradientOptions {
  /**
   * 径向渐变的中心点，即相对于当前组件左上角的坐标，number类型时单位为vp。第一个元素为x坐标，第二个元素为y坐标。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  center: [Length, Length];

  /**
   * 径向渐变的半径，number类型时单位为vp。
   * 
   * 取值范围：[0,+∞)。设置的值小于0时，按值为0处理。设置的值为undefined时，系统将根据组件尺寸自动计算渐变半径。
   *
   * @type { number | string } [since 7 - 17]
   * @type { Length } [since 18]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  radius: Length;

  /**
   * 指定渐变色和其对应的百分比位置的数组，设置非法颜色直接跳过。ResourceColor表示颜色，number表示该颜色所处的位置，取值范围为[0, 1.0]，设置的值小于0时，按0处理，设置的值大于1.0时，按1.0处理。0表示需
   * 要设置渐变色的开始处，1.0表示渐变色的结束处。为了实现多个颜色渐变效果，多个数组中的number类型参数应递增设置。如果后一个数组中的number类型参数小于前一个数组的number类型参数，将按照等于前一个数组number值处
   * 理。
   * 
   * 默认值：[]，无渐变效果。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  colors: Array<[ResourceColor, number]>;

  /**
   * 设置渐变颜色是否在组件范围内循环重复填充。
   * 
   * 默认值：false。
   * 
   * true：渐变效果在组件范围内循环重复。
   * 
   * false：渐变效果仅在指定范围内显示一次。
   *
   * @default false [since 18]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  repeating?: boolean;
}

/**
 * 共享元素动画过程中in/out组件层级位置移动策略枚举。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @systemapi
 * @stagemodelonly
 * @atomicservice [since 12 - 12]
 * @since 12 dynamic
 */
declare enum TransitionHierarchyStrategy {
  /**
   * 无层级提拉，in/out组件保持原来的层级位置，受父组件scale、position影响。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @atomicservice [since 12 - 12]
   * @since 12 dynamic
   */
  NONE = 0,

  /**
   * 有层级提拉，in/out组件中相对低层级的组件被提拉至组件树上in/out组件相对高层级的位置上。
   * 
   * 此模式还会导致被提拉的组件与父组件解绑，不受父组件scale、position影响。
   * 
   * 例如in组件层级高于out组件，开启层级提拉后会在动画过程中将out组件从自己的父组件处解耦，并提拉至in组件的层级位置处，in组件层级位置不变。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @atomicservice [since 12 - 12]
   * @since 12 dynamic
   */
  ADAPTIVE = 1
}

/**
 * 定义平移选项。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 7 dynamic
 */
declare interface TranslateOptions {
  /**
   * x轴的平移距离。
   * 
   * 类型为number时，单位为vp，取值范围为(-∞, +∞)。
   * 
   * 默认值：0
   * 
   * 类型为string时，形式参考[Length]{@link Length}的string类型。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  x?: number | string;

  /**
   * y轴的平移距离。
   * 
   * 类型为number时，单位为vp，取值范围为(-∞, +∞)。
   * 
   * 默认值：0
   * 
   * 类型为string时，形式参考[Length]{@link Length}的string类型。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  y?: number | string;

  /**
   * z轴的平移距离。z轴方向移动时由于观察点位置不变，z的值接近观察点组件会有放大效果，远离则缩小。
   * 
   * 类型为number时，单位为vp，取值范围为(-∞, +∞)。
   * 
   * 默认值：0
   * 
   * 类型为string时，形式参考[Length]{@link Length}的string类型。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  z?: number | string;
}

/**
 * 定义缩放选项。
 * 
 * > **说明：**
 * >
 * > 当组件同时设置了[rotate]{@link CommonMethod#rotate(value: RotateOptions)}和
 * > [scale]{@link CommonMethod#scale(value: ScaleOptions)}属性时，centerX和centerY的取值会发生冲突，此时centerX和centerY的值以属性链中后设置的属性值为
 * > 准。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 7 dynamic
 */
declare interface ScaleOptions {
  /**
   * x轴的缩放倍数。取值范围：(-∞, +∞)。默认值：1。x=1时表示无缩放效果，x>1时以x轴方向放大，0<x<1时以x轴方向缩小，x=0时组件在x轴方向不可见，x<0时沿x轴反向并缩放。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  x?: number;

  /**
   * y轴的缩放倍数。取值范围：(-∞, +∞)。默认值：1。y=1时表示无缩放效果，y>1时以y轴方向放大，0<y<1时以y轴方向缩小，y=0时组件在y轴方向不可见，y<0时沿y轴反向并缩放。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  y?: number;

  /**
   * z轴的缩放倍数。取值范围：(-∞, +∞)。默认值：1。z=1时表示无缩放效果，z>1时以z轴方向放大，0<z<1时以z轴方向缩小，z=0时组件在z轴方向不可见，z<0时沿z轴反向并缩放。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  z?: number;

  /**
   * 变换中心点x轴坐标。表示组件变换中心点（即锚点）的x方向坐标。类型为string时，形式参考[Length]{@link Length}的string类型。取值示例：'50'、'50%'。取值范围：(-∞, +∞)。默认值：'50
   * %'。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  centerX?: number | string;

  /**
   * 变换中心点y轴坐标。表示组件变换中心点（即锚点）的y方向坐标。类型为string时，形式参考[Length]{@link Length}的string类型。取值示例：'50'、'50%'。取值范围：(-∞, +∞)。默认值：'50
   * %'。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  centerY?: number | string;
}

/**
 * 定义在相对布局组件中子组件在垂直方向上的对齐规则。
 * > **说明：**
 * >
 * > 为规范匿名对象的定义，从API version 23开始，修改了此处的元素定义。其中，保留了历史匿名对象的起始版本信息，会出现外层元素@since版本号高于内层元素版本号的情况，但这不影响接口的使用。
 *
 * @interface VerticalAlignParam
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 23 dynamic
 */
declare interface VerticalAlignParam {

  /**
   * 设置作为锚点的组件的id值。
   *
   * @type { string } anchor
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  anchor: string;

  /**
   * 设置相对于锚点组件的纵向对齐方式。
   *
   * @type { VerticalAlign }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  align: VerticalAlign;
}

/**
 * 定义在相对布局组件中子组件在水平方向上的对齐规则。
 * > **说明：**
 * >
 * > 为规范匿名对象的定义，从API version 23开始，修改了此处的元素定义。其中，保留了历史匿名对象的起始版本信息，会出现外层元素@since版本号高于内层元素版本号的情况，但这不影响接口的使用。
 * @interface HorizontalAlignParam
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 23 dynamic
 */
declare interface HorizontalAlignParam {

  /**
   * 设置作为锚点的组件的id值。
   *
   * @type { string } anchor
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  anchor: string;

  /**
   * 设置相对于锚点组件的横向对齐方式。
   *
   * @type { HorizontalAlign } align
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  align: HorizontalAlign;
}

/**
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @form
 * @atomicservice [since 11]
 * @since 9 dynamic
 */
declare interface AlignRuleOption {

  /**
   * 设置左对齐参数。<br/>
   * API version 23之前，入参类型为{ anchor: string, align: [HorizontalAlign]{@link HorizontalAlign} }。
   *
   * @type { ?object } [since 9 - 22]
   * @type { ?HorizontalAlignParam } [since 23]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  left?: HorizontalAlignParam;

  /**
   * 设置右对齐参数。<br/>
   * API version 23之前，入参类型为{ anchor: string, align: [HorizontalAlign]{@link HorizontalAlign} }。
   *
   * @type { ?object } [since 9 - 22]
   * @type { ?HorizontalAlignParam } [since 23]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  right?: HorizontalAlignParam;

  /**
   * 设置横向居中对齐方式的参数。<br/>
   * API version 23之前，入参类型为{ anchor: string, align: [HorizontalAlign]{@link HorizontalAlign} }。
   *
   * @type { ?object } [since 9 - 22]
   * @type { ?HorizontalAlignParam } [since 23]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  middle?: HorizontalAlignParam;

  /**
   * 设置顶部对齐的参数。<br/>
   * API version 23之前，入参类型为{ anchor: string, align: [VerticalAlign]{@link VerticalAlign} }。
   *
   * @type { ?object } [since 9 - 22]
   * @type { ?VerticalAlignParam } [since 23]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  top?: VerticalAlignParam;

  /**
   * 设置底部对齐的参数。<br/>
   * API version 23之前，入参类型为{ anchor: string, align: [VerticalAlign]{@link VerticalAlign} }。
   *
   * @type { ?object } [since 9 - 22]
   * @type { ?VerticalAlignParam } [since 23]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 23]
   * @form
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  bottom?: VerticalAlignParam;

  /**
   * 设置纵向居中对齐方式的参数。<br/>
   * API version 23之前，入参类型为{ anchor: string, align: [VerticalAlign]{@link VerticalAlign} }。
   *
   * @type { ?object } [since 9 - 22]
   * @type { ?VerticalAlignParam } [since 23]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  center?: VerticalAlignParam;

  /**
   * 设置组件在锚点约束下的偏移参数，其值为到左/上侧锚点的距离与锚点间总距离的比值。
   *
   * @default {horizontal:0.5,vertical:0.5}
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  bias?: Bias;
}

/**
 * @interface LocalizedHorizontalAlignParam
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface LocalizedHorizontalAlignParam {

  /**
   * 设置作为锚点的组件的id值。
   *
   * @type { string }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  anchor: string;

  /**
   * 设置相对于锚点组件的横向对齐方式。
   *
   * @type { HorizontalAlign }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  align: HorizontalAlign;
}

/**
 * @interface LocalizedVerticalAlignParam
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface LocalizedVerticalAlignParam {

  /**
   * 设置作为锚点的组件的id值。
   *
   * @type { string }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  anchor: string;

  /**
   * 设置相对于锚点组件的纵向对齐方式。
   *
   * @type { VerticalAlign }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  align: VerticalAlign;
}

/**
 * @interface LocalizedAlignRuleOptions
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface LocalizedAlignRuleOptions {

  /**
   * 设置横向对齐方式的参数，LTR模式时为左对齐，RTL模式时为右对齐。
   *
   * @type { ?LocalizedHorizontalAlignParam }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  start?: LocalizedHorizontalAlignParam;

  /**
   * 设置横向对齐方式的参数，LTR模式时为右对齐，RTL模式时为左对齐。
   *
   * @type { ?LocalizedHorizontalAlignParam }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  end?: LocalizedHorizontalAlignParam;

  /**
   * 设置横向居中对齐方式的参数。
   *
   * @type { ?LocalizedHorizontalAlignParam }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  middle?: LocalizedHorizontalAlignParam;

  /**
   * 设置纵向顶部对齐的参数。
   *
   * @type { ?LocalizedVerticalAlignParam }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  top?: LocalizedVerticalAlignParam;

  /**
   * 设置纵向底部对齐的参数。
   *
   * @type { ?LocalizedVerticalAlignParam }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  bottom?: LocalizedVerticalAlignParam;

  /**
   * 设置纵向居中对齐方式的参数。
   *
   * @type { ?LocalizedVerticalAlignParam }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  center?: LocalizedVerticalAlignParam;

  /**
   * 设置组件在锚点约束下的偏移参数，其值为到左/上侧锚点的距离与锚点间总距离的比值。
   *
   * @type { ?Bias }
   * @default {horizontal:0.5,vertical:0.5}
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  bias?: Bias;
}

/**
 * 定义链的风格，支持[attributeModifier]{@link CommonMethod#attributeModifier}()动态设置属性方法。
 *
 * >  **说明：**
 * >
 * >  使用链时，RelativeContainer会为链中的相互依赖的组件定义一个大小计算顺序，大小计算完成后再确定使用ChainStyle的位置。因此使用SPREAD或PACKED风格时，只以链头组件为锚点进行布局的非链组件A和链中其他节点有相同布局优先级，当组件A的id的字典排序靠前时，此时组件A的alignRules先于链的ChainStyle生效。
 *
 * @enum { number }
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare enum ChainStyle {

  /**
   * 组件在约束锚点间均匀分布。详细用法请参考RelativeContainer示例7（设置链）。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  SPREAD,

  /**
   * 除首尾2个子组件的其他组件在约束锚点间均匀分布。详细用法请参考RelativeContainer示例7（设置链）。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  SPREAD_INSIDE,

  /**
   * 链内子组件无间隙。详细用法请参考RelativeContainer示例7（设置链）。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  PACKED
}

/**
 * 组件旋转参数。
 * 
 * > **说明：**
 * >
 * > 当组件同时设置了[rotate]{@link CommonMethod#rotate(value: RotateOptions)}和
 * > [scale]{@link CommonMethod#scale(value: ScaleOptions)}属性时，centerX和centerY的取值会发生冲突，此时centerX和centerY的值以属性链中后设置的属性值为
 * > 准。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 7 dynamic
 */
declare interface RotateOptions {
  /**
   * 旋转轴向量x坐标。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  x?: number;

  /**
   * 旋转轴向量y坐标。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  y?: number;

  /**
   * 旋转轴向量z坐标。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  z?: number;

  /**
   * 变换中心点x轴坐标。表示组件变换中心点（即锚点）的x方向坐标。取值可为string类型，支持数字字符串和百分比字符串，如'50'，'50%'。取值范围：(-∞, +∞)。默认值：'50%'。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  centerX?: number | string;

  /**
   * 变换中心点y轴坐标。表示组件变换中心点（即锚点）的y方向坐标。类型为string时，形式参考[Length]{@link Length}的string类型。取值示例：'50'、'50%'。取值范围：(-∞, +∞)。默认值：'50
   * %'。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  centerY?: number | string;

  /**
   * z轴锚点，即3D旋转中心点的z轴分量。
   * 
   * 默认值：0
   * 
   * 单位：vp
   *
   * @default 0
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  centerZ?: number;

  /**
   * 相机放置的z轴坐标。取值范围：(-∞, +∞)。数值大小表示视距，即相机到z=0平面的距离。取值的正负决定了相机观察的方向。当perspective=0，系统会自动计算适合的相机z轴位置，计算得到的z轴位置为负数。
   * 
   * 旋转轴和旋转中心点都基于[组件坐标系](docroot://ui/arkui-glossary.md#组件坐标系)设定，组件发生位移时，坐标系不会随之移动。
   * 
   * 默认值：0
   * 
   * 单位：px
   *
   * @default 0
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  perspective?: number;

  /**
   * 旋转角度。单位为度（°）。取值为正时相对于旋转轴方向顺时针转动，取值为负时相对于旋转轴方向逆时针转动。取值可为string类型，格式为数字加角度单位后缀，如'90deg'。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  angle: number | string;
}

/**
 * 指定各轴旋转角的旋转参数选项。
 * 
 * > **说明：**
 * >
 * > 当组件同时设置了[rotate]{@link CommonMethod#rotate(value: RotateOptions)}和
 * > [scale]{@link CommonMethod#scale(value: ScaleOptions)}属性时，centerX和centerY的取值会发生冲突，此时centerX和centerY的值以属性链中后设置的属性值为
 * > 准。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 20 dynamic
 */
declare interface RotateAngleOptions {
  /**
   * X轴方向上的旋转角。单位为度（°）。取值为正时相对于旋转轴方向顺时针转动，取值为负时逆时针转动。取值可为string类型，需符合角度值格式要求（如'90deg'）。
   * 
   * 默认值：0
   * 
   * 取值范围：(-∞, +∞)
   *
   * @default 0
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 20 dynamic
   */
  angleX?: number | string;
 
  /**
   * Y轴方向上的旋转角。单位为度（°）。取值为正时相对于旋转轴方向顺时针转动，取值为负时逆时针转动。取值可为string类型，如'90deg'。
   * 
   * 默认值：0
   * 
   * 取值范围：(-∞, +∞)
   *
   * @default 0
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 20 dynamic
   */
  angleY?: number | string;
 
  /**
   * Z轴方向上的旋转角。单位为度（°）。取值为正时相对于旋转轴方向顺时针转动，取值为负时逆时针转动。取值可为string类型，如'90deg'。
   * 
   * 默认值：0
   * 
   * 取值范围：(-∞, +∞)
   *
   * @default 0
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 20 dynamic
   */
  angleZ?: number | string;
 
  /**
   * 变换中心点x轴坐标。表示组件变换中心点（即锚点）的x方向坐标。类型为string时，形式参考[Length]{@link Length}的string类型。取值示例：'50'、'50%'。
   * 
   * 单位：vp
   * 
   * 默认值：'50%'
   * 
   * 取值范围：(-∞, +∞)
   *
   * @default '50%'
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 20 dynamic
   */
  centerX?: number | string;
 
  /**
   * 变换中心点y轴坐标。表示组件变换中心点（即锚点）的y方向坐标。类型为string时，形式参考[Length]{@link Length}的string类型。取值示例：'50'、'50%'。
   * 
   * 单位：vp
   * 
   * 默认值：'50%'
   * 
   * 取值范围：(-∞, +∞)
   *
   * @default '50%'
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 20 dynamic
   */
  centerY?: number | string;
 
  /**
   * z轴锚点，即3D旋转中心点的z轴分量。
   * 
   * 默认值：0
   * 
   * 单位：vp
   * 
   * 取值范围：(-∞, +∞)
   *
   * @default 0
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 20 dynamic
   */
  centerZ?: number;
 
  /**
   * 相机放置的z轴坐标。数值大小表示视距，即相机到z=0平面的距离。取值的正负决定了相机观察的方向。当perspective=0，系统会自动计算相机z轴位置，计算得到的z轴位置为负数。
   * 
   * 旋转轴和旋转中心点都基于[组件坐标系](docroot://ui/arkui-glossary.md#组件坐标系)设定，组件发生位移时，坐标系不会随之移动。
   * 
   * 默认值：0
   * 
   * 单位：px
   * 
   * 取值范围：(-∞, +∞)
   *
   * @default 0
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 20 dynamic
   */
  perspective?: number;
}

/**
 * TransitionOptions通过指定结构体内的参数来指定转场效果。
 * 
 * > **说明：**
 * >
 * > 1. 当使用TransitionOptions类型的入参指定转场效果时，**必须**配合
 * > [animateTo]{@link UIContext#animateTo}使用才有动画效果，动效时长、曲线、延时跟随
 * > animateTo中的配置。
 * >
 * > 2. 当使用TransitionOptions作为入参，且不指定除type外的任何参数时，此时相当于指定了透明度的转场效果。例如，指定{type: TransitionType.Insert}相当于指定了{type: 
 * > TransitionType.Insert, opacity: 0}的转场效果。而指定了具体效果时，则不会添加默认的透明度转场效果。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @since 7 dynamiconly
 * @deprecated since 10
 * @useinstead TransitionEffect
 */
declare interface TransitionOptions {
  /**
   * 指定该转场效果生效的场景。
   * 
   * 默认值：TransitionType.All
   * 
   * **说明：**
   * 
   * 不指定type时默认为TransitionType.All，即插入删除都生效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @since 7 dynamiconly
   * @deprecated since 10
   * @useinstead TransitionEffect
   */
  type?: TransitionType;
  /**
   * 设置组件转场时的透明度效果，为插入时起点和删除时终点的值。当需要实现淡入淡出过渡效果时设置此属性；未设置时，若同时未设置其他转场效果，默认产生透明度转场效果（相当于opacity为0），若已设置其他转场效果，则不产生透明度转场效
   * 果。
   * 
   * 取值范围： [0, 1]
   * 
   * **说明：** 
   * 
   * 设置小于0的非法值时，按0处理；设置大于1的非法值时，按1处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @since 7 dynamiconly
   * @deprecated since 10
   * @useinstead TransitionEffect#opacity
   */
  opacity?: number;
  /**
   * 设置组件转场时的平移效果，为插入时起点和删除时终点的值。
   * 
   * -x：横向的平移距离。
   * 
   * -y：纵向的平移距离。
   * 
   * -z：深度方向的平移距离。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @since 7 dynamiconly
   * @deprecated since 10
   * @useinstead TransitionEffect#translate
   */
  translate?: TranslateOptions;
  /**
   * 设置组件转场时的缩放效果，为插入时起点和删除时终点的值。设置的缩放值在组件当前的scale属性上进行乘法叠加，如组件当前scale值为0.8，当转场缩放值设置为0.5时，组件入场动画的缩放值将从0.8×0.5=0.4开始执行。
   * 
   * -x：横向放大倍数（或缩小比例）。
   * 
   * -y：纵向放大倍数（或缩小比例）。
   * 
   * -z：当前为二维显示，该参数无效。
   * 
   * - centerX、centerY指缩放中心点，centerX和centerY默认值是"50%"，即默认以组件的中心点为缩放中心点。
   * 
   * - 中心点为(0, 0)代表组件的左上角。
   * 
   * **说明：** 
   * 
   * 设置centerX、centerY为非法字符串时（例如，"illegalString"），默认值为"0"。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @since 7 dynamiconly
   * @deprecated since 10
   * @useinstead TransitionEffect#scale
   */
  scale?: ScaleOptions;
  /**
   * 设置组件转场时的旋转效果，为插入时起点和删除时终点的值。
   * 
   * -x：横向的旋转向量分量。
   * 
   * -y：纵向的旋转向量分量。
   * 
   * -z：竖向的旋转向量分量。
   * 
   * - centerX、centerY指旋转中心点，centerX和centerY默认值是"50%"，即默认以组件的中心点为旋转中心点。字符串格式支持百分比（如"50%"）。
   * 
   * - 中心点为(0, 0)代表组件的左上角。
   * 
   * - 设置centerX、centerY为非法字符串时（例如，"illegalString"），默认值为"0"。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @since 7 dynamiconly
   * @deprecated since 10
   * @useinstead TransitionEffect#rotate
   */
  rotate?: RotateOptions;
}

/**
 * 转场边缘类型。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare enum TransitionEdge {
  /**
   * 窗口的上边缘。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  TOP = 0,

  /**
   * 窗口的下边缘。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  BOTTOM = 1,

  /**
   * 窗口的起始边缘，LTR时为左边缘，RTL时为右边缘。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  START = 2,

  /**
   * 窗口的终止边缘，LTR时为右边缘，RTL时为左边缘。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  END = 3
}

/**
 * 定义所有转场效果。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare type TransitionEffects = {
  identity: undefined;
  opacity: number;
  slideSwitch: undefined;
  move: TransitionEdge;
  translate: TranslateOptions;
  rotate: RotateOptions;
  scale: ScaleOptions;
  asymmetric: {
    appear: TransitionEffect;
    disappear: TransitionEffect;
  };
}

/**
 * DrawModifier可设置遮罩层（drawOverlay<sup>23+</sup>）、前景（drawForeground<sup>20+</sup>）、内容前景（drawFront）、内容（drawContent）和内容背景（drawBehind）的绘制方法，还提供主动触发重绘的方法[invalidate]{@link DrawModifier#invalidate}。每个DrawModifier实例只能设置到一个组件上，禁止重复设置。
 * > **说明：**
 * >
 * > 绘制顺序从下到上依次为：内容背景（drawBehind）→ 内容（drawContent）→ 内容前景（drawFront）→ 前景（drawForeground）→ 遮罩层（drawOverlay）。
 * > 每个层级独立绘制，各层级方法可选实现。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare class DrawModifier {
  /**
   * 自定义绘制内容背景的接口，若重载该方法则可进行内容背景的自定义绘制。背景位于组件内容层之下，适用于需要在组件底层添加装饰性背景元素的场景。
   * 该接口的[DrawContext]{@link @ohos.arkui.node:DrawContext}中的Canvas是用于记录指令的临时Canvas，并非节点的真实Canvas。
   * 使用请参见[调整自定义绘制Canvas的变换矩阵](docroot://ui/arkts-user-defined-extension-drawModifier.md#调整自定义绘制canvas的变换矩阵)。
   *
   * @param { DrawContext } drawContext - 图形绘制上下文，提供canvas（画布对象）和size（绘制区域尺寸）等属性，用于在自定义绘制方法中执行具体的绘制操作。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  drawBehind?(drawContext: DrawContext): void;

  /**
   * 自定义绘制内容的接口，若重载该方法则可进行内容的自定义绘制，会替换组件原本的内容绘制函数。适用于需要完全自定义组件内容绘制、不使用组件原本内容绘制逻辑的场景。
   * 该接口的[DrawContext]{@link @ohos.arkui.node:DrawContext}中的Canvas是用于记录指令的临时Canvas，并非节点的真实Canvas。
   * 使用请参见[调整自定义绘制Canvas的变换矩阵](docroot://ui/arkts-user-defined-extension-drawModifier.md#调整自定义绘制canvas的变换矩阵)。
   *
   * @param { DrawContext } drawContext - 图形绘制上下文，提供canvas（画布对象）和size（绘制区域尺寸）等属性，用于在自定义绘制方法中执行具体的绘制操作。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  drawContent?(drawContext: DrawContext): void;

  /**
   * 自定义绘制内容前景的接口，若重载该方法则可进行内容前景的自定义绘制。内容前景位于内容和前景之间，适用于需要在组件内容之上、组件前景之下添加绘制内容的场景。
   * 该接口的[DrawContext]{@link @ohos.arkui.node:DrawContext}中的Canvas是用于记录指令的临时Canvas，并非节点的真实Canvas。使用请参见[调整自定义绘制Canvas的变换矩阵](docroot://ui/arkts-user-defined-extension-drawModifier.md#调整自定义绘制canvas的变换矩阵)。
   *
   * @param { DrawContext } drawContext - 图形绘制上下文，提供canvas（画布对象）和size（绘制区域尺寸）等属性，用于在自定义绘制方法中执行具体的绘制操作。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  drawFront?(drawContext: DrawContext): void;

  /**
   * 自定义绘制前景的接口，若重载该方法则可进行前景的自定义绘制。与[drawFront]{@link DrawModifier#drawFront}（内容前景）相比，
   * drawForeground位于更高层级，绘制在内容前景之上、遮罩层之下。drawFront适用于绘制组件内容自身的前景效果，drawForeground适用于需要在内容前景之上添加额外前景效果的场景。
   * 该接口的[DrawContext]{@link @ohos.arkui.node:DrawContext}中的Canvas是用于记录指令的临时Canvas，并非节点的真实Canvas。使用请参见[调整自定义绘制Canvas的变换矩阵](docroot://ui/arkts-user-defined-extension-drawModifier.md#调整自定义绘制canvas的变换矩阵)。
   *
   * @param { DrawContext } drawContext - 图形绘制上下文，提供canvas（画布对象）和size（绘制区域尺寸）等属性，用于在自定义绘制方法中执行具体的绘制操作。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  drawForeground(drawContext: DrawContext): void;

  /**
   * 自定义绘制遮罩层的接口，若重载该方法则可进行遮罩层的自定义绘制。遮罩层是最上层的绘制层级，适用于需要在组件最上层添加遮罩效果（如高亮、蒙版等）的场景。
   * 该接口的[DrawContext]{@link @ohos.arkui.node:DrawContext}中的Canvas是用于记录指令的临时Canvas，并非节点的真实Canvas。使用请参见[调整自定义绘制Canvas的变换矩阵](docroot://ui/arkts-user-defined-extension-drawModifier.md#调整自定义绘制canvas的变换矩阵)。
   *
   * 自定义绘制包含五个层级：内容背景层、内容层、内容前景层、前景层和悬浮层。
   * - 前景层和悬浮层在子节点之后绘制。
   * - 悬浮层与前景层的区别在于：悬浮层可以在组件的边界范围外进行绘制。
   *
   * @param { DrawContext } drawContext - 图形绘制上下文，提供canvas（画布对象）和size（绘制区域尺寸）等属性，用于在自定义绘制方法中执行具体的绘制操作。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  drawOverlay(drawContext: DrawContext): void;

  /**
   * 主动触发重绘的接口，开发者无需也无法重载，调用会触发所绑定组件的重绘。当自定义绘制所依赖的属性（如尺寸、颜色、位置等）发生变化时（例如在动画过程中动态更新绘制参数），需要调用该方法使最新的绘制效果生效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  invalidate(): void;
}

/**
 * TransitionEffect以函数的形式指定转场效果。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare class TransitionEffect<
  Type extends keyof TransitionEffects = keyof TransitionEffects,
  Effect extends TransitionEffects[Type] = TransitionEffects[Type]
> {
  /**
   * 禁用转场效果。如果在动画范围内触发组件的上下树或可见性改变，而该组件未配置transition，会给该组件加上默认的透明度转场效果（即TransitionEffect.OPACITY），如不需要此默认效果，可配置IDENTITY来
   * 禁用，使该组件直接出现或消失。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  static readonly IDENTITY: TransitionEffect<"identity">;

  /**
   * 为组件添加透明度转场效果，出现时透明度从0到1、消失时透明度从1到0，相当于TransitionEffect.opacity(0)。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  static readonly OPACITY: TransitionEffect<"opacity">;

  /**
   * 相当于TransitionEffect.asymmetric(TransitionEffect.move(TransitionEdge.START), TransitionEffect.move(
   * TransitionEdge.END))。从START边滑入，END边滑出。即在LTR模式下，从左侧滑入，右侧滑出；在RTL模式下，从右侧滑入，左侧滑出。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  static readonly SLIDE: TransitionEffect<
    "asymmetric",
    {
      appear: TransitionEffect<"move", TransitionEdge>;
      disappear: TransitionEffect<"move", TransitionEdge>;
    }
  >;

  /**
   * 指定出现时从右侧先缩小再放大滑入、消失时从左侧先缩小再放大滑出的转场效果。自带动画参数，也可通过.animation()方法指定自定义动画参数来覆盖自带参数，自带的动画参数时长600ms，指定动画曲线
   * cubicBezierCurve(0.24, 0.0, 0.50, 1.0)，最小缩放比例为0.85。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  static readonly SLIDE_SWITCH: TransitionEffect<"slideSwitch">;

  /**
   * 设置组件转场时的平移效果。
   *
   * @param { TranslateOptions } options - 组件转场时的平移效果，为插入时起点和删除时终点的值。
   *     <br>-x：横向的平移距离。
   *     <br>-y：纵向的平移距离。
   *     <br>-z：竖向的平移距离。
   * @returns { TransitionEffect<"translate"> } 当前动画平移效果。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  static translate(options: TranslateOptions): TransitionEffect<"translate">;

  /**
   * 设置组件转场时的旋转效果。
   *
   * @param { RotateOptions } options - 组件转场时的旋转效果，为插入时起点和删除时终点的值。
   *     <br>-angle：旋转角度，单位为度（°），决定绕旋转轴的旋转幅度。
   *     <br>-x：横向的旋转向量分量。
   *     <br>-y：纵向的旋转向量分量。
   *     <br>-z：竖向的旋转向量分量。
   *     <br>- centerX、centerY指旋转中心点，centerX和centerY默认值是“50%”，数值类型单位为vp，即默认以组件的中心点为旋转中心点。字符串格式支持百分比（如“50%”）。
   *     <br>- 中心点为(0, 0)代表组件的左上角。
   *     <br>- 设置centerX、centerY为非法字符串时（例如，“illegalString”），默认值为“0”。
   *     <br>-centerZ指z轴锚点，即3D旋转中心点的z轴分量，centerZ默认值是0。
   *     <br>-perspective指视距，不支持perspective属性做转场动画。
   * @returns { TransitionEffect<"rotate"> } 当前动画旋转效果。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  static rotate(options: RotateOptions): TransitionEffect<"rotate">;

  /**
   * 设置组件转场时的缩放效果。
   *
   * @param { ScaleOptions } options - 组件转场时的缩放效果，为插入时起点和删除时终点的值。设置的缩放值在组件当前的scale属性上进行乘法叠加，如组件当前scale值为0.8，当转场缩放值设置为0.5
   *     时，组件入场动画的缩放值将从0.8×0.5=0.4开始执行。
   *     <br>- x：横向放大倍数（或缩小比例）。
   *     <br>- y：纵向放大倍数（或缩小比例）。
   *     <br>- z：当前为二维显示，该参数无效。
   *     <br>- centerX、centerY指缩放中心点，centerX和centerY默认值是"50%"，即默认以组件的中心点为缩放中心点。
   *     <br>- 中心点为(0, 0)代表组件的左上角。
   *     <br>**说明：** 
   *     <br>设置centerX、centerY为非法字符串时（例如，"illegalString"），默认值为"0"。
   * @returns { TransitionEffect<"scale"> } 当前动画缩放效果。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  static scale(options: ScaleOptions): TransitionEffect<"scale">;

  /**
   * 设置组件转场时的透明度效果。
   *
   * @param { number } alpha - 组件转场时的透明度效果，为插入时起点和删除时终点的值。
   *     <br>取值范围：[0, 1]
   *     <br>**说明：** 
   *     <br>设置小于0的非法值按0处理，大于1的非法值按1处理。当alpha取值为1时（与默认值相同），不产生透明度转场动画，组件直接出现或消失。
   * @returns { TransitionEffect<"opacity"> } 返回表示透明度转场效果的TransitionEffect对象，用于配置组件出现和消失时的透明度过渡动画。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  static opacity(alpha: number): TransitionEffect<"opacity">;

  /**
   * 设置组件转场时从窗口边缘滑入和滑出的效果。
   *
   * @param { TransitionEdge } edge - 组件转场时从窗口边缘滑入和滑出的效果，本质为平移效果，为插入时起点和删除时终点的值。与translate不同的是，move通过TransitionEdge自动根据窗
   *     口边缘位置计算偏移量（含RTL/LTR方向适配），无需手动指定具体偏移值，适用于从窗口边缘滑入滑出的场景；translate需手动指定偏移值，适用于需要自定义偏移方向和距离的场景。
   * @returns { TransitionEffect<"move"> } 当前动画从窗口边缘滑入和滑出的效果。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  static move(edge: TransitionEdge): TransitionEffect<"move">;

  /**
   * 设置非对称的转场效果，即出现、消失为两套独立不同的动画，效果不互为逆过程。适用于需要出现和消失采用不同动画策略的场景。具体效果可参考
   * [示例2](docroot://reference/apis-arkui/arkui-ts/ts-transition-animation-component.md#示例2使用不同接口实现图片出现消失)。
   *
   * @param { TransitionEffect } appear - 指定出现的转场效果。
   *     <br>如不通过asymmetric函数构造TransitionEffect，则表明该效果在组件出现和消失时均生效。
   * @param { TransitionEffect } disappear - 指定消失的转场效果。
   *     <br>如不通过asymmetric函数构造TransitionEffect，则表明该效果在组件出现和消失时均生效。
   * @returns { TransitionEffect<"asymmetric"> } 返回表示非对称转场效果的TransitionEffect对象，出现和消失分别使用不同的转场动画。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  static asymmetric(
    appear: TransitionEffect,
    disappear: TransitionEffect
  ): TransitionEffect<"asymmetric">;

  /**
   * 构造TransitionEffect对象。
   *
   * @param { Type } type - 转场类型，指定该转场效果生效的场景。默认值：TransitionType.All，即插入删除都生效。不指定type时默认为TransitionType.All。
   * @param { Effect } effect - 转场效果配置，用于指定具体的转场动画效果，包括透明度、平移、旋转、缩放等转场效果的参数设置。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  constructor(type: Type, effect: Effect);

  /**
   * 指定该TransitionEffect的动画参数。
   *
   * @param { AnimateParam } value - 动画参数。
   *     <br>该参数仅用于指定动画参数，其入参AnimateParam的onFinish回调不生效。
   *     <br>如果通过combine进行TransitionEffect的组合，前一TransitionEffect的动画参数也可用于后一TransitionEffect。
   * @returns { TransitionEffect } 返回配置了指定动画参数的TransitionEffect对象，该动画参数将在转场效果中生效。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  animation(value: AnimateParam): TransitionEffect;

  /**
   * 对TransitionEffect进行链式组合，以形成包含多种转场效果的TransitionEffect。
   *
   * > **说明：**
   *
   * > 1. 可以通过combine实现多个转场效果的组合，可以为每个效果分别指定animation参数，且前一效果的animation参数也可适用于后一效果。
   * > 2. 动画参数的生效顺序为：本TransitionEffect指定的animation参数 > 前面的TransitionEffect指定的animation参数 > 触发该组件出现消失的animateTo中的动画参数。
   * > 3. 如果未使用animateTo触发转场动画且TransitionEffect中也无animation参数，则该组件直接出现或者消失。
   * > 4. TransitionEffect中指定的属性值如与默认值相同，则该属性不会产生转场动画。
   *
   * @param { TransitionEffect } transitionEffect - 被组合的过渡效果。
   * @returns { TransitionEffect } 组合过渡效果。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  combine(transitionEffect: TransitionEffect): TransitionEffect;
}

/**
 * @Preview参数对象。
 * 
 * 设置@Preview的参数，指定预览设备的相关属性，如不同设备、不同屏幕状态等。
 * 
 * > **说明：**
 * >
 * > PreviewParams中只支持使用与定义参数类型相匹配的入参，否则所有的@Preview的参数都将被置为默认值。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform [since 11]
 * @form
 * @atomicservice [since 11]
 * @since 9 dynamic
 */
interface PreviewParams {
  /**
   * 组件预览标题，默认为自定义组件名称。仅支持英文和数字，不支持中文和特殊字符。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 11]
   * @form
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  title?: string;

  /**
   * 预览设备的宽度，单位：px，默认为1080px。取值范围为[20, 3000]内的整数。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 11]
   * @form
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  width?: number;

  /**
   * 预览设备的高度，单位：px，默认为2340px。取值范围为[20, 3000]内的整数。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 11]
   * @form
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  height?: number;

  /**
   * 预览设备的语言区域，如zh_CN、en_US等，默认为zh_CN。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 11]
   * @form
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  locale?: string;

  /**
   * 显示的亮暗模式，取值为light或dark，tv设备默认为dark，其他设备默认为light，wearable设备仅支持dark。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 11]
   * @form
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  colorMode?: string;

  /**
   * 组件预览渲染的设备类型，默认为Phone。
   * 设备类型枚举值参考[deviceTypes标签](docroot:./../../../quick-start/module-configuration-file.md#devicetypes标签)。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 11]
   * @form
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  deviceType?: string;

  /**
   * 预览设备的屏幕DPI值，默认为480。取值范围为[120, 640]内的整数。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 11]
   * @form
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  dpi?: number;

  /**
   * 预览设备的横竖屏状态，取值为portrait或landscape，默认为portrait。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 11]
   * @form
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  orientation?: string;

  /**
   * 预览的屏幕形状是否为圆形，默认为false。true为圆形，false为非圆形。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 11]
   * @form
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  roundScreen?: boolean;
}

/**
 * 拖拽点信息对象。
 *
 * @interface ItemDragInfo
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 8 dynamic
 */
declare interface ItemDragInfo {

  /**
   * 当前拖拽点的x坐标，单位vp。
   *
   * @type { number }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @since 8
   */
  /**
   * 当前拖拽点的x坐标，单位vp。
   *
   * @type { number }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform
   * @since 10
   */
  /**
   * 当前拖拽点的x坐标，单位vp。
   *
   * @type { number }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform
   * @atomicservice
   * @since 11 dynamic
   */
  x: number;

  /**
   * 当前拖拽点的y坐标，单位vp。
   *
   * @type { number }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @since 8
   */
  /**
   * 当前拖拽点的y坐标，单位vp。
   *
   * @type { number }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform
   * @since 10
   */
  /**
   * 当前拖拽点的y坐标，单位vp。
   *
   * @type { number }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform
   * @atomicservice
   * @since 11 dynamic
   */
  y: number;
}

/**
 * 效果模板类型的枚举值。效果模板为预设的视觉效果参数配置，包含模糊半径、饱和度、亮度和颜色等参数。
 *
 *  **效果模板：**
 *
 * |  设备类型    | 模糊半径(单位: px)   | 饱和度                 |  亮度  |  颜色  |
 * | -------- | ---- | ---------------------- | -------- | -------- |
 * | 移动设备  | 0   | 0 | 0 | '#ffffffff'，显示为白色。 |
 * | 2in1设备：深色模式  | 80   | 1.5 | 1.0 | '#e52e3033'，显示为淡红色的半透明效果。 |
 * | 2in1设备：浅色模式  | 80   | 1.9 | 1.0 | '#e5ffffff'，显示为半透明的深红色。 |
 * | Tablet设备  | 0   | 0 | 0 | '#ffffffff'，显示为白色。 |
 *
 * @enum { number }
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice
 * @since 14 dynamic
 */
declare enum EffectType {

  /**
   * 使用<!--Del-->父级EffectComponent定义的<!--DelEnd-->效果模板来渲染组件特效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 14 dynamic
   */
  DEFAULT = 0,

  /**
   * 使用窗口定义的效果模板来渲染组件特效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 14 dynamic
   */
  WINDOW_EFFECT = 1
}

/**
 * 定义拖拽手势触发前的各阶段状态。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare enum PreDragStatus {

  /**
   * 拖拽手势启动阶段。(按下50ms时触发)
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  ACTION_DETECTING_STATUS = 0,

  /**
   * 拖拽准备完成，可发起拖拽阶段。(按下500ms时触发)
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  READY_TO_TRIGGER_DRAG_ACTION = 1,

  /**
   * 拖拽浮起动效发起阶段。(按下800ms时触发)
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  PREVIEW_LIFT_STARTED = 2,

  /**
   * 拖拽浮起动效结束阶段。(浮起动效完全结束时触发)
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  PREVIEW_LIFT_FINISHED = 3,

  /**
   * 拖拽落回动效发起阶段。(落回动效发起时触发)
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  PREVIEW_LANDING_STARTED = 4,

  /**
   * 拖拽落回动效结束阶段。(落回动效结束时触发)
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  PREVIEW_LANDING_FINISHED = 5,

  /**
   * 拖拽浮起落位动效中断。(已满足READY_TO_TRIGGER_DRAG_ACTION状态后，未达到动效阶段，手指抬手时触发)
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  ACTION_CANCELED_BEFORE_DRAG = 6,

  /**
   * 拖拽准备完成，可发起拖拽阶段。(按下350ms时触发)
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  PREPARING_FOR_DRAG_DETECTION = 7
}

/**
 * 定义拖拽过程中拖拽项的相关信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 14]
 * @atomicservice [since 11]
 * @since 8 dynamic
 */
declare interface DragItemInfo {

  /**
   * 设置拖拽过程中显示的图片。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 14]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  pixelMap?: PixelMap;

  /**
   * 拖拽过程中显示自定义组件，如果设置了pixelMap，则忽略此值。
   * 
   * **说明：** 
   * 
   * 不支持全局builder。如果builder中使用了[Image]{@link @global:Image}组件，应尽量开启同步加载，即配置Image的[syncLoad]{@link ImageAttribute#syncLoad}为true。
   * 该builder只用于生成当次拖拽中显示的图片，builder的修改不会同步到当前正在拖拽的图片，对builder的修改需要在下一次拖拽时生效。
   * 
   * builder传参时，建议传参格式为builder: ()=>{this.customBuilder()}，用以保证this指向的正确性。具体请参考
   * [将@Builder装饰的函数当作CustomBuilder类型使用](docroot://ui/state-management/arkts-builder.md#将builder装饰的函数当作custombuilder类型使用)。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 14]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  builder?: CustomBuilder;

  /**
   * 拖拽项的附加信息，用于描述拖拽项。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 14]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  extraInfo?: string;
}

/**
 * 显式动画接口。在需要动画时，显式调用该接口改变状态以产生动画。对于改变布局类属性（如宽高）的动画，内容通常会直接跳转到最终状态，如果希望内容跟随宽高变化，可以使用
 * [renderFit]{@link CommonMethod#renderFit(fitMode: RenderFit)}属性进行配置。
 * 
 * > **说明：**
 * >
 * > - 从API version 10开始，可以通过使用[UIContext]{@link @ohos.arkui.UIContext}中的
 * > [animateTo]{@link UIContext#animateTo}来明确UI的执行上下文。
 * >
 * > - 不推荐在aboutToAppear、aboutToDisappear中调用动画。
 * >
 * > - 如果在[aboutToAppear]{@link aboutToAppear}中调用动画，自
 * > 定义组件内的build还未执行，内部组件还未创建，动画时机过早，动画属性没有初值无法对组件产生动画。
 * >
 * > - 执行[aboutToDisappear]{@link aboutToDisappear}时，
 * > 组件即将销毁，不能在aboutToDisappear里面做动画。
 * >
 * > - 在组件出现和消失时，可以通过[组件内转场]{@link CommonMethod}添加动画效果。
 * >
 * > - 组件内转场不支持的属性，可以参考[示例2]{@link CommonMethod}，使用
 * > animateTo实现动画执行结束后组件消失的效果。
 * >
 * > - 某些场景下，在[状态管理V2](docroot://ui/state-management/arkts-state-management-overview.md#状态管理v2)中使用animateTo动画，会产生异常效果，具体
 * > 可参考：[在状态管理V2中使用animateTo动画效果异常](docroot://ui/state-management/arkts-new-local.md#在状态管理v2中使用animateto动画效果异常)。
 *
 * @param { AnimateParam } value
 * @param { function } event
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 7 dynamiconly
 * @deprecated since 18
 * @useinstead ohos.arkui.UIContext.UIContext#animateTo
 */
declare function animateTo(value: AnimateParam, event: () => void): void;

/**
 * 提供显式动画立即下发功能。该接口仅支持渲染层上的属性动画提前执行，无法用于UI侧的逐帧动画。建议开发者优先使用[animateTo]{@link @ohos.arkui.UIContext:UIContext.animateTo}，以
 * 防止干扰框架的显示时序，避免在动画启动时因状态设置不完整而导致的显示错误。务必确保调用时所有涉及动画的属性值已正确设置，否则动画开始的少量帧可能出现渲染异常。
 *
 * @param { AnimateParam } value - 设置动画效果相关参数，动画参数将作用于event闭包函数中状态变化产生的过渡动效。各属性的取值范围及含义详见
 *     [AnimateParam]{@link AnimateParam}。
 *     animateToImmediately接口对AnimateParam各属性的使用与[animateTo]{@link @ohos.arkui.UIContext:UIContext.animateTo}一致，但仅支持渲染层上
 *     的属性动画，无法用于UI侧的逐帧动画。
 * @param { function } event - 指定显式动效的闭包函数，闭包中仅支持渲染层上的属性动画相关的状态变化，无法用于UI侧的逐帧动画。在闭包函数中导致的状态变化系统会自动插入过渡动画，动画效果由value参数控制。务
 *     必确保调用时所有涉及动画的属性值已正确设置，否则动画开始的少量帧可能出现渲染异常。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice
 * @since 12 dynamic
 */
declare function animateToImmediately(value: AnimateParam, event: () => void): void;

/**
 * 将vp单位的数值转换为以px为单位的数值。默认使用当前UI实例所在屏幕的虚拟像素比进行转换，UI实例不明确时，使用默认屏幕的虚拟像素比进行转换。
 *
 * @param { number } value - 将vp单位的数值转换为以px为单位的数值。<br/>取值范围：(-∞, +∞)
 * @returns { number } 转换后的数值，单位：px。<br/>取值范围：(-∞, +∞)
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @since 7
 */
/**
 * 将vp单位的数值转换为以px为单位的数值。默认使用当前UI实例所在屏幕的虚拟像素比进行转换，UI实例不明确时，使用默认屏幕的虚拟像素比进行转换。
 *
 * @param { number } value - 将vp单位的数值转换为以px为单位的数值。<br/>取值范围：(-∞, +∞)
 * @returns { number } 转换后的数值，单位：px。<br/>取值范围：(-∞, +∞)
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @form
 * @since 9
 */
/**
 * 将vp单位的数值转换为以px为单位的数值。默认使用当前UI实例所在屏幕的虚拟像素比进行转换，UI实例不明确时，使用默认屏幕的虚拟像素比进行转换。
 *
 * @param { number } value - 将vp单位的数值转换为以px为单位的数值。<br/>取值范围：(-∞, +∞)
 * @returns { number } 转换后的数值，单位：px。<br/>取值范围：(-∞, +∞)
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform
 * @form
 * @since 10
 */
/**
 * 将vp单位的数值转换为以px为单位的数值。默认使用当前UI实例所在屏幕的虚拟像素比进行转换，UI实例不明确时，使用默认屏幕的虚拟像素比进行转换。
 *
 * @param { number } value - 将vp单位的数值转换为以px为单位的数值。<br/>取值范围：(-∞, +∞)
 * @returns { number } 转换后的数值，单位：px。<br/>取值范围：(-∞, +∞)
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform
 * @form
 * @atomicservice
 * @since 11 dynamiconly
 * @deprecated since 18
 * @useinstead ohos.arkui.UIContext.UIContext#vp2px
 */
declare function vp2px(value: number): number;

/**
 * 将px单位的数值转换为以vp为单位的数值。默认使用当前UI实例所在屏幕的虚拟像素比进行转换，UI实例不明确时，使用默认屏幕的虚拟像素比进行转换。
 *
 * @param { number } value - 将px单位的数值转换为以vp为单位的数值。<br/>取值范围：(-∞, +∞)
 * @returns { number } 转换后的数值，单位：vp。<br/>取值范围：(-∞, +∞)
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @since 7
 */
/**
 * 将px单位的数值转换为以vp为单位的数值。默认使用当前UI实例所在屏幕的虚拟像素比进行转换，UI实例不明确时，使用默认屏幕的虚拟像素比进行转换。
 *
 * @param { number } value - 将px单位的数值转换为以vp为单位的数值。<br/>取值范围：(-∞, +∞)
 * @returns { number } 转换后的数值，单位：vp。<br/>取值范围：(-∞, +∞)
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @form
 * @since 9
 */
/**
 * 将px单位的数值转换为以vp为单位的数值。默认使用当前UI实例所在屏幕的虚拟像素比进行转换，UI实例不明确时，使用默认屏幕的虚拟像素比进行转换。
 *
 * @param { number } value - 将px单位的数值转换为以vp为单位的数值。<br/>取值范围：(-∞, +∞)
 * @returns { number } 转换后的数值，单位：vp。<br/>取值范围：(-∞, +∞)
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform
 * @form
 * @since 10
 */
/**
 * 将px单位的数值转换为以vp为单位的数值。默认使用当前UI实例所在屏幕的虚拟像素比进行转换，UI实例不明确时，使用默认屏幕的虚拟像素比进行转换。
 *
 * @param { number } value - 将px单位的数值转换为以vp为单位的数值。<br/>取值范围：(-∞, +∞)
 * @returns { number } 转换后的数值，单位：vp。<br/>取值范围：(-∞, +∞)
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform
 * @form
 * @atomicservice
 * @since 11 dynamiconly
 * @deprecated since 18
 * @useinstead ohos.arkui.UIContext.UIContext#px2vp
 */
declare function px2vp(value: number): number;

/**
 * 将fp单位的数值转换为以px为单位的数值。
 *
 * @param { number } value - 将fp单位的数值转换为以px为单位的数值。<br/>取值范围：(-∞, +∞)
 * @returns { number } 转换后的数值，单位：px。<br/>取值范围：(-∞, +∞)
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @since 7
 */
/**
 * 将fp单位的数值转换为以px为单位的数值。
 *
 * @param { number } value - 将fp单位的数值转换为以px为单位的数值。<br/>取值范围：(-∞, +∞)
 * @returns { number } 转换后的数值，单位：px。<br/>取值范围：(-∞, +∞)
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @form
 * @since 9
 */
/**
 * 将fp单位的数值转换为以px为单位的数值。
 *
 * @param { number } value - 将fp单位的数值转换为以px为单位的数值。<br/>取值范围：(-∞, +∞)
 * @returns { number } 转换后的数值，单位：px。<br/>取值范围：(-∞, +∞)
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform
 * @form
 * @since 10
 */
/**
 * 将fp单位的数值转换为以px为单位的数值。
 *
 * @param { number } value - 将fp单位的数值转换为以px为单位的数值。<br/>取值范围：(-∞, +∞)
 * @returns { number } 转换后的数值，单位：px。<br/>取值范围：(-∞, +∞)
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform
 * @form
 * @atomicservice
 * @since 11 dynamiconly
 * @deprecated since 18
 * @useinstead ohos.arkui.UIContext.UIContext#fp2px
 */
declare function fp2px(value: number): number;

/**
 * 将px单位的数值转换为以fp为单位的数值。
 *
 * @param { number } value - 将px单位的数值转换为以fp为单位的数值。<br/>取值范围：(-∞, +∞)
 * @returns { number } 转换后的数值，单位：fp。<br/>取值范围：(-∞, +∞)
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @since 7
 */
/**
 * 将px单位的数值转换为以fp为单位的数值。
 *
 * @param { number } value - 将px单位的数值转换为以fp为单位的数值。<br/>取值范围：(-∞, +∞)
 * @returns { number } 转换后的数值，单位：fp。<br/>取值范围：(-∞, +∞)
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @form
 * @since 9
 */
/**
 * 将px单位的数值转换为以fp为单位的数值。
 *
 * @param { number } value - 将px单位的数值转换为以fp为单位的数值。<br/>取值范围：(-∞, +∞)
 * @returns { number } 转换后的数值，单位：fp。<br/>取值范围：(-∞, +∞)
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform
 * @form
 * @since 10
 */
/**
 * 将px单位的数值转换为以fp为单位的数值。
 *
 * @param { number } value - 将px单位的数值转换为以fp为单位的数值。<br/>取值范围：(-∞, +∞)
 * @returns { number } 转换后的数值，单位：fp。<br/>取值范围：(-∞, +∞)
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform
 * @form
 * @atomicservice
 * @since 11 dynamiconly
 * @deprecated since 18
 * @useinstead ohos.arkui.UIContext.UIContext#px2fp
 */
declare function px2fp(value: number): number;

/**
 * 将lpx单位的数值转换为以px为单位的数值。lpx与px的转换比例取决于实际屏幕宽度与逻辑宽度（通过designWidth配置）的比值。
 *
 * @param { number } value - 将lpx单位的数值转换为以px为单位的数值。<br/>取值范围：(-∞, +∞)
 * @returns { number } 转换后的数值，单位：px。<br/>取值范围：(-∞, +∞)
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @since 7
 */
/**
 * 将lpx单位的数值转换为以px为单位的数值。lpx与px的转换比例取决于实际屏幕宽度与逻辑宽度（通过designWidth配置）的比值。
 *
 * @param { number } value - 将lpx单位的数值转换为以px为单位的数值。<br/>取值范围：(-∞, +∞)
 * @returns { number } 转换后的数值，单位：px。<br/>取值范围：(-∞, +∞)
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @form
 * @since 9
 */
/**
 * 将lpx单位的数值转换为以px为单位的数值。lpx与px的转换比例取决于实际屏幕宽度与逻辑宽度（通过designWidth配置）的比值。
 *
 * @param { number } value - 将lpx单位的数值转换为以px为单位的数值。<br/>取值范围：(-∞, +∞)
 * @returns { number } 转换后的数值，单位：px。<br/>取值范围：(-∞, +∞)
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform
 * @form
 * @since 10
 */
/**
 * 将lpx单位的数值转换为以px为单位的数值。lpx与px的转换比例取决于实际屏幕宽度与逻辑宽度（通过designWidth配置）的比值。
 *
 * @param { number } value - 将lpx单位的数值转换为以px为单位的数值。<br/>取值范围：(-∞, +∞)
 * @returns { number } 转换后的数值，单位：px。<br/>取值范围：(-∞, +∞)
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform
 * @form
 * @atomicservice
 * @since 11 dynamiconly
 * @deprecated since 18
 * @useinstead ohos.arkui.UIContext.UIContext#lpx2px
 */
declare function lpx2px(value: number): number;

/**
 * 将px单位的数值转换为以lpx为单位的数值。lpx与px的转换比例取决于实际屏幕宽度与逻辑宽度（通过designWidth配置）的比值。
 *
 * @param { number } value - 将px单位的数值转换为以lpx为单位的数值。<br/>取值范围：(-∞, +∞)
 * @returns { number } 转换后的数值，单位：lpx。<br/>取值范围：(-∞, +∞)
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @since 7
 */
/**
 * 将px单位的数值转换为以lpx为单位的数值。lpx与px的转换比例取决于实际屏幕宽度与逻辑宽度（通过designWidth配置）的比值。
 *
 * @param { number } value - 将px单位的数值转换为以lpx为单位的数值。<br/>取值范围：(-∞, +∞)
 * @returns { number } 转换后的数值，单位：lpx。<br/>取值范围：(-∞, +∞)
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @form
 * @since 9
 */
/**
 * 将px单位的数值转换为以lpx为单位的数值。lpx与px的转换比例取决于实际屏幕宽度与逻辑宽度（通过designWidth配置）的比值。
 *
 * @param { number } value - 将px单位的数值转换为以lpx为单位的数值。<br/>取值范围：(-∞, +∞)
 * @returns { number } 转换后的数值，单位：lpx。<br/>取值范围：(-∞, +∞)
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform
 * @form
 * @since 10
 */
/**
 * 将px单位的数值转换为以lpx为单位的数值。lpx与px的转换比例取决于实际屏幕宽度与逻辑宽度（通过designWidth配置）的比值。
 *
 * @param { number } value - 将px单位的数值转换为以lpx为单位的数值。<br/>取值范围：(-∞, +∞)
 * @returns { number } 转换后的数值，单位：lpx。<br/>取值范围：(-∞, +∞)
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform
 * @form
 * @atomicservice
 * @since 11 dynamiconly
 * @deprecated since 18
 * @useinstead ohos.arkui.UIContext.UIContext#px2lpx
 */
declare function px2lpx(value: number): number;

/**
 * 焦点控制模块，用于通过接口主动请求指定组件获焦，适用于需要在代码中主动控制焦点转移的场景。
 *
 * > **说明：**
 * >
 * > 直接使用focusControl可能导致[UI上下文不明确](docroot://ui/arkts-global-interface.md#ui上下文不明确)的问题，建议使用getUIContext()获取[UIContext]{@link @ohos.arkui.UIContext}实例，并使用[getFocusController]{@link @ohos.arkui.UIContext:UIContext#getFocusController}获取绑定实例的focusControl。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform
 * @form
 * @atomicservice [since 11]
 * @since 9 dynamic
 */
declare namespace focusControl {

  /**
   * 方法语句中可使用的全局接口，调用此接口可以主动让焦点在下一帧渲染时转移至参数指定的组件上。
   * 
   * 如果需要指定组件立刻获焦，推荐使用FocusController中的焦点同步转移接口[requestFocus]{@link @ohos.arkui.UIContext:FocusController#requestFocus}。
   *
   * @param { string } value - 目标组件使用接口key(value: string)或id(value: string)绑定的字符串。
   * @returns { boolean } 返回值表示是否成功给目标组件申请到焦点。若参数指向的目标组件存在且已挂载组件树，并具备获焦能力，则返回true，否则返回false。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  function requestFocus(value: string): boolean;
}

/**
 * 光标样式。
 *
 * > **说明：**
 * >
 * > 直接使用cursorControl可能导致[UI上下文不明确](docroot://ui/arkts-global-interface.md#ui上下文不明确)的问题，建议使用getUIContext()获取
 * > [UIContext]{@link @ohos.arkui.UIContext}实例，并使用
 * > [getCursorController]{@link @ohos.arkui.UIContext:UIContext#getcursorcontroller}获取绑定实例
 * > 的cursorControl。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare type PointerStyle = import('../api/@ohos.multimodalInput.pointer').default.PointerStyle;

/**
 * 控制鼠标光标的显示样式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare namespace cursorControl {

  /**
   * 方法语句中可使用的全局接口，调用该接口可更改当前的鼠标光标样式。
   *
   * @param { PointerStyle } value - 设置的鼠标样式。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  function setCursor(value: PointerStyle): void;

  /**
   * 方法语句中可使用的全局接口，调用此接口可将鼠标光标恢复成默认箭头样式。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  function restoreDefault(): void;
}

/**
 * [BaseEvent]{@link BaseEvent}中参数target的类型。
 * 
 * 触发事件的元素对象的显示区域。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 8 dynamic
 */
declare interface EventTarget {

  /**
   * 目标元素的区域信息。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  area: Area;

  /**
   * 开发者设置的节点[id]{@link CommonMethod#id}。默认值：undefined
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 15 dynamic
   */
  id?: string;
}

/**
 * 定义输入源对应的设备类型。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 8 dynamic
 */
declare enum SourceType {

  /**
   * 未知输入源。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  Unknown,

  /**
   * 鼠标。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  Mouse,

  /**
   * 触摸屏。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  TouchScreen,

  /**
   * 按键。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 22 dynamic
   */
  KEY = 4,

  /**
   * 手柄。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 22 dynamic
   */
  JOYSTICK = 5,

  /**
   * 来自触摸板的原始触摸输入。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  TOUCHPAD_TOUCH = 6
}

/**
 * 定义输入源对应的工具类型。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 9 dynamic
 */
declare enum SourceTool {

  /**
   * 未知输入源。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  Unknown,

  /**
   * 手指输入。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  Finger,

  /**
   * 手写笔输入。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  Pen,

  /**
   * 鼠标输入。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  MOUSE,

  /**
   * 触控板输入。触控板单指输入被视为鼠标输入操作。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  TOUCHPAD,

  /**
   * 手柄输入。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  JOYSTICK
}

/**
 * 用于设置被切割的图片在边框上的重复方式。
 *
 * @enum { number }
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @form
 * @since 9
 */
/**
 * 用于设置被切割的图片在边框上的重复方式。
 *
 * @enum { number }
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform
 * @form
 * @since 10
 */
/**
 * 用于设置被切割的图片在边框上的重复方式。
 *
 * @enum { number }
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform
 * @form
 * @atomicservice
 * @since 11 dynamic
 */
declare enum RepeatMode {

  /**
   * 被切割的图片会重复铺平在图片边框上，超出部分会被剪裁。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @form
   * @since 9
   */
  /**
   * 被切割的图片会重复铺平在图片边框上，超出部分会被剪裁。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform
   * @form
   * @since 10
   */
  /**
   * 被切割的图片会重复铺平在图片边框上，超出部分会被剪裁。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform
   * @form
   * @atomicservice
   * @since 11 dynamic
   */
  Repeat,

  /**
   * 被切割的图片会以拉伸填充的方式铺满图片边框。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @form
   * @since 9
   */
  /**
   * 被切割的图片会以拉伸填充的方式铺满图片边框。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform
   * @form
   * @since 10
   */
  /**
   * 被切割的图片会以拉伸填充的方式铺满图片边框。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform
   * @form
   * @atomicservice
   * @since 11 dynamic
   */
  Stretch,

  /**
   * 被切割的图片会以整数次平铺在图片边框上，无法以整数次平铺时会压缩图片。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @form
   * @since 9
   */
  /**
   * 被切割的图片会以整数次平铺在图片边框上，无法以整数次平铺时会压缩图片。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform
   * @form
   * @since 10
   */
  /**
   * 被切割的图片会以整数次平铺在图片边框上，无法以整数次平铺时会压缩图片。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform
   * @form
   * @atomicservice
   * @since 11 dynamic
   */
  Round,

  /**
   * 被切割的图片会以整数次平铺在图片边框上，无法以整数次平铺时会以空白填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @form
   * @since 9
   */
  /**
   * 被切割的图片会以整数次平铺在图片边框上，无法以整数次平铺时会以空白填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform
   * @form
   * @since 10
   */
  /**
   * 被切割的图片会以整数次平铺在图片边框上，无法以整数次平铺时会以空白填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform
   * @form
   * @atomicservice
   * @since 11 dynamic
   */
  Space
}

/**
 * 模糊样式类型。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @form
 * @atomicservice [since 11]
 * @since 9 dynamic
 */
declare enum BlurStyle {
  /**
   * 轻薄材质模糊。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  Thin,

  /**
   * 普通厚度材质模糊。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  Regular,

  /**
   * 厚材质模糊。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  Thick,

  /**
   * 近距景深模糊。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  BACKGROUND_THIN,

  /**
   * 中距景深模糊。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  BACKGROUND_REGULAR,

  /**
   * 远距景深模糊。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  BACKGROUND_THICK,

  /**
   * 超远距景深模糊。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  BACKGROUND_ULTRA_THICK,

  /**
   * 关闭模糊。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  NONE,

  /**
   * 组件超轻薄材质模糊。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  COMPONENT_ULTRA_THIN = 8,

  /**
   * 组件轻薄材质模糊。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  COMPONENT_THIN = 9,

  /**
   * 组件普通材质模糊。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  COMPONENT_REGULAR = 10,

  /**
   * 组件厚材质模糊。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  COMPONENT_THICK = 11,

  /**
   * 组件超厚材质模糊。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  COMPONENT_ULTRA_THICK = 12
}

/**
 * 定义背景模糊激活策略。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 14 dynamic
 */
declare enum BlurStyleActivePolicy {
  /**
   * 模糊效果跟随窗口焦点状态变化，非焦点不模糊，焦点模糊。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 14 dynamic
   */
  FOLLOWS_WINDOW_ACTIVE_STATE = 0,

  /**
   * 一直有模糊效果。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 14 dynamic
   */
  ALWAYS_ACTIVE = 1,

  /**
   * 一直无模糊效果。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 14 dynamic
   */
  ALWAYS_INACTIVE = 2
}

/**
 * 设置颜色模式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare enum ThemeColorMode {
  /**
   * 跟随系统深浅色模式。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  SYSTEM = 0,

  /**
   * 固定使用浅色模式。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  LIGHT = 1,

  /**
   * 固定使用深色模式。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  DARK = 2
}

/**
 * 配置组件主题跟随的颜色模式。
 * 
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare enum AnchoredColorMode {

  /**
   * 颜色模式跟随系统
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  FOLLOW_SYSTEM = 0,

  /**
   * 颜色模式跟随目标组件
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  FOLLOW_TARGET = 1
}

/**
 * 取色模式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare enum AdaptiveColor {
  /**
   * 不使用取色模糊。使用系统预设颜色作为蒙版颜色。采用非DEFAULT方式的取色计算耗时高于DEFAULT方式。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  DEFAULT = 0,

  /**
   * 使用取色模糊。将取色区域的颜色平均值作为蒙版颜色。采用AVERAGE方式较DEFAULT方式耗时，在性能敏感场景建议使用DEFAULT。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  AVERAGE = 1
}

/**
 * 全屏模态转场方式枚举类型，用于设置全屏模态转场类型。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare enum ModalTransition {
  /**
   * 全屏模态上下切换动画。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  DEFAULT = 0,

  /**
   * 全屏模态无转场动画。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  NONE = 1,

  /**
   * 全屏模态透明度渐变动画。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  ALPHA = 2
}

/**
 * 继承自[BlurStyleOptions]{@link BlurStyleOptions}。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare interface BackgroundBlurStyleOptions extends BlurStyleOptions {
  /**
   * 模糊激活策略。
   * 
   * 默认值：BlurStyleActivePolicy.ALWAYS_ACTIVE
   *
   * @default BlurStyleActivePolicy.ALWAYS_ACTIVE
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 14 dynamic
   */
  policy?: BlurStyleActivePolicy;

  /**
   * 模糊不生效时使用的背景色。该参数需配合policy参数使用。当policy使模糊失效时，组件模糊效果会被移除，如果设置了inactiveColor会使用inactiveColor作为组件背景色。默认不设置inactiveColor
   * 背景色。
   *
   * @default Color.Transparent
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 14 dynamic
   */
  inactiveColor?: ResourceColor;
}

/**
 * 继承自[BlurStyleOptions]{@link BlurStyleOptions}，内容模糊样式选项。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare interface ForegroundBlurStyleOptions extends BlurStyleOptions {}

/**
 * 灰阶模糊参数。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare interface BlurOptions {
  /**
   * 灰阶模糊参数，两参数取值范围均为[0,127]。对图像中的黑白色进行色阶调整，使其趋于灰色，视觉过渡更加柔和，对图像中的彩色调整没有效果。参数一表示对黑色的提亮程度，参数二表示对白色的压暗程度，参数值越大调整效果越明显（黑白色变得
   * 越灰）。例如：设置参数为（20，20），图片中的黑色像素RGB：[0, 0, 0]会调整为[20, 20, 20]，白色像素RGB：[255, 255, 255]会调整为[235, 235, 235]（255-20），图像中的彩色
   * 像素维持不变。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  grayscale: [number, number];
}

/**
 * 系统自适应调节参数，系统会默认开启根据芯片算力进行自适应效果调节的能力。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 19 dynamic
 */
declare interface SystemAdaptiveOptions {
  /**
   * 系统自适应调节参数，推荐不携带该参数。设为true表示关闭系统自适应调节功能，设为false表示开启系统自适应调节功能。该参数只影响低算力设备，低算力设备的定义由设备厂商决定。在低芯片算力的设备上，会根据算力和负载等条件，自动决策
   * 是否使用低算力的近似效果替代原有效果，比如模糊效果会结合接口中携带的模糊相关参数值及其他低算力处理逻辑，进行自适应效果降级处理。
   * 
   * 默认值：false
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 19 dynamic
   */
  disableSystemAdaptation?: boolean;
}

/**
 * 模糊样式选项，用于配置模糊效果的深浅色模式、取色模式、灰阶模糊参数和模糊程度。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare interface BlurStyleOptions {
  /**
   * 内容模糊效果使用的深浅色模式。
   * 
   * 默认值：ThemeColorMode.SYSTEM
   *
   * @default ThemeColorMode.SYSTEM
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  colorMode?: ThemeColorMode;

  /**
   * 内容模糊效果使用的自适应取色模式。
   * 
   * 默认值：AdaptiveColor.DEFAULT
   *
   * @default AdaptiveColor.DEFAULT
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  adaptiveColor?: AdaptiveColor;

  /**
   * 内容模糊效果程度。
   * 
   * 默认值：1.0 
   * 
   * 取值范围：[0.0, 1.0] 
   * 
   * 1.0表示模糊程度最高。 
   * 
   * 0.0表示模糊程度最低。
   * 
   * 超出取值范围时，按边界值自动修正。
   *
   * @default 1.0
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  scale?: number;

  /**
   * 灰阶模糊参数，仅对图像中的黑白色生效，对彩色无效果。
   * 
   * 默认值：grayscale: [0,0]
   *
   * @default { grayScale: [0,0] }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  blurOptions?: BlurOptions;
}

/**
 * 背景效果参数。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare interface BackgroundEffectOptions {

  /**
   * 模糊半径，单位：vp。取值范围：[0, +∞)，默认为0。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  radius: number;

  /**
   * 饱和度，取值范围：[0, +∞)，默认为1。推荐取值范围：[0, 50]。传入负数时，恢复为默认值1。超出推荐取值范围时，效果可能不符合预期。
   *
   * @default 1
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  saturation?: number;

  /**
   * 亮度，取值范围：[0, +∞)，默认为1。推荐取值范围：[0, 2]。传入负数时，恢复为默认值1。超出推荐取值范围时，效果可能不符合预期。
   *
   * @default 1
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  brightness?: number;

  /**
   * 背景效果的蒙版颜色，默认透明色。当adaptiveColor为AVERAGE时，color必须带有透明度，取色模式才生效。设置不同颜色值会在背景模糊效果上叠加对应颜色的蒙版层。
   *
   * @default Color.Transparent
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  color?: ResourceColor;

  /**
   * 背景模糊效果使用的取色模式，默认为DEFAULT。使用AVERAGE时color必须带有透明度，取色模式才生效；若color不带透明度，取色模式不生效。
   *
   * @default AdaptiveColor.DEFAULT
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  adaptiveColor?: AdaptiveColor;

  /**
   * 灰阶模糊参数，默认为[0,0]。
   *
   * @default { grayScale: [0,1] } [since 11 - 11]
   * @default { grayScale: [0,0] } [since 12]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  blurOptions?: BlurOptions;

  /**
   * 模糊激活策略。
   * 
   * 默认值：BlurStyleActivePolicy.ALWAYS_ACTIVE
   *
   * @default BlurStyleActivePolicy.ALWAYS_ACTIVE
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 14 dynamic
   */
  policy?: BlurStyleActivePolicy;

  /**
   * 模糊不生效时使用的背景色。该参数需配合policy参数使用。当policy使模糊失效时，组件模糊效果会被移除。如果设置了inactiveColor，会使用inactiveColor作为组件背景色；如果未设置
   * inactiveColor，组件背景色恢复为默认透明色。默认不设置inactiveColor背景色。
   *
   * @default Color.Transparent
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 14 dynamic
   */
  inactiveColor?: ResourceColor;
}

/**
 * 前景效果参数，用于配置组件前景的模糊半径，控制前景内容的模糊程度。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface ForegroundEffectOptions {

  /**
   * 模糊半径，设置后组件前景呈现模糊效果，数值越大模糊程度越高。取值范围：[0, +∞)，0表示不产生模糊效果。传入负数时自动修正为0。仅在组件范围内生效，与backgroundBlur等效果类接口连用时超出组件范围的效果无法生效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  radius: number;
}

/**
 * 选择器组件的文本样式，用于配置选择器中显示文本的外观属性。
 *
 * @interface PickerTextStyle
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @since 10
 */
/**
 * 选择器组件的文本样式，用于配置选择器中显示文本的外观属性。
 *
 * @interface PickerTextStyle
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 11 dynamic
 */
declare interface PickerTextStyle {

  /**
   * 选择器文本颜色。
   *
   * @type { ?ResourceColor }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @since 10
   */
  /**
   * 文本颜色，用于自定义选择器中文字的颜色。
   *
   * @type { ?ResourceColor }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 11 dynamic
   */
  color?: ResourceColor;

  /**
   * 选择器文本字体样式。
   * 仅支持size和weight。
   *
   * @type { ?Font }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @since 10
   */
  /**
   * 文本样式，包括字体大小、字体粗细、字体族等属性。
   *
   * @type { ?Font }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 11 dynamic
   */
  font?: Font;
}

/**
 * 提供选择器按钮样式的接口。
 *
 * @interface PickerDialogButtonStyle
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface PickerDialogButtonStyle {

  /**
   * 描述按钮样式。
   *
   * @type { ?ButtonType }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  type?: ButtonType;

  /**
   * 描述按钮样式。
   *
   * @type { ?ButtonStyleMode }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  style?: ButtonStyleMode;

  /**
   * 描述按钮角色。
   *
   * @type { ?ButtonRole }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  role?: ButtonRole;

  /**
   * 描述按钮文本大小。
   *
   * @type { ?Length }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  fontSize?: Length;

  /**
   * 描述按钮文本颜色。
   *
   * @type { ?ResourceColor }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  fontColor?: ResourceColor;

  /**
   * 描述按钮字体粗细。
   *
   * @type { ?(FontWeight | number | string) }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  fontWeight?: FontWeight | number | string;

  /**
   * 描述按钮字体样式。
   *
   * @type { ?FontStyle }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  fontStyle?: FontStyle;

  /**
   * 描述按钮字体族。
   *
   * @type { ?(Resource | string) }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  fontFamily?: Resource | string;

  /**
   * 描述按钮背景颜色。
   *
   * @type { ?ResourceColor }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  backgroundColor?: ResourceColor;

  /**
   * 圆角半径，用于设置按钮的圆角大小。
   *
   * @type { ?(Length | BorderRadiuses) }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  borderRadius?: Length | BorderRadiuses;

  /**
   * 控制弹出弹窗后，Enter键是否默认由该按钮响应。
   *
   * @type { ?boolean }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  primary?: boolean;
}

/**
 * 阴影类型。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare enum ShadowType {
  /**
   * 颜色阴影，基于指定颜色值绘制阴影效果。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  COLOR = 0,

  /**
   * 模糊阴影，基于组件内容模糊绘制阴影效果。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  BLUR = 1
}

/**
 * 阴影属性集合，用于设置阴影的模糊半径、阴影的颜色、X轴和Y轴的偏移量。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 7 dynamic
 */
declare interface ShadowOptions {
  /**
   * 阴影模糊半径。
   *
   * 取值范围：[0, +∞)，API版本26.0.0开始取值范围变更为(-∞, +∞)
   *
   * 单位：px
   *
   * **说明：**
   *
   * API版本26.0.0之前，设置小于0的值时，按值为0处理，此时不绘制阴影。从API版本26.0.0开始，设置的值即为最终取值，值为0时仍绘制阴影，设置负数值时不绘制阴影。
   *
   * 如需使用vp单位的数值可用[vp2px]{@link UIContext#vp2px}进行转换。
   *
   * 如果radius为Resource类型，则传入的值需为number类型。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  radius: number | Resource;

  /**
   * 阴影类型。
   * 
   * 默认值：COLOR
   *
   * @default ShadowType.COLOR
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  type?: ShadowType;

  /**
   * 阴影的颜色。
   * 
   * 默认为黑色。 
   * 
   * **说明：** 
   * 
   * 从API version 11开始，该接口支持使用ColoringStrategy实现智能取色，智能取色功能不支持在ArkTS卡片、[textShadow]{@link TextAttribute#textShadow}中使用。
   * 
   * 当前仅支持平均取色和主色取色，智能取色区域为shadow绘制区域。
   * 
   * 支持使用'average'字符串触发智能平均取色模式，支持使用'primary'字符串触发智能主色模式。
   *
   * @type { ?(Color | string | Resource) } [since 7 - 10]
   * @type { ?(Color | string | Resource| ColoringStrategy) } [since 11]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  color?: Color | string | Resource | ColoringStrategy;

  /**
   * 阴影的X轴偏移量。
   *
   * 默认值：0
   *
   * 单位：px
   *
   * **说明：**
   *
   * 如需使用vp单位的数值可用[vp2px]{@link UIContext#vp2px}进行转换。
   *
   * 如果offsetX为Resource类型，则传入的值需为number类型。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  offsetX?: number | Resource;

  /**
   * 阴影的Y轴偏移量。
   *
   * 默认值：0
   *
   * 单位：px
   *
   * **说明：**
   *
   * 如需使用vp单位的数值可用[vp2px]{@link UIContext#vp2px}进行转换。
   *
   * 如果offsetY为Resource类型，则传入的值需为number类型。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  offsetY?: number | Resource;

  /**
   * 阴影是否内部填充。true表示阴影在内部填充，false表示阴影在外部填充。
   * 
   * 默认值：false。
   * 
   * **说明：**
   * 
   * [textShadow]{@link TextAttribute#textShadow}中该字段不生效。
   *
   * @default false
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  fill?: boolean;
}

/**
 * 组件阴影效果。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare enum ShadowStyle {
  /**
   * 超小阴影。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  OUTER_DEFAULT_XS = 0,

  /**
   * 小阴影。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  OUTER_DEFAULT_SM = 1,

  /**
   * 中阴影。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  OUTER_DEFAULT_MD = 2,

  /**
   * 大阴影。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  OUTER_DEFAULT_LG = 3,

  /**
   * 浮动小阴影。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  OUTER_FLOATING_SM = 4,

  /**
   * 浮动中阴影。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  OUTER_FLOATING_MD = 5
}

/**
 * 投影样式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form [since 23]
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare interface MultiShadowOptions {
  /**
   * 投影模糊半径。
   * API version 10及以前，5；API version 11及以后，。
   * 单位为：vp。取值约束：(0, +∞)。默认值：20。
   * <br>设置小于等于0的值时，按默认值显示。
   *
   * @default 5 [since 10 - 10]
   * @default 20 [since 11]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form [since 23]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  radius?: number | Resource;
  /**
   * X轴偏移量。
   * 单位为：vp。默认值：5。
   *
   * @default 5
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form [since 23]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  offsetX?: number | Resource;

  /**
   * Y轴偏移量。
   * 单位为：vp。默认值：5。
   *
   * @default 5
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form [since 23]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  offsetY?: number | Resource;
}

/**
 * 扩展安全区域的枚举类型。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform [since 11]
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare enum SafeAreaType {

  /**
   * 系统默认非安全区域，包括状态栏、导航栏。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  SYSTEM = 0,

  /**
   * 设备的非安全区域，例如刘海屏或挖孔屏区域。未添加Metadata配置项时，CUTOUT类型不生效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  CUTOUT = 1,

  /**
   * 软键盘区域。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  KEYBOARD = 2
}

/**
 * 扩展安全区域的边缘。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform [since 11]
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare enum SafeAreaEdge {

  /**
   * 上方区域。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  TOP = 0,

  /**
   * 下方区域。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  BOTTOM = 1,

  /**
   * 前部区域。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  START = 2,

  /**
   * 尾部区域。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  END = 3
}

/**
 * 沿边方向的内容对齐方式。上、下边沿水平方向对齐；起始边、结束边沿垂直方向对齐。
 *
 * 上述“上、下边”指top、bottom配置的内容。枚举START、END表示沿边方向的对齐位置，与start、end边配置不同。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @systemapi
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
declare enum SafeAreaInsetAlignment {
  /**
   * 对齐到沿边方向的起点。
   * 上、下边在从左到右布局时靠左，在从右到左布局时靠右；起始边、结束边靠上。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  START = 0,

  /**
   * 在沿边方向居中对齐。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  CENTER = 1,

  /**
   * 对齐到沿边方向的终点。
   * 上、下边在从左到右布局时靠右，在从右到左布局时靠左；起始边、结束边靠下。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  END = 2
}

/**
 * 单个边缘内容及其布局配置。
 *
 * 边缘内容以设置safeAreaInset的组件扣除border和普通padding后的区域为定位基准；主体内容是该组件原有的子组件。top、
 * bottom的占用为根组件实测高度（含上下margin）加spacing，start、end的占用为根组件实测宽度（含左右margin）加spacing。
 * spacing在内容测量后计入占用，只增加向内预留的空间，不改变边缘内容的测量范围或附着位置。参见示例1。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @systemapi
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
declare interface SafeAreaInsetEdgeConfig {
  /**
   * 用于创建该边内容的必填构建函数。构建结果为空时清除该边，不影响其他有效边。
   * 该边预留的空间等于内容在垂直于附着边方向上的实测尺寸加上spacing。每边builder应生成一个根组件，
   * 可以是普通组件或自定义组件。多个组件应由容器组成单根；多根构建结果不作保证。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  content: CustomBuilder;

  /**
   * 边缘内容与主体内容之间、指向容器内部的间隔。支持的单位为vp、px、fp、lpx，取值须为非负有限值；不支持百分比或资源值。
   * 默认值：0vp。省略或传入非法值时回退为0vp，不清除有效内容。间隔在内容测量之后计入占用，不预先扣减内容的测量空间。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  spacing?: LengthMetrics;

  /**
   * 内容沿附着边的对齐方式。默认值：SafeAreaInsetAlignment.CENTER。
   * 省略或传入非法值时回退为SafeAreaInsetAlignment.CENTER，不清除有效内容。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  alignment?: SafeAreaInsetAlignment;
}

/**
 * 组件四边的完整边缘内容配置。
 *
 * 各边内容独立测量、定位，不会在交角处自动避让。内容尺寸或对齐位置使其相交时，会发生重叠；
 * 可通过调整内容尺寸或对齐方式避免重叠。参见示例2。
 *
 * **系统接口：** 此接口为系统接口。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @systemapi
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
declare interface SafeAreaInsetOptions {
  /**
   * 附着在物理上边的内容配置。默认值：undefined，不设置该边内容。省略该边、传入undefined、
   * null或非法边配置时清除该边原有内容，不影响其他有效边。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  top?: SafeAreaInsetEdgeConfig;

  /**
   * 附着在逻辑结束边的内容配置：从左到右布局时为右边，从右到左布局时为左边。默认值：undefined，不设置该边内容。
   * 省略该边、传入undefined、null或非法边配置时清除该边原有内容，不影响其他有效边。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  end?: SafeAreaInsetEdgeConfig;

  /**
   * 附着在物理下边的内容配置。默认值：undefined，不设置该边内容。省略该边、传入undefined、
   * null或非法边配置时清除该边原有内容，不影响其他有效边。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  bottom?: SafeAreaInsetEdgeConfig;

  /**
   * 附着在逻辑起始边的内容配置：从左到右布局时为左边，从右到左布局时为右边。默认值：undefined，不设置该边内容。
   * 省略该边、传入undefined、null或非法边配置时清除该边原有内容，不影响其他有效边。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  start?: SafeAreaInsetEdgeConfig;
}

/**
 * 扩展布局安全区域的枚举类型。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare enum LayoutSafeAreaType {

  /**
   * 设置后，组件的布局范围可扩展至组件级安全区（[safeAreaPadding()]{@link CommonMethod#safeAreaPadding}）
   * 和页面级安全区（状态栏、导航栏、挖孔区）。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  SYSTEM = 0
}

/**
 * 扩展布局安全区域的边缘。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare enum LayoutSafeAreaEdge {

  /**
   * 上方区域。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  TOP = 0,

  /**
   * 下方区域。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  BOTTOM = 1,

  /**
   * 前部区域。LTR模式时表示左侧区域，RTL模式表示右侧区域。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  START = 2,

  /**
   * 尾部区域。LTR模式时表示右侧区域，RTL模式表示左侧区域。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  END = 3,

  /**
   * 垂直区域。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  VERTICAL = 4,

  /**
   * 水平区域。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  HORIZONTAL = 5,

  /**
   * 全部边缘。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  ALL = 6
}

/**
 * 指定半模态的高度。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare enum SheetSize {
  /**
   * 指定半模态高度为半模态所在窗口的60%。
   * 
   * 在TV设备上半模态高度为半模态所在窗口的50%。
   * 
   * **说明：**
   * 
   * 居中弹窗和跟手弹窗设置此值无效，显示默认高度560vp。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  MEDIUM = 0,

  /**
   * 指定半模态高度几乎为半模态所在窗口的高度。
   * 
   * 在TV设备上半模态高度为半模态所在窗口的高度。
   * 
   * **说明：**
   * 
   * 居中弹窗和跟手弹窗设置此值无效，显示默认高度560vp。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  LARGE = 1,

  /**
   * 指定半模态高度为适应内容的高度。
   * 
   * **说明：**
   * 
   * 1. FIT_CONTENT是半模态容器高度去适应子builder根节点的布局。此场景下builder根节点的高度不能使用百分比，两者不能相互依赖彼此的布局。
   * 2. 如果半模态使用SheetSize.FIT_CONTENT自适应模式，且类型设置为居中弹窗或跟手弹窗，API version 22及之前版本，高度大于最大高度，则显示最大高度，高度小于最小高度，则显示最小高度。
   * 
   * API version 23开始，高度大于最大高度，则显示最大高度，高度小于最小高度，按照实际自适应高度生效。
   * 
   * 其中居中弹窗和跟手弹窗最小高度为320vp，最大高度为窗口短边的90%。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  FIT_CONTENT = 2
}

/**
 * 基础事件类型。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 8 dynamic
 */
declare interface BaseEvent {

  /**
   * 触发手势事件的元素对象。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  target: EventTarget;

  /**
   * 事件时间戳，触发事件时距离系统启动的时间间隔。
   * 
   * 单位：ns
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  timestamp: number;

  /**
   * 事件输入设备的类型。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  source: SourceType;

  /**
   * 水平轴值。
   * 
   * 默认值：0
   * 
   * **说明：**
   * 
   * 当前仅在鼠标滚轮或触控板双指滑动触发的Pan手势，或使用Ctrl+鼠标滚轮触发的Pinch手势中可以获取。
   * 
   * 对于Shift+鼠标滚轮触发的横向滚动场景，axisHorizontal为0，滚动值体现在axisVertical中。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 12 dynamic
   */
  axisHorizontal?: number;

  /**
   * 垂直轴值。
   * 
   * 默认值：0
   * 
   * **说明：**
   * 
   * 当前仅在鼠标滚轮或触控板双指滑动触发的Pan手势，或使用Ctrl+鼠标滚轮触发的Pinch手势中可以获取。
   * 
   * 对于Shift+鼠标滚轮触发的横向滚动场景，滚动值体现在axisVertical中。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 12 dynamic
   */
  axisVertical?: number;

  /**
   * 双指缩放比例。
   * 
   * 默认值：0
   * 
   * **说明：**
   * 
   * 仅在触控板上通过双指缩放操作触发的Pinch手势，或在轴事件中，可以获取该值；在其他场景下，获取到的将是默认值。
   * 
   * 缩放比例是指在双指缩放事件触发过程中，双指当前距离与最初按下时距离的比值。
   * 
   * 取值范围：[0, +∞)
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 21 dynamic
   */
  axisPinch?: number;

  /**
   * 按压的压力大小。
   * 
   * 默认值：0
   * 
   * 取值范围：[0,1]，典型值0.913168，压感大小与数值正相关。在部分设备中，由于设备的硬件参数配置不同，可能会返回大于1的值。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  pressure: number;

  /**
   * 手写笔在设备平面上的投影与设备平面X轴的夹角。
   * 
   * 单位：deg
   * 
   * 默认值：0
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  tiltX: number;

  /**
   * 手写笔在设备平面上的投影与设备平面Y轴的夹角。
   * 
   * 单位：deg
   * 
   * 默认值：0
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  tiltY: number;

  /**
   * 手写笔与设备平面的夹角。
   * 
   * 单位：deg
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 17 dynamic
   */
  rollAngle?: number;

  /**
   * 事件输入源的类型。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  sourceTool: SourceTool;

  /**
   * 获取功能键按压状态。报错信息请参考以下错误码。支持功能键'Ctrl'\|'Alt'\|'Shift'。
   * 
   * > **说明：**
   * >
   * > 此接口不支持在手写笔场景下使用。
   *
   * @param { Array<string> } keys - 功能键列表。
   * @returns { boolean } 返回功能键按压状态。当功能键均处于按压状态时返回true，否则返回false。
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Incorrect parameter types. 2. Parameter
   *     verification failed.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  getModifierKeyState?(keys: Array<string>): boolean;

  /**
   * 触发当前事件的输入设备ID。
   * 
   * 默认值：0
   * 
   * 取值范围：[0, +∞)
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  deviceId?: number;

  /**
   * 事件发生的屏幕ID。  
   * 
   * 默认值：0
   * 
   * 取值范围：[0, +∞)
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  targetDisplayId?: number;
}

/**
 * 图片边框或者渐变色边框设置接口。
 *
 * @interface BorderImageOption
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @form
 * @since 9
 */
/**
 * 图片边框或者渐变色边框设置接口。
 *
 * @interface BorderImageOption
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform
 * @form
 * @since 10
 */
/**
 * 图片边框或者渐变色边框设置接口。
 *
 * @interface BorderImageOption
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform
 * @form
 * @atomicservice
 * @since 11 dynamic
 */
declare interface BorderImageOption {

  /**
   * 设置边框图片左上角、右上角、左下角以及右下角的切割宽高。
   *
   * 默认值：0
   *
   * **说明：**
   *
   * 设置负数时取默认值。
   *
   * 参数类型为[Length]{@link Length}时，统一设置四个角的宽高。
   *
   * 参数类型为[EdgeWidths]{@link EdgeWidths}时：
   *
   * - Top：设置图片上侧被切割的高。
   *
   * - Bottom：设置图片下侧被切割的高。
   *
   * - Left：设置图片左侧被切割的宽。
   *
   * - Right：设置图片右侧被切割的宽。
   *
   * 参数类型为[LocalizedEdgeWidths]{@link LocalizedEdgeWidths}<sup>12+</sup>时：
   *
   * - Top：设置图片上侧被切割的高。
   *
   * - Bottom：设置图片下侧被切割的高。
   *
   * - Start：设置图片左侧被切割的宽。
   *
   * 从右至左显示语言模式下为设置图片右侧被切割的宽。
   *
   * - End：设置图片右侧被切割的宽。
   *
   * 从右至左显示语言模式下为设置图片左侧被切割的宽。
   *
   * @type { ?(Length | EdgeWidths) }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @form
   * @since 9
   */
  /**
   * 设置边框图片左上角、右上角、左下角以及右下角的切割宽高。
   *
   * 默认值：0
   *
   * **说明：**
   *
   * 设置负数时取默认值。
   *
   * 参数类型为[Length]{@link Length}时，统一设置四个角的宽高。
   *
   * 参数类型为[EdgeWidths]{@link EdgeWidths}时：
   *
   * - Top：设置图片上侧被切割的高。
   *
   * - Bottom：设置图片下侧被切割的高。
   *
   * - Left：设置图片左侧被切割的宽。
   *
   * - Right：设置图片右侧被切割的宽。
   *
   * 参数类型为[LocalizedEdgeWidths]{@link LocalizedEdgeWidths}<sup>12+</sup>时：
   *
   * - Top：设置图片上侧被切割的高。
   *
   * - Bottom：设置图片下侧被切割的高。
   *
   * - Start：设置图片左侧被切割的宽。
   *
   * 从右至左显示语言模式下为设置图片右侧被切割的宽。
   *
   * - End：设置图片右侧被切割的宽。
   *
   * 从右至左显示语言模式下为设置图片左侧被切割的宽。
   *
   * @type { ?(Length | EdgeWidths) }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform
   * @form
   * @since 10
   */
  /**
   * 设置边框图片左上角、右上角、左下角以及右下角的切割宽高。
   *
   * 默认值：0
   *
   * **说明：**
   *
   * 设置负数时取默认值。
   *
   * 参数类型为[Length]{@link Length}时，统一设置四个角的宽高。
   *
   * 参数类型为[EdgeWidths]{@link EdgeWidths}时：
   *
   * - Top：设置图片上侧被切割的高。
   *
   * - Bottom：设置图片下侧被切割的高。
   *
   * - Left：设置图片左侧被切割的宽。
   *
   * - Right：设置图片右侧被切割的宽。
   *
   * 参数类型为[LocalizedEdgeWidths]{@link LocalizedEdgeWidths}<sup>12+</sup>时：
   *
   * - Top：设置图片上侧被切割的高。
   *
   * - Bottom：设置图片下侧被切割的高。
   *
   * - Start：设置图片左侧被切割的宽。
   *
   * 从右至左显示语言模式下为设置图片右侧被切割的宽。
   *
   * - End：设置图片右侧被切割的宽。
   *
   * 从右至左显示语言模式下为设置图片左侧被切割的宽。
   *
   * @type { ?(Length | EdgeWidths) }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform
   * @form
   * @atomicservice
   * @since 11
   */
  /**
   * 设置边框图片左上角、右上角、左下角以及右下角的切割宽高。
   *
   * 默认值：0
   *
   * **说明：**
   *
   * 设置负数时取默认值。
   *
   * 参数类型为[Length]{@link Length}时，统一设置四个角的宽高。
   *
   * 参数类型为[EdgeWidths]{@link EdgeWidths}时：
   *
   * - Top：设置图片上侧被切割的高。
   *
   * - Bottom：设置图片下侧被切割的高。
   *
   * - Left：设置图片左侧被切割的宽。
   *
   * - Right：设置图片右侧被切割的宽。
   *
   * 参数类型为[LocalizedEdgeWidths]{@link LocalizedEdgeWidths}<sup>12+</sup>时：
   *
   * - Top：设置图片上侧被切割的高。
   *
   * - Bottom：设置图片下侧被切割的高。
   *
   * - Start：设置图片左侧被切割的宽。
   *
   * 从右至左显示语言模式下为设置图片右侧被切割的宽。
   *
   * - End：设置图片右侧被切割的宽。
   *
   * 从右至左显示语言模式下为设置图片左侧被切割的宽。
   *
   * @type { ?(Length | EdgeWidths | LocalizedEdgeWidths) }
   * @default 0
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform
   * @form
   * @atomicservice
   * @since 12 dynamic
   */
  slice?: Length | EdgeWidths | LocalizedEdgeWidths;

  /**
   * 设置被切割的图片在边框上的重复方式。
   *
   * 默认值：RepeatMode.Stretch
   *
   * @type { ?RepeatMode }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @form
   * @since 9
   */
  /**
   * 设置被切割的图片在边框上的重复方式。
   *
   * 默认值：RepeatMode.Stretch
   *
   * @type { ?RepeatMode }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform
   * @form
   * @since 10
   */
  /**
   * 设置被切割的图片在边框上的重复方式。
   *
   * 默认值：RepeatMode.Stretch
   *
   * @type { ?RepeatMode }
   * @default RepeatMode.Stretch
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform
   * @form
   * @atomicservice
   * @since 11 dynamic
   */
  repeat?: RepeatMode;

  /**
   * 边框图源或者渐变色设置。参数类型为string类型时，用于设置边框图源，引用方式请参考[加载图片资源](docroot://ui/arkts-graphics-display.md#加载图片资源)。
   *
   * 默认值：undefined（不设置边框图源）
   *
   * **说明：**
   *
   * 边框图源仅适用于容器组件，如[Row]{@link @global:Row}、[Column]{@link @global:Column}、[Flex]{@link @global:Flex}，在非容器组件上使用会失效。
   *
   * @type { ?(string | Resource | LinearGradient) }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @form
   * @since 9
   */
  /**
   * 边框图源或者渐变色设置。参数类型为string类型时，用于设置边框图源，引用方式请参考[加载图片资源](docroot://ui/arkts-graphics-display.md#加载图片资源)。
   *
   * 默认值：undefined（不设置边框图源）
   *
   * **说明：**
   *
   * 边框图源仅适用于容器组件，如[Row]{@link @global:Row}、[Column]{@link @global:Column}、[Flex]{@link @global:Flex}，在非容器组件上使用会失效。
   *
   * @type { ?(string | Resource | LinearGradient) }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform
   * @form
   * @since 10
   */
  /**
   * 边框图源或者渐变色设置。参数类型为string类型时，用于设置边框图源，引用方式请参考[加载图片资源](docroot://ui/arkts-graphics-display.md#加载图片资源)。
   *
   * 默认值：undefined（不设置边框图源）
   *
   * **说明：**
   *
   * 边框图源仅适用于容器组件，如[Row]{@link @global:Row}、[Column]{@link @global:Column}、[Flex]{@link @global:Flex}，在非容器组件上使用会失效。
   *
   * @type { ?(string | Resource | LinearGradient) }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform
   * @form
   * @atomicservice
   * @since 11 dynamic
   */
  source?: string | Resource | LinearGradient;

  /**
   * 设置图片边框宽度。
   *
   * 默认值：0
   *
   * **说明：**
   *
   * 设置负数时取默认值。
   *
   * 参数类型为[Length]{@link Length}时，统一设置四条边框的宽度。
   *
   * 参数类型为[EdgeWidths]{@link EdgeWidths}时：
   *
   * - Top：设置图片边框上边框的宽。
   *
   * - Bottom：设置图片边框下边框的宽。
   *
   * - Left：设置图片边框左边框的宽。
   *
   * - Right：设置图片边框右边框的宽。
   *
   * 参数类型为[LocalizedEdgeWidths]{@link LocalizedEdgeWidths}<sup>12+</sup>时：
   *
   * - Top：设置图片边框上边框的宽。
   *
   * - Bottom：设置图片边框下边框的宽。
   *
   * - Start：设置图片边框左边框的宽。
   *
   * 从右至左显示语言模式下为设置图片边框右边框宽。
   *
   * - End：设置图片边框右边框宽。
   *
   * 从右至左显示语言模式下为设置图片边框左边框的宽。
   *
   * @type { ?(Length | EdgeWidths) }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @form
   * @since 9
   */
  /**
   * 设置图片边框宽度。
   *
   * 默认值：0
   *
   * **说明：**
   *
   * 设置负数时取默认值。
   *
   * 参数类型为[Length]{@link Length}时，统一设置四条边框的宽度。
   *
   * 参数类型为[EdgeWidths]{@link EdgeWidths}时：
   *
   * - Top：设置图片边框上边框的宽。
   *
   * - Bottom：设置图片边框下边框的宽。
   *
   * - Left：设置图片边框左边框的宽。
   *
   * - Right：设置图片边框右边框的宽。
   *
   * 参数类型为[LocalizedEdgeWidths]{@link LocalizedEdgeWidths}<sup>12+</sup>时：
   *
   * - Top：设置图片边框上边框的宽。
   *
   * - Bottom：设置图片边框下边框的宽。
   *
   * - Start：设置图片边框左边框的宽。
   *
   * 从右至左显示语言模式下为设置图片边框右边框宽。
   *
   * - End：设置图片边框右边框宽。
   *
   * 从右至左显示语言模式下为设置图片边框左边框的宽。
   *
   * @type { ?(Length | EdgeWidths) }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform
   * @form
   * @since 10
   */
  /**
   * 设置图片边框宽度。
   *
   * 默认值：0
   *
   * **说明：**
   *
   * 设置负数时取默认值。
   *
   * 参数类型为[Length]{@link Length}时，统一设置四条边框的宽度。
   *
   * 参数类型为[EdgeWidths]{@link EdgeWidths}时：
   *
   * - Top：设置图片边框上边框的宽。
   *
   * - Bottom：设置图片边框下边框的宽。
   *
   * - Left：设置图片边框左边框的宽。
   *
   * - Right：设置图片边框右边框的宽。
   *
   * 参数类型为[LocalizedEdgeWidths]{@link LocalizedEdgeWidths}<sup>12+</sup>时：
   *
   * - Top：设置图片边框上边框的宽。
   *
   * - Bottom：设置图片边框下边框的宽。
   *
   * - Start：设置图片边框左边框的宽。
   *
   * 从右至左显示语言模式下为设置图片边框右边框宽。
   *
   * - End：设置图片边框右边框宽。
   *
   * 从右至左显示语言模式下为设置图片边框左边框的宽。
   *
   * @type { ?(Length | EdgeWidths) }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform
   * @form
   * @atomicservice
   * @since 11
   */
  /**
   * 设置图片边框宽度。
   *
   * 默认值：0
   *
   * **说明：**
   *
   * 设置负数时取默认值。
   *
   * 参数类型为[Length]{@link Length}时，统一设置四条边框的宽度。
   *
   * 参数类型为[EdgeWidths]{@link EdgeWidths}时：
   *
   * - Top：设置图片边框上边框的宽。
   *
   * - Bottom：设置图片边框下边框的宽。
   *
   * - Left：设置图片边框左边框的宽。
   *
   * - Right：设置图片边框右边框的宽。
   *
   * 参数类型为[LocalizedEdgeWidths]{@link LocalizedEdgeWidths}<sup>12+</sup>时：
   *
   * - Top：设置图片边框上边框的宽。
   *
   * - Bottom：设置图片边框下边框的宽。
   *
   * - Start：设置图片边框左边框的宽。
   *
   * 从右至左显示语言模式下为设置图片边框右边框宽。
   *
   * - End：设置图片边框右边框宽。
   *
   * 从右至左显示语言模式下为设置图片边框左边框的宽。
   *
   * @type { ?(Length | EdgeWidths | LocalizedEdgeWidths) }
   * @default 0
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform
   * @form
   * @atomicservice
   * @since 12 dynamic
   */
  width?: Length | EdgeWidths | LocalizedEdgeWidths;

  /**
   * 设置边框图片向外延伸距离。
   *
   * 默认值：0
   *
   * **说明：**
   *
   * 设置负数时取默认值。
   *
   * 参数类型为[Length]{@link Length}时，统一设置四条边框的向外延伸距离。
   *
   * 参数类型为[EdgeWidths]{@link EdgeWidths}时：
   *
   * - Top：设置边框图片上边框向外延伸的距离。
   *
   * - Bottom：设置边框图片下边框向外延伸的距离。
   *
   * - Left：设置边框图片左边框向外延伸的距离。
   *
   * - Right：设置边框图片右边框向外延伸的距离。
   *
   * 参数类型为[LocalizedEdgeWidths]{@link LocalizedEdgeWidths}<sup>12+</sup>时：
   *
   * - Top：设置边框图片上边框向外延伸的距离。
   *
   * - Bottom：设置边框图片下边框向外延伸的距离。
   *
   * - Start：设置边框图片左边框向外延伸的距离。
   *
   * 从右至左显示语言模式下为设置边框图片右边框向外延伸的距离。
   *
   * - End：设置边框图片右边框向外延伸的距离。
   *
   * 从右至左显示语言模式下为设置边框图片左边框向外延伸的距离。
   *
   * @type { ?(Length | EdgeWidths) }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @form
   * @since 9
   */
  /**
   * 设置边框图片向外延伸距离。
   *
   * 默认值：0
   *
   * **说明：**
   *
   * 设置负数时取默认值。
   *
   * 参数类型为[Length]{@link Length}时，统一设置四条边框的向外延伸距离。
   *
   * 参数类型为[EdgeWidths]{@link EdgeWidths}时：
   *
   * - Top：设置边框图片上边框向外延伸的距离。
   *
   * - Bottom：设置边框图片下边框向外延伸的距离。
   *
   * - Left：设置边框图片左边框向外延伸的距离。
   *
   * - Right：设置边框图片右边框向外延伸的距离。
   *
   * 参数类型为[LocalizedEdgeWidths]{@link LocalizedEdgeWidths}<sup>12+</sup>时：
   *
   * - Top：设置边框图片上边框向外延伸的距离。
   *
   * - Bottom：设置边框图片下边框向外延伸的距离。
   *
   * - Start：设置边框图片左边框向外延伸的距离。
   *
   * 从右至左显示语言模式下为设置边框图片右边框向外延伸的距离。
   *
   * - End：设置边框图片右边框向外延伸的距离。
   *
   * 从右至左显示语言模式下为设置边框图片左边框向外延伸的距离。
   *
   * @type { ?(Length | EdgeWidths) }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform
   * @form
   * @since 10
   */
  /**
   * 设置边框图片向外延伸距离。
   *
   * 默认值：0
   *
   * **说明：**
   *
   * 设置负数时取默认值。
   *
   * 参数类型为[Length]{@link Length}时，统一设置四条边框的向外延伸距离。
   *
   * 参数类型为[EdgeWidths]{@link EdgeWidths}时：
   *
   * - Top：设置边框图片上边框向外延伸的距离。
   *
   * - Bottom：设置边框图片下边框向外延伸的距离。
   *
   * - Left：设置边框图片左边框向外延伸的距离。
   *
   * - Right：设置边框图片右边框向外延伸的距离。
   *
   * 参数类型为[LocalizedEdgeWidths]{@link LocalizedEdgeWidths}<sup>12+</sup>时：
   *
   * - Top：设置边框图片上边框向外延伸的距离。
   *
   * - Bottom：设置边框图片下边框向外延伸的距离。
   *
   * - Start：设置边框图片左边框向外延伸的距离。
   *
   * 从右至左显示语言模式下为设置边框图片右边框向外延伸的距离。
   *
   * - End：设置边框图片右边框向外延伸的距离。
   *
   * 从右至左显示语言模式下为设置边框图片左边框向外延伸的距离。
   *
   * @type { ?(Length | EdgeWidths) }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform
   * @form
   * @atomicservice
   * @since 11
   */
  /**
   * 设置边框图片向外延伸距离。
   *
   * 默认值：0
   *
   * **说明：**
   *
   * 设置负数时取默认值。
   *
   * 参数类型为[Length]{@link Length}时，统一设置四条边框的向外延伸距离。
   *
   * 参数类型为[EdgeWidths]{@link EdgeWidths}时：
   *
   * - Top：设置边框图片上边框向外延伸的距离。
   *
   * - Bottom：设置边框图片下边框向外延伸的距离。
   *
   * - Left：设置边框图片左边框向外延伸的距离。
   *
   * - Right：设置边框图片右边框向外延伸的距离。
   *
   * 参数类型为[LocalizedEdgeWidths]{@link LocalizedEdgeWidths}<sup>12+</sup>时：
   *
   * - Top：设置边框图片上边框向外延伸的距离。
   *
   * - Bottom：设置边框图片下边框向外延伸的距离。
   *
   * - Start：设置边框图片左边框向外延伸的距离。
   *
   * 从右至左显示语言模式下为设置边框图片右边框向外延伸的距离。
   *
   * - End：设置边框图片右边框向外延伸的距离。
   *
   * 从右至左显示语言模式下为设置边框图片左边框向外延伸的距离。
   *
   * @type { ?(Length | EdgeWidths | LocalizedEdgeWidths) }
   * @default 0
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform
   * @form
   * @atomicservice
   * @since 12 dynamic
   */
  outset?: Length | EdgeWidths | LocalizedEdgeWidths;

  /**
   * 设置边框图片是否中心填充。true表示中心填充，false表示非中心填充。
   *
   * 默认值：false
   *
   * @type { ?boolean }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @form
   * @since 9
   */
  /**
   * 设置边框图片是否中心填充。true表示中心填充，false表示非中心填充。
   *
   * 默认值：false
   *
   * @type { ?boolean }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform
   * @form
   * @since 10
   */
  /**
   * 设置边框图片是否中心填充。true表示中心填充，false表示非中心填充。
   *
   * 默认值：false
   *
   * @type { ?boolean }
   * @default false
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform
   * @form
   * @atomicservice
   * @since 11 dynamic
   */
  fill?: boolean;
}

/**
 * 用于组件宽度和高度的布局策略。提供matchParent、wrapContent、fixAtIdealSize三种布局策略选项，分别用于组件自适应父组件布局、根据内容自适应但不超过父组件尺寸、根据内容自适应且可超过父组件尺寸的场景。
 *
 * > **说明：**
 * >
 * > - LayoutPolicy支持设置三种布局策略：matchParent（自适应父组件布局）、wrapContent（根据内容自适应但不超过父组件尺寸的布局）和fixAtIdealSize（根据内容自适应，可能超过父组件尺寸的布局）。具体示例代码参见[设置布局策略](docroot://reference/apis-arkui/arkui-ts/ts-universal-attributes-size.md#示例5设置布局策略)。
 * >
 * > - wrapContent和fixAtIdealSize场景，组件无法通过内容确定大小时，如果组件大小有默认值，则按照默认值进行测算，组件最终以默认大小显示；如果没有默认值，则按照宽高(0,0)进行测算，组件最终以零尺寸显示。
 * >
 * > - 容器设置wrapContent，并且有子组件设置matchParent时（包括仅一边设置matchParent），容器先由确定大小的子组件撑大，设置matchParent的子组件再匹配容器大小；如果没有确定大小的子组件，容器和
 * > 子组件大小均为0。
 * >
 * > - LayoutPolicy的设置会被constraintSize约束，即当同时设置LayoutPolicy和constraintSize时，constraintSize的约束优先生效。
 * >
 * > - 从API version 15开始，仅Row和Column组件的width和height属性支持设置LayoutPolicy类型参数，其他组件设置LayoutPolicy类型参数后与不设置宽度或高度表现一致；从API version 20开始，所有基础组件均支持设置LayoutPolicy类型参数。
 * >
 * > - 当Row、Column、Flex组件主轴尺寸自适应子组件，且子组件A仅交叉轴设置matchParent时，API版本26.0.0之前，子组件A不参与Row、Column、Flex组件的主轴尺寸测量过程，此时Row、Column
 * > 、Flex组件主轴方向不自适应子组件A的尺寸；从API版本26.0.0开始，子组件A会参与Row、Column、Flex组件的主轴尺寸测量过程，此时Row、Column、Flex组件主轴方向会自适应子组件A的尺寸。交叉轴方向同理。
 * > 具体变更效果参见
 * > [示例6（子组件单方向设置matchParent效果）](docroot://reference/apis-arkui/arkui-ts/ts-universal-attributes-size.md#示例6子组件单方向设置matchparent效果)。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 15 dynamic
 */
declare class LayoutPolicy {

  /**
   * 当前组件自适应父组件布局时，其大小与父组件内容区相等，不包括padding，border和safeAreaPadding。适用于需要组件填满父容器内容区的场景，例如列表项、卡片容器等。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 15 dynamic
   */
  static readonly matchParent: LayoutPolicy;

  /**
   * 当前组件自适应子组件（内容）时，其大小与子组件（内容）相等，并且其大小受父组件内容区大小约束。适用于需要根据内容自动调整大小但不能超出父容器的场景，例如文本容器、弹窗内容区等。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 20 dynamic
   */
  static readonly wrapContent: LayoutPolicy;

  /**
   * 当前组件自适应子组件（内容）时，其大小与子组件（内容）相等，并且其大小不受父组件内容区大小约束。适用于需要根据内容自动调整大小且可以超出父容器的场景，例如悬浮提示、下拉菜单等。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 20 dynamic
   */
  static readonly fixAtIdealSize: LayoutPolicy;
}

/**
 * 继承于[BaseEvent]{@link BaseEvent}。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 7 dynamic
 */
declare interface ClickEvent extends BaseEvent {

  /**
   * 点击位置在[全局坐标系](docroot://windowmanager/window-terminology.md#全局坐标系)中的X坐标。
   * 
   * 单位：vp
   * 
   * 取值范围：[0, +∞)
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  globalDisplayX?: number;

  /**
   * 点击位置在[全局坐标系](docroot://windowmanager/window-terminology.md#全局坐标系)中的Y坐标。
   * 
   * 单位：vp
   * 
   * 取值范围：[0, +∞)
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  globalDisplayY?: number;

  /**
   * 点击位置在当前应用屏幕坐标系中的X坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  displayX: number;

  /**
   * 点击位置在当前应用屏幕坐标系中的Y坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  displayY: number;

  /**
   * 点击位置在当前应用窗口坐标系中的X坐标。onClick的distanceThreshold设置后，点击位置为抬手点。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  windowX: number;

  /**
   * 点击位置在当前应用窗口坐标系中的Y坐标。onClick的distanceThreshold设置后，点击位置为抬手点。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  windowY: number;

  /**
   * 点击位置在当前应用窗口坐标系中的X坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @since 7 dynamiconly
   * @deprecated since 10
   * @useinstead ClickEvent#windowX
   */
  screenX: number;

  /**
   * 点击位置在当前应用窗口坐标系中的Y坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @since 7 dynamiconly
   * @deprecated since 10
   * @useinstead ClickEvent#windowY
   */
  screenY: number;

  /**
   * 点击位置在被点击元素为基准的[组件坐标系](docroot://ui/arkui-glossary.md#组件坐标系)中的X坐标。onClick的
   * [distanceThreshold]{@link CommonMethod#onClick(event: Callback<ClickEvent>, distanceThreshold: number)}设置后，点击位置为抬手
   * 点。触发事件的是键盘或手柄时，点击位置为被点击元素的中心点。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  x: number;

  /**
   * 点击位置在被点击元素为基准的[组件坐标系](docroot://ui/arkui-glossary.md#组件坐标系)中的Y坐标。onClick的distanceThreshold设置后，点击位置为抬手点。触发事件的是键盘或手柄
   * 时，点击位置为被点击元素的中心点。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  y: number;

  /**
   * 表示事件是由左手点击还是右手点击触发。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  hand?: InteractionHand;

  /**
   * 阻止默认事件。
   * 
   * **说明：** 该接口仅支持部分组件使用，当前支持组件：RichEditor、Hyperlink，不支持的组件使用时会抛出异常。暂不支持异步调用和提供Modifier接口。
   *
   * @throws { BusinessError } 100017 - Component does not support prevent function.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  preventDefault: () => void;

  /**
   * 获取点击位置相对于当前组件实时位置的左上角坐标。
   *
   * @returns { Coordinate2D } - 点击位置相对于当前组件实时位置的左上角坐标。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  getCurrentLocalPosition?(): Coordinate2D;
}

/**
 * 继承于[BaseEvent]{@link BaseEvent}。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare interface HoverEvent extends BaseEvent {

  /**
   * 鼠标光标或手写笔位置在当前组件为基准的[组件坐标系](docroot://ui/arkui-glossary.md#组件坐标系)中的X坐标。
   * 
   * 单位：vp
   * 
   * 取值范围：[0, +∞)
   * 
   * **原子化服务API：**  从API version 15开始，该接口支持在原子化服务中使用。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 15 dynamic
   */
  x?: number;

  /**
   * 鼠标光标或手写笔位置在当前组件为基准的[组件坐标系](docroot://ui/arkui-glossary.md#组件坐标系)中的Y坐标。
   * 
   * 单位：vp
   * 
   * 取值范围：[0, +∞)
   * 
   * **原子化服务API：**  从API version 15开始，该接口支持在原子化服务中使用。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 15 dynamic
   */
  y?: number;

  /**
   * 鼠标光标或手写笔位置在当前应用窗口坐标系中的X坐标。
   * 
   * 单位：vp
   * 
   * 取值范围：[0, +∞)
   * 
   * **原子化服务API：**  从API version 15开始，该接口支持在原子化服务中使用。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 15 dynamic
   */
  windowX?: number;

  /**
   * 鼠标光标或手写笔位置在当前应用窗口坐标系中的Y坐标。
   * 
   * 单位：vp
   * 
   * 取值范围：[0, +∞)
   * 
   * **原子化服务API：**  从API version 15开始，该接口支持在原子化服务中使用。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 15 dynamic
   */
  windowY?: number;

  /**
   * 鼠标光标或手写笔位置在当前应用屏幕坐标系中的X坐标。
   * 
   * 单位：vp
   * 
   * 取值范围：[0, +∞)
   * 
   * **原子化服务API：**  从API version 15开始，该接口支持在原子化服务中使用。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 15 dynamic
   */
  displayX?: number;

  /**
   * 鼠标光标或手写笔位置在当前应用屏幕坐标系中的Y坐标。
   * 
   * 单位：vp
   * 
   * 取值范围：[0, +∞)
   * 
   * **原子化服务API：**  从API version 15开始，该接口支持在原子化服务中使用。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 15 dynamic
   */
  displayY?: number;

  /**
   * 鼠标光标或手写笔位置在[全局坐标系](docroot://windowmanager/window-terminology.md#全局坐标系)中的X坐标。
   * 
   * 单位：vp
   * 
   * 取值范围：[0, +∞)
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 20 dynamic
   */
  globalDisplayX?: number;

  /**
   * 鼠标光标或手写笔位置在[全局坐标系](docroot://windowmanager/window-terminology.md#全局坐标系)中的Y坐标。
   * 
   * 单位：vp
   * 
   * 取值范围：[0, +∞)
   *
   * @type { ?number }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 20 dynamic
   */
  globalDisplayY?: number;

  /**
   * 阻塞[事件冒泡](docroot://ui/arkts-interaction-basic-principles.md#事件冒泡)。 
   * 
   * **原子化服务API：**  从API version 11开始，该接口支持在原子化服务中使用。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  stopPropagation: () => void;
}

/**
 * 继承于[BaseEvent]{@link BaseEvent}。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @atomicservice [since 11]
 * @since 8 dynamic
 */
declare interface MouseEvent extends BaseEvent {

  /**
   * 鼠标按键。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  button: MouseButton;

  /**
   * 鼠标动作。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  action: MouseAction;

  /**
   * 鼠标位置在[全局坐标系](docroot://windowmanager/window-terminology.md#全局坐标系)中的X坐标。
   * 
   * 单位：vp
   * 
   * 取值范围：[0, +∞)
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 20 dynamic
   */
  globalDisplayX?: number;

  /**
   * 鼠标位置在[全局坐标系](docroot://windowmanager/window-terminology.md#全局坐标系)中的Y坐标。
   * 
   * 单位：vp
   * 
   * 取值范围：[0, +∞)
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 20 dynamic
   */
  globalDisplayY?: number;

  /**
   * 鼠标位置在当前应用屏幕坐标系中的X坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  displayX: number;

  /**
   * 鼠标位置在当前应用屏幕坐标系中的Y坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  displayY: number;

  /**
   * 鼠标位置在当前应用窗口坐标系中的X坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  windowX: number;

  /**
   * 鼠标位置在当前应用窗口坐标系中的Y坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  windowY: number;

  /**
   * 鼠标位置在当前应用窗口坐标系中的X坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @since 8 dynamiconly
   * @deprecated since 10
   * @useinstead MouseEvent#windowX
   */
  screenX: number;

  /**
   * 鼠标位置在当前应用窗口坐标系中的Y坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @since 8 dynamiconly
   * @deprecated since 10
   * @useinstead MouseEvent#windowY
   */
  screenY: number;

  /**
   * 鼠标位置在事件响应组件为基准的[组件坐标系](docroot://ui/arkui-glossary.md#组件坐标系)中的X坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  x: number;

  /**
   * 鼠标位置在事件响应组件为基准的[组件坐标系](docroot://ui/arkui-glossary.md#组件坐标系)中的Y坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  y: number;

  /**
   * 阻塞[事件冒泡](docroot://ui/arkts-interaction-basic-principles.md#事件冒泡)。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  stopPropagation: () => void;

  /**
   * 鼠标设备在二维平面X轴的移动增量。其数值为鼠标硬件的原始移动数据，使用物理世界中鼠标移动的距离单位进行表示。上报数值由硬件本身决定，并非屏幕的物理/逻辑像素。
   * 
   * **说明：** API版本26.0.0之前，rawDeltaX的返回值并非鼠标硬件的原始移动数据，而是原始数据缩小了X倍，X为系统的显示大小比例。API版本26.0.0开始，rawDeltaX的返回值为鼠标硬件的原始移动数据。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 15 dynamic
   */
  rawDeltaX?: number;

  /**
   * 鼠标设备在二维平面Y轴的移动增量。其数值为鼠标硬件的原始移动数据，使用物理世界中鼠标移动的距离单位进行表示。上报数值由硬件本身决定，并非屏幕的物理/逻辑像素。
   * 
   * **说明：** API版本26.0.0之前，rawDeltaY的返回值并非鼠标硬件的原始移动数据，而是原始数据缩小了X倍，X为系统的显示大小比例。API版本26.0.0开始，rawDeltaY的返回值为鼠标硬件的原始移动数据。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 15 dynamic
   */
  rawDeltaY?: number;

  /**
   * 当前按下的鼠标按键集合。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 15 dynamic
   */
  pressedButtons?: MouseButton[];

  /**
   * 获取鼠标位置相对于当前组件实时位置的左上角坐标。
   *
   * @returns { Coordinate2D } 鼠标位置相对于当前组件实时位置的左上角坐标。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  getCurrentLocalPosition?(): Coordinate2D;

  /**
   * 用于事件处理的唯一标识。
   * 
   * 取值范围：[0, +∞)
   * 
   * **说明：** 在使用[postInputEventWithStrategy]{@link @ohos.arkui.node:BuilderNode.postInputEventWithStrategy}接口分发事件时会使用该字段，事件每分
   * 发一次字段会增加100000。
   * 
   * 多次使用相同的eventHandleId进行事件分发将导致事件响应异常。仅在构造事件的时候需要对此字段赋值，其余情况开发者无需处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 24 dynamic
   */
  eventHandleId?: number;

  /**
   * 获取当前帧的所有历史点信息。历史点可用于实现更平滑的绘制效果。
   * 
   * 该接口仅能在[MouseEvent]{@link MouseEvent}中调用，用于获取触发[onMouse]{@link CommonMethod#onMouse}时当前帧历史点的相关信息，不同设备每帧的鼠标事件上报频率不同，一
   * 帧通常只会上报一个鼠标事件，如果当前帧收到的[MouseEvent]{@link MouseEvent}数目大于1，会将该帧最后一个点通过[onMouse]{@link CommonMethod#onMouse}返回，其余点作为历
   * 史点。
   *
   * @returns { Array<MouseHistoricalPoint> } 当前帧的所有历史点信息组成的数组。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  getHistoricalPoints?(): Array<MouseHistoricalPoint>;
}

/**
 * 鼠标事件历史点信息。
 * 
 * 历史点按时间顺序排列，获取到的第一个历史点是最早发生的事件的信息，最后一个是最新发生事件的信息。历史点的数量取决于系统事件队列的配置和硬件性能。历史点主要用于如下场景：
 * 
 *  1. 平滑绘制：使用历史点可以实现更平滑的绘制效果，特别是在鼠标快速移动时。
 *  
 *  2. 手势识别：通过分析历史点的轨迹，可以识别各种鼠标手势。
 *  
 *  3. 性能优化：在一个事件回调中处理多个历史点，减少事件处理频率，提升性能。
 *  
 *  4. 轨迹分析：分析鼠标移动轨迹，用于绘图应用或手势控制。
 *  
 *  5. 数据分析：历史点中的timestamp可用于计算鼠标移动速度。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare interface MouseHistoricalPoint {

  /**
   * 鼠标指针相对于被点击组件左上角的X坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  x: double;

  /**
   * 鼠标指针相对于被点击组件左上角的Y坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  y: double;

  /**
   * 鼠标指针相对于整个屏幕左上角的X坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  displayX: double;

  /**
   * 鼠标指针相对于整个屏幕左上角的Y坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  displayY: double;

  /**
   * 鼠标指针相对于应用窗口左上角的X坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  windowX: double;

  /**
   * 鼠标指针相对于应用窗口左上角的Y坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  windowY: double;

  /**
   * 鼠标位置在[全局坐标系](docroot://windowmanager/window-terminology.md#全局坐标系)中的X坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  globalDisplayX: double;

  /**
   * 鼠标位置在[全局坐标系](docroot://windowmanager/window-terminology.md#全局坐标系)中的Y坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  globalDisplayY: double;

  /**
   * 鼠标事件的时间戳。
   * 
   * 单位：ns
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  timestamp: long;
}

/**
 * 无障碍悬浮事件对象，用于获取触发无障碍悬浮事件时的详细信息，包括无障碍悬浮动作类型（type）、手指相对于组件/窗口/屏幕的坐标（x、y、windowX、windowY、displayX、displayY、globalDisplayX、globalDisplayY）等属性。
 *
 * @extends BaseEvent
 * @typedef AccessibilityHoverEvent
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface AccessibilityHoverEvent extends BaseEvent {

  /**
   * 无障碍悬浮动作类型，包括HOVER_ENTER（手指按下时触发）、HOVER_MOVE（触摸移动时触发）、HOVER_EXIT（手指抬起时触发）和HOVER_CANCEL（打断取消当前触发的事件）。
   *
   * @type { AccessibilityHoverType }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  type: AccessibilityHoverType;

  /**
   * 手指位置相对于当前组件左上角的x轴坐标。
   * 单位：vp
   * 取值范围：[0, +∞)
   *
   * @type { number }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  x: number;

  /**
   * 手指位置相对于当前组件左上角的y轴坐标。
   * 单位：vp
   * 取值范围：[0, +∞)
   *
   * @type { number }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  y: number;

  /**
   * 手指位置相对于应用屏幕左上角的x轴坐标。
   * 单位：vp
   * 取值范围：[0, +∞)
   *
   * @type { number }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  displayX: number;

  /**
   * 手指位置相对于应用屏幕左上角的y轴坐标。
   * 单位：vp
   * 取值范围：[0, +∞)
   *
   * @type { number }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  displayY: number;

  /**
   * 手指位置相对于应用窗口左上角的x轴坐标。
   * 单位：vp
   * 取值范围：[0, +∞)
   *
   * @type { number }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  windowX: number;

  /**
   * 手指位置相对于应用窗口左上角的y轴坐标。
   * 单位：vp
   * 取值范围：[0, +∞)
   *
   * @type { number }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  windowY: number;

  /**
   * 点相对于全局显示的 X 坐标。
   *
   * @type { ?number }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 20 dynamic
   */
  globalDisplayX?: number;

  /**
   * 相对于全局显示的点的 Y 坐标。
   *
   * @type { ?number }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 20 dynamic
   */
  globalDisplayY?: number;
}

/**
 * 触摸事件类型。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 7 dynamic
 */
declare interface TouchObject {

  /**
   * 触摸事件的类型。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  type: TouchType;

  /**
   * 手指唯一标识符。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  id: number;

  /**
   * 触摸点在[全局坐标系](docroot://windowmanager/window-terminology.md#全局坐标系)中的X坐标。
   * 
   * 单位：vp
   * 
   * 取值范围：[0, +∞)
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  globalDisplayX?: number;

  /**
   * 触摸点在[全局坐标系](docroot://windowmanager/window-terminology.md#全局坐标系)中的Y坐标。
   * 
   * 单位：vp
   * 
   * 取值范围：[0, +∞)
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  globalDisplayY?: number;

  /**
   * 触摸点在当前应用屏幕坐标系中的X坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  displayX: number;

  /**
   * 触摸点在当前应用屏幕坐标系中的Y坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  displayY: number;

  /**
   * 触摸点在当前应用窗口坐标系中的X坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  windowX: number;

  /**
   * 触摸点在当前应用窗口坐标系中的Y坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  windowY: number;

  /**
   * 触摸点在当前应用窗口坐标系中的X坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @since 7 dynamiconly
   * @deprecated since 10
   * @useinstead TouchObject#windowX
   */
  screenX: number;

  /**
   * 触摸点在当前应用窗口坐标系中的Y坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @since 7 dynamiconly
   * @deprecated since 10
   * @useinstead TouchObject#windowY
   */
  screenY: number;

  /**
   * 触摸点在事件响应组件为基准的[组件坐标系](docroot://ui/arkui-glossary.md#组件坐标系)中的X坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  x: number;

  /**
   * 触摸点在事件响应组件为基准的[组件坐标系](docroot://ui/arkui-glossary.md#组件坐标系)中的Y坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  y: number;

  /**
   * 表示事件是由左手点击还是右手点击触发。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  hand?: InteractionHand;

  /**
   * 当前手指按下的时间。
   * 
   * 单位：ns
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  pressedTime?: number;

  /**
   * 当前手指按压的压力值。
   * 
   * 取值范围：[0,65535)，压力越大，值越大。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  pressure?: number;

  /**
   * 当前手指按压区域的宽度。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  width?: number;

  /**
   * 当前手指按压区域的高度。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  height?: number;

  /**
   * 获取触摸位置相对于当前组件实时位置的左上角坐标。
   *
   * @returns { Coordinate2D } - 触摸位置相对于当前组件实时位置的左上角坐标。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  getCurrentLocalPosition?(): Coordinate2D;
}

/**
 * 历史点信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare interface HistoricalPoint {

  /**
   * 历史点对应触摸事件的基础信息。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  touchObject: TouchObject;

  /**
   * 历史点对应触摸事件中手指与屏幕的触摸区域大小。
   * 
   * 默认值：0
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  size: number;

  /**
   * 历史点对应触摸事件的压力大小。
   * 
   * 默认值：0
   * 
   * 取值范围：[0,65535)，压力越大，值越大。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  force: number;

  /**
   * 历史点对应触摸事件的时间戳，表示触发事件时距离系统启动的时间间隔。
   * 
   * 单位：ns
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  timestamp: number;
}

/**
 * 继承于[BaseEvent]{@link BaseEvent}。在非事件注入场景下，changedTouches是按屏幕刷新率重采样的点，而touches是按器件刷新率上报的点，因此changedTouches与touches的数据可
 * 能不同。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 7 dynamic
 */
declare interface TouchEvent extends BaseEvent {

  /**
   * 触摸事件的类型。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  type: TouchType;

  /**
   * 全部屏幕触点（多指）的信息，每个元素代表一个触点。在使用该属性时，需要校验是否为空。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  touches: TouchObject[];

  /**
   * 发生变化而产生事件的手指信息。在使用该属性时，需要校验是否为空。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  changedTouches: TouchObject[];

  /**
   * 阻塞[事件冒泡](docroot://ui/arkts-interaction-basic-principles.md#事件冒泡)。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  stopPropagation: () => void;

  /**
   * 获取当前帧的所有历史点。不同设备每帧的触摸事件频率不同，且该接口仅能在[TouchEvent]{@link TouchEvent}中调用，用于获取触发
   * [onTouch]{@link CommonMethod#onTouch}时当前帧历史点的相关信息。[onTouch]{@link CommonMethod#onTouch}一帧通常只会调用一次，如果当前帧收到的
   * [TouchEvent]{@link TouchEvent}数目大于1，会将该帧最后一个点通过[onTouch]{@link CommonMethod#onTouch}返回，其余点作为历史点。如果多指在同一
   * 帧上报事件，可能触发多次onTouch。
   *
   * @returns { Array<HistoricalPoint> } 由历史点组成的数组。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  getHistoricalPoints(): Array<HistoricalPoint>;

  /**
   * 阻止默认事件。
   * 
   * **说明：** 该接口仅支持部分组件使用，当前支持组件：[Hyperlink]{@link @global:Hyperlink}，不支持的组件在使用时会抛出异常。暂不支持异步调用和提供Modifier接口。
   *
   * @throws { BusinessError } 100017 - Component does not support prevent function.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  preventDefault: () => void;

  /**
   * 用于事件处理的唯一标识。
   * 
   * 取值范围：[0, +∞)
   * 
   * **说明：** 在使用[postInputEventWithStrategy]{@link @ohos.arkui.node:BuilderNode.postInputEventWithStrategy}接口分发事件时会使用该字段，事件每分
   * 发一次字段会增加100000。
   * 
   * 多次使用相同的eventHandleId进行事件分发将导致事件响应异常。仅在构造事件的时候需要对此字段赋值，其余情况开发者无需处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 24 dynamic
   */
  eventHandleId?: number;
}

/**
 * 描述原始触控板事件中的单个触点。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice
 * @since 26.1.0 dynamic
 */
declare interface TouchPadEventContact {
  /**
   * 触点的唯一标识。该标识在触点按下至抬起或取消期间保持不变。
   * 取值限定为整数。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  id: int;
 
  /**
   * 触点阶段。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  phase: TouchPadEventPhase;
 
  /**
   * 触点在触控板逻辑坐标范围内归一化后的X轴位置。
   * 取值范围：[0,1]。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  positionX: double;
 
  /**
   * 触点在触控板逻辑坐标范围内归一化后的Y轴位置。
   * 取值范围：[0,1]。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  positionY: double;
}
/**
 * 描述原始触控板事件。该事件独立于触摸、鼠标、轴事件和系统手势事件。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice
 * @since 26.1.0 dynamic
 */
declare abstract class TouchPadEvent {
  /**
   * 事件时间戳，表示事件发生时距离系统启动的时间间隔。
   * 单位为：纳秒。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  timestamp: long;
 
  /**
   * 事件的输入源。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  source: SourceType;
 
  /**
   * 事件的输入工具。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  sourceTool: SourceTool;
 
  /**
   * 触发事件的触控板设备ID。
   * 取值应≥0。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  deviceId: int;
 
  /**
   * 光标在当前应用屏幕坐标系中的X坐标。
   * 单位为：vp。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  displayX: double;
 
  /**
   * 光标在当前应用屏幕坐标系中的Y坐标。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  displayY: double;
 
  /**
   * 光标在当前应用窗口坐标系中的X坐标。
   * 单位为：vp。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  windowX: double;
 
  /**
   * 光标在当前应用窗口坐标系中的Y坐标。
   * 单位为：vp。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  windowY: double;
 
  /**
   * 光标在事件响应组件坐标系中的X坐标。
   * 单位为：vp。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  x: double;
 
  /**
   * 光标在事件响应组件坐标系中的Y坐标。
   * 单位为：vp。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  y: double;
 
  /**
   * 光标在全局坐标系中的X坐标。
   * 单位为：vp。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  globalDisplayX: double;
 
  /**
   * 光标在全局坐标系中的Y坐标。
   * 单位为：vp。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  globalDisplayY: double;

  /**
   * 触摸板的宽度。
   * 单位为：mm。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  deviceWidth: double;

  /**
   * 触摸板的高度。
   * 单位为：mm。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  deviceHeight: double;
 
  /**
   * 当前事件上报的全部触点。触点数量取决于硬件能力，对外接口不设置固定上限。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  contacts: TouchPadEventContact[];
 
  /**
   * 本次发生变化并触发事件的触点信息。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  changedContact: TouchPadEventContact;

  /**
   * 触发事件的元素对象。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  target: EventTarget;
 
  /**
   * 事件发生的屏幕ID。
   * 取值应≥0。默认值：**0**。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  targetDisplayId?: int;
 
  /**
   * 获取功能键按压状态。支持Ctrl、Alt和Shift功能键。
   *
   * @param { Array<string> } keys - 功能键列表。
   * @returns { boolean } 功能键按压状态。所有指定功能键均被按下时返回true，否则返回false。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  getModifierKeyState(keys: Array<string>): boolean;
 
  /**
   * 停止当前触控板事件在ArkUI节点事件链中的传播。该操作不影响触摸、鼠标、轴事件或系统手势事件。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  stopPropagation(): void;
}

/**
 * 轴事件的对象说明，继承于BaseEvent。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice
 * @since 17 dynamic
 */
declare interface AxisEvent extends BaseEvent {

  /**
   * 轴事件的动作类型。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 17 dynamic
   */
  action: AxisAction;

  /**
   * 鼠标光标在[全局坐标系](docroot://windowmanager/window-terminology.md#全局坐标系)中的X坐标。
   * 
   * 单位：vp
   * 
   * 取值范围：[0, +∞)
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 20 dynamic
   */
  globalDisplayX?: number;

  /**
   * 鼠标光标在[全局坐标系](docroot://windowmanager/window-terminology.md#全局坐标系)中的Y坐标。
   * 
   * 单位：vp
   * 
   * 取值范围：[0, +∞)
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 20 dynamic
   */
  globalDisplayY?: number;

  /**
   * 鼠标光标在当前应用屏幕坐标系中的X坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 17 dynamic
   */
  displayX: number;

  /**
   * 鼠标光标在当前应用屏幕坐标系中的Y坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 17 dynamic
   */
  displayY: number;

  /**
   * 鼠标光标在当前应用窗口坐标系中的X坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 17 dynamic
   */
  windowX: number;

  /**
   * 鼠标光标在当前应用窗口坐标系中的Y坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 17 dynamic
   */
  windowY: number;

  /**
   * 鼠标光标在被点击元素为基准的[组件坐标系](docroot://ui/arkui-glossary.md#组件坐标系)中的X坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 17 dynamic
   */
  x: number;

  /**
   * 鼠标光标在被点击元素为基准的[组件坐标系](docroot://ui/arkui-glossary.md#组件坐标系)中的Y坐标。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 17 dynamic
   */
  y: number;

  /**
   * 鼠标轴滚动步长配置。
   * 
   * **说明：** 仅支持鼠标滚轮，取值范围：[0~65535]
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 17 dynamic
   */
  scrollStep?: number;

  /**
   * 用于事件处理的唯一标识。
   * 
   * 取值范围：[0, +∞)
   * 
   * **说明：** 在使用[postInputEventWithStrategy]{@link @ohos.arkui.node:BuilderNode.postInputEventWithStrategy}接口分发事件时会使用该字段，事件每分
   * 发一次字段会增加100000。
   * 
   * 多次使用相同的eventHandleId进行事件分发将导致事件响应异常。仅在构造事件的时候需要对此字段赋值，其余情况开发者无需处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 24 dynamic
   */
  eventHandleId?: number;

  /**
   * 激活[事件冒泡](docroot://ui/arkts-interaction-basic-principles.md#事件冒泡)。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 17 dynamic
   */
  propagation: Callback<void>;

  /**
   * 获取此次轴事件的水平轴值。
   *
   * @returns { number } 水平轴值。
   *     <br>单位：vp
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 17 dynamic
   */
  getHorizontalAxisValue(): number;

  /**
   * 获取此次轴事件的垂直轴值。
   *
   * @returns { number } 垂直轴值。
   *     <br>单位：vp
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 17 dynamic
   */
  getVerticalAxisValue(): number;

  /**
   * 返回此次轴事件双指缩放的比例。
   *
   * @returns { number } 双指缩放比例。<br/> **说明：** 缩放比例指的是触控板双指缩放事件触发过程中双指当前的距离与双指最初按下时的距离的比值。<br/>默认值：0
   *     <br/>取值范围：[0, +∞)<br/>
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 21 dynamic
   */
  getPinchAxisScaleValue(): number;

  /**
   * 检测此轴事件是否包含指定的轴类型。
   *
   * @param { AxisType } axisType - 要检测的轴类型，用于判断当前轴事件是否包含该指定轴类型。
   * @returns { boolean } 此轴事件是否包含指定的轴类型。
   *     <br>true：包含指定的轴类型；false：不包含指定的轴类型。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 22 dynamic
   */
  hasAxis(axisType: AxisType): boolean;

  /**
   * 获取鼠标光标位置相对于当前组件实时位置的左上角坐标。
   *
   * @returns { Coordinate2D } - 鼠标光标位置相对于当前组件实时位置的左上角坐标。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  getCurrentLocalPosition?(): Coordinate2D;
}

/**
 * 组件尺寸变化时的回调类型。
 *
 * @param { SizeOptions } oldValue - 目标元素变化之前的宽高。
 * @param { SizeOptions } newValue - 目标元素变化之后的宽高。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 12 dynamic
 */
declare type SizeChangeCallback = (oldValue: SizeOptions, newValue: SizeOptions) => void;

/**
 * 自定义手势识别器判定回调类型。
 *
 * @param { BaseGestureEvent } event - 当前基础手势事件信息。
 * @param { GestureRecognizer } current - 当前即将响应的识别器对象。
 * @param { Array<GestureRecognizer> } recognizers - 响应链上的其他手势识别器对象。
 * @param { Array<TouchRecognizer> } [touchRecognizers] - 响应链上的触摸识别器对象。未传入时，表示在当前手势绑定组件及其子孙组件没有可响应的触摸识别器。 [since 20]
 * @returns { GestureJudgeResult } 手势是否裁决成功的判定结果。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare type GestureRecognizerJudgeBeginCallback = (event: BaseGestureEvent, current: GestureRecognizer, recognizers: Array<GestureRecognizer>,
  touchRecognizers?: Array<TouchRecognizer>) => GestureJudgeResult;

/**
 * 系统内置手势与响应链上其他组件的手势设置并行关系的回调事件类型。
 *
 * @param { GestureRecognizer } current - 当前组件的系统内置手势识别器，当前版本只提供内置的[GestureType]{@link GestureControl.GestureType}.PAN_GESTURE类型的手势识别器。
 * @param { Array<GestureRecognizer> } others - 响应链上更高优先级的其他组件相同类别的手势识别器。
 * @returns { GestureRecognizer } 与current识别器绑定并行关系的某个手势识别器；返回undefined表示不建立并行关系。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare type ShouldBuiltInRecognizerParallelWithCallback = (current: GestureRecognizer, others: Array<GestureRecognizer>) => GestureRecognizer;

/**
 * 手势与响应链上其他组件的手势设置并行关系的回调事件类型。
 *
 * @param { GestureRecognizer } current - 当前组件的手势识别器，当前仅支持[GestureType]{@link GestureControl.GestureType}.PAN_GESTURE类型的手势识别器。
 * @param { Array<GestureRecognizer> } others - 响应链上优先级高于当前组件的其他组件所持有的同类型[GestureType]{@link GestureControl.GestureType}的手势识别器。
 * @returns { GestureRecognizer } 与current识别器绑定并行关系的某个手势识别器。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare type ShouldRecognizerParallelWithCallback = (current: GestureRecognizer, others: Array<GestureRecognizer>) => GestureRecognizer;

/**
 * 定义组件转场动画结束回调的类型。
 *
 * > **说明：**
 *
 * > 1. 当通过触发一棵子树的上下树，进而递归地触发出现消失转场时，只能保证根组件的消失动画结束回调能被调用。如果子组件的消失动画结束回调时间晚于根组件的消失动画结束回调，由于整棵子树已被销毁，子组件的结束回调不会被调用。
 * > 2. 当同一组件的最后一个同类型（即出现或者消失）的动画结束后，才会调用结束回调。
 *
 * @param { boolean } transitionIn - 转场动画的结束回调类型。
 *     <br>true表示出现动画结束回调，false表示消失动画结束回调。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 12 dynamic
 */
declare type TransitionFinishCallback = (transitionIn: boolean) => void;

/**
 * 当绑定该方法的组件判断是否需要键盘时，将触发此回调。前提条件：组件需可获焦，否则本接口不生效。
 *
 * @returns { boolean } 是否需要键盘。
 *     <br>若此回调的返回值为`true`，则表明该组件需要键盘；返回值为`false`，则表明该组件不需要键盘。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 24 dynamic
 */
declare type OnNeedSoftkeyboardCallback = () => boolean;

/**
 * 动态指定手势识别器是否参与手势处理的回调事件类型，回调内参数的生命周期跟随回调本身，参数内的方法仅支持在回调内同步使用。
 *
 * @param { BaseGestureEvent } event - [触摸测试](docroot://ui/arkts-interaction-basic-principles.md#触摸测试)结束后的基础手势事件的信息。 <br/>
 *     **说明：** <br/>仅包含BaseGestureEvent的信息，不包含其子类拓展信息。<br/>axisHorizontal和axisVertical的值为0。
 * @param { Array<GestureRecognizer> } recognizers - [触摸测试](docroot://ui/arkts-interaction-basic-principles.md#触摸测试)结束后，
 *     所有手势识别器对象。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 20 dynamic
 */
declare type TouchTestDoneCallback = (event: BaseGestureEvent, recognizers: Array<GestureRecognizer>) => void;

/**
 * 定义在[onGestureCollectIntercept]{@link CommonMethod#onGestureCollectIntercept}中使用的回调类型。
 *
 * @param { Array<GestureRecognizer> } recognizers - 响应链上组件的手势识别器对象。
 * @param { Array<TouchRecognizer> } [touchRecognizers] - 响应链上组件的触摸识别器对象。<br>默认值为null，表示响应链上没有触摸识别器对象。
 * @returns { GestureCollectIntervention } 手势收集干预结果。<br>返回值不是GestureCollectIntervention枚举值时，按照GestureCollectIntervention.[CONTINUE]{@link GestureCollectIntervention.CONTINUE}处理。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare type GestureCollectInterceptCallback = (recognizers: Array<GestureRecognizer>,
   touchRecognizers?: Array<TouchRecognizer>) => GestureCollectIntervention;

/**
 * 图像像素类，用于读取或写入图像数据以及获取图像信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @since 7
 */
/**
 * 图像像素类，用于读取或写入图像数据以及获取图像信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform
 * @since 10
 */
/**
 * 图像像素类，用于读取或写入图像数据以及获取图像信息。
 *
 * @typedef { import('../api/@ohos.multimedia.image').default.PixelMap } PixelMap
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform
 * @atomicservice
 * @since 11 dynamic
 */
declare type PixelMap = import('../api/@ohos.multimedia.image').default.PixelMap;

/**
 * 带有release函数的像素图对象。
 *
 * @interface PixelMapMock
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @systemapi
 * @since 7 dynamic
 */
declare interface PixelMapMock {

  /**
   * 释放函数。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @since 7 dynamic
   */
  release(): void;
}

/**
 * 当设置[DragResult](#dragresult10枚举说明)为DROP_ENABLED后，可设置DragBehavior为复制（COPY）或剪切（MOVE）。当DragBehavior为复制（COPY）时，拖拽对象的角标会显示加号；为剪切（MOVE）时，拖拽对象的角标不会显示加号。DragBehavior用来向开发者描述数据的处理方式是复制（COPY）还是剪切（MOVE），但无法最终决定对数据的实际处理方式。DragBehavior会通过onDragEnd带回给数据拖出方，发起拖拽的一方可通过DragBehavior区分数据处理方式是复制（COPY）还是剪切（MOVE）。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform [since 18]
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare enum DragBehavior {

  /**
   * 指定对数据的处理方式为复制。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 18]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  COPY = 0,

  /**
   * 指定对数据的处理方式为剪切。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 18]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  MOVE = 1
}

/**
 * 拖拽动画类型。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @systemapi
 * @stagemodelonly
 * @since 26.0.0 dynamic
 */
declare enum DragAnimationType {

  /**
   * 使用默认拖拽动画。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   */
  DEFAULT = 0,

  /**
   * 使用跟手变形拖拽动画。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   */
  FOLLOW_HAND_MORPH = 1
}

/**
 * 拖拽相关的数据。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare type UnifiedData = import('../api/@ohos.data.unifiedDataChannel').default.UnifiedData;

/**
 * 拖拽相关数据的简介。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare type Summary = import('../api/@ohos.data.unifiedDataChannel').default.Summary;

/**
 * 标准化数据类型。
 *
 * @typedef { import('../api/@ohos.data.uniformTypeDescriptor').default.UniformDataType } UniformDataType
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform [since 11]
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare type UniformDataType = import('../api/@ohos.data.uniformTypeDescriptor').default.UniformDataType;

/**
 * 作为startDataLoading的入参对象。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 15 dynamic
 */
declare type DataSyncOptions = import('../api/@ohos.data.unifiedDataChannel').default.GetDataParams;

/**
 * 落入操作时使用的数据加载参数。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 20 dynamic
 */
declare type DataLoadParams = import('../api/@ohos.data.unifiedDataChannel').default.DataLoadParams;

/**
 * 定义拖拽操作的结果及组件的落入选定状态。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform [since 14]
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare enum DragResult {

  /**
   * 拖拽结果尚未设置，在[onDragStart]{@link CommonMethod#onDragStart}，[onDragEnter]{@link CommonMethod#onDragEnter}，
   * [onDragMove]{@link CommonMethod#onDragMove}，[onDragLeave]{@link CommonMethod#onDragLeave}，
   * [onDrop]{@link CommonMethod#onDrop(event: (event: DragEvent, extraParams?: string) => void)}中使用。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 24 dynamic
   */
  UNKNOWN = -1,

  /**
   * 拖拽成功，在[onDrop]{@link CommonMethod#onDrop(event: (event: DragEvent, extraParams?: string) => void)}中使用。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 14]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  DRAG_SUCCESSFUL = 0,

  /**
   * 拖拽失败，在[onDrop]{@link CommonMethod#onDrop(event: (event: DragEvent, extraParams?: string) => void)}中使用。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 14]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  DRAG_FAILED = 1,

  /**
   * 拖拽取消，在[onDrop]{@link CommonMethod#onDrop(event: (event: DragEvent, extraParams?: string) => void)}中使用。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  DRAG_CANCELED = 2,

  /**
   * 组件允许落入，在[onDragEnter]{@link CommonMethod#onDragEnter}，[onDragMove]{@link CommonMethod#onDragMove}，
   * [onDragLeave]{@link CommonMethod#onDragLeave}中使用。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  DROP_ENABLED = 3,

  /**
   * 组件不允许落入，在[onDragEnter]{@link CommonMethod#onDragEnter}，[onDragMove]{@link CommonMethod#onDragMove}，
   * [onDragLeave]{@link CommonMethod#onDragLeave}中使用。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  DROP_DISABLED = 4
}

/**
 * 混合模式。
 * 
 * > **说明：**
 * >
 * > blendMode枚举中，s表示源像素，d表示目标像素，sa表示源像素透明度，da表示目标像素透明度，r表示混合后像素，ra表示混合后像素透明度。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare enum BlendMode {
  /**
   * 将上层图像直接覆盖到下层图像上，不进行任何混合操作。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  NONE = 0,
  /**
   * 将源像素覆盖的目标像素清除为完全透明。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  CLEAR = 1,
  /**
   * r = s，只显示源像素。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  SRC = 2,
  /**
   * r = d，只显示目标像素。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  DST = 3,
  /**
   * r = s + (1 - sa) * d，将源像素按照透明度进行混合，覆盖在目标像素上。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  SRC_OVER = 4,
  /**
   * r = d + (1 - da) * s，将目标像素按照透明度进行混合，覆盖在源像素上。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  DST_OVER = 5,
  /**
   * r = s * da，只显示源像素中与目标像素重叠的部分。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  SRC_IN = 6,
  /**
   * r = d * sa，只显示目标像素中与源像素重叠的部分。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  DST_IN = 7,
  /**
   * r = s * (1 - da)，只显示源像素中与目标像素不重叠的部分。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  SRC_OUT = 8,
  /**
   * r = d * (1 - sa)，只显示目标像素中与源像素不重叠的部分。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  DST_OUT = 9,
  /**
   * r = s * da + d * (1 - sa)，在源像素和目标像素重叠的地方绘制源像素，在源像素和目标像素不重叠的地方绘制目标像素。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  SRC_ATOP = 10,
  /**
   * r = d * sa + s * (1 - da)，在源像素和目标像素重叠的地方绘制目标像素，在源像素和目标像素不重叠的地方绘制源像素。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  DST_ATOP = 11,
  /**
   * r = s * (1 - da) + d * (1 - sa)，在源像素和目标像素重叠的地方不显示像素，不重叠的地方显示源像素和目标像素。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  XOR = 12,
  /**
   * r = min(s + d, 1)，将源像素值与目标像素值相加，并将结果作为新的像素值。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  PLUS = 13,
  /**
   * r = s * d，将源像素与目标像素进行乘法运算，并将结果作为新的像素值。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  MODULATE = 14,
  /**
   * r = s + d - s * d，将两个图像的像素值相加，然后减去它们的乘积来实现混合。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  SCREEN = 15,
  /**
   * 根据目标像素来决定使用MULTIPLY混合模式还是SCREEN混合模式。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  OVERLAY = 16,
  /**
   * rc = s + d - max(s * da, d * sa), ra = kSrcOver，当两个颜色重叠时，较暗的颜色会覆盖较亮的颜色。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  DARKEN = 17,
  /**
   * rc = s + d - min(s * da, d * sa), ra = kSrcOver，将源图像和目标图像中的像素进行比较，选取两者中较亮的像素作为最终的混合结果。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  LIGHTEN = 18,
  /**
   * 使目标像素变得更亮来反映源像素。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  COLOR_DODGE = 19,
  /**
   * 使目标像素变得更暗来反映源像素。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  COLOR_BURN = 20,
  /**
   * 根据源像素的值来决定目标像素变得更亮或者更暗。根据源像素来决定使用MULTIPLY混合模式还是SCREEN混合模式。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  HARD_LIGHT = 21,
  /**
   * 根据源像素来决定使用LIGHTEN混合模式还是DARKEN混合模式。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  SOFT_LIGHT = 22,
  /**
   * rc = s + d - 2 * (min(s * da, d * sa)), ra = kSrcOver，对比源像素和目标像素，亮度更高的像素减去亮度更低的像素，产生高对比度的效果。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  DIFFERENCE = 23,
  /**
   * rc = s + d - 2 * (s * d), ra = kSrcOver，对比源像素和目标像素，亮度更高的像素减去亮度更低的像素，产生柔和的效果。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  EXCLUSION = 24,
  /**
   * r = s * (1 - da) + d * (1 - sa) + s * d，将源图像与目标图像进行乘法混合，得到一张新的图像。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  MULTIPLY = 25,
  /**
   * 保留源图像的亮度和饱和度，但会使用目标图像的色调来替换源图像的色调。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  HUE = 26,
  /**
   * 保留目标像素的亮度和色调，但会使用源像素的饱和度来替换目标像素的饱和度。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  SATURATION = 27,
  /**
   * 保留源像素的饱和度和色调，但会使用目标像素的亮度来替换源像素的亮度。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  COLOR = 28,
  /**
   * 保留目标像素的色调和饱和度，但会用源像素的亮度替换目标像素的亮度。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  LUMINOSITY = 29
}

/**
 * 标识如何将指定的混合模式应用于视图的内容。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare enum BlendApplyType {
  /**
   * 在目标图像上按顺序混合视图的内容。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  FAST = 0,

  /**
   * 将此组件和子组件内容绘制到离屏画布上，然后整体进行混合。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  OFFSCREEN = 1,

  /**
   * 创建离屏画布时，先拷贝一份带有背景的画布作为初始化底色（BlendApplyType.OFFSCREEN类型的画布初始为透明背景），再将此组件和子组件内容绘制到离屏画布上，然后整体进行混合。两者在其他功能特性上与
   * BlendApplyType.OFFSCREEN保持一致。 
   * 
   * **系统接口：** 此接口为系统接口。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @form
   * @since 23 dynamic
   */
  OFFSCREEN_WITH_BACKGROUND = 2
}

/**
 * 非线性形变动画模式的枚举。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @systemapi
 * @stagemodelonly
 * @since 26.0.0 dynamic
 */
declare enum DistortionMode {

  /**
   * distortion动画自适应实现
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   */
  DISTORTION_AUTO = 0,

  /**
   * distortion动画一直使能
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   */
  DISTORTION_ENABLED = 1,

  /**
   * 禁用distortion动画。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   */
  DISTORTION_DISABLED = 2
}

/**
 * 边缘光效动画模式枚举。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @systemapi
 * @stagemodelonly
 * @since 26.0.0 dynamic
 */
declare enum EdgeLightMode {
  /**
   * 自适应边缘光效动画。
   * 
   * 根据设备运算能力，在低算力设备上关闭，在中高算力设备上开启。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   */
  EDGELIGHT_AUTO = 0,
  /**
   * 开启边缘光效动画。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   */
  EDGELIGHT_ENABLED = 1,
  /**
   * 关闭边缘光效动画。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   */
  EDGELIGHT_DISABLED = 2
}

/**
 * DragEvent用于表示拖拽事件信息，提供拖拽流程中的事件数据和拖拽动画配置能力，适用于在拖拽各阶段获取或设置拖拽行为。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 14]
 * @atomicservice [since 11]
 * @since 7 dynamic
 */
declare interface DragEvent {

  /**
   * 当前拖拽点相对于全局屏幕的左上角的X坐标。
   *
   * @returns { number } 返回当前拖拽点相对于全局屏幕的左上角的X坐标。<br>单位：vp，取值范围：(-∞, +∞)
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 20 dynamic
   */
  getGlobalDisplayX(): number;

  /**
   * 当前拖拽点相对于全局屏幕的左上角的Y坐标。
   *
   * @returns { number } 返回当前拖拽点相对于全局屏幕的左上角的Y坐标。<br>单位：vp，取值范围：(-∞, +∞)
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 20 dynamic
   */
  getGlobalDisplayY(): number;

  /**
   * 获取当前拖拽点相对于屏幕左上角的x轴坐标。
   *
   * @returns { number } 当前拖拽点相对于屏幕左上角的x轴坐标，单位为vp。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 14]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  getDisplayX(): number;

  /**
   * 获取当前拖拽点相对于屏幕左上角的y轴坐标。
   *
   * @returns { number } 当前拖拽点相对于屏幕左上角的y轴坐标，单位为vp。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 14]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  getDisplayY(): number;

  /**
   * 获取拖拽点相对于窗口左上角的x轴坐标。
   *
   * @returns { number } 当前拖拽点相对于窗口左上角的x轴坐标，单位为vp。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 14]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  getWindowX(): number;

  /**
   * 获取拖拽点相对于窗口左上角的y轴坐标。
   *
   * @returns { number } 当前拖拽点相对于窗口左上角的y轴坐标，单位为vp。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 14]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  getWindowY(): number;

  /**
   * 当前拖拽点相对于窗口左上角的x轴坐标，单位为vp。
   *
   * > **说明：**
   * >
   * > 从API version 7开始支持，从API version 10开始废弃，建议使用[getWindowX](#getwindowx10)替代。
   *
   * @returns { number } 返回当前拖拽点相对于窗口左上角的x轴坐标。<br/>单位：vp
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @since 7 dynamiconly
   * @deprecated since 10
   * @useinstead DragEvent#getWindowX
   */
  getX(): number;

  /**
   * 当前拖拽点相对于窗口左上角的y轴坐标，单位为vp。
   *
   * > **说明：**
   * >
   * > 从API version 7开始支持，从API version 10开始废弃，建议使用[getWindowY](#getwindowy10)替代。
   *
   * @returns { number } 返回当前拖拽点相对于窗口左上角的y轴坐标。<br/>单位：vp
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @since 7 dynamiconly
   * @deprecated since 10
   * @useinstead DragEvent#getWindowY
   */
  getY(): number;

  /**
   * 切换复制和剪贴模式的角标显示状态。
   * 
   * 默认值：DragBehavior.COPY。
   *
   * @default COPY
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 18]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  dragBehavior: DragBehavior;

  /**
   * 当拖拽结束时，是否禁用系统默认落位动效。
   * 
   * 应用可将该值设定为true来禁用系统默认落位动效，并实现自己的自定义落位动效。
   * 
   * 当不配置或设置为false时，系统默认落位动效生效，当[setResult]{@link DragEvent#setResult}设置为DRAG_SUCCESSFUL时，落位为缩小消失动效，不为DRAG_SUCCESSFUL时，则
   * 为放大消失动效。
   * 
   * 当未禁用系统默认落位动效时，应用不应再实现自定义动效，以避免动效上的冲突。
   * 
   * 默认值：false
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  useCustomDropAnimation: boolean;

  /**
   * 设置拖拽动画类型。该属性仅支持在[onDragStart]{@link CommonMethod#onDragStart}阶段设置，可在[onDragStart]{@link CommonMethod#onDragStart}、
   * [onDragEnter]{@link CommonMethod#onDragEnter}、[onDragMove]{@link CommonMethod#onDragMove}、
   * [onDragLeave]{@link CommonMethod#onDragLeave}、
   * [onDrop]{@link CommonMethod#onDrop(event: (event: DragEvent, extraParams?: string) => void)}、
   * [onDragEnd]{@link CommonMethod#onDragEnd}回调中获取。
   * 
   * 默认值为DEFAULT 
   * 
   * **系统接口：** 此接口为系统接口。
   *
   * @default DragAnimationType.DEFAULT
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   */
  dragAnimationType?: DragAnimationType;

  /**
   * 设置拖拽过程中需要自动隐藏的组件uniqueId，支持传入单个uniqueId或数组。
   * 
   * 仅在[onDragStart]{@link CommonMethod#onDragStart}回调中设置生效。拖拽成功发起后，系统会在显示拖拽预览窗口前隐藏目标组件。
   * 
   * 若拖拽源本身也需要隐藏，需要同时传入拖拽源组件的uniqueId。
   * 
   * 组件的uniqueId可通过[UIContext.getFrameNodeById()]{@link @ohos.arkui.UIContext:UIContext#getFrameNodeById}
   * 配合[FrameNode.getUniqueId()]{@link @ohos.arkui.node:FrameNode.getUniqueId}获取。
   * 
   * 开发者应在[onDragEnd]{@link CommonMethod#onDragEnd}或
   * [onDrop]{@link CommonMethod#onDrop(event: (event: DragEvent, extraParams?: string) => void)}中恢复组件显示状态。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  autoHideComponentUniqueIds?: int | int[];

  /**
   * 向DragEvent中设置用于拖拽的数据。与[setDataLoadParams](#setdataloadparams20)方法同时使用时，以最后调用的方法为准。
   *
   * @param { UnifiedData } unifiedData - 拖拽相关的数据。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  setData(unifiedData: UnifiedData): void;

  /**
   * 获取拖拽相关数据。
   *
   * @returns { UnifiedData } 从DragEvent中获取拖拽相关数据。数据获取结果请参考错误码说明。
   * @throws { BusinessError } 190001 - Data not found.
   * @throws { BusinessError } 190002 - Data error.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  getData(): UnifiedData;

  /**
   * 获取所拖拽数据的概要，包括数据类型及大小信息；在延迟拖拽场景下，只能获取到数据类型信息。
   *
   * @returns { Summary } 拖拽相关数据的概要。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  getSummary(): Summary;

  /**
   * 在DragEvent中设置拖拽结果。
   *
   * @param { DragResult } dragResult - 拖拽结果。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 14]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  setResult(dragResult: DragResult): void;

  /**
   * 获取拖拽结果。
   *
   * @returns { DragResult } 从DragEvent中获取的拖拽结果。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 14]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  getResult(): DragResult;

  /**
   * 获取拖拽预览图相对于当前窗口的位置，以及预览图尺寸信息。
   *
   * @returns { Rectangle } 拖拽预览图相对于当前窗口的位置，以及预览图尺寸信息，单位vp，其中x和y代表预览图左上角的窗口坐标，width和height代表预览图的尺寸。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 14]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  getPreviewRect(): Rectangle;

  /**
   * 获取当前拖拽的x轴方向拖动速度。
   *
   * @returns { number } 当前拖拽的x轴方向拖动速度。坐标轴原点为屏幕左上角，单位为vp/s，分正负方向速度，从左往右为正，反之为负。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  getVelocityX(): number;

  /**
   * 获取当前拖拽的y轴方向拖动速度。
   *
   * @returns { number } 当前拖拽的y轴方向拖动速度。坐标轴原点为屏幕左上角，单位为vp/s，分正负方向速度，从上往下为正，反之为负。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  getVelocityY(): number;

  /**
   * 获取当前拖拽的主方向拖动速度。
   *
   * @returns { number } 当前拖拽的主方向拖动速度。为xy轴方向速度的平方和的算术平方根，单位为vp/s。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  getVelocity(): number;

  /**
   * 获取功能键按压状态。
   *
   * @param { Array<string> } keys - 获取功能键按压状态。报错信息请参考以下错误码。支持功能键 'Ctrl' | 'Alt' | 'Shift'。<br/>**说明：**<br/>此接口不支持在手写笔场景
   *     下使用。
   * @returns { boolean } 是否被按下，返回true表示被按下，返回false表示未被按下
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Incorrect parameter types. 2. Parameter
   *     verification failed.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 13]
   * @since 12 dynamic
   */
  getModifierKeyState?(keys: Array<string>): boolean;

  /**
   * 设置自定义落位动效的执行函数，仅在
   * [useCustomDropAnimation]{@link DragEvent#useCustomDropAnimation}为true时有效。
   *
   * @param { Callback<void> } customDropAnimation - 在此回调函数中实现自定义落位动效。<br/> **说明：** <br/>1. 该接口仅在onDrop回调中使用有效。<br/> 2.
   *     使用前需设置useCustomDropAnimation为true，否则该接口不生效。<br/> 3. 不要在动画callback中实现与动效无关的逻辑，避免影响执行效率。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  executeDropAnimation(customDropAnimation: Callback<void>): void;

  /**
   * 执行跟手变形落位动效，动效执行完成后触发回调，该回调由系统在拖拽框架动效结束后触发。使用callback异步回调。
   *
   * > **说明：**
   * >
   * > 1. 该接口仅在[dragAnimationType](#属性)设置为DragAnimationType.FOLLOW_HAND_MORPH时生效。
   * > 2. 不要在回调中实现与动效无关的逻辑，避免影响执行效率。
   *
   * @param { Callback<void> } onAnimationFinished - 拖拽框架动效结束后触发的回调。仅在[dragAnimationType](#属性)设置为DragAnimationType.FOLLOW_HAND_MORPH时生效。
   * @param { string } [animationOption] - 落位动效参数。用于在需要自定义跟手变形落位动效的曲线、落位位置或落位尺寸时传入；不传入时，使用系统默认的跟手变形落位动效配置。<br> 参数为JSON字符串格式，包含以下字段：<br> **CubicCurveEnable**: boolean，表示是否启用三次曲线动画。设置为true时启用三次曲线动画，适用于需要自定义贝塞尔曲线控制落位节奏的场景；设置为false时不启用。<br> **SpringEnable**: boolean，表示是否启用弹簧动画。设置为true时启用弹簧动画效果，适用于需要弹性回落效果的场景；设置为false时不启用。 <br> **dropAnimationCurve**: number[]，表示落位动画曲线参数，其含义由SpringEnable和CubicCurveEnable决定（SpringEnable优先级更高）。当SpringEnable为true时，数组长度为3，格式为[response, dampingRatio, blendDuration]，对应[curves.springMotion]{@link @ohos.curves:curves.springMotion}的弹簧曲线参数；当SpringEnable为false且CubicCurveEnable为true时，数组长度为4，格式为[x1, y1, x2, y2]，对应[curves.cubicBezierCurve]{@link @ohos.curves:curves.cubicBezierCurve}的三次贝塞尔曲线控制点参数。<br> **说明：** SpringEnable优先级高于CubicCurveEnable，当两者同时为true时，以弹簧动画为准。当SpringEnable和CubicCurveEnable均未设置为true时，使用默认弹簧动效。<br> **dropPosition**: number[]，落位位置坐标。数组长度为2，格式为[x, y]，单位为px，表示拖拽元素落位时的目标位置坐标，取值范围为(-∞, +∞)。<br> **dropSize**: number[]，落位尺寸。数组长度为2，格式为[width, height]，单位为px，表示拖拽元素落位时的目标尺寸，取值范围为(0, +∞)。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   */
  executeFollowHandMorphDropAnimation(onAnimationFinished: Callback<void>, animationOption?: string): void;

  /**
   * 异步获取拖拽数据，并通知开发者当前数据同步进度，仅支持在onDrop阶段使用。使用该接口获取数据时，需将[DropOptions](#dropoptions15)中的disableDataPrefetch设置为true，防止拖拽提前获取数据。
   *
   * @param { DataSyncOptions } options - 获取拖拽数据时的参数，包含目标路径、文件冲突选项、进度条类型等。数据传输过程中可使用
   *     [cancelDataLoading]{@link @ohos.arkui.UIContext:DragController#cancelDataLoading}接口取消数据加载。
   * @returns { string } 拖拽数据的标识，用于区分每次拖拽。
   * @throws { BusinessError } 401 - Parameter error.
   * @throws { BusinessError } 190003 - Operation not allowed for current phase.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 15 dynamic
   */
  startDataLoading(options: DataSyncOptions): string;

  /**
   * 获取拖起方包名，可用于跨应用拖拽场景中识别数据来源应用，并根据来源应用进行数据接收校验或业务处理。
   *
   * @returns { string } 拖起方的包名。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 20 dynamic
   */
  getDragSource(): string;

  /**
   * 获取是否是跨设备拖拽，跨设备拖拽时为true，可用于跨设备拖拽场景中区分本机拖拽和跨设备拖拽，并据此调整数据传输、权限校验或提示逻辑。
   *
   * @returns { boolean } 是否是跨设备拖拽，返回true表示是跨设备拖拽，返回false表示不是跨设备拖拽。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 20 dynamic
   */
  isRemote(): boolean;

  /**
   * 获取当前拖拽事件发生时所在的屏幕ID，可用于多屏设备拖拽场景中识别拖拽发生的屏幕并适配目标屏幕处理逻辑，不支持在[onDragEnd](#ondragend10)阶段使用。
   *
   * @returns { number } 当前拖拽事件发生时所在的屏幕ID。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  getDisplayId(): number;

  /**
   * 设置起拖方延迟提供数据。使用此方法向系统提供数据加载参数，而不是直接提供完整的数据对象。当用户在目标应用上落入时，系统将使用此参数从起拖方请求实际数据。与[setData](#setdata10)方法同时使用，以最后调用的方法为准。该接口仅在[onDragStart](#ondragstart)回调中生效。
   *
   * @param { DataLoadParams } dataLoadParams - 起拖方延迟提供数据时使用的数据加载参数，用于在目标应用落入时向系统提供实际拖拽数据的加载方式。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 20 dynamic
   */
  setDataLoadParams(dataLoadParams: DataLoadParams): void;

  /**
   * 使用系统的内置动效，且该动效只有系统应用可使用。仅支持在onDrop阶段使用，适用于系统应用在拖拽释放后需要使用统一内置落位动效的场景。
   *
   * **系统接口：** 此接口为系统接口。
   *
   * @param { string } configuration - 系统内置拖拽动效的配置参数，字符串内容为JSON格式，用于配置系统内置拖拽动效的执行效果。
   * @throws { BusinessError } 202 - Permission verification failed, application which is not a system application uses
   *     system API.
   * @throws { BusinessError } 801 - Capability not supported.
   * @throws { BusinessError } 190003 - Operation not allowed for current phase.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 20 dynamic
   */
  enableInternalDropAnimation(configuration: string): void;

  /**
   * 设置拖拽背板是否可见。
   * 在[onDragStart]{@link CommonMethod#onDragStart}、[onDragEnter]{@link CommonMethod#onDragEnter}、[onDragMove]{@link CommonMethod#onDragMove}回调中调用。
   * 调用接口设为false后，拖拽背板立即隐藏，不影响事件分发和数据传输。
   * 离开目标组件区域或者拖拽结束时拖拽背板自动恢复显示。
   * 当开发者未调用该接口设置是否可见时，系统默认会显示拖拽背板。
   * @param { boolean } visible - 设置拖拽背板是否可见。true：显示拖拽背板；false：隐藏拖拽背板。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  setDragWindowVisible(visible: boolean): void;
}

/**
 * 拖拽事件的回调函数。
 *
 * @param { DragEvent } event - event为拖拽事件信息，包括拖拽点坐标。
 * @param { string } extraParams - extraParams为拖拽事件额外信息，需要解析为JSON格式，参考[extraParams](#extraparams说明)说明。未传入时无额外信息。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 15 dynamic
 */
declare type OnDragEventCallback = (event: DragEvent, extraParams?: string) => void;

/**
 * 设置落入过程的参数。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 15 dynamic
 */
declare interface DropOptions {

  /**
   * 设置拖拽是否提前获取数据。true表示不提前获取数据，false表示提前获取数据，默认值为false。
   * 
   * **说明：**
   * 
   * 当使用[startDataLoading]{@link DragEvent#startDataLoading}获取数据时需设置该参数为true，防止拖拽提前获取数据。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  disableDataPrefetch?: boolean;
}

/**
 * 按键对应的意图。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare type IntentionCode = import('../api/@ohos.multimodalInput.intentionCode').IntentionCode;

/**
 * 按键事件信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 7 dynamic
 */
declare interface KeyEvent {

  /**
   * 按键的类型。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  type: KeyType;

  /**
   * 按键的键值。按键设备提供的键值请参考[KeyCode]{@link @ohos.multimodalInput.keyCode:KeyCode}。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  keyCode: number;

  /**
   * 按键的名称。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  keyText: string;

  /**
   * 触发当前按键的输入设备类型。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  keySource: KeySource;

  /**
   * 触发当前按键的输入设备ID。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  deviceId: number;

  /**
   * 按键发生时元键（即键盘左下角紧挨Ctrl键或Fn标记了窗口logo的按键）的状态，1表示按压态，0表示未按压态。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  metaKey: number;

  /**
   * 事件时间戳。触发事件时距离系统启动的时间间隔，单位：ns。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  timestamp: number;

  /**
   * 阻塞[事件冒泡](docroot://ui/arkts-interaction-basic-principles.md#事件冒泡)传递。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  stopPropagation: () => void;

  /**
   * 按键对应的意图。
   * 
   * 默认值：IntentionCode.INTENTION_UNKNOWN。
   *
   * @default IntentionCode.INTENTION_UNKNOWN
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  intentionCode: IntentionCode;

  /**
   * 获取功能键按压状态。
   *
   * @param { Array<string> } keys - 功能键列表。支持功能键 'Ctrl'| 'Alt' | 'Shift'。<br/>**说明：**<br/>此接口不支持在手写笔场景下使用。
   * @returns { boolean } 功能键是否被按下。true表示被按下，false表示未被按下。
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Incorrect parameter types. 2. Parameter
   *     verification failed.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 13]
   * @since 12 dynamic
   */
  getModifierKeyState?(keys: Array<string>): boolean;

  /**
   * 按键的Unicode码值。支持范围为非空格的基本拉丁字符：0x0021-0x007E，不支持字符为0。组合键场景下，返回当前keyEvent对应按键的Unicode码值。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 14 dynamic
   */
  unicode?: number;

  /**
   * NumLock是否锁定（true: 锁定；false: 解锁）。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 19 dynamic
   */
  isNumLockOn?: boolean;

  /**
   * CapsLock是否锁定（true: 锁定；false: 解锁）。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 19 dynamic
   */
  isCapsLockOn?: boolean;

  /**
   * ScrollLock是否锁定（true: 锁定；false: 解锁）。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 19 dynamic
   */
  isScrollLockOn?: boolean;
}

/**
 * 焦点轴事件的对象说明，继承于[BaseEvent]{@link BaseEvent}。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice
 * @since 15 dynamic
 */
declare interface FocusAxisEvent extends BaseEvent {

  /**
   * 焦点轴事件的轴值表。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 15 dynamic
   */
  axisMap: Map<AxisModel, number>;

  /**
   * 阻塞[事件冒泡](docroot://ui/arkts-interaction-basic-principles.md#事件冒泡)传递。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 15 dynamic
   */
  stopPropagation: Callback<void>;
}

/**
 * 组件接收表冠事件的数据结构。内容包括时间戳、旋转角速度、旋转角度、表冠动作和用于阻止事件冒泡的回调。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice
 * @since 18 dynamic
 */
declare interface CrownEvent {

  /**
   * 时间戳。触发事件时距离系统启动的时间间隔。
   * 
   * 单位：ns
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 18 dynamic
   */
  timestamp: number;

  /**
   * 旋转角速度。
   * 
   * 单位：deg/s
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 18 dynamic
   */
  angularVelocity: number;

  /**
   * 相对旋转角度。
   * 
   * 单位：deg 
   * 
   * 取值范围:[-360, 360]。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 18 dynamic
   */
  degree: number;

  /**
   * 表冠动作。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 18 dynamic
   */
  action: CrownAction;

  /**
   * 阻止[事件冒泡](docroot://ui/arkts-interaction-basic-principles.md#事件冒泡)。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 18 dynamic
   */
  stopPropagation: Callback<void>;
}

/**
 * 半模态、全模态的公共配置接口。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare interface BindOptions {
  /**
   * 半模态页面的背板颜色。
   * 
   * 默认值：Color.White。
   * 
   * **说明：**
   * 
   * 设置systemMaterial属性时，该属性效果可能被覆盖，不建议与systemMaterial一起使用。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  backgroundColor?: ResourceColor;

  /**
   * 半模态页面显示（动画结束后）回调函数。不设置时不触发回调。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  onAppear?: () => void;

  /**
   * 半模态页面回退（动画结束后）回调函数。不设置时不触发回调。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  onDisappear?: () => void;

  /**
   * 半模态页面显示（动画开始前）回调函数。与onAppear的时序关系：onWillAppear在显示动画开始前触发，onAppear在显示动画结束后触发，两者可同时使用。如需在动画开始前做准备工作建议使用onWillAppear，如
   * 需在动画结束后做UI更新建议使用onAppear。不设置时不触发回调。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onWillAppear?: () => void;

  /**
   * 半模态页面回退（动画开始前）回调函数。与onDisappear的时序关系：onWillDisappear在回退动画开始前触发，onDisappear在回退动画结束后触发，两者可同时使用。如需在动画开始前做状态保存建议使用
   * onWillDisappear，如需在动画结束后做资源释放建议使用onDisappear。不设置时不触发回调。
   * 
   * **说明：**
   * 
   * 不允许在onWillDisappear函数中修改状态变量，可能会导致组件行为不稳定。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onWillDisappear?: () => void;
}

/**
 * 
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface DismissContentCoverAction {
  /**
   * 全屏模态页面关闭回调函数。须在onWillDismiss回调中调用此方法以关闭全屏模态页面；未调用时，全屏模态页面将保持打开状态不关闭。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  dismiss: Callback<void>;

  /**
   * 返回本次拦截全屏模态页面退出的事件原因。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  reason: DismissReason;
}

/**
 * 继承自[BindOptions]{@link BindOptions}。
 * 
 * 全屏模态页面内容选项。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare interface ContentCoverOptions extends BindOptions {
  /**
   * 全屏模态页面的系统转场方式。
   * 
   * 取值原则：DEFAULT-上下切换过渡，NONE-无动画过渡，ALPHA-透明渐变过渡。
   * 
   * 默认值：ModalTransition.DEFAULT。
   * 
   * **说明：**
   * 
   * 与transition同时设置时，此属性不生效，仅transition生效。
   *
   * @default ModalTransition.DEFAULT
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  modalTransition?: ModalTransition;

  /**
   * 全屏模态页面交互式关闭回调函数。
   * 
   * **说明：**
   * 
   * 当用户通过返回键等操作触发关闭全屏模态页面时，如果注册该回调函数，则不会立刻关闭。在回调函数中可以通过reason得到拦截关闭页面的操作类型，从而根据原因选择是否关闭全屏模态页面。如需关闭，须在回调中调用
   * DismissContentCoverAction.dismiss()方法；如不调用dismiss()，全屏模态页面将保持打开状态不会关闭。在onWillDismiss回调中，不能再做onWillDismiss拦截。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onWillDismiss?: Callback<DismissContentCoverAction>;

  /**
   * 全屏模态页面的自定义转场方式。
   * 
   * **说明：**
   * 
   * 未设置时默认不使用自定义转场，使用modalTransition的系统转场方式，与modalTransition同时设置时，仅transition生效，modalTransition属性不生效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  transition?: TransitionEffect;

  /**
   * 全屏模态是否适配安全区域，true表示全屏模态适配安全区域，将内容限制在安全区域内，避让导航条和状态栏，false表示不适配安全区域，全屏模态页面内容不受安全区域限制，不避让导航条和状态栏，不做处理，和之前的样式保持一致。默认值为
   * false。
   *
   * @default false
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  enableSafeArea?: boolean;
}

/**
 * 半模态面板的标题。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare interface SheetTitleOptions {
  /**
   * 半模态面板的主标题。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  title: ResourceStr;

  /**
   * 半模态面板的副标题。不传入时默认不显示副标题。当需要在标题下方补充说明文字时传入此参数。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  subtitle?: ResourceStr;
}

/**
 * 半模态弹窗的样式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare enum SheetType {
  /**
   * 底部弹窗。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  BOTTOM = 0,

  /**
   * 居中弹窗。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  CENTER = 1,

  /**
   * 跟手弹窗。跟手弹窗面板不支持跟手滑动，下滑面板不关闭。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  POPUP = 2,

  /**
   * 侧边弹窗。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  SIDE = 3,

  /**
   * 全屏弹窗。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  CONTENT_COVER = 4,

  /**
   * 居中的大尺寸弹窗。此时弹窗的默认尺寸为窗口宽高的85%。如果当前窗口宽度小于600vp，则切换为底部样式，即和BOTTOM保持一致。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  CENTER_LARGE = 5
}

/**
 * 半模态的显示层级模式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare enum SheetMode {
  /**
   * 设置半模态面板在当前UIContext内顶层显示，在所有页面之上。和弹窗类组件显示在一个层级。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  OVERLAY = 0,

  /**
   * 设置半模态面板在当前页面内的顶层显示。 
   * 
   * **说明：**
   * 
   * 目前只支持挂载在Page或者NavDestination节点上，若有NavDestination优先挂载在NavDestination上。只支持在这两种页面内顶层显示。
   * 
   * 该模式下新起的页面可以覆盖在半模态弹窗上，页面返回后该半模态依旧存在，半模态面板内容不丢失。 
   * 
   * 该模式下，确保目标页面节点（如Page节点）已挂载上树后再拉起半模态，否则半模态将无法挂载到对应的页面节点内。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  EMBEDDED = 1
}

/**
 * 半模态面板上下滑动时的内容更新方式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare enum ScrollSizeMode {
  /**
   * 设置半模态面板跟手滑动结束后更新内容显示区域。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  FOLLOW_DETENT = 0,

  /**
   * 设置半模态面板在滑动过程中持续更新内容显示区域。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  CONTINUOUS = 1
}

/**
 * 半模态激活输入法时对软键盘的避让方式。
 * 
 * > **说明：**
 * >
 * > 设置POPUP_SHEET避让方式时，半模态只避让由面板内的文本框组件拉起的软键盘场景，其他场景半模态无需避让。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 13 dynamic
 */
declare enum SheetKeyboardAvoidMode {
  /**
   * 设置半模态不避让软键盘。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 13 dynamic
   */
  NONE = 0,

  /**
   * 设置半模态先上抬面板避让软键盘；
   * 
   * 当上抬至最大高度仍不足以避让软键盘时，则通过压缩整体内容完成避让。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 13 dynamic
   */
  TRANSLATE_AND_RESIZE = 1,

  /**
   * 设置半模态通过压缩整体内容避让软键盘。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 13 dynamic
   */
  RESIZE_ONLY = 2,

  /**
   * 设置半模态先上抬面板避让软键盘；
   * 
   * 当上抬至最大高度仍不足以避让软键盘时，则通过滚动内容完成避让。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 13 dynamic
   */
  TRANSLATE_AND_SCROLL = 3,

  /**
   * 设置半模态popup样式弹窗避让软键盘。该避让方式仅在[preferType]{@link SheetOptions}设置为[SheetType.POPUP]{@link SheetType}（跟手弹窗样式）时生效，其他弹窗样式不
   * 支持此避让方式。
   * 
   * 1. 避让软键盘时，在popup样式弹窗当前显示位置无法容纳弹窗尺寸的前提下，遵循先垂直翻转避让，后尝试90°水平旋转避让的规则调整显示位置，以预设方向为下方为例，调整避让顺序依次为：下、上、右、左。
   * 2. 如果设置的对齐方式导致组件布局超出窗口范围，将根据该对齐方式在水平或垂直方向上进行位移，直至组件完全显示在窗口内。
   * 3. 避让软键盘时，如果在四个方向上均无法容纳当前的popup样式弹窗，处理方式遵循开发者设置的placementOnTarget属性：
   * 
   * （1）若属性值为true，将依据设定的placement，向其镜像方向平移，直至弹窗能够完全显示。
   * 
   * （2）若属性值为false，则在四个方向中，选择能够完全展示弹窗宽度且剩余高度最大的方向，通过调整半模态高度以适应当前方向，确保弹窗能够放下，同时保持预设placement对应的对齐方式不变。
   * 
   * 4. 若此时半模态不是跟手样式，则不具备避让软键盘能力。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  POPUP_SHEET = 4
}

/**
 * 控制半模态的关闭。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare interface SheetDismiss {
  /**
   * 半模态面板关闭回调函数。开发者需要退出时调用，不需要退出时无需调用。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  dismiss: () => void;
}

/**
 * 半模态关闭前的回调。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface DismissSheetAction {

  /**
   * 半模态页面关闭回调函数。开发者需要退出页面时调用。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  dismiss: Callback<void>;

  /**
   * 返回本次半模态页面退出的操作类型。
   * 
   * **说明：**
   * 
   * DismissReason.SLIDE只生效半模态侧边弹窗形态，表示右滑退出。若镜像场景则表示左滑退出。
   * 
   * DismissReason.SLIDE_DOWN生效半模态底部弹窗形态和居中弹窗形态，表示下滑退出。
   * 
   * 半模态气泡弹窗形态无滑动退出能力。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  reason: DismissReason;
}

/**
 * 控制半模态关闭前的回弹。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface SpringBackAction {
  /**
   * 半模态页面关闭前控制回弹函数，开发者需要半模态回弹时调用。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  springBack: Callback<void>;
}

/**
 * 模糊快照优化选项。设置该对象后，将开启模糊优化。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @systemapi
 * @stagemodelonly
 * @since 26.0.0 dynamic
 */
declare interface BlurSnapshotOptions {
  /**
   * 设置模糊快照是否开启冻结优化。开启后，在模糊快照时应用冻结优化以降低渲染开销；未设置或设置为false时，冻结优化关闭，采用常规渲染方式。
   * 
   * 拉起半模态后支持动态切换该参数值。
   * 
   * 默认值：false
   * 
   * **系统接口：** 此接口为系统接口。
   *
   * @default false
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   */
  enableFreeze?: boolean;
}

/**
 * 继承自[BindOptions]{@link BindOptions}。
 * 
 * 半模态页面内容选项。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare interface SheetOptions extends BindOptions {
  /**
   * 半模态高度，默认是LARGE。
   * 
   * **说明：**
   * 
   * 1. API version 14开始，底部弹窗横屏时，无状态栏则最大高度为距离屏幕顶部8vp，有状态栏则最大高度为距离状态栏8vp。
   * 2. 底部弹窗时，当设置detents时，该属性设置无效。
   * 3. 底部弹窗竖屏时，最大高度为距离状态栏8vp。
   * 4. 居中弹窗和跟手弹窗设置类型为SheetSize.LARGE和SheetSize.MEDIUM无效，显示默认高度560vp。
   * 5. 居中弹窗和跟手弹窗最小高度为320vp，最大高度为窗口短边的90%。
   * 6. 居中弹窗和跟手弹窗当使用Length设置的高度时，高度大于最大高度，则显示最大高度，小于最小高度，则显示最小高度。
   * 7. 如果半模态使用SheetSize.FIT_CONTENT自适应模式，且类型设置为居中弹窗或跟手弹窗，API version 22及之前版本，高度大于最大高度时显示最大高度，高度小于最小高度时显示最小高度。从API version 23开始，高度大于最大高度时显示最大高度，高度小于最小高度时按照实际自适应高度生效。
   * 8. 侧边弹窗样式下，高度只支持全屏高度。
   * 9. 全屏模态样式下，高度只支持全屏高度。
   *
   * @default SheetSize.LARGE
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  height?: SheetSize | Length;

  /**
   * 是否显示控制条。
   * 
   * 默认值：true 
   * 
   * true：显示控制条。
   * 
   * false：不显示控制条。
   * 
   * **说明：**
   * 
   * 半模态面板的detents属性设置多个不同高度并且设置生效时，默认显示控制条；detents未设置多挡位时，默认不显示控制条。
   *
   * @default true
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  dragBar?: boolean;

  /**
   * 半模态页面的背景蒙层颜色。
   * 
   * 默认值：$r('sys.color.ohos_id_color_mask_thin')。
   * 
   * **说明：**
   * 
   * 当enableOutsideInteractive设置为true时，maskColor设置无效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  maskColor?: ResourceColor;

  /**
   * 半模态页面的切换高度挡位。不设置时默认使用height属性确定半模态高度。
   * 
   * **说明：**
   * 
   * 底部弹窗时，当设置detents时，height属性设置无效。
   * 
   * 从API version 12开始，底部弹窗横屏时该属性设置生效。
   * 
   * 底部弹窗竖屏生效，元组中第一个高度为初始高度。
   * 
   * 面板可跟手滑动切换挡位，松手后是否滑动至目标挡位有两个判断条件：速度和距离。速度超过阈值，则执行滑动至与手速方向一致的目标挡位；速度小于阈值，则引入距离判断条件，当位移距离>当前位置与目标位置的1/2，滑动至与手速方向一致的目标挡
   * 位；位移距离<当前位置与目标位置的1/2，返回至当前挡位。速度阈值：1000px/s，距离阈值：50%。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  detents?: [(SheetSize | Length), (SheetSize | Length)?, (SheetSize | Length)?];

  /**
   * 半模态面板的模糊背景，不同BlurStyle枚举值对应不同强度的模糊效果（如Thin为轻微模糊、Regular为常规模糊、Thick为厚重模糊等）。默认无模糊背景。
   *
   * @default BlurStyle.NONE
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  blurStyle?: BlurStyle;

  /**
   * 是否显示关闭图标。
   * 
   * 2in1设备默认无按钮底板。
   * 
   * 默认值：true。
   * 
   * true：显示关闭图标。
   * 
   * false：不显示关闭图标。
   * 
   * **说明：**
   * 
   * 1. Resource需要为boolean类型。
   * 2. 全屏模态样式（CONTENT_COVER）下不支持显示关闭按钮，该属性设置无效。
   *
   * @default true
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  showClose?: boolean | Resource;

  /**
   * 半模态页面的样式。
   * 
   * **说明：**
   * 
   * 半模态在不同窗口所支持的显示类型：
   * 
   * 1. 宽度 < 600vp：底部、全屏。默认底部样式。
   * 2. 600vp <= 宽度 < 840vp：底部、居中、跟手、侧边、全屏。默认居中样式。
   * 3. 宽度 >= 840vp：底部、居中、跟手、侧边、全屏。默认跟手样式。
   * 4. API version 20开始，窗口宽度大于600vp时，preferType支持设置为SheetType.SIDE。
   * 5. API version 20开始，preferType支持设置为SheetType.CONTENT_COVER，支持设置为全屏模态样式。
   *
   * @type { ?(SheetType.CENTER | SheetType.POPUP) } [since 11 - 11]
   * @type { ?SheetType } [since 12]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  preferType?: SheetType;

  /**
   * 半模态面板的标题。
   * 
   * **说明：**
   * 
   * 当title传入CustomBuilder时，enableFloatingDragBar属性始终为false，不支持悬浮显示控制条。
   * 
   * 全屏模态样式（CONTENT_COVER）下不支持显示标题栏，该属性设置无效。不设置时默认无标题。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  title?: SheetTitleOptions | CustomBuilder;

  /**
   * 半模态页面交互式关闭回调函数。
   * 
   * **说明：**
   * 
   * 当用户执行下拉关闭、侧拉关闭、点击遮罩层关闭、点击关闭按钮的交互操作时，如果已注册回调函数，模态窗口将不会立即关闭。要关闭半模态，需在回调函数中调用shouldDismiss.dismiss()方法来实现。
   * 
   * 如果不注册该回调函数，则用户执行下拉关闭、侧拉关闭、点击遮罩层关闭、点击关闭按钮的交互操作时，正常关闭半模态，无其他行为。
   * 
   * 侧拉关闭又包含侧滑（左滑/右滑）、三键back、键盘ESC关闭。
   * 
   * 同时注册onWillSpringBackWhenDismiss回调时，下拉关闭的回弹行为由onWillSpringBackWhenDismiss控制。
   * 
   * shouldDismiss与[onWillDismiss]{@link SheetOptions}同为半模态交互式关闭回调函数，不建议同时注册两者。若需获取关闭操作类型并自主决定是否关闭，建议使用
   * [onWillDismiss]{@link SheetOptions}替代shouldDismiss。
   * 
   * 建议在[二次确认](docroot://ui/arkts-sheet-page.md#二次确认能力)场景使用。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  shouldDismiss?: (sheetDismiss: SheetDismiss) => void;

  /**
   * 半模态页面的交互式关闭回调函数。允许开发者注册，以获取关闭操作的类型，并决定是否关闭半模态状态。
   * 
   * **说明：**
   * 
   * 当用户执行下拉关闭、侧拉关闭、点击遮罩层关闭、点击关闭按钮的交互操作时，若已注册回调函数，则不会立即关闭页面，而是由开发者通过回调函数[DismissSheetAction]{@link DismissSheetAction}中的
   * reason参数判断关闭操作的类型，进而根据具体原因自主选择是否关闭半模态页面。
   * 
   * 如果不注册该回调函数，则用户执行关闭操作时，正常关闭半模态，无其他行为。
   * 
   * 侧拉关闭又包含侧滑（左滑/右滑）、三键back、键盘ESC关闭。
   * 
   * 在onWillDismiss回调中，不能再做onWillDismiss拦截。
   * 
   * 建议在[二次确认](docroot://ui/arkts-sheet-page.md#二次确认能力)场景使用。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onWillDismiss?: Callback<DismissSheetAction>;

  /**
   * 半模态页面交互式关闭前控制回弹函数。允许开发者注册，以控制半模态页面交互式关闭时的回弹效果。建议在[二次确认](docroot://ui/arkts-sheet-page.md#二次确认能力)场景或需要自定义关闭交互反馈的场景中使
   * 用。
   * 
   * **说明：**
   * 
   * 当用户触发执行下拉关闭操作并同时注册该回调函数与shouldDismiss或onWillDismiss时，由开发者控制下滑关闭时是否回弹。在回调函数中可以通过调用springBack来实现回弹效果。也可以通过不调用
   * springBack来取消回弹效果。
   * 
   * 若不注册该回调函数，但注册shouldDismiss或onWillDismiss时，则默认在下拉关闭时，会触发回弹效果，回弹后再根据shouldDismiss或onWillDismiss内的回调行为决定半模态是否关闭。
   * 
   * 如果不注册该回调函数，且未注册shouldDismiss或onWillDismiss时，默认在下滑关闭时，触发半模态关闭。
   * 
   * 侧边弹窗样式则是在侧拉关闭场景生效springBack。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onWillSpringBackWhenDismiss?: Callback<SpringBackAction>;

  /**
   * 半模态页面显示时，其下层页面是否允许交互。
   * 
   * **说明：**
   * 
   * 设置为true时允许交互，不显示蒙层；设置为false时不允许交互，显示蒙层；若不进行设置，默认底部弹窗与居中弹窗不允许交互，跟手弹窗允许交互。当设置为true时，maskColor设置无效。
   *
   * @default false
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  enableOutsideInteractive?: boolean;

  /**
   * 设置半模态页面的宽度。不设置时默认为各弹窗样式对应的默认宽度规格。
   * 
   * 百分比参数方式：以父元素宽的百分比来设置半模态页面的宽度。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  width?: Dimension;

  /**
   * 设置半模态页面的边框宽度。
   * 
   * 可分别设置4个边框宽度。
   * 
   * 默认值：0vp
   * 
   * 百分比参数方式：以半模态页面宽度的百分比来设置半模态页面的边框宽度。
   * 
   * 当半模态页面左边框和右边框大于半模态页面宽度，半模态页面上边框和下边框大于半模态页面高度，显示可能不符合预期。
   * 
   * **说明：**
   * 
   * 底部弹窗时，底部边框宽度设置无效。设置systemMaterial属性时，该属性效果可能被覆盖，不建议与systemMaterial一起使用。取值范围为非负数，传入负值时设置无效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  borderWidth?: Dimension | EdgeWidths | LocalizedEdgeWidths;

  /**
   * 设置半模态页面的边框颜色。
   * 
   * 默认值：Color.Black
   * 
   * 如果使用borderColor属性，需要和borderWidth属性一起使用；未设置borderWidth时，由于borderWidth默认值为0，边框颜色不可见。 
   * 
   * **说明：**
   * 
   * 底部弹窗时，底部边框颜色设置无效。设置systemMaterial属性时，该属性效果可能被覆盖，不建议与systemMaterial一起使用。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  borderColor?: ResourceColor | EdgeColors | LocalizedEdgeColors;

  /**
   * 设置半模态页面的边框样式。
   * 
   * 默认值：BorderStyle.Solid
   * 
   * 如果使用borderStyle属性，需要和borderWidth属性一起使用；未设置borderWidth时，由于borderWidth默认值为0，边框样式不可见。 
   * 
   * **说明：**
   * 
   * 底部弹窗时，底部边框样式设置无效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  borderStyle?: BorderStyle | EdgeStyles;

  /**
   * 设置半模态页面的阴影，可通过ShadowOptions自定义阴影参数，或通过ShadowStyle使用预设阴影样式（如OUTER_FLOATING_SM为小型外浮阴影、OUTER_FLOATING_MD为中型外浮阴影等）。
   * 
   * **默认值**：非2in1设备默认无阴影。2in1设备默认值：ShadowStyle.OUTER_FLOATING_SM。
   * 
   * **说明：**
   * 
   * 设置systemMaterial属性时，该属性效果可能被覆盖，不建议与systemMaterial一起使用。全屏模态样式（CONTENT_COVER）下不支持阴影，该属性设置无效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  shadow?: ShadowOptions | ShadowStyle;

  /**
   * 半模态页面高度变化回调函数。不设置时不触发回调。
   * 
   * **说明：**
   * 
   * 底部弹窗时，只有挡位变化和拖拽跟手才返回每一帧高度，拉起半模态和避让软键盘只返回最后的高度，其他弹窗只在半模态拉起返回最后高度。
   * 
   * 返回值为px。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onHeightDidChange?: Callback<number>;

  /**
   * 设置半模态页面的显示层级。
   * 
   * 默认值：SheetMode.OVERLAY
   * 
   * **说明：**
   * 
   * 1. 半模态显示期间mode属性不支持动态切换，两种模式的显示层级完全不同，无法做到显示期间同一个半模态从一个层级变换到另一个层级。建议在使用时明确诉求固定mode值。 
   * 2. 设置SheetMode.EMBEDDED时不支持设置UIContext属性，两者对应的半模态显示层级效果互相冲突。
   * 3. 使用[openBindSheet]{@link UIContext#openBindSheet}启动半模态页面，若未传入有效的targetId，则不支持设置为SheetMode.EMBEDDED，默认为SheetMode.OVERLAY。
   *
   * @default SheetMode.OVERLAY
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  mode?: SheetMode;

  /**
   * 设置半模态面板滑动时，内容区域刷新时机。
   * 
   * 默认值：ScrollSizeMode.FOLLOW_DETENT
   *
   * @default ScrollSizeMode.FELLOW_DETEND
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  scrollSizeMode?: ScrollSizeMode;

  /**
   * 半模态页面挡位变化回调函数。不设置时不触发回调。
   * 
   * **说明：**
   * 
   * 该回调仅在底部弹窗场景下触发，挡位变化返回最后的高度。
   * 
   * 返回值为px。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onDetentsDidChange?: Callback<number>;

  /**
   * 半模态页面宽度变化回调函数。不设置时不触发回调。
   * 
   * **说明：**
   * 
   * 宽度变化时返回最后的宽度。
   * 
   * 返回值为px。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onWidthDidChange?: Callback<number>;

  /**
   * 半模态页面样式变化回调函数。
   * 
   * **说明：**
   * 
   * 样式变化时返回最后的样式。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onTypeDidChange?: Callback<SheetType>;

  /**
   * 在UIContext实例对应的窗口中显示半模态。不传入时默认在当前UIContext对应的窗口中显示半模态。当需要在指定窗口中显示半模态时传入此参数。
   * 
   * **说明：**
   * 
   * 使用[openBindSheet]{@link UIContext#openBindSheet}启动的半模态页面，不支持设置、更
   * 新该属性。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  uiContext?: UIContext;

  /**
   * 设置半模态激活输入法时对软键盘的避让方式。
   * 
   * **默认值：** TRANSLATE_AND_SCROLL
   *
   * @default SheetKeyboardAvoidMode.TRANSLATE_AND_SCROLL
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 13 dynamic
   */
  keyboardAvoidMode?: SheetKeyboardAvoidMode;

  /**
   * 是否响应悬停态。
   * 
   * 默认值：false，默认不响应。
   * 
   * 2in1设备默认值：true 
   * 
   * true：响应悬停态。
   * 
   * false：不响应悬停态。
   * 
   * **说明：**
   * 
   * 底部弹窗样式、跟手弹窗样式、侧边弹窗样式和全屏模态样式不响应悬停态。子窗模式不支持悬停态。
   *
   * @default false
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 14 dynamic
   */
  enableHoverMode?: boolean;

  /**
   * 悬停态下弹窗默认展示区域。该属性仅在[enableHoverMode]{@link SheetOptions}设置为true时生效。
   * 
   * 默认值：HoverModeAreaType.BOTTOM_SCREEN 
   * 
   * 2in1设备默认值：HoverModeAreaType.TOP_SCREEN 
   * 
   * **说明：**
   * 
   * 侧边弹窗样式和全屏弹窗样式不支持悬停态区域设置。
   *
   * @default HoverModeAreaType.BOTTOM_SCREEN
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 14 dynamic
   */
  hoverModeArea?: HoverModeAreaType;

  /**
   * 设置半模态弹窗偏移量。仅当半模态为底部弹窗时，支持设置底部间距。不支持设置半模态的[SheetOptions]{@link SheetOptions}中的detents属性。y轴设置为正数时不生效，将回退至默认值0vp。
   * 
   * 默认值：x轴坐标为0vp，y轴坐标为0vp。
   * 
   * **系统接口：** 此接口为系统接口。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 14 dynamic
   */
  offset?: Position;

  /**
   * 设置半模态面板内容区边缘回弹效果，支持单边生效。
   * 
   * **默认值**：默认双边生效，即[EffectEdge]{@link EffectEdge}.START | [EffectEdge]{@link EffectEdge}.END（即数值3）。
   * 
   * **说明：**
   * 
   * 1. 仅上边缘生效：[EffectEdge]{@link EffectEdge}.START。
   * 2. 仅下边缘生效：[EffectEdge]{@link EffectEdge}.END。
   * 3. 双边生效：[EffectEdge]{@link EffectEdge}.START | [EffectEdge]{@link EffectEdge}.END（即数值3）。
   * 4. 双边不生效：[EffectEdge]{@link EffectEdge}.START & [EffectEdge]{@link EffectEdge}.END（即数值0）。
   *
   * @default 3
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  effectEdge?: number;

  /**
   * 设置半模态页面圆角半径。
   * 
   * 不建议设置4个圆角大小不相等，圆角大小相等时面板视觉体验最佳。
   * 
   * **默认值**：32vp
   * 
   * **说明：**
   * 
   * 1. 根据设置的圆角半径值显示，如果未设置，则使用默认值。底部样式不显示半模态底部2个圆角，即使设置了底部2个圆角也不生效。
   * 2. 分别设置4个方向的圆角半径后，如果某个方向的圆角半径值为无效值（如负值），异常方向的圆角值重置为默认值，非异常方向的圆角值为已设置的值。如果统一设置的圆角半径值为无效值（如负值），4个方向的圆角都重置为默认值。
   * 3. 半径设置为百分比时，以半模态页面的宽度为基准。
   * 4. 当圆角的半径大于半模态页面宽度一半时，圆角的半径取值为半模态页面宽度的一半。
   * 5. 当半模态页面高度过小且圆角半径设置过大时，可能导致显示异常。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  radius?: LengthMetrics | BorderRadiuses | LocalizedBorderRadiuses;

  /**
   * 支持非手势切换挡位。
   * 
   * **默认值：** detents[0]。
   * 
   * **说明：**
   * 
   * 1. 该接口取值范围为detents数组范围，若设值非detents范围，该接口无效。
   * 2. 当设置SheetSize.FIT_CONTENT时，该接口无效。
   * 3. 不建议手势切换挡位与该接口切换挡位同时生效使用，同时生效时挡位切换行为可能不可预期。
   *
   * @default detents[0]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  detentSelection?: SheetSize | Length;

  /**
   * 设置半模态popup样式弹窗相对于目标的显示位置。侧边弹窗样式下该属性只支持气泡样式。
   * 
   * 默认值：Placement.Bottom
   * 
   * **说明：** 
   * 
   * 1. popup样式弹窗在确保指定位置能容纳弹窗尺寸的前提下，优先依据设定的placement展示弹窗。若不可行，则遵循先垂直翻转，后尝试90°水平旋转的规则调整显示位置，以预设方向为下方为例，调整顺序依次为：下、上、右、左。
   * 2. 如果设置的对齐方式导致组件布局超出窗口范围，将根据该对齐方式在水平或垂直方向上进行位移，直至组件完全显示在窗口内。
   * 3. 如果在四个方向上均无法容纳当前的popup样式弹窗，处理方式遵循开发者设置的placementOnTarget属性：
   * 
   * 1）若属性值为true，将依据设定的placement，向其镜像方向平移，直至弹窗能够完全显示。
   * 
   * 2）若属性值为false，则在四个方向中，选择能够完全展示弹窗宽度且剩余高度最大的方向，通过调整半模态高度以适应当前方向，确保弹窗能够放下，同时保持预设placement对应的对齐方式不变。
   *
   * @default Placement.Bottom
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  placement?: Placement;

  /**
   * 半模态popup样式弹窗在当前窗口下，四个方向均无法容纳该弹窗大小时，设置是否允许其覆盖在目标节点上。侧边弹窗样式下该属性只支持气泡样式。该属性需配合[placement]{@link SheetOptions}属性使用，
   * placementOnTarget的处理方式基于placement设定的显示方向。
   * 
   * 默认值：true 
   * 
   * true：允许其覆盖在目标节点上。
   * 
   * false：不允许其覆盖在目标节点上。
   *
   * @default true
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  placementOnTarget?: boolean;

  /**
   * 半模态是否在独立子窗中显示。
   * 
   * 默认值：false
   * 
   * **说明：** 
   * 
   * 1. 若属性值为true，半模态可以在独立子窗口中展示，并且可以超过应用窗口范围。
   * 2. 若属性值为false，半模态只能在应用窗口范围内展示。
   * 3. 不建议在showInSubWindow为true的弹窗嵌套显示另一个showInSubWindow为true的弹窗，半模态可能会影响其他组件行为。
   * 4. 不建议在showInSubWindow为true的弹窗中使用CalendarPicker、CalendarPickerDialog、DatePickerDialog、TextPickerDialog、TimePickerDialog等picker组件，半模态会影响上述组件行为。
   * 5. 半模态显示期间该属性不支持动态切换。
   *
   * @default false
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamic
   */
  showInSubWindow?: boolean;

  /**
   * 控制条是否悬浮显示，true为悬浮显示，false为不悬浮显示。
   * 
   * 默认值：false 
   * 
   * **说明：** 
   * 
   * 悬浮效果只在控制条显示的场景生效，且控制条不占位。
   * 
   * title传入[CustomBuilder]{@link CustomBuilder}时enableFloatingDragBar始终为false。
   * 
   * 侧边弹窗样式下不支持浮动控制条。
   *
   * @default false
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  enableFloatingDragBar?: boolean;

  /**
   * bindSheet全屏模态样式的系统转场方式。该属性仅在[preferType]{@link SheetOptions}设置为[SheetType.CONTENT_COVER]{@link SheetType}（全屏弹窗样式）时生
   * 效，其他弹窗样式设置该属性无效。
   * 
   * 默认值：ModalTransition.DEFAULT
   *
   * @default ModalTransition.DEFAULT
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  modalTransition?: ModalTransition;

  /**
   * 设置组件绘制圆角的模式。
   * 
   * 默认值：RenderStrategy.FAST 
   * 
   * **说明：** 当半模态设置模糊时，可通过设置为OFFSCREEN离屏模式解决半模态顶部或顶部圆角区域内显示效果异常问题。popup样式不支持设置组件绘制圆角模式。
   *
   * @default RenderStrategy.FAST
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  radiusRenderStrategy?: RenderStrategy;

  /**
   * 设置组件的系统材质。
   * 
   * 默认值：undefined，会清除由该接口设置的材质效果。 
   * 
   * **说明**: 不同系统材质对应不同的属性影响效果，该接口影响背景色
   * [backgroundColor]{@link CommonMethod#backgroundColor}、边框
   * 颜色[borderColor]{@link CommonMethod#borderColor}、边框宽度[borderWidth]{@link CommonMethod#borderWidth}、阴影
   * [shadow]{@link CommonMethod#shadow(value: ShadowOptions | ShadowStyle)}，不建议与上述接口一起使用。使用示例请参考
   * [示例10（半模态设置系统材质）]{@link CommonMethod}。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  systemMaterial?: SystemUiMaterial;

  /**
   * 设置半模态弹窗边缘光效动画模式。未设置该属性时，边缘光效动画默认关闭。对于半模态弹窗的边缘光效动画，EDGELIGHT_AUTO：在所有算力设备都关闭；EDGELIGHT_ENABLED：开启边缘光效动画；
   * EDGELIGHT_DISABLED：关闭边缘光效动画。
   * 
   * 默认值：EdgeLightMode.EDGELIGHT_DISABLED
   * 
   * **系统接口：** 此接口为系统接口。
   *
   * @default EdgeLightMode.EDGELIGHT_DISABLED
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   */
  edgeLightMode?: EdgeLightMode;

  /**
   * 半模态模糊快照优化选项，用于降低模糊渲染的计算开销。当使用blurStyle或systemMaterial设置模糊或材质效果时发现功耗明显增加时，可开启模糊优化。开启后，若半模态配置了blurStyle或
   * systemMaterial，其模糊效果将使用快照渲染以降低计算开销；若未设置blurStyle或systemMaterial，则开启enableBlurSnapshot不产生模糊优化效果。该属性在半模态展示后不支持和
   * undefined之间的动态切换，若在展示后尝试切换则设置不生效。半模态的POPUP类型不支持模糊优化，若在POPUP类型上设置enableBlurSnapshot=true则该设置不生效。
   * 
   * 默认值：undefined，关闭模糊优化
   * 
   * **系统接口：** 此接口为系统接口。
   *
   * @default undefined
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   */
  blurSnapshot?: BlurSnapshotOptions;

  /**
   * 标题栏背景模糊效果，支持自定义模糊参数。仅当标题栏存在时生效。
   *
   * 默认值：undefined，表示不设置标题栏背景模糊效果
   *
   * **说明：**
   *
   * 全屏模态样式（CONTENT_COVER）下不支持标题栏背景模糊，该属性设置无效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.0.1 dynamiconly
   */
  titleBarBackgroundBlur?: SheetTitleBarBackgroundBlurOptions;

  /**
   * 标题栏悬浮模式。
   * 
   * - STANDARD：标题栏与内容上下排布，无重叠。
   * - STACK：标题栏悬浮于内容之上。开发者需要在内容顶部添加padding以避免遮挡。
   * - SAFE_AREA_PADDING：标题栏放置在安全区域padding区域。内容扩展到安全区域，
   * 滚动内容裁剪到安全区域。
   * 默认值为**SheetTitleBarHoverMode.STANDARD**。通过{@link UIContext.applyDefaultImmersiveStrategy}
   * 成功设置{@link ImmersiveStrategy.BIND_SHEET_EXPAND_SAFE_AREA}后，默认值为
   * **SheetTitleBarHoverMode.SAFE_AREA_PADDING**。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  titleBarHoverMode?: SheetTitleBarHoverMode;

  /**
   * 半模态内容区Scroll滚动条的显示状态。
   *
   * 默认值：BarState.Off
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamiconly
   */
  scrollBarState?: BarState;

  /**
   * 关闭按钮的系统材质效果。
   *
   * 默认值：undefined，表示不设置系统材质
   *
   * 从API版本26.0.1开始，当该属性未设置时，使用半模态的systemMaterial接口设置材质会赋予关闭按钮一种系统内置的材质效果。
   *
   * 通过该接口设置的材质效果会覆盖由半模态的systemMaterial接口带来的关闭按钮的内置材质效果。
   *
   * **说明：**
   *
   * 全屏模态样式（CONTENT_COVER）下不支持关闭按钮系统材质，该属性设置无效。
   *
   * **系统接口：** 此接口为系统接口。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.0.1 dynamiconly
   */
  closeButtonMaterial?: SystemUiMaterial;

  /**
   * 半模态如何适配握持习惯。
   *
   * 默认值：HandednessFollowMode.NONE，不适配握持习惯
   *
   * **说明：**
   *
   * 该属性仅在preferType设置为SheetType.CENTER（居中弹窗）时生效，其他弹窗样式下该属性不生效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  adaptToHandedness?: HandednessFollowMode;

  /**
   * 标题栏提亮压暗模式。
   * 设置后标题栏内容（主标题、副标题、关闭按钮）提亮或压暗，以提升通透材质背景下的可读性。
   * 其中主标题、副标题仅对[SheetTitleOptions]{@link SheetTitleOptions}形式的系统标题生效，
   * 对[CustomBuilder]{@link CustomBuilder}自定义标题不生效。
   * 仅对高算力和中算力设备生效，设备算力等级可通过
   * [uiMaterial.getGlobalMaterialLevel]{@link @ohos.arkui.uiMaterial:uiMaterial.getGlobalMaterialLevel}接口获取。
   * 默认值：undefined，表示不使用提亮压暗效果。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic
   */
  titleBarVibrancyMode?: VibrancyMode;

  /**
   * 为组件添加颜色滤镜效果。颜色滤镜通过4x5颜色矩阵对组件像素进行颜色变换，可用于实现护眼模式、色温调节等视觉效果。
   * 参数类型为[ColorFilter]{@link ColorFilter}对象。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  colorFilterEffect?: ColorFilter;
}

/**
 * 标题栏背景模糊样式枚举。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @systemapi
 * @stagemodelonly
 * @since 26.0.1 dynamiconly
 */
declare enum SheetTitleBarBackgroundBlur {
  /**
   * 无模糊效果。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.0.1 dynamiconly
   */
  NONE = 0,

  /**
   * 渐变模糊，从标题栏顶部向下渐变至透明。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.0.1 dynamiconly
   */
  GRADIENT = 1
}

/**
 * 标题栏背景模糊效果层的自定义参数，所有子属性均为可选，未设置的属性使用系统默认值。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @systemapi
 * @stagemodelonly
 * @since 26.0.1 dynamiconly
 */
declare interface SheetTitleBarBackgroundBlurOptions {
  /**
   * 模糊效果层的模糊样式，设置为GRADIENT启用渐变模糊效果。
   *
   * 默认值：SheetTitleBarBackgroundBlur.NONE
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.0.1 dynamiconly
   */
  blurStyle?: SheetTitleBarBackgroundBlur;
}

/**
 * 标题栏悬浮模式枚举。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.1 dynamic
 */
declare enum SheetTitleBarHoverMode {
  /**
   * 标准模式：标题栏与内容上下排布，无重叠。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  STANDARD = 0,

  /**
   * 堆叠模式：标题栏悬浮于内容之上。
   * 开发者需要在内容顶部添加padding以避免遮挡。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.1 dynamic
   */
  STACK = 1,

  /**
   * 安全区域填充模式：标题栏放置在安全区域padding区域。
   * 内容扩展到安全区域，滚动内容裁剪到安全区域。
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
 * 组件不同状态下的样式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 8 dynamic
 */
declare interface StateStyles {

  /**
   * 组件无状态时的样式。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  normal?: any;

  /**
   * 组件按下状态的样式。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  pressed?: any;

  /**
   * 组件禁用状态的样式。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  disabled?: any;

  /**
   * 组件获焦状态的样式。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  focused?: any;

  /**
   * 组件点击状态的样式。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  clicked?: any;

  /**
   * 组件选中状态的样式。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  selected?: object;

  /**
   * 组件悬浮状态的样式。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  hovered?: object;
}

/**
 * 气泡文本的样式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare interface PopupMessageOptions {

  /**
   * 设置气泡信息文本颜色。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  textColor?: ResourceColor;

  /**
   * 设置气泡信息字体属性。
   * 
   * **说明：** 
   * 
   * 1. 不支持设置family。
   * 2. Font中的weight属性不支持传入number类型。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  font?: Font;
}

/**
 * 关闭原因类型。
 *
 * @enum { number }
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare enum DismissReason {

  /**
   * 点击三键back、侧滑（左滑/右滑）、键盘ESC。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  PRESS_BACK = 0,

  /**
   * 点击遮障层时。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  TOUCH_OUTSIDE = 1,

  /**
   * 点击关闭按钮。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  CLOSE_BUTTON = 2,

  /**
   * 下拉关闭。
   * 
   * **说明：** 
   * 
   * 该接口仅支持在[半模态转场]{@link CommonMethod}中使用。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  SLIDE_DOWN = 3,

  /**
   * 滑动交互，不是向下滑动。
   * 默认表示向右滑动，镜像操作后表示向左滑动。
   * 不支持选择向左或向右滑动。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  SLIDE = 4
}

/**
 * 气泡关闭的信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface DismissPopupAction {

  /**
   * Popup关闭回调函数。开发者需要退出时调用，不需要退出时无需调用。
   *
   * @type { Callback<void> }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  dismiss: Callback<void>;

  /**
   * 关闭原因，返回本次拦截Popup消失的事件原因。
   *
   * @type { DismissReason }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  reason: DismissReason;
}

/**
 * 气泡的显示状态。
 *
 * @interface PopupStateChangeParam
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 18 dynamic
 */
declare interface PopupStateChangeParam {

  /**
   * 气泡的显示状态。true表示气泡打开，false表示气泡关闭。
   *
   * @type { boolean }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  isVisible: boolean;
}

/**
 * 气泡状态变化事件回调。
 *
 * @param { PopupStateChangeParam } event - 气泡当前的显示状态。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 18 dynamic
 */
declare type PopupStateChangeCallback = (event: PopupStateChangeParam) => void;

/**
 * 设置遮罩层颜色。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 18 dynamic
 */
declare interface PopupMaskType {

  /**
   * 设置遮罩层颜色。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  color: ResourceColor;
}

/**
 * 弹出边框线性渐变色。
 *
 * @interface PopupBorderLinearGradient
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 20 dynamic
 */
declare interface PopupBorderLinearGradient {

  /**
   * 线性渐变的方向。
   * 
   * 默认值：GradientDirection.Bottom 
   * 
   * **说明：** 
   * 
   * 当线性渐变的方向设置为GradientDirection.None时，显示默认值。
   *
   * @type { ?GradientDirection }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  direction?: GradientDirection;

  /**
   * 指定渐变色颜色和其对应的百分比位置的数组，设置非法颜色直接跳过。
   * 
   * **说明：** 
   * 
   * 颜色设置方式可参考：[ResourceColor]{@link ResourceColor}，非[ResourceColor]{@link ResourceColor}范围内的颜色值即为非法颜色。
   * 
   * 数组内颜色设置为undefined或者null时，默认为黑色。
   * 
   * colors参数的约束：
   * 
   * [ResourceColor]{@link ResourceColor}表示填充的颜色，number表示指定颜色所处的位置，取值范围为[0,1.0]，0表示需要设置渐变色的容器的起始位置，1.0表示容器的结束位置。为实现多个颜色渐
   * 变效果，建议多个数组中number参数递增设置，如后一个数组number参数比前一个数组number小时，按照等于前一个数组number的值处理。
   *
   * @type { Array<[ResourceColor, number]> }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  colors: Array<[ResourceColor, number]>;
}

/**
 * 配置弹出气泡的参数。使用[UIContext]{@link @ohos.arkui.UIContext}中的
 * [getPromptAction()]{@link @ohos.arkui.UIContext#getPromptAction}方法获取到
 * [PromptAction]{@link @ohos.arkui.UIContext#PromptAction}对象，再通过该对象调用
 * [openPopup]{@link PromptAction#openPopup}和
 * [updatePopup]{@link PromptAction#updatePopup}时传入的options参数。
 *
 * @interface PopupCommonOptions
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 18 dynamic
 */
declare interface PopupCommonOptions {

  /**
   * 气泡组件优先显示的位置，当前位置显示不下时，会自动调整位置。
   * 
   * 默认值：Placement.Bottom
   *
   * @type { ?Placement }
   * @default Placement.Bottom
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  placement?: Placement;

  /**
   * 气泡的颜色。如需去除模糊背景填充效果，需将backgroundBlurStyle设置为BlurStyle.NONE。默认值：透明色[TRANSPARENT]{@link Color}加模糊背景填充效果
   * [COMPONENT_ULTRA_THICK]{@link BlurStyle}。
   *
   * @type { ?ResourceColor }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  popupColor?: ResourceColor;

  /**
   * 设置是否显示箭头。值为true时显示箭头，值为false时不显示箭头。
   * 
   * 如果箭头所在方位侧的气泡长度不足以显示下箭头，则会默认不显示箭头。比如：placement设置为Left，此时如果气泡高度小于箭头的宽度（32vp）与气泡圆角两倍（48vp）之和（80vp），则实际不会显示箭头。
   * 
   * 默认值：true
   *
   * @type { ?boolean }
   * @default true
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  enableArrow?: boolean;

  /**
   * 页面有操作时，气泡是否自动关闭。
   *
   * true：自动关闭气泡；false：气泡不会自动关闭。
   * 
   * 默认值：true
   *
   * @type { ?boolean }
   * @default true
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  autoCancel?: boolean;

  /**
   * 气泡状态变化事件回调。
   * 
   * **说明：**
   * 
   * 不支持通过[updatePopup]{@link PromptAction#updatePopup}进行更新。
   *
   * @type { ?PopupStateChangeCallback }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  onStateChange?: PopupStateChangeCallback;

  /**
   * Popup箭头在气泡处的偏移。
   * 
   * 箭头在气泡上下方时，数值为0表示箭头居最左侧，偏移量为箭头至最左侧的距离，默认居中。
   * 
   * 箭头在气泡左右侧时，偏移量为箭头至最上侧的距离，默认居中。
   * 
   * 显示在屏幕边缘时，气泡会自动左右偏移，数值为0时箭头始终指向绑定组件。
   * 
   * 单位：vp
   * 
   * **说明：** 
   * 
   * 1. 没设置arrowOffset的情况下，气泡箭头与四个角的距离不能小于圆角半径。
   * 2. 只有arrowPointPosition不设置或者设置为null、undefined时，arrowOffset属性才生效。
   * 3. 不支持设置百分比。
   *
   * @type { ?Length }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  arrowOffset?: Length;

  /**
   * 气泡是否显示在创建的子窗里。
   *
   * true：气泡会显示在创建的子窗里；false：气泡会显示在对应的主窗中。
   * 
   * 默认值：false
   * 
   * **说明：**
   * 
   * 不支持通过[updatePopup]{@link PromptAction#updatePopup}进行更新。
   *
   * @type { ?boolean }
   * @default false
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  showInSubWindow?: boolean;

  /**
   * 设置气泡是否有遮罩层及遮罩颜色。设置为false时不显示遮罩层，设置为true时显示透明色遮罩层，设置为PopupMaskType时显示指定颜色的遮罩层。默认值：true
   *
   * @type { ?(boolean | PopupMaskType) }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  mask?: boolean | PopupMaskType;

  /**
   * 设置Popup与宿主节点的间隙。不支持设置百分比。
   * 
   * 默认值：8
   * 
   * 单位：vp
   *
   * @type { ?Length }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  targetSpace?: Length;

  /**
   * 设置Popup组件相对于placement设置的显示位置的偏移。
   * 
   * **说明：**
   * 
   * 不支持设置百分比。
   * 
   * 默认值：{ x: 0, y: 0 }
   * 
   * 单位：vp
   *
   * @type { ?Position }
   * @default { x: 0, y: 0 }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  offset?: Position;

  /**
   * 气泡宽度，未设置或者异常值场景下，气泡自适应内容宽度。
   *
   * 单位：vp
   *
   * @type { ?Dimension }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  width?: Dimension;

  /**
   * 气泡箭头相对于父组件显示位置，气泡箭头在垂直和水平方向上有Start、Center、End三个位置点可选。以上所有位置点均位于父组件区域的范围内，不会超出父组件的边界范围。
   *
   * 默认值：ArrowPointPosition.CENTER
   *
   * @type { ?ArrowPointPosition }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  arrowPointPosition?: ArrowPointPosition;

  /**
   * 设置箭头宽度。若所设置的箭头宽度超过所在边的长度减去两倍的气泡圆角大小，则不绘制气泡箭头。
   *
   * 默认值：16
   *
   * 单位：vp
   *
   * **说明：**
   *
   * 不支持设置百分比。
   *
   * @type { ?Dimension }
   * @default 16.0_vp.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  arrowWidth?: Dimension;

  /**
   * 设置箭头高度。
   *
   * 默认值：8
   *
   * 单位：vp
   *
   * **说明：**
   *
   * 不支持设置百分比。
   *
   * @type { ?Dimension }
   * @default 8.0_vp.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  arrowHeight?: Dimension;

  /**
   * 设置气泡圆角半径。
   *
   * 默认值：20
   *
   * 单位：vp
   *
   * @type { ?Dimension }
   * @default 20.0_vp.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  radius?: Dimension;

  /**
   * 设置气泡阴影。
   *
   * 默认值：ShadowStyle.OUTER_DEFAULT_MD
   *
   * @type { ?(ShadowOptions | ShadowStyle) }
   * @default ShadowStyle.OUTER_DEFAULT_MD.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  shadow?: ShadowOptions | ShadowStyle;

  /**
   * 设置气泡模糊背景参数。
   *
   * 默认值：BlurStyle.COMPONENT_ULTRA_THICK
   *
   * @type { ?BlurStyle }
   * @default BlurStyle.COMPONENT_ULTRA_THICK
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  backgroundBlurStyle?: BlurStyle;

  /**
   * 设置气泡弹出后是否获焦。
   * 
   * true：气泡可以获焦；false：气泡不会获焦。
   * 
   * 默认值：false
   * 
   * **说明：**
   * 
   * 不支持通过[updatePopup]{@link PromptAction#updatePopup}进行更新。
   *
   * @type { ?boolean }
   * @default false
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  focusable?: boolean;

  /**
   * 自定义设置Popup气泡显示和退出的动画效果。
   * 
   * **说明：**
   * 
   * 1. 如果不设置，则使用默认的显示/退出动效。
   * 2. 显示动效中按back键，打断显示动效，执行退出动效，动画效果为显示动效与退出动效的曲线叠加后的效果。
   * 3. 退出动效中按back键，不会打断退出动效，退出动效继续执行，back键不被响应。
   * 
   * 4.不支持通过[updatePopup]{@link PromptAction#updatePopup}进行更新。
   *
   * @type { ?TransitionEffect }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  transition?: TransitionEffect;

  /**
   * 设置Popup交互式关闭拦截开关及拦截回调函数，默认值为true，Popup响应点击、侧滑（左滑/右滑）、三键back。
   * 
   * 1. 当为boolean类型时，如果设置为false，则不响应点击、侧滑（左滑/右滑）、三键back、路由跳转或键盘ESC退出事件，仅当设置“气泡显示状态”参数show值为false时才退出；如果设置为true，则正常响应退出事件；
   * 2. 如果设置为函数类型，则拦截退出事件且执行回调函数。侧滑（左滑/右滑）、三键back、路由跳转或键盘ESC在回调函数中返回的reason为PRESS_BACK，点击为TOUCH_OUTSIDE。
   * 
   * **说明：**
   * 
   * 1. 在onWillDismiss回调中，不能再做onWillDismiss拦截。
   * 2. 不支持通过[updatePopup]{@link PromptAction#updatePopup}进行更新。
   *
   * @type { ?(boolean | Callback<DismissPopupAction>) }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  onWillDismiss?: boolean | Callback<DismissPopupAction>;

 /**
   * Popup组件是否响应悬停态（半折叠状态）变化，即在悬停态下是否触发避让折痕区域。
   * 
   * 默认值：false，2in1设备默认为true。未设置或者值为非法值时，生效默认值。
   * 
   * **说明：** 
   * 
   * 1. 如果Popup的弹出位置在悬停态折痕区域，Popup组件不会响应悬停态。
   * 2. 2in1设备从API version 20开始生效。
   * 3. 2in1设备仅在窗口瀑布模式下生效。
   *
   * @default false
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  enableHoverMode?: boolean;

  /**
   * 气泡绑定的宿主组件或其宿主组件的父容器添加了旋转、缩放等变换时，气泡是否跟随宿主组件变换。
   * 
   * true：气泡可以拿到变换后宿主的位置，显示到相应位置；false：气泡拿不到宿主变换后的位置，可能显示异常。
   * 
   * 默认值：false
   *
   * @default false
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  followTransformOfTarget?: boolean;

  /**
   * 设置Popup避让时是否覆盖指向组件。
   * 
   * 默认值：AvoidanceMode.COVER_TARGET
   *
   * @type { ?AvoidanceMode }
   * @default AvoidanceMode.COVER_TARGET
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  avoidTarget?: AvoidanceMode;

  /**
   * 设置Popup组件外描边的宽度。
   * 
   * 默认值：1 
   * 
   * 单位：vp
   * 
   * **说明：** 
   * 
   * 1. 不支持设置百分比，设置百分比时按0处理。
   * 2. 在没有设置Popup组件外描边的情况下，该接口需要和outlineLinearGradient配合使用。
   * 3. 当设置双描边时，建议外描边宽度不超过10vp。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  outlineWidth?: Dimension;

  /**
   * 设置Popup组件内描边的宽度。
   * 
   * 默认值：1 
   * 
   * 单位：vp
   * 
   * **说明：** 
   * 
   * 1. 不支持设置百分比，设置百分比时按0处理。
   * 2. 在没有设置Popup组件内描边的情况下，该接口需要和borderLinearGradient配合使用。
   * 3. 当设置双描边时，建议内描边宽度不超过10vp。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  borderWidth?: Dimension;

  /**
   * 设置Popup组件外描边线性渐变的颜色。
   * 
   * **说明：** 
   * 
   * 1. outlineLinearGradient不设置或者设置为null、undefined时，外描边没有线性渐变效果。
   * 2. outlineLinearGradient设置时，direction默认值是：GradientDirection.Bottom。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  outlineLinearGradient?: PopupBorderLinearGradient;

  /**
   * 设置Popup组件内描边线性渐变的颜色。
   * 
   * **说明：** 
   * 
   * 1. borderLinearGradient不设置或者设置为null、undefined时，内描边没有线性渐变效果。
   * 2. borderLinearGradient设置时，direction默认值是：GradientDirection.Bottom。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  borderLinearGradient?: PopupBorderLinearGradient;

  /**
   * 设置气泡深浅色模式，默认跟随绑定组件深浅色模式。
   * 
   * 默认值：AnchoredColorMode.FOLLOW_TARGET
   * 
   * **说明：**
   * 
   * 1. 仅当绑定组件使用了[WithTheme]{@link WithTheme}标签时，该属性才会生效。
   * 2. 该属性仅影响组件的默认样式，以及开发者设置的涉及深浅色资源的属性。
   * 3. 设置为AnchoredColorMode.FOLLOW_SYSTEM时，模糊材质可以跟随，文字颜色以及涉及深浅色资源的属性仍保持跟随绑定组件的深浅色配置。
   *
   * @default AnchoredColorMode.FOLLOW_TARGET
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  colorMode?: AnchoredColorMode;

  /**
   * 设置组件的系统材质。
   * 
   * 默认值：undefined，会清除由该接口设置的材质效果。 
   * 
   * **说明：** 
   * 
   * 不同系统材质对应不同的属性影响效果，该接口影响背景色[backgroundColor]{@link CommonMethod#backgroundColor(value: ResourceColor)}、边框颜色
   * [borderColor]{@link CommonMethod#borderColor}、边框宽度[borderWidth]{@link CommonMethod#borderWidth}、阴影
   * [shadow]{@link CommonMethod#shadow(value: ShadowOptions | ShadowStyle)}，不建议与上述接口一起使用。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  systemMaterial?: SystemUiMaterial;

  /**
   * 定义Popup的背景模糊样式选项。
   *
   * @type { ?BackgroundBlurStyleOptions }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  backgroundBlurStyleOptions?: BackgroundBlurStyleOptions;

  /**
   * 定义Popup的背景效果选项。
   *
   * @type { ?BackgroundEffectOptions }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  backgroundEffect?: BackgroundEffectOptions;

  /**
   * 设置气泡的显示层级模式。
   * 
   * 默认值：LevelMode.OVERLAY
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  levelMode?: LevelMode;
}

/**
 * 悬浮气泡自定义参数。
 *
 * @interface TipsOptions
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 19 dynamic
 */
declare interface TipsOptions {

  /**
   * 设置悬浮气泡的显示时延。显示时延的最大值为4000ms，设置超过4000ms的值以4000ms为准。
   * 
   * 默认值：700
   * 
   * 单位：ms
   *
   * @type { ?number }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamic
   */
  appearingTime?: number;

  /**
   * 设置悬浮气泡的隐藏时延。隐藏时延的最大值为4000ms，设置超过4000ms的值以4000ms为准。
   * 
   * 默认值：300
   * 
   * 单位：ms
   *
   * @type { ?number }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamic
   */
  disappearingTime?: number;

  /**
   * 多个组件连续弹出悬浮气泡时，悬浮气泡的显示时延。显示时延的最大值为4000ms，设置超过4000ms的值以4000ms为准。 
   * 
   * 默认值：300
   * 
   * 单位：ms
   *
   * @type { ?number }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamic
   */
  appearingTimeWithContinuousOperation?: number;

  /**
   * 多个组件连续弹出悬浮气泡时，悬浮气泡的隐藏时延。隐藏时延的最大值为4000ms，设置超过4000ms的值以4000ms为准。 
   * 
   * 默认值：0
   * 
   * 单位：ms
   *
   * @type { ?number }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamic
   */
  disappearingTimeWithContinuousOperation?: number;

  /**
   * 设置是否显示气泡箭头。
   * 
   * 默认值：true
   * 
   * true：显示箭头；false：不显示箭头。
   * 
   * **说明：** 
   * 
   * 当页面可用空间无法让气泡完全避让时，气泡会覆盖到组件上并且不显示气泡箭头。
   *
   * @type { ?boolean }
   * @default true
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamic
   */
  enableArrow?: boolean;

  /**
   * 气泡箭头相对于父组件显示位置，气泡箭头在垂直和水平方向上有 “Start”、“Center”、“End”三个位置点可选。所有位置点均位于父组件区域范围内，不会超出父组件的边界范围，也不会覆盖圆角范围。
   * 
   * 默认值：ArrowPointPosition.CENTER
   *
   * @type { ?ArrowPointPosition }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamic
   */
  arrowPointPosition?: ArrowPointPosition;

  /**
   * 设置气泡箭头宽度。若所设置的宽度超过所在边的长度减去两倍的气泡圆角大小，则不绘制气泡箭头。
   * 默认值：16
   * 单位：vp
   * 说明：
   * 不支持设置百分比。
   *
   * @type { ?Dimension }
   * @default 16.0_vp.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamic
   */
  arrowWidth?: Dimension;

  /**
   * 设置气泡箭头高度。
   * 默认值：8
   * 单位：vp
   * 说明：
   * 不支持设置百分比。
   *
   * @type { ?Dimension }
   * @default 8.0_vp.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamic
   */
  arrowHeight?: Dimension;

  /**
   * 设置Tips跟随类型。
   * 
   * 默认值：TipsAnchorType.TARGET
   * 
   * **说明：**
   * 
   * Tips的跟随类型为TipsAnchorType.CURSOR时，Tips不显示箭头。
   *
   * @type { ?TipsAnchorType }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  showAtAnchor?: TipsAnchorType;

  /**
   * 设置组件的系统材质。
   * 
   * 默认值：undefined，会清除由该接口设置的材质效果。 
   * 
   * **说明：** 
   * 
   * 不同系统材质对应不同的属性影响效果，该接口影响背景色[backgroundColor]{@link CommonMethod#backgroundColor(value: ResourceColor)}、边框颜色
   * [borderColor]{@link CommonMethod#borderColor}、边框宽度[borderWidth]{@link CommonMethod#borderWidth}、阴影
   * [shadow]{@link CommonMethod#shadow(value: ShadowOptions | ShadowStyle)}，不建议与上述接口一起使用。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  systemMaterial?: SystemUiMaterial;
}

/**
 * 基础气泡的信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 7 dynamic
 */
declare interface PopupOptions {

  /**
   * 气泡信息内容。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  message: string;

  /**
   * 是否在组件上方显示，默认值为false。取值为true：气泡显示到绑定组件的上方，取值false：气泡显示到绑定组件的下方。
   * 
   * **说明：**
   * 
   * 从API version 7开始支持，从API version 10开始废弃，建议使用`placement`替代。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @since 7 dynamiconly
   * @deprecated since 10
   * @useinstead PopupOptions#placement
   */
  placementOnTop?: boolean;

  /**
   * 设置Popup组件相对于宿主节点的显示位置，默认值为Placement.Bottom。
   * 
   * 如果同时设置了`placementOnTop`和`placement`，则以`placement`的设置为准。如果开发者设置的位置上无法完整显示气泡，气泡会自动避让至可以完整显示的位置
   *
   * @default Placement.Bottom
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  placement?: Placement;

 /**
   * 第一个按钮。
   * 
   * value：气泡里主按钮的文本。
   * 
   * action：点击主按钮的回调函数。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  primaryButton?: {
    /**
     * 气泡里主按钮的文本。
     *
     * @type { string }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @since 7
     */
    /**
     * 气泡里主按钮的文本。
     *
     * @type { string }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @crossplatform
     * @since 10
     */
    /**
     * 气泡里主按钮的文本。
     *
     * @type { string }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @crossplatform
     * @atomicservice
     * @since 11
     */
    value: string;

    /**
     * action
     *
     * @type { function }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @since 7
     */
    /**
     * action
     *
     * @type { function }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @crossplatform
     * @since 10
     */
    /**
     * action
     *
     * @type { function }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @crossplatform
     * @atomicservice
     * @since 11
     */
    action: () => void;
  }

  /**
   * 第二个按钮。
   * 
   * value：气泡里辅助按钮的文本。
   * 
   * action：点击辅助按钮的回调函数。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  secondaryButton?: {
    /**
     * 气泡里辅助按钮的文本。
     *
     * @type { string }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @since 7
     */
    /**
     * 气泡里辅助按钮的文本。
     *
     * @type { string }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @crossplatform
     * @since 10
     */
    /**
     * 气泡里辅助按钮的文本。
     *
     * @type { string }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @crossplatform
     * @atomicservice
     * @since 11
     */
    value: string;

    /**
     * action
     *
     * @type { function }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @since 7
     */
    /**
     * action
     *
     * @type { function }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @crossplatform
     * @since 10
     */
    /**
     * action
     *
     * @type { function }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @crossplatform
     * @atomicservice
     * @since 11
     */
    action: () => void;
  }

  /**
   * 气泡状态变化事件回调，参数isVisible为气泡的显示状态。返回true时，表示气泡从关闭到打开，返回false时，表示气泡从打开到关闭。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  onStateChange?: (event: {
    /**
     * is Visible.
     *
     * @type { boolean }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @since 10
     */
    /**
     * is Visible.
     *
     * @type { boolean }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 11
     */
    isVisible: boolean
  }) => void;

  /**
   * Popup箭头在气泡处的偏移。
   * 
   * 箭头在气泡上下方时，数值为0表示箭头居最左侧，偏移量为箭头至最左侧的距离，默认居中。
   * 
   * 箭头在气泡左右侧时，偏移量为箭头至最上侧的距离，默认居中。
   * 
   * 显示在屏幕边缘时，气泡会自动左右偏移，数值为0时箭头始终指向绑定组件。
   * 
   * 单位：vp
   * 
   * **说明：** 
   * 
   * 1. 没设置arrowOffset的情况下，气泡箭头与四个角的距离不能小于圆角半径。
   * 2. 只有arrowPointPosition不设置或者设置为null、undefined时，arrowOffset属性才生效。
   * 3. 不支持设置百分比。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  arrowOffset?: Length;

  /**
   * 气泡是否显示在创建的子窗里。
   * 
   * true：气泡会显示在创建的子窗里；false：气泡会显示在对应的主窗中。
   * 
   * 默认值：false
   *
   * @default false [since 11]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  showInSubWindow?: boolean;

  /**
   * 设置气泡是否有遮罩层及遮罩颜色。
   * 
   * true：显示透明色遮罩层；false：不显示遮罩层。
   * 
   * Color：显示指定颜色的遮罩层。
   * 
   * 默认值：true
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  mask?: boolean | { color: ResourceColor };

  /**
   * 设置气泡信息文本参数。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  messageOptions?: PopupMessageOptions;

  /**
   * 设置Popup与宿主节点的间距。不支持设置百分比。
   * 
   * 默认值：8
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  targetSpace?: Length;

  /**
   * 设置是否显示箭头。
   * 
   * true：显示箭头；false：不显示箭头。
   * 
   * 默认值：true
   * 
   * **说明：** 
   * 
   * 当页面可用空间无法让气泡完全避让时，气泡会覆盖到组件上并且不显示箭头。
   *
   * @default true
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  enableArrow?: boolean;

  /**
   * 设置Popup组件相对于placement设置的显示位置的偏移。
   * 
   * 默认值：{ x: 0, y: 0 }
   * 
   * 单位：vp
   * 
   * **说明：**
   * 
   * 不支持设置百分比。
   *
   * @default { x: 0, y: 0 } [since 11]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  offset?: Position;

  /**
   * 气泡的颜色。如需去除模糊背景填充效果，需将backgroundBlurStyle设置为BlurStyle.NONE。
   * 
   * 默认值：透明色[TRANSPARENT]{@link Color}加模糊背景填充效果[COMPONENT_ULTRA_THICK]{@link BlurStyle}。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  popupColor?: Color | string | Resource | number;

  /**
   * 页面有操作时，气泡是否自动关闭。
   * 
   * true：自动关闭气泡；false：气泡不会自动关闭。
   * 
   * 默认值：true
   *
   * @default true
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  autoCancel?: boolean;

  /**
   * 气泡宽度，未设置或者异常值场景下，气泡自适应内容宽度。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  width?: Dimension;

  /**
   * 气泡箭头相对于父组件显示位置，气泡箭头在垂直和水平方向上有Start、Center、End三个位置点可选。以上所有位置点均位于父组件区域的范围内，不会超出父组件的边界范围。
   * 
   * 默认值：ArrowPointPosition.CENTER
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  arrowPointPosition?: ArrowPointPosition;

  /**
   * 设置气泡箭头宽度。若所设置的宽度超过所在边的长度减去两倍的气泡圆角大小，则不绘制气泡箭头。
   * 
   * 默认值：16
   * 
   * 单位：vp
   * 
   * **说明：**
   * 
   * 不支持设置百分比。
   *
   * @default 16.0_vp.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  arrowWidth?: Dimension;

  /**
   * 设置气泡箭头高度。
   * 
   * 默认值：8
   * 
   * 单位：vp
   * 
   * **说明：**
   * 
   * 不支持设置百分比。
   *
   * @default 8.0_vp.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  arrowHeight?: Dimension;

  /**
   * 设置气泡圆角半径。
   * 
   * 默认值：20
   * 
   * 单位：vp
   *
   * @default 20.0_vp.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  radius?: Dimension;

  /**
   * 设置气泡阴影。
   * 
   * 默认值：ShadowStyle.OUTER_DEFAULT_MD
   *
   * @default ShadowStyle.OUTER_DEFAULT_MD.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  shadow?: ShadowOptions | ShadowStyle;

  /**
   * 设置气泡模糊背景参数。
   * 
   * 默认值：BlurStyle.COMPONENT_ULTRA_THICK
   *
   * @default BlurStyle.COMPONENT_ULTRA_THICK
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  backgroundBlurStyle?: BlurStyle;

  /**
   * 自定义设置Popup气泡显示和退出的动画效果。
   * 
   * **说明：**
   * 
   * 1. 不设置时使用默认的显示/退出动效。
   * 2. 显示动效中按back键，打断显示动效，执行退出动效，动画效果为显示动效与退出动效的曲线叠加后的效果。
   * 3. 退出动效中按back键，不会打断退出动效，back键不被响应。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  transition?: TransitionEffect;

  /**
   * 设置Popup交互式关闭拦截开关及拦截回调函数，默认值为true，Popup响应点击、侧滑（左滑/右滑）、三键back。
   * 
   * 1. 当为boolean类型时，如果设置为false，则不响应点击、侧滑（左滑/右滑）、三键back、路由跳转或键盘ESC退出事件，仅当设置“气泡显示状态”参数show值为false时才退出；如果设置为true，则正常响应退出事件；
   * 2. 如果设置为函数类型，则拦截退出事件且执行回调函数。侧滑（左滑/右滑）、三键back、路由跳转或键盘ESC在回调函数中返回的reason为PRESS_BACK，点击为TOUCH_OUTSIDE。
   * 
   * **说明：**
   * 
   * 在onWillDismiss回调中，不能再做onWillDismiss拦截。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onWillDismiss?: boolean | Callback<DismissPopupAction>;

  /**
   * Popup组件是否响应悬停态（半折叠状态）变化，即在悬停态下是否触发避让折痕区域。
   * 
   * 默认值：false，2in1设备默认为true。未设置或者值为非法值时，生效默认值。
   * 
   * **说明：** 
   * 
   * 1. 如果Popup的弹出位置在悬停态折痕区域，Popup组件不会响应悬停态。
   * 2. 2in1设备从API version 20开始生效。
   * 3. 2in1设备仅在窗口瀑布模式下生效。
   *
   * @default false
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  enableHoverMode?: boolean;

  /**
   * 气泡绑定的宿主组件或其宿主组件的父容器添加了旋转、缩放等变换时，气泡是否跟随宿主组件变换。
   * 
   * true：气泡可以拿到变换后宿主的位置，显示到相应位置；false：气泡拿不到宿主变换后的位置，可能显示异常。
   * 
   * 默认值：false
   *
   * @default false
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 13 dynamic
   */
  followTransformOfTarget?: boolean;

  /**
   * 气泡是否避让软键盘，默认不避让。设置为避让后，气泡显示空间不足时，由原先居中覆盖父组件的方式改为平移覆盖父组件，且气泡箭头不指向宿主时，不再显示箭头。
   * 
   * 默认值：KeyboardAvoidMode.NONE
   *
   * @default KeyboardAvoidMode.NONE
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  keyboardAvoidMode?: KeyboardAvoidMode;

  /**
   * 设置Popup避让时是否覆盖指向组件。
   * 
   * 默认值：AvoidanceMode.COVER_TARGET
   *
   * @default AvoidanceMode.COVER_TARGET
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  avoidTarget?: AvoidanceMode;

  /**
   * 设置Popup组件外描边的宽度。
   * 
   * 默认值：1 
   * 
   * 单位：vp
   * 
   * **说明：** 
   * 
   * 1. 不支持设置百分比，设置百分比时按0处理。
   * 2. 在没有设置Popup组件外描边的情况下，该接口需要和outlineLinearGradient配合使用。
   * 3. 当设置双描边时，建议外描边宽度不超过10vp。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  outlineWidth?: Dimension;

  /**
   * 设置Popup组件内描边的宽度。
   * 
   * 默认值：1 
   * 
   * 单位：vp
   * 
   * **说明：** 
   * 
   * 1. 不支持设置百分比，设置百分比时按0处理。
   * 2. 在没有设置Popup组件内描边的情况下，该接口需要和borderLinearGradient配合使用。
   * 3. 当设置双描边时，建议内描边宽度不超过10vp。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  borderWidth?: Dimension;

  /**
   * 设置Popup组件外描边线性渐变的颜色。
   * 
   * **说明：** 
   * 
   * 1. outlineLinearGradient不设置或者设置为null、undefined时，外描边没有线性渐变效果。
   * 2. outlineLinearGradient设置时，direction默认值是：GradientDirection.Bottom。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  outlineLinearGradient?: PopupBorderLinearGradient;

  /**
   * 设置Popup组件内描边线性渐变的颜色。
   * 
   * **说明：** 
   * 
   * 1. borderLinearGradient不设置或者设置为null、undefined时，内描边没有线性渐变效果。
   * 2. borderLinearGradient设置时，direction默认值是：GradientDirection.Bottom。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  borderLinearGradient?: PopupBorderLinearGradient;

  /**
   * 设置气泡深浅色模式，默认跟随绑定组件深浅色模式。
   * 
   * 默认值：AnchoredColorMode.FOLLOW_TARGET
   * 
   * **说明：**
   * 
   * 1. 仅当绑定组件使用了[WithTheme]{@link WithTheme}标签时，该属性才会生效。
   * 2. 该属性仅影响组件的默认样式，以及开发者设置的涉及深浅色资源的属性。
   * 3. 设置为AnchoredColorMode.FOLLOW_SYSTEM时，模糊材质可以跟随，文字颜色以及涉及深浅色资源的属性仍保持跟随绑定组件的深浅色配置。
   *
   * @default AnchoredColorMode.FOLLOW_TARGET
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  colorMode?: AnchoredColorMode;

  /**
   * 设置组件的系统材质。
   * 
   * 默认值：undefined，会清除由该接口设置的材质效果。 
   * 
   * **说明：** 
   * 
   * 不同系统材质对应不同的属性影响效果，该接口影响背景色[backgroundColor]{@link CommonMethod#backgroundColor(value: ResourceColor)}、边框颜色
   * [borderColor]{@link CommonMethod#borderColor}、边框宽度[borderWidth]{@link CommonMethod#borderWidth}、阴影
   * [shadow]{@link CommonMethod#shadow(value: ShadowOptions | ShadowStyle)}，不建议与上述接口一起使用。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  systemMaterial?: SystemUiMaterial;

  /**
   * 定义Popup的背景模糊样式选项。
   *
   * @type { ?BackgroundBlurStyleOptions }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  backgroundBlurStyleOptions?: BackgroundBlurStyleOptions;

  /**
   * 定义Popup的背景效果选项。
   *
   * @type { ?BackgroundEffectOptions }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  backgroundEffect?: BackgroundEffectOptions;

  /**
   * 设置气泡的显示层级模式。
   * 
   * 默认值：LevelMode.OVERLAY
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  levelMode?: LevelMode;
}

/**
 * 弹出自定义气泡的信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 8 dynamic
 */
declare interface CustomPopupOptions {

  /**
   * 提示气泡内容的构造器。
   * 
   * **说明：**
   * 
   * 1. Popup为通用属性，自定义Popup中不支持再次弹出Popup。对builder下的第一层容器组件不支持使用position属性，如果使用将导致气泡不显示。
   * 2. builder中若使用自定义组件，自定义组件的aboutToAppear和aboutToDisappear生命周期与Popup气泡的显隐无关，不能使用其生命周期判断Popup气泡的显隐。
   * 3. 该构造器的builder仅支持定义在UI组件中，例如可以定义在Builder函数、方法或者[build]{@link build}方法里。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  builder: CustomBuilder;

  /**
   * 气泡组件优先显示的位置，当前位置显示不下时，会自动调整位置。
   * 
   * 默认值：Placement.Bottom
   *
   * @default Placement.Bottom
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  placement?: Placement;

  /**
   * 设置气泡遮罩层颜色。
   * 
   * **说明：**
   * 
   * 从 API version 10 开始废弃，建议使用`mask`替代。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @since 8 dynamiconly
   * @deprecated since 10
   * @useinstead CustomPopupOptions#mask
   */
  maskColor?: Color | string | Resource | number;

  /**
   * 气泡的颜色。如需去除模糊背景填充效果，需将backgroundBlurStyle设置为BlurStyle.NONE。
   * 
   * API version 10，默认值：'#4d4d4d'
   * 
   * API version 11及以后，默认值：透明色[TRANSPARENT]{@link Color}加模糊背景填充效果[COMPONENT_ULTRA_THICK]{@link BlurStyle}
   *
   * @default '#4d4d4d' [since 10 - 10]
   * @default TRANSPARENT plus COMPONENT_ULTRA_THICK [since 11]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  popupColor?: Color | string | Resource | number;

  /**
   * 是否显示箭头。
   * 
   * true：显示箭头；false：不显示箭头。
   * 
   * 从API version 9开始，如果箭头所在方位侧的气泡长度不足以显示下箭头，则会默认不显示箭头。比如：placement设置为Left，此时如果气泡高度小于箭头的宽度（32vp）与气泡圆角两倍（48vp）之和（80vp），则实
   * 际不会显示箭头。
   * 
   * 默认值：true
   *
   * @default true [since 11]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  enableArrow?: boolean;

  /**
   * 页面有操作时，气泡是否自动关闭。
   * 
   * true：自动关闭气泡；false：气泡不会自动关闭。
   * 
   * 默认值：true
   * 
   * **说明：**
   * 
   * 如果要实现点击气泡内消失需要在builder中先放一个布局组件，然后再将Popup高级组件放在布局组件里面，再在布局组件的onClick事件中修改控制显隐的状态变量show为false。
   *
   * @default true [since 11]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  autoCancel?: boolean;

  /**
   * 气泡状态变化事件回调，参数为气泡的显示状态。返回true时，表示气泡从关闭到打开，返回false时，表示气泡从打开到关闭。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  onStateChange?: (event: {
    /**
     * is Visible.
     *
     * @type { boolean }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @since 10
     */
    /**
     * is Visible.
     *
     * @type { boolean }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 11
     */
    isVisible: boolean
  }) => void;

  /**
   * Popup箭头在气泡处的偏移。
   * 
   * 箭头在气泡上下方时，数值为0表示箭头居最左侧，偏移量为箭头至最左侧的距离，默认居中。
   * 
   * 箭头在气泡左右侧时，偏移量为箭头至最上侧的距离，默认居中。
   * 
   * 显示在屏幕边缘时，气泡会自动左右偏移，数值为0时箭头始终指向绑定组件。
   * 
   * 单位：vp
   * 
   * **说明：** 
   * 
   * 1. 没设置arrowOffset的情况下，气泡箭头与四个角的距离不能小于圆角半径。
   * 2. 只有arrowPointPosition不设置或者设置为null、undefined时，arrowOffset属性才生效。
   * 3. 不支持设置百分比。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  arrowOffset?: Length;

  /**
   * 气泡是否显示在创建的子窗里。
   * 
   * true：气泡会显示在创建的子窗里；false：气泡会显示在对应的主窗中。
   * 
   * 默认值：false
   *
   * @default false [since 11]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  showInSubWindow?: boolean;

  /**
   * 设置气泡是否有遮罩层及遮罩颜色。如果设置为false，则没有遮罩层；如果设置为true，则设置有遮罩层并且颜色为透明色；
   * 如果设置为Color，则为遮罩层的颜色。
   * 默认值：true
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  mask?: boolean | { color: ResourceColor };

  /**
   * 设置Popup与宿主节点的间距。不支持设置百分比。
   * 
   * 默认值：8
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  targetSpace?: Length;

  /**
   * 设置Popup组件相对于placement设置的显示位置的偏移。
   * 
   * 默认值：{ x: 0, y: 0 }
   * 
   * 单位：vp
   * 
   * **说明：**
   * 
   * 不支持设置百分比。
   *
   * @default { x: 0, y: 0 } [since 11]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  offset?: Position;

  /**
   * 气泡宽度，未设置或者异常值场景下，气泡自适应内容宽度。
   * 
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  width?: Dimension;

  /**
   * 气泡箭头相对于父组件显示位置，气泡箭头在垂直和水平方向上有Start、Center、End三个位置点可选。以上所有位置点均位于父组件区域的范围内，不会超出父组件的边界范围。
   * 
   * 默认值：ArrowPointPosition.CENTER
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  arrowPointPosition?: ArrowPointPosition;

  /**
   * 设置箭头宽度。若所设置的箭头宽度超过所在边的长度减去两倍的气泡圆角大小，则不绘制气泡箭头。
   * 
   * 默认值：16
   * 
   * 单位：vp
   * 
   * **说明：**
   * 
   * 不支持设置百分比。
   *
   * @default 16.0_vp. [since 11 - 11]
   * @default 16.0_vp.
   *     <p><strong>NOTE</strong>:
   *     <br>This parameter cannot be set in percentage.
   *     </p> [since 12]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  arrowWidth?: Dimension;

  /**
   * 设置箭头高度。
   * 
   * 默认值：8
   * 
   * 单位：vp
   * 
   * **说明：**
   * 
   * 不支持设置百分比。
   *
   * @default 8.0_vp. [since 11 - 11]
   * @default 8.0_vp.
   * <p><strong>NOTE</strong>:
   * <br>This parameter cannot be set in percentage.
   * </p>
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  arrowHeight?: Dimension;

  /**
   * 设置气泡圆角半径。
   * 
   * 默认值：20
   * 
   * 单位：vp
   *
   * @default 20.0_vp.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  radius?: Dimension;

  /**
   * 设置气泡阴影。
   * 
   * 默认值：ShadowStyle.OUTER_DEFAULT_MD
   *
   * @default ShadowStyle.OUTER_DEFAULT_MD.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  shadow?: ShadowOptions | ShadowStyle;

  /**
   * 设置气泡模糊背景参数。
   * 
   * 默认值：BlurStyle.COMPONENT_ULTRA_THICK
   *
   * @default BlurStyle.COMPONENT_ULTRA_THICK
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  backgroundBlurStyle?: BlurStyle;

  /**
   * 设置气泡弹出后是否获焦。
   * 
   * true：气泡可以获焦；false：气泡不会获焦。
   * 
   * 默认值：false
   *
   * @default true [since 11 - 11]
   * @default false [since 12]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  focusable?: boolean;

  /**
   * 自定义设置Popup气泡显示和退出的动画效果。
   * 
   * **说明：**
   * 
   * 1. 如果不设置，则使用默认的显示/退出动效。
   * 2. 显示动效中按back键，打断显示动效，执行退出动效，动画效果为显示动效与退出动效的曲线叠加后的效果。
   * 3. 退出动效中按back键，不会打断退出动效，退出动效继续执行，back键不被响应。
   *
   * @type { ?TransitionEffect }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  transition?: TransitionEffect;

  /**
   * 设置Popup交互式关闭拦截开关及拦截回调函数，默认值为true，Popup响应点击、侧滑（左滑/右滑）、三键back。
   * 
   * 1. 当为boolean类型时，如果设置为false，则不响应点击、侧滑（左滑/右滑）、三键back、路由跳转或键盘ESC退出事件，仅当设置“气泡显示状态”参数show值为false时才退出；如果设置为true，则正常响应退出事件；
   * 2. 如果设置为函数类型，则拦截退出事件且执行回调函数。侧滑（左滑/右滑）、三键back、路由跳转或键盘ESC在回调函数中返回的reason为PRESS_BACK，点击为TOUCH_OUTSIDE。
   * 
   * **说明：**
   * 
   * 在onWillDismiss回调中，不能再做onWillDismiss拦截。
   *
   * @default true
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onWillDismiss?: boolean | Callback<DismissPopupAction>;

  /**
   * Popup组件是否响应悬停态（半折叠状态）变化，即在悬停态下是否触发避让折痕区域。
   * 
   * 默认值：false，2in1设备默认为true。未设置或者值为非法值时，生效默认值。
   * 
   * **说明：** 
   * 
   * 1. 如果Popup的弹出位置在悬停态折痕区域，Popup组件不会响应悬停态。
   * 2. 2in1设备从API version 20开始生效。
   * 3. 2in1设备仅在窗口瀑布模式下生效。
   *
   * @type { ?boolean }
   * @default false
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  enableHoverMode?: boolean;

  /**
   * 气泡绑定的宿主组件或其宿主组件的父容器添加了旋转、缩放等变换时，气泡是否跟随宿主组件变换。
   * 
   * true：气泡可以拿到变换后宿主的位置，显示到相应位置；false：气泡拿不到宿主变换后的位置，可能显示异常。
   * 
   * 默认值：false
   *
   * @type { ?boolean }
   * @default false
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 13 dynamic
   */
  followTransformOfTarget?: boolean;

  /**
   * 气泡是否避让软键盘，默认不避让。设置为避让后，气泡显示空间不足时，由原先居中覆盖父组件的方式改为平移覆盖父组件，且气泡箭头不指向宿主时，不再显示箭头。
   * 
   * 默认值：KeyboardAvoidMode.NONE
   *
   * @default KeyboardAvoidMode.NONE
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  keyboardAvoidMode?: KeyboardAvoidMode;

  /**
   * 设置Popup避让时是否覆盖指向组件。
   * 
   * 默认值：AvoidanceMode.COVER_TARGET
   *
   * @default AvoidanceMode.COVER_TARGET
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  avoidTarget?: AvoidanceMode;

  /**
   * 设置Popup组件外描边的宽度。
   * 
   * 默认值：1 
   * 
   * 单位：vp
   * 
   * **说明：** 
   * 
   * 1. 不支持设置百分比，设置百分比时按0处理。
   * 2. 在没有设置Popup组件外描边的情况下，该接口需要和outlineLinearGradient配合使用。
   * 3. 当设置双描边时，建议外描边宽度不超过10vp。
   *
   * @type { ?Dimension }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  outlineWidth?: Dimension;

  /**
   * 设置Popup组件内描边的宽度。
   * 
   * 默认值：1 
   * 
   * 单位：vp
   * 
   * **说明：** 
   * 
   * 1. 不支持设置百分比，设置百分比时按0处理。
   * 2. 在没有设置Popup组件内描边的情况下，该接口需要和borderLinearGradient配合使用。
   * 3. 当设置双描边时，建议内描边宽度不超过10vp。
   *
   * @type { ?Dimension }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  borderWidth?: Dimension;

  /**
   * 设置Popup组件外描边线性渐变的颜色。
   * 
   * **说明：** 
   * 
   * 1. outlineLinearGradient不设置或者设置为null、undefined时，外描边没有线性渐变效果。
   * 2. outlineLinearGradient设置时，direction默认值是：GradientDirection.Bottom。
   *
   * @type { ?PopupBorderLinearGradient }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  outlineLinearGradient?: PopupBorderLinearGradient;

  /**
   * 设置Popup组件内描边线性渐变的颜色。
   * 
   * **说明：** 
   * 
   * 1. borderLinearGradient不设置或者设置为null、undefined时，内描边没有线性渐变效果。
   * 2. borderLinearGradient设置时，direction默认值是：GradientDirection.Bottom。
   *
   * @type { ?PopupBorderLinearGradient }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  borderLinearGradient?: PopupBorderLinearGradient;

  /**
   * 设置气泡深浅色模式，默认跟随绑定组件深浅色模式。
   * 
   * 默认值：AnchoredColorMode.FOLLOW_TARGET
   * 
   * **说明：**
   * 
   * 1. 仅当绑定组件使用了[WithTheme]{@link WithTheme}标签时，该属性才会生效。
   * 2. 该属性仅影响组件的默认样式，以及开发者设置的涉及深浅色资源的属性。
   * 3. 设置为AnchoredColorMode.FOLLOW_SYSTEM时，模糊材质可以跟随，文字颜色以及涉及深浅色资源的属性仍保持跟随绑定组件的深浅色配置。
   *
   * @type { ?AnchoredColorMode }
   * @default AnchoredColorMode.FOLLOW_TARGET
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  colorMode?: AnchoredColorMode;

  /**
   * 设置组件的系统材质。
   * 
   * 默认值：undefined，会清除由该接口设置的材质效果。 
   * 
   * **说明：** 
   * 
   * 不同系统材质对应不同的属性影响效果，该接口影响背景色[backgroundColor]{@link CommonMethod#backgroundColor(value: ResourceColor)}、边框颜色
   * [borderColor]{@link CommonMethod#borderColor}、边框宽度[borderWidth]{@link CommonMethod#borderWidth}、阴影
   * [shadow]{@link CommonMethod#shadow(value: ShadowOptions | ShadowStyle)}，不建议与上述接口一起使用。
   *
   * @type { ?SystemUiMaterial }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  systemMaterial?: SystemUiMaterial;

  /**
   * 定义Popup的背景模糊样式选项。
   *
   * @type { ?BackgroundBlurStyleOptions }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  backgroundBlurStyleOptions?: BackgroundBlurStyleOptions;

  /**
   * 定义Popup的背景效果选项。
   *
   * @type { ?BackgroundEffectOptions }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  backgroundEffect?: BackgroundEffectOptions;

  /**
   * 设置气泡的显示层级模式。
   * 
   * 默认值：LevelMode.OVERLAY
   *
   * @type { ?LevelMode }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  levelMode?: LevelMode;
}

/**
 * 菜单的预览样式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare enum MenuPreviewMode {

  /**
   * 不显示预览内容。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  NONE = 0,

  /**
   * 预览内容为触发长按悬浮菜单组件的截图。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  IMAGE = 1
}

/**
 * 动画开始和结束时相对预览原图缩放比例。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare type AnimationRange<T> = [from: T, to: T];

/**
 * 长按预览时显示的样式信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
interface ContextMenuAnimationOptions {

  /**
   * 动画开始和结束时相对预览原图缩放比例。
   * 
   * 默认值：[0.95, 1.1]
   * 
   * **说明：** 
   * 
   * 缩放比例需要根据实际开发场景设置，建议设置值为小于预览图宽度或布局的最大限制。
   *
   * @default [0.95, 1.1] [since 11 - 11]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  scale?: AnimationRange<number>;

  /**
   * 设置菜单显示和退出的过渡效果。
   * 
   * **说明：** 
   * 
   * 在菜单退出动效过程中，横竖屏切换时，菜单会避让。二级菜单不继承自定义动效。弹出过程中可以点击二级菜单，但在退出动效执行过程中不允许点击二级菜单。
   * 
   * 详细描述见[TransitionEffect]{@link TransitionEffect}对象说明。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  transition?: TransitionEffect;

  /**
   * 在自定义预览图（preview为CustomBuilder类型）以及长按弹出（responseType指定为LongPress）菜单的场景下，hoverScale用于为绑定组件的截图浮起动画设置两个参数：相对于预览原图的起始与结束
   * 缩放比例。hoverScale设置后，浮起动画和预览图之间会有切换过渡动效。 
   * 
   * **说明：**
   * 
   * 倍率设置参数小于等于0时，不生效。
   * 
   * [bindContextMenu<sup>12+</sup>]{@link CommonMethod#bindContextMenu(isShown: boolean, content: CustomBuilder, options?: ContextMenuOptions)}
   * 场景下，不生效。
   * 
   * 设置transition接口时，不生效。 
   * 
   * 使用此接口且同时使用scale接口时，scale接口起始值不生效。
   * 
   * 为保障最佳体验，最终预览图尺寸不建议小于原组件截图尺寸。当前预览动效宽高会受组件截图和自定义预览大小影响，请根据实际使用情况自行保障展示效果。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  hoverScale?: AnimationRange<number>;

  /**
   * 在自定义预览图（preview为CustomBuilder类型）以及长按弹出（responseType指定为LongPress）菜单的场景下，且hoverScaleInterruption为true时，在触发拖拽效果前抬起手是否允
   * 许取消预览菜单弹出。true表示允许取消预览菜单弹出，false表示不允许取消预览菜单弹出。
   * 
   * 默认值：false 
   * 
   * **说明：** 
   * 
   * 未设置hoverScale接口或设置了transition接口时，该参数不生效。长按时长不足以触发拖拽效果时抬起手，预览菜单hoverScale效果回退，预览菜单不弹出，并可触发原组件上绑定的click等手势事件。长按时长足以触发
   * 拖拽效果后抬起手，预览菜单正常弹出，并不再触发原组件上绑定的click等手势事件。
   *
   * @default false
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  hoverScaleInterruption?: boolean;
}

/**
 * 圆角类型。
 *
 * @unionmember { Length } 长度类型，用于描述尺寸单位。
 * @unionmember { BorderRadiuses } 圆角类型，用于描述组件边框圆角半径。
 * @unionmember { LocalizedBorderRadiuses } 圆角类型，用于描述组件边框圆角半径
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 19 dynamic
 */
type BorderRadiusType = Length | BorderRadiuses | LocalizedBorderRadiuses;

/**
 * 菜单弹出时振动效果。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 18 dynamic
 */
declare enum HapticFeedbackMode {

  /**
   * 菜单弹出时不振动。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  DISABLED = 0,

  /**
   * 菜单弹出时振动。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  ENABLED = 1,

  /**
   * 菜单振动效果跟随系统，当前为菜单有蒙层时振动。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  AUTO = 2
}

/**
 * 子窗菜单的模态模式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 20 dynamic
 */
declare enum ModalMode {
  /**
   * 自动模式，菜单组件在当前设备的默认行为。当前版本在所有设备上的效果等同于ModalMode.NONE。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  AUTO = 0,

  /**
   * 除菜单自身区域外，其他区域均可传递事件，下层控件可响应事件。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  NONE = 1,

  /**
   * 菜单所在应用的窗口与菜单区域不可传递事件，其他区域可传递事件。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  TARGET_WINDOW = 2
}

/**
 * 设置蒙层样式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 20 dynamic
 */
declare interface MenuMaskType {

  /**
   * 设置蒙层颜色。
   * 
   * 默认值：$r('sys.color.ohos_id_color_mask_thin')
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  color?: ResourceColor;

  /**
   * 设置蒙层模糊材质。
   * 
   * 默认值：BlurStyle.BACKGROUND_THIN
   *
   * @default BlurStyle.BACKGROUND_THIN
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  backgroundBlurStyle?: BlurStyle;
}

/**
 * 预览图的缩放方式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 20 dynamic
 */
declare enum PreviewScaleMode {

  /**
   * 预览图根据[Placement]{@link Placement}自动调整预览图宽高及缩放。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  AUTO = 0,

  /**
   * 预览图不缩放，大小保持不变。最终仍会受到安全区的限制而出现压缩、裁剪。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  CONSTANT = 1,

  /**
   * 预览图缩放时保持宽高比。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  MAINTAIN = 2
}

/**
 * 预览图宽高设置为百分比时的参考可布局区域大小。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 20 dynamic
 */
declare enum AvailableLayoutArea {

  /**
   * 参考可布局区域大小为窗口大小减去上下左右安全边距。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */  
  SAFE_AREA = 0
}

/**
 * 定义内容切换时的过渡效果。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 21 dynamic
 */
declare class ContentTransitionEffect {

  /**
   * 内容切换时无过渡动画效果。
   *
   * @type { ContentTransitionEffect }
   * @static
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 21 dynamic
   */
  static get IDENTITY(): ContentTransitionEffect;

  /**
   * 内容切换时采用淡入淡出过渡动画。
   *
   * @type { ContentTransitionEffect }
   * @static
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 21 dynamic
   */
  static get OPACITY(): ContentTransitionEffect;
}

/**
 * 菜单避让软键盘的模式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 23 dynamic
 */
declare enum MenuKeyboardAvoidMode {

  /**
   * 菜单不避让软键盘。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  NONE = 0,

  /**
   * 菜单避让软键盘。如果空间不足，会平移或重新调整菜单大小避让软键盘。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  TRANSLATE_AND_RESIZE = 1
}

/**
 * 栅格菜单在菜单中的位置枚举值。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare enum MenuGridPosition {

  /**
   * 栅格在上方。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  TOP = 0,

  /**
   * 栅格在下方。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  BOTTOM = 1
}

/**
 * 菜单栅格样式选项。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare interface MenuGridStyleOptions {

  /**
   * 栅格中元素的数量。
   * 
   * 默认值：3
   * 
   * 取值范围：
   * 
   * 当为上图下文形的栅格样式时，元素数量范围为[0, 6]。
   * 
   * 当为纯图标形的栅格样式时，元素数量范围[0, 4]。 
   * 
   * 未设置、异常值按照默认值处理。
   *
   * @default 3
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  count?: number;

  /**
   * 栅格中元素的水平尺寸，表示栅格内每行可显示的元素数量。
   * 
   * 默认值：3
   * 
   * **说明：** 
   * 
   * 当为上图下文形的栅格样式时，水平尺寸范围为[1, 3]，即栅格行数为[1, 2]。
   * 
   * 当为纯图标形的栅格样式时，水平尺寸范围为[1, 4]，即栅格行数为1。
   * 
   * 未设置、异常值按照默认值处理。
   *
   * @default 3
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  horizontalSize?: number;

  /**
   * 栅格在菜单中的位置。
   * 
   * 默认值：MenuGridPosition.TOP
   *
   * @default MenuGridPosition.TOP
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  position?: MenuGridPosition;
}

/**
 * 配置系统菜单的视觉表现选项，支持设置新材质下菜单的非线性动画模式（扭曲效果）及流光动画模式，提升菜单展示的交互体验与视觉质感。
 * 
 * **表1：同时设置offset与placement时菜单的偏移位置** 
 * 
 * | placement设置的值                                            | 菜单的偏移量说明                                             |
 * | ------------------------------------------------------------ | ------------------------------------------------------------ |
 * | Placement.TopLeft、Placement.Top、Placement.TopRight         | offset的x为正数，菜单相对组件向右进行偏移，offset的y为正数，菜单相对组件向上进行偏移。 |
 * | Placement.BottomLeft、Placement.Bottom、Placement.BottomRight | offset的x为正数，菜单相对组件向左进行偏移，offset的y为正数，菜单相对组件向下进行偏移。 |
 * | Placement.RightTop、Placement.Right、Placement.RightBottom   | offset的x为正数，菜单相对组件向右进行偏移，offset的y为正数，菜单相对组件向下进行偏移。 |
 * 
 * **表2：同时设置arrowOffset与placement时菜单箭头的默认位置** 
 * 
 * | placement设置的值                           | 菜单箭头的位置说明                                           |
 * | ------------------------------------------- | ------------------------------------------------------------ |
 * | Placement.Top、Placement.Bottom             | 箭头显示在水平方向且默认居中，且距离菜单左侧边缘距离为箭头安全距离。 |
 * | Placement.Left、Placement.Right             | 箭头显示在垂直方向且默认居中，且距离菜单上侧距离为箭头安全距离。 |
 * | Placement.TopLeft、Placement.BottomLeft     | 箭头默认显示在水平方向，且距离菜单左侧边缘距离为箭头安全距离。 |
 * | Placement.TopRight、Placement.BottomRight   | 箭头默认显示在水平方向，且距离菜单右侧距离为箭头安全距离。   |
 * | Placement.LeftTop、Placement.RightTop       | 箭头默认显示在垂直方向，且距离菜单上侧距离为箭头安全距离。   |
 * | Placement.LeftBottom、Placement.RightBottom | 箭头默认显示在垂直方向，且距离菜单下侧距离为箭头安全距离。   |
 * 
 * **表3：enableArrow为true且placement未设置或者值为非法值的菜单默认位置** 
 * | 接口 | 菜单默认位置 |
 * |------|-------------|
 * | [bindMenu]{@link CommonMethod#bindMenu(content: Array<MenuElement> | CustomBuilder, options?: MenuOptions)} | Placement.BottomLeft |
 * | [bindMenu<sup>11+</sup>]{@link CommonMethod#bindMenu(isShow: boolean, content: Array<MenuElement> | CustomBuilder, options?: MenuOptions)} | Placement.BottomLeft |
 * | [bindContextMenu<sup>8+</sup>]{@link CommonMethod#bindContextMenu(content: CustomBuilder, responseType: ResponseType, options?: ContextMenuOptions)} | Placement.Top |
 * | [bindContextMenu<sup>12+</sup>]{@link CommonMethod#bindContextMenu(isShown: boolean, content: CustomBuilder, options?: ContextMenuOptions)} | Placement.BottomLeft |
 * | [bindContextMenuWithResponse<sup>23+</sup>]{@link CommonMethod#bindContextMenuWithResponse(content: CustomBuilderT<ResponseType> | undefined, options?: ContextMenuOptions)} | Placement.Top |
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare interface ContextMenuOptions {

  /**
   * 菜单弹出位置的偏移量，不会导致菜单显示超出屏幕范围。
   * 
   * 默认值：{ x: 0, y: 0 }，不支持设置百分比。
   * 
   * **说明：** 
   * 
   * 菜单类型为相对父组件区域弹出时，自动根据菜单位置属性 (placement)将区域的宽或高计入偏移量中。
   * 
   * offset最终取值与placement设置值的关系参见表1：同时设置offset与placement时菜单的偏移位置。
   * 
   * 未设置、异常值或者undefined时按默认{ x: 0, y: 0 }处理。若传入偏移量超出屏幕范围外，则会就近约束到屏幕范围内。
   * 
   * 如果菜单调整了显示位置（与placement初始值主方向不一致），则偏移值 (offset) 失效。
   *
   * @default - [since 10 - 10]
   * @default {x:0,y:0} - Percentage values are not supported. [since 11]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  offset?: Position;

  /**
   * 菜单组件优先显示的位置，当前位置显示不下时，会自动调整位置。
   * 
   * **说明：**
   * 
   * 1. 作为[bindMenu]{@link CommonMethod#bindMenu(isShow: boolean, content: Array<MenuElement> | CustomBuilder, options?: MenuOptions)}入参时，默认值为Placement.BottomLeft。
   * 2. 作为[bindContextMenu<sup>8+</sup>]{@link CommonMethod#bindContextMenu(content: CustomBuilder, responseType: ResponseType, options?: ContextMenuOptions)}或[bindContextMenuWithResponse<sup>23+</sup>]{@link CommonMethod#bindContextMenuWithResponse(content: CustomBuilderT<ResponseType> | undefined, options?: ContextMenuOptions)}入参时，默认效果为菜单跟随点击位置弹出。
   * 3. 作为[bindContextMenu<sup>12+</sup>]{@link CommonMethod#bindContextMenu(isShown: boolean, content: CustomBuilder, options?: ContextMenuOptions)}入参时，默认值为Placement.BottomLeft。
   * 4. placement值设置为undefined、null或缺省时，按默认值处理。
   *
   * @default - [since 10 - 10]
   * @default Placement.BottomLeft [since 11]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  placement?: Placement;

  /**
   * 是否显示箭头。如果菜单的大小和位置不足以放置箭头时，不会显示箭头。 
   * 
   * 默认值：false，不显示箭头。
   * 
   * **说明：**
   * 
   * enableArrow为true时，placement未设置或者值为非法值，默认在目标物上方显示（此时菜单默认位置与接口的关系参见表3：enableArrow为true且placement未设置或者值为非法值的菜单默认位置），否则
   * 按照placement的位置优先显示。当前位置显示不下时，会自动调整位置，enableArrow为undefined时，不显示箭头。bindContextMenu从API version 10开始支持该属性；bindMenu从
   * API version 12开始支持该属性。
   *
   * @default false
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  enableArrow?: boolean;

  /**
   * 箭头在菜单处的偏移。偏移量必须合法且转换为具体数值时大于0才会生效，另外该值生效时不会导致箭头超出菜单四周的安全距离。
   * 
   * 默认值：0
   * 
   * 单位：vp
   * 
   * **说明：**
   * 
   * 箭头距菜单四周的安全距离为菜单圆角大小与箭头宽度的一半之和。
   * 
   * 根据配置的placement来计算是在水平还是垂直方向上偏移。
   * 
   * 箭头在菜单水平方向时，偏移量为箭头至最左侧箭头安全距离处的距离。箭头在菜单垂直方向时，偏移量为箭头至最上侧箭头安全距离处的距离。
   * 
   * 根据配置的placement的不同，箭头展示的默认位置不同：
   * 
   * 在菜单不发生避让的情况下，箭头最终位置与placement设置值的关系参见表2：同时设置arrowOffset与placement时菜单箭头的默认位置。
   * 
   * bindContextMenu从API version 10开始支持该属性；bindMenu从API version 12开始支持该属性。
   *
   * @default 0vp
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  arrowOffset?: Length;

  /**
   * 长按悬浮菜单或使用
   * [bindContextMenu<sup>12+</sup>]{@link CommonMethod#bindContextMenu(isShown: boolean, content: CustomBuilder, options?: ContextMenuOptions)}
   * 显示菜单的预览内容样式，可以为目标组件的截图，也可以为用户自定义的内容。
   * 
   * 默认值：MenuPreviewMode.NONE，无预览内容。
   * 
   * **说明：**
   * 
   * - 不支持responseType为ResponseType.RightClick时触发，如果responseType为ResponseType.RightClick，则不会显示预览内容。
   * - 当未设置preview参数或preview参数设置为MenuPreviewMode.NONE时，enableArrow参数生效。
   * - 当preview参数设置为MenuPreviewMode.IMAGE或CustomBuilder时，enableArrow为true时也不显示箭头。
   *
   * @default MenuPreviewMode.NONE
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  preview?: MenuPreviewMode | CustomBuilder;

  /**
   * 设置预览图边框圆角半径。
   * 
   * 默认值：16vp 
   * 
   * **说明：** 
   * 
   * 当水平方向上两个圆角半径之和的最大值超过预览图的宽度，或者垂直方向上两个圆角半径之和的最大值超过预览图的高度时，应采用预览图所能允许的最大圆角半径值。
   * 
   * 圆角设置越大，圆角动画变化越快。
   *
   * @default 16vp
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamic
   */
  previewBorderRadius?: BorderRadiusType;

  /**
   * 设置菜单的边框圆角半径。
   * 
   * 默认值：2in1设备上默认值8vp，其他设备上默认值20vp。
   * 
   * **说明：** 
   * 
   * 支持百分比。
   * 
   * 当水平方向两个圆角半径之和的最大值超出菜单宽度或垂直方向两个圆角半径之和的最大值超出菜单高度时，采用菜单默认圆角半径值。
   * 
   * 当设置Length类型且传参为异常值时，菜单圆角取默认值。
   * 
   * 当设置BorderRadiuses或LocalizedBorderRadiuses类型且传参为异常值时，菜单默认没有圆角。
   *
   * @default 8vp for 2-in-1 devices and 20vp for other devices
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  borderRadius?: Length | BorderRadiuses | LocalizedBorderRadiuses;

  /**
   * 菜单弹出后的事件回调。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  onAppear?: () => void;

  /**
   * 菜单消失后的事件回调。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  onDisappear?: () => void;

  /**
   * 菜单显示动效前的事件回调。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  aboutToAppear?: () => void;

  /**
   * 菜单退出动效前的事件回调。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  aboutToDisappear?: () => void;

  /**
   * 设置预览图与菜单布局时距上下左右边界的最小边距。
   * 
   * **说明：** 
   * 
   * 仅支持vp、px、fp、lpx、百分比。
   * 
   * 当margin设置异常值或负值时，按默认值处理。
   * 
   * 若preview为CustomBuilder，设置margin.left或margin.right时，预览图取消最大栅格的宽度限制。
   * 
   * 注意应避免设置过大的margin导致布局区域变小，使得预览图和菜单无法正常布局。
   * 
   * 当水平方向上margin之和超过布局最大宽度时，margin.left和margin.right均不生效，按默认值处理。
   * 
   * 当垂直方向上margin之和超过布局最大高度时，margin.top和margin.bottom均不生效，按默认值处理。
   * 
   * 边距默认值为左右边距16vp，上边距16vp, 下边距为4vp。
   *
   * @default 12vp for left and right, 16vp for top and bottom
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 13 dynamic
   */
  layoutRegionMargin?: Margin;

  /**
   * 控制长按预览的显示效果。
   * 
   * 默认值：{ scale: [0.95, 1.1], transition: undefined, hoverScale: undefined }。
   * 
   * **说明：**
   * 
   * 倍率设置参数小于等于0时，不生效。
   *
   * @default { scale: [0.95, 1.1], transition: undefined, hoverScale: undefined } [since 12]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  previewAnimationOptions?: ContextMenuAnimationOptions;

  /**
   * 菜单背板颜色。
   * 
   * 默认值：Color.Transparent。
   *
   * @default Color.Transparent
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  backgroundColor?: ResourceColor;

  /**
   * 菜单背板模糊材质。
   * 
   * 默认值：BlurStyle.COMPONENT_ULTRA_THICK。
   *
   * @default BlurStyle.COMPONENT_ULTRA_THICK
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  backgroundBlurStyle?: BlurStyle;

  /**
   * 背景模糊效果。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  backgroundBlurStyleOptions?: BackgroundBlurStyleOptions;

  /**
   * 背景效果参数。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  backgroundEffect?: BackgroundEffectOptions;

  /**
   * 设置菜单显示和退出的过渡效果。
   * 
   * **说明：**
   * 
   * 菜单退出动效过程中，进行横竖屏切换，菜单会避让。二级菜单不继承自定义动效。弹出过程可以点击二级菜单，退出动效执行过程不允许点击二级菜单。
   * 
   * 详细描述见[TransitionEffect]{@link TransitionEffect}对象说明。 
   * 
   * 动效曲线使用弹簧曲线，在动效退出时，由于弹簧曲线的回弹震荡，菜单消失后有较长的拖尾，使得其他事件无法响应。
   * 
   * 当设置transition自定义动效时，菜单的默认显示和退出动效不生效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  transition?: TransitionEffect;

  /**
   * 菜单组件是否响应悬停态（半折叠状态）变化，即在悬停态下是否触发避让折痕区域。
   * 
   * 默认值：false，2in1设备默认为true。未设置或者值为非法值时，生效默认值。
   * 
   * **说明：** 
   * 
   * 1. 如果菜单的弹出位置在悬停态折痕区域，菜单组件不会响应悬停态。
   * 2. 2in1设备从API version 20开始生效。
   * 3. 2in1设备仅在窗口瀑布模式下生效。
   *
   * @default true for 2-in-1 devices and false for other devices
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  enableHoverMode?: boolean;

  /**
   * 设置菜单边框外描边颜色。
   * 
   * **说明：**
   * 
   * 默认值：'#19ffffff'
   *
   * @default '#19ffffff'
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  outlineColor?: ResourceColor | EdgeColors;

  /**
   * 设置菜单边框外描边宽度。
   * 
   * 默认值：0vp
   * 
   * **说明：**
   * 
   * 不支持百分比，若需要外描边效果，outlineWidth为必填项。
   *
   * @default 0vp - Percentage values are not supported.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  outlineWidth?: Dimension | EdgeOutlineWidths;

  /**
   * 设置菜单深浅色模式，默认跟随绑定组件深浅色模式。
   * 
   * 默认值：AnchoredColorMode.FOLLOW_TARGET
   * 
   * **说明：**
   * 
   * 1. 仅当绑定组件使用了[WithTheme]{@link WithTheme}标签时，该属性才会生效。
   * 2. 该属性仅影响组件的默认样式，以及开发者设置的涉及深浅色资源的属性。
   * 3. 设置为AnchoredColorMode.FOLLOW_SYSTEM时，模糊材质可以跟随，文字颜色以及涉及深浅色资源的属性仍保持跟随绑定组件的深浅色配置。
   *
   * @default AnchoredColorMode.FOLLOW_TARGET
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  colorMode?: AnchoredColorMode;

  /**
   * 菜单弹出时振动效果。
   * 
   * 默认值：HapticFeedbackMode.DISABLED，菜单弹出时不振动。
   * 
   * **说明：**
   * 
   * 只有一级菜单可配置弹出时振动效果。
   * 
   * 仅当用户启用系统触感反馈且在工程的[module.json5](docroot://quick-start/module-configuration-file.md)中配置requestPermissions字段开启
   * ohos.permission.VIBRATE振动权限时，方可生效。配置如下：
   * 
   * ![menuEnableHapticFeedback](docroot://reference/apis-arkui/arkui-ts/figures/menuEnableHapticFeedback.png)
   *
   * @default HapticFeedbackMode.DISABLED
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  hapticFeedbackMode?: HapticFeedbackMode;

  /**
   * 设置菜单是否有蒙层及蒙层样式。
   * 
   * true：有蒙层；false：没有蒙层；MenuMaskType：自定义蒙层的样式。
   * 
   * 默认值：菜单有预览图时默认显示蒙层，否则不显示。
   * 
   * **说明：** 
   * 
   * 当设备配置不显示菜单蒙层时，该接口不生效。如当前在2in1设备上该接口不生效。
   *
   * @default true when preview is enabled, or is false
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  mask?: boolean | MenuMaskType;

  /**
   * 设置菜单的模态模式。
   * 
   * **说明：**
   * 
   * 默认值：ModalMode.AUTO
   *
   * @default ModalMode.AUTO
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  modalMode?: ModalMode;

  /**
   * 菜单弹出后的事件回调。
   * 
   * **说明：**
   * 
   * 1. 正常时序依次为：aboutToAppear>>onWillAppear>>onAppear>>onDidAppear>>aboutToDisappear>>onWillDisappear>>onDisappear>>onDidDisappear。
   * 2. 快速点击弹出，消失菜单时，存在onWillDisappear在onDidAppear前生效。
   * 3. 当菜单入场动效未完成时关闭菜单，该回调不会触发。
   * 
   * 4.onAppear和onDidAppear触发时机相同，onDidAppear在onAppear后生效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  onDidAppear?: Callback<void>;

  /**
   * 菜单消失后的事件回调。
   * 
   * **说明：**
   * 
   * 1. 正常时序依次为：aboutToAppear>>onWillAppear>>onAppear>>onDidAppear>>aboutToDisappear>>onWillDisappear>>onDisappear>>onDidDisappear。
   * 2. onDisappear和onDidDisappear触发时机相同，onDidDisappear在onDisappear后生效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  onDidDisappear?: Callback<void>;

  /**
   * 菜单显示动效前的事件回调。
   * 
   * **说明：**
   * 
   * 1. 正常时序依次为：aboutToAppear>>onWillAppear>>onAppear>>onDidAppear>>aboutToDisappear>>onWillDisappear>>onDisappear>>onDidDisappear。
   * 2. aboutToAppear是初始化时触发调用，onWillAppear是在动画执行前触发调用，onWillAppear在aboutToAppear之后执行。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  onWillAppear?: Callback<void>;

  /**
   * 菜单退出动效前的事件回调。
   * 
   * **说明：**
   * 
   * 1. 正常时序依次为：aboutToAppear>>onWillAppear>>onAppear>>onDidAppear>>aboutToDisappear>>onWillDisappear>>onDisappear>>onDidDisappear。
   * 2. 快速点击弹出，消失菜单时，存在onWillDisappear在onDidAppear前生效。
   * 3. aboutToDisappear和onWillDisappear触发时机相同，onWillDisappear在aboutToDisappear后生效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  onWillDisappear?: Callback<void>;

  /**
   * 预览图缩放方式。
   * 
   * 默认值：PreviewScaleMode.AUTO
   * 
   * **说明：**
   * 
   * 布局空间不足时，控制预览图的缩放方式。未设置或设置undefined按照PreviewScaleMode.AUTO处理。当设置成PreviewScaleMode.CONSTANT时，如果预览图过大，剩余的空间不足以放置菜单时，菜单
   * 将重叠显示在预览图之下。
   * 
   * 预览图的最大宽高不会超过预览图最大可布局区域（窗口大小减去上下左右的安全边距）。
   *
   * @default PreviewScaleMode.AUTO
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  previewScaleMode?: PreviewScaleMode;

  /**
   * 设置预览图宽高的可布局区域，预览图的百分比依据此设置计算，最终可能因安全区限制而被压缩或裁剪。
   * 
   * **说明：** 
   * 
   * 未设置或设置为undefined时，百分比依据窗口大小计算。若设置为AvailableLayoutArea.SAFE_AREA，预览图的可布局区域为窗口大小减去上下左右的安全边距。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  availableLayoutArea?: AvailableLayoutArea;

  /**
   * 通过设定水平与垂直偏移量，控制菜单相对于绑定组件左上角的弹出位置，与单独使用offset接口不同的是可以覆盖显示在绑定组件上。
   * 
   * 默认值：{ x: undefined, y: undefined }，不支持设置百分比。
   * 
   * **说明：**
   * 
   * 1. 当菜单处于预览状态时，设定的偏移量将无法生效。
   * 2. 预设的placement对齐参数将不再生效。
   * 3. 叠加offset参数的偏移量，最终确定菜单的精确弹出位置。
   * 4. 当水平与垂直偏移量均设为负值时，菜单重置到Placement.BottomLeft进行显示。
   * 5. 当水平或垂直偏移量存在undefined或null时，效果等同于不设置anchorPosition，此时预设的placement对齐参数可以生效。
   *
   * @default { x: 0, y: 0 }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  anchorPosition?: Position;

  /**
   * 设置菜单是否避让软键盘。
   * 
   * **说明：** 
   * 
   * 未设置或设置为undefined时，按照MenuKeyboardAvoidMode.NONE处理。
   *
   * @default MenuKeyboardAvoidMode.NONE
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  keyboardAvoidMode?: MenuKeyboardAvoidMode;

  /**
   * 设置菜单避让软键盘的最小距离。
   * 
   * **说明：** 
   * 
   * 未设置、设置为负数或undefined时，按照8vp处理。仅在keyboardAvoidMode设置为避让软键盘时生效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  minKeyboardAvoidDistance?: LengthMetrics;

  /**
   * 设置菜单与目标组件之间的间距。
   * 
   * **说明：** 
   * 
   * - 同时使用targetSpace与offset时，两者会叠加生效。推荐使用targetSpace设置菜单与目标的间距，使用offset设置菜单弹出位置的偏移量。
   * - 二级菜单会避让targetSpace范围。
   * - 设置为负数或undefined时，菜单与目标组件之间的间距为默认8vp，且子菜单不避让targetSpace。
   * - targetSpace属性在存在默认placement时可直接生效，无默认placement的场景，需配合placement属性使用才可生效。
   * - anchorPosition的优先级要高于targetSpace。
   * - 不支持设置百分比。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  targetSpace?: LengthMetrics;

  /**
   * 设置菜单的系统材质。不同系统材质对应不同的属性影响效果，该接口影响背景色[backgroundColor]{@link CommonMethod#backgroundColor(value: ResourceColor)}、边框颜
   * 色[borderColor]{@link CommonMethod#borderColor}、边框宽度[borderWidth]{@link CommonMethod#borderWidth}、阴影
   * [shadow]{@link CommonMethod#shadow(value: ShadowOptions | ShadowStyle)}，不建议与上述接口一起使用。材质设置为非法值、undefined时，按照不设置系统材质处
   * 理。
   * 
   * 默认值： undefined
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi [since 23 - 24]
   * @publicapi [since 26.0.0]
   * @stagemodelonly
   * @crossplatform [since 26.0.0]
   * @atomicservice
   * @since 23 dynamic
   */
  systemMaterial?: SystemUiMaterial;

  /**
   * 设置菜单滚动条状态。 
   * 
   * 默认值：BarState.Auto 
   * 
   * 未设置或者设置为undefined时，按照BarState.Auto处理。
   *
   * @default BarState.Auto
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  scrollBar?: BarState;

  /**
   * 设置菜单显示的最大高度。
   * 
   * **说明：** 默认最大高度是可用高度的80%。
   * 
   * 设置为0或负数以及设置为undefined时，按照默认最大高度处理。设置的菜单最大高度不能超过可用高度的100%。
   * 
   * 预览图场景下不支持此能力，菜单按默认最大高度显示。
   * 
   * 如果菜单所有选项的实际高度之和小于设定的高度，菜单的高度按实际高度显示。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  maxHeight?: LengthMetrics;

  /**
   * 设置菜单的非线性形变动画模式。
   *
   * @default DistortionMode.DISTORTION_AUTO
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   */
  distortionMode?: DistortionMode;

  /**
   * 设置菜单的流光动画模式。
   *
   * @default EdgeLightMode.EDGELIGHT_DISABLED
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   */
  edgeLightMode?: EdgeLightMode;

  /**
   * 设置菜单的栅格样式。仅固定样式菜单生效，例如在
   * [bindMenu]{@link CommonMethod#bindMenu(content: Array<MenuElement> | CustomBuilder, options?: MenuOptions)}、
   * [bindContextMenu]{@link CommonMethod#bindContextMenu(content: CustomBuilder, responseType: ResponseType, options?: ContextMenuOptions)}
   * 、[bindContextMenuByResponseType]{@link CommonMethod#bindContextMenuByResponseType}、
   * [bindContextMenuByIsShow]{@link CommonMethod#bindContextMenuByIsShow}、
   * [bindContextMenuWithResponse]{@link CommonMethod#bindContextMenuWithResponse(content: CustomBuilderT<ResponseType> | undefined, options?: ContextMenuOptions)}
   * 中使用[MenuElement]{@link MenuElement}或在[MenuItem]{@link @global:MenuItem}中使用MenuItemOptions。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  gridStyle?: MenuGridStyleOptions;
  /**
   * 为组件添加颜色滤镜效果。颜色滤镜通过4x5颜色矩阵对组件像素进行颜色变换，可用于实现护眼模式、色温调节等视觉效果。
   * 参数类型为[ColorFilter]{@link ColorFilter}对象。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  colorFilterEffect?: ColorFilter;
}

/**
 * 配置弹出菜单的参数，继承自[ContextMenuOptions]{@link ContextMenuOptions}。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare interface MenuOptions extends ContextMenuOptions {

  /**
   * 菜单标题。
   * 
   * **说明：**
   * 
   * 仅在content设置为Array<[MenuElement]{@link MenuElement}> 时生效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  title?: ResourceStr;

  /**
   * 是否在子窗口显示菜单。
   * 
   * true：在子窗口显示菜单；false：不在子窗显示菜单。
   * 
   * 默认值：2in1设备上为true，其他设备为false。
   * 
   * **说明：** 
   * 
   * 仅对2in1设备生效。
   *
   * @default true for 2-in-1 devices [since 12]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  showInSubWindow?: boolean;
}

/**
 * ProgressMask用于设置遮罩的进度、最大值和颜色。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare class ProgressMask {
  /**
   * 构造ProgressMask对象。
   *
   * @param { number } value - 进度遮罩的当前值，与total配合使用确定进度比例，当value等于total时表示进度满。
   *     <br>取值范围：[0.0, +∞)。传入负数时自动修正为0。
   * @param { number } total - 进度遮罩的最大值。
   *     <br> 取值范围：[0.0, +∞)。传入负数时自动修正为100。
   * @param { ResourceColor } color - 进度遮罩的颜色。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  constructor(value: number, total: number, color: ResourceColor);

  /**
   * 更新进度遮罩的进度值。
   *
   * 使用说明：
   * - 需先通过mask()方法将ProgressMask对象应用到组件上，调用此方法后遮罩的进度值会动态更新。
   * - 若ProgressMask尚未通过mask()方法应用到组件，调用此方法仅更新ProgressMask对象的内部状态，不会产生可见的遮罩效果变化。
   *
   * @param { number } value - 进度遮罩的当前值。
   *     <br>取值范围：[0.0, +∞)。传入负数时自动修正为0。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  updateProgress(value: number): void;

  /**
   * 更新进度遮罩的颜色。
   *
   * 使用说明：
   * - 需先通过mask()方法将ProgressMask对象应用到组件上，调用此方法后遮罩颜色会动态更新。
   * - 若ProgressMask尚未通过mask()方法应用到组件，调用此方法仅更新ProgressMask对象的内部状态，不会产生可见的遮罩效果变化。
   *
   * @param { ResourceColor } value - 进度遮罩的颜色。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  updateColor(value: ResourceColor): void;

  /**
   * 进度满时的呼吸光晕动画开关，开启后进度满时遮罩边缘会出现周期性明暗变化的发光效果。未设置时，默认关闭呼吸光晕动画。
   *
   * @param { boolean } value - 是否开启进度满时的呼吸光晕动画。
   *     <br>true：开启呼吸光晕动画。
   *     <br>false：关闭呼吸光晕动画。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  enableBreathingAnimation(value: boolean): void;
}

/**
 * 当前屏幕触点相对于窗口、父组件和子组件的坐标，以及子组件的id、位置和尺寸相关信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare class TouchTestInfo {

  /**
   * 按压点相对于窗口左上角的x轴坐标。
   *
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  windowX: number;

  /**
   * 按压点相对于窗口左上角的y轴坐标。
   *
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  windowY: number;

  /**
   * 按压点相对于父组件左上角的x轴坐标。
   *
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  parentX: number;

  /**
   * 按压点相对于父组件左上角的y轴坐标。
   *
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  parentY: number;

  /**
   * 按压点相对于子组件左上角的x轴坐标。
   *
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  x: number;

  /**
   * 按压点相对于子组件左上角的y轴坐标。
   *
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  y: number;

  /**
   * 子组件的位置和宽高。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  rect: RectResult;

  /**
   * 子组件的唯一标识。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  id: string;
}

/**
 * 自定义事件分发结果，开发者通过返回结果来影响事件分发。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare class TouchResult {

  /**
   * 事件派发策略。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  strategy: TouchTestStrategy;

  /**
   * 子组件的唯一标识。
   *
   * 当strategy为TouchTestStrategy.DEFAULT时，id是可选的；当strategy是TouchTestStrategy.FORWARD_COMPETITION或
   * TouchTestStrategy.FORWARD时，id是必需的（如果没有返回id，则当成TouchTestStrategy.DEFAULT处理）。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  id?: string;
}

/**
 * 深度空间中的三维向量。
 * 用于为组件设置空间效果参数。
 *
 * > **说明：**
 * >
 * > - 空间效果仅作用于[DepthComponent](./ts-basic-components-depthcomponent-sys.md)的子组件，且仅当DepthComponent相关参数设置正确才能生效。
 * >
 * > - 空间效果不支持[Web](../../../web/web-component-overview.md)、[XComponent](./ts-basic-components-xcomponent.md)、[RichEditor](./ts-basic-components-richeditor.md)、[RichText](./ts-basic-components-richtext.md)、[Video](./ts-media-components-video.md)、[Component3D](./ts-basic-components-component3d.md)、[EmbeddedComponent](./ts-container-embedded-component.md)组件。
 * >
 * > - 本模块为系统接口。
 *
 * @interface DepthVector3
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @systemapi
 * @stagemodelonly
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare interface DepthVector3 {

  /**
   * X分量。
   *
   * @type { double }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  x: double;

  /**
   * Y分量。
   *
   * @type { double }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  y: double;

  /**
   * Z分量。
   *
   * @type { double }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  z: double;
}

/**
 * 深度空间中的4D向量。
 * 用于为组件设置空间效果参数。
 *
 * > **说明：**
 * >
 * > - 空间效果仅作用于[DepthComponent](./ts-basic-components-depthcomponent-sys.md)的子组件，且仅当DepthComponent相关参数设置正确才能生效。
 * >
 * > - 空间效果不支持[Web](../../../web/web-component-overview.md)、[XComponent](./ts-basic-components-xcomponent.md)、[RichEditor](./ts-basic-components-richeditor.md)、[RichText](./ts-basic-components-richtext.md)、[Video](./ts-media-components-video.md)、[Component3D](./ts-basic-components-component3d.md)、[EmbeddedComponent](./ts-container-embedded-component.md)组件。
 * >
 * > - 本模块为系统接口。
 *
 * @interface DepthVector4
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @systemapi
 * @stagemodelonly
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare interface DepthVector4 {

  /**
   * X分量。
   *
   * @type { double }
   * @default 0.0
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  x: double;

  /**
   * Y分量。
   *
   * @type { double }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  y: double;

  /**
   * Z分量。
   *
   * @type { double }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  z: double;

  /**
   * W分量。
   *
   *
   *
   * @type { double }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  w: double;
}

/**
 * 深度空间中的RGB颜色。
 * 用于为组件设置空间效果参数。
 *
 * > **说明：**
 * >
 * > - 空间效果仅作用于[DepthComponent](./ts-basic-components-depthcomponent-sys.md)的子组件，且仅当DepthComponent相关参数设置正确才能生效。
 * >
 * > - 空间效果不支持[Web](../../../web/web-component-overview.md)、[XComponent](./ts-basic-components-xcomponent.md)、[RichEditor](./ts-basic-components-richeditor.md)、[RichText](./ts-basic-components-richtext.md)、[Video](./ts-media-components-video.md)、[Component3D](./ts-basic-components-component3d.md)、[EmbeddedComponent](./ts-container-embedded-component.md)组件。
 * >
 * > - 本模块为系统接口。
 *
 * @interface DepthColorRGB
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @systemapi
 * @stagemodelonly
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare interface DepthColorRGB {

  /**
   * 红色分量（0-255）。
   *
   *
   * @type { int }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  red: int;

  /**
   * 绿色分量（0-255）。
   *
   * @type { int }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  green: int;

  /**
   * 蓝色分量（0-255）。
   *
   * @type { int }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  blue: int;
}

/**
 * 空间位置模式。表示角点位置使用的坐标系。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @systemapi
 * @stagemodelonly
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare enum SpatialPositionMode {
  /**
   * 世界XYZ坐标系模式。X、Y、Z分量均使用世界坐标。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  WORLD_XYZ = 0,

  /**
   * NDC XY与世界Z坐标系模式。X、Y分量使用NDC（标准化设备坐标系），Z分量使用世界坐标。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  NDC_XY_WORLD_Z = 1
}

/**
 * 三维空间中的空间角位置。
 * 用于为组件设置空间效果参数。
 *
 * > **说明：**
 * >
 * > - 空间效果仅作用于[DepthComponent](./ts-basic-components-depthcomponent-sys.md)的子组件，且仅当DepthComponent相关参数设置正确才能生效。
 * >
 * > - 空间效果不支持[Web](../../../web/web-component-overview.md)、[XComponent](./ts-basic-components-xcomponent.md)、[RichEditor](./ts-basic-components-richeditor.md)、[RichText](./ts-basic-components-richtext.md)、[Video](./ts-media-components-video.md)、[Component3D](./ts-basic-components-component3d.md)、[EmbeddedComponent](./ts-container-embedded-component.md)组件。
 * >
 * > - 本模块为系统接口。
 *
 * @interface SpatialPosition
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @systemapi
 * @stagemodelonly
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare interface SpatialPosition {

  /**
   * 三维空间中的左上角位置。
   *
   * @type { DepthVector3 }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  leftTop: DepthVector3;

  /**
   * 3D空间中的右上角位置。
   *
   * @type { DepthVector3 }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  rightTop: DepthVector3;

  /**
   * 三维空间中的左下角角位置。
   *
   * @type { DepthVector3 }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  leftBottom: DepthVector3;

  /**
   * 三维空间中的右下角位置。
   *
   * @type { DepthVector3 }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  rightBottom: DepthVector3;

  /**
   * 角点位置的坐标系模式。
   *
   * @default SpatialPositionMode.WORLD_XYZ
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  positionMode?: SpatialPositionMode;
}

/**
 * 空间效果选项。
 * 用于为组件设置空间效果参数。
 *
 * > **说明：**
 * >
 * > - 空间效果仅作用于[DepthComponent](./ts-basic-components-depthcomponent-sys.md)的子组件，且仅当DepthComponent相关参数设置正确才能生效。
 * >
 * > - 空间效果不支持[Web](../../../web/web-component-overview.md)、[XComponent](./ts-basic-components-xcomponent.md)、[RichEditor](./ts-basic-components-richeditor.md)、[RichText](./ts-basic-components-richtext.md)、[Video](./ts-media-components-video.md)、[Component3D](./ts-basic-components-component3d.md)、[EmbeddedComponent](./ts-container-embedded-component.md)组件。
 * >
 * > - 本模块为系统接口。
 *
 * @interface SpatialEffectParams
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @systemapi
 * @stagemodelonly
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare interface SpatialEffectParams {

  /**
   * 由角点或深度值定义的空间位置。
   *
   * @type { SpatialPosition | double }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  position: SpatialPosition | double;

  /**
   * 空间效果的遮挡权重。
   * <br>取值范围:[0, 1]。默认值:0。
   *
   * @type { double }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  occlusionWeight?: double;
}

/**
 * 像素扩展属性集合，用于描述像素扩展的信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare interface PixelStretchEffectOptions {
  /**
   * 组件图像上边沿像素扩展距离。需与left、right、bottom方向保持一致：四个方向的扩展统一为非正值或者非负值，不支持百分比和具体值混用。
   * 
   * 默认值：0vp
   *
   * @default 0
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  top?: Length;

  /**
   * 组件图像下边沿像素扩展距离。需与left、right、top方向保持一致：四个方向的扩展统一为非正值或者非负值，不支持百分比和具体值混用。
   * 
   * 默认值：0vp
   *
   * @default 0
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  bottom?: Length;

  /**
   * 组件图像左边沿像素扩展距离。需与right、top、bottom方向保持一致：四个方向的扩展统一为非正值或者非负值，不支持百分比和具体值混用。
   * 
   * 默认值：0vp
   *
   * @default 0
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  left?: Length;

  /**
   * 组件图像右边沿像素扩展距离。需与left、top、bottom方向保持一致：四个方向的扩展统一为非正值或者非负值，不支持百分比和具体值混用。
   * 
   * 默认值：0vp
   *
   * @default 0
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  right?: Length;
}

/**
 * 定义点击回弹效果。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare interface ClickEffect {
  /**
   * 点击回弹效果级别，其取值影响scale的默认缩放比例。
   * 
   * 默认值：ClickEffectLevel.LIGHT
   * 
   * **说明：**
   * 
   * 当level为undefined或者null时， ClickEffect采用ClickEffectLevel.LIGHT对应的回弹效果，缩放比的具体默认值请参见下方scale属性说明。
   *
   * @default ClickEffectLevel.LIGHT
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  level: ClickEffectLevel;

  /**
   * 回弹缩放比例，取值范围(0, 1]，支持在设置ClickEffectLevel的基础上微调。超出取值范围时，使用当前level对应的默认缩放比例。
   * 
   * **说明：**
   * 
   * 当level为ClickEffectLevel.LIGHT时，默认值：0.90 
   * 
   * 当level为ClickEffectLevel.MIDDLE或者ClickEffectLevel.HEAVY时，默认值：0.95 
   * 
   * 当level为undefined或者null时，level为ClickEffectLevel.LIGHT，默认值：0.90 
   * 
   * 当scale为undefined或者null时，使用当前level对应的默认缩放比例。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  scale?: number;
}

/**
 * [fadingEdge]{@link CommonMethod#fadingEdge}属性边缘渐隐参数对象。
 *
 * @typedef FadingEdgeOptions
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 14 dynamic
 */
declare interface FadingEdgeOptions {

  /**
   * 设置边缘渐隐长度。默认值为32vp，设置小于0的值或undefined或不设置则取默认值。设置的长度超过容器高度的一半时，渐隐长度取容器高度的一半。
   *
   * @type { LengthMetrics }
   * @default 32vp
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 14 dynamic
   */
  fadingEdgeLength?: LengthMetrics;
}

/**
 * [nestedScroll]{@link CommonMethod#nestedScroll(value: NestedScrollOptions)}属性参数对象。
 *
 * @interface NestedScrollOptions
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform [since 23]
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare interface NestedScrollOptions {

  /**
   * 滚动组件往末尾端滚动时的嵌套滚动选项。NestedScrollMode.SELF_ONLY表示仅自身滚动，不与父组件联动；NestedScrollMode.SELF_FIRST表示自身先滚动，自身滚动到边缘后父组件滚动；
   * NestedScrollMode.PARENT_FIRST表示父组件先滚动，父组件滚动到边缘后自身滚动。
   *
   * @type { NestedScrollMode }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  scrollForward: NestedScrollMode;

  /**
   * 滚动组件往起始端滚动时的嵌套滚动选项。NestedScrollMode.SELF_ONLY表示仅自身滚动，不与父组件联动；NestedScrollMode.SELF_FIRST表示自身先滚动，自身滚动到边缘后父组件滚动；
   * NestedScrollMode.PARENT_FIRST表示父组件先滚动，父组件滚动到边缘后自身滚动。
   *
   * @type { NestedScrollMode }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  scrollBackward: NestedScrollMode;
}

/**
 * 菜单项的图标、文本和交互信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 7 dynamic
 */
declare interface MenuElement {

  /**
   * 菜单项文本。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  value: ResourceStr;

  /**
   * 菜单项图标。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  icon?: ResourceStr;

  /**
   * 设置菜单项图标。通过Modifier配置菜单项图标，若同时配置symbolIcon和icon的情况下，icon图标不显示。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 20]
   * @atomicservice
   * @since 12 dynamic
   */
  symbolIcon?: SymbolGlyphModifier;

  /**
   * 菜单条目是否可进行交互。
   * 
   * true：菜单条目可以进行交互；false：菜单条目不可以进行交互。
   * 
   * 默认值：true
   *
   * @default true
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  enabled?: boolean;

  /**
   * 点击菜单项的事件回调。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  action: () => void;
}

/**
 * 开发者需要自定义class实现AttributeModifier接口。
 *
 * > **说明：**
 * >
 * > 在以下回调函数中，当对instance对象的同一个属性重复设置相同的值或对象时，不会触发该属性的更新。
 * 
 * ###### Attribute类型支持范围
 *
 * | 名称 | 说明 |
 * | ----------------- | --------------- |
 * | AlphabetIndexerAttribute | AlphabetIndexer的[属性]{@link AlphabetIndexerAttribute}。 |
 * | BadgeAttribute | Badge的[属性]{@link BadgeAttribute}。 |
 * | BlankAttribute | Blank的[属性]{@link BlankAttribute}。 |
 * | ButtonAttribute | Button的[属性]{@link ButtonAttribute}。 |
 * | CalendarPickerAttribute | CalendarPicker的[属性]{@link CalendarPickerAttribute}。 |
 * | CanvasAttribute | Canvas的[属性]{@link CanvasAttribute}。 |
 * | CheckboxAttribute | Checkbox的[属性]{@link CheckboxAttribute}。 |
 * | CheckboxGroupAttribute | CheckboxGroup的[属性]{@link CheckboxGroupAttribute}。 |
 * | CircleAttribute | Circle的[属性]{@link CircleAttribute}。 |
 * | ColumnAttribute | Column的[属性]{@link ColumnAttribute}。 |
 * | ColumnSplitAttribute | ColumnSplit的[属性]{@link ColumnSplitAttribute}。 |
 * | CommonAttribute | Common的[属性]{@link CommonAttribute}。 |
 * | CounterAttribute | Counter的[属性]{@link CounterAttribute}。 |
 * | DataPanelAttribute | DataPanel的[属性]{@link DataPanelAttribute}。 |
 * | DatePickerAttribute | DatePicker的[属性]{@link DatePickerAttribute}。 |
 * | DividerAttribute | Divider的[属性]{@link DividerAttribute}。 |
 * | EllipseAttribute | Ellipse的[属性]{@link EllipseAttribute}。 |
 * | FlexAttribute | Flex的[属性]{@link FlexAttribute}。 |
 * | FlowItemAttribute | FlowItem的[属性]{@link FlowItemAttribute}。 |
 * | FormLinkAttribute | FormLink的[属性]{@link FormLinkAttribute}。 |
 * | GaugeAttribute | Gauge的[属性]{@link GaugeAttribute}。 |
 * | GridAttribute | Grid的[属性]{@link GridAttribute}。 |
 * | GridColAttribute | GridCol的[属性]{@link GridColAttribute}。 |
 * | GridItemAttribute | GridItem的[属性]{@link GridItemAttribute}。 |
 * | GridRowAttribute | GridRow的[属性]{@link GridRowAttribute}。 |
 * | HyperlinkAttribute | Hyperlink的[属性]{@link HyperlinkAttribute}。 |
 * | IndicatorComponentAttribute | IndicatorComponent的[属性]{@link IndicatorComponentAttribute}。 |
 * | ImageAttribute | Image的[属性]{@link ImageAttribute}。 |
 * | ImageAnimatorAttribute | ImageAnimator的[属性]{@link ImageAnimatorAttribute}。 |
 * | ImageSpanAttribute | ImageSpan的[属性]{@link ImageSpanAttribute}。 |
 * | ContainerSpanAttribute | ContainerSpan的[属性]{@link ContainerSpanAttribute}。 |
 * | LineAttribute | Line的[属性]{@link LineAttribute}。 |
 * | ListAttribute | List的[属性]{@link ListAttribute}。 |
 * | ListItemAttribute | ListItem的[属性]{@link ListItemAttribute}。 |
 * | ListItemGroupAttribute | ListItemGroup的[属性]{@link ListItemGroupAttribute}。 |
 * | LoadingProgressAttribute | LoadingProgress的[属性]{@link LoadingProgressAttribute}。 |
 * | MarqueeAttribute | Marquee的[属性]{@link MarqueeAttribute}。 |
 * | MenuAttribute | Menu的[属性]{@link MenuAttribute}。 |
 * | MenuItemAttribute | MenuItem的[属性]{@link MenuItemAttribute}。 |
 * | MenuItemGroupAttribute | [MenuItemGroup]{@link @global:MenuItemGroup}的属性。 |
 * | NavDestinationAttribute | NavDestination的[属性]{@link NavDestinationAttribute}。 |
 * | NavigationAttribute | Navigation的[属性]{@link NavigationAttribute}。 |
 * | NavigatorAttribute | Navigator的[属性]{@link NavigatorAttribute}。 |
 * | NavRouterAttribute | NavRouter的[属性]{@link NavRouterAttribute}。 |
 * | PanelAttribute | Panel的[属性]{@link PanelAttribute}。 |
 * | PathAttribute | Path的[属性]{@link PathAttribute}。 |
 * | PatternLockAttribute | PatternLock的[属性]{@link PatternLockAttribute}。 |
 * | PolygonAttribute | Polygon的[属性]{@link PolygonAttribute}。 |
 * | PolylineAttribute | Polyline的[属性]{@link PolylineAttribute}。 |
 * | ProgressAttribute | Progress的[属性]{@link ProgressAttribute}。 |
 * | QRCodeAttribute | QRCode的[属性]{@link QRCodeAttribute}。 |
 * | RadioAttribute | Radio的[属性]{@link RadioAttribute}。 |
 * | RatingAttribute | Rating的[属性]{@link RatingAttribute}。 |
 * | RectAttribute | Rect的[属性]{@link RectAttribute}。 |
 * | RefreshAttribute | Refresh的[属性]{@link RefreshAttribute}。 |
 * | RelativeContainerAttribute | RelativeContainer的[属性]{@link RelativeContainerAttribute}。 |
 * | RichEditorAttribute | RichEditor的[属性]{@link RichEditorAttribute}。 |
 * | RichTextAttribute | RichText的[属性]{@link RichTextAttribute}。 |
 * | RowAttribute | Row的[属性]{@link RowAttribute}。 |
 * | RowSplitAttribute | RowSplit的[属性]{@link RowSplitAttribute}。 |
 * | ScrollAttribute | Scroll的[属性]{@link ScrollAttribute}。 |
 * | ScrollBarAttribute | ScrollBar的[属性]{@link ScrollBarAttribute}。 |
 * | SearchAttribute | Search的[属性]{@link SearchAttribute}。 |
 * | SelectAttribute | Select的[属性]{@link SelectAttribute}。 |
 * | ShapeAttribute | Shape的[属性]{@link ShapeAttribute}。 |
 * | SideBarContainerAttribute | SideBarContainer的[属性]{@link SideBarContainerAttribute}。 |
 * | SliderAttribute | Slider的[属性]{@link SliderAttribute}。 |
 * | SpanAttribute | Span的[属性]{@link SpanAttribute}。 |
 * | SymbolSpanAttribute | SymbolSpan的[属性]{@link SymbolSpanAttribute}。 |
 * | StackAttribute | Stack的[属性]{@link StackAttribute}。 |
 * | StepperAttribute | Stepper的[属性]{@link StepperAttribute}。 |
 * | StepperItemAttribute | StepperItem的[属性]{@link StepperItemAttribute}。 |
 * | SwiperAttribute | Swiper的[属性]{@link SwiperAttribute}。 |
 * | SymbolGlyphAttribute | SymbolGlyph的[属性]{@link SymbolGlyphAttribute}。 |
 * | TabContentAttribute | TabContent的[属性]{@link TabContentAttribute}。 |
 * | TabsAttribute | Tabs的[属性]{@link TabsAttribute}。 |
 * | TextAttribute | Text的[属性]{@link TextAttribute}。 |
 * | TextAreaAttribute | TextArea的[属性]{@link TextAreaAttribute}。 |
 * | TextClockAttribute | TextClock的[属性]{@link TextClockAttribute}。 |
 * | TextInputAttribute | TextInput的[属性]{@link TextInputAttribute}。 |
 * | TextPickerAttribute | TextPicker的[属性]{@link TextPickerAttribute}。 |
 * | TextTimerAttribute | TextTimer的[属性]{@link TextTimerAttribute}。 |
 * | TimePickerAttribute | TimePicker的[属性]{@link TimePickerAttribute}。 |
 * | ToggleAttribute | Toggle的[属性]{@link ToggleAttribute}。 |
 * | VideoAttribute | Video的[属性]{@link VideoAttribute}。 |
 * | WaterFlowAttribute | WaterFlow的[属性]{@link WaterFlowAttribute}。 |
 * | XComponentAttribute | XComponent的[属性]{@link XComponentAttribute}。 |
 * | ParticleAttribute | Particle的[属性]{@link ParticleAttribute}。 |
 * | UIPickerComponentAttribute<sup>22+</sup> | UIPickerComponent的[属性]{@link UIPickerComponentAttribute}。 |
 * | <!--DelRow-->EffectComponentAttribute | EffectComponent的[属性]{@link EffectComponentAttribute}。 |
 * | <!--DelRow-->FormComponentAttribute | FormComponent的[属性]{@link FormComponentAttribute}。 |
 * | <!--DelRow-->PluginComponentAttribute | PluginComponent的[属性]{@link PluginComponentAttribute}。 |
 * | <!--DelRow-->RemoteWindowAttribute | RemoteWindow的[属性]{@link RemoteWindowAttribute}。 |
 * | UIExtensionComponentAttribute | UIExtensionComponent的[属性]{@link UIExtensionComponentAttribute}。 |
 * | ContainerReaderAttribute | ContainerReader的[属性]{@link @ohos.arkui.components.ContainerReader:ContainerReaderAttribute}。<br>**起始版本：** 26.0.0|
 * 
 * > **说明**
 * > StepperAttribute从API version 11开始支持，从API version 22开始废弃。建议使用SwiperAttribute替代。
 * > StepperItemAttribute从API version 11开始支持，从API version 22开始废弃。建议使用SwiperAttribute替代。
 * > NavigatorAttribute从API version 11开始支持，从API version 20开始废弃。建议使用NavigationAttribute替代。
 * > NavRouterAttribute从API version 11开始支持，从API version 20开始废弃。建议使用NavigationAttribute替代。
 * > PanelAttribute从API version 11开始支持，从API version 20开始废弃。建议使用通用属性bindSheet替代。
 * > **属性支持范围：**
 * >
 * > 1. 不支持入参或者返回值为[CustomBuilder]{@link CustomBuilder}的属性。
 * > 2. 不支持入参为[modifier](docroot://ui/arkts-user-defined-modifier.md)类型的属性，具体为以下属性方法：[attributeModifier]{@link CommonMethod#attributeModifier}、[drawModifier]{@link CommonMethod#drawModifier}和[gestureModifier]{@link CommonMethod#gestureModifier}。
 * > 3. 不支持[animation]{@link CommonMethod#animation}属性。
 * > 4. 不支持[gesture](docroot://ui/arkts-gesture-events-binding.md)类型的属性。
 * > 5. 不支持[stateStyles]{@link CommonMethod#stateStyles}属性。
 * > 6. 不支持已废弃属性。
 * >    <!--Del-->
 * > 7. 不支持系统组件属性。<!--DelEnd-->
 * > 不支持或者未实现的属性在使用时会抛出"Method not implemented."、"is not callable"、"Builder is not supported."等异常信息。具体Modifier支持范围可参考
 * > [属性或事件对attributeModifier的支持情况](docroot://ui/arkts-user-defined-extension-attributeModifier.md#属性或事件对attributemodifier的支持情况)。
 *
 * @interface AttributeModifier<T>
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare interface AttributeModifier<T> {
  /**
   * 组件普通状态时的样式。
   *
   * @param { T } instance - 组件的属性类，用来标识进行属性设置的组件的类型，比如[Button]{@link @global:Button}组件的
   *     [属性]{@link ButtonAttribute}（ButtonAttribute），
   *     [Text]{@link @global:Text}组件的[属性]{@link TextAttribute}（TextAttribute）等。具体取值请参考
   *     [Attribute类型支持范围]{@link AttributeModifier}。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  applyNormalAttribute?(instance: T) : void;

  /**
   * 组件按压状态的样式。参考
   * [示例2（组件绑定Modifier实现按压态效果）]{@link AttributeModifier#applyPressedAttribute}、[示例8（自定义组件绑定Modifier实现按压态效果）]{@link AttributeModifier#applyPressedAttribute}。
   *
   * @param { T } instance - 组件的属性类，用来标识进行属性设置的组件的类型，比如[Button]{@link @global:Button}组件的
   *     [属性]{@link ButtonAttribute}（ButtonAttribute），
   *     [Text]{@link @global:Text}组件的[属性]{@link TextAttribute}（TextAttribute）等。
   *     具体取值请参考[Attribute类型支持范围]{@link AttributeModifier}。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  applyPressedAttribute?(instance: T) : void;

  /**
   * 组件获焦状态的样式。
   * 参考[示例5（组件绑定Modifier获焦样式）]{@link AttributeModifier#applyFocusedAttribute}。
   *
   * @param { T } instance - 组件的属性类，用来标识进行属性设置的组件的类型，比如[Button]{@link @global:Button}组件的
   *     [属性]{@link ButtonAttribute}（ButtonAttribute），
   *     [Text]{@link @global:Text}组件的[属性]{@link TextAttribute}（TextAttribute）等。
   *     具体取值请参考[Attribute类型支持范围]{@link AttributeModifier}。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  applyFocusedAttribute?(instance: T) : void;

  /**
   * 组件禁用状态的样式。参考[示例6（组件绑定Modifier禁用状态的样式）]{@link AttributeModifier#applyDisabledAttribute}。
   *
   * @param { T } instance - 组件的属性类，用来标识进行属性设置的组件的类型，比如[Button]{@link @global:Button}组件的
   *     [属性]{@link ButtonAttribute}（ButtonAttribute），
   *     [Text]{@link @global:Text}组件的[属性]{@link TextAttribute}（TextAttribute）等。
   *     具体取值请参考[Attribute类型支持范围]{@link AttributeModifier}。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  applyDisabledAttribute?(instance: T) : void;

  /**
   * 组件选中状态的样式。
   *
   * 开发者可根据需要自定义实现上述回调方法，通过传入的参数识别组件类型，对instance设置属性，支持使用if/else语法进行动态设置。参考[示例7（组件绑定Modifier选中状态样式）]{@link AttributeModifier#applySelectedAttribute}。
   *
   * @param { T } instance - 组件的属性类，用来标识进行属性设置的组件的类型，比如[Button]{@link @global:Button}组件的
   *     [属性]{@link ButtonAttribute}（ButtonAttribute），
   *     [Text]{@link @global:Text}组件的[属性]{@link TextAttribute}（TextAttribute）等。
   *     具体取值请参考[Attribute类型支持范围]{@link AttributeModifier}。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  applySelectedAttribute?(instance: T) : void;

  /**
   * 组件悬浮状态的样式。参考[示例9（组件绑定Modifier实现鼠标悬浮态效果）]{@link AttributeModifier#applyHoveredAttribute}。
   *
   * @param { T } instance - 组件的属性类，用来标识进行属性设置的组件的类型，比如[Button]{@link @global:Button}组件的
   *     [属性]{@link ButtonAttribute}（ButtonAttribute），
   *     [Text]{@link @global:Text}组件的[属性]{@link TextAttribute}（TextAttribute）等。
   *     具体取值请参考[Attribute类型支持范围]{@link AttributeModifier}。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  applyHoveredAttribute?(instance: T) : void;
}

/**
 * 开发者需要自定义class实现ContentModifier接口。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface ContentModifier<T> {

  /**
   * 定制内容区的Builder。
   * 
   * **T参数支持范围:**
   * 
   * ButtonConfiguration、CheckBoxConfiguration、DataPanelConfiguration、TextClockConfiguration、ToggleConfiguration、GaugeConfiguration、LoadingProgressConfiguration、RadioConfiguration、ProgressConfiguration、RatingConfiguration、SliderConfiguration
   * 
   * **属性支持范围:**
   * 
   * 支持通用属性enabled，contentModifier。
   *
   * @returns { WrappedBuilder<[T]> } 组件的属性类，用来区别不同组件自定义内容区后所需要的不同信息，比如Button组件的ButtonConfiguration，Checkbox组件的
   *     CheckBoxConfiguration等。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  applyContent(): WrappedBuilder<[T]>;
}

/**
 * 开发者需要自定义class实现ContentModifier接口。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface CommonConfiguration<T> {

  /**
   * 如果该值为true，则contentModifier可用，并且可以响应triggerChange等操作，如果设置为false，则不会响应triggerChange等操作。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  enabled: boolean;

  /**
   * 用于将用户需要的组件信息发送到自定义内容区。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  contentModifier: ContentModifier<T>;
}

/**
 * 外描边样式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare enum OutlineStyle {
  /**
   * 显示为一条实线。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  SOLID = 0,

  /**
   * 显示为一系列短的方形虚线。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  DASHED = 1,

  /**
   * 显示为一系列圆点，圆点半径为outlineWidth的一半。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  DOTTED = 2
}

/**
 * 设置拖拽预览图的显示模式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform [since 18]
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare enum DragPreviewMode {

  /**
   * 系统根据拖拽场景自动改变跟手点位置，根据规则自动对拖拽背板图进行缩放变换等。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 18]
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  AUTO = 1,

  /**
   * 禁用系统对拖拽背板图的缩放行为。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 18]
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  DISABLE_SCALE = 2,

  /**
   * 启用非文本类组件默认阴影效果。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 18]
   * @atomicservice
   * @since 12 dynamic
   */
  ENABLE_DEFAULT_SHADOW = 3,

  /**
   * 启用非文本类组件统一圆角效果，默认值12vp。当应用自身设置的圆角值大于默认值或modifier设置的圆角时，则显示应用自定义圆角效果。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 18]
   * @atomicservice
   * @since 12 dynamic
   */
  ENABLE_DEFAULT_RADIUS = 4,

  /**
   * 启用支持原拖拽对象灰显（透明度）效果，对文本内容拖拽不生效。用户拖起时原对象显示灰显效果，释放时原对象恢复原有效果。
   *   开启默认灰显效果后，不建议在拖拽开始后自行修改透明度，如果开发者在拖拽发起后自行修改应用透明度，则灰显效果将被覆盖，
   *   且在结束拖拽时无法正确恢复原始透明度效果。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  ENABLE_DRAG_ITEM_GRAY_EFFECT = 5,

  /**
   * 启用支持多选对象鼠标拖拽不聚拢效果，各拖拽图显示在其原始位置的相对位置，当满足多选的情况下且
   *   isMultiSelectionEnabled为true时该参数才生效。不聚拢效果优先级高于dragPreview。
   *   不支持二次拖拽、圆角和缩放设置。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  ENABLE_MULTI_TILE_EFFECT = 6,

  /**
   * 启用支持以拖拽预览图初始尺寸计算跟手点位置，长按浮起图和拖拽图不一致时使用。
   *   鼠标拖拽，设置DragPreviewMode.ENABLE_MULTI_TILE_EFFECT时不生效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamic
   */
  ENABLE_TOUCH_POINT_CALCULATION_BASED_ON_FINAL_PREVIEW = 7
}

/**
 * 当一个节点上同时设置长按浮起预览（参考bindContextMenu）与拖拽时，使用该字段设置长按浮起预览图与拖拽预览图过渡动效方式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 19 dynamic
 */
declare enum DraggingSizeChangeEffect {

  /**
   * 发起拖拽时直接从菜单预览图切换为最终尺寸的拖拽预览图。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamic
   */
  DEFAULT = 0,

  /**
   * 发起拖拽时，由菜单预览图直接切换为拖拽预览图，尺寸逐步从菜单预览图尺寸过渡到最终预览图尺寸，
   *   设置了DragPreviewMode中的DISABLE_SCALE枚举值时尺寸过渡不生效。这在长按浮起预览图与拖拽预览图相同时使用。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamic
   */
  SIZE_TRANSITION = 1,

  /**
   * 发起拖拽时，由菜单预览图逐步过渡切换为最终拖拽预览图，设置DragPreviewMode中的DISABLE_SCALE时尺寸过渡不生效。
   *   这常用于菜单预览图与拖拽预览图差异较大时使用，过渡效果包含内容透明度及尺寸变化。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamic
   */
  SIZE_CONTENT_TRANSITION = 2
}

/**
 * 菜单弹出的策略。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare enum MenuPolicy {
  /**
   * 按照底层默认逻辑决定是否弹出菜单。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  DEFAULT = 0,

  /**
   * 始终不弹出菜单。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  HIDE = 1,

  /**
   * 始终弹出菜单。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  SHOW = 2
}

/**
 * 图片组件modifier对象。
 *
 * @typedef { import('../api/arkui/ImageModifier').ImageModifier } ImageModifier
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare type ImageModifier = import('../api/arkui/ImageModifier').ImageModifier;

/**
 * SymbolGlyphModifier类型，用于设置自定义图标小符号。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform [since 20]
 * @atomicservice
 * @since 12 dynamic
 */
declare type SymbolGlyphModifier = import('../api/arkui/SymbolGlyphModifier').SymbolGlyphModifier;

/**
 * 设置拖拽过程中预览图处理模式、数量角标的显示、背板图样式及过渡效果。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform [since 18]
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare interface DragPreviewOptions {

  /**
   * 表示拖拽过程中背板图处理模式。
   *
   * 默认值：DragPreviewMode.AUTO
   *
   * 当组件同时设置DragPreviewMode.AUTO和其它枚举值时，以DragPreviewMode.AUTO为准，其它枚举值设置无效。
   *
   * @type { ?DragPreviewMode } [since 11 - 11]
   * @type { ?(DragPreviewMode | Array<DragPreviewMode>) } [since 12]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 18]
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  mode?: DragPreviewMode | Array<DragPreviewMode>;

  /**
   * 用于配置拖拽背板图的样式Modifier对象，可使用图片组件所支持的属性和样式来配置背板图样式（参考示例6），当前支持透明度，阴影，背景模糊度，圆角，材质效果。文本拖拽只支持默认效果，不支持通过modifier进行自定义。
   *
   * 1.透明度。
   *
   * 通过[opacity]{@link CommonMethod#opacity(value: number | Resource)}设置不透明度，不透明度的取值范围为0-1。设置0或不设置时采用背板图透明度的默认值0.95，设置1或
   * 异常值时不透明。
   *
   * 2.阴影。
   *
   * 通过[shadow]{@link CommonMethod#shadow(value: ShadowOptions | ShadowStyle)}设置阴影。
   *
   * 3.背景模糊度。
   *
   * 通过[backgroundEffect]{@link CommonMethod#backgroundEffect(options: BackgroundEffectOptions)}或
   * [backgroundBlurStyle]{@link CommonMethod#backgroundBlurStyle(value: BlurStyle, options?: BackgroundBlurStyleOptions)}
   * 设置背景模糊度，如果两者同时设置，以后设置的属性为准。
   *
   * 4.圆角。
   *
   * 通过[border]{@link CommonMethod#border}或
   * [borderRadius]{@link CommonMethod#borderRadius(value: Length | BorderRadiuses | LocalizedBorderRadiuses)}设置圆角，当同时在
   * mode和modifier中设置圆角，mode设置的圆角显示优先级低于modifier设置。
   *
   * 5.材质效果，从API版本26.0.0开始支持。
   *
   * 通过[systemMaterial]{@link CommonMethod#systemMaterial}设置系统材质效果。
   *
   * 默认值：空，拖拽背板不设置背板图样式。
   *
   * **说明：**
   *
   * 1.若节点已设置背景模糊或材质效果，直接用作拖拽预览会导致截图包含这些效果，与拖拽modifier属性冲突。建议使用
   * [dragPreview]{@link CommonMethod#dragPreview(value: CustomBuilder | DragItemInfo | string)}自定义不包含背景模糊和材质效果的预览。
   *
   * 2.[ImmersiveMaterial]{@link @ohos.arkui.uiMaterial:ImmersiveMaterial#immersivematerial}的
   * [colorInvert]{@link @ohos.arkui.uiMaterial:ImmersiveOptions#colorInvert}参数在拖拽中不生效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 18]
   * @atomicservice
   * @noninterop
   * @since 12 dynamic
   */
  modifier?: ImageModifier;

  /**
   * 控制数量角标是否显示，或强制设置显示的数量。当设置数量角标时取值范围为[0，2<sup>31</sup>-1]，超过取值范围时会按默认状态处理。当设置为浮点数时，只显示整数部分。
   *
   * **说明：**
   *
   * 在多选拖拽场景，需通过该接口设置拖拽对象的数量。
   *
   * 默认值：true。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 18]
   * @atomicservice
   * @since 12 dynamic
   */
  numberBadge?: boolean | number;

  /**
   * 用于选择长按浮起图与拖拽预览图过渡效果。
   *
   * 默认值：DraggingSizeChangeEffect.DEFAULT。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamic
   */
  sizeChangeEffect?: DraggingSizeChangeEffect;
}

/**
 * 设置拖拽过程中预览图浮起的交互模式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface DragInteractionOptions {

  /**
   * 表示拖拽过程中背板图是否支持多选聚拢效果。true表示支持多选聚拢效果，false表示不支持多选聚拢效果。该参数只在[Grid]{@link @global:Grid}和[List]{@link @global:List}组件中的
   * [GridItem]{@link @global:GridItem}组件和[ListItem]{@link @global:ListItem}组件生效。
   *
   * 当一个item组件设置为多选拖拽时，该组件的子组件不可拖拽。聚拢组件预览图设置的优先级为
   * [dragPreview]{@link CommonMethod#dragPreview(value: CustomBuilder | DragItemInfo | string)}中的string，dragPreview中的
   * PixelMap，组件自截图，不支持dragPreview中的Builder形式。
   *
   * 不支持组件绑定
   * [bindContextMenu]{@link CommonMethod#bindContextMenu(isShown: boolean, content: CustomBuilder, options?: ContextMenuOptions)}
   * 中参数存在isShown的模式。
   *
   * 默认值：false
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  isMultiSelectionEnabled?: boolean;

  /**
   * 表示是否启用长按浮起阶段组件自身的默认点按效果（缩小）。true表示启用默认点按效果，false表示不启用默认点按效果。
   *
   * 默认值：false
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  defaultAnimationBeforeLifting?: boolean;

  /**
   * 表示拖拽时是否启用震动。true表示启用震动，false表示不启用震动。仅在存在蒙层的预览（通过
   * [bindContextMenu]{@link CommonMethod#bindContextMenu(isShown: boolean, content: CustomBuilder, options?: ContextMenuOptions)}
   * ）场景生效。
   *
   * **注意：** 仅当应用具备 ohos.permission.VIBRATE 权限，且用户启用了触感反馈时才会生效。
   *
   * 默认值：false
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 26.0.0]
   * @atomicservice
   * @since 18 dynamic
   */
  enableHapticFeedback?: boolean;

  /**
   * 设置在拖拽至可滚动组件边缘时是否触发自动滚屏。true表示触发自动滚屏，false表示不触发自动滚屏。
   *
   * 默认值：true
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  enableEdgeAutoScroll?: boolean;

  /**
   * 表示长按拖拽时，是否禁用浮起效果。true表示禁用浮起效果，false表示不禁用浮起效果。
   *
   * 如果设置为true，当组件支持拖拽并同时设置
   * [bindContextMenu]{@link CommonMethod#bindContextMenu(content: CustomBuilder, responseType: ResponseType, options?: ContextMenuOptions)}
   * 时，仅弹出配置的自定义菜单预览。
   *
   * 默认值：false
   *
   * @default false
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  isLiftingDisabled?: boolean;
}

/**
 * 配置自定义拖拽过程中的预览图样式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 15 dynamic
 */
declare interface PreviewConfiguration {

  /**
   * 自定义配置的预览图是否仅用于浮起。
   * 
   * **说明：** 
   * 
   * 默认值为false。true表示自定义预览图仅用于浮起，false表示可用于浮起和拖拽。设置为true时，如果发起长按拖拽，浮起时的预览图为自定义配置的预览图，拖拽时的预览图不使用
   * [dragPreview]{@link CommonMethod#dragPreview(value: CustomBuilder | DragItemInfo | string)}属性，优先使用开发者在
   * [onDragStart]{@link CommonMethod#onDragStart}中返回的预览图，如果[onDragStart]{@link CommonMethod#onDragStart}中没有返回预览图则使用组件自截
   * 图。
   *
   * @default false
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  onlyForLifting?: boolean;

  /**
   * 组件预览builder是否在设置时加载。
   * 
   * 默认值为false。true表示组件预览builder在设置时加载，false表示组件预览builder不在设置时加载。
   *
   * @default false
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  delayCreating?: boolean;
}

/**
 * 前景智能取反色。基于灰度阈值区间决定反色取值，参见[invert]{@link CommonMethod#invert(value: number | InvertOptions)}中的详细机制说明。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare interface InvertOptions {

  /**
   * 背景颜色灰度值大于阈值区间时的取值。
   * 
   * 取值范围：[0, 1]。设置小于0的值时，按值为0处理。设置大于1的值时，按值为1处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  low: number;

  /**
   * 背景颜色灰度值小于阈值区间时的取值。
   * 
   * 取值范围：[0, 1]。设置小于0的值时，按值为0处理。设置大于1的值时，按值为1处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  high: number;

  /**
   * 灰度阈值。与thresholdRange配合使用，灰度阈值上下偏移thresholdRange构成阈值区间。    
   * 
   * 取值范围：[0, 1]
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  threshold: number;

  /**
   * 阈值范围。
   * 
   * 取值范围：[0, 1]。设置小于0的值时，按值为0处理；设置大于1的值时，按值为1处理。
   * 
   * **说明：**
   * 
   * 灰度阈值上下偏移thresholdRange构成阈值区间，背景颜色灰度值在区间内取值由high线性渐变到low。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  thresholdRange: number;
}

/**
 * 用于clipShape和maskShape接口的圆形形状。 继承自BaseShape。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 12 dynamic
 */
declare type CircleShape = import('../api/@ohos.arkui.shape').CircleShape;

/**
 * 用于clipShape和maskShape接口的椭圆形状。 继承自BaseShape。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 12 dynamic
 */
declare type EllipseShape = import('../api/@ohos.arkui.shape').EllipseShape;

/**
 * 用于clipShape和maskShape接口的路径形状，继承自CommonShapeMethod。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 12 dynamic
 */
declare type PathShape = import('../api/@ohos.arkui.shape').PathShape;

/**
 * 用于clipShape和maskShape接口的矩形形状。 继承自BaseShape。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 12 dynamic
 */
declare type RectShape = import('../api/@ohos.arkui.shape').RectShape;

/**
 * 导入AnimatableRectShape类型对象。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare type AnimatableRectShape = import('../api/@ohos.arkui.shape').AnimatableRectShape;

/**
* 定义可选类型，其值可以是undefined。
*
 * @unionmember { T } 表示泛型T所指定的类型。
 * @unionmember { undefined } 表示该类型声明的对象是undefined。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 12 dynamic
 */
declare type Optional<T> = T | undefined;

/**
 * 悬浮气泡弹窗信息。
 *
 * @unionmember { ResourceStr } 字符串类型，用于描述字符串入参可以使用的类型。
 * @unionmember { StyledString } 属性字符串。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 19 dynamic
 */
declare type TipsMessageType = ResourceStr | StyledString;

/**
 * 矩阵对象。支持通过链式调用translate、scale、rotate、skew等方法组合多种变换效果。
 * @typedef { import('../api/@ohos.matrix4').default.Matrix4Transit } Matrix4Transit
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 20 dynamic
 */
declare type Matrix4Transit = import('../api/@ohos.matrix4').default.Matrix4Transit;

/**
 * 系统材质对象基类。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @systemapi [since 23 - 24]
 * @publicapi [since 26.0.0]
 * @stagemodelonly
 * @crossplatform [since 26.0.0]
 * @form
 * @atomicservice [since 26.0.0]
 * @since 23 dynamic
 */
declare type SystemUiMaterial = import('../api/@ohos.arkui.uiMaterial').default.Material;

/**
 * 定义背景图选项。
 * 
 * > **说明：**
 * >
 * > 背景图片的同步加载可能会带来潜在性能问题，详情可见[Image](docroot://reference/apis-arkui/arkui-ts/ts-basic-components-image.md#image-1)中说明。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 18 dynamic
 */
interface BackgroundImageOptions {
  /**
   * 是否同步加载图片，默认是异步加载。同步加载时阻塞UI线程，不会显示占位图。
   * 
   * 默认值：false 
   * 
   * false：异步加载图片。
   * 
   * true：同步加载图片。
   *
   * @param { boolean } value
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  syncLoad?: boolean;
  /**
   * 设置背景图片的重复样式。默认值为ImageRepeat.NoRepeat。
   *
   * @param { ImageRepeat } value
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  repeat?: ImageRepeat;
}

/**
 * background配置选项。
 *
 * > **说明：**
 *
 * > Shape、RowSplit、ColumnSplit、SideBarContainer、Stepper、List、Grid、WaterFlow、Scroll、Refresh、Swiper、Tabs组件的clip属性默认值为true，子组件的背景扩展会被裁剪。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 20 dynamic
 */
declare interface BackgroundOptions {
  /**
   * 自定义背景与组件的对齐方式。该属性仅对CustomBuilder类型的背景生效，对ResourceColor类型的背景设置align属性无效。如果设置了ignoresLayoutSafeAreaEdges，则背景的布局区域为包含了
   * 扩展安全区的范围。
   * 
   * 默认值：Alignment.Center
   *
   * @default Alignment.Center [since 20]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  align?: Alignment;

  /**
   * 配置背景要扩展到的安全区，包括：状态栏，导航栏和[safeAreaPadding]{@link CommonMethod#safeAreaPadding}。设置该属性后，背景的对齐布局区域将包含扩展安全区的范围。
   * 
   * 默认值：
   * 
   * - CustomBuilder背景：[]，不扩展。
   * - ResourceColor背景：[LayoutSafeAreaEdge.ALL]，扩展至所有方向。
   *
   * @default The default value is LayoutSafeAreaEdge.ALL when background is ResourceColor, otherwise it is an empty
   *     array [].
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 20 dynamic
   */
  ignoresLayoutSafeAreaEdges?: Array<LayoutSafeAreaEdge>;
}

/**
 * CommonMethod.
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @since 7
 */
/**
 * CommonMethod.
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @form
 * @since 9
 */
/**
 * CommonMethod.
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform
 * @form
 * @since 10
 */
/**
 * CommonMethod.
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform
 * @form
 * @atomicservice
 * @since 11 dynamic
 */
declare class CommonMethod<T> {

  /**
   * constructor.
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @FaAndStageModel
   * @since 7
   */
  /**
   * constructor.
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @FaAndStageModel
   * @form
   * @since 9 dynamic
   */
  constructor();

  /**
   * 设置组件自身的宽度，缺省时使用子组件自身内容需要的宽度。若子组件的宽大于父组件的宽，则子组件会溢出显示在父组件外部。
   *
   * 从API version 10开始，该接口支持calc计算特性。
   *
   * >  **说明：**
   * >
   * > - 在[TextInput]{@link @global:TextInput}组件中，width设置auto表示自适应文本宽度。
   * >
   * > - 在[AlphabetIndexer]{@link @global:AlphabetIndexer}组件中，width设置auto表示自适应宽度最大索引项的宽度。
   * >
   * > - 在[Row]{@link @global:Row}、[Column]{@link @global:Column}、[RelativeContainer]{@link @global:RelativeContainer}组件中，width设置auto表示自适应子组件。
   *
   * @param { Length } value - 要设置的组件宽度。
   *     <br>单位：vp
   *     <br>设置百分比时，以父容器的宽度作为基础值。
   *     <br>异常值：参数为undefined时，属性设置不生效；其它异常值时，width属性恢复到不配置时的默认行为。
   * @returns { T } 返回当前组件对象，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  width(value: Length): T;

  /**
   * 设置组件自身的宽度或水平方向布局策略，缺省时使用子组件自身内容需要的宽度。若子组件的宽大于父组件的宽，则子组件会溢出显示在父组件外部。
   *
   * 从API version 15开始，当参数为Length类型时，该接口支持calc计算特性。
   *
   * @param { Length | LayoutPolicy } widthValue - 要设置的组件宽度或水平方向布局策略。
   *     <br>单位：vp
   *     <br>设置百分比时，以父容器的宽度作为基础值。
   * @returns { T } 返回当前组件对象，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 15 dynamic
   */
  width(widthValue: Length | LayoutPolicy): T;

  /**
   * 设置组件自身的高度，缺省时使用子组件自身内容需要的高度。若子组件的高大于父组件的高，
   * 则子组件会溢出显示在父组件外部。
   *
   * 从API version 10开始，该接口支持calc计算特性。
   *
   * >  **说明：**
   * >
   * >  在[Row]{@link @global:Row}、[Column]{@link @global:Column}、
   * > [RelativeContainer]{@link @global:RelativeContainer}组件中，width、height设置auto表示自适应子组件。
   *
   * @param { Length } value - 要设置的组件高度。<br/>
   *     单位：vp<br/>
   *     设置百分比时，以父容器的高度作为基础值。<br/>
   *     异常值：参数为undefined时，属性设置不生效；其它异常值时，height属性恢复到不配置时的默认行为。
   * @returns { T } 返回当前组件对象，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  height(value: Length): T;

  /**
   * 设置组件自身的高度或垂直方向布局策略，缺省时使用子组件自身内容需要的高度。若子组件的高大于父组件的高，则子组件会溢出显示在父组件外部。
   *
   * 从API version 15开始，当参数为Length类型时，该接口支持calc计算特性。
   *
   * @param { Length | LayoutPolicy } heightValue - 要设置的组件高度或垂直方向布局策略。
   *     <br>单位：vp
   *     <br>设置百分比时，以父容器的高度作为基础值。
   * @returns { T } 返回当前组件对象，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 15 dynamic
   */
  height(heightValue: Length | LayoutPolicy): T;

  /**
   * 设置组件的自定义绘制修改器。
   *
   * > **说明**
   * > 该接口不支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { DrawModifier | undefined } modifier - 自定义绘制修改器，其中定义了自定义绘制的逻辑。
   *     <br>默认值：undefined，未设置自定义绘制修改器时，组件使用原有默认绘制行为，不进行自定义绘制。
   *     <br>**说明：**
   *     <br>每个自定义绘制修改器只对当前绑定组件的[FrameNode]{@link @ohos.arkui.node:FrameNode}生效，对其子节点不生效。
   *     每个DrawModifier实例只能设置到一个组件上，禁止重复设置。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  drawModifier(modifier: DrawModifier | undefined): T;

  /**
   * 设置组件的自定义属性。
   *
   * API版本26.0.0之前，[自定义组件](docroot://ui/state-management/arkts-create-custom-components.md)不支持设置自定义属性。
   *
   * 从API版本26.0.0开始，自定义组件支持设置并读取自定义属性。
   *
   * @param { string } name - 自定义属性的名称。
   * @param { Optional<Object> } value - 自定义属性的值。
   * @returns { T } 当前控件
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  customProperty(name: string, value: Optional<Object>): T;

  /**
   * 控制组件扩展其安全区域，实现沉浸式效果。
   *
   * >  **说明：**
   * >
   * > - 设置expandSafeArea属性进行组件绘制扩展时，建议组件尺寸不要设置固定宽高（百分比除外）。若设置固定宽高或'auto'，则扩展安全区域的方向只支持向上（SafeAreaEdge.TOP）和向起始方向（SafeAreaEdge.START，LTR模式下表示左侧，RTL模式下表示右侧）扩展，且扩展后的组件尺寸保持不变。
   * >
   * > - 安全区域不会限制内部组件的布局和大小，不会裁剪内部组件。
   * >
   * > - 当父容器为滚动容器时，组件设置expandSafeArea属性后，自身不会延伸，但仍可触发其子节点中设置了expandSafeArea的延伸范围更新。
   * >
   * > - 设置expandSafeArea()时，不传参，走默认值处理；设置expandSafeArea([],[])时，相当于入参是空数组，此时expandSafeArea属性设置无效。
   * >
   * > - 组件设置expandSafeArea生效的条件为：
   * >   1. type为SafeAreaType.KEYBOARD时默认生效，表现为组件不避让键盘。<br/>
   *
   * >   2. 设置其他type时，仅当组件边界与安全区域重合，组件才能延伸到安全区域下。例如：设备顶部状态栏高度为100，组件在屏幕中的绝对位置需要为0 <= y <= 100。
   * >
   * > - 组件延伸到避让区时，在避让区的事件如点击事件等可能会被系统拦截，优先给状态栏等系统组件响应。
   * >
   * > - 滚动类容器内的组件不建议设置expandSafeArea属性。如果设置，需要按照组件嵌套关系，将当前节点到滚动类祖先容器间的所有直接节点设置expandSafeArea属性，否则expandSafeArea属性在滚动后可能会失效。写法参考示例7。
   * >
   * > - expandSafeArea属性仅作用于当前组件，不会向父组件或子组件传递，因此开发者需为所有相关组件单独配置该属性。
   * >
   * > - 同时设置expandSafeArea和position属性时，position属性会优先生效，expandSafeArea属性会后生效。对于未设置position、offset等绘制属性的组件，如果其边界未与避让区重叠，设置expandSafeArea属性将不生效，如弹窗和半模态组件。
   * >
   * > - 对于expandSafeArea属性无法生效的场景，若要将组件部署在避让区，需要手动调整组件的坐标。
   *
   * @param { Array<SafeAreaType> } types - 配置扩展安全区域的类型。默认值包含SafeAreaType.CUTOUT，但未添加Metadata配置项时，页面不避让挖孔，CUTOUT类型不生效。<br/>
   *     默认值：[SafeAreaType.SYSTEM, SafeAreaType.CUTOUT, SafeAreaType.KEYBOARD] <br/>
   *     非法值：按默认值处理。
   * @param { Array<SafeAreaEdge> } edges - 配置扩展安全区域的边缘，默认扩展至所有避让区域。<br/>
   *     默认值：[SafeAreaEdge.TOP, SafeAreaEdge.BOTTOM, SafeAreaEdge.START, SafeAreaEdge.END]。<br/>
   *     非法值：按默认值处理。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  expandSafeArea(types?: Array<SafeAreaType>, edges?: Array<SafeAreaEdge>): T;

  /**
   * 扩展组件布局时的安全区域，组件布局位置及大小可能改变，与expandSafeArea（仅扩展绘制区域，布局不变）机制不同。
   *
   * >  **说明：**
   * >
   * > 忽略布局安全区边缘的组件，如果其宽度或高度设置了[LayoutPolicy.matchParent]{@link LayoutPolicy.matchParent}，
   * > 其大小和位置都会改变，否则仅改变其位置。
   * >
   * > 依据safeAreaPadding累积功能，组件可扩展其安全区边缘到所有能感知的连续安全区域。
   * >
   * > 滚动类组件的子元素忽略布局安全区边缘时在滚动方向不考虑滚动组件自身及其父组件的安全区域，包括：List、ArcListItem、
   * > Grid、WaterFlow、Swiper和Tabs。
   * >
   * > 忽略布局安全区属性.ignoreLayoutSafeArea和忽略渲染安全区属性.expandSafeArea都设置时，.ignoreLayoutSafeArea先生效，
   * > .expandSafeArea在前者基础上再生效。
   *
   * @param { Array<LayoutSafeAreaType> } [types] - 扩展布局安全区域的类型。<br/>
   *     默认值：[LayoutSafeAreaType.SYSTEM]，扩展至系统安全区域，例如：状态栏、导航栏、
   *     挖孔区和组件级安全区（[safeAreaPadding()]{@link CommonMethod#safeAreaPadding}）。<br/>
   *     非法值：按默认值处理。
   * @param { Array<LayoutSafeAreaEdge> } [edges] - 扩展布局安全区域的边缘，并且支持镜像能力。<br/>
   *     默认值：[LayoutSafeAreaEdge.ALL]，扩展组件所有边缘。<br/>
   *     非法值：按默认值处理。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  ignoreLayoutSafeArea(types?: Array<LayoutSafeAreaType>, edges?: Array<LayoutSafeAreaEdge>): T;

  /**
   * 设置一个或多个触摸热区。调用[responseRegionList](#responseregionlist22)接口时，该接口不再生效。从API版本26.0.0开始，未主动设置时[Button]{@link @global:Button}、[Button模式的Toggle]{@link @global:Button模式的Toggle}、[Select]{@link @global:Select}、[Chip]{@link @ohos.arkui.advanced.Chip}和[ChipGroup]{@link @ohos.arkui.advanced.ChipGroup}组件的触摸热区默认最小高度从28vp变更为32vp。该变更仅影响触摸命中范围，不影响组件实际显示高度。
   *
   * @param { Array<Rectangle> | Rectangle } value - 触摸热区，包括位置和大小。<br>默认触摸热区为整个组件，默认值：<br>{<br>x：0,<br>y：0,<br>width：'100%',<br>height：'100%'<br>}<br>异常值：参数为undefined或null时，按默认值处理。
   * @returns { T } 返回当前组件，用于支持链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  responseRegion(value: Array<Rectangle> | Rectangle): T;

  /**
   * 设置一个或多个鼠标触摸热区。调用[responseRegionList](#responseregionlist22)接口时，该接口不再生效。
   *
   * @param { Array<Rectangle> | Rectangle } value - 鼠标触摸热区，包括位置和大小。<br/>默认触摸热区为整个组件，默认值：<br/>{<br/>x：0,<br/>y：0,<br/>
   *     width：'100%',<br/>height：'100%'<br/>}
   * @returns { T } 返回当前组件，用于支持链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  mouseResponseRegion(value: Array<Rectangle> | Rectangle): T;

  /**
   * 设置组件的触摸热区列表。调用该接口时，[responseRegion]{@link CommonMethod#responseRegion}与
   * [mouseResponseRegion]{@link CommonMethod#mouseResponseRegion}接口不再生效。
   *
   * @param { Array<ResponseRegion> } regions - 组件的触摸热区数组。<br>每个触摸热区均包括输入工具类型、位置和大小。<br>默认值：<br>[{<br>tool：ResponseRegionSupportedTool.ALL,<br>x：LengthMetrics.vp(0),<br>y：LengthMetrics.vp(0),<br>width：LengthMetrics.percent(1),<br>height：LengthMetrics.percent(1)<br>}]<br>异常值：参数为undefined或null时，按默认值处理。
   * @returns { T } 返回当前组件，用于支持链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 22 dynamic
   */
  responseRegionList(regions: Array<ResponseRegion>): T;

  /**
   * 设置组件自身的宽高尺寸。设置后会影响组件在父容器中的布局和显示大小。
   *
   * 从API version 10开始，该接口支持calc计算特性。
   *
   * @param { SizeOptions } value - 设置宽高尺寸。
   *     <br>异常值：参数为undefined时，属性设置不生效；其它异常值时，size属性恢复到不配置时的默认行为。
   *     <br>单位：vp
   * @returns { T } 返回当前组件对象，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  size(value: SizeOptions): T;

  /**
   * 设置约束尺寸，组件布局时进行尺寸范围限制。设置后组件的宽度和高度将被限制在指定的最小值和最大值范围内，constraintSize的优先级高于width和height属性。
   *
   * 从API version 10开始，该接口支持calc计算特性。
   *
   * @param { ConstraintSizeOptions } value - 设置约束尺寸。constraintSize的优先级高于
   *     [width]{@link CommonMethod#width(value: Length)}和[height]{@link CommonMethod#height(value: Length)}。取值结果参考
   *     constraintSize取值对width/height影响。
   *     <br>默认值：
   *     <br>{
   *     <br>minWidth: 0,
   *     <br>maxWidth: Infinity,
   *     <br>minHeight: 0,
   *     <br>maxHeight: Infinity
   *     <br>}
   *     <br>异常值：数值开头的字符串仅解析出数字部分，非数值开头的字符串解析为0；其它异常值时，constraintSize属性恢复到不配置时的默认行为。
   *     <br>单位：vp
   * @returns { T } 返回当前组件对象，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  constraintSize(value: ConstraintSizeOptions): T;

  /**
   * 设置当前组件的交互响应能力。
   *
   * > **说明：**
   * >
   * > 从API version 7开始支持，从API version 9开始废弃，建议使用[hitTestBehavior]{@link CommonMethod#hitTestBehavior}替代。
   *
   * @param { boolean } value - 设置当前组件是否可以响应点击事件、触摸事件等手指交互事件。
   *    默认值：true，可以响应交互事件。设置为false时，不可以响应交互事件。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @since 7 dynamiconly
   * @deprecated since 9
   * @useinstead hitTestBehavior
   */
  touchable(value: boolean): T;

  /**
   * 设置组件的触摸测试类型。如果组件不设置hitTestBehavior，其默认触摸测试类型为HitTestMode.Default。
   *
   * @param { HitTestMode } value - 设置当前组件的触摸测试模式。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 26.0.0]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  hitTestBehavior(value: HitTestMode): T;

  /**
   * 设置组件对Agent生成事件的输入管控级别。Agent生成的事件包括系统Agent生成的事件，以及具有ohos.permission.CONTROL_COMPONENT权限的应用注入的事件。该设置不影响用户生成的输入事件或其他注入事件。
   *
   * @param { AgentControlMode | undefined } value - Agent生成事件的输入管控级别。value为undefined时，表示不设置管控级别，组件对Agent生成事件的处理与未设置该属性时保持一致（默认允许Agent生成事件注入）。
   * @returns { T } 返回当前组件，可用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  agentControlMode(value: AgentControlMode | undefined): T;

  /**
   * 当前组件通过设置回调，可自定义触摸测试并控制触摸测试中的子节点行为。
   *
   * > **说明：**
   * >
   * > - 子节点信息数组中仅包含命名节点的信息，即开发者通过id属性设置了id的节点。
   * >
   * > - 从API version 20开始，该接口支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { function } event - 自定义触摸测试的回调函数，用于接收包含子节点触摸测试信息的数组value，
   * value中仅包含开发者通过id属性设置了id的命名节点的信息，并返回TouchResult以控制子节点的事件分发策略。
   * @returns { T } 返回当前组件，可用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  onChildTouchTest(event: (value: Array<TouchTestInfo>) => TouchResult): T;

  /**
   * 设置组件的布局权重，使组件在父容器（[Row]{@link @global:Row}/[Column]{@link @global:Column}/[Flex]{@link @global:Flex}）的主轴方向按照权重分配尺寸。适用于父容器尺寸确定、需要多个子组件
   * 按比例分配剩余空间的场景。
   *
   * @param { number | string } value - 父容器尺寸确定时，不设置layoutWeight属性或者layoutWeight属性生效值为0的子组件优先占位，这些子组件占位后在主轴留下的空间称为主轴剩余空
   *     间。设置了layoutWeight属性且layoutWeight属性生效值大于0的子组件会从主轴剩余空间中按照各自所设置的权重占比分配尺寸，分配时会忽略子组件本身的width/height设置，但保留minWidth/
   *     minHeight约束。
   *     <br>默认值：0
   *     <br>取值范围：[0, +∞)
   *     <br>超出范围时：传入小于0的值时，按0处理。
   *     <br>**说明：**
   *     <br>仅在[Row]{@link @global:Row}/[Column]{@link @global:Column}/[Flex]{@link @global:Flex}布局中生效。
   *     <br>可选值为大于等于0的数字，或者可以转换为数字的字符串（支持整数、小数格式）。
   *     <br>如果容器中有子组件设置了layoutWeight属性，且设置的属性值大于0，则所有子组件不会再基于[flexShrink]{@link CommonMethod#flexShrink}和
   *     [flexGrow]{@link CommonMethod#flexGrow}布局。
   * @returns { T } 返回当前组件对象，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  layoutWeight(value: number | string): T;

  /**
   * 对形成链的组件进行重新布局。仅当父组件为[RelativeContainer]{@link @global:RelativeContainer}时生效。
   *
   * > **说明：**
   * >
   * > 从API version 23开始，支持[attributeModifier]{@link CommonMethod#attributeModifier}动态设置属性方法。
   *
   * @param { ChainWeightOptions } chainWeight - 设置了chainWeight属性的组件与同一条链上的兄弟组件在水平或竖直方向的尺寸会按照设置的权重进行分配，分配时会忽略组件本身尺寸设置，按分配的权重自适应占满剩余空间。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 14 dynamic
   */
  chainWeight(chainWeight: ChainWeightOptions): T;

  /**
   * 设置组件的内边距属性。设置后会在组件内容和边框之间创建额外空间，影响组件内部内容的布局区域。
   *
   * 从API version 10开始，该接口支持calc计算特性。
   *
   * @param { Padding | Length } value - 设置组件的内边距。
   *     <br>参数为Length类型时，四个方向内边距同时生效。
   *     <br>默认值：0
   *     <br>单位：vp
   *     <br>padding设置百分比时，上下左右内边距均以父容器的width作为基础值。 [since 7 - 11]
   * @param { Padding | Length | LocalizedPadding } value - 设置组件的内边距。
   *     <br>参数为Length类型时，四个方向内边距同时生效。
   *     <br>默认值：0
   *     <br>单位：vp
   *     <br>padding设置百分比时，上下左右内边距均以父容器的width作为基础值。 [since 12]
   * @returns { T } 返回当前组件对象，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  padding(value: Padding | Length | LocalizedPadding): T;

  /**
   * 设置安全区边距属性。允许容器向自身添加组件级安全区域，供子组件延伸，支持
   * [attributeModifier]{@link CommonMethod#attributeModifier}动态设置属性方法。与padding不同，
   * safeAreaPadding用于设置组件级安全区域供子组件延伸使用，而padding用于设置组件内容区域的内边距，两者可同时设置、
   * 分别生效。
   *
   * > **说明：**
   * >
   * > 从API version 18开始，该接口支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * > **说明：**
   * >
   * > 当父辈和祖先容器设置了组件级安全区域时，子组件可以感知并利用该区域，
   * > 称该区域为累计安全区延伸（accumulatedSafeAreaExpand，下文简称SAE），表示子组件在四个方向上各可延伸的长度。
   * > 当祖辈与更上一级祖辈的safeAreaPadding相邻接（即未被margin、border、padding分隔）时，SAE将递归地向外累积，
   * > 直至不存在相邻的更外层safeAreaPadding或递归至页面容器外。系统级避让区域（如状态栏、导航条、挖孔区等，
   * > 详情参见安全区域中的说明）可视为页面容器特有的safeAreaPadding，同样参与该延伸范围的计算。
   * >
   * > 通过与其他属性配合使用，可对上述计算得到的组件级安全区区域加以利用。例如，对子组件设置
   * > [ignoreLayoutSafeArea]{@link CommonMethod#ignoreLayoutSafeArea}属性，即可利用SAE延伸组件的布局范围。
   *
   * @param { Padding | LengthMetrics | LocalizedPadding } paddingValue - 设置组件的安全区边距，
   *     用于在组件内部创建组件级安全区域供子组件延伸使用。<br/>
   *     默认值：0 <br/>
   *     单位：vp<br/>
   *     paddingValue设置百分比时，上下左右内边距均以父容器的width作为基础值。
   * @returns { T } 返回当前组件对象，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 14 dynamic
   */
  safeAreaPadding(paddingValue: Padding | LengthMetrics | LocalizedPadding): T;

  /**
   * 在组件的一个或多个边缘放置自定义内容，并按其实际占用为主体内容留出组件级安全区域。
   *
   * 适用于边缘工具栏、操作区或占位内容。再次调用时整体替换四边配置，未提供的边不保留旧内容。
   * 未提供的边指本次options中省略对应属性的边。
   *
   * 基本用法参见示例1，与滚动容器组合使用参见示例4。多边内容的布局与重叠说明参见
   * [SafeAreaInsetOptions]{@link SafeAreaInsetOptions}。
   *
   * 内容从宿主普通padding的内边界附着；同宿主同物理边的有效安全区取已有
   * [safeAreaPadding]{@link CommonMethod#safeAreaPadding}与边缘内容占用的较大值，不将两者相加。
   * 跨祖先和系统安全区沿用既有[safeAreaPadding]{@link CommonMethod#safeAreaPadding}的累计规则。
   *
   * 组件采用自适应尺寸时，top、bottom对应的有效组件级安全区域计入高度，start、end对应的有效组件级安全区域计入宽度。
   * 自适应高度的计算参见示例5。
   *
   * @param { SafeAreaInsetOptions } [options] - 四边完整配置。默认值：undefined，重置四边。传入null、
   *     非对象或没有有效边的对象时也重置四边。单边结构或content非法、构建结果为空时只清除该边；spacing非法时回退为0vp，
   *     alignment非法时回退为SafeAreaInsetAlignment.CENTER，两者均不清除该边的有效内容。
   * @returns { T } 当前组件。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  safeAreaInset(options?: SafeAreaInsetOptions): T;

  /**
   * 设置组件的外边距属性。在计算位置时外边距视为组件大小的一部分，从而影响组件位置。
   *
   * 从API version 10开始，该接口支持calc计算特性。
   *
   * @param { Margin | Length } value - 设置组件的外边距。
   *     <br>参数为Length类型时，四个方向外边距同时生效。
   *     <br>默认值：0
   *     <br>单位：vp
   *     <br>margin设置百分比时，上下左右外边距均以父容器的width作为基础值。在[Row]{@link @global:Row}、[Column]{@link @global:Column}、[Flex]{@link @global:Flex}交叉轴上布
   *     局时，子组件在交叉轴方向占用的空间包含子组件本身尺寸和margin值。
   *     <br>例如Column容器宽100，其中子组件宽50，margin left为10，right为20，子组件宽度与左右margin之和为50+10+20=80，小于容器宽度100，子组件在交叉轴方向居中对齐，此时水平方向
   *     左侧和右侧各有(100-80)/2=10的空白区域。 [since 7 - 11]
   * @param { Margin | Length | LocalizedMargin } value - 设置组件的外边距。
   *     <br>参数为Length类型时，四个方向外边距同时生效。
   *     <br>默认值：0
   *     <br>单位：vp
   *     <br>margin设置百分比时，上下左右外边距均以父容器的width作为基础值。在[Row]{@link @global:Row}、[Column]{@link @global:Column}、[Flex]{@link @global:Flex}交叉轴上布
   *     局时，子组件在交叉轴方向占用的空间包含子组件本身尺寸和margin值。
   *     <br>例如Column容器宽100，其中子组件宽50，margin left为10，right为20，子组件宽度与左右margin之和为50+10+20=80，小于容器宽度100，子组件在交叉轴方向居中对齐，此时水平方向
   *     左侧和右侧各有(100-80)/2=10的空白区域。 [since 12]
   * @returns { T } 返回当前组件对象，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  margin(value: Margin | Length | LocalizedMargin): T;

  /**
   * 设置组件背景。从API version 20开始，content参数新增了对[ResourceColor]{@link ResourceColor}类型的支持，并新增了背景向父组件的安全区扩展的能力。当仅需设置背景色且不需要安全区
   * 扩展时，推荐使用[backgroundColor]{@link CommonMethod#backgroundColor(value: ResourceColor)}；当需要背景色同时扩展到安全区时，可使用background(
   * content: ResourceColor)配合ignoresLayoutSafeAreaEdges属性。
   * 
   * > **说明：**
   * >
   * > - 不支持[onAppear]{@link CommonMethod#onAppear}和[onDisAppear]{@link CommonMethod#onDisAppear}等和节点挂载/卸载相关的事件。
   * >
   * > - 从API version 20开始，该接口仅当content的入参类型为ResourceColor时支持在[attributeModifier]{@link CommonMethod#attributeModifier}中
   * > 调用。
   *
   * @param { CustomBuilder } builder - Custom background. [since 10 - 19]
   * @param { object } options - 设置自定义背景选项。
   *     <br>**说明：**
   *     <br>API version 20之前，options: 
   *     <br>{
   *     <br>align?: [Alignment]{@link Alignment}
   *     <br>} [since 10 - 19]
   * @param { CustomBuilder | ResourceColor } content - 设置背景内容，支持CustomBuilder类型的自定义构建背景和ResourceColor类型的颜色背景。 [since 20]
   * @param { BackgroundOptions } [options] - 设置自定义背景选项。
   *     <br>**说明：**
   *     <br>API version 20之前，options: 
   *     <br>{
   *     <br>align?: [Alignment]{@link Alignment}
   *     <br>} [since 20]
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  background(content: CustomBuilder | ResourceColor, options?: BackgroundOptions): T;

  /**
   * 设置组件背景色。
   * 
   * > **说明：**
   * >
   * > 同时设置background、backgroundColor、backgroundImage时，三者叠加显示规则如下：若background为ResourceColor类型，或设置
   * > ignoresLayoutSafeAreaEdges属性，则background位于最底层；其他情况下，background位于最上层。
   *
   * @param { ResourceColor } value - 设置组件的背景色。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  backgroundColor(value: ResourceColor): T;

  /**
   * 设置组件背景色。与[backgroundColor]{@link CommonMethod#backgroundColor(value: ResourceColor)}相比，color参数新增了对undefined类型的支持。
   *
   * @param { Optional<ResourceColor> } color - 设置组件的背景色。
   *     <br>当color的值为undefined时，恢复为默认透明的背景色。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  backgroundColor(color: Optional<ResourceColor>): T;

  /**
   * 设置组件背景色。与[backgroundColor]{@link CommonMethod#backgroundColor(color: Optional<ResourceColor>)}相比，color参数新增了对
   * [ColorMetrics]{@link @ohos.arkui.node:ColorMetrics}类型的支持。
   * 
   * > **说明：**
   * >
   * > 当通过
   * > [backgroundBlurStyle]{@link CommonMethod#backgroundBlurStyle(value: BlurStyle, options?: BackgroundBlurStyleOptions)}
   * > 中的inactiveColor指定背景色时，不建议再通过backgroundColor设置背景色。
   *
   * @param { Optional<ResourceColor | ColorMetrics> } color - 设置组件的背景色。
   *     <br>当color的值为undefined时，恢复为默认透明的背景色。
   *     <br>当需要设置P3广色域背景色时，需使用ColorMetrics类型参数。
   *     <br>**说明：**
   *     <br>当使用ColorMetrics设置P3色域颜色时，需先通过setColorSpace接口将当前窗口设置为广色域，否则P3色域颜色无法正确显示。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 20 dynamic
   */
  backgroundColor(color: Optional<ResourceColor | ColorMetrics>): T;

  /**
   * 指定当前组件在指定方向上的像素取整对齐方式，使用后组件边界坐标将按指定策略取整，
   * 从而避免因浮点数绘制产生的视觉异常（如1px缝隙、组件重叠、分割线消失）。从API version 12开始，
   * 某方向不设置时默认在该方向进行四舍五入取整。
   * > **说明：**
   * >
   * > - 在API version 11，本接口采用半像素对齐方式（即0\~0.25取0，0.25\~0.75取0.5，0.75\~1.0取1）。
   * > 该方式通过保留0.5像素值来减少连续取整可能带来的累积误差。从API version 12开始，
   * > 未设置取整策略的方向默认采用四舍五入的取整方式，
   * > 并支持通过PixelRoundCalcPolicy.NO_FORCE_ROUND关闭指定方向的像素取整。
   * >
   * > - 从API version 12开始，该接口支持在attributeModifier中调用。
   * 正常计算时，上下方向与组件高度相对应。在从左到右的布局中，start对应左方向、end对应右方向；在镜像布局（从右到左）
   * 中则相反。左右方向与组件宽度相对应。为方便描述将两组方向称为左上和右下。
   * - 计算当前组件左上角坐标： 左上角相对于父容器偏移量。
   * - 计算当前组件右下角坐标： 左上角相对于父容器偏移量 + 组件自身尺寸。
   * - 重新计算当前组件尺寸： 右下角坐标取整 - 左上角坐标取整（API version 11采用半像素对齐方式，
   * API version 12采用四舍五入方式）。
   *
   * @param { PixelRoundPolicy } value - 当前组件边界的取整策略。[PixelRoundPolicy]{@link PixelRoundPolicy}包含start、
   *     top、end、bottom四个可选属性，分别对应组件前部、上部、尾部、底部边界。
   *     每个属性可设置[PixelRoundCalcPolicy]{@link PixelRoundCalcPolicy}枚举值。设置
   *     [PixelRoundCalcPolicy]{@link PixelRoundCalcPolicy}.NO_FORCE_ROUND可关闭对应方向上的像素取整，
   *     未设置的属性默认按四舍五入规则取整。<br/>
   *     **说明：**<br/>
   *     该属性用于因浮点数绘制产生视觉异常的场景。从API version 12开始，采用四舍五入的取整方式；
   *     API version 11为半像素对齐方式。取整结果不仅和组件的宽高有关，也与组件的位置有关。即使设置的组件宽高相同，
   *     由于以浮点数描述的组件位置不同，舍入后组件的最终宽高也可能不同。
   * @returns { T } 返回当前组件，支持链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 11 dynamic
   */
  pixelRound(value: PixelRoundPolicy): T;

  /**
   * 设置组件的背景图片，支持网络图片、本地图片、Base64和PixelMap资源。
   *
   * @param { ResourceStr } src - 图片地址。API version 22及之前版本，支持网络图片资源地址、本地图片资源地址、Base64和PixelMap资源，不支持svg图片，以及gif和webp等类型的
   *     动图。 从API version 23开始，新增支持webp和gif类型的动图，显示动图第一帧，不支持其他类型的动图。 [since 7 - 11]
   * @param { ImageRepeat } repeat - 设置背景图片的重复样式，默认不重复。设置合法的
   *     [backgroundImageResizable]{@link CommonMethod#backgroundImageResizable}时，该参数设置不生效。当设置的背景图片为透明底色图片，且同时设置了
   *     backgroundColor时，二者叠加显示，背景色在最底部。
   * @param { ResourceStr | PixelMap } src - 图片地址。API version 22及之前版本，支持网络图片资源地址、本地图片资源地址、Base64和PixelMap资源，不支持svg图片，以及
   *     gif和webp等类型的动图。 从API version 23开始，新增支持webp和gif类型的动图，显示动图第一帧，不支持其他类型的动图。 [since 12]
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  backgroundImage(src: ResourceStr | PixelMap, repeat?: ImageRepeat): T;

  /**
   * 设置组件的背景图片。与[backgroundImage]{@link CommonMethod#backgroundImage(src: ResourceStr | PixelMap, repeat?: ImageRepeat)}
   * 相比，增加了设置图片同步或异步加载方式的能力。
   * 
   * > **说明：**
   * >
   * > 该接口不支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { ResourceStr | PixelMap } src - 图片地址。API version 22及之前版本，支持网络图片资源地址、本地图片资源地址、Base64和PixelMap资源，不支持svg图片，以及
   *     gif和webp等类型的动图。 从API version 23开始，新增支持webp和gif类型的动图，显示动图第一帧，不支持其他类型的动图。
   * @param { BackgroundImageOptions } options - 设置背景图片选项，用于配置图片的同步或异步加载方式等参数。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  backgroundImage(src: ResourceStr | PixelMap, options?: BackgroundImageOptions): T;

  /**
   * 设置组件背景图片的宽度和高度。当未设置backgroundImageSize时，默认组件背景图片宽高效果为[ImageSize.Auto]{@link ImageSize}。
   *
   * @param { SizeOptions | ImageSize } value - 设置背景图片的高度和宽度。默认保持原图的比例不变。
   *     <br>width和height取值范围： [0, +∞)
   *     <br>ImageSize用于控制图片缩放显示模式，如保持比例、填充边界等。
   *     <br>**说明：** 
   *     <br>width和height均设置为小于或等于0的值时，按值为0显示。当width和height中只有一个值未设置或者设置为小于等于0的值时，另一个会根据图片原始宽高比进行调整。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  backgroundImageSize(value: SizeOptions | ImageSize): T;

  /**
   * 设置背景图片的位置。当未设置backgroundImagePosition时，组件默认背景图片位置为当前组件左上角。
   *
   * @param { Position | Alignment } value - 设置背景图片在组件中显示位置，即相对于组件左上角的坐标。
   *     <br> x和y值设置百分比时，偏移量是相对组件自身宽高计算的。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  backgroundImagePosition(value: Position | Alignment): T;

  /**
   * 为当前组件提供一种背景材质模糊能力，通过枚举值的方式封装了不同的模糊半径、蒙版颜色、蒙版透明度、饱和度、亮度。
   * 
   * > **说明：**
   * >
   * > backgroundBlurStyle、[backdropBlur]{@link CommonMethod#backdropBlur(value: number, options?: BlurOptions)}和
   * > [backgroundEffect]{@link CommonMethod#backgroundEffect(options: BackgroundEffectOptions)}均为背景模糊接口，提供不同级别的模糊自定义能力：
   * > backgroundBlurStyle通过枚举值快速设置预定义模糊样式；backdropBlur支持自定义模糊半径和灰阶参数；backgroundEffect支持自定义模糊半径、亮度、饱和度和颜色等更多参数。同一组件上同时设置
   * > 多个背景模糊接口时，仅最后一个设置的接口生效，之前的模糊效果会被覆盖。
   * >
   * > - 当通过backgroundBlurStyle中的inactiveColor指定背景色时，不建议再通过backgroundColor设置背景色。
   *
   * @param { BlurStyle } value - 背景模糊样式。模糊样式中封装了模糊半径、蒙版颜色、蒙版透明度、饱和度、亮度五个参数。
   * @param { BackgroundBlurStyleOptions } options - 背景模糊选项，用于配置模糊激活策略和不生效时的背景色。不传入时使用默认激活策略
   *     [BlurStyleActivePolicy]{@link BlurStyleActivePolicy}.ALWAYS_ACTIVE。
   *     <br>该参数在ArkTS卡片中，暂不支持使用。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  backgroundBlurStyle(value: BlurStyle, options?: BackgroundBlurStyleOptions): T;

  /**
   * 为当前组件提供一种背景材质模糊能力，通过枚举值的方式封装了不同的模糊半径、蒙版颜色、蒙版透明度、饱和度、亮度。与
   * [backgroundBlurStyle<sup>9+</sup>]{@link CommonMethod#backgroundBlurStyle(value: BlurStyle, options?: BackgroundBlurStyleOptions)}
   * 相比，style参数新增了对undefined类型的支持。
   *
   * @param { Optional<BlurStyle> } style - 背景模糊样式。模糊样式中封装了模糊半径、蒙版颜色、蒙版透明度、饱和度、亮度五个参数。
   *     <br>当style的值为undefined时，恢复为默认关闭模糊的背景。
   * @param { BackgroundBlurStyleOptions } [options] - 背景模糊选项。用于配置模糊激活策略和不生效时的背景色。不传入时使用默认激活策略
   *     [BlurStyleActivePolicy]{@link BlurStyleActivePolicy}.ALWAYS_ACTIVE。
   *     <br>该参数在ArkTS卡片中，暂不支持使用。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  backgroundBlurStyle(style: Optional<BlurStyle>, options?: BackgroundBlurStyleOptions): T;

  /**
   * 为当前组件提供一种背景材质模糊能力，通过枚举值的方式封装了不同的模糊半径、蒙版颜色、蒙版透明度、饱和度、亮度。与
   * [backgroundBlurStyle<sup>18+</sup>]{@link CommonMethod#backgroundBlurStyle(style: Optional<BlurStyle>, options?: BackgroundBlurStyleOptions)}
   * 相比，新增了sysOptions参数，即支持系统自适应调节参数。
   *
   * @param { Optional<BlurStyle> } style - 背景模糊样式。模糊样式中封装了模糊半径、蒙版颜色、蒙版透明度、饱和度、亮度五个参数。
   *     <br>当style的值为undefined时，恢复为默认关闭模糊的背景。
   * @param { BackgroundBlurStyleOptions } [options] - 背景模糊选项。用于配置模糊激活策略和不生效时的背景色。不传入时使用默认激活策略
   *     [BlurStyleActivePolicy]{@link BlurStyleActivePolicy}.ALWAYS_ACTIVE。
   *     <br>该参数在ArkTS卡片中，暂不支持使用。
   * @param { SystemAdaptiveOptions } [sysOptions] - 系统自适应调节参数。
   *     <br>默认值：{ disableSystemAdaptation: false }
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 19 dynamic
   */
  backgroundBlurStyle(style: Optional<BlurStyle>, options?: BackgroundBlurStyleOptions, sysOptions?: SystemAdaptiveOptions): T;

  /**
   * 设置组件背景属性，以实时渲染方式处理，包括背景模糊半径、亮度、饱和度和颜色等参数。
   * 
   * > **说明：**
   * >
   * > backgroundEffect为实时接口，每帧对模糊效果执行实时渲染，性能负载较大。当组件背景模糊效果无需变动时，推荐采用静态模糊接口
   * > [blur]{@link @ohos.effectKit:effectKit.Filter.blur(radius: double)}实现模糊效果。
   *
   * @param { BackgroundEffectOptions } options - 设置组件背景属性包括：背景模糊半径、亮度、饱和度和颜色等参数。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  backgroundEffect(options: BackgroundEffectOptions): T;

  /**
   * 设置组件背景属性，包括背景模糊半径、亮度、饱和度和颜色等参数。与
   * [backgroundEffect<sup>11+</sup>]{@link CommonMethod#backgroundEffect(options: BackgroundEffectOptions)}相比，options参数
   * 新增了对undefined类型的支持。
   *
   * @param { Optional<BackgroundEffectOptions> } options - 设置组件背景属性包括：背景模糊半径、亮度、饱和度和颜色等参数。
   *     <br>当options的值为undefined时，恢复为无效果的背景。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  backgroundEffect(options: Optional<BackgroundEffectOptions>): T;

  /**
   * 设置组件背景属性，包括背景模糊半径、亮度、饱和度和颜色等参数。与
   * [backgroundEffect<sup>18+</sup>]{@link CommonMethod#backgroundEffect(options: Optional<BackgroundEffectOptions>)}相
   * 比，新增了sysOptions参数，即支持系统自适应调节参数。
   * 
   * > **说明：**
   * >
   * > backgroundEffect为实时接口，每帧对模糊效果执行实时渲染，性能负载较大。当组件背景模糊效果无需变动时，推荐采用静态模糊接口
   * > [blur]{@link @ohos.effectKit:effectKit.Filter.blur(radius: double)}实现模糊效果。最佳实践请参考：
   * > [图像模糊动效优化-使用场景](https://developer.huawei.com/consumer/cn/doc/best-practices/bpta-fuzzy-scene-performance-optimization#section4945532519)。
   *
   * @param { Optional<BackgroundEffectOptions> } options - 设置组件背景属性包括：背景模糊半径、亮度、饱和度和颜色等参数。
   *     <br>当options的值为undefined时，恢复为无效果的背景。
   * @param { SystemAdaptiveOptions } [ sysOptions ] - 系统自适应调节参数。
   *     <br>默认值：{ disableSystemAdaptation: false }
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamic
   */
  backgroundEffect(options: Optional<BackgroundEffectOptions>, sysOptions?: SystemAdaptiveOptions): T;

  /**
   * 设置背景图片在拉伸时的可分区拉伸图像选项，即定义图片中可拉伸区域与固定不变的区域，实现类似9-patch的切片拉伸效果。
   * 
   * 设置合法的ResizableOptions时，
   * [backgroundImage]{@link CommonMethod#backgroundImage(src: ResourceStr | PixelMap, repeat?: ImageRepeat)}属性中的repeat参
   * 数设置不生效。
   * 
   * 当设置top+bottom大于原图的高或者left+right大于原图的宽时，ResizableOptions属性设置不生效。
   *
   * @param { ResizableOptions } value - 图像拉伸时可调整大小的图像选项。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  backgroundImageResizable(value: ResizableOptions): T;

  /**
   * 设置组件的前景模糊效果。仅在组件范围内生效，与backgroundEffect、blur等接口连用时超出组件范围的效果无法生效。
   *
   * @param { ForegroundEffectOptions } options - 设置组件前景效果，包括：模糊半径。效果仅在组件范围内生效，与backgroundEffect、blur等接口连用时超出组件范围的效果无法生
   *     效。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  foregroundEffect(options: ForegroundEffectOptions): T;


  /**
   * 设置非滤镜视觉效果，如点光源等。具体可添加的效果参见VisualEffect的方法说明。
   * 
   * > **说明：**
   * >
   * > 从API version 20开始，该接口支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { VisualEffect } effect - 非滤镜视觉效果，如点光源等非滤镜效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  visualEffect(effect: VisualEffect): T;

  /**
   * 设置背景滤镜视觉效果，作用于组件背景层。各滤镜的绘制顺序参见[materialFilter]{@link CommonMethod#materialFilter}。
   * 
   * > **说明：**
   * >
   * > 从API version 20开始，该接口支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { Filter } filter - 背景滤镜视觉效果，如模糊、像素扩展等滤镜效果。该滤镜绘制晚于materialFilter，位于materialFilter上层。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  backgroundFilter(filter: Filter): T;

  /**
   * 设置前景滤镜（内容）视觉效果，如模糊、像素扩展等。多个滤镜同时设置在同一组件上时，前景滤镜的绘制位于所有其他滤镜之上。绘制顺序从底到顶为：materialFilter → backgroundFilter → 
   * compositingFilter → foregroundFilter。
   * 
   * > **说明：**
   * >
   * > 从API version 20开始，该接口支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { Filter } filter - 前景滤镜（内容）视觉效果，如模糊、像素扩展等滤镜效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  foregroundFilter(filter: Filter): T;

  /**
   * 设置合成滤镜视觉效果，如模糊、像素扩展等。合成滤镜用于对组件前景与背景合成后的整体图像应用滤镜效果。多个滤镜同时设置在同一组件上时，合成滤镜的绘制位于背景滤镜之上、前景滤镜之下。绘制顺序从底到顶为：materialFilter →
   * backgroundFilter → compositingFilter → foregroundFilter。
   * 
   * > **说明：**
   * >
   * > 从API version 20开始，该接口支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { Filter } filter - 合成滤镜视觉效果，如模糊、像素扩展等滤镜效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  compositingFilter(filter: Filter): T;

  /**
   * 设置系统材质滤镜视觉效果，系统材质为系统预定义的材质样式。系统材质滤镜的绘制早于[backgroundFilter]{@link CommonMethod#backgroundFilter}绘制，即位于
   * backgroundFilter的更底层。绘制顺序从底到顶为：materialFilter → backgroundFilter → compositingFilter → foregroundFilter。
   * 
   * > **说明：**
   * >
   * > 该接口支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { Filter | undefined } filter - 系统材质滤镜视觉效果。该滤镜绘制早于backgroundFilter，位于backgroundFilter更底层。设置为undefined时恢复为无系统
   *     材质滤镜效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  materialFilter(filter: Filter | undefined): T;

  /**
   * 为当前组件提供内容模糊能力。
   * 
   * > **说明：**
   * >
   * > 从API version 18开始，该接口支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { BlurStyle } value - 内容模糊样式。
   * @param { ForegroundBlurStyleOptions } options - 内容模糊选项。不传入时使用系统默认模糊效果配置，默认值请参考
   *     [ForegroundBlurStyleOptions]{@link ForegroundBlurStyleOptions}。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  foregroundBlurStyle(value: BlurStyle, options?: ForegroundBlurStyleOptions): T;

  /**
   * 为当前组件提供内容模糊能力。与
   * [foregroundBlurStyle]{@link CommonMethod#foregroundBlurStyle(value: BlurStyle, options?: ForegroundBlurStyleOptions)}
   * 相比，style参数新增了对undefined类型的支持。
   *
   * @param { Optional<BlurStyle> } style - 内容模糊样式。
   *     <br>当style的值为undefined时，恢复为无模糊的内容，此时options参数不生效。
   * @param { ForegroundBlurStyleOptions } [options] - 内容模糊选项。不传入时使用系统默认模糊效果配置，默认值请参考
   *     [ForegroundBlurStyleOptions]{@link ForegroundBlurStyleOptions}。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  foregroundBlurStyle(style: Optional<BlurStyle>, options?: ForegroundBlurStyleOptions): T;

  /**
   * 为当前组件提供内容模糊能力。与
   * [foregroundBlurStyle<sup>18+</sup>]{@link CommonMethod#foregroundBlurStyle(style: Optional<BlurStyle>, options?: ForegroundBlurStyleOptions)}
   * 相比，新增了sysOptions参数，即支持系统自适应调节参数，系统可根据设备性能或显示策略等条件自动调节前景模糊的渲染效果。
   * 
   * > **说明：**
   * >
   * > foregroundBlurStyle接口为实时模糊接口，每帧执行实时渲染，性能负载高于静态模糊接口。当模糊内容与模糊半径均无需变动时，推荐采用静态模糊接口
   * > [blur]{@link @ohos.effectKit:effectKit.Filter.blur(radius: double)}。最佳实践请参考：
   * > [图像模糊动效优化-使用场景](https://developer.huawei.com/consumer/cn/doc/best-practices/bpta-fuzzy-scene-performance-optimization#section4945532519)。
   *
   * @param { Optional<BlurStyle> } style - 内容模糊样式。
   *     <br>当style的值为undefined时，恢复为无模糊的内容。
   * @param { ForegroundBlurStyleOptions } [options] - 内容模糊选项。不传入时使用系统默认模糊效果配置，默认值请参考
   *     [ForegroundBlurStyleOptions](docroot://reference/apis-arkui/arkui-ts/ts-universal-attributes-foreground-blur-style.md#foregroundblurstyleoptions对象说明)。
   * @param { SystemAdaptiveOptions } [sysOptions] - 系统自适应调节参数，用于控制是否启用系统对模糊效果的自适应调整。
   *     <br>默认值：{ disableSystemAdaptation: false }
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamic
   */
  foregroundBlurStyle(style: Optional<BlurStyle>, options?: ForegroundBlurStyleOptions, sysOptions?: SystemAdaptiveOptions): T;

  /**
   * 设置组件的不透明度。
   *
   * @param { number | Resource } value - 元素的不透明度，取值范围：[0, 1]（百分比），设置小于0的值时，则取值为0，设置大于1的值时，则取值为1，1表示完全不透明，0表示完全透明，达到隐藏组件
   *     的效果，但是在布局中占位。 
   *     <br> 默认值：1，未设置该属性时组件呈现完全不透明状态 
   *     <br>**说明：** 
   *     <br> 子组件会继承父组件的不透明度，并与自身的不透明度属性叠加。如：父组件不透明度为0.1，子组件设置不透明度为0.8，则子组件实际不透明度为0.1*0.8=0.08。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  opacity(value: number | Resource): T;

  /**
   * 设置组件的不透明度。与[opacity]{@link CommonMethod#opacity(value: number | Resource)}相比，opacity参数新增了对undefined类型的支持。
   *
   * @param { Optional<number | Resource> } opacity - 元素的不透明度，取值范围：[0, 1]（百分比），设置小于0的值时，则取值为0，设置大于1的值时，则取值为1，1表示完全不透明，0表
   *     示完全透明，达到隐藏组件的效果，但是在布局中占位。 
   *     <br> 默认值：1，未设置该属性时组件呈现完全不透明状态 
   *     <br>**说明：** 
   *     <br> 子组件会继承父组件的不透明度，并与自身的不透明度属性叠加。如：父组件不透明度为0.1，子组件设置不透明度为0.8，则子组件实际不透明度为0.1*0.8=0.08。
   *     <br>当opacity的值为undefined时，恢复为默认不透明度为1的状态，此时该默认值仍会与父组件不透明度按继承规则叠加计算，即子组件实际不透明度等于父组件不透明度。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  opacity(opacity: Optional<number | Resource>): T;

  /**
   * 是否绘制组件的双面。
   *
   * @param { Optional<boolean> } value - 是否绘制组件的双面。
   *     <br>设置为true表示组件的正面和背面都是可见的。
   *     <br>设置为false表示组件的正面是可见的，旋转时组件的背面是不可见的。
   *     <br>设置为undefined时效果和设置为true时保持一致，默认开启双面绘制。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  doubleSided(value: Optional<boolean>): T;

  /**
   * 设置边框样式。
   *
   * >  **说明：**
   * >
   * >  color、radius缺省时，为了保证[borderColor]{@link CommonMethod#borderColor}、[borderRadius]{@link
   * CommonMethod#borderradius}生效，需要将[borderColor]{@link CommonMethod#bordercolor}、[borderRadius]{@link
   * CommonMethod#borderradius}设置在[border]{@link CommonMethod#border}后。
   *
   * @param { BorderOptions } value - <br>统一边框样式设置接口。<br/>**说明：** <br/>边框宽度默认值为0，即不显示边框。<br/>从API version
   *     9开始，父节点的border显示在子节点内容之上。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  border(value: BorderOptions): T;

  /**
   * 设置元素的边框线条样式。
   *
   * @param { BorderStyle | EdgeStyles } value - 设置元素的边框样式。<br>默认值：BorderStyle.Solid
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  borderStyle(value: BorderStyle | EdgeStyles): T;

  /**
   * 设置边框的宽度。
   *
   * @param { Length } value - 设置元素的边框宽度，不支持百分比。默认单位：vp。<br>默认值：0。[since 7 - 8]
   * @param { Length | EdgeWidths } value - 设置元素的边框宽度，不支持百分比。默认单位：vp。<br>默认值：0。[since 9 - 11]
   * @param { Length | EdgeWidths | LocalizedEdgeWidths } value - 设置元素的边框宽度，不支持百分比。默认单位：vp。<br>默认值：0。
   * <br>**说明：** 使用LocalizedEdgeWidths类型时，在不同语言方向下边框宽度设置会有差异，具体参见示例2。[since 12]
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  borderWidth(value: Length | EdgeWidths | LocalizedEdgeWidths): T;

  /**
   * 设置边框的颜色。
   * 
   * > **说明：**
   * >
   * > 当使用border统一设置边框且color参数缺省时，需将borderColor设置在border之后调用才能生效。
   *
   * @param { ResourceColor } value - 设置元素的边框颜色，设置后边框显示为相应颜色。<br>默认值：Color.Black [since 7 - 8]
   * @param { ResourceColor | EdgeColors } value - 设置元素的边框颜色，设置后边框显示为相应颜色。<br>默认值：Color.Black [since 9 - 11]
   * @param { ResourceColor | EdgeColors | LocalizedEdgeColors } value - 设置元素的边框颜色，设置后边框显示为相应颜色。<br>默认值：Color.Black
   * <br>**说明：** <br>使用LocalizedEdgeColors类型时，在不同语言方向下边框颜色设置会有差异，具体参见示例2。[since 12]
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  borderColor(value: ResourceColor | EdgeColors | LocalizedEdgeColors): T;

  /**
   * 设置边框的圆角半径。
   * 
   * > **说明：**
   * >
   * > 当使用border统一设置边框且radius参数缺省时，需将borderRadius设置在border之后调用才能生效。
   *
   * @param { Length } value - 设置元素的边框圆角半径，支持百分比，百分比依据组件宽度，默认单位：vp。
   * <br>默认值：0。设置圆角后，可搭配[clip]{@link clip}属性进行裁剪，避免子组件超出组件自身。
   * <br>**说明：**
   * <br>设置四个不同圆角值，若某个圆角值超过高度和宽度中的最小值的一半时，按值的比例绘制异形圆角，效果参见示例4。[since 7 - 8]
   * @param { Length | BorderRadiuses } value - 设置元素的边框圆角半径，支持百分比，百分比依据组件宽度，默认单位：vp。
   * <br>默认值：0。设置圆角后，可搭配[clip]{@link clip}属性进行裁剪，避免子组件超出组件自身。
   * <br>**说明：** 
   * <br>设置四个不同圆角值，若某个圆角值超过高度和宽度中的最小值的一半时，按值的比例绘制异形圆角，效果参见示例4。[since 9 - 11]
   * @param { Length | BorderRadiuses | LocalizedBorderRadiuses } value - 设置元素的边框圆角半径，支持百分比，百分比依据组件宽度，默认单位：vp。
   * <br>默认值：0。设置圆角后，可搭配[clip]{@link clip}属性进行裁剪，避免子组件超出组件自身。
   * <br>**说明：** 
   * <br>使用LocalizedBorderRadiuses类型时，在不同语言方向下边框圆角半径设置会有差异，具体参见示例2。
   * <br>设置四个不同圆角值，若某个圆角值超过高度和宽度中的最小值的一半时，按值的比例绘制异形圆角，效果参见示例4。[since 12]
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  borderRadius(value: Length | BorderRadiuses | LocalizedBorderRadiuses): T;

  /**
   * 设置边框的圆角半径和绘制圆角的模式。
   *
   * > **说明：**
   * >
   * > 当使用border统一设置边框且radius参数缺省时，需将borderRadius设置在border之后调用才能生效。
   *
   * @param { Length | BorderRadiuses | LocalizedBorderRadiuses } value - 设置元素的边框圆角半径，支持百分比，百分比依据组件宽度。设置圆角后，可搭配clip属性进行裁剪，避免子组件超出组件自身。
   * @param { RenderStrategy } [type] - 设置组件绘制圆角的模式。
   * <br>默认值：RenderStrategy.FAST。
   * <br>可选值：
   * <br>- RenderStrategy.FAST：快速绘制模式，适用于常规圆角场景，性能更优。若组件包含模糊等复杂视觉效果，使用该模式可能导致圆角裁剪异常。
   * <br>- RenderStrategy.OFFSCREEN：离屏绘制模式，适用于包含模糊等复杂视觉效果的圆角场景，可正确渲染圆角但性能开销较大。
   * <br>默认值： **RenderStrategy.FAST**。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 22 dynamic
   */
  borderRadius(value: Length | BorderRadiuses | LocalizedBorderRadiuses, type?: RenderStrategy): T;

  /**
   * Border image
   *
   * @param { BorderImageOption } value
   * @returns { T }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @form
   * @since 9
   */
  /**
   * Border image
   *
   * @param { BorderImageOption } value
   * @returns { T }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform
   * @form
   * @since 10
   */
  /**
   * 设置组件的边框图片。
   *
   * @param { BorderImageOption } value - 边框图片或边框渐变。
   * @returns { T } 返回当前组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform
   * @form
   * @atomicservice
   * @since 11 dynamic
   */
  borderImage(value: BorderImageOption): T;

  /**
   * 统一设置组件的外描边样式，可一次性设置外描边的宽度、颜色、圆角和样式。开发者也可通过outlineStyle、outlineWidth、outlineColor、outlineRadius方法分别设置各项外描边属性。两者同时设置
   * 时，后设置的属性生效。
   *
   * @param { OutlineOptions } value - 外描边样式，其中width和radius不支持百分比；radius最大生效值为组件width/2 + outlineWidth或组件height/2 +
   *     outlineWidth。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  outline(value: OutlineOptions): T;

  /**
   * 统一设置组件的外描边样式，外描边绘制在组件的外侧，不影响布局，不会占用组件本身大小。需设置outlineWidth大于0，外描边才可见。与
   * [outline]{@link CommonMethod#outline(value: OutlineOptions)}相比，options参数新增了对undefined类型的支持。
   *
   * @param { Optional<OutlineOptions> } options - 外描边样式。其中width和radius不支持百分比；radius最大生效值：组件width/2 + outlineWidth或组件
   *     height/2 + outlineWidth。
   *     <br>当options的值为undefined时，恢复为无外描边效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  outline(options: Optional<OutlineOptions>): T;

  /**
   * 设置元素的外描边样式，未设置时默认显示为一条实线。需设置outlineWidth大于0，外描边样式才可见。
   *
   * @param { OutlineStyle | EdgeOutlineStyles } value - 设置元素的外描边样式，未设置时默认显示为一条实线。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  outlineStyle(value: OutlineStyle | EdgeOutlineStyles): T;

  /**
   * 设置元素的外描边样式。需设置outlineWidth大于0，外描边样式才可见。未设置时，默认显示为一条实线。与
   * [outlineStyle]{@link CommonMethod#outlineStyle(value: OutlineStyle | EdgeOutlineStyles)}相比，style参数新增了对undefined类型的支
   * 持。
   *
   * @param { Optional<OutlineStyle | EdgeOutlineStyles> } style - 设置元素的外描边样式，需设置outlineWidth大于0，外描边样式才可见。
   *     <br>当style的值为undefined时，恢复为外描边样式为实线的效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  outlineStyle(style: Optional<OutlineStyle | EdgeOutlineStyles>): T;

  /**
   * 设置元素的外描边宽度。未设置时，默认值为0，即无外描边宽度。
   *
   * @param { Dimension | EdgeOutlineWidths } value - 设置元素的外描边宽度，不支持百分比，未设置时默认值为0。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  outlineWidth(value: Dimension | EdgeOutlineWidths): T;

  /**
   * 设置元素的外描边宽度。未设置时，默认值为0，即无外描边宽度。与
   * [outlineWidth]{@link CommonMethod#outlineWidth(value: Dimension | EdgeOutlineWidths)}相比，width参数新增了对undefined类型的支持。
   *
   * @param { Optional<Dimension | EdgeOutlineWidths> } width - 设置元素的外描边宽度，不支持百分比，传入百分比时不生效。
   *     <br>当width的值为undefined时，恢复为外描边宽度为0的效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  outlineWidth(width: Optional<Dimension | EdgeOutlineWidths>): T;

  /**
   * 设置元素的外描边颜色，需设置outlineWidth大于0，外描边颜色才可见。未设置时，默认显示为黑色。
   *
   * @param { ResourceColor | EdgeColors } value - 设置元素的外描边颜色，未设置时默认显示为黑色。 [since 11 - 11]
   * @param { ResourceColor | EdgeColors | LocalizedEdgeColors } value - 设置元素的外描边颜色，未设置时默认显示为黑色。 [since 12]
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  outlineColor(value: ResourceColor | EdgeColors | LocalizedEdgeColors): T;

  /**
   * 设置元素的外描边颜色，需设置outlineWidth大于0，外描边颜色才可见。未设置时，默认显示为黑色。与
   * [outlineColor]{@link CommonMethod#outlineColor(value: ResourceColor | EdgeColors | LocalizedEdgeColors)}相比，color参数新
   * 增了对undefined类型的支持。
   *
   * @param { Optional<ResourceColor | EdgeColors | LocalizedEdgeColors> } color - 设置元素的外描边颜色。
   *     <br>当color的值为undefined时，恢复为外描边颜色为Color.Black的效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  outlineColor(color: Optional<ResourceColor | EdgeColors | LocalizedEdgeColors>): T;

  /**
   * 设置元素的外描边圆角半径。需设置outlineWidth大于0，外描边圆角半径才可见。未设置时，默认外描边圆角半径为0。
   *
   * @param { Dimension | OutlineRadiuses } value - 设置元素的外描边圆角半径，不支持百分比，未设置时默认值为0。
   *     <br>最大生效值：组件width/2 + outlineWidth或组件height/2 + outlineWidth。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  outlineRadius(value: Dimension | OutlineRadiuses): T;

  /**
   * 设置元素的外描边圆角半径。需设置outlineWidth大于0，外描边圆角半径才可见。未设置时，默认外描边圆角半径为0。与
   * [outlineRadius]{@link CommonMethod#outlineRadius(value: Dimension | OutlineRadiuses)}相比，radius参数新增了对undefined类型的支持。
   *
   * @param { Optional<Dimension | OutlineRadiuses> } radius - 设置元素的外描边圆角半径，不支持百分比。
   *     <br>最大生效值：组件width/2 + outlineWidth或组件height/2 + outlineWidth。
   *     <br>当radius的值为undefined时，恢复为外描边圆角半径为0的效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  outlineRadius(radius: Optional<Dimension | OutlineRadiuses>): T;

  /**
   * 设置组件的前景色。当组件未设置前景色时，默认继承父组件的前景色。
   *
   * @param { ResourceColor | ColoringStrategy } value - 设置组件的前景色或者根据智能取色策略设置前景色。不支持[属性动画]{@link CommonMethod}。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  foregroundColor(value: ResourceColor | ColoringStrategy): T;

  /**
   * 设置组件的前景色。当组件未设置前景色时，默认沿组件树向上继承祖先组件的前景色。与
   * [foregroundColor]{@link CommonMethod#foregroundColor(value: ResourceColor | ColoringStrategy)}相比，color参数新增了对
   * undefined类型的支持。
   *
   * @param { Optional<ResourceColor | ColoringStrategy> } color - 设置组件的前景色或者根据智能取色策略设置前景色。使用
   *     [ColoringStrategy]{@link ColoringStrategy}.INVERT时前景色为背景色的反色，需配合设置
   *     [backgroundColor]{@link CommonMethod#backgroundColor(value: ResourceColor)}。不支持[属性动画]{@link CommonMethod}。
   *     <br>当color的值为undefined时，若组件之前已设置前景色则维持之前的前景色取值，若组件之前未设置前景色则使用组件默认前景色取值。不同组件的默认前景色取值可能存在差异，建议开发者使用确定颜色或
   *     [ColoringStrategy]{@link ColoringStrategy}。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  foregroundColor(color: Optional<ResourceColor | ColoringStrategy>): T;

  /**
   * 点击动作触发该回调。
   * 
   * 触发点击事件的设备类型为键盘或手柄时，事件的SourceTool值为Unknown，事件的[SourceType]{@link SourceType}值为KEY，JOYSTICK。
   * 
   * > **说明：**
   * >
   * > 从API version 9开始，使用卡片能力时存在以下限制：
   * >
   * > 1. 如果手指按下的持续时间超过800ms，不能触发点击事件。
   * >
   * > 2. 如果手指按下后移动位移超过20px，不能触发点击事件。
   *
   * @param { function } event - 点击事件的回调函数。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  onClick(event: (event: ClickEvent) => void): T;

  /**
   * 点击动作触发该回调。
   *
   * 当触发点击事件的设备类型为键盘或手柄时，事件的[SourceTool]{@link SourceTool}值为Unknown；事件的[SourceType]{@link SourceType}值在键盘触发时为KEY，在手柄触发时为JOYSTICK。
   *
   * 新增distanceThreshold参数，设置点击手势移动阈值。手指移动超出阈值时，点击手势识别失败。
   *
   * 对于无手指移动距离限制的点击场景，建议使用[onClick](#onclick)接口。若需限制点击时手指移动范围，建议使用该接口。
   *
   * @param { function } event - 点击事件的回调函数，用于在点击动作触发时接收ClickEvent事件对象，可通过该对象获取点击位置、触发源等点击事件信息。
   * @param { number } distanceThreshold - 点击事件移动阈值。当设置的值小于等于0时，会被转化为默认值。<br/>默认值：2^31-1<br/>单位：vp<br/>**说明：**<br/>当手指的移
   *     动距离超出开发者预设的移动阈值时，点击识别失败。如果初始化为默认阈值时，手指移动超过组件热区范围，点击识别失败。
   * @returns { T } 返回当前组件，用于支持链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 12 dynamic
   */
  onClick(event: Callback<ClickEvent>, distanceThreshold: number): T;

  /**
   * 鼠标或手写笔进入或退出组件时，触发悬浮事件。
   *
   * @param { function } event - 鼠标或手写笔进入或退出组件时触发的回调函数。isHover表示鼠标或手写笔是否悬浮在组件上，进入时为true，离开时为false。event为HoverEvent对象，用于获取鼠标或手写笔悬浮的位置坐标，并可设置阻塞事件冒泡属性，从API version 11开始支持。
   * @returns { T } 返回当前组件，可用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  onHover(event: (isHover: boolean, event: HoverEvent) => void): T;

  /**
   * 手写笔悬浮于组件上方时触发悬浮移动事件。
   *
   * @param { Callback<HoverEvent> } event - 悬浮移动事件触发时调用的回调函数，回调参数为HoverEvent对象，用于获取手写笔悬浮的位置坐标，并可设置阻塞事件冒泡属性。
   * @returns { T } 返回当前组件，可用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  onHoverMove(event: Callback<HoverEvent>): T;

  /**
   * 开启无障碍模式后，单指触摸绑定了该回调且可被无障碍聚焦的组件时，触发该回调。
   *
   * > **说明：**
   * >
   * > 本接口与onAccessibilityHoverTransparent为互补关系：onAccessibilityHover处理可被无障碍识别为可聚焦组件的悬浮事件（回调参数为AccessibilityHoverEvent）；onAccessibilityHoverTransparent处理无法被无障碍识别为可聚焦组件的触摸事件（回调参数为TouchEvent）。同一组件同一时刻仅会触发其中一个回调。若需同时监听两类组件，可将两个接口分别绑定到不同组件上。该接口不支持在attributeModifier中调用。
   *
   * @param { AccessibilityCallback } callback - 提供开启无障碍模式后的无障碍悬浮回调事件，当单指触摸绑定该回调的可被无障碍识别为可聚焦的组件时触发该回调。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onAccessibilityHover(callback: AccessibilityCallback): T;

  /**
   * 当开启朗读类辅助应用（如屏幕朗读器）且手指触摸在组件区域，同时该组件及子组件全部没有被无障碍悬浮识别为可聚焦时，会触发该回调，并通过回调参数返回该触摸事件对应的TouchEvent。仅支持手指触摸。
   * 不支持触摸位置位于以下组件区域内的场景，包括[UIExtension]{@link @global:UIExtension}、[Web]{@link @global:Web}<!--Del-->、[FormComponent]{@link @global:FormComponent}<!--DelEnd-->、[XComponent]{@link @global:XComponent}，以及与第三方UI框架对接的场景。在上述场景下，该回调接口无法生效。
   * 组件无法被无障碍悬浮识别为可聚焦的主要原因包括，组件的无障碍重要性accessibilityLevel为"no"或者"no-hide-descendants"；
   * 组件无文本且未配置无障碍文本accessibilityText，同时不支持点击或长按操作。
   *
   * > **说明：**
   * >
   * > 本接口与onAccessibilityHover为互补关系，同一组件同一时刻仅会触发其中一个回调。该接口不支持在attributeModifier中调用。
   *
   * @param { AccessibilityTransparentCallback } callback - 提供开启朗读类辅助应用后未能被无障碍悬浮响应的触摸事件。
   *         当手指触摸在组件区域，且该组件及子组件全部没有被无障碍悬浮识别为可聚焦时，触发该回调。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  onAccessibilityHoverTransparent(callback: AccessibilityTransparentCallback): T;

  /**
   * 设置组件的鼠标悬浮态显示效果。当未设置hoverEffect时，组件默认鼠标悬浮态效果为HoverEffect.Auto。对于设置了悬浮态效果的组件，当鼠标悬浮于组件上并按下时，悬浮态效果会消失；松开鼠标且鼠标指针仍悬浮于组件上方时，悬浮态效果会恢复。
   *
   * @param { HoverEffect } value - 设置当前组件悬浮态下的悬浮效果。
   * @returns { T } 返回当前组件，支持链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  hoverEffect(value: HoverEffect): T;

  /**
   * 当前组件被鼠标按键点击时或者鼠标在组件上悬浮移动时，或通过触控板触发相同的鼠标操作时，触发该回调。
   *
   * @param { function } event - 返回触发事件时的时间戳、鼠标按键、动作、鼠标位置在整个屏幕上的坐标和相对于当前组件的坐标。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  onMouse(event: (event: MouseEvent) => void): T;

  /**
   * 手指或手写笔触摸动作触发该回调。触摸事件默认[冒泡](docroot://ui/arkts-interaction-basic-principles.md#事件冒泡)，会被多个组件消费，如果需阻止冒泡，可参考[TouchEvent](#touchevent对象说明)的stopPropagation方法。鼠标左键按下时，对应的事件也会转换成触摸事件并触发该回调。
   *
   * @param { function } event - 触摸事件触发时调用的回调函数，用于接收并处理TouchEvent对象。回调参数event表示本次触摸事件的详细信息。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  onTouch(event: (event: TouchEvent) => void): T;

  /**
   * 上报原始触控板事件时触发。
   *
   * @param { Callback<TouchPadEvent> | undefined } event - Callback used to return ${TouchPadEvent}. Passing
   *     **undefined** unregisters the callback.
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  onTouchPadEvent(event: Callback<TouchPadEvent> | undefined): T;

  /**
   * 绑定触控板事件命中测试的拦截回调。返回的[HitTestMode]{@link HitTestMode}决定组件在当前触控板事件链中的
   * 命中测试行为，不影响触摸、鼠标、轴事件或系统手势事件链。
   *
   * @param { Callback<TouchPadEvent, HitTestMode> | undefined } callback - 回调函数，返回${TouchPadEvent}。传入**undefined**表示取消注册回调。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  onTouchPadEventIntercept(callback: Callback<TouchPadEvent, HitTestMode> | undefined): T;

  /**
   * 绑定该方法的组件获焦后，按键动作触发该回调。onKeyEvent事件默认冒泡，可通过[stopPropagation](#属性)方法阻止事件冒泡。
   *
   * @param { function } event - 按键事件回调函数，用于在组件获焦后接收KeyEvent对象并处理按键事件。
   * @returns { T } 返回当前组件，可用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  onKeyEvent(event: (event: KeyEvent) => void): T;

  /**
   * 当绑定该方法的组件获焦后，按键操作将触发此回调。若此回调的返回值为`true`，则视为按键事件已被消费，并阻止事件冒泡，效果等同于调用`stopPropagation`；返回`false`时，视为按键事件未被消费，事件可继续冒泡。
   *
   * @param { Callback<KeyEvent, boolean> } event - 按键事件回调函数，用于接收KeyEvent对象并处理按键事件。
   * @returns { T } 返回当前组件，可用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  onKeyEvent(event: Callback<KeyEvent, boolean>): T;

  /**
   * 组件获焦以后旋转表冠时触发该回调。
   *
   * > **说明：**
   * >
   * > 该接口不支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { Optional<Callback<CrownEvent>> } handler - 获得[CrownEvent]{@link CrownEvent}对象。
   * @returns { T } 返回当前组件，可用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 18 dynamic
   */
  onDigitalCrown(handler: Optional<Callback<CrownEvent>>): T;

  /**
   * 绑定该方法的组件获焦后，按键动作优先触发该回调。
   *
   * 该回调的返回值为`true`时，视作该按键事件已被消费，后续的事件回调（`keyboardShortcut`、输入法事件、`onKeyEventDispatch`、`onKeyEvent`）会被拦截，不再触发；返回`false`时，视作该按键事件未被消费，后续事件回调可继续触发。
   *
   * @param { Callback<KeyEvent, boolean> } event - 按键事件预处理回调函数，用于接收KeyEvent对象并在输入法事件前处理按键事件。
   * @returns { T } 返回当前组件，可用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onKeyPreIme(event: Callback<KeyEvent, boolean>): T;

  /**
   * 对应组件收到按键事件时，会触发该回调，该按键事件不会分发给其子组件，适用于需要由父组件统一处理按键事件、避免子组件重复响应按键操作的场景。从API version 23开始，支持构造KeyEvent进行分发。API version 22及之前版本，不支持构造KeyEvent进行分发，只支持分发已有的按键事件。
   *
   * 该回调的返回值为`true`时，视作该按键事件已被消费，不会[冒泡](docroot://ui/arkts-interaction-basic-principles.md#事件冒泡)给父组件处理；返回`false`时，视作该按键事件未被消费，可继续冒泡给父组件处理。
   *
   * @param { Callback<KeyEvent, boolean> } event - 按键事件分发回调函数，用于接收KeyEvent对象并处理当前组件收到的按键事件。
   * @returns { T } 返回当前组件，可用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  onKeyEventDispatch(event: Callback<KeyEvent, boolean>): T;

  /**
   * 给组件绑定焦点轴事件回调。绑定该方法的组件获焦后，游戏手柄上的操纵杆、十字按键等的操作会触发该回调。若组件默认不可获焦，需要先将[focusable]{@link CommonMethod#focusable}属性设置为true来启用焦点轴事件。
   *
   * @param { Callback<FocusAxisEvent> } event - 焦点轴事件回调。绑定该方法的组件获焦后触发。
   * @returns { T } 返回当前组件，可用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 15 dynamic
   */
  onFocusAxisEvent(event: Callback<FocusAxisEvent>): T;

  /**
   * 当鼠标或触控板等带指针输入设备的指针位于组件区域内时，鼠标滚轮滚动或触控板双指轻触滑动、双指捏合会触发该回调。
   *
   * @param { Callback<AxisEvent> } event - 轴事件触发时执行的回调函数，用于接收[AxisEvent](#axisevent)对象，该对象包含轴事件的动作类型、坐标、滚动步长等信息。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 17 dynamic
   */
  onAxisEvent(event: Callback<AxisEvent>): T;

  /**
   * 设置当前组件是否可以获焦。
   *
   * @param { boolean } value - 设置当前组件是否可以获焦，true表示组件可以获焦，false表示组件不可获焦。<br/>**说明：**<br/>存在默认交互逻辑的组件例如
   *     [Button]{@link @global:Button}、[TextInput]{@link @global:TextInput}等，默认即为可获焦，[Text]{@link @global:Text}、[Image]{@link @global:Image}等组件则默认状态为不
   *     可获焦。不可获焦状态下，无法触发[焦点事件]{@link CommonMethod}。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  focusable(value: boolean): T;

  /**
   * 设置组件的自定义焦点走焦逻辑，适用于需要精确控制焦点流向的场景。
   *
   * @param { FocusMovement } nextStep - 设置当前组件的自定义走焦规则。<br>**说明：** <br>默认值为重置nextStep为空。<br>未设置自定义走焦规则，或自定义走焦规则中设置的目标组件不存在时，仍按照默认走焦规则进行走焦。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  nextFocus(nextStep: Optional<FocusMovement>): T;

  /**
   * 设置当前容器组件的tabStop，可决定焦点在走焦时是否会停留在当前容器。未设置时，tabStop默认为false，走焦时焦点不会因tabStop停留在当前容器。
   *
   * @param { boolean } isTabStop - 设置当前容器组件是否为走焦可停留容器。true表示当前容器组件为走焦可停留容器，false表示当前容器组件不是走焦可停留容器。<br>**说明：** <br>1.配置tabStop需要确保是容器组件且有可获焦的子组件，默认容器组件不能直接获焦。<br> 2.通过[requestFocus]{@link @ohos.arkui.UIContext:FocusController#requestFocus}请求焦点，如果是容器组件且配置tabStop，焦点能够停留在容器组件，如果目标容器组件未配置tabStop，即使整条焦点链上有配置了tabStop的组件，目标组件依然能获取到焦点。<br>3.配置tabStop的容器不允许嵌套超过2层。<br>tabStop走焦规则：<br>1.通过tab键和方向键走焦，焦点会停留在配置了tabStop的组件上，如果焦点停留在配置了tabStop的容器内部时，可以走焦到容器内部的下一个可获焦组件，如果焦点停留在配置了tabStop的容器外部时，可以走焦到容器外的下一个可获焦组件。<br>2.当焦点停留在tabStop上时，按Enter键可以走焦到内部第一个可获焦组件，按ESC能够将焦点退回到不超过当前[层级页面](docroot://ui/arkts-common-events-focus-event.md#基础概念)根容器的上一个配置了tabStop的组件，按空格键可以响应该容器的onClick事件。<br>3.不建议根容器配置tabStop。如果根容器配置了tabStop，通过[clearFocus]{@link @ohos.arkui.UIContext:FocusController#clearFocus}将焦点清理到根容器，再按Enter键会重新走回内部上一次获焦组件，通过ESC键将焦点清理到根容器，再按Enter键会走焦到内部第一个可获焦组件。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 14 dynamic
   */
  tabStop(isTabStop: boolean): T;

  /**
   * 当前组件获取焦点时触发的回调。
   *
   * @param { function } event - onFocus的回调函数，表示组件已获焦。
   * @returns { T } 返回当前组件，可用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  onFocus(event: () => void): T;

  /**
   * 当前组件失去焦点时触发的回调。
   *
   * @param { function } event - onBlur的回调函数，表示组件已失焦。
   * @returns { T } 返回当前组件，可用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  onBlur(event: () => void): T;

  /**
   * 设置组件的Tab键走焦能力。当组件未设置tabIndex时，默认按照预设的焦点移动规则进行焦点移动。
   *
   * >  **说明：**
   * >
   * >  - tabIndex只能够自定义Tab键走焦，若想同时自定义方向键等走焦能力，建议使用[nextFocus](#nextfocus18)。
   *
   * @param { number } index - 设置组件的Tab键走焦顺序索引值。若有配置了tabIndex大于0的组件，则Tab键走焦只会在tabIndex大于0的组件内按照tabIndex的值从小到大并循环依次走焦。若没有配置tabIndex大于0的组件，则tabIndex等于0的组件按照组件预设的走焦规则走焦。<br>[UiExtension]{@link @ohos.arkui.uiExtension:uiExtension}组件未适配tabIndex，在含有[UiExtension]{@link @ohos.arkui.uiExtension:uiExtension}组件的[层级页面](docroot://ui/arkts-common-events-focus-event.md#基础概念)使用tabIndex会导致走焦错乱。<br>- tabIndex大于0：表示元素是可聚焦的，并且可以通过Tab键走焦来访问到该元素。<br>- tabIndex等于0：表示元素是可聚焦的，当层级页面不存在tabIndex大于0的节点时，可以通过Tab键走焦来访问到该元素。<br>- tabIndex小于0（通常是tabIndex等于-1）：表示元素是可聚焦的，但是不能通过Tab键走焦来访问到该元素。<br> **说明：**<br>tabIndex与focusScopeId不能混用，否则会导致走焦结果不符合预期。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  tabIndex(index: number): T;

  /**
   * 设置当前组件是否为当前[层级页面](docroot://ui/arkts-common-events-focus-event.md#基础概念)上的默认焦点。当未设置defaultFocus时，组件默认不为当前层级页面的默认焦点。与[groupDefaultFocus](#groupdefaultfocus9)的区别：defaultFocus作用于层级页面范围，groupDefaultFocus作用于容器获焦范围；两者可同时使用但生效范围不同。
   *
   * >  **说明：**
   * >
   * >  可以设置默认焦点的页面指的是支持页面路由或是弹窗类的容器组件，例如Page、NavDestination、NavBar、PopUp、Dialog等。
   *
   * @param { boolean } value - 设置当前组件是否为当前[层级页面](docroot://ui/arkts-common-events-focus-event.md#基础概念)上的默认焦点，仅在初次创建的
   *     层级页面第一次进入时生效。<br/>**说明：** <br/>值为true则表示为默认焦点，值为false时无效。<br/>若层级页面内无任何组件设置defaultFocus(true)，
   *     API version 11及之前，层级页面的默认焦点是当前层级页面上首个可获焦的非容器组件，API version 11之后，层级页面的默认焦点就是层级页面的根容器。<br/>
   *     若某层级页面内有多个组件设置了defaultFocus(true)，则以组件树深度遍历找到的第一个组件为默认焦点。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  defaultFocus(value: boolean): T;

  /**
   * 设置当前组件是否为当前组件所在容器获焦时的默认焦点。当组件未设置groupDefaultFocus时，组件默认不为当前组件所在容器获焦时的默认焦点。
   *
   * @param { boolean } value - 设置当前组件是否为当前组件所在容器获焦时的默认焦点，仅在初次创建容器节点第一次获焦时生效。true表示当前组件为所在容器获焦时的默认焦点，false表示当前组件不是所在容器获焦
   *     时的默认焦点。<br/>**说明：** <br/>必须与[tabIndex]{@link CommonMethod#tabIndex}联合使用，当某个容器设置了tabIndex，且容器内某子组件或容器自身设置了
   *     groupDefaultFocus(true)，当该容器首次TAB键获焦时，会自动将焦点转移至该指定的组件上。若容器内（包含容器本身）有多个组件设置了groupDefaultFocus(true)，则以组件树深度遍历找到的
   *     第一个组件为最终结果。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  groupDefaultFocus(value: boolean): T;

  /**
   * 设置当前组件是否支持点击获焦能力。当组件未设置focusOnTouch时，组件默认不支持点击获焦能力。
   *
   * @param { boolean } value - 设置当前组件是否支持点击获焦能力。true表示组件支持点击获焦，false表示不支持点击获焦。<br/>**说明：** <br/>仅在组件可点击时才能正常获取焦点。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  focusOnTouch(value: boolean): T;

  /**
   * 设置当前组件系统焦点框样式。
   *
   * @param { FocusBoxStyle } style - 设置当前组件系统焦点框样式。<br/>**说明：** <br/>仅影响走焦状态下展示了系统焦点框的组件。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  focusBox(style: FocusBoxStyle): T;

  /**
   * 设置当前容器组件的id标识，以及是否为焦点组。
   *
   * @param { string } id - 设置当前容器组件的id标识。<br/>**说明：** <br/>单个
   *     [层级页面](docroot://ui/arkts-common-events-focus-event.md#基础概念)下，id标识全局唯一，不可重复。
   * @param { boolean } [isGroup] - 设置当前容器组件是否为焦点组。true表示容器组件为焦点组，false表示容器组件不是焦点组。默认值为false。<br/>**说明：** <br/>焦点组不可嵌套，不
   *     可重复配置。<br/> 焦点组不能和tabIndex混用。<br/>配置焦点组的目的是使得容器及容器内的元素可以按照焦点组规则走焦。焦点组走焦规则：<br/>1.焦点组容器内只能通过方向键走焦，tab键会使焦点跳出焦点组容
   *     器。<br/>2.通过方向键使焦点从焦点组容器外切换到焦点组容器内时，若焦点组容器内存在优先级为PREVIOUS的组件，则优先级为PREVIOUS的组件获焦，否则，由焦点组容器内上次获焦的组件获焦。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  focusScopeId(id: string, isGroup?: boolean): T;

  /**
   * 设置当前容器组件的id标识，以及是否为焦点组。通过新增参数arrowStepOut设置能否使用方向键走焦出当前焦点组。
   *
   * @param { string } id - 设置当前容器组件的id标识。<br/>**说明：** <br/>单个
   *     [层级页面](docroot://ui/arkts-common-events-focus-event.md#基础概念)下，id标识全局唯一，不可重复。
   * @param { boolean } [isGroup] - 设置当前容器组件是否为焦点组。true表示容器组件为焦点组，false表示容器组件不是焦点组。默认值为false。<br/>**说明：** <br/>焦点组不可嵌套，不
   *     可重复配置。<br/> 焦点组不能和tabIndex混用。<br/>配置焦点组的目的是使得容器及容器内的元素可以按照焦点组规则走焦。焦点组走焦规则：<br/>1.焦点组容器内只能通过方向键走焦，tab键会使焦点跳出焦点组容
   *     器。<br/>2.通过方向键使焦点从焦点组容器外切换到焦点组容器内时，若焦点组容器内存在优先级为PREVIOUS的组件，则优先级为PREVIOUS的组件获焦，否则，由焦点组容器内上次获焦的组件获焦。
   * @param { boolean } [arrowStepOut] - 设置能否使用方向键走焦出当前焦点组。true表示可以使用方向键走焦出当前焦点组，false表示不能使用方向键走焦出当前焦点组。默认值为true。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 14 dynamic
   */
  focusScopeId(id: string, isGroup?: boolean, arrowStepOut?: boolean): T;

  /**
   * 设置当前组件在指定容器内获焦的优先级。需要配合[focusScopeId]{@link CommonMethod#focusScopeId(id: string, isGroup?: boolean)}一起使用。
   *
   * @param { string } scopeId - 当前组件设置的获焦优先级生效的容器组件的id标识。<br/>**说明：**<br/>1.当前组件必须在scopedId所标识的容器内，或其所属容器在scopeId所标识的容器
   *     内。<br/>2.组件不可重复设置多个优先级。<br/>3.设置了focusScopeId的容器租金按不可设置优先级。
   * @param { FocusPriority } [priority] - 获焦优先级。<br/>**说明：** <br/>未设置priority时，默认为AUTO优先级。<br/>优先级对走焦以及获焦组件的影响：<br/>1.容
   *     器整体获焦（[层级页面](docroot://ui/arkts-common-events-focus-event.md#基础概念)切换/焦点切换到焦点组/容器组件使用requestFocus申请焦点）时，若容器内存在优先
   *     级为PREVIOUS的组件，则优先级为PREVIOUS的组件获焦，否则，由容器内上次获焦的组件获焦。<br/>2.容器非整体获焦（非焦点组场景下使用tab键/方向键走焦）时，若容器为首次获焦，则容器内优先级最高的组件获焦，
   *     若容器非首次获焦，不考虑优先级按照位置顺序走焦。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  focusScopePriority(scopeId: string, priority?: FocusPriority): T;

  /**
   * 设置组件的属性动画，当组件的通用属性发生变化时，按照AnimateParam参数配置对属性变化过程进行渐变过渡。
   * 
   * > **说明：**
   * >
   * > - 在单一页面上同时存在数十个及以上应用动效的组件时，可以使用[renderGroup]{@link CommonMethod#renderGroup(value: boolean)}方法来解决卡顿问题，从而提升动画性能。最佳
   * > 实践请参考
   * > [动画使用指导-使用renderGroup](https://developer.huawei.com/consumer/cn/doc/best-practices/bpta-fair-use-animation#section1223162922415)。
   * >
   * > - 该接口不支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用，在attributeModifier中调用animation不会产生动画效果。如需在attributeModifier中实现
   *  属性变化动画，请使用[显式动画]{@link animateTo}替代。
   * >
   * > - 仅对部分通用属性生效（包括width、height、backgroundColor、opacity、scale、rotate、translate等）。对于改变布局类属性（如宽高）的动画，组件内容（如文字或Canvas中的内
   * > 容）通常会直接跳转到最终状态。如果希望内容跟随宽高变化平滑过渡，可以配合使用[renderFit]{@link CommonMethod#renderFit(fitMode: RenderFit)}属性进行配置，建议将
   * > renderFit设置为RenderFit.CENTER或RenderFit.TOP_LEFT等值，使内容在动画过程中随组件尺寸同步变化。
   *
   * @param { AnimateParam } value - 设置动画效果相关参数，各属性的取值范围及含义详见[AnimateParam对象说明]{@link AnimateParam}。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  animation(value: AnimateParam): T;

  /**
   * 组件插入显示和删除隐藏的过渡效果。可通过组件插入/删除（如if条件改变、ForEach新增删除）或visibility属性在可见与不可见之间切换来触发。
   *
   * @param { TransitionOptions | TransitionEffect } value - 设置组件插入显示和删除隐藏的过渡效果。
   *     <br>**说明：** 
   *     <br>详细描述见[TransitionOptions]{@link TransitionOptions}和[TransitionEffect]{@link TransitionEffect}对象说明。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  transition(value: TransitionOptions | TransitionEffect): T;

  /**
   * 组件插入显示和删除隐藏的过渡效果。同[transition]{@link CommonMethod#transition(value: TransitionOptions | TransitionEffect)}相比，增加了转场动
   * 画结束的回调。
   * 
   * > **说明：**
   * >
   * > 从API version 20开始，该接口支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { TransitionEffect } effect - 设置组件插入显示和删除隐藏的过渡效果。
   * @param { Optional<TransitionFinishCallback> } onFinish - 转场动画结束回调，具体生效条件见
   *     [TransitionFinishCallback]{@link TransitionFinishCallback}说明。传入undefined时，不注册转场动画结束回调，转场动画结束后不会收到回调通知。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 12 dynamic
   */
  transition(effect: TransitionEffect, onFinish: Optional<TransitionFinishCallback>): T;

  /**
   * 绑定手势。
   *
   * > **说明：**
   * >
   * > 该接口不支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { GestureType } gesture - 绑定的手势类型。
   * @param { GestureMask } mask - 事件响应设置。当需要控制是否屏蔽子组件手势时传入该参数：GestureMask.Normal表示不屏蔽子组件手势，适用于父组件手势响应后仍允许子组件手势按默认规则参与识别的场景；GestureMask.IgnoreInternal表示屏蔽子组件手势，适用于希望父组件绑定的手势响应并忽略子组件手势的场景。不传入时默认值为GestureMask.Normal。
   * @returns { T } 返回当前组件，可用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  gesture(gesture: GestureType, mask?: GestureMask): T;

  /**
   * 绑定优先识别手势。
   *
   * 1. 默认情况下，子组件优先识别通过gesture绑定的手势，当父组件配置priorityGesture时，父组件优先识别priorityGesture绑定的手势。
   *
   * 2. 绑定长按手势时，触发长按的最短时间较短的手势会优先响应，并忽略priorityGesture设置。
   *
   * > **说明：**
   * >
   * > 该接口不支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { GestureType } gesture - 绑定的手势对象。绑定长按手势时，触发长按的最短时间较短的手势会优先响应，并忽略priorityGesture设置。
   * @param { GestureMask } mask - 事件响应设置。<br/>默认值：GestureMask.Normal
   * @returns { T } 返回当前组件，可用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  priorityGesture(gesture: GestureType, mask?: GestureMask): T;

  /**
   * 绑定可与子组件手势同时触发的手势。手势事件为非冒泡事件。父组件设置parallelGesture时，父子组件相同的手势事件都可以触发，实现类似冒泡效果。
   *
   * > **说明：**
   * >
   * > 该接口不支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { GestureType } gesture - 绑定的手势对象。
   * @param { GestureMask } mask - 事件响应设置。当需要配置父子组件手势同时触发时，可传入该参数控制是否屏蔽子组件手势：GestureMask.Normal表示不屏蔽子组件手势，适用于父子组件手势都需要响应的场景；GestureMask.IgnoreInternal表示屏蔽子组件手势，适用于只希望父组件parallelGesture绑定的手势响应的场景。不传入时默认值为GestureMask.Normal。
   * @returns { T } 返回当前组件，可用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  parallelGesture(gesture: GestureType, mask?: GestureMask): T;

  /**
   * 为组件添加内容模糊效果。当组件设置了BlendApplyType.OFFSCREEN的blendMode时，该接口可能无法截取到正确画面。
   *
   * @param { number } value - 模糊半径，模糊半径越大越模糊，值小于等于0时不模糊。
   *     <br>单位：px
   * @param { BlurOptions } [options] - 灰阶模糊参数。对图像中的黑白色进行色阶调整，使黑白灰度过渡更加平滑柔和，对图像中的彩色调整没有效果。
   *     <br>默认值：grayscale: [0,0] [since 11]
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  blur(value: number, options?: BlurOptions): T;

  /**
   * 为组件添加内容模糊效果。与[blur]{@link CommonMethod#blur(value: number, options?: BlurOptions)}相比，blurRadius参数新增了对undefined类型的支
   * 持。
   *
   * @param { Optional<number> } blurRadius - 模糊半径，模糊半径越大越模糊，值小于等于0时不模糊。
   *     <br>单位：px
   *     <br>当blurRadius的值为undefined时，维持之前取值。从未设置该属性时，默认值为0，表示不模糊。
   * @param { BlurOptions } [options] - 灰阶模糊参数。对图像中的黑白色进行色阶调整，使其趋于灰色更为柔和美观，对图像中的彩色调整没有效果。
   *     <br>默认值：grayscale: [0,0]
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  blur(blurRadius: Optional<number>, options?: BlurOptions): T;

  /**
   * 为组件添加内容模糊效果。与[blur<sup>18+</sup>]{@link CommonMethod#blur(blurRadius: Optional<number>, options?: BlurOptions)}相比，新
   * 增了sysOptions参数，即支持系统自适应调节参数。
   *
   * @param { Optional<number> } blurRadius - 模糊半径，模糊半径越大越模糊，值小于等于0时不模糊。
   *     <br>单位：px
   *     <br>当blurRadius的值为undefined时，维持之前取值。从未设置该属性时，默认值为0，表示不模糊。
   * @param { BlurOptions } [options] - 灰阶模糊参数。对图像中的黑白色进行色阶调整，使其趋于灰色更为柔和美观，对图像中的彩色调整没有效果。
   *     <br>默认值：grayscale: [0,0]
   * @param { SystemAdaptiveOptions } [sysOptions] - 系统自适应调节参数。
   *     <br>默认值：{ disableSystemAdaptation: false }
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 19 dynamic
   */
  blur(blurRadius: Optional<number>, options?: BlurOptions, sysOptions?: SystemAdaptiveOptions): T;

  /**
   * 为组件添加内容线性渐变模糊效果。当组件设置了BlendApplyType.OFFSCREEN的blendMode时，该接口可能无法截取到正确画面。
   *
   * @param { number } value - 模糊半径，模糊半径越大越模糊，为0时不模糊。
   *     <br>单位：px
   *     <br>取值范围：[0, 1000]
   * @param { LinearGradientBlurOptions } options - 设置线性渐变模糊效果。  
   *     <br>线性渐变参数，包含模糊程度和模糊位置数组fractionStops，及渐变模糊方向direction。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  linearGradientBlur(value: number, options: LinearGradientBlurOptions): T;

  /**
   * 为组件添加内容线性渐变模糊效果。与
   * [linearGradientBlur<sup>12+</sup>]{@link CommonMethod#linearGradientBlur(value: number, options: LinearGradientBlurOptions)}
   * 相比，新增了对undefined类型的支持。
   *
   * @param { Optional<number> } blurRadius - 模糊半径，模糊半径越大越模糊，为0时不模糊。
   *     <br>单位：px
   *     <br>取值范围：[0, 1000]
   *     <br>当blurRadius的值为undefined时，恢复为渐变模糊为0的效果。
   * @param { Optional<LinearGradientBlurOptions> } options - 设置线性渐变模糊效果。
   *     <br>线性渐变参数，包含模糊程度和模糊位置数组fractionStops，及渐变模糊方向direction。
   *     <br>当options的值为undefined时，恢复为无线性渐变模糊的效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 18 dynamic
   */
  linearGradientBlur(blurRadius: Optional<number>, options: Optional<LinearGradientBlurOptions>): T;

  /**
   * 在当前组件由缩放大小或位移变化引起的运动过程中，增加运动模糊效果。
   * 
   * > **说明：**
   * >
   * > - 不建议在组件内转场、共享元素转场、组件内隐式元素转场和粒子动画场景中使用该属性，否则会产生非预期效果。
   * >
   * > - 该属性需要在组件初始状态将motionBlur的参数radius设置为0，否则冷启动时会有非预期效果。
   * >
   * > - 该属性需要与动画的[AnimateParam]{@link AnimateParam}的
   * > onFinish参数配合使用，需要在运动模糊动画结束后将motionBlur的参数radius置为0，否则会产生非预期效果。
   * >
   * > - 使用该属性时，不要频繁更改同一个组件的模糊半径，否则会产生非预期效果。比如示例中的动画，频繁点击会出现模糊效果偶尔失效的情况。
   * >
   * > - 运动模糊锚点坐标需要与动画缩放[scale]{@link CommonMethod#scale(value: ScaleOptions)}属性的锚点（centerX/centerY）保持一致，否则会产生非预期效果。
   * >
   * > - 模糊半径建议取值不超过1.0，否则会产生非预期效果。
   *
   * @param { MotionBlurOptions } value - 定义运动模糊参数。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  motionBlur(value: MotionBlurOptions): T;

  /**
   * 在当前组件由缩放大小或位移变化引起的运动过程中，增加运动模糊效果。与[motionBlur]{@link CommonMethod#motionBlur(value: MotionBlurOptions)}相比，
   * motionBlur参数新增了对undefined类型的支持。
   * 
   * > **说明：**
   * >
   * > - 不建议在组件内转场、共享元素转场、组件内隐式元素转场和粒子动画场景中使用该属性，否则会产生非预期效果。
   * >
   * > - 该属性需要在开始状态将motionBlur的参数radius设置为0，否则冷启动时会有非预期效果。
   * >
   * > - 该属性需要与动画的[AnimateParam]{@link AnimateParam}的
   * > onFinish参数配合使用，需要在运动模糊动画结束后将motionBlur的参数radius置为0，否则会产生非预期效果。
   * >
   * > - 使用该属性时，不要频繁更改同一个组件的模糊半径，否则会产生非预期效果。比如示例中的动画，频繁点击会出现模糊效果偶尔失效的情况。
   * >
   * > - 运动模糊锚点坐标需要与[scale]{@link CommonMethod#scale(value: ScaleOptions)}属性的锚点（centerX/centerY）保持一致，否则会产生非预期效果。
   * >
   * > - 模糊半径建议取值不超过1.0，否则会产生非预期效果。
   *
   * @param { Optional<MotionBlurOptions> } motionBlur - 定义运动模糊参数。
   *     <br>当motionBlur的值为undefined时，维持上一次设置的取值不变。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  motionBlur(motionBlur: Optional<MotionBlurOptions>): T;

  /**
   * 为组件添加高光效果。未设置时，默认无变化。与lightUpEffect方法相比，brightness以乘数方式调节亮度（值大于1可超过原始亮度），适合需要增强或减弱亮度的场景；lightUpEffect以程度方式调节亮度（值范围
   * [0,1]，不能超过原始亮度），适合需要控制图像亮起程度的场景。当组件设置了BlendApplyType.OFFSCREEN的blendMode时，该接口可能无法截取到正确画面。
   *
   * @param { number } value - 为当前组件添加高光效果，入参为高光比例，值为1时没有效果，小于1时亮度变暗，小于或等于0为全黑，大于1时亮度增加，数值越大亮度越大，亮度大于或等于2时会变为全白。
   *     <br>取值范围：[0, +∞)
   *     <br>推荐取值范围：[0, 2]
   *     <br>**说明：**
   *     <br>设置小于0的值时，按值为0处理。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  brightness(value: number): T;

  /**
   * 为组件添加高光效果。未设置时，默认无变化。与[brightness]{@link CommonMethod#brightness(value: number)}相比，brightness参数新增了对undefined类型的支持。
   *
   * @param { Optional<number> } brightness - 为当前组件添加高光效果，入参为高光比例，值为1时没有效果，小于1时亮度变暗，小于或等于0为全黑，大于1时亮度增加，数值越大亮度越大，亮度大于或等于2
   *     时会变为全白。
   *     <br>取值范围：[0, +∞)
   *     <br>推荐取值范围：[0, 2]
   *     <br>**说明：**
   *     <br>设置小于0的值时，按值为0处理。
   *     <br>当brightness的值为undefined时，恢复为亮度为1的高光效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  brightness(brightness: Optional<number>): T;

  /**
   * 为组件添加对比度效果。未设置时，默认无变化。
   *
   * @param { number } value - 为当前组件添加对比度效果，入参为对比度的值。值为1时，显示原图，大于1时，值越大对比度越高，图像越清晰醒目，小于1时，值越小对比度越低，当对比度为0时，图像变为全灰。
   *     <br>取值范围：[0, +∞)
   *     <br>推荐取值范围：[0, 10)
   *     <br>**说明：**
   *     <br>设置小于0的值时，按值为0处理。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  contrast(value: number): T;

  /**
   * 为组件添加对比度效果。未设置时，默认无变化。与[contrast]{@link CommonMethod#contrast(value: number)}相比，contrast参数新增了对undefined类型的支持。
   *
   * @param { Optional<number> } contrast - 为当前组件添加对比度效果，入参为对比度的值。值为1时，显示原图，大于1时，值越大对比度越高，图像越清晰醒目，小于1时，值越小对比度越低，当对比度为0时，
   *     图像变为全灰。
   *     <br>取值范围：[0, +∞)
   *     <br>推荐取值范围：[0, 10)
   *     <br>**说明：**
   *     <br>设置小于0的值时，按值为0处理。
   *     <br>当contrast的值为undefined时，恢复为对比度为1的效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  contrast(contrast: Optional<number>): T;

  /**
   * 为组件添加灰度效果。上层渲染灰度会覆盖下层子组件渲染。未设置时，默认无变化。
   *
   * @param { number } value - 为当前组件添加灰度效果。值定义为灰度转换的比例，入参1.0则完全转为灰度图像，入参0.0则图像无变化，入参在0.0和1.0之间时，效果呈线性变化。
   *     <br>取值范围：[0.0, 1.0]
   *     <br>**说明：**
   *     <br>设置小于0.0的值时，按值为0.0处理，设置大于1.0的值时，按值为1.0处理。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  grayscale(value: number): T;

  /**
   * 为组件添加灰度效果。上层渲染灰度会覆盖下层子组件渲染。未设置时，默认无变化。与[grayscale]{@link CommonMethod#grayscale(value: number)}相比，grayscale参数新增了对
   * undefined类型的支持。
   *
   * @param { Optional<number> } grayscale - 为当前组件添加灰度效果。值定义为灰度转换的比例，入参1.0则完全转为灰度图像，入参0.0则图像无变化，入参在0.0和1.0之间时，效果呈线性变化。
   *     <br>取值范围：[0.0, 1.0]
   *     <br>**说明：**
   *     <br>设置小于0.0的值时，按值为0.0处理，设置大于1.0的值时，按值为1.0处理。
   *     <br>当grayscale的值为undefined时，取默认值0.0。恢复为无灰度效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  grayscale(grayscale: Optional<number>): T;

  /**
   * 为组件添加颜色叠加效果。
   *
   * @param { Color | string | Resource } value - 为当前组件添加颜色叠加效果，入参为叠加的颜色。取值可为Color类型、string类型或Resource类型，如使用Color.Green，
   *     或string类型如'0x000000'、'rgba(0,0,0,1)'。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  colorBlend(value: Color | string | Resource): T;

  /**
   * 为组件添加颜色叠加效果。与[colorBlend]{@link CommonMethod#colorBlend(value: Color | string | Resource)}相比，color参数新增了对undefined类型
   * 的支持。
   *
   * @param { Optional<Color | string | Resource> } color - 为当前组件添加颜色叠加效果，入参为叠加的颜色。取值可为Color枚举值、string类型（如'0x000000'、'
   *     rgba(0,0,0,1)'）或Resource资源引用。
   *     <br>当color的值为undefined时，恢复为无颜色叠加的效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  colorBlend(color: Optional<Color | string | Resource>): T;

  /**
   * 为组件添加饱和度效果。未设置时，默认无变化。
   *
   * @param { number } value - 为当前组件添加饱和度效果，饱和度为颜色中的含色成分和消色成分（灰）的比例，入参为1时，显示原图像，大于1时含色成分越大，饱和度越大，小于1时消色成分越大，饱和度越小。
   *     <br>取值范围：[0, +∞)
   *     <br>推荐取值范围：[0, 50)
   *     <br>**说明：**
   *     <br>设置小于0的值时，按值为0处理。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  saturate(value: number): T;

  /**
   * 为组件添加饱和度效果。未设置时，默认无变化。与[saturate]{@link CommonMethod#saturate(value: number)}相比，saturate参数新增了对undefined类型的支持。
   *
   * @param { Optional<number> } saturate - 为当前组件添加饱和度效果，饱和度为颜色中的含色成分和消色成分（灰）的比例，入参为1时，显示原图像，大于1时含色成分越大，饱和度越大，小于1时消色成分越
   *     大，饱和度越小。
   *     <br>取值范围：[0, +∞)
   *     <br>推荐取值范围：[0, 50)
   *     <br>**说明：**
   *     <br>设置小于0的值时，按值为0处理。
   *     <br>当saturate的值为undefined时，恢复为饱和度为1的效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  saturate(saturate: Optional<number>): T;

  /**
   * 将图像转换为深褐色。
   *
   * @param { number } value - 将图像转换为深褐色，降低色彩度，产生温暖复古的图像风格。入参为褐色滤镜强度，值为1则完全是深褐色的，值小于等于0则图像无变化，值大于1会进一步放大色彩偏移比例，图像整体会变得更亮
   *     且色彩更加偏黄/偏红，但不属于标准sepia效果。
   *     <br>取值范围：[0, +∞)，推荐取值范围：(0, 1]。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  sepia(value: number): T;

  /**
   * 将图像转换为深褐色。与[sepia]{@link CommonMethod#sepia(value: number)}相比，sepia参数新增了对undefined类型的支持。
   *
   * @param { Optional<number> } sepia - 将图像转换为深褐色，降低色彩度，产生温暖复古的图像风格。入参为褐色滤镜强度，值为1则完全是深褐色的，值小于等于0则图像无变化，值大于1会进一步放大色彩偏移比
   *     例，图像整体会变得更亮且色彩更加偏黄/偏红，但不属于标准sepia效果。
   *     <br>取值范围：[0, +∞)，推荐取值范围：(0, 1]。
   *     <br>当sepia的值为undefined时，恢复为图像无变化的效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  sepia(sepia: Optional<number>): T;

  /**
   * 反转输入的图像。
   *
   * @param { number } value - 反转输入的图像。
   *     <br>入参对象为number时，入参为图像反转的比例，值为1时完全反转，值为0则图像无变化。
   *     <br>取值范围：[0, 1]。
   *     <br>设置小于0的值时，按值为0处理。设置大于1的值时，按值为1处理。
   *     <br>入参对象为 InvertOptions时，对比背景颜色灰度值和阈值区间，背景颜色灰度值小于阈值区间时反色取high值，当背景颜色灰度值大于阈值区间时反色取low值，背景颜色灰度值在阈值区间内取值由high线性渐变到
   *     low。
   *     <br>**说明：**
   *     <br>number和InvertOptions两种形式的入参对应不同的反转效果。两种类型的入参切换时，不会清除之前已设置的反转效果，两种反转效果会同时存在，建议始终使用同一种形式的入参。 [since 7 - 10]
   * @param { number | InvertOptions } value - 反转输入的图像。
   *     <br>入参对象为number时，入参为图像反转的比例，值为1时完全反转，值为0则图像无变化。
   *     <br>取值范围：[0, 1]。
   *     <br>设置小于0的值时，按值为0处理。设置大于1的值时，按值为1处理。
   *     <br>入参对象为 InvertOptions时，对比背景颜色灰度值和阈值区间，背景颜色灰度值小于阈值区间时反色取high值，当背景颜色灰度值大于阈值区间时反色取low值，背景颜色灰度值在阈值区间内取值由high线性渐变到
   *     low。
   *     <br>**说明：**
   *     <br>number和InvertOptions两种形式的入参对应不同的反转效果。两种类型的入参切换时，不会清除之前已设置的反转效果，两种反转效果会同时存在，建议始终使用同一种形式的入参。 [since 11]
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  invert(value: number | InvertOptions): T;

  /**
   * 反转输入的图像。与[invert]{@link CommonMethod#invert(value: number | InvertOptions)}相比，options参数新增了对undefined类型的支持。
   *
   * @param { Optional<number | InvertOptions> } options - 反转输入的图像。
   *     <br>入参对象为number时，入参为图像反转的比例，值为1时完全反转，值为0则图像无变化。
   *     <br>取值范围：[0, 1]。
   *     <br>设置小于0的值时，按值为0处理。设置大于1的值时，按值为1处理。
   *     <br>入参对象为 InvertOptions时，对比背景颜色灰度值和阈值区间，背景颜色灰度值小于阈值区间时反色取high值，当背景颜色灰度值大于阈值区间时反色取low值，背景颜色灰度值在阈值区间内取值由high线性渐变到
   *     low。
   *     <br>当options的值为undefined时，恢复为图像无变化的效果。
   *     <br>**说明：**
   *     <br>number和InvertOptions两种形式的入参对应不同的反转效果。两种类型的入参切换时，不会清除之前已设置的反转效果，两种反转效果会同时存在，建议始终使用同一种形式的入参。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  invert(options: Optional<number | InvertOptions>): T;

  /**
   * 根据背景颜色自动判断反色区域和反色程度，并叠加模糊效果。智能反色基于背景内容的颜色与亮度特征自动确定反色策略，使组件在不同背景下保持内容可视性；模糊效果对背景内容进行模糊处理，增强系统栏与背景的视觉融合效果。
   *
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  systemBarEffect(): T;

  /**
   * 色相旋转效果。未设置时，默认无变化。
   *
   * @param { number | string } value - 色相旋转效果，输入参数为旋转角度。
   *     <br>单位：度（°）
   *     <br>取值范围：(-∞, +∞)
   *     <br>**说明：**
   *     <br>色相旋转360度会显示原始颜色。先将色相旋转180度，然后再旋转-180度会显示原始颜色。数据类型为number时，值为90和'90deg'效果一致。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  hueRotate(value: number | string): T;

  /**
   * 色相旋转效果。未设置时，默认无变化。与[hueRotate]{@link CommonMethod#hueRotate(value: number | string)}相比，rotation参数新增了对undefined类型的支
   * 持。
   *
   * @param { Optional<number | string> } rotation - 色相旋转效果，输入参数为旋转角度。单位为度（°）
   *     <br>取值范围：(-∞, +∞)
   *     <br>string需为数值字符串类型。
   *     <br>**说明：**
   *     <br>色相旋转360度会显示原始颜色。先将色相旋转180度，然后再旋转-180度会显示原始颜色。数据类型为number时，值为90和'90deg'效果一致。
   *     <br>当rotation的值为undefined时，恢复为无色相旋转的效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  hueRotate(rotation: Optional<number | string>): T;

  /**
   * 控件内部子节点的阴影是否进行同层绘制，控制同层元素阴影重叠效果。需配合[shadow]{@link CommonMethod#shadow(value: ShadowOptions | ShadowStyle)}方法使用，当子节点
   * 已通过shadow()设置阴影时，useShadowBatching可控制这些阴影是否进行同层绘制。
   *
   * @param { boolean } value - 控件内部子节点的阴影是否进行同层绘制。
   *     <br>默认值：false
   *     <br> true：控件内部子节点的阴影进行同层绘制，子节点的阴影不会产生重叠覆盖效果。
   *     <br> false：控件内部子节点的阴影不进行同层绘制，子节点的阴影重叠区域有覆盖效果。
   *     <br>**说明：**
   *     <br>1. 默认不开启，如果子节点的阴影半径较大，阴影有重叠区域，后绘制的子节点阴影会覆盖在之前绘制的子节点阴影之上。 当开启时，子节点的阴影将同时绘制，不会产生覆盖效果。
   *     <br>2. 不推荐useShadowBatching嵌套使用，如果嵌套使用，只会对当前的子节点生效，无法递推。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  useShadowBatching(value: boolean): T;

  /**
   * 控件内部子节点的阴影是否进行同层绘制，同层绘制时子节点阴影不会产生重叠覆盖效果。需配合[shadow]{@link CommonMethod#shadow(value: ShadowOptions | ShadowStyle)}方
   * 法使用，当子节点设置了shadow效果时，useShadowBatching可控制子节点阴影进行同层绘制，实现同层阴影不重叠效果。调用顺序：先在子节点上设置shadow属性，再在父容器上设置useShadowBatching(
   * true)。与[useShadowBatching<sup>11+</sup>]{@link CommonMethod#useShadowBatching(value: boolean)}相比，use参数新增了对undefined
   * 类型的支持。
   *
   * @param { Optional<boolean> } use - 控件内部子节点的阴影是否进行同层绘制。
   *     <br>默认值：false
   *     <br> true：控件内部子节点的阴影进行同层绘制，子节点的阴影不会产生重叠覆盖效果。
   *     <br> false：控件内部子节点的阴影不进行同层绘制，子节点的阴影重叠区域有覆盖效果。
   *     <br>**说明：**
   *     <br>1. 默认不开启，如果子节点的阴影半径较大，阴影有重叠区域，后绘制的子节点阴影会覆盖在之前绘制的子节点阴影之上。 当开启时，子节点的阴影将同时绘制，不会产生覆盖效果。
   *     <br>2. 不推荐useShadowBatching嵌套使用，如果嵌套使用，只会对当前的子节点生效，无法递推。
   *     <br>当use的值为undefined时，恢复为不使用元素阴影重叠的效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  useShadowBatching(use: Optional<boolean>): T;

  /**
   * 用于设置组件是否应用<!--Del-->父级[EffectComponent]{@link @global:EffectComponent}或<!--DelEnd-->窗口定义的效果模板。<!--Del-->effectType为DEFAULT时，必须在
   * EffectComponent的子组件上使用且EffectComponent需配置特效属性才能生效；<!--DelEnd-->effectType为WINDOW_EFFECT时，需配合窗口效果模板使用。不在对应容器内使用时，useEffect将不产生任何效
   * 果。效果模板是一组预定义的视觉特效参数（包括模糊半径、饱和度、亮度、颜色），应用于组件以实现统一的视觉特效风格。
   *
   * @param { boolean } useEffect - 控制组件是否应用<!--Del-->父级EffectComponent或<!--DelEnd-->窗口定义的效果模板，从而合并绘制特效。
   *     <br>useEffect为true时表示应用<!--Del-->父级EffectComponent或<!--DelEnd-->窗口定义的效果模板，为false时不应用<!--Del-->父级EffectComponent
   *     或<!--DelEnd-->窗口定义的效果模板。
   *     <br>默认值：false
   * @param { EffectType } effectType - 设置组件应用<!--Del-->父级EffectComponent或<!--DelEnd-->窗口定义的效果模板，仅在useEffect为true时生效。
   *     <br>默认值：EffectType.DEFAULT
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 14 dynamic
   */
  useEffect(useEffect: boolean, effectType: EffectType): T;

  /**
   * 用于设置组件是否应用<!--Del-->父级[EffectComponent]{@link @global:EffectComponent}或<!--DelEnd-->窗口定义的效果模板。与
   * [useEffect<sup>14+</sup>]{@link CommonMethod#useEffect(useEffect: boolean, effectType: EffectType)}相比，useEffect参数新增
   * 了对undefined类型的支持。<!--Del-->effectType为DEFAULT时，必须在EffectComponent的子组件上使用且EffectComponent需配置特效属性才能生效；<!--DelEnd-->effectType为WINDOW_EFFECT
   * 时，需配合窗口效果模板使用。不在对应容器内使用时，useEffect将不产生任何效果。
   *
   * @param { Optional<boolean> } useEffect - 控制组件是否应用<!--Del-->父级EffectComponent或<!--DelEnd-->窗口定义的效果模板。
   *     <br>useEffect为true时表示应用<!--Del-->父级EffectComponent或<!--DelEnd-->窗口定义的效果模板，具体应用哪种效果模板由effectType参数决定。
   *     <br>useEffect为false时表示不应用效果模板。
   *     <br>默认值：false
   *     <br>当useEffect的值为undefined时，维持该属性上一次生效的取值不变。
   * @param { EffectType } [effectType] - 指定效果模板的类型，应用<!--Del-->父级EffectComponent定义的或<!--DelEnd-->窗口定义的效果模板。
   *     <br>默认值：EffectType.DEFAULT
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 18 dynamic
   */
  useEffect(useEffect: Optional<boolean>, effectType?: EffectType): T;

  /**
   * 用于控制组件是否继承<!--Del-->父级[EffectComponent]{@link @global:EffectComponent}的<!--DelEnd-->特效属性参数，对背景模糊等特效进行绘制合并。
   *
   * @param { boolean } value - 控制组件是否继承<!--Del-->父级[EffectComponent]{@link @global:EffectComponent}的<!--DelEnd-->特效属性参数，从而合并
   *     绘制特效。
   *     <br>useEffect为true时子组件继承<!--Del-->父级[EffectComponent]{@link @global:EffectComponent}的<!--DelEnd-->特效属性参数，为false时子组件不
   *     继承<!--Del-->父级[EffectComponent]{@link @global:EffectComponent}的<!--DelEnd-->特效属性参数。
   *     <br>默认值：false
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  useEffect(value: boolean): T;

  /**
   * 表示是否使用祖先组件[UnionEffectContainer]{@link @global:UnionEffectContainer}的融合效果，即是否作为UnionEffectContainer做形状融合的一部分，参与融合形态计算。
   * 
   * 未设置时，默认不使用祖先组件UnionEffectContainer的融合效果。
   *
   * > **说明：**
   * >
   * > - 多次调用该接口传入GravityCenterOptions参数时，仅最后一次设置的引力中心参数生效。
   *
   * @param { boolean | undefined } value - 表示是否使用祖先组件UnionEffectContainer的融合效果。
   *     <br>取值为true时，当前组件使用祖先组件UnionEffectContainer的融合效果，在祖先组件UnionEffectContainer计算形状时会作为UnionEffectContainer的一部分；若当前组件不存在祖先
   *     UnionEffectContainer，则设置useUnionEffect为true不产生融合效果。
   *     <br>取值为false时，当前组件不使用祖先组件UnionEffectContainer的融合效果。
   *     <br>设置为undefined时恢复为不使用祖先组件UnionEffectContainer的融合效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 23 dynamic
   */
  useUnionEffect(value: boolean | undefined): T;

  /**
   * 表示是否使用祖先组件[UnionEffectContainer]{@link @global:UnionEffectContainer}的融合效果，是否作为UnionEffectContainer做形状融合的一部分，参与融合形态计算。当不存在
   * 祖先组件UnionEffectContainer时，设置该属性不产生效果。
   * 
   * 未设置时，默认不使用祖先组件UnionEffectContainer的融合效果。
   *
   * @param { boolean | undefined } value - 是否使用祖先组件UnionEffectContainer的融合效果。
   *     <br>取值为true时，当前组件使用祖先组件UnionEffectContainer的融合效果，在祖先组件UnionEffectContainer计算形状时会作为UnionEffectContainer的一部分；若当前组件不存在祖先
   *     UnionEffectContainer，则取值为true不产生融合效果。
   *     <br>取值为false时，当前组件不使用祖先组件UnionEffectContainer的融合效果。
   *     <br>设置为undefined时，恢复为不使用祖先组件UnionEffectContainer的融合效果。
   * @param { GravityCenterOptions } [options] - 引力中心参数。
   *     <br>未设置时，不启用引力中心功能。
   *     <br>**说明：**
   *     <br>此参数必须与[unionMode]{@link UnionEffectContainerAttribute#unionMode}一起使用，且
   *     unionMode须为UnionMode.GRAVITY_UNION，同时value须为true时才生效，单独设置或不满足前提条件时不生效。 
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   */
  useUnionEffect(value: boolean | undefined, options?: GravityCenterOptions): T;

  /**
   * 为组件添加背景模糊效果，对组件背后的视觉内容进行采样和模糊处理，支持自定义设置模糊半径和灰阶参数。
   *
   * > **说明：**
   * >
   * > - backgroundBlurStyle、blur和backdropBlur为实时模糊接口，会每帧进行实时渲染，性能负载较高。当模糊内容和模糊半径都不需要变化时，建议使用静态模糊接口blur。
   * >
   * > - backgroundBlurStyle、blur和backdropBlur为实时接口，每帧执行实时渲染，性能负载较大。当模糊内容与模糊半径均无需变动时，推荐采用静态模糊接口blur。最佳实践请参考对比动态模糊与静态模糊中的使用场景。
   *
   * @param { number } value - 为当前组件添加背景模糊效果，入参为模糊半径，模糊半径越大越模糊，为0时不模糊。传入负数时，自动修正为0。
   *     <br>取值范围：[0, +∞)
   *     <br>默认值：0
   * @param { BlurOptions } [options] - 灰阶模糊参数。对图像中的黑白色进行色阶调整，使其趋于灰色，降低黑白对比度，对图像中的彩色调整没有效果。
   *     <br>默认值：grayscale: [0,0] [since 11]
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  backdropBlur(value: number, options?: BlurOptions): T;

  /**
   * 为组件添加背景模糊效果，对组件背后的视觉内容进行采样和模糊处理，支持自定义设置模糊半径和灰阶参数。与
   * [backdropBlur]{@link CommonMethod#backdropBlur(value: number, options?: BlurOptions)}相比，radius参数新增了对undefined类型的支持。
   *
   * @param { Optional<number> } radius - 为当前组件添加背景模糊效果，入参为模糊半径，模糊半径越大越模糊，为0时不模糊。当radius的值为undefined时，恢复为默认无模糊的背景。
   *     <br>取值范围：[0, +∞)
   *     <br>默认值：0
   *     <br>单位：px
   * @param { BlurOptions } [options] - 灰阶模糊参数。对图像中的黑白色进行色阶调整，使其趋于灰色、过渡更为柔和，对图像中的彩色调整没有效果。
   *     <br>默认值：grayscale: [0,0]
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  backdropBlur(radius: Optional<number>, options?: BlurOptions): T;

  /**
   * 为组件添加背景模糊效果，支持自定义设置模糊半径和灰阶参数。与
   * [backdropBlur<sup>18+</sup>]{@link CommonMethod#backdropBlur(radius: Optional<number>, options?: BlurOptions)}相比，新增
   * 了sysOptions参数，即支持系统自适应调节参数。
   *
   * @param { Optional<number> } radius - 为当前组件添加背景模糊效果，入参为模糊半径，模糊半径越大越模糊，为0时不模糊。传入负数时，自动修正为0。
   *     <br>当radius的值为undefined时，恢复为默认无模糊的背景。
   *     <br>取值范围：[0, +∞)
   *     <br>默认值：0
   * @param { BlurOptions } [options] - 灰阶模糊参数。对图像中的黑白色进行色阶调整，使其趋于灰色、过渡更为柔和，对图像中的彩色调整没有效果。
   *     <br>默认值：grayscale: [0,0]
   * @param { SystemAdaptiveOptions } [sysOptions] - 系统自适应调节参数。
   *     <br>默认值：{ disableSystemAdaptation: false }
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 19 dynamic
   */
  backdropBlur(radius: Optional<number>, options?: BlurOptions, sysOptions?: SystemAdaptiveOptions): T;

 /**
   * 设置是否组成节点组。节点组表示当前组件和子组件组成的子树先在离屏画布中渲染，再与父组件融合绘制。设置为节点组后，系统会缓存绘制结果，提升性能。与
   * [freeze]{@link CommonMethod#freeze(value: boolean)}方法相比，renderGroup允许组件属性继续更新（但频繁更新会导致缓存失效），适合需要动态更新且希望缓存优化的场景；
   * freeze完全停止内部属性更新，适合静态内容的稳定缓存优化。但如果节点组内的组件频繁更新，缓存失效，可能导致性能下降。此外，设置为节点组后，当前组件的不透明度不为1时，绘制效果可能有差异。
   * 
   * 不设置该属性时，默认不组成节点组。
   *
   * @param { boolean } value - 设置当前组件和子组件是否组成节点组。
   *     <br> false表示不组成节点组，不进行离屏渲染直接绘制。
   *     <br> true表示当前组件和子组件组成节点组，进行离屏渲染后再与父组件融合绘制。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form [since 12]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  renderGroup(value: boolean): T;

  /**
   * 设置是否组成节点组。节点组表示当前组件和子组件组成的子树先在离屏画布中渲染，再与父组件融合绘制。设置为节点组后，系统会缓存绘制结果，提升性能。但如果节点组内的组件频繁更新，缓存失效，可能导致性能下降。此外，设置为节点组后，当前组件
   * 的不透明度不为1时，绘制效果可能有差异。
   * 
   * > **说明：**
   * >
   * > 与[freeze]{@link CommonMethod#freeze(value: boolean)}不同，renderGroup在缓存绘制结果后仍允许内部属性更新（更新时缓存失效），适用于组件需要动态更新的场景；
   * > freeze则完全停止内部属性更新，适用于组件内容稳定不需要更新的场景。
   * > 与[renderGroup<sup>10+</sup>]{@link CommonMethod#renderGroup(value: boolean)}相比，isGroup参数新增了对undefined类型的支持。
   * 
   * 不设置该属性时，默认不组成节点组。
   *
   * @param { Optional<boolean> } isGroup - 设置当前组件和子组件是否组成节点组。
   *     <br> false表示不组成节点组，不进行离屏渲染直接绘制。
   *     <br> true表示当前组件和子组件组成节点组，进行离屏渲染后再与父组件融合绘制。
   *     <br>当isGroup的值为undefined时，按照不组成节点组处理。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  renderGroup(isGroup: Optional<boolean>): T;

  /**
   * 设置当前组件和其子组件是否从祖先组件的节点组中剔除。需搭配祖先组件设置节点组[renderGroup]{@link CommonMethod#renderGroup(isGroup: Optional<boolean>)}属性使
   * 用，单独使用无效果。
   * 
   * 从节点组剔除后，当前组件和子组件不再影响祖先组件的离屏画布，不会引起节点组的缓存失效，从而达到复用节点组缓存的目的。如果当前组件的显示区域只占节点组绘制内容显示区域的一部分，且当前组件及子组件的显示效果频繁更新，设置
   * excludeFromRenderGroup属性有助于绘制性能优化。
   * 
   * 不设置该属性时，默认当前组件和其子组件不从祖先组件的节点组中剔除。
   * 
   * > **说明：**
   * >
   * > 设置excludeFromRenderGroup为true的组件及其子组件的绘制内容不能超过该组件本身的边界范围，否则会出现显示内容被裁剪的问题。例如当子组件通过
   * > [translate]{@link CommonMethod#translate(value: TranslateOptions)}或
   * > [scale]{@link CommonMethod#scale(value: ScaleOptions)}等属性导致子组件超出当前组件范围，或当前组件上有
   * > [shadow]{@link CommonMethod#shadow(value: ShadowOptions | ShadowStyle)}、
   * > [pixelStretchEffect]{@link CommonMethod#pixelStretchEffect(options: PixelStretchEffectOptions)}等属性导致当前组件的绘制内容超出组件
   * > 边界时，可能出现显示内容被裁剪的问题。此类场景不应设置excludeFromRenderGroup属性为true。
   *
   * @param { boolean | undefined } exclude - 设置当前组件及其子组件是否从祖先组件的节点组中剔除。
   *     <br>true表示当前组件及其子组件从祖先组件的节点组中剔除，不属于祖先组件的节点组；false表示当前组件及其子组件归属于祖先组件的节点组。
   *     <br>当exclude的值为undefined时，按false处理。
   *     <br>**说明：**
   *     <br>需搭配祖先组件设置节点组renderGroup属性使用，单独使用无效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 22 dynamic
   */
  excludeFromRenderGroup(exclude: boolean | undefined): T;

  /**
   * 设置当前控件和子控件是否整体离屏渲染绘制后重复绘制缓存，不再进行内部属性更新。当freeze设置为true时，组件属性更新将被冻结；若需恢复属性更新，需先将freeze设置为false。
   * 
   * > **说明：**
   * >
   * > 从API version 20开始，该接口支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { boolean } value - 设置当前控件和子控件是否整体离屏渲染绘制后重复绘制缓存，不再进行内部属性更新。当前控件的不透明度不为1时绘制效果可能有差异。
   *     <br>默认值：false 
   *     <br> true时离屏渲染绘制后重复绘制缓存，false时离屏渲染绘制后不重复绘制缓存。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  freeze(value: boolean): T;

  /**
   * 设置当前控件和子控件是否整体离屏渲染绘制后重复绘制缓存，不再进行内部属性更新。当freeze设置为true时，组件属性更新将被冻结；若需恢复属性更新，需先将freeze设置为false。与
   * [freeze]{@link CommonMethod#freeze(value: boolean)}相比，freeze参数新增了对undefined类型的支持。
   * 
   * > **说明：**
   * >
   * > 从API version 20开始，该接口支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { Optional<boolean> } freeze - 设置当前控件和子控件是否整体离屏渲染绘制后重复绘制缓存，不再进行内部属性更新。当前控件的不透明度不为1时绘制效果可能有差异。
   *     <br>默认值：false
   *     <br> true时离屏渲染绘制后重复绘制缓存，false时离屏渲染绘制后不重复绘制缓存。
   *     <br>当freeze的值为undefined时，维持之前取值。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 18 dynamic
   */
  freeze(freeze: Optional<boolean>): T;

  /**
   * 设置组件平移。
   *
   * @param { TranslateOptions } value - 可使组件在以组件左上角为坐标原点的[组件坐标系](docroot://ui/arkui-glossary.md#组件坐标系)中进行移动（坐标系如下图所示）。其
   *     中，x、y、z的值分别表示在对应轴移动的距离，值为正时表示向对应轴的正向移动，值为负时表示向对应轴的反向移动。移动距离支持数字和字符串（比如'10px'，'10%'）两种类型。
   *     <br>默认值：
   *     <br>{
   *     <br>x: 0,
   *     <br>y: 0,
   *     <br>z: 0
   *     <br>}
   *     <br>单位：vp
   *     <br>![coordinates](docroot://reference/apis-arkui/arkui-ts/figures/coordinates.png)
   *     <br>**说明：**
   *     <br>z轴方向移动时由于观察点位置不变，z的值接近观察点组件会有放大效果，远离则缩小。
   *     <br>![coordinateNode](docroot://reference/apis-arkui/arkui-ts/figures/coordinateNote.png)
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  translate(value: TranslateOptions): T;

  /**
   * 设置组件平移。与[translate]{@link CommonMethod#translate(value: TranslateOptions)}相比，translate参数新增了对undefined类型的支持。
   *
   * @param { Optional<TranslateOptions> } translate - 可使组件在以组件左上角为坐标原点的[组件坐标系](docroot://ui/arkui-glossary.md#组件坐标系)中进行
   *     移动（坐标系如下图所示）。其中，x，y，z的值分别表示在对应轴移动的距离，值为正时表示向对应轴的正向移动，值为负时表示向对应轴的反向移动。移动距离支持数字和字符串（比如'10px'，'10%'）两种类型。
   *     <br>默认值：
   *     <br>{
   *     <br>x: 0,
   *     <br>y: 0,
   *     <br>z: 0
   *     <br>}
   *     <br>单位：vp
   *     <br>![coordinates](docroot://reference/apis-arkui/arkui-ts/figures/coordinates.png)
   *     <br>**说明：**
   *     <br>z轴方向移动时由于观察点位置不变，z的值接近观察点组件会有放大效果，远离则缩小。
   *     <br>![coordinateNode](docroot://reference/apis-arkui/arkui-ts/figures/coordinateNote.png)
   *     <br>当translate的值为undefined时，恢复为无平移效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  translate(translate: Optional<TranslateOptions>): T;

  /**
   * 设置组件缩放。
   *
   * @param { ScaleOptions } value - 可以分别设置X轴、Y轴、Z轴的缩放比例，默认值为1，同时可以通过centerX和centerY设置缩放的中心点。
   *     <br>默认值：
   *     <br>{
   *     <br>x: 1,
   *     <br>y: 1,
   *     <br>z: 1,
   *     <br>centerX:'50%',
   *     <br>centerY:'50%'
   *     <br>}
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  scale(value: ScaleOptions): T;

  /**
   * 设置组件缩放。与[scale]{@link CommonMethod#scale(value: ScaleOptions)}相比，options参数新增了对undefined类型的支持。
   *
   * @param { Optional<ScaleOptions> } options - 可以分别设置X轴、Y轴、Z轴的缩放比例，默认值为1，同时可以通过centerX和centerY设置缩放的中心点。
   *     <br>默认值：
   *     <br>{
   *     <br>x: 1,
   *     <br>y: 1,
   *     <br>z: 1,
   *     <br>centerX:'50%',
   *     <br>centerY:'50%'
   *     <br>}
   *     <br>当options的值为undefined时，恢复为无缩放效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  scale(options: Optional<ScaleOptions>): T;

  /**
   * 默认占用列数。
   *
   * @param { number } value - 默认占用列数，指useSizeType属性没有设置对应尺寸的列数（span）时，占用的栅格列数，需为非负整数。传入负数或超出GridContainer总列数时，使用默认值1。
   * <br>**说明：**<br>- 调用该属性时，其父组件或祖先组件必须是GridContainer。<br>- 设置了栅格span属性，组件的宽度由栅格布局决定。
   * <br>默认值：1
   * @returns { T }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamiconly
   * @deprecated since 14
   * @useinstead grid_col/GridColInterface and grid_row/GridRowInterface
   */
  gridSpan(value: number): T;

  /**
   * 默认偏移列数。
   *
   * @param { number } value - 默认偏移列数，指useSizeType属性没有设置对应尺寸的偏移（offset）时，当前组件沿着父组件Start方向偏移的列数，即组件起始位置相对于父组件Start方向偏移n列，需为非负整数。
   *     传入负数时，使用默认值0。当useSizeType设置了对应尺寸的offset时，gridOffset设置无效。
   *     <br>**说明：**<br>- 调用该属性时，其父组件或祖先组件必须是GridContainer。
   *     <br>- 配置该属性后，当前组件在父组件水平方向的布局不再跟随父组件原有的布局方式，而是沿着父组件的Start方向偏移一定位移。
   *     <br>- 偏移位移&nbsp;=&nbsp;（列宽&nbsp;+&nbsp;间距）\*&nbsp;偏移列数。
   *     <br>- 设置了偏移(gridOffset)的组件之后的兄弟组件会根据该组件进行相对布局。
   *     <br>默认值：0
   * @returns { T }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamiconly
   * @deprecated since 14
   * @useinstead grid_col/GridColInterface and grid_row/GridRowInterface
   */
  gridOffset(value: number): T;

  /**
   * 设置组件旋转。
   * 
   * > **说明：**
   * >
   * > 当组件同时设置了rotate和scale属性时，centerX和centerY的取值会发生冲突，此时centerX和centerY的值以属性链中后设置的属性值为准。
   *
   * @param { RotateOptions } value - 可使组件在以组件左上角为坐标原点的[组件坐标系](docroot://ui/arkui-glossary.md#组件坐标系)中进行旋转（坐标系如下图所示）。其中，(
   *     x, y, z)指定一个矢量，作为旋转轴。
   *     <br>旋转轴和旋转中心点都基于坐标系设定，组件发生位移时，坐标系不会随之移动。
   *     <br>默认值: 在x、y、z都不指定时，x、y、z的默认值分别为0、0、1。指定了x、y、z任何一个值时，x、y、z中未指定的值默认为0。
   *     <br>{
   *     <br>centerX: '50%',
   *     <br>centerY: '50%',
   *     <br>centerZ: 0,
   *     <br>perspective: 0
   *     <br>}
   *     <br>centerX、centerY、centerZ的单位为vp，perspective的单位为px
   *     <br>![coordinates](docroot://reference/apis-arkui/arkui-ts/figures/coordinates.png)
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  rotate(value: RotateOptions): T;

  /**
   * 设置组件旋转。与[rotate]{@link CommonMethod#rotate(value: RotateOptions)}相比，options参数新增了对undefined类型的支持。
   *
   * @param { Optional<RotateOptions> } options - 可使组件在以组件左上角为坐标原点的[组件坐标系](docroot://ui/arkui-glossary.md#组件坐标系)中进行旋转（坐标
   *     系如下图所示）。其中，（x, y, z）指定一个矢量，作为旋转轴。
   *     <br>旋转轴和旋转中心点都基于坐标系设定，组件发生位移时，坐标系不会随之移动。
   *     <br>默认值: 在x、y、z都不指定时，x、y、z的默认值分别为0、0、1。指定了x、y、z任何一个值时，x、y、z中未指定的值默认为0。
   *     <br>{
   *     <br>centerX: '50%',
   *     <br>centerY: '50%',
   *     <br>centerZ: 0,
   *     <br>perspective: 0
   *     <br>}
   *     <br>centerX、centerY、centerZ的单位为vp，perspective的单位为px
   *     <br>![coordinates](docroot://reference/apis-arkui/arkui-ts/figures/coordinates.png)。
   *     <br>当options的值为undefined时，恢复为无旋转效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  rotate(options: Optional<RotateOptions>): T;

  /**
   * 设置组件旋转效果。与[rotate]{@link CommonMethod#rotate(options: Optional<RotateOptions>)}相比，options参数新增了对RotateAngleOptions类型
   * 的支持。
   *
   * @param { Optional<RotateOptions | RotateAngleOptions> } options - RotateOptions可使组件在以组件左上角为坐标原点的
   *     [组件坐标系](docroot://ui/arkui-glossary.md#组件坐标系)中进行旋转（坐标系如下图所示）。其中，(x, y, z)指定一个矢量，作为旋转轴。
   *     <br>旋转轴和旋转中心点都基于[组件坐标系](docroot://ui/arkui-glossary.md#组件坐标系)设定，组件发生位移时，坐标系不会随之移动。
   *     <br>默认值：在x、y、z都不指定时，x、y、z的默认值分别为0、0、1。指定了x、y、z任何一个值时，x、y、z中未指定的值默认为0。
   *     <br>{
   *     <br>centerX: '50%',
   *     <br>centerY: '50%',
   *     <br>centerZ: 0,
   *     <br>perspective: 0
   *     <br>}
   *     <br>RotateAngleOptions可使组件在以组件左上角为坐标原点的[组件坐标系](docroot://ui/arkui-glossary.md#组件坐标系)中进行旋转（坐标系如下图所示）。其中，(angleX,
   *      angleY, angleZ)指定三个轴方向上的旋转角。
   *     <br>旋转中心点都基于[组件坐标系](docroot://ui/arkui-glossary.md#组件坐标系)设定，组件发生位移时，坐标系不会随之移动。
   *     <br>默认值：
   *     <br>{
   *     <br>angleX:0,
   *     <br>angleY:0,
   *     <br>angleZ:0,
   *     <br>centerX: '50%',
   *     <br>centerY: '50%',
   *     <br>centerZ: 0,
   *     <br>perspective: 0
   *     <br>}
   *     <br>![coordinates](docroot://reference/apis-arkui/arkui-ts/figures/coordinates.png)
   *     <br>当options的值为undefined时，恢复为无旋转效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 20 dynamic
   */
  rotate(options: Optional<RotateOptions | RotateAngleOptions>): T;

  /**
   * 设置组件的二维变换矩阵。当涉及包含透视效果的三维变换时，transform接口显示效果可能有误，应使用[transform3D]{@link CommonMethod#transform3D}接口。
   *
   * @param { object } value - 设置当前组件的变换矩阵。object当前仅支持[Matrix4Transit]{@link @ohos.matrix4:matrix4.Matrix4Transit}矩阵对象类
   *     型。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  transform(value: object): T;

  /**
   * 设置二维变换矩阵。包含三维变换时应使用[transform3D]{@link CommonMethod#transform3D}接口。与
   * [transform]{@link CommonMethod#transform(value: object)}相比，transform<sup>18+</sup>参数新增了对undefined类型的支持。
   *
   * @param { Optional<object> } transform - 设置当前组件的变换矩阵。object当前仅支持
   *     [Matrix4Transit]{@link @ohos.matrix4:matrix4.Matrix4Transit}矩阵对象类型。
   *     <br>当transform的值为undefined时，恢复为单位矩阵的效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  transform(transform: Optional<object>): T;

  /**
   * 当涉及包含透视效果的三维变换时，transform接口因仅处理二维变换，显示效果可能与预期不一致，推荐使用transform3D接口。
   *
   * @param { Optional<Matrix4Transit> } transform - 设置组件的三维变换矩阵，组件将按照该矩阵进行三维空间变换。当transform的值为undefined时，恢复为单位矩阵的效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  transform3D(transform: Optional<Matrix4Transit>): T;

  /**
   * 组件挂载后触发此回调。
   * > **说明：**
   * >
   * > 回调的调用时机有可能发生在组件布局渲染后。
   *
   * @param { function } event - onAppear事件的回调函数，表示组件已挂载显示。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  onAppear(event: () => void): T;

  /**
   * 组件消失时触发此回调。
   *
   * @param { function } event - onDisAppear事件的回调函数，表示组件已消失。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  onDisAppear(event: () => void): T;

  /**
   * 组件挂载到组件树时触发此回调。由于以下说明中的限制，建议使用[onAppear]{@link CommonMethod#onAppear}替代此接口。
   * 
   * > **说明：**
   * >
   * > - 回调在组件布局渲染前调用。
   * >
   * > - 不允许在回调中对组件树进行变更，例如启动动画或使用if-else变更组件树结构。
   *
   * @param { Callback<void> } callback - onAttach事件的回调函数，表示组件已经挂载至组件树。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onAttach(callback: Callback<void>): T;

  /**
   * 组件从组件树卸载时触发此回调。建议使用[onDisAppear]{@link CommonMethod#onDisAppear}替代此接口。
   *
   * @param { Callback<void> } callback - onDetach事件的回调函数，表示组件已经从组件树卸载。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onDetach(callback: Callback<void>): T;

  /**
   * 组件区域变化时触发该回调。仅会响应由布局变化所导致的组件大小、位置发生变化时的回调。
   *
   * 由绘制变化所导致的渲染属性变化不会响应回调，如[translate]{@link CommonMethod#translate(value: TranslateOptions)}、
   * [offset]{@link CommonMethod#offset}、[markAnchor]{@link CommonMethod#markAnchor}、
   * [scale]{@link CommonMethod#scale(value: ScaleOptions)}、[transform]{@link CommonMethod#transform(value: object)}。若组件
   * 自身位置由绘制变化决定也不会响应回调，如[bindSheet]{@link CommonMethod#bindSheet}。
   *
   * > **说明：**
   * >
   * > 当组件同时绑定onAreaChange事件和[position]{@link CommonMethod#position}属性时，onAreaChange事件响应设置
   * > [Position]{@link Position}类型的position属性变化，不响应设置[Edges]{@link Edges}和[LocalizedEdges]{@link LocalizedEdges}
   * > 类型的position属性变化。
   *
   * @param { function } event - 组件区域变化时触发的回调，oldValue为目标元素变化之前的宽高、相对于父元素的坐标，以及目标元素左上角在当前窗口坐标系中的位置坐标。newValue为目标元素变化之后的宽高、相对于父元素的坐标，以及目标元素左上角在当前窗口坐标系中的位置坐标。
   * @returns { T } 返回当前组件，可用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  onAreaChange(event: (oldValue: Area, newValue: Area) => void): T;

  /**
   * 组件区域变化时触发该回调，可通过[AreaChangeOptions](#areachangeoptions)中的expectedUpdateInterval设置触发回调的间隔。仅会响应由布局变化所导致的组件大小、位置发生变化时的回调。由绘制变化所导致的渲染属性变化不会响应回调，如[translate]{@link CommonMethod#translate(value: TranslateOptions)}、[offset]{@link CommonMethod#offset}、[markAnchor]{@link CommonMethod#markAnchor}、[scale]{@link CommonMethod#scale(value: ScaleOptions)}、[transform]{@link CommonMethod#transform(value: object)}。若组件自身位置由绘制变化决定也不会响应回调，如[bindSheet]{@link CommonMethod#bindSheet}。
   *
   * >  **说明：**
   * >
   * > 当组件同时绑定onAreaChange事件和[position]{@link CommonMethod#position}属性时，onAreaChange事件响应设置[Position]{@link Position}类型的position属性变化，不响应设置[Edges]{@link Edges}和[LocalizedEdges]{@link LocalizedEdges}类型的position属性变化。
   *
   * @param { AreaChangeCallback } event - onAreaChange事件的回调函数。组件显示的尺寸、位置发生变化时触发该回调。
   * @param { AreaChangeOptions } [options] - 区域变化相关的配置参数，用于设置区域变化回调的计算时间间隔。可通过expectedUpdateInterval设置回调触发间隔，单位为ms；未传入options时，expectedUpdateInterval按照默认值1000处理。
   * @returns { T } 返回当前组件，可用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  onAreaChange(event: AreaChangeCallback, options?: AreaChangeOptions): T;

  /**
   * 控制组件的显示或隐藏。当未设置visibility时，组件默认为显示。
   *
   * @param { Visibility } value - 控制当前组件显示或隐藏。根据具体场景需要可使用
   *     [条件渲染](docroot://ui/rendering-control/arkts-rendering-control-ifelse.md)代替。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  visibility(value: Visibility): T;

  /**
   * 设置组件在父容器剩余空间中所占的比例。仅作为Flex、Column、Row和DynamicLayout容器的子组件时支持设置此属性。设置后组件会根据比例扩展占据父容器的剩余空间。当父容器为Column、Row时，需设置主轴方向的尺寸。Column和Row在未设置主轴尺寸（width/height/size）时仍遵守默认布局行为，在主轴上自适应子组件尺寸，此时可能影响flexGrow的剩余空间分配效果。设置该属性会触发二次布局，在对性能有严格要求的场景下建议使用[layoutWeight()]{@link CommonMethod#layoutWeight}替代。
   *
   * @param { number } value - 设置父容器在主轴方向（行布局为水平方向，列布局为垂直方向）上的剩余空间分配给此属性所在组件的比例。值为0表示不参与剩余空间分配，保持原有尺寸；值大于0时，按照比例分配父容器的剩余空间，值越大分配的空间越多。<br/>
   *     取值范围：[0, +∞)<br/>
   *     默认值：0<br/>
   *     父容器为[Column]{@link @global:Column}、[Row]{@link @global:Row}时，需设置主轴方向的尺寸（[width()]{@link CommonMethod#width}/[height()]{@link CommonMethod#height}/[size()]{@link CommonMethod#size}），否则可能影响flexGrow的剩余空间分配效果。<br/>
   *     [constraintSize()]{@link CommonMethod#constraintSize}限制组件的尺寸范围，当flexGrow扩展后的组件尺寸超出constraintSize的最大限制时，会被constraintSize约束。<br/>
   *     设置异常值时，该属性为默认值。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  flexGrow(value: number): T;

  /**
   * 设置父容器空间不足时，压缩尺寸分配给此属性所在组件的比例。仅作为Flex、Column、Row和DynamicLayout容器的子组件时支持设置此属性。当父容器为Column、Row时，父容器需设置主轴方向的尺寸（即width/height/size），此时flexShrink才生效。Column和Row在未设置主轴尺寸（width/height/size）时仍遵守默认布局行为，在主轴上自适应子组件尺寸，此时flexShrink不生效。设置该属性会触发二次布局，在对性能有严格要求的场景下建议使用[layoutWeight()]{@link CommonMethod#layoutWeight}替代。
   *
   * >  **说明：**
   * >
   * >  使用[getInspectorByKey()]{@link getInspectorByKey}获取flexShrink属性时，如果该节点未设置flexShrink属性，默认返回1（与Flex容器的默认值一致，与Column、Row容器的默认值0不同）。
   *
   * @param { number } value - 设置父容器空间不足时，压缩尺寸分配给此属性所在组件的比例。值为0表示该组件不参与压缩；值大于0时，按照比例压缩，值越大压缩量越大。<br/>
   *     父容器为[Column]{@link @global:Column}、[Row]{@link @global:Row}时，默认值：0，取值范围：[0, +∞)。<br/>
   *     父容器为[Flex]{@link @global:Flex}时，默认值：1，取值范围：[0, +∞)。<br/>
   *     [constraintSize()]{@link CommonMethod#constraintSize}限制组件的尺寸范围。[Column]{@link @global:Column}和[Row]{@link @global:Row}即使设置了[constraintSize()]{@link CommonMethod#constraintSize}，在父容器未设置主轴尺寸（[width()]{@link CommonMethod#width}/[height()]{@link CommonMethod#height()}/[size()]{@link CommonMethod#size}）时仍遵守默认布局行为，在主轴上自适应子组件尺寸，此时flexShrink不生效。<br/>
   *     设置异常值时，该属性为默认值。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  flexShrink(value: number): T;

  /**
   * 设置组件的基准尺寸。仅作为Flex、Column、Row和DynamicLayout容器的子组件时支持设置此属性。设置后组件会以该基准尺寸作为初始尺寸参与布局计算。当父容器为Column、Row时，需设置主轴方向的尺寸。Column和Row在未设置主轴尺寸（width/height/size）时仍遵守默认布局行为，在主轴上自适应子组件尺寸，此时可能影响flexBasis的效果。
   *
   * @param { number | string } value - 设置组件在父容器主轴方向上的基准尺寸。<br/>
   *     默认值：'auto'（表示组件在主轴方向上的基准尺寸为组件原本的大小）。<br/>
   *     string类型：不允许设置百分比字符串。可选值：可以转化为数字的字符串（如'10'）、带长度单位的字符串（如'10px'）或'auto'。传入不符合要求的字符串时，按默认值'auto'处理。<br/>
   *     number：取值范围(0,+∞)，单位为vp（virtual pixel，虚拟像素）。<br/>
   *     设置异常值时，该属性按默认值'auto'处理。<br/>
   *     [constraintSize()]{@link CommonMethod#constraintSize}限制组件的尺寸范围，当flexBasis设置的基准尺寸超出constraintSize的限制范围时，会被constraintSize约束。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  flexBasis(value: number | string): T;

  /**
   * 子组件在父容器交叉轴（与主轴垂直的方向）的对齐格式，设置后会覆盖父容器的alignItems设置。仅[Flex]{@link @global:Flex}、Column、Row、DynamicLayout和GridRow容器支持此属性。
   *
   * > **说明：**
   * >
   * > 当父容器为[Flex]{@link @global:Flex}时，alignSelf仅在父容器设置FlexWrap.NoWrap时生效；设置FlexWrap.Wrap或FlexWrap.WrapReverse时不生效。
   *
   * @param { ItemAlign } value - 子组件在父容器交叉轴的对齐格式，会覆盖[Flex]{@link @global:Flex}、[Column]{@link @global:Column}、[Row]{@link @global:Row}、[DynamicLayout]{@link @ohos.arkui.components.ArkDynamicLayout}、[GridRow]{@link @global:GridRow}布局容器中的alignItems设置。当子组件需要与父容器中其他子组件不同的对齐方式时使用（典型场景：父容器中大部分子组件居中对齐，但某个子组件需要顶部或底部对齐；或需要为单个子组件指定特殊的对齐方式）。<br/>
   *     [GridCol]{@link GridCol}可以绑定alignSelf属性来改变它自身在交叉轴方向上的布局。<br/>
   *     默认值：ItemAlign.Auto（表示继承父容器的对齐设置）
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  alignSelf(value: ItemAlign): T;

  /**
   * 单独设置Stack组件中子组件的对齐方式，仅当父组件为Stack时生效。与align属性同时使用时，layoutGravity优先级更高，
   * 支持[attributeModifier()]{@link CommonMethod#attributeModifier}动态设置属性方法。
   *
   * @param { LocalizedAlignment } alignment - 指定设置在Stack组件中子组件的对齐规则。<br/>
   *     默认值：LocalizedAlignment.CENTER 。说明：当传入异常值时，按默认值处理。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 20 dynamic
   */
  layoutGravity(alignment: LocalizedAlignment): T;

  /**
   * 设置当前组件在Row/Column/Flex(单行)容器中显示的优先级，优先级由数值的整数部分决定，整数部分越大优先级越高。
   *
   * 适用于响应式布局中根据父容器空间动态显示/隐藏子组件的场景。例如，在不同屏幕尺寸下优先显示重要内容，隐藏次要内容。
   *
   * @param { number } value - 设置当前组件在布局容器中显示的优先级，取值范围[0, +∞)。<br/>
   *     默认值：1<br/>
   *     **说明：**<br/>
   *     仅在[Row]{@link @global:Row}/[Column]{@link @global:Column}/[Flex(单行)]{@link @global:Flex}容器组件中生效。
   *     <br/>
   *     当容器空间有限，需要控制组件显示顺序或隐藏低优先级组件时使用（如在Flex容器中根据空间大小动态显示内容）。
   *     建议根据组件重要性设置优先级，关键组件设置较大的值（如2-10），次要组件设置较小的值（如1）。<br/>
   *     小数点后的数字不影响优先级。不大于1的所有值优先级相同。大于1时，displayPriority的整数部分越大，优先级越高；
   *     同一整数区间内的值优先级相同。例如：0.5和1.0优先级相同（均不大于1）；1.5和1.9优先级相同（整数部分均为1）；
   *     2.0和2.9优先级相同（整数部分均为2），且高于1.x的优先级。<br/>
   *     若父容器空间不足，隐藏低优先级子组件。若某一优先级级别的子组件被隐藏，则所有更低优先级的子组件也都会被隐藏。
   * @returns { T } 返回当前组件实例，支持链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  displayPriority(value: number): T;

  /**
   * 设置组件的堆叠顺序。
   *
   * @param { number } value - 同一容器中兄弟组件显示层级关系。zIndex值越大，显示层级越高，即zIndex值大的组件会覆盖在zIndex值小的组件上方；不同容器内的组件无法根据zIndex值改变跨容器显示层级。当不涉及新增或减少兄弟节点，动态改变zIndex时会在zIndex改变前层级顺序的基础上进行稳定排序；涉及新增或减少兄弟节点时，zIndex值越大，显示层级越高，zIndex值相等时将按声明顺序显示，即后声明的组件会覆盖在先声明的组件上方。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  zIndex(value: number): T;

  /**
   * 设置共享元素转场动效。该转场仅发生在@ohos.router页面路由跳转时。
   * 
   * > **说明：**
   * >
   * > - sharedTransition需与[PageTransitionEnter]{@link PageTransitionEnter}和
   * > [PageTransitionExit]{@link PageTransitionExit}配合使用，共同控制页面转场动画效果。
   * >
   * > - 当PageTransitionEnter/PageTransitionExit设置type为RouteType.None、duration为0时，页面整体无转场动画，仅显示共享元素转场动效。
   * >
   * > - 当未配置PageTransition时，页面默认转场动画与共享元素转场动效同时播放，可能出现视觉叠加效果。
   *
   * @param { string } id - 两个页面中id值相同且不为空字符串的组件即为共享元素，在页面转场时可显示共享元素转场动效。传入空字符串时不产生共享元素转场动效。
   * @param { sharedTransitionOptions } options - 共享元素转场动效参数。未设置时使用默认转场动画参数。各参数具体默认值参考
   *     [sharedTransitionOptions]{@link sharedTransitionOptions}。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  sharedTransition(id: string, options?: sharedTransitionOptions): T;

  /**
   * 设置当前组件绘制区域内主轴方向上的布局，支持[attributeModifier()]{@link attributeModifier}动态设置属性方法。
   *
   * @param { Direction } value - 设置当前组件绘制区域内主轴方向上的布局。<br/>属性配置为auto的时候，按照系统语言方向进行布局。<br/>该属性在Column组件上不生效。<br/>默认值：Direction.Auto
   *     <br/>direction取undefined或null时按默认值处理。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  direction(value: Direction): T;

  /**
   * 设置当前组件绘制区域内的子组件的对齐方式，支持[attributeModifier()]{@link attributeModifier}动态设置属性方法。
   *
   * @param { Alignment } value - 设置当前组件绘制区域内的子组件的对齐方式。<br/>
   *     只在[Stack]{@link Stack}、[FolderStack]{@link FolderStack}、[Shape]{@link Shape}、[Button]{@link Button}、
   *     [Marquee]{@link Marquee}、[StepperItem]{@link StepperItem}、[Text]{@link Text}、[TextArea]{@link TextArea}、
   *     [TextInput]{@link TextInput}、[RichEditor]{@link RichEditor}、[Hyperlink]{@link Hyperlink}、
   *     [SymbolGlyph]{@link SymbolGlyph}、[ListItem]{@link ListItem}、[GridItem]{@link GridItem}、
   *     [Scroll]{@link Scroll}、[FlowItem]{@link FlowItem}、[ImageAnimator]{@link ImageAnimator}、
   *     [LoadingProgress]{@link LoadingProgress}、[PatternLock]{@link PatternLock}、[Progress]{@link Progress}、
   *     [QRCode]{@link QRCode}、[TextClock]{@link TextClock}、[TextTimer]{@link TextTimer}、
   *     [MenuItem]{@link StMenuItemack}、[Toggle]{@link Toggle}、[Checkbox]{@link Checkbox}、[NodeContainer]{@link
   *     NodeContainer}中生效，其中和文本相关的组件[Marquee]{@link Marquee}、[Text]{@link Text}、
   *     [TextArea]{@link TextArea}、[TextInput]{@link TextInput}、[RichEditor]{@link RichEditor}、
   *     [Hyperlink]{@link Hyperlink}的align结果参考[textAlign()]{@link textAlign}。<br/>
   *     不支持textAlign属性的组件则无法设置水平方向的文字对齐。<br/>
   *     默认值：Alignment.Center<br/>
   *     **说明：** <br/>
   *     该属性在[Stack]{@link Stack}组件上支持镜像能力，在其他组件上不支持镜像能力。<br/>
   *     在[Stack]{@link Stack}中该属性与alignContent效果一致，只能设置子组件在当前组件内的对齐方式。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  align(value: Alignment): T;

  /**
   * 设置当前组件绘制区域内的子组件的对齐方式，增加支持镜像的能力，支持[attributeModifier()]{@link attributeModifier}
   * 动态设置属性方法。
   *
   * @param { Alignment | LocalizedAlignment } alignment - 设置当前组件绘制区域内的子组件的对齐方式，
   *     增加支持镜像的能力。<br/>
   *     [LocalizedAlignment]{@link LocalizedAlignment}只在[Shape]{@link Shape}、[Button]{@link Button}、
   *     [GridItem]{@link GridItem}、[FlowItem]{@link FlowItem}、[ImageAnimator]{@link ImageAnimator}、
   *     [LoadingProgress]{@link LoadingProgress}、[PatternLock]{@link PatternLock}、[Progress]{@link Progress}、
   *     [QRCode]{@link QRCode}、[TextClock]{@link TextClock}、[TextTimer]{@link TextTimer}、
   *     [StepperItem]{@link StepperItem}、[MenuItem]{@link MenuItem}、[Toggle]{@link MenuItem}、
   *     [Checkbox]{@link Checkbox}、[ListItem]{@link
   *     ListItem}中有效果。<br/>
   *     其中，除[ListItem]{@link
   *     ListItem}与Alignment的效果保持一致以外，其他组件镜像切换均生效；其他设置
   *     [LocalizedAlignment]{@link LocalizedAlignment}无效果的组件按其默认效果显示。<br/>
   *     默认值：Alignment.Center、[LocalizedAlignment]{@link LocalizedAlignment}.CENTER<br/>
   *     设置异常值按默认值处理，效果为居中显示。<br/>
   *     **说明：** <br/>
   *     Alignment类型不支持镜像能力；[LocalizedAlignment]{@link LocalizedAlignment}类型支持镜像能力，
   *     选择[LocalizedAlignment]{@link LocalizedAlignment}中的枚举值，根据direction或系统语言方向的改变实现镜像切换。
   *     其中direction的优先级高于系统语言方向，当设置direction且不为auto时，
   *     [LocalizedAlignment]{@link LocalizedAlignment}的镜像按照direction进行布局；当设置direction为auto或未设置时，
   *     [LocalizedAlignment]{@link LocalizedAlignment}的镜像按照系统语言方向进行布局。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 20 dynamic
   */
  align(alignment: Alignment | LocalizedAlignment): T;

  /**
   * 绝对定位，确定子组件相对父组件内容区的位置，支持[attributeModifier()]{@link attributeModifier}动态设置属性方法。
   *
   * > **说明：**
   * >
   * > - position对位置的影响作用在组件的尺寸测量完成之后。
   * > - 当父组件为[Row]{@link @global:Row}、[Column]{@link @global:Column}或[Flex]{@link Flex}时，设置position的子组件不占位。在上述场景中，如果父组件包含的所有子组件均设置了position，
   * > 此时父组件尺寸无法通过其他子组件确定，将基于尺寸(0, 0)进行布局测算。
   * > - Position类型基于父组件内容区左上角确定位置；Edges类型基于父组件内容区四边确定位置，
   * > top/left/right/bottom分别为组件各边距离父组件内容区相应边的边距，通过边距来确定组件相对于父组件内容区的位置；
   * > LocalizedEdges类型基于父组件内容区四边确定位置，支持镜像模式。
   * > - 本属性适用于置顶显示、悬浮按钮等组件在父组件中位置固定的场景。
   * > - 本属性不支持在宽高为零的布局组件上设置。
   * > - 当父组件为[RelativeContainer]{@link @global:RelativeContainer}，且子组件设置了alignRules属性时，
   * > 子组件的position属性不生效。
   * > - 若本属性所在组件的父组件未设置固定宽高，那么本组件会参考第一个设置固定宽高的祖先组件进行绝对定位。
   *
   * @param { Position } value - 绝对定位，确定子组件相对父组件内容区的位置，
   *     父组件内容区的大小为父组件大小减去[border()]{@link CommonMethod#border}、[padding()]{@link CommonMethod#padding}、
   *     [safeAreaPadding()]{@link CommonMethod#safeAreaPadding}后提供给子组件可布局的内容区域大小。<br/>
   *     设置异常值时该属性不生效。[since 12]
   * @param { Position | Edges | LocalizedEdges } value - 绝对定位，确定子组件相对父组件内容区的位置，
   *     父组件内容区的大小为父组件大小减去[border()]{@link border}、[padding()]{@link padding}、
   *     [safeAreaPadding()]{@link safeAreaPadding}后提供给子组件可布局的内容区域大小。<br/>
   *     设置异常值时该属性不生效。[since 12]
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  position(value: Position | Edges | LocalizedEdges): T;

  /**
   * 设置元素在位置定位时的锚点，支持[attributeModifier()]{@link CommonMethod#attributeModifier}动态设置属性方法。
   *
   * @param { Position } value - 设置元素在位置定位时的锚点，基于position或offset的初始位置，进行进一步的偏移调整。
   * <br/>设置.position({x: value1, y: value2}).markAnchor({x: value3, y: value4})，效果等于设置.position({x: value1 - value3, y: value2 - value4})，offset同理。
   * <br/>单独设置.markAnchor({x: value1, y: value2})，效果等于设置.offset({x: -value1, y: -value2})。
   * <br/>API version 9及以前，默认值为：{x: 0, y: 0}
   * <br/>API version 10：无默认值。 
   * <br/>设置异常值时该属性不生效。[since 7 - 11]
   * @param { Position | LocalizedPosition } value - 设置元素在位置定位时的锚点，基于position或offset的初始位置，进行进一步的偏移调整。
   * <br/>设置.position({x: value1, y: value2}).markAnchor({x: value3, y: value4})，效果等于设置.position({x: value1 - value3, y: value2 - value4})，offset同理。
   * <br/>单独设置.markAnchor({x: value1, y: value2})，效果等于设置.offset({x: -value1, y: -value2})。
   * <br/>API version 9及以前，默认值为：{x: 0, y: 0}
   * <br/>API version 10：无默认值。 
   * <br/>设置异常值时该属性不生效。 [since 12]
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  markAnchor(value: Position | LocalizedPosition): T;

  /**
   * 相对偏移，组件相对原本的布局位置进行偏移。和position一起使用时，position生效，offset不生效，支持[attributeModifier()]{@link CommonMethod#attributeModifier}动态设置属性方法。
   *
   * @param { Position } value - 相对偏移，组件基于原本的布局位置进行偏移。offset属性不影响父组件布局，仅在绘制时调整位置。
   *     <br/>Position类型基于组件自身左上角偏移。
   *     <br/>API version 9及以前，默认值为：{x: 0, y: 0}
   *     <br/>默认单位：vp
   *     <br/>API version 10：无默认值。
   *     <br/>设置异常值时该属性不生效。[since 7 - 11]
   * @param { Position | Edges | LocalizedEdges } value - 相对偏移，组件基于原本的布局位置进行偏移。offset属性不影响父组件布局，仅在绘制时调整位置。
   *     <br/>Position类型基于组件自身左上角偏移，Edges类型基于组件自身四边偏移。 offset属性设置{x: x, y: y}与设置{left: x, top: y}以及{right: -x, bottom: -y}效果相同，类型LocalizedEdges支持镜像模式：LTR模式下start等同于x，RTL模式下start等同于-x。
   *     <br/>API version 9及以前，默认值为：{x: 0, y: 0}
   *     <br/>默认单位：vp
   *     <br/>API version 10：无默认值。
   *     <br/>设置异常值时该属性不生效。[since 12]
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  offset(value: Position | Edges | LocalizedEdges): T;

  /**
   * 设置组件是否可交互。当未设置enabled时，组件默认可交互。
   *
   * @param { boolean } value - 值为true表示组件可交互，响应交互操作。<br>值为false表示组件不可交互，不响应交互操作。
   * @returns { T } 返回当前组件，支持链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  enabled(value: boolean): T;

  /**
   * 设置在特定设备宽度类型下的占用列数和偏移列数。
   *
   * @param { object } value - 设置在特定设备宽度类型下的占用列数和偏移列数，span：占用列数（需为非负整数）。传入负数或超出GridContainer总列数时，使用默认值；offset：偏移列数（需为非负整数）。传入负数时，使用默认值0。
   * <br>当值为number类型时，仅设置列数，当格式如{"span":&nbsp;1,&nbsp;"offset":&nbsp;0}时，指同时设置占用列数与偏移列数。
   * <br>-&nbsp;xs：指设备宽度类型为SizeType.XS（<320vp）时的占用列数和偏移列数。
   * <br>-&nbsp;sm：指设备宽度类型为SizeType.SM（320vp-600vp）时的占用列数和偏移列数。
   * <br>-&nbsp;md：指设备宽度类型为SizeType.MD（600vp-840vp）时的占用列数和偏移列数。
   * <br>-&nbsp;lg：指设备宽度类型为SizeType.LG（≥840vp）时的占用列数和偏移列数。
   * <br>各尺寸类型的详细断点配置请参见[GridContainer](ts-container-gridcontainer.md)。
   * <br>**说明：**<br>- 调用该属性时，其父组件或祖先组件必须是GridContainer。
   * @returns { T }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @since 7 dynamiconly
   * @deprecated since 9
   * @useinstead grid_col/GridColColumnOption and grid_row/GridRowColumnOption
   */
  useSizeType(value: {
    xs?: number | { span: number; offset: number };
    sm?: number | { span: number; offset: number };
    md?: number | { span: number; offset: number };
    lg?: number | { span: number; offset: number };
  }): T;

  /**
   * 指定设置在相对布局组件中子组件的对齐规则，仅当父组件为[RelativeContainer]{@link @global:RelativeContainer}时生效，支持[attributeModifier()]{@link CommonMethod#attributeModifier}动态设置属性方法。
   *
   * @param { AlignRuleOption } value - 指定设置在相对布局组件中子组件的对齐规则。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  alignRules(value: AlignRuleOption): T;

  /**
   * 指定设置在相对布局组件中子组件的对齐规则，仅当父组件为[RelativeContainer]{@link RelativeContainer}时生效。
   * 该方法水平方向上以start和end分别替代原方法的left和right，以便在RTL模式下能镜像显示，建议使用该方法指定设置在相对布局组件中子组件的对齐规则，支持
   * [attributeModifier()]{@link CommonMethod#attributeModifier}动态设置属性方法。
   *
   * @param { LocalizedAlignRuleOptions } alignRule - 指定设置在相对布局组件中子组件的对齐规则。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 12 dynamic
   */
  alignRules(alignRule: LocalizedAlignRuleOptions): T;

  /**
   * 指定以该组件为链头所构成的链的参数，仅当父组件为[RelativeContainer]{@link @global:RelativeContainer}时生效。
   * 链头指满足成链规则时链的第一个组件（水平方向从左边起始，镜像语言下从右边起始；竖直方向从上边起始）。
   *
   * 详细用法请参考RelativeContainer示例7（设置链）。
   *
   * @param { Axis } direction - 链的方向。
   * @param { ChainStyle } style - 链的样式。
   * @returns { T }返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  chainMode(direction: Axis, style: ChainStyle): T;

  /**
   * 指定当前组件的宽高比，aspectRatio=width/height。
   * - 仅设置width、aspectRatio时，height=width/aspectRatio。
   * - 仅设置height、aspectRatio时，width=height*aspectRatio。
   * - 同时设置width、height和aspectRatio时，height会被重新计算为width/aspectRatio，显式设置的height值不生效。
   * 适用于需要保持固定宽高比的组件，例如图片展示、视频播放器、响应式布局中保持比例等场景。
   * 设置aspectRatio属性后，组件宽高会受父组件内容区大小限制，[constraintSize]{@link constraintSize}
   * 的maxWidth/maxHeight优先级高于aspectRatio。当[constraintSize]{@link constraintSize}
   * 设置的maxWidth/maxHeight约束与aspectRatio计算结果冲突时，组件将优先遵循[constraintSize]{@link constraintSize}
   * 的maxWidth/maxHeight约束，此时aspectRatio可能无法生效。
   *
   * @param { number } value - 指定当前组件的宽高比，取值范围(0, +∞)。<br/>
   *     API version 9及以前，默认值：1.0。<br/>
   *     API version 10及以后，默认值：无。<br/>
   *     **说明：**<br/>
   *     当需要保持组件的宽高比例时使用（如显示图片、视频等需要保持比例的内容）。<br/>
   *     该属性设置为非法值（小于等于0）时不生效。API version 10及以后，未设置值时该属性不生效。<br/>
   *     设置该属性后，组件宽高会受父组件内容区大小限制，constraintSize的maxWidth/maxHeight优先级高于aspectRatio。<br/>
   *     例如：Row仅设置宽度且无子组件时，若aspectRatio未设置或为负值，则高度为0。
   * @returns { T } 返回当前组件实例，支持链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  aspectRatio(value: number): T;

  /**
   * 设置当前组件的点击回弹效果。点击回弹效果的强度等级决定回弹时的缩放幅度。
   *
   * @param { ClickEffect | null } value - 设置当前组件点击回弹效果。
   *     <br>**说明：**
   *     <br>可通过null取消点击回弹效果。
   *     <br>不建议在组件大小动态变化的场景中使用该功能，可能导致回弹效果异常。
   *     <br>当组件无法触发通用事件（如[点击事件]{@link CommonMethod}等事件）时，不支持该属性。
   *     <br>回弹触发缩放后可能造成触摸点不在组件上，组件上无法响应手势事件。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  clickEffect(value: ClickEffect | null): T;

  /**
   * 设置当前组件的点击回弹效果。与[clickEffect]{@link CommonMethod#clickEffect(value: ClickEffect | null)}相比，新增了对undefined类型的支持。点击回弹效果
   * 的等级级别决定回弹时的缩放幅度。
   *
   * @param { Optional<ClickEffect | null> } effect - 点击回弹效果的级别，用于控制回弹的强度程度。
   *     <br>**说明：**
   *     <br>可通过undefined或者null取消点击回弹效果。
   *     <br>不建议在组件大小动态变化的场景中使用该功能。
   *     <br>当组件无法触发通用事件（如[点击事件]{@link CommonMethod}等事件）时，不支持该属性。具体包括：组件被设置为disabled状态、组件不可见、组件被其他组件遮挡等场景下，无法触发通用事件，此时
   *     clickEffect属性不生效。
   *     <br>回弹触发缩放后可能造成触摸点不在组件上，组件上无法响应手势事件。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  clickEffect(effect: Optional<ClickEffect | null>): T;

  /**
   * 设置组件是否启用默认点击音效，适用于需要控制组件点击反馈音效或自定义播放点击音效的场景。是否能够播放音效还依赖设备声音相关的设置，如静音模式下不会播放音效。禁用默认点击音效后，开发者可以在onClick回调中调用音频相关接口自定义播放音效。
   *
   * @param { boolean | undefined } enabled - 设置此组件是否启用默认点击音效。
   *    true表示启用默认点击音效；false表示禁用默认点击音效。值为undefined时，启用默认点击音效。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 24 dynamic
   */
  enableClickSoundEffect(enabled: boolean | undefined): T;

  /**
   * 在手势拖拽场景中，在可拖拽的组件上长按时间超过500ms，然后手指移动距离大于10vp时触发此回调；在鼠标拖拽场景中，鼠标左键在可拖拽的组件上按下并移动超过1vp时，即可触发此回调。
   * 
   * 针对默认支持拖拽能力的组件，如果开发者设置了onDragStart，优先执行onDragStart，并根据执行情况决定是否使用系统默认的拖拽能力，具体规则为：
   * 
   * - 如果开发者返回了自定义预览图，则不再使用系统默认的拖拽预览图；
   * - 如果开发者设置了拖拽数据，则不再使用系统默认填充的拖拽数据。
   * 
   * 文本类组件[Text]{@link @global:Text}、[Search]{@link @global:Search}、[TextInput]{@link @global:TextInput}、[TextArea]{@link @global:TextArea}、
   * [RichEditor]{@link @global:RichEditor}对选中的文本内容进行拖拽时，不支持自定义预览图。当onDragStart与菜单预览一起使用或使用了默认支持拖拽能力的组件时，预览及菜单项上的自定义内容不支持拖拽。
   * 
   * > **说明：**
   * >
   * > 从API version 13开始，该接口支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { function } event - 回调函数。<br/> **说明：**<br/> event参数为拖拽事件的信息。<br/> extraParams参数为拖拽事件的额外信息，需要解析为JSON格式。
   *     <br/>CustomBuilder为拖拽过程中显示的组件信息，不支持全局builder。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 14]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  onDragStart(event: (event: DragEvent, extraParams?: string) => CustomBuilder | DragItemInfo): T;

  /**
   * 拖拽进入组件范围内时，触发回调，当监听了[onDrop]{@link CommonMethod#onDrop(event: (event: DragEvent, extraParams?: string) => void)}事件
   * 时，此事件才有效。
   *
   * @param { function } event - 回调函数。<br/>**说明：**<br/> event为拖拽事件信息，包括拖拽点坐标。<br/> extraParams为拖拽事件额外信息，需要解析为JSON格式。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 14]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  onDragEnter(event: (event: DragEvent, extraParams?: string) => void): T;

  /**
   * 拖拽在组件范围内移动时，触发回调，当监听了[onDrop]{@link CommonMethod#onDrop(event: (event: DragEvent, extraParams?: string) => void)}事件
   * 时，此事件才有效。
   *
   * @param { function } event - 回调函数。<br/>**说明：**<br/> event为拖拽事件信息，包括拖拽点坐标。<br/> extraParams为拖拽事件额外信息，需要解析为JSON格式。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 14]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  onDragMove(event: (event: DragEvent, extraParams?: string) => void): T;

  /**
   * 拖拽离开组件范围内时，触发回调，当监听了[onDrop]{@link CommonMethod#onDrop(event: (event: DragEvent, extraParams?: string) => void)}事件
   * 时，此事件才有效。
   *
   * @param { function } event - 回调函数。<br/>**说明：**<br/> event为拖拽事件信息，包括拖拽点坐标。<br/> extraParams为拖拽事件额外信息，需要解析为JSON格式。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 14]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  onDragLeave(event: (event: DragEvent, extraParams?: string) => void): T;

  /**
   * 绑定此事件的组件可作为释放目标。当在本组件范围内停止拖放行为时，将触发回调。如果开发者未在onDrop中主动调用event.setResult()来设置拖拽接收的结果，对于系统支持的默认可拖入组件，处理结果将以系统实际处理的数据为
   * 准。对于其他组件，系统将默认视为数据接收成功。
   *
   * @param { function } event - 回调函数。<br/>**说明：**<br/> event为拖拽事件信息，包括拖拽点坐标。<br/> extraParams为拖拽事件额外信息，需要解析为JSON格式。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 14]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  onDrop(event: (event: DragEvent, extraParams?: string) => void): T;

  /**
   * 绑定此事件的组件可作为拖拽释放目标，当在本组件范围内停止拖拽行为时，触发回调。如果开发者没有在onDrop中主动调用event.[setResult](#setresult10)()设置拖拽接收的结果，对于系统支持的默认可拖入组件，处理结果以系统实际处理的数据为准；对于其他组件，系统默认按数据接收成功处理。
   *
   * @param { OnDragEventCallback } eventCallback - 拖拽释放事件的回调函数，用于在组件作为拖拽释放目标并触发onDrop时接收拖拽事件信息。
   * @param { DropOptions } [dropOptions] - 落入过程的参数。当需要配置拖拽落入过程行为（如禁用数据预获取）时传入；不传入时使用默认落入配置，默认提前获取拖拽数据。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  onDrop(eventCallback: OnDragEventCallback, dropOptions?: DropOptions): T;

  /**
   * 绑定此事件的组件触发的拖拽结束后，触发回调。
   *
   * @param { function } event - 回调函数。<br/>**说明：**<br/> event为拖拽事件信息，在onDragEnd调用中不包括拖拽点坐标。<br/> extraParams为拖拽事件额外信息，需要
   *     解析为JSON格式。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 14]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  onDragEnd(event: (event: DragEvent, extraParams?: string) => void): T;

  /**
   * 设置该组件上允许落入的数据类型。如果未设置allowDrop，组件将默认接受所有数据类型；如果已设置allowDrop，仅允许符合指定数据类型的拖入数据落入该组件，不符合指定数据类型的数据将被拒绝落入，不会触发[onDrop]{@link CommonMethod#onDrop(event: (event: DragEvent, extraParams?: string) => void)}事件。
   *
   * @param { Array<UniformDataType> } value - 设置该组件上允许落入的数据类型。从API version 12开始，允许设置成null使该组件不接受所有的数据类型。从API version 23开始，支持设置自定义数据类型Array\<string>，自定义数据类型为应用自行定义的数据类型字符串，字符串无明确格式要求，但不应与UniformDataType标准类型格式重复，以防与标准类型产生混淆，建议以易记易区分为原则来定义。 [since 10 - 11]
   * @param { Array<UniformDataType> | null } value - 设置该组件上允许落入的数据类型。从API version 12开始，允许设置成null使该组件不接受所有的数据类型。从API version 23开始，支持设置自定义数据类型Array\<string>，自定义数据类型为应用自行定义的数据类型字符串，字符串无明确格式要求，但不应与UniformDataType标准类型格式重复，以防与标准类型产生混淆，建议以易记易区分为原则来定义。 [since 12 - 22]
   * @param { Array<UniformDataType> | null | Array<string> } value - 设置该组件上允许落入的数据类型。从API version 12开始，允许设置成null使该组件不接受所有的数据类型。从API version 23开始，支持设置自定义数据类型Array\<string>，自定义数据类型为应用自行定义的数据类型字符串，字符串无明确格式要求，但不应与UniformDataType标准类型格式重复，以防与标准类型产生混淆，建议以易记易区分为原则来定义。 [since 23]
   * @returns { T } 返回当前组件，可用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  allowDrop(value: Array<UniformDataType> | null | Array<string>): T;

  /**
   * 设置该组件是否允许拖拽。默认情况下，组件不允许拖拽。
   *
   * @param { boolean } value - 设置该组件是否允许进行拖拽。true表示允许拖拽，false表示不允许拖拽。
   * @returns { T } 返回当前组件，可用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  draggable(value: boolean): T;

  /**
   * 设置组件浮起和拖拽过程中的预览图。
   *
   * > **说明：**
   * >
   * > 在[attributeModifier]{@link CommonMethod#attributeModifier}中调用该接口时，不支持为preview参数传入[CustomBuilder]{@link CustomBuilder}类型的值，也不支持设置[DragItemInfo]{@link DragItemInfo}中的builder字段。
   *
   * @param { CustomBuilder | DragItemInfo } value - Preview image displayed during component drag operations. It only
   *    applies to [onDragStart]{@link CommonMethod#onDragStart} drag mode.<br>If the component supports drag and drop
   *    and a preview is specified through
   *    [bindContextMenu]{@link CommonMethod#bindContextMenu(content: CustomBuilder, responseType: ResponseType, options?: ContextMenuOptions)},
   *    that specified preview is displayed when the component is dragged. The priority of the background image
   *    returned in [onDragStart]{@link CommonMethod#onDragStart} is lower than that of the preview set in
   *    [dragPreview]{@link CommonMethod#dragPreview(value: CustomBuilder | DragItemInfo | string)}. This means that,
   *    once set, the latter will be used in place of the former. Using
   *    [CustomBuilder]{@link CustomBuilder} requires offline rendering
   *    and may increase performance overhead and latency. In light of this, you are advised to use
   *    [PixelMap]{@link @ohos.multimedia.image:image.PixelMap} in [DragItemInfo]{@link DragItemInfo} instead.<br> When
   *    an ID of the string type is passed in, the snapshot of the component assigned the ID is used as the preview
   *    image. If the component assigned the ID cannot be found or its [Visibility]{@link Visibility} attribute is set
   *    to **None** or **Hidden**, a snapshot of the current component is used as the preview image. Currently,
   *    snapshots do not support visual effects, such as brightness, shadow, blur, and rotation. [since 11 - 11]
   * @param { CustomBuilder | DragItemInfo | string } value - 设置组件浮起和拖拽过程中的预览图，仅在
   *    [onDragStart]{@link CommonMethod#onDragStart}拖拽方式中有效。<br/>当组件支持拖拽并同时设置
   *    [bindContextMenu]{@link CommonMethod#bindContextMenu(content: CustomBuilder, responseType: ResponseType, options?: ContextMenuOptions)}
   *    的预览图时，则长按浮起的预览图以
   *    [bindContextMenu]{@link CommonMethod#bindContextMenu(content: CustomBuilder, responseType: ResponseType, options?: ContextMenuOptions)}
   *    设置的预览图为准。开发者在[onDragStart]{@link CommonMethod#onDragStart}中返回的背板图优先级低于
   *    [dragPreview]{@link CommonMethod#dragPreview(value: CustomBuilder | DragItemInfo | string)}设置的预览图，当设置了
   *    [dragPreview]{@link CommonMethod#dragPreview(value: CustomBuilder | DragItemInfo | string)}预览图时，拖拽过程中的背板图使用
   *    [dragPreview]{@link CommonMethod#dragPreview(value: CustomBuilder | DragItemInfo | string)}预览图。由于
   *    [CustomBuilder]{@link CustomBuilder}需要离线渲染之后才能使用，因此存在一定的性能开销和时延，
   *    推荐优先使用 [DragItemInfo]{@link DragItemInfo}中的[PixelMap]{@link @ohos.multimedia.image:image.PixelMap}方式。<br/> 当传入类
   *    型为string的id时，则将id对应组件的截图作为预览图。如果id对应的组件无法查找到，或者id对应的组件[Visibility]{@link Visibility}属性设置成None/Hidden，则对组件自身进行截图
   *    作为拖拽预览图。目前截图不含有亮度、阴影、模糊和旋转等视觉效果。 [since 12]
   * @returns { T } 返回当前组件，可用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 12]
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  dragPreview(value: CustomBuilder | DragItemInfo | string): T;

  /**
   * 设置组件浮起和拖拽过程中的预览图，支持通过config参数配置预览图是否仅用于浮起效果、是否延迟创建等。
   *
   * > **说明：**
   * >
   * > 在[attributeModifier]{@link CommonMethod#attributeModifier}中调用该接口时，不支持为preview参数传入[CustomBuilder]{@link CustomBuilder}类型的值，也不支持设置[DragItemInfo]{@link DragItemInfo}中的builder字段。
   *
   * @param { CustomBuilder | DragItemInfo | string } preview - 设置组件浮起和拖拽过程中的预览图，仅在[onDragStart]{@link CommonMethod#onDragStart}拖拽方式中有效。<br>当组件支持拖拽并同时设置[bindContextMenu]{@link CommonMethod#bindContextMenu(content: CustomBuilder, responseType: ResponseType, options?: ContextMenuOptions)}的预览图时，则长按浮起的预览图以[bindContextMenu]{@link CommonMethod#bindContextMenu(content: CustomBuilder, responseType: ResponseType, options?: ContextMenuOptions)}设置的预览图为准。开发者在[onDragStart]{@link CommonMethod#onDragStart}中返回的背板图优先级低于[dragPreview](#dragpreview11)设置的预览图，当设置了[dragPreview](#dragpreview11)预览图时，拖拽过程中的背板图使用[dragPreview](#dragpreview11)预览图。由于[CustomBuilder]{@link CustomBuilder}需要离线渲染之后才能使用，因此会增加预览图生成的性能开销和时延，推荐优先使用 [DragItemInfo]{@link DragItemInfo}中的[PixelMap]{@link @ohos.multimedia.image:image.PixelMap}方式。<br> 当传入类型为string的id时，则将id对应组件的截图作为预览图。如果id对应的组件无法查找到，或者id对应的组件[Visibility]{@link Visibility}属性设置成None/Hidden，则对组件自身进行截图作为拖拽预览图。目前截图不含有亮度、阴影、模糊和旋转等视觉效果。
   * @param { PreviewConfiguration } config - 对自定义拖拽过程中的预览图进行配置，仅对[dragPreview](#dragpreview15)中的预览生效。当需要配置预览图是否仅用于浮起效果、是否延迟创建等自定义预览行为时传入该参数；不传入时，使用系统默认的拖拽预览行为，即预览图不限制仅用于浮起效果且不延迟创建预览图。
   * @returns { T } 返回当前组件，可用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  dragPreview(preview: CustomBuilder | DragItemInfo | string, config?: PreviewConfiguration): T;

  /**
   * 设置拖拽过程中预览图处理模式，数量角标的显示以及预览图浮起的交互模式。不支持通过Grid的[onItemDragStart]{@link GridAttribute#onItemDragStart}拖拽GridItem，也不支持通过List的[onItemDragStart]{@link ListAttribute#onItemDragStart}拖拽ListItem。
   *
   * > **说明：**
   * >
   * > 从API version 20开始，该接口支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { DragPreviewOptions } value - 设置拖拽过程中预览图处理模式、数量角标的显示、背板图样式及浮起与拖拽预览图过渡效果。
   * @param { DragInteractionOptions } options - 设置拖拽过程中预览图浮起的交互模式。当需要启用多选聚拢、默认点按效果、禁用浮起、边缘自动滚屏或震动反馈等交互能力时传入该参数；不传入该参数时，拖拽交互按[DragInteractionOptions](#draginteractionoptions12)中各字段的默认值处理。 [since 12]
   * @returns { T } 返回当前组件，可用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 12]
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  dragPreviewOptions(value: DragPreviewOptions, options?: DragInteractionOptions): T;

  /**
   * 绑定此事件的组件，当处于手势拖拽发起前的不同阶段时，触发回调。拖拽发起前的各阶段可参考[PreDragStatus]{@link PreDragStatus}。此接口不支持在鼠标拖拽中触发。
   *
   * > **说明：**
   * >
   * > 从API version 20开始，该接口支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { Callback<PreDragStatus> } callback - 拖拽发起前状态变化的回调函数，用于接收当前拖拽手势触发前所处阶段。回调参数为PreDragStatus，表示拖拽发起前的各阶段状态。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onPreDrag(callback: Callback<PreDragStatus>): T;

  /**
   * 在当前组件上，增加遮罩文本、叠加自定义组件或将[ComponentContent](#componentcontent12)作为该组件的浮层。浮层的定位同样基于当前组件进行计算。浮层不通过组件树进行渲染，[getRectangleById]{@link @ohos.arkui.UIContext:ComponentUtils#getRectangleById}等获取组件信息的接口不支持获取浮层中的组件。
   *
   * >**说明：**
   * >
   * > - overlay会将浮层组件覆盖在所绑定的组件上方，阻塞用户对浮层下方组件的所有交互操作。若需用户可操作下方组件，应参照[示例2（通过builder设置浮层）](#示例2通过builder设置浮层)中的实现，在浮层builder的最外层组件上配置`.hitTestBehavior(HitTestMode.Transparent)`。此配置在通过浮层实现水印时尤其重要，因为水印显示不应妨碍用户对下层组件的操作。
   * >
   * > - 多次调用overlay接口时，如果同时传入string类型和[CustomBuilder]{@link CustomBuilder}类型，或者同时传入string类型和[ComponentContent](#componentcontent12)类型，浮层内容会叠加显示。
   *
   * @param { string } value - 遮罩文本内容、自定义组件构造函数或组件内容的实体封装。<br/>**说明：**<br/>自定义组件作为浮层时，不支持键盘走焦到自定义组件中。通过CustomBuilder设置浮层时，浮层中的内容会在页面刷新时销毁并重新创建，存在性能损耗，页面频繁刷新的场景推荐使用ComponentContent方式设置浮层。 [since 7 - 9]
   * @param { object } options - Options for positioning the overlay.<br>**NOTE**<br>In versions earlier than API
   *     version 12, **options** is defined as follows:<br>{<br>align?: [Alignment]{@link Alignment}, <br>offset?: {x?:
   *     number, y?: number}<br>} [since 7 - 11]
   * @param { string | CustomBuilder } value - 遮罩文本内容、自定义组件构造函数或组件内容的实体封装。<br/>**说明：**<br/>自定义组件作为浮层时，不支持键盘走焦到自定义组件中。通过CustomBuilder设置浮层时，浮层中的内容会在页面刷新时销毁并重新创建，存在性能损耗，页面频繁刷新的场景推荐使用ComponentContent方式设置浮层。 [since 10 - 11]
   * @param { string | CustomBuilder | ComponentContent } value - 遮罩文本内容、自定义组件构造函数或组件内容的实体封装。<br/>**说明：**<br/>自定义组件作为浮层时，不支持键盘走焦到自定义组件中。通过CustomBuilder设置浮层时，浮层中的内容会在页面刷新时销毁并重新创建，存在性能损耗，页面频繁刷新的场景推荐使用ComponentContent方式设置浮层。 [since 12]
   * @param { OverlayOptions } [options] - 浮层的定位。当需要自定义浮层相对于组件的方位或偏移量时传入该参数；不传入时，浮层默认按照`align`的默认值`TopStart`定位，
   * 并使用默认偏移量`offset: { x: 0, y: 0 }`，显示在组件左上角。<br/>**说明：**<br/>API version 12之前，options: <br/>{<br/>align?:
   *     [Alignment]{@link Alignment}, <br/>offset?: {x?: number, y?: number}<br/>} [since 12]
   * @returns { T } 返回当前组件，可用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  overlay(value: string | CustomBuilder | ComponentContent, options?: OverlayOptions): T;

  /**
   * 为绑定该属性的组件，在窗口顶部标题栏相应分栏创建由[ToolBarItem]{@link ToolBarItem}构成的工具栏，分栏位置由绑定该属性的组件所在分栏决定。[CustomBuilder]{@link CustomBuilder}必须由[ToolBarItem]{@link ToolBarItem}构成，该工具栏才能生效。适用于在分栏导航场景下，需要在标题栏区域集成快捷操作入口（如收藏、分享、编辑等操作按钮）的应用。
   *
   * > **说明：**
   * >
   * > 该接口不支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { CustomBuilder } value - 为当前组件配置CustomBuilder类型的自定义工具栏。CustomBuilder必须由ToolBarItem构成，该工具栏才能生效。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @since 20 dynamic
   */
  toolbar(value: CustomBuilder): T;

  /**
   * 设置组件的线性渐变效果，沿指定方向或角度进行颜色渐变。
   *
   * @param { object } value - 线性渐变的配置参数。 [since 7 - 17]
   * @param { LinearGradientOptions } value - 线性渐变的配置参数。 [since 18]
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  linearGradient(value: LinearGradientOptions): T;

  /**
   * 设置组件的线性渐变效果，沿指定方向或角度进行颜色渐变。与[linearGradient]{@link CommonMethod#linearGradient(value: LinearGradientOptions)}相比，
   * options参数新增了对undefined类型的支持。
   *
   * @param { Optional<LinearGradientOptions> } options - 线性渐变的配置选项。
   *     <br>当options的值为undefined时，恢复为无线性渐变的效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  linearGradient(options: Optional<LinearGradientOptions>): T;

  /**
   * 设置组件的角度渐变效果，围绕中心点按角度旋转进行颜色渐变，仅绘制0-360度范围内的角度，超出0-360度范围时不绘制渐变过渡效果，仅以渐变边界处对应的颜色填充（即渐变终止位置对应的颜色）。
   *
   * @param { object } value - 角度渐变的配置参数，仅绘制0-360度范围内的角度，超出0-360度范围时不绘制渐变过渡效果，仅以渐变边界处对应的颜色填充。 [since 7 - 17]
   * @param { SweepGradientOptions } value - 角度渐变的配置参数，仅绘制0-360度范围内的角度，超出0-360度范围时不绘制渐变过渡效果，仅以渐变边界处对应的颜色填充。 [since 18]
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  sweepGradient(value: SweepGradientOptions): T;

  /**
   * 设置组件的角度渐变效果，围绕中心点按角度旋转进行颜色渐变。与[sweepGradient]{@link CommonMethod#sweepGradient(value: SweepGradientOptions)}相比，
   * options参数新增了对undefined类型的支持。
   *
   * @param { Optional<SweepGradientOptions> } options - 角度渐变的配置选项。仅绘制0-360度范围内的角度，超出0-360度范围时不绘制渐变过渡效果，仅以渐变边界处对应的颜色填充。
   *     <br>当options的值为undefined时，恢复为无角度渐变的效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  sweepGradient(options: Optional<SweepGradientOptions>): T;

  /**
   * 设置组件的径向渐变效果，从中心点向外辐射进行颜色渐变。
   *
   * @param { object } value - 径向渐变的配置参数。 [since 7 - 17]
   * @param { RadialGradientOptions } value - 径向渐变的配置参数。 [since 18]
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  radialGradient(value: RadialGradientOptions): T;

  /**
   * 设置组件的径向渐变效果，从中心点向外辐射进行颜色渐变。与[radialGradient]{@link CommonMethod#radialGradient(value: RadialGradientOptions)}相比，
   * options参数新增了对undefined类型的支持。
   *
   * @param { Optional<RadialGradientOptions> } options - 径向渐变的配置选项。
   *     <br>当options的值为undefined时，恢复为无径向渐变的效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  radialGradient(options: Optional<RadialGradientOptions>): T;

  /**
   * 设置组件进行路径动画时的运动路径。
   *
   * @param { MotionPathOptions } value - 设置组件进行路径动画时的运动路径。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  motionPath(value: MotionPathOptions): T;

  /**
   * 为组件添加阴影效果。
   *
   * @param { ShadowOptions } value - 为当前组件添加阴影效果。
   *     <br>入参类型为ShadowOptions时，可以指定模糊半径、阴影的颜色、X轴和Y轴的偏移量。
   *     <br>入参类型为ShadowStyle时，可指定不同阴影样式。 [since 7 - 9]
   * @param { ShadowOptions | ShadowStyle } value - 为当前组件添加阴影效果。
   *     <br>入参类型为ShadowOptions时，可以指定模糊半径、阴影的颜色、X轴和Y轴的偏移量。
   *     <br>入参类型为ShadowStyle时，可指定不同阴影样式。 [since 10]
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  shadow(value: ShadowOptions | ShadowStyle): T;

  /**
   * 为组件添加阴影效果。与[shadow]{@link CommonMethod#shadow(value: ShadowOptions | ShadowStyle)}相比，options参数新增了对undefined类型的支持。
   *
   * @param { Optional<ShadowOptions | ShadowStyle> } options - 为当前组件添加阴影效果。
   *     <br>入参类型为ShadowOptions时，可以指定模糊半径、阴影的颜色、X轴和Y轴的偏移量。
   *     <br>入参类型为ShadowStyle时，可指定不同阴影样式。
   *     <br>当options的值为undefined时，恢复为无阴影效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  shadow(options: Optional<ShadowOptions | ShadowStyle>): T;

  /**
   * 设置组件阴影的渲染形状，阴影按指定形状渲染。该接口需与[shadow]{@link CommonMethod#shadow(value: ShadowOptions | ShadowStyle)}属性配合使用：当组件设置了阴影后，阴影默认按组件自身形状（即组件大小、位置和圆角形成的形状）渲染，使用本接口后阴影将按指定的形状渲染。指定的形状对象的属性参数支持百分比尺寸。
   *
   * > **说明：**
   * >
   * > - 该接口对[ShadowOptions]{@link ShadowOptions}中type取值为[ShadowType]{@link ShadowType}.BLUR的阴影不生效。
   *
   * @param { CircleShape | EllipseShape | PathShape | RectShape | undefined } shape - 阴影形状。
   *     当值类型为 {@link CircleShape}、{@link EllipseShape}、
   *     {@link PathShape} 或 {@link RectShape} 时，阴影渲染为对应形状。
   *     当shape的值为 **undefined** 时，清除阴影形状属性，阴影恢复为按组件自身形状渲染。
   * @returns { T } 当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  shadowShape(shape: CircleShape | EllipseShape | PathShape | RectShape | undefined): T;

  /**
   * 设置[shadow]{@link CommonMethod#shadow(value: ShadowOptions | ShadowStyle)}在不填充时的裁剪方式：按指定形状对绘制的阴影进行裁切，阴影与该形状相交的部分被裁去，不予绘制。仅在[ShadowOptions]{@link ShadowOptions}的fill字段设为false（即阴影不内部填充）时生效。
   *
   * > **说明：**
   * >
   * > - 该接口对[ShadowOptions]{@link ShadowOptions}中type取值为[ShadowType]{@link ShadowType}.BLUR的阴影不生效。
   *
   * @param { ShadowClipMode | undefined } mode - 阴影裁切方式。<br>当mode的值为undefined时，恢复为默认裁切方式DEFAULT_SHAPE。
   * @returns { T } 当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  shadowClipMode(mode: ShadowClipMode | undefined): T;

  /**
   * 为组件添加边缘流光效果。边缘流光效果会在组件的边缘创建发光效果，从指定位置开始并沿边缘延伸，此效果可以增强组件的视觉吸引力并突出显示重要组件。
   * 
   * > **说明：**
   * >
   * > - 仅设置edgeLight不会产生边缘流光效果，需结合[animateTo]{@link @ohos.arkui.UIContext:UIContext.animateTo}更改position参数达到流光效果。可参考
   * > [示例4（设置组件边缘流光效果）](docroot://reference/apis-arkui/arkui-ts/ts-universal-attributes-image-effect-sys.md#示例4设置组件边缘流光效果)。
   * >
   * > - 当position参数以对角线方式变更时（如从TOP_LEFT变更到BOTTOM_RIGHT），边缘流光将沿倾斜角45°的方式运行。
   *
   * @param { EdgeLightParams | undefined } params - 定义边缘流光效果的位置、长度、强度、颜色和厚度。
   *     <br>当params的值为undefined时，移除边缘流光效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   */
  edgeLight(params: EdgeLightParams | undefined): T;

  /**
   * 将当前控件的内容（包含子节点内容）与下方画布（可能为离屏画布）已有内容进行混合。
   *
   * @param { BlendMode } value - 混合模式。
   *     <br>默认值：BlendMode.NONE
   *     <br>**说明：**
   *     <br>混合模式设置为BlendMode.NONE时，blend效果实际为默认的BlendMode.SRC_OVER，且BlendApplyType不生效。
   * @param { BlendApplyType } [type] - blendMode实现方式是否离屏。
   *     <br>默认值：BlendApplyType.FAST
   *     <br>**说明：**
   *     <br>1. 设置BlendApplyType.FAST时，不离屏。
   *     <br>2. 设置BlendApplyType.OFFSCREEN时，会创建当前组件大小的离屏画布，再将当前组件（含子组件）的内容绘制到离屏画布上，再用指定的混合模式与下方画布已有内容进行混合。使用该实现方式时，将导致
   *     [linearGradientBlur<sup>12+</sup>]{@link CommonMethod#linearGradientBlur(value: number, options: LinearGradientBlurOptions)}
   *     、[backgroundEffect]{@link CommonMethod#backgroundEffect(options: BackgroundEffectOptions)}、
   *     [brightness]{@link CommonMethod#brightness(value: number)}、
   *     [blur]{@link CommonMethod#blur(value: number, options?: BlurOptions)}等需要截屏的接口无法截取到正确的画面。
   *     <br>3. 混合模式设置为BlendMode.NONE时，BlendApplyType不生效。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  blendMode(value: BlendMode, type?: BlendApplyType): T;

  /**
   * 将当前控件的内容（包含子节点内容）与下方画布（可能为离屏画布）已有内容进行混合。与
   * [blendMode<sup>11+</sup>]{@link CommonMethod#blendMode(value: BlendMode, type?: BlendApplyType)}相比，mode参数新增了对
   * undefined类型的支持。
   *
   * @param { Optional<BlendMode> } mode - 混合模式。
   *     <br>默认值：BlendMode.NONE
   *     <br>当mode的值为undefined时，恢复为内容不进行混合的效果。
   *     <br>**说明：**
   *     <br>混合模式设置为BlendMode.NONE时，blend效果实际为默认的BlendMode.SRC_OVER，且BlendApplyType不生效。
   * @param { BlendApplyType } [type] - blendMode实现方式是否离屏。
   *     <br>默认值：BlendApplyType.FAST
   *     <br>**说明：**
   *     <br>1. 设置BlendApplyType.FAST时，不离屏。
   *     <br>2. 设置BlendApplyType.OFFSCREEN时，会创建当前组件大小的离屏画布，再将当前组件（含子组件）的内容绘制到离屏画布上，再用指定的混合模式与下方画布已有内容进行混合。使用该实现方式时，将导致
   *     [linearGradientBlur<sup>12+</sup>]{@link CommonMethod#linearGradientBlur(value: number, options: LinearGradientBlurOptions)}
   *     、[backgroundEffect]{@link CommonMethod#backgroundEffect(options: BackgroundEffectOptions)}、
   *     [brightness]{@link CommonMethod#brightness(value: number)}、
   *     [blur]{@link CommonMethod#blur(value: number, options?: BlurOptions)}等需要截屏的接口无法截取到正确的画面。
   *     <br>3. 混合模式设置为BlendMode.NONE时，BlendApplyType不生效。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  blendMode(mode: Optional<BlendMode>, type?: BlendApplyType): T;

  /**
   * 将当前组件的内容（包含子节点内容）与下方画布（可能为离屏画布）已有内容进行混合。不能与
   * [blendMode]{@link CommonMethod#blendMode(value: BlendMode, type?: BlendApplyType)}接口同时使用，同时设置时仅advancedBlendMode效果生
   * 效。
   *
   * @param { BlendMode | Blender } effect - 入参类型为BlendMode时表示混合模式，默认不进行混合操作。默认值：BlendMode.NONE，即不应用特殊混合效果，组件内容按默认方式绘制。
   *     <br>入参类型为Blender时表示混合器类型，用于描述混合效果。
   *     <br>需要使用uiEffect模块中的方法创建Blender实例。例如：
   *     [uiEffect.createBrightnessBlender]{@link @ohos.graphics.uiEffect:uiEffect.createBrightnessBlender}。使用自定义object作
   *     为入参不会生效。
   * @param { BlendApplyType } [type] - 混合效果blendMode实现方式是否离屏。
   *     <br>默认值：BlendApplyType.FAST
   *     <br>**说明：**
   *     <br>1. 设置为BlendApplyType.FAST，不离屏。
   *     <br>2. 设置为BlendApplyType.OFFSCREEN，会创建当前组件大小的离屏画布，再将当前组件（含子组件）的内容绘制到离屏画布上，再用指定的混合效果（BlendMode或Blender）与下方画布已有内容
   *     进行混合。
   *     <br>3. 不离屏情况下对文字类组件中emoji表情不生效。
   *     <br>4. 相比BlendApplyType.OFFSCREEN，设置为BlendApplyType.OFFSCREEN_WITH_BACKGROUND，系统在创建与当前组件大小一致的离屏画布时，会先复制一份带有背景的画
   *     布作为初始化底色（BlendApplyType.OFFSCREEN类型的画布初始为透明背景），随后在此基础上进行混合操作。两者在其他功能特性上保持一致。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @form
   * @since 13 dynamic
   */
  advancedBlendMode(effect: BlendMode | Blender, type?: BlendApplyType): T;

  /**
   * 是否对子组件超出当前组件范围外的区域进行裁剪。不设置该接口时，默认不对子组件超出当前组件范围外的区域进行裁剪。
   *
   * @param { boolean } value - 设置子组件是否按照当前组件边缘轮廓进行裁剪。<br/>true表示子组件按照当前组件边缘轮廓进行裁剪，false表示不对子组件进行裁剪。 <br/>**说明：** 设置为
   *     true后，子组件超出当前组件范围外的区域将不响应绑定的手势事件。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 12 dynamic
   */
  clip(value: boolean): T;

  /**
   * 是否对子组件超出当前组件范围外的区域进行裁剪。不设置该接口时，默认不对子组件超出当前组件范围外的区域进行裁剪。与
   * [clip<sup>12+</sup>]{@link CommonMethod#clip(value: boolean)}相比，新增了对undefined类型的支持。
   *
   * @param { Optional<boolean> } clip - 设置子组件是否按照当前组件边缘轮廓进行裁剪。<br/>**说明：** 设置为true后，子组件超出当前组件范围外的区域将不响应绑定的手势事件。<br/>当
   *     clip的值为undefined时，恢复为不对子组件超出当前组件范围外的区域进行裁剪。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  clip(clip: Optional<boolean>): T;

  /**
   * 按指定的形状对当前组件进行裁剪。
   * 
   * > **说明：**  
   *
   * @param { boolean | CircleAttribute | EllipseAttribute | PathAttribute | RectAttribute } value - 参数为相应类型的组件，按指定的形状对当
   *     前组件进行裁剪；参数为boolean类型时，设置是否按照父容器边缘轮廓进行裁剪。<br/>默认值：false <br/>**说明：** 参数为对应类型的组件时，裁剪不会导致被裁剪区域无法响应绑定的手势事件。参数为
   *     boolean类型时，裁剪会导致被裁剪区域无法响应绑定的手势事件。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamiconly
   * @deprecated since 12
   * @useinstead CommonMethod#clipShape(value: CircleShape | EllipseShape | PathShape | RectShape)
   */
  clip(value: boolean | CircleAttribute | EllipseAttribute | PathAttribute | RectAttribute): T;

  /**
   * 按指定的形状（形状中可包含位置信息）对当前组件进行裁剪，将组件超出形状范围外的区域裁剪掉使其不可见。与
   * [maskShape]{@link CommonMethod#maskShape(value: CircleShape | EllipseShape | PathShape | RectShape)}不同，clipShape是将组
   * 件超出形状范围外的区域裁剪掉（不可见），而maskShape是在组件上叠加指定形状的遮罩覆盖层。
   * 
   * > **说明：**
   * >
   * > 不同的形状支持的属性范围不同，路径是一种形状，除此之外还有椭圆、矩形等形状。
   * >
   * > 路径的形状不支持设置宽度和高度。具体形状支持的属性参考具体形状的文档。
   * >
   * > 形状中的[fill]{@link @ohos.arkui.shape:CommonShapeMethod#fill}属性对clipShape接口不生效。
   *
   * @param { CircleShape | EllipseShape | PathShape | RectShape } value - 参数为相应类型的组件，按指定的形状（形状中可包含位置信息）对当前组件进行裁剪。
   *     <br>**说明：** 裁剪不会导致被裁剪区域无法响应绑定的手势事件。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 12 dynamic
   */
  clipShape(value: CircleShape | EllipseShape | PathShape | RectShape): T;

  /**
   * 按指定的形状（形状中可包含位置信息）对当前组件进行裁剪。与
   * [clipShape<sup>12+</sup>]{@link CommonMethod#clipShape(value: CircleShape | EllipseShape | PathShape | RectShape)}相
   * 比，新增了对undefined类型的支持。
   * 
   * > **说明：**
   * >
   * > 不同的形状支持的属性范围不同，路径是一种形状，除此之外还有椭圆、矩形等形状。
   * >
   * > 路径的形状不支持设置宽度和高度。具体形状支持的属性参考具体形状的文档。
   * >
   * > 形状中的[fill]{@link @ohos.arkui.shape:CommonShapeMethod#fill}属性对clipShape接口不生效。
   *
   * @param { Optional<CircleShape | EllipseShape | PathShape | RectShape> } shape - 参数为相应类型的组件，按指定的形状（形状中可包含位置信息）对当前组件进
   *     行裁剪。
   *     <br>**说明：** 裁剪不会导致被裁剪区域无法响应绑定的手势事件。
   *     <br>当shape的值为undefined时，恢复为不添加指定形状的遮罩。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  clipShape(shape: Optional<CircleShape | EllipseShape | PathShape | RectShape>): T;

  /**
   * 按指定的形状（形状中可包含位置信息）对当前组件进行裁剪。与
   * [clipShape<sup>18+</sup>]{@link CommonMethod#clipShape(value: Optional<CircleShape | EllipseShape | PathShape | RectShape>)}
   * 相比，新增了对AnimatableRectShape类型的支持。
   * 
   * > **说明：**
   * >
   * > - 仅支持两个不同的AnimatableRectShape对象之间切换时执行过渡动画。AnimatableRectShape对象与其他形状对象之间切换，或在同一AnimatableRectShape对象内参数更新，均不支持过渡动画。
   * >
   * > - 不同的形状支持的属性范围不同，路径是一种形状，除此之外还有椭圆、矩形等形状。
   * >
   * > - 路径的形状不支持设置宽度和高度。具体形状支持的属性参考具体[形状]{@link @ohos.arkui.shape}的文档。
   * >
   * > - 形状中的[fill]{@link @ohos.arkui.shape:CommonShapeMethod#fill}属性对clipShape接口不生效。
   *
   * @param { Optional<CircleShape | EllipseShape | PathShape | RectShape | AnimatableRectShape> } shape -
   *     按指定的形状（形状中可包含位置信息）对当前组件进行裁剪。
   *     <br>被裁剪仍可响应绑定的手势事件。
   *     <br>当shape的值为undefined时，恢复为不添加指定形状的裁剪。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  clipShape(shape: Optional<CircleShape | EllipseShape | PathShape | RectShape | AnimatableRectShape>): T;

  /**
   * 为组件添加可调节进度的遮罩，遮罩覆盖在组件内容上方，通过进度值控制遮罩的显示范围。
   *
   * @param { ProgressMask } value - 在当前组件上加上可动态设置进度、最大值和颜色的遮罩。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  mask(value: ProgressMask): T;

  /**
   * 为组件添加可调节进度的遮罩，遮罩覆盖在组件内容上方，通过进度值控制遮罩的显示范围。与[mask<sup>12+</sup>]{@link CommonMethod#mask(value: ProgressMask)}相比，新增了对
   * undefined类型的支持。
   *
   * @param { Optional<ProgressMask> } mask - 在当前组件上加上可动态设置进度和颜色的遮罩。遮罩的最大值(total)在构造ProgressMask对象时设定，不可动态修改。可通过
   *     ProgressMask对象的updateProgress()方法更新进度值、updateColor()方法更新颜色、enableBreathingAnimation()方法开关呼吸光晕动画。
   *     <br>当mask的值为undefined时，恢复为无进度遮罩效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  mask(mask: Optional<ProgressMask>): T;

  /**
   * 为组件添加指定形状或可调节进度的遮罩。
   *
   * @param { CircleAttribute | EllipseAttribute | PathAttribute | RectAttribute | ProgressMask } value - 参数为对应形状类型的组件时，
   *     在当前组件上加上指定形状的遮罩（圆形、椭圆、路径或矩形）；参数为ProgressMask时，在当前组件上加上可动态设置进度和颜色的遮罩。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamiconly
   * @deprecated since 12
   * @useinstead CommonMethod#maskShape
   */
  mask(value: CircleAttribute | EllipseAttribute | PathAttribute | RectAttribute | ProgressMask): T;

  /**
   * 为组件添加指定形状的遮罩，在组件上叠加指定形状的覆盖层。
   * 
   * > **说明：**
   * >
   * > - 不同的形状支持的属性范围不同，路径是一种形状，除此之外还有椭圆、矩形等形状。
   * >
   * > - 路径的形状不支持设置宽度和高度。具体形状支持的属性参考具体形状的文档。
   * >
   * > - 形状中的fill属性对maskShape接口生效，用于设置遮罩的颜色。
   *
   * @param { CircleShape | EllipseShape | PathShape | RectShape } value - 在当前组件上加上指定形状的遮罩或可调节进度的遮罩。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 12 dynamic
   */
  maskShape(value: CircleShape | EllipseShape | PathShape | RectShape): T;

  /**
   * 为组件添加指定形状的遮罩，在组件上叠加指定形状的覆盖层。与
   * [maskShape<sup>12+</sup>]{@link CommonMethod#maskShape(value: CircleShape | EllipseShape | PathShape | RectShape)}相
   * 比，新增了对undefined类型的支持。
   * 
   * > **说明：**
   * >
   * > 不同的形状支持的属性范围不同，路径是一种形状，除此之外还有椭圆、矩形等形状。
   * >
   * > 路径的形状不支持设置宽度和高度。具体形状支持的属性参考具体形状的文档。
   * >
   * > 形状中的fill属性对maskShape接口生效，用于设置遮罩的颜色。
   *
   * @param { Optional<CircleShape | EllipseShape | PathShape | RectShape> } shape - 参数为对应形状类型的组件时，在当前组件上加上指定形状的遮罩（圆形、椭圆
   *     、路径或矩形）；参数为ProgressMask时，在当前组件上加上可动态设置进度、最大值和颜色的遮罩。
   *     <br>当shape的值为undefined时，会重置当前值，恢复为无指定形状遮罩效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  maskShape(shape: Optional<CircleShape | EllipseShape | PathShape | RectShape>): T;

  /**
   * 组件的唯一标识，唯一性由使用者保证。
   * 此接口仅用于对应用的测试。与id同时使用时，后赋值的属性会覆盖先赋值的属性，建议仅设置id。
   *
   * @param { string } value - 组件的唯一标识，唯一性由使用者保证。与id同时使用时，后赋值的属性会覆盖先赋值的属性，建议仅设置id。<br>默认值：''
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 23]
   * @atomicservice
   * @since 12 dynamic
   * @test
   */
  key(value: string): T;

  /**
   * 组件的id，开发者可以为组件设置id来标识该组件。
   *
   * @param { string } value
   * @returns { T }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @since 8
   */
  /**
   * 组件的id，开发者可以为组件设置id来标识该组件。
   *
   * @param { string } value
   * @returns { T }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @form
   * @since 9
   */
  /**
   * 组件的id，开发者可以为组件设置id来标识该组件。
   *
   * @param { string } value
   * @returns { T }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform
   * @form
   * @since 10
   */
  /**
   * 组件的唯一标识，唯一性由使用者保证。若同一个组件设置了多个id，最后设置的生效。当未设置id时，组件默认id为空。与key同时使用时，后赋值的属性会覆盖先赋值的属性。
   *
   * @param { string } value - 组件的唯一标识，唯一性由使用者保证。与key同时使用时，后赋值的属性会覆盖先赋值的属性。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform
   * @form
   * @atomicservice
   * @since 11 dynamic
   */
  id(value: string): T;

  /**
   * 组件内隐式共享元素转场。必须配合[animateTo]{@link @ohos.arkui.UIContext:UIContext.animateTo}使用才有动画效果，动效时长、曲线跟随
   * [animateTo]{@link @ohos.arkui.UIContext:UIContext.animateTo}中的配置，不支持[animation]{@link CommonMethod}动画。geometryTransition会
   * 同步圆角，但仅限于geometryTransition绑定处，不会操作容器内部子组件的borderRadius。
   *
   * @param { string } id - 用于设置绑定关系，id置空字符串清除绑定关系避免参与共享行为，id可更换重新建立绑定关系。同一个id只能有两个组件绑定，
   *     且分别作为in（新视图）和out（旧视图）两种不同类型角色，不能多个组件绑定同一个id。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  geometryTransition(id: string): T;

  /**
   * 组件内隐式共享元素转场。
   *
   * @param { string } id - 用于设置绑定关系，id置空字符串清除绑定关系避免参与共享行为，id可更换重新建立绑定关系。同一个id只能有两个组件绑定，
   *     且分别作为in（新视图）和out（旧视图）两种不同类型角色，不能多个组件绑定同一个id。
   * @param { GeometryTransitionOptions } options - 组件内隐式共享元素转场动画参数，需配合
   *     [animateTo]{@link @ohos.arkui.UIContext:UIContext.animateTo}使用才有动画效果。
   *     <br>默认值为 { follow: false }。  
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  geometryTransition(id: string, options?: GeometryTransitionOptions): T;

  /**
   * Tips控制。
   *
   * > **说明：**
   * >
   * > 当绑定**bindTips**的组件设置通用属性[enabled]{@link CommonMethod#enabled}为**false**时，仍支持弹出悬浮气泡。
   *
   * @param { TipsMessageType } message - 悬浮气泡信息内容。
   * @param { TipsOptions } [options] - 配置悬浮气泡的参数。
   * @returns { T } 返回当前组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamic
   */
  bindTips(message: TipsMessageType, options?: TipsOptions): T;

  /**
   * Popup控制。
   *
   * > **说明：**
   * >
   * > - 不支持在输入法类型窗口中使用子窗（showInSubWindow为true）的bindPopup，详情见输入法框架的约束与限制说明createPanel。
   * > - 该接口不能在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   * > - 请等待页面全部构建完成后再展示Popup气泡，不要在页面构建中将show设置为true，否则会导致Popup气泡显示位置及形状错误。
   *
   * @param { boolean } show - 气泡显示状态。<br/>true：弹出气泡；false：关闭气泡。<br/>默认值：false
   * @param { PopupOptions } popup [since 7 - 7] - 配置弹出气泡的参数。
   * @param { PopupOptions | CustomPopupOptions } popup [since 8] - 配置弹出气泡的参数。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  bindPopup(show: boolean, popup: PopupOptions | CustomPopupOptions): T;

  /**
   * 菜单组件。
   *
   * > **说明：**
   * >
   * > - 从API version 20开始，仅当**content**的入参类型为Array&lt;MenuElement&gt;时，才可在[attributeModifier]{@link CommonMethod#attributeModifier}中调用此接口。
   * > - 使用**CustomBuilder**方式的**bindMenu**不支持显示多级菜单，请改用Menu组件。
   * > - 可通过设置MenuOptions中的**showInSubWindow**属性，将**bindMenu**配置为在子窗口中显示。
   *
   * @param { { value: ResourceStr; icon?: ResourceStr; action: () => void }[] | CustomBuilder } content
   *     action: () => void }[] | CustomBuilder } content - 表示菜单的内容。[since 7 - 10]
   * @param { MenuOptions } [options] - 表示菜单的选项。
   * @param { Array<MenuElement> | CustomBuilder } content - 表示菜单的内容。[since 11]
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  bindMenu(content: Array<MenuElement> | CustomBuilder, options?: MenuOptions): T;

  /**
   * 菜单组件。
   *
   * @param { boolean } isShow true表示显示菜单，false表示隐藏菜单，默认值为false。
   * @param { Array<MenuElement> | CustomBuilder } content - 表示菜单的内容。
   * @param { MenuOptions } [options] - 表示菜单的选项。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  bindMenu(isShow: boolean, content: Array<MenuElement> | CustomBuilder, options?: MenuOptions): T;

  /**
   * 将上下文菜单绑定到此组件，当用户长按或右键单击该组件时显示。仅支持自定义菜单项。
   *
   * > **说明：**
   * >
   * > - **bindContextMenu**（默认在子窗口中实现）在输入法窗口中不支持。
   * > - 该接口不能在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   * > - 当**responseType**为**ResponseType.RightClick**时，不支持鼠标设备长按。
   *
   * @param { CustomBuilder } content - 表示上下文菜单的内容。
   * @param { ResponseType } responseType - 表示上下文菜单的响应类型，用鼠标设备长按
   *     不支持。
   * @param { ContextMenuOptions } [options] - 表示上下文菜单的选项。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  bindContextMenu(content: CustomBuilder, responseType: ResponseType, options?: ContextMenuOptions): T;

  /**
   * 将上下文菜单绑定到此组件，当用户长按或右键单击
   * 组件，支持自定义或固定样式的菜单项。
   *
   * > **说明：**
   * >
   * > - **bindContextMenuByResponseType**（默认在子窗口中实现）在输入法窗口中不支持。
   * > - 该接口不能在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   * > - 当**responseType**为**ResponseType.RightClick**时，不支持鼠标设备长按。
   *
   * @param { CustomBuilder | Array<MenuElement> } content - 上下文菜单的内容。
   * @param { ResponseType } responseType - 上下文菜单响应类型。用鼠标设备长按
   *     不支持。
   * @param { ContextMenuOptions } [options] - 上下文菜单选项。
   * @returns { T } 返回当前组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  bindContextMenuByResponseType(content: CustomBuilder | Array<MenuElement>, responseType: ResponseType,
      options?: ContextMenuOptions): T;

  /**
   * 将上下文菜单绑定到组件上，当用户长按或右键该组件时显示。仅支持自定义菜单项。鼠标设备不支持长按操作。
   *
   * > **说明：**
   * >
   * > - **bindContextMenuWithResponse**（默认在子窗口中实现）在输入法窗口中不支持。
   * > - 该接口不能在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { CustomBuilderT<ResponseType> | undefined } content - 表示上下文菜单的内容。传入undefined表示解绑。
   * @param { ContextMenuOptions } [options] - 表示上下文菜单的选项。
   * @returns { T } 返回当前组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  bindContextMenuWithResponse(content: CustomBuilderT<ResponseType> | undefined, options?: ContextMenuOptions): T;

  /**
   * 将上下文菜单绑定到此组件，当用户长按或右键单击
   * 组件，支持自定义或固定样式的菜单项。不支持使用鼠标设备长按。
   *
   * > **说明：**
   * >
   * > - **bindContextMenuWithResponse**（默认在子窗口中实现）在输入法窗口中不支持。
   * > - 该接口不能在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { CustomBuilderT<ResponseType> | Array<MenuElement> | undefined } content - 上下文菜单的内容。Undefined表示解除绑定。
   * @param { ContextMenuOptions } [options] - 上下文菜单选项。
   * @returns { T } 返回当前组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  bindContextMenuWithResponse(content: CustomBuilderT<ResponseType> | Array<MenuElement> | undefined,
    options?: ContextMenuOptions): T;

  /**
   * 为组件绑定上下文菜单，其可见性受isShown设置约束。
   *
   * > **说明：**
   * >
   * > - **bindContextMenu**（默认在子窗口中实现）在输入法窗口中不支持。
   * > - 该接口不能在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { boolean } isShown - true表示显示内容，false表示隐藏内容，默认值为false。
   *     <p><strong>注意</strong>：
   *     <br>只有在相关页面构建完成后，菜单才能正常显示。如果在构建完成前将该参数设置为true，可能会出现显示异常，如位置偏移、变形或无法弹出
   *     等问题。不支持通过长按触发拖拽。
   *     </p>
   * @param { CustomBuilder } content - 表示上下文菜单的内容。
   * @param { ContextMenuOptions } [options] - 表示上下文菜单的选项。
   * @returns { T } 返回当前组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  bindContextMenu(isShown: boolean, content: CustomBuilder, options?: ContextMenuOptions): T;

  /**
   * 将上下文菜单绑定到组件，组件的可见性受isShow设置的约束。
   *
   * > **说明：**
   * >
   * > - **bindContextMenuByIsShow**（默认在子窗口中实现）在输入法窗口中不支持。
   * > - 该接口不能在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { boolean } isShow - true表示显示内容，false表示隐藏内容，默认为false。
   *     <p><strong>注意</strong>：
   *     <br>只有在构建了相关页面后，菜单才能正常显示。如果设置了该参数在构建完成之前设置为true，显示问题，如错位、扭曲或无法弹出上，可能会发生。不支持长按拖动。
   *     </p>.
   * @param { CustomBuilder | Array<MenuElement> } content - 上下文菜单的内容。
   * @param { ContextMenuOptions } [options] - 上下文菜单选项。
   * @returns { T } 返回当前组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  bindContextMenuByIsShow(isShow: boolean, content: CustomBuilder | Array<MenuElement>, options?: ContextMenuOptions): T;

  /**
   * 给组件绑定全屏模态页面，通过isShow参数控制模态页面的显示与隐藏。模态页面内容自定义，显示方式可设置无动画转场、上下切换转场以及透明度渐变转场。
   * 
   * > **说明：**
   * >
   * > 该接口不支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { boolean } isShow - 是否显示全屏模态页面。
   *     <br>-true：显示全屏模态页面。
   *     <br>-false：隐藏全屏模态页面。
   *     <br>从API version 10开始，该参数支持[$$](docroot://ui/state-management/arkts-two-way-sync.md)双向绑定变量。
   *     <br>从API version 18开始，该参数支持[!!](docroot://ui/state-management/arkts-new-binding.md#系统组件参数双向绑定)双向绑定变量。
   * @param { CustomBuilder } builder - 配置全屏模态页面内容。<!--RP1--><!--RP1End-->
   * @param { ModalTransition } type - 全屏模态页面的系统转场方式。
   *     <br>取值原则：DEFAULT-上下切换过渡，NONE-无动画过渡，ALPHA-透明渐变过渡。
   *     <br> 默认值：ModalTransition.DEFAULT，即上下切换过渡。
   *     <br>**说明：**
   *     <br> 与transition同时设置时，此属性不生效，仅transition生效。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  bindContentCover(isShow: boolean, builder: CustomBuilder, type?: ModalTransition): T;

  /**
   * 给组件绑定全屏模态页面，通过isShow参数控制模态页面的显示与隐藏。模态页面内容与转场方式均可自定义设置。
   * 
   * > **说明：**
   * >
   * > 该接口不支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { boolean } isShow - 是否显示全屏模态页面。
   *     <br>-true：显示全屏模态页面。
   *     <br>-false：隐藏全屏模态页面。
   *     <br>从API version 10开始，该参数支持[$$](docroot://ui/state-management/arkts-two-way-sync.md)双向绑定变量。
   *     <br>从API version 18开始，该参数支持[!!](docroot://ui/state-management/arkts-new-binding.md#系统组件参数双向绑定)双向绑定变量。
   * @param { CustomBuilder } builder - 配置全屏模态页面内容。<!--RP1--><!--RP1End-->
   * @param { ContentCoverOptions } options - 配置全屏模态页面的可选属性。不传入此参数时，各可选属性使用各自默认值。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  bindContentCover(isShow: boolean, builder: CustomBuilder, options?: ContentCoverOptions): T;

  /**
   * 给组件绑定半模态页面，通过isShow参数控制半模态页面的显示与隐藏，builder参数配置半模态页面的内容，options参数配置半模态页面的可选属性。
   * 
   * > **说明：**
   * >
   * > 该接口不支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { boolean } isShow - 是否显示半模态页面。
   *     <br>true：显示半模态页面。
   *     <br>false：隐藏半模态页面。
   *     <br>从API version 10开始，该参数支持[$$](docroot://ui/state-management/arkts-two-way-sync.md)双向绑定变量。
   *     <br>从API version 18开始，该参数支持[!!](docroot://ui/state-management/arkts-new-binding.md)双向绑定变量。
   * @param { CustomBuilder } builder - 配置半模态页面内容。
   * @param { SheetOptions } options - 配置半模态页面的可选属性。如果不传入该参数，则不配置半模态页面的额外属性，各项属性使用其各自默认值。
   * @returns { T } 返回当前组件，用于链式调用。

   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  bindSheet(isShow: boolean, builder: CustomBuilder, options?: SheetOptions): T;

  /**
   * 设置组件不同状态的样式。
   *
   * > **说明：**
   * >
   * > 该接口不支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { StateStyles } value - 设置组件不同状态的样式。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  stateStyles(value: StateStyles): T;

  /**
   * 标记支持分布式迁移的组件Id，系统通过该Id匹配两端设备上的对应组件，并据此恢复组件的特定状态。不同组件的迁移效果和限制有所不同：Grid的ScrollBar位置无法迁移；Scroll在两端设备显示规格不同或布局参数差异导致布局不一致时会影响迁移效果；WaterFlow还会迁移顶部FlowItem相对WaterFlow的主轴偏移值（单位为vp）。
   *
   * @param { number } value - 标记支持分布式迁移的组件Id，用于两端设备组件的配对。取值为整数，具体范围以接口实现约束为准。同一个应用中各个支持分布式迁移组件的Id必须不同；否则可能导致两端设备组件无法正确配对，影响分布式迁移时的状态恢复。
   * @returns { T } 返回当前组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @since 8
   */
  /**
   * 标记支持分布式迁移的组件Id，系统通过该Id匹配两端设备上的对应组件，并据此恢复组件的特定状态。不同组件的迁移效果和限制有所不同：Grid的ScrollBar位置无法迁移；Scroll在两端设备显示规格不同或布局参数差异导致布局不一致时会影响迁移效果；WaterFlow还会迁移顶部FlowItem相对WaterFlow的主轴偏移值（单位为vp）。
   *
   * @param { number } value - 标记支持分布式迁移的组件Id，用于两端设备组件的配对。取值为整数，具体范围以接口实现约束为准。同一个应用中各个支持分布式迁移组件的Id必须不同；否则可能导致两端设备组件无法正确配对，影响分布式迁移时的状态恢复。
   * @returns { T } 返回当前组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform
   * @atomicservice
   * @since 11 dynamic
   */
  restoreId(value: number): T;

  /**
   * 组件可见区域变化时触发该回调。开发指导及常见问题请参考[感知组件可见性](docroot://ui/arkts-manage-components-visibility.md)指南。
   *
   * > **说明：**
   * >
   * >- 从API version 20开始，该接口支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   * >
   * >- 仅提供自身节点相对于所有祖先节点（直到window边界）的相对裁切面积与自身面积的比值及其变化趋势。
   * >
   * >- 不支持兄弟组件对自身节点的遮挡计算，不支持所有祖先的兄弟节点对自身节点的遮挡计算，不支持窗口遮挡计算，不支持组件旋转计算，如[Stack]{@link @global:Stack}、[Z序控制]{@link CommonMethod#zIndex}、[rotate]{@link CommonMethod#rotate(value: RotateOptions)}等。
   * >
   * >- 不支持非挂树节点的可见面积变化计算。例如，预加载的节点、通过[overlay]{@link CommonMethod#overlay}能力挂载的自定义节点。
   * >
   * >- 不支持[scale]{@link CommonMethod#scale(value: ScaleOptions)}属性，如需支持[scale]{@link CommonMethod#scale(value: ScaleOptions)}，则需使用[onVisibleAreaChange<sup>22+</sup>](#onvisibleareachange22)，将measureFromViewport设置为true。
   *
   * @param { Array<number> } ratios - 阈值数组。其中，每个阈值代表组件可见面积（即组件在屏幕显示区的面积，只计算父组件内的面积，超出父组件部分不会计算）与组件自身面积的比值。当组件可见面积与自身面积的比值在变化中，达到所设阈值时，均会触发该回调。每个阈值的取值范围为[0.0, 1.0]，如果开发者设置的阈值小于0.0，则实际取值为0.0；如果设置的阈值大于1.0，则实际取值为1.0。<br>**说明：** <br>当数值接近边界0和1时，将会按照误差不超过0.001的规则进行舍入。例如，0.9997会被近似为1。
   * @param { function } event - 组件可见区域变化事件的回调。 [since 9 - 12]
   * @param { VisibleAreaChangeCallback } event - 组件可见区域变化事件的回调。 [since 13]
   * @returns { T } 返回当前组件，可用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  onVisibleAreaChange(ratios: Array<number>, event: VisibleAreaChangeCallback): T;

  /**
   * 组件可见区域变化时触发该回调。可以通过measureFromViewport设置可见区域计算模式。开发指导及常见问题请参考
   * [感知组件可见性](docroot://ui/arkts-manage-components-visibility.md)指南。
   *
   * @param { Array<number> } ratios - 阈值数组。其中，每个阈值代表组件可见面积与组件自身面积的比值。当组件可见面积与自身面积的比值在变化中，达到所设阈值时，均会触发该回调。每个阈值的取值范围为[0.0, 1.0]，如果开发者设置的阈值小于0.0，则实际取值为0.0；如果设置的阈值大于1.0，则实际取值为1.0。<br>**说明：**<br>当数值接近边界0和1时，将会按照误差不超过0.001的规则进行舍入。例如，0.9997会被近似为1。
   * @param { VisibleAreaChangeCallback } event - 组件可见区域变化事件的回调。
   * @param { boolean } measureFromViewport - 设置可见区域计算模式。<br/>当measureFromViewport设置为true时，系统在计算该组件的可见区域时，会考虑父组件的
   *     [clip]{@link CommonMethod#clip(value: boolean)} 属性设置。如果父组件的[clip]{@link CommonMethod#clip(value: boolean)}为
   *     false，则认为其内的子组件可以超出其区域进行显示，因此超出父组件的区域也将被视为可见区域纳入计算；如果父组件的[clip]{@link CommonMethod#clip(value: boolean)}设置为
   *     true，则组件超出父组件的区域会被裁剪，无法显示，因此会被视为不可见区域进行计算。而当measureFromViewport设置为false时，则不考虑
   *     [clip]{@link CommonMethod#clip(value: boolean)}的影响，直接将组件超出父组件的部分视为不可见区域。<br/>measureFromViewport设置为true时，祖先节点设置
   *     [scale]{@link CommonMethod#scale(value: ScaleOptions)}属性，组件可见比例会被正确计算。
   * @returns { T } 返回当前组件，可用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 22 dynamic
   */
  onVisibleAreaChange(ratios: Array<number>, event: VisibleAreaChangeCallback, measureFromViewport: boolean): T;

  /**
   * 设置onVisibleAreaApproximateChange事件的回调参数，限制回调的执行间隔。
   *
   * > **说明：**
   * >
   * > 从API version 23开始，该接口支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { VisibleAreaEventOptions } options - 可见区域变化相关的配置参数，用于设置可见区域回调阈值、期望计算间隔以及可见区域计算模式。
   * @param { VisibleAreaChangeCallback | undefined } event - onVisibleAreaApproximateChange事件的回调函数。当组件可见面积与自身面积的比值达到options中设置的阈值时触发该回调，可见区域比例计算间隔由options中的expectedUpdateInterval参数决定。传入undefined表示不设置该回调。
   * @returns { T } 返回当前组件，可用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 17 dynamic
   */
  onVisibleAreaApproximateChange(options: VisibleAreaEventOptions, event: VisibleAreaChangeCallback | undefined): T;

  /**
   * 设置组件的图像球面化程度。球面化效果将组件内容映射到球面曲面上，使图像呈现出类似球体的立体视觉效果，值越大球面弧度越高、立体感越强。
   *
   * @param { number } value - 设置组件的图像球面化程度。球面化效果将组件内容映射到球面曲面上，使图像呈现出类似球体的立体视觉效果，值越大球面弧度越高、立体感越强。
   *     <br>取值范围：[0,1]。
   *     <br>**说明：**
   *     <br>1. 如果value等于0则图像保持原样，如果value等于1则图像为完全球面化效果。在0和1之间，数值越大，则球面化程度越高。
   *     <br>`value < 0`或者`value > 1`为异常情况，`value < 0`按0处理，`value > 1`按1处理。
   *     <br>2. 组件阴影和外描边不支持球面效果。
   *     <br>3. 设置value大于0时，组件冻屏并且把组件内容绘制到透明离屏buffer上，如果要更新组件属性则需要把value设置为0。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  sphericalEffect(value: number): T;

  /**
   * 设置组件的图像球面化程度。球面化效果将组件内容映射到球面曲面上，使图像呈现出类似球体的立体视觉效果，值越大球面弧度越高、立体感越强。与
   * [sphericalEffect<sup>12+</sup>]{@link CommonMethod#sphericalEffect(value: number)}相比，effect参数新增了对undefined类型的支持。
   *
   * @param { Optional<number> } effect - 设置组件的图像球面化程度。球面化效果将组件内容映射到球面曲面上，使图像呈现出类似球体的立体视觉效果，值越大球面弧度越高、立体感越强。
   *     <br>取值范围：[0,1]。
   *     <br>**说明：**
   *     <br>1. 如果effect等于0则图像保持原样，如果effect等于1则图像为完全球面化效果。在0和1之间，数值越大，则球面化程度越高。
   *     <br>`effect < 0`或者`effect > 1`为异常情况，`effect < 0`按0处理，`effect > 1`按1处理。
   *     <br>2. 组件阴影和外描边不支持球面效果。
   *     <br>3. 设置effect大于0时，组件冻屏并且把组件内容绘制到透明离屏buffer上，如果要更新组件属性则需要把effect设置为0。
   *     <br>当effect的值为undefined时，恢复为图像球面化程度为0的效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  sphericalEffect(effect: Optional<number>): T;

  /**
   * 设置组件图像亮起程度。
   *
   * @param { number } value - 设置组件图像亮起程度。
   *     <br>取值范围：[0,1]。
   *     <br>如果value等于0则图像为全黑，如果value等于1则图像为全亮效果。0到1之间数值越大，表示图像亮度越高。`value < 0` 或者 `value > 1`为异常情况，`value < 0`按0处理，
   *     `value > 1`按1处理。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  lightUpEffect(value: number): T;

  /**
   * 设置组件图像亮起程度。与[lightUpEffect<sup>12+</sup>]{@link CommonMethod#lightUpEffect(value: number)}相比，degree参数新增了对undefined类
   * 型的支持。
   *
   * @param { Optional<number> } degree - 设置组件图像亮起程度。
   *     <br>取值范围：[0,1]。
   *     <br>如果degree等于0则图像为全黑，如果degree等于1则图像为全亮效果。0到1之间数值越大，表示图像亮度越高。`degree < 0` 或者 `degree > 1`为异常情况，`degree < 0`按0处
   *     理，`degree > 1`按1处理。
   *     <br>当degree的值为undefined时，恢复为亮起为1的效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  lightUpEffect(degree: Optional<number>): T;

  /**
   * 将空间效果应用于组件。
   * 用于为组件设置空间效果参数。
   *
   * > **说明：**
   * >
   * > - 空间效果仅作用于[DepthComponent](./ts-basic-components-depthcomponent-sys.md)的子组件，且仅当DepthComponent相关参数设置正确才能生效。
   * >
   * > - 空间效果不支持[Web](../../../web/web-component-overview.md)、[XComponent](./ts-basic-components-xcomponent.md)、[RichEditor](./ts-basic-components-richeditor.md)、[RichText](./ts-basic-components-richtext.md)、[Video](./ts-media-components-video.md)、[Component3D](./ts-basic-components-component3d.md)、[EmbeddedComponent](./ts-container-embedded-component.md)组件。
   * >
   * > - 本模块为系统接口。
   *
   * @param { SpatialEffectParams | undefined } params - 空间效果参数。如果该参数设置为undefined，则移除空间效果。
   * @returns { T }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  spatialEffect(params: SpatialEffectParams | undefined): T;

  /**
   * 设置组件的图像边缘像素扩展距离。
   *
   * @param { PixelStretchEffectOptions } options - 设置组件的图像边缘像素扩展距离。
   *     <br>参数`options`包括上下左右四个方向的边缘像素扩展距离。
   *     <br>**说明：**
   *     <br>1. 如果距离为正值，表示向外扩展，放大原来图像大小。上下左右四个方向分别用边缘像素填充，填充的距离即为设置的边缘扩展的距离。
   *     <br>2. 如果距离为负值，表示内缩，但是最终图像大小不变。
   *     <br>内缩方式：
   *     <br>图像根据`options`的设置缩小，缩小大小为四个方向边缘扩展距离的绝对值。
   *     <br>图像用边缘像素扩展到原来大小。
   *     <br>3. 对`options`的输入约束：
   *     <br>上下左右四个方向的扩展统一为非正值或者非负值。即四个边同时向外扩或者内缩，方向一致。
   *     <br>所有方向的输入均为百分比或者具体值，不支持百分比和具体值混用。
   *     <br>所有异常情况下，显示为{0, 0, 0, 0}效果，即跟原图保持一致。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  pixelStretchEffect(options: PixelStretchEffectOptions): T;

  /**
   * 设置组件的图像边缘像素扩展距离。与
   * [pixelStretchEffect<sup>12+</sup>]{@link CommonMethod#pixelStretchEffect(options: PixelStretchEffectOptions)}相比，
   * options参数新增了对undefined类型的支持。
   *
   * @param { Optional<PixelStretchEffectOptions> } options - 设置组件的图像边缘像素扩展距离。
   *     <br>参数`options`包括上下左右四个方向的边缘像素扩展距离。
   *     <br>**说明：**
   *     <br>1. 如果距离为正值，表示向外扩展，放大原来图像大小。上下左右四个方向分别用边缘像素填充，填充的距离即为设置的边缘扩展的距离。
   *     <br>2. 如果距离为负值，表示内缩，但是最终图像大小不变。
   *     <br>内缩方式：
   *     <br>图像根据`options`的设置缩小，缩小大小为四个方向边缘扩展距离的绝对值。
   *     <br>图像用边缘像素扩展到原来大小。
   *     <br>3. 对`options`的输入约束：
   *     <br>上下左右四个方向的扩展统一为非正值或者非负值。即四个边同时向外扩或者内缩，方向一致。
   *     <br>所有方向的输入均为百分比或者具体值，不支持百分比和具体值混用。
   *     <br>所有异常情况下，显示为{0, 0, 0, 0}效果，即跟原图保持一致。
   *     <br>当options的值为undefined时，恢复为无像素扩展效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  pixelStretchEffect(options: Optional<PixelStretchEffectOptions>): T;

  /**
   * 设置组件的自定义组合键。快捷键的响应、绑定和不生效场景需满足下文[快捷键使用注意事项](#快捷键使用注意事项)和[禁止绑定的系统快捷键](#禁止绑定的系统快捷键)中的约束。
   *
   * @param { string | FunctionKey } value - 热键的单个字符（可以通过键盘输入的字符）或[FunctionKey]{@link @global:FunctionKey}。<br>空字符串意为取消快捷键绑定；绑定了多个快捷键的组件不能解除绑定快捷键。<br>当value有多个字符时，不绑定组合键，先前绑定的组合键仍然有效。<br>
   * @param { Array<ModifierKey> } keys - 热键组合。<br>仅当value为[FunctionKey]{@link @global:FunctionKey}的情况下keys的值可以为空。<br>当keys有重复的控制键时，不绑定组合键，先前绑定的组合键仍然有效。<br>
   * @param { function } [action] - 组合快捷键触发成功后的自定义事件回调。若未设置该参数，则组合快捷键行为与click行为一致。<br>
   * @returns { T } 返回当前组件，用于支持后续链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  keyboardShortcut(value: string | FunctionKey, keys: Array<ModifierKey>, action?: () => void): T;

  /**
   * 设置是否启用无障碍分组。启用无障碍分组后，组件及其子组件作为一整个可选中组件，无障碍服务不再关注子组件内容。 若组件启用无障碍分组，当组件不包含通用文本属性，同时未设置无障碍文本accessibilityText时，将默认拼接其子组件的通用文本属性作为组件的合并文本。若某一子组件没有通用文本属性，则忽略该子组件不进行拼接，此时合并文本不使用子组件的无障碍文本。 当子组件accessibilityLevel设置为"yes"时则不受accessibilityGroup约束，在满足屏幕朗读其他规则下，子组件可聚焦。
   *
   * > **说明：**
   * >
   * > 该接口不支持在attributeModifier中调用。
   *
   * @param { boolean } value - 无障碍分组，设置为true时表示该组件及其所有子组件为一整个可以选中的组件，无障碍服务将不再关注其子组件内容，会合并子组件的文本与无障碍信息，并将其发送至无障碍服务；
   *         设置为false表示不启用无障碍分组。
   *     默认值：false
   * @returns { T } 返回当前对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form [since 12]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  accessibilityGroup(value: boolean): T;

  /**
   * 设置是否启用无障碍分组。启用无障碍分组后，组件及其子组件作为一整个可选中组件，无障碍服务不再关注子组件内容。
   * 若组件启用无障碍分组，当组件不包含通用文本属性，同时未设置无障碍文本accessibilityText时，将默认拼接其子组件的通用文本属性作为组件的合并文本。
   * 若某一子组件没有通用文本属性，则忽略该子组件不进行拼接，此时合并文本不使用子组件的无障碍文本。
   * 当子组件accessibilityLevel设置为"yes"时则不受accessibilityGroup约束，在满足屏幕朗读其他规则下，子组件可聚焦。
   * 通过accessibilityPreferred启用优先拼接无障碍文本进行朗读后，将优先拼接其子组件的无障碍文本属性作为组件的合并文本。
   * 若某一子组件未设置无障碍文本，则继续拼接该子组件的通用文本属性，若该子组件没有通用文本属性，则忽略该子组件不进行拼接。
   * 从API version 23开始，通过accessibilityOptions中的相关配置项（stateControllerRoleType或stateControllerId、
   * actionControllerRoleType或actionControllerId），可以指定一个特定子组件，由该子组件的状态信息和点击事件来接管当前聚合组件的无障碍能力。
   *
   * > **说明：**
   * >
   * > 该接口不支持在attributeModifier中调用。
   *
   * @param { boolean } isGroup - 无障碍分组，设置为true时表示该组件及其所有子组件为一整个可以选中的组件，无障碍服务将不再关注其子组件内容，会合并子组件的文本与无障碍信息，并将其发送至无障碍服务；
   *         设置为false表示不启用无障碍分组。
   *     默认值：false
   * @param { AccessibilityOptions } accessibilityOptions - 无障碍分组的配置选项对象，包含以下属性：<br/>
   *         - accessibilityPreferred：设置为true时，使应用优先拼接无障碍文本进行朗读；设置为false时，应用进行屏幕朗读时不会优先使用无障碍文本。
   *     - stateControllerRoleType或stateControllerId：从API version 23开始支持，指定一个特定子组件，使用该子组件的状态信息作为当前聚合组件的无障碍状态。
   *     - actionControllerRoleType或actionControllerId：从API version 23开始支持，指定一个特定子组件，使用该子组件的点击事件作为当前聚合组件的无障碍操作。
   * @returns { T } 返回当前对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 14 dynamic
   */
  accessibilityGroup(isGroup: boolean, accessibilityOptions: AccessibilityOptions): T;

  /**
   * 设置无障碍文本。当组件不包含文本属性时，开发人员可通过设置无障碍文本属性，使不包含文字信息的组件能够播报无障碍文本的内容；当组件同时包含文本属性时，在朗读场景仅播报无障碍文本。
   *
   * > **说明：**
   * >
   * > 该接口不支持在attributeModifier中调用。
   *
   * @param { string } value - 无障碍文本，当组件不包含文本属性时，屏幕朗读选中此组件时不播报，使用者无法清楚地知道当前选中了什么组件。
   *         为了解决此场景，开发人员可为不包含文字信息的组件设置无障碍文本，当屏幕朗读选中此组件时播报无障碍文本的内容，帮助屏幕朗读的使用者清楚地知道自己选中了什么组件。
   *     默认值：“”<br/>**说明：**<br/>若组件既拥有文本属性，又拥有无障碍文本属性，则组件被选中时，仅播报无障碍文本内容。
   *     若组件设置了无障碍分组属性为true，但是既没有无障碍文本属性，也没有文本属性，会对其子节点的组件进行文本拼接（深度优先）。
   *     不对无障碍文本属性进行拼接，如需优先拼接无障碍文本，则需设置accessibilityGroup的accessibilityPreferred。
   * @returns { T } 返回当前对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form [since 12]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  accessibilityText(value: string): T;

  /**
   * 设置屏幕朗读扫动走焦过程中下一个接收焦点的组件。
   *
   * @param { string } nextId - 下一个接收焦点的组件的唯一标识id（通过[id]{@link CommonMethod#id}设置）。<br>若唯一标识id无对应组件，则设置无效。
   * @returns { T } 返回当前对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  accessibilityNextFocusId(nextId: string): T;

  /**
   * 为页面设置屏幕朗读初始焦点。屏幕朗读首次进入当前页面时，会将焦点定位到设置为true的组件，便于开发者引导用户优先关注页面核心内容。
   *
   * @param { boolean } focus - 为页面设置屏幕朗读初始焦点。值为true则表示该组件为当前页默认首焦点，值为false则不设置该组件为默认首焦点。
   * @returns { T } 返回当前对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  accessibilityDefaultFocus(focus: boolean): T;

  /**
   * 设置当前组件和宿主应用为同page模式。
   * 针对跨进程嵌入式显示的组件，例如EmbeddedComponent，其子树场景中出现的跳焦问题，可通过设置accessibilityUseSamePage属性解决。
   * 因跨进程嵌入式显示的组件启动进程的页面变化事件与宿主页面变化事件发送时序不一致，可能导致焦点从当前组件移至另一组件，此现象称为“跳焦”。
   *
   * @param { AccessibilitySamePageMode } pageMode - 当前跨进程嵌入式显示的组件和宿主应用的同page模式。
   * @returns { T } 返回当前对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  accessibilityUseSamePage(pageMode: AccessibilitySamePageMode): T;

  /**
   * 设置无障碍节点是否支持屏幕朗读滚动操作。当屏幕朗读在扫动走焦时，若容器内当前页面无可聚焦的组件，会发起一次自动滚动操作。
   *
   * @param { boolean } isTriggerable - 用于表示组件是否支持该能力。<br/>支持的值为：<br/>true：屏幕朗读焦点切换而容器内当前页面无可聚焦的组件时，需要自动滚动操作。
   *     false：屏幕朗读焦点切换而容器内当前页面无可聚焦的组件时，不需要自动滚动操作。<br/>undefined：还原默认值。<br/>默认值：true。<br/>**说明：**
   *     1. 该属性不影响原先无障碍节点属性ElementAttributeValues中的scrollable。<br/>2. 组件在屏幕朗读下的滚动逻辑由屏幕朗读根据该属性和组件是否支持scroll来决定。
   *     3. 该属性为通用属性，所有基础组件均可配置。建议配置的滚动组件类型，如List、Grid、Scroll、WaterFlow等。
   * @returns { T } 返回当前对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  accessibilityScrollTriggerable(isTriggerable: boolean): T;

  /**
   * 设置无障碍文本，支持通过Resource引用资源文件。当组件不包含文本属性时，开发人员可通过设置无障碍文本属性，使不包含文字信息的组件能够播报无障碍文本的内容；当组件同时包含文本属性时，在朗读场景仅播报无障碍文本。
   *
   * > **说明：**
   * >
   * > 该接口不支持在attributeModifier中调用。
   *
   * @param { Resource } text - 无障碍文本引用资源，当组件不包含文本属性时，屏幕朗读选中此组件时不播报，使用者无法清楚地知道当前选中了什么组件。
   *         为了解决此场景，开发人员可为不包含文字信息的组件设置无障碍文本，当屏幕朗读选中此组件时播报无障碍文本的内容，帮助屏幕朗读的使用者清楚地知道自己选中了什么组件。
   *     **说明：**<br/>若组件既拥有文本属性，又拥有无障碍文本属性，则组件被选中时，仅播报无障碍文本内容。
   *     若组件设置了无障碍分组属性为true，但是既没有无障碍文本属性，也没有文本属性，会对其子节点的组件进行文本拼接（深度优先）。
   *     不对无障碍文本属性进行拼接，如需优先拼接无障碍文本，则需设置accessibilityGroup的accessibilityPreferred。
   * @returns { T } 返回当前对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 12 dynamic
   */
  accessibilityText(text: Resource): T;

  /**
   * 设置无障碍组件类型，不同组件类型有对应的朗读方式，可以根据应用诉求，修改组件类型，用于控制无障碍模式下对组件的朗读方式和朗读内容。
   *
   * @param { AccessibilityRoleType } role - 屏幕朗读播报的组件类型，如按钮、图表。具体类型可由开发者根据需要选择。
   * @returns { T } 返回当前对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  accessibilityRole(role: AccessibilityRoleType): T;

  /**
   * 该接口在无障碍模式下，设置无障碍节点获焦、失焦状态的回调函数。当无障碍焦点移入或移出当前组件，导致获焦、失焦状态发生变化时，触发回调函数。
   *
   * @param { AccessibilityFocusCallback } callback - 在无障碍模式下，当组件获焦、失焦状态发生变化时，向注册方通知当前状态。入参设置为undefined时，取消回调注册。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  onAccessibilityFocus(callback: AccessibilityFocusCallback): T;

  /**
   * 该接口在无障碍模式下，可在无障碍控制操作触发前通知注册的回调函数，由注册方决定是否拦截该次无障碍控制操作。对不支持点击操作的组件，即使注册该回调也不会被触发。
   *
   * @param { AccessibilityActionInterceptCallback } callback - 在无障碍模式且组件支持点击的前提下，在无障碍控制操作触发前通知注册方该次无障碍控制操作，
   *         由注册方决定是否拦截该操作。未开启无障碍模式或组件不支持点击时，回调均不会触发。<br> 入参设置为undefined时，取消回调注册。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 20 dynamic
   */
  onAccessibilityActionIntercept(callback: AccessibilityActionInterceptCallback): T;

  /**
   * 设置组件的文本提示信息，仅在与车机交互的场景下供车机的无障碍服务监听并响应。
   *
   * > **说明：**
   * >
   * > 从API version 20开始，该接口支持在attributeModifier中调用。该接口用于设置组件通用属性，通过该属性接口进行配置的文本内容仅会被车机的无障碍服务所监听并响应，因此该接口仅在与车机交互的场景下生效<!--RP1--><!--RP1End-->。
   *
   * @param { string } value - 组件的文本提示信息，仅在与车机交互的场景下供车机的无障碍服务监听并响应。
   * @returns { T } 返回当前对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 12 dynamic
   */
  accessibilityTextHint(value: string): T;

  /**
   * 设置无障碍说明。该属性用于为用户进一步说明当前组件，开发人员可为组件设置相对较详细的解释文本，帮助用户理解将要执行的操作。
   *
   * > **说明：**
   * >
   * > 该接口不支持在attributeModifier中调用。
   *
   * @param { string } value - 无障碍说明，用于为用户进一步说明当前组件，开发人员可为组件的该属性设置相对较详细的解释文本，帮助用户理解将要执行的操作。如帮助用户理解将要执行的操作可能导致什么后果，尤其是当这些后果无法从组件本身属性与无障碍文本中了解到时。若组件既拥有文本属性又拥有无障碍说明属性，则组件被选中时，先播报组件的文本属性，再播报无障碍说明属性的内容。
   *     默认值：“”
   * @returns { T } 返回当前对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form [since 12]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  accessibilityDescription(value: string): T;

  /**
   * 设置无障碍说明，支持通过Resource引用资源文件。该属性用于为用户进一步说明当前组件，开发人员可为组件设置相对较详细的解释文本，帮助用户理解将要执行的操作。
   *
   * > **说明：**
   * >
   * > 该接口不支持在attributeModifier中调用。
   *
   * @param { Resource } description - 无障碍说明引用资源，用于为用户进一步说明当前组件，开发人员可为组件的该属性设置相对较详细的解释文本，帮助用户理解将要执行的操作。
   *         如帮助用户理解将要执行的操作可能导致什么后果，尤其是当这些后果无法从组件本身属性与无障碍文本中了解到时。若组件既拥有文本属性又拥有无障碍说明属性，则组件被选中时，先播报组件的文本属性，再播报无障碍说明属性的内容。
   * @returns { T } 返回当前对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 12 dynamic
   */
  accessibilityDescription(description: Resource): T;

  /**
   * 设置无障碍重要性。该属性用于控制某个组件是否可被无障碍辅助服务所识别。
   *
   * @param { string } value - 无障碍重要性，用于控制某个组件是否可被无障碍辅助服务所识别。<br/>支持的值为：<br/>
   *         "auto"：当前组件由无障碍辅助服务和ArkUI进行综合判断组件是否可被无障碍辅助服务所识别。
   *     "yes"：当前组件可被无障碍辅助服务所识别。当父组件启用无障碍分组时，设置为"yes"的子组件不受分组约束，在满足屏幕朗读其他规则下仍可聚焦。<br/>"no"：当前组件不可被无障碍辅助服务所识别。
   *     "no-hide-descendants"：当前组件及其所有子组件不可被无障碍辅助服务所识别。<br/>默认值："auto"<br/>**说明：**
   *     当accessibilityLevel设置成"auto"时，组件是否可被无障碍辅助服务所识别取决于以下多方面因素：<br/>1. 组件是否可被识别由无障碍辅助服务内部判断，自行选择。
   *     2. 若组件的父组件accessibilityGroup属性中isGroup设置为true，无障碍服务将不再关注其子组件内容，组件不可被无障碍辅助服务所识别。
   *     3. 若组件的父组件accessibilityLevel属性设置为"no-hide-descendants"，组件不可被无障碍辅助服务所识别。
   * @returns { T } 返回当前对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form [since 12]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  accessibilityLevel(value: string): T;

  /**
   * 设置无障碍虚拟子节点。对自绘制组件传入一个CustomBuilder，该CustomBuilder中的组件在后端仅做布局不做显示，辅助应用获取无障碍节点信息时会返回CustomBuilder中的节点信息。
   * 如使用画布组件Canvas时，可以通过虚拟节点设置相应位置和大小匹配的占位组件，让无障碍服务识别到对应区域的自绘制信息。
   *
   * <p><strong>注意</strong>：
   * <br>该接口不支持在attributeModifier中调用。</p>
   *
   * @param { CustomBuilder } builder - 无障碍虚拟子节点，使开发者可以对自绘制组件传入一个CustomBuilder，该CustomBuilder中的组件在后端仅做布局不做显示，
   *         辅助应用获取无障碍节点信息时会返回CustomBuilder中的节点信息。
   * @returns { T } 返回当前对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form [since 12]
   * @atomicservice
   * @since 11 dynamic
   */
  accessibilityVirtualNode(builder: CustomBuilder): T;

  /**
   * 无障碍节点是否选中的状态维护，用于支持多选，表示组件是否被选中。此接口只影响屏幕朗读场景下的组件状态播报信息。
   *
   * > **说明：**
   * >
   * > 从API version 20开始，该接口支持在attributeModifier中调用。
   *
   * @param { boolean } isCheck - 用于表示组件是否被选中。<br/>支持的值为：<br/>true：当前组件被选中。<br/>false：当前组件未被选中。<br/>
   *         undefined：由组件自行确定选中状态。<br/>默认值：undefined
   *     **说明：**<br/>1. 使用该接口设置true或false后，会默认修改该组件的checkable属性为true。
   *     2. accessibilityChecked属性代表组件是多选模式，而accessibilitySelected属性代表组件是单选模式。
   * 组件不能同时存在两种选择模式，会造成无障碍状态冲突，导致屏幕朗读等无障碍辅助应用无法正确识别选中状态。如使用当前接口设置组件为多选模式（设置为true、false），
   * 则需要保证未使用accessibilitySelected函数设置属性为true或者false，如果已设置，需使用accessibilitySelected函数设置accessibilitySelected属性为undefined
   * 模式。
   * @returns { T } 返回当前对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 13 dynamic
   */
  accessibilityChecked(isCheck: boolean): T;

  /**
   * 无障碍节点是否选中的状态维护，用于支持单选，表示组件是否被选中。此接口只影响屏幕朗读场景下的组件状态播报信息。
   *
   * > **说明：**
   * >
   * > 从API version 20开始，该接口支持在attributeModifier中调用。
   *
   * @param { boolean } isSelect - 用于表示组件是否被选中。<br/>支持的值为：<br/>true：当前组件被选中。<br/>false：当前组件未被选中。<br/>
   *         undefined：由组件自行确定选中状态。<br/>默认值：undefined
   *     **说明：**
   *     1. accessibilityChecked属性代表组件是多选模式，而accessibilitySelected属性代表组件是单选模式。
   * 组件不能同时存在两种选择模式，会造成无障碍状态冲突，导致屏幕朗读等无障碍辅助应用无法正确识别选中状态。
   *     如使用当前接口设置组件为单选模式（true、false），则需要保证未使用accessibilityChecked函数设置属性为true或者false；
   *     如果已设置，需使用accessibilityChecked函数设置accessibilityChecked属性为undefined模式。
   * @returns { T } 返回当前对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 13 dynamic
   */
  accessibilitySelected(isSelect: boolean): T;

  /**
   * 设置组件内容的遮罩类型。
   *
   * @param { Array<ObscuredReasons> } reasons - 设置组件内容的遮罩类型。<br/>仅支持[Image]{@link @global:Image}组件、
   *     [Text]{@link @global:Text}组件<!--Del-->和[FormComponent]{@link @global:FormComponent}组件<sup>12+</sup><!--DelEnd-->
   *     的隐私遮罩处理。<br>**说明：**<br/>如需在图片加载过程中显示隐私遮罩，需要设置Image组件的宽度和高度。<br/>Text
   *     组件设置子组件或设置[属性字符串]{@link @global:StyledString}时，不支持隐私遮罩。
   *     <br>默认值：[]。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  obscured(reasons: Array<ObscuredReasons>): T;

  /**
   * 复用标识，用于划分自定义组件的复用组。该接口仅可在Stage模型下使用。
   *
   * > **说明**
   * >
   * > - 根据组件的不同布局形态或类型设置对应的reuseId，以提升复用匹配的精确度。最佳实践请参考组件复用-[使用reuseId标记布局发生变化的组件](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/arkts-component_reuse#使用reuseid标记布局发生变化的组件)。
   * > - 该接口不支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { string } id - 复用标识，用于划分自定义组件的复用组。建议为不同布局或类型的组件设置不同的reuseId，以避免组件被错误复用，提升复用效率。仅在@Reusable装饰的自定义组件上生效。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  reuseId(id: string): T;

  /**
   * 为\@ReusableV2装饰的V2自定义组件设置复用选项，相同复用标识ID的组件会被互相复用，提高复用匹配的精确度。
   * 
   * > **说明：**
   * >
   * > 该接口不支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { ReuseOptions } options - 复用选项，用于配置复用标识ID，由开发者指定。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  reuse(options: ReuseOptions): T;

  /**
   * 设置宽高动画过程中的组件内容填充方式。在宽高动画过程中，renderFit决定动画终态内容与动画中间尺寸组件的对齐和缩放方式。未设置时，保持动画终态的内容大小，并且内容始终与组件保持左上角对齐。
   *
   * > **说明：**
   * >
   * > - 对于TEXTURE和SURFACE类型的XComponent组件，当不设置renderFit属性时，取默认值为RenderFit.RESIZE_FILL。 对于SURFACE类型的XComponent组件，背景色设置为不透明的纯黑色，在API version 18之前，其renderFit通用属性仅支持设置为RenderFit.RESIZE_FILL，设置其他RenderFit枚举值时不生效，仍按RenderFit.RESIZE_FILL方式渲染；在API version 18及之后，支持所有的RenderFit枚举值。 对于使用ArkUI NDK接口创建的XComponent组件，不支持使用属性获取函数getAttribute获取其renderFit属性值。 以上说明同样适用于renderFit接口。
   *
   * @param { RenderFit } fitMode - 设置宽高动画过程中的组件内容填充方式。详见[RenderFit]{@link RenderFit}。对于背景色设置为不透明的纯黑色的SURFACE类型
   *     XComponent组件，在API version 18之前仅支持设置为RenderFit.RESIZE_FILL。不设置时默认保持动画终态内容大小且与组件左上角对齐（RenderFit.TOP_LEFT）。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form [since 18]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  renderFit(fitMode: RenderFit): T;

  /**
   * 设置宽高动画过程中的组件内容填充方式。未设置时，默认取值为RenderFit.TOP_LEFT，保持动画终态的内容大小，并且内容始终与组件保持左上角对齐。对于TEXTURE和SURFACE类型的XComponent组件，当不设置
   * renderFit属性时，取默认值为RenderFit.RESIZE_FILL。与[renderFit]{@link CommonMethod#renderFit(fitMode: RenderFit)}相比，fitMode参数新
   * 增了对undefined类型的支持。当fitMode的值为undefined时，恢复为RenderFit.TOP_LEFT的效果。对于TEXTURE和SURFACE类型的XComponent组件，恢复为
   * RenderFit.RESIZE_FILL的效果。
   *
   * @param { Optional<RenderFit> } fitMode - 设置宽高动画过程中的组件内容填充方式。
   *     <br>当fitMode的值为undefined时，恢复为RenderFit.TOP_LEFT的效果，即内容填充方式与组件保持左上角对齐。对于TEXTURE和SURFACE类型的XComponent组件，恢复为
   *     RenderFit.RESIZE_FILL的效果。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 18 dynamic
   */
  renderFit(fitMode: Optional<RenderFit>): T;

  /**
   * 动态设置组件的属性方法。
   *
   * @param { AttributeModifier<T> } modifier - 在当前组件上，动态设置属性方法，支持使用if/else语法。
   *     <br>modifier: 属性修改器，开发者需要自定义class实现AttributeModifier接口。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  attributeModifier(modifier: AttributeModifier<T>): T;

  /**
   * 动态设置组件绑定的手势，适用于需要根据组件状态或用户操作动态切换手势绑定的场景。若在当次手势操作过程中触发了组件上的手势动态切换，该切换效果在当次手势结束（所有手指抬起）后的下一次手势操作中生效。
   *
   * >  **说明：**
   * >
   * >  gestureModifier不支持自定义组件。
   * >
   * > 该接口不支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { GestureModifier } modifier - 动态设置当前组件的手势绑定，支持if/else语法。<br>本参数为手势修改器，开发者需自定义class实现GestureModifier接口。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  gestureModifier(modifier: GestureModifier): T;

  /**
   * 设置组件背景提亮效果，通过调整亮度变化速率和提亮程度改变组件背景的亮度表现。
   *
   * @param { BackgroundBrightnessOptions } params - 设置组件背景提亮效果，包括：亮度变化速率、提亮程度。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  backgroundBrightness(params: BackgroundBrightnessOptions): T;

  /**
   * 设置组件背景提亮效果，通过调整亮度变化速率和提亮程度改变组件背景的亮度表现。与
   * [backgroundBrightness<sup>12+</sup>]{@link CommonMethod#backgroundBrightness(params: BackgroundBrightnessOptions)}相
   * 比，options参数新增了对undefined类型的支持。
   *
   * @param { Optional<BackgroundBrightnessOptions> } options - 设置组件背景提亮效果，包括：亮度变化速率、提亮程度。
   *     <br>当options的值为undefined时，恢复为无提亮效果的背景。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 18 dynamic
   */
  backgroundBrightness(options: Optional<BackgroundBrightnessOptions>): T;

  /**
   * 为组件绑定自定义手势判定回调。当手势即将成功时，触发用户定义的回调获取结果。
   *
   * > **说明：**
   * >
   * > 在Text组件中使用该接口时，不支持对点击事件进行自定义手势判定。
   *
   * @param { function } callback - 自定义手势判定回调。当手势即将成功时触发，用于根据手势信息和基础手势事件决定是否继续响应手势。其中gestureInfo表示当前手势的类型、标识等信息，event表示当前手势事件信息；返回GestureJudgeResult用于指定手势判定结果。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  onGestureJudgeBegin(callback: (gestureInfo: GestureInfo, event: BaseGestureEvent) => GestureJudgeResult): T;

  /**
   * 给组件绑定自定义手势识别器判定回调。
   *
   * @param { GestureRecognizerJudgeBeginCallback } callback - 自定义手势识别器判定回调。当绑定到该组件的手势即将成功时，会触发用户定义的回调来获取结果。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onGestureRecognizerJudgeBegin(callback: GestureRecognizerJudgeBeginCallback): T;

  /**
   * 给组件绑定自定义手势识别器判定回调。
   *
   * @param { GestureRecognizerJudgeBeginCallback } callback - 给组件绑定自定义手势识别器判定回调，当绑定到该组件的手势即将成功时，会触发用户定义的回调来获取结果。
   * @param { boolean } exposeInnerGesture - 暴露内部手势标识。<br>**说明：** <br>如果目标组件是组合组件，将此参数设置为true时，回调中的current参数会包含组合组件内部的手势识别器。<br>当前仅支持[Tabs]{@link @global:Tabs}，其他组件请不要设置此参数为true。<br>设置为false时，功能与原接口[onGestureRecognizerJudgeBegin](#ongesturerecognizerjudgebegin)相同。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 13 dynamic
   */
  onGestureRecognizerJudgeBegin(callback: GestureRecognizerJudgeBeginCallback, exposeInnerGesture: boolean): T;

  /**
   * 提供系统内置手势与响应链上其他组件的手势设置并行关系的回调事件。此接口对应的C API接口为[setInnerGestureParallelTo](docroot://reference/apis-arkui/capi-arkui-nativemodule-arkui-nativegestureapi-1.md#setinnergestureparallelto)。
   *
   * 当前该接口不支持将系统组合组件中的内置手势（如[Tabs]{@link @global:Tabs}组件等）与其他手势设置并行关系。
   *
   * @param { ShouldBuiltInRecognizerParallelWithCallback } callback - 系统内置手势与响应链上其他组件的手势设置并行关系的回调事件，当该组件进行[触摸测试](docroot://ui/arkts-interaction-basic-principles.md#触摸测试)时，会触发用户定义的回调来形成手势并行关系。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  shouldBuiltInRecognizerParallelWith(callback: ShouldBuiltInRecognizerParallelWithCallback): T;

  /**
   * 提供非内置手势与响应链上其他组件的手势设置并行关系的回调事件，使用callback异步回调。此接口对应的C API接口为[setGestureParallelTo](docroot://reference/apis-arkui/capi-arkui-nativemodule-arkui-nativegestureapi-3.md#setgestureparallelto)。
   *
   * @param { ShouldRecognizerParallelWithCallback } callback - 手势与响应链上其他组件的手势设置并行关系的回调事件，当该组件进行[触摸测试](docroot://ui/arkts-interaction-basic-principles.md#触摸测试)时，会触发用户定义的回调来形成手势并行关系。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  shouldRecognizerParallelWith(callback: ShouldRecognizerParallelWithCallback): T;

  /**
   * 设置组件是否独占事件。
   *
   * @param { boolean } monopolize - 组件是否独占事件。true表示组件独占事件，false表示组件不独占事件。<br>默认值：false<br>**说明：**<br>1. 如果第一根手指触发了组件事件独占，在抬起前又按下了一根手指，则第二根手指的交互继续处于组件独占状态，依次类推。<br>2. 如果开发者通过[parallelGesture]{@link CommonMethod#parallelGesture}绑定了与子组件同时触发的手势，如[PanGesture]{@link PanGesture}，子组件设置了独占控制且首个响应事件，则父组件的手势不会响应。
   * @returns { T } 返回当前组件，可用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  monopolizeEvents(monopolize: boolean): T;

  /**
   * 给组件绑定自定义事件拦截回调。
   *
   * > **说明：**
   * >
   * > 从API version 20开始，该接口支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { Callback<TouchEvent, HitTestMode> } callback - 自定义事件拦截回调。在做[触摸测试](docroot://ui/arkts-interaction-basic-principles.md#触摸测试)时回调此函数。
   * 通过返回值设置组件的HitTestMode。使用TouchEvent中的touches属性前，需先校验其是否为空。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onTouchIntercept(callback: Callback<TouchEvent, HitTestMode>): T;

  /**
   * 组件尺寸变化时触发该回调。该回调仅在布局变化导致组件尺寸发生变化时触发。
   *
   * >**说明：**
   * >
   * > 1. 该接口在布局变化导致组件尺寸发生变化时触发，由于计算精度的关系，回调参数中的尺寸值可能与真实物理尺寸存在差异。
   * >
   * > 2. onSizeChange是布局过程中触发的同步回调，直接在其中更改状态变量存在被纳入动画闭包的风险。具体而言，动画会对比动画前的布局与动画闭包后的布局，若onSizeChange的回调在动画前的布局中同步触发，那么onSizeChange回调中所做的变更将与动画闭包中的变更一同纳入动画过程。为了避免此类问题，可在onSizeChange中使用延迟时间为0ms的[setTimeout]{@link @global:setTimeout}或[postFrameCallback]{@link @ohos.arkui.UIContext:UIContext#postFrameCallback}，将UI处理逻辑延后至异步执行。
   *
   * @param { SizeChangeCallback } event - 组件尺寸变化时触发的回调函数，用于获取目标元素变化前后的尺寸。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 12 dynamic
   */
  onSizeChange(event: SizeChangeCallback): T;

  /**
   * 设置无障碍焦点绿框的绘制层级。
   *
   * > **说明：**
   * >
   * > 1. 在聚焦节点层级绘制获焦无障碍绿框，默认使用该层级绘制，由于组件的绘制顺序以及图形绘制顺序，绘制的绿框会被父组件或者Z序控制更高的兄弟组件遮挡裁切。
   * > 2. 在Z序控制顶层绘制绿框情况下，可以避免由于组件遮挡overlay、裁切clip导致无障碍绿框无法正常显示。但由于具备较高的绘制层级，如果在交互过程中需要遮挡当前获焦的组件，且不希望显示无障碍绿框，则不适合使用该配置。
   *
   * @param { FocusDrawLevel } drawLevel - 无障碍焦点绿框的绘制层级，用于控制绿框的绘制位置。默认情况下在聚焦节点层级绘制（即绘制聚焦节点本身）。
   *         可选值及含义参见FocusDrawLevel枚举，包括在聚焦节点层级绘制和在Z序控制顶层绘制两种模式。
   * @returns { T } 返回当前对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 19 dynamic
   */
  accessibilityFocusDrawLevel(drawLevel: FocusDrawLevel): T;

  /**
   * 提供在[触摸测试](docroot://ui/arkts-interaction-basic-principles.md#触摸测试)结束后，指定手势识别器是否参与后续处理的能力。
   *
   * @param { TouchTestDoneCallback } callback - 回调函数，用于指定手势识别器是否参与后续处理。在
   *     [触摸测试](docroot://ui/arkts-interaction-basic-principles.md#触摸测试)结束后，开始识别用户手势之前，会触发该回调来动态指定手势识别器是否参与后续处理。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  onTouchTestDone(callback: TouchTestDoneCallback): T;

  /**
   * 在当前节点及更高优先级节点上的事件和手势被收集完成后触发该回调。该回调可用于干预事件和手势的收集结果。
   *
   * @param { GestureCollectInterceptCallback } callback - 组件进行触摸测试时使用的回调函数。在当前节点及更高优先级节点上的事件和手势收集完成后执行，以干预收集结果。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  onGestureCollectIntercept(callback: GestureCollectInterceptCallback): T;

  /**
   * 绑定此事件的组件可作为具有悬停检测功能的拖拽响应目标。当拖拽对象悬停在目标上时，触发回调通知。此时只有一个目标可以成为响应方，并且子组件始终具有更高的响应优先级。
   *
   * 关于悬停检测的触发机制及详细使用方法，请参考开发指南[支持悬停检测](docroot://ui/arkts-common-events-drag-event.md#支持悬停检测)。
   *
   * @param { Callback<SpringLoadingContext> | null } callback - 悬停检测回调函数，当值为null时禁用悬停检测。
   * @param { DragSpringLoadingConfiguration } [configuration] - 悬停检测配置信息。当需要自定义悬停检测的触发时长、更新间隔或通知次数等行为时传入；不传入或为undefined时取[DragSpringLoadingConfiguration]{@link @ohos.arkui.dragController:dragController#DragSpringLoadingConfiguration}默认值。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  onDragSpringLoading(callback: Callback<SpringLoadingContext> | null, configuration?: DragSpringLoadingConfiguration): T;

  /**
   * 设置组件是否使用反色能力。
   * 该接口需要设置为组件的第一个属性。
   *
   * > **说明：**
   *
   * > 1. 当组件主动设置不使用反色能力时，该组件及其所有子组件均不启用反色能力，不受父组件、祖先组件以及自身子组件的反色配置影响。
   * > 2. 该接口仅在开启反色能力时生效，未开启反色能力时调用该接口设置将不产生任何效果。
   *
   * @param { boolean } value - 组件是否允许使用反色能力。true：组件允许使用反色能力；false：组件不允许使用反色能力。
   * @returns { T }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 21 dynamic
   */
  allowForceDark(value: boolean): T;

  /**
   * 设置组件的系统材质。不同系统材质对应不同的属性影响效果，该接口可以影响背景色[backgroundColor]{@link CommonMethod#backgroundColor(value: ResourceColor)}、边
   * 框颜色[borderColor]{@link CommonMethod#borderColor}、边框宽度[borderWidth]{@link CommonMethod#borderWidth}、阴影
   * [shadow]{@link CommonMethod#shadow(value: ShadowOptions | ShadowStyle)}、材质层滤镜
   * [materialFilter]{@link CommonMethod#materialFilter}效果，影响的属性与设备材质等级相关，参考
   * [ImmersiveMaterial]{@link @ohos.arkui.uiMaterial:uiMaterial.ImmersiveMaterial}。
   * [ImmersiveMaterial]{@link @ohos.arkui.uiMaterial:uiMaterial.ImmersiveMaterial}只有支持沉浸式材质的设备上设置才有效果，在不支持沉浸式材质的设备上可设置但
   * 无效果，可通过[isImmersiveMaterialSupported]{@link @ohos.arkui.uiMaterial:uiMaterial.isImmersiveMaterialSupported}判断设备是否支持
   * 沉浸式材质。使用示例请参考[示例1（设置沉浸式系统材质）](docroot://reference/apis-arkui/arkts-apis-uimaterial.md#示例1设置沉浸式系统材质)。
   * 
   * > **说明：**
   * >
   * > - [ImmersiveMaterial]{@link @ohos.arkui.uiMaterial:uiMaterial.ImmersiveMaterial}只有支持沉浸式材质的设备上设置才有效果，在不支持沉浸式材质的设备上
   * > 可设置但无效果，可通过[isImmersiveMaterialSupported]{@link @ohos.arkui.uiMaterial:uiMaterial.isImmersiveMaterialSupported}判断
   * > 设备是否支持沉浸式材质。在不支持沉浸式材质的设备上，设置ImmersiveMaterial后，组件的样式仍由已设置的通用属性决定，ImmersiveMaterial不会覆盖任何通用属性。
   * >
   * > - 当[systemMaterial]{@link CommonMethod#systemMaterial}与其影响的通用属性（背景色[backgroundColor]{@link CommonMethod#backgroundColor(value: ResourceColor)}、边框颜色[borderColor]{@link CommonMethod#borderColor}、边框宽度[borderWidth]{@link CommonMethod#borderWidth}、阴影[shadow]{@link CommonMethod#shadow(value: ShadowOptions | ShadowStyle)}、材质层滤镜[materialFilter]{@link CommonMethod#materialFilter}）同时设置时，二者会发生冲突。除阴影外，总体原则为后设置的生效；对于阴影属性，哪个生效取决于[ImmersiveMaterial]{@link @ohos.arkui.uiMaterial:uiMaterial.ImmersiveMaterial}的applyShadow参数。
   * >
   * > - 先设置[backgroundColor]{@link CommonMethod#backgroundColor(value: ResourceColor)}属性后设置
   * > [systemMaterial]{@link CommonMethod#systemMaterial}属性：backgroundColor属性被覆盖。在支持沉浸式材质的高算力和中算力设备上，背景色属性被清空为透明色；在支持沉浸
   * > 式材质的低算力设备上，材质自带的背景色效果覆盖了先设置的backgroundColor属性。开发者可通过
   * > [ImmersiveMaterial]{@link @ohos.arkui.uiMaterial:uiMaterial.ImmersiveMaterial}的接口判断当前设备的算力档位。
   * >
   * > - 先设置[systemMaterial]{@link CommonMethod#systemMaterial}属性后设置
   * > [backgroundColor]{@link CommonMethod#backgroundColor(value: ResourceColor)}属性：systemMaterial属性影响的背景色效果被覆盖，背景色属性生效
   * > 为后设置的backgroundColor属性的颜色。
   * >
   * > - 对于所有设备算力档位均需要材质颜色的场景，可以通过[ImmersiveMaterial]{@link @ohos.arkui.uiMaterial:uiMaterial.ImmersiveMaterial}的
   * > materialColor参数承载，不再设置[backgroundColor]{@link CommonMethod#backgroundColor(value: ResourceColor)}属性。
   * >
   * > - 该样式仅限当前组件使用，不会影响或继承至子组件。
   *
   * @param { SystemUiMaterial | undefined } material - 组件的系统材质对象。仅在支持沉浸式材质的设备上设置才有效果，在不支持沉浸式材质的设备上可设置但无效果，可通过
   *     [isImmersiveMaterialSupported]{@link @ohos.arkui.uiMaterial:uiMaterial.isImmersiveMaterialSupported}判断设备是否支持沉浸式
   *     材质。设置为undefined时恢复为无材质的效果，若同时设置了材质对象影响的通用属性，会恢复至对应通用属性设置的值，冲突的属性由材质对象决定，参考
   *     [ImmersiveMaterial]{@link @ohos.arkui.uiMaterial:uiMaterial.ImmersiveMaterial}。
   *     <br>**说明：**
   *     <br>不同设备算力等级下，材质效果的属性影响有差异，详见上方说明。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi [since 23 - 24]
   * @publicapi [since 26.0.0]
   * @stagemodelonly
   * @crossplatform [since 26.0.0]
   * @form
   * @atomicservice [since 26.0.0]
   * @since 23 dynamic
   */
  systemMaterial(material: SystemUiMaterial | undefined): T;

   /**
    * 标记节点是否为独立图层进行绘制，基于该分层标记使能离屏缓存并且在后续帧会复用此缓存，缓存需要刷新时会基于脏区进行局部刷新，达到降负载效果。未通过该接口设置时，节点不标记为独立图层进行绘制。
    *
    * @param { boolean | undefined } value - 标记节点是否为独立图层进行绘制。true表示标记为独立图层进行绘制；false表示不标记为独立图层进行绘制。当value的值为undefined时，按false处理。
    *     <br>**说明：**
    *     <br>以下场景不应设置分层渲染：
    *     <br>1. 当前节点不透明度opacity小于1。
    *     <br>2. 当前节点的任意孩子节点设置了系统材质systemMaterial、背景模糊（backgroundBlurStyle、backgroundEffect、backdropBlur、foregroundBlurStyle、foregroundEffect、blur）。
    *     <br>3. 当前节点的任意孩子节点为自绘制图层，如XComponent、Canvas、Video、Web。
    *     <br>4. 当前节点的子树在动效期间频繁大面积更新。
    *     <br>5. 当前节点已使用节点组renderGroup。
    * @returns { T } 返回当前组件，用于链式调用。
    * @syscap SystemCapability.ArkUI.ArkUI.Full
    * @systemapi
    * @stagemodelonly
    * @since 26.0.1 dynamiconly
    */
   markLayeredRender(value: boolean | undefined): T;

  /**
   * 设置组件判断是否需要键盘时触发的回调。主要用于键盘接续场景。当组件获得焦点时，系统会调用该组件绑定的[OnNeedSoftkeyboardCallback]{@link OnNeedSoftkeyboardCallback}回调函数，根据返回值判断是否需要键盘：如果返回值为`true`，则表示该组件需要键盘，键盘将不会收起；如果返回值为`false`，则表示该组件不需要键盘，键盘将收起。
   *
   * 对于不能获焦的组件，本接口不生效。
   *
   * > **说明**
   * > 输入框组件使用该接口并将返回值设置为`false`时，点击输入框将不会拉起键盘。
   * > Web组件使用该方法时，如果返回值为`true`，Web组件会判断组件中是否有可编辑节点，如果有可编辑节点才会保留键盘，如果返回值为`false`，无论是否有可编辑节点，键盘都不会保留。
   * > XComponent组件使用该方法时，如果返回值为`true`且XComponent组件使用 [OH_ArkUI_XComponent_SetNeedSoftKeyboard()](docroot://reference/apis-arkui/capi-native-interface-xcomponent-h.md#oh_arkui_xcomponent_setneedsoftkeyboard)设置了需要键盘，才会保留键盘，如果返回值为`false`，无论组件如何设置，键盘都不会保留。
   * > 当返回值为`true`时，应用的自绘制输入框需要在获焦时主动调用 [attach]{@link @ohos.inputMethod:inputMethod.InputMethodController.attach(showKeyboard: boolean, textConfig: TextConfig, requestKeyboardReason: RequestKeyboardReason)}方法，建立输入法框架和输入法应用的通信，否则点击键盘会失去响应。说明：失焦时输入法框架和输入法应用的通信会断开，获焦时需要重新建立通信。
   * > 该接口只适用于对输入法应用接续的场景，对自定义键盘不生效。自定义键盘接续详见[setCustomKeyboardContinueFeature]{@link @ohos.arkui.UIContext:UIContext#setCustomKeyboardContinueFeature}。
   *
   * @param { OnNeedSoftkeyboardCallback | undefined } onNeedSoftkeyboardCallback - 事件触发时执行的回调，系统会根据回调的返回值决定是否需要键盘。
   *     <br>设置为undefined时，不会触发回调，输入框类组件行为等同返回true。其他组件行为等同返回false。前提条件：组件需可获焦，否则本接口不生效。当返回值为true时，自绘制输入框需在获焦时主动调用[attach]{@link @ohos.inputMethod:inputMethod.InputMethodController.attach(showKeyboard: boolean, textConfig: TextConfig, requestKeyboardReason: RequestKeyboardReason)}方法建立输入法通信，否则点击键盘会失去响应。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 24 dynamic
   */
  onNeedSoftkeyboard(onNeedSoftkeyboardCallback: OnNeedSoftkeyboardCallback | undefined): T;

  /**
   * 设置组件的状态播报文本，用于屏幕朗读场景下清晰说明组件当前的实时状态。屏幕朗读时会优先播报该状态文本。
   *
   * @param { string | Resource | undefined } description - 需要播报组件当前状态的语音播报文本。<br/>设置文本超过1000字符时，截取前1000字符进行播报。<br/>
   *         undefined：播报文本默认为空。
   * @returns { T } 返回当前对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 23 dynamic
   */
  accessibilityStateDescription(description: string | Resource | undefined): T;

  /**
   * 设置组件无障碍操作的可选参数，用于限制或修改屏幕朗读等辅助应用发起的操作行为。
   *
   * @param { AccessibilityActionOptions | undefined } option - 无障碍操作的参数，用于限制或者修改无障碍操作下的滑动行为。<br/>
   *         AccessibilityActionOptions中的scrollStep用于设置无障碍操作下的滑动步数。
   *     取值为undefined时scrollStep按1处理。
   * @returns { T } 返回当前对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 23 dynamic
   */
  accessibilityActionOptions(option: AccessibilityActionOptions | undefined): T;

  /**
   * 指定屏幕朗读扫动走焦过程中组件的下一个焦点，并支持配置详细参数。
   * 通过AccessibilityNextFocusParams参数，可以配置是否在无障碍下一个焦点处理过程中查找后代节点中的焦点。
   *
   * @param { string } nextId - 下一个被指定聚焦组件的唯一标识id。若唯一标识id无对应组件，则设置的accessibilityNextFocusId不存在，设置无效。
   * @param { AccessibilityNextFocusParams | undefined } nextFocusParams - 无障碍下一个焦点处理的详细参数，用于配置是否在后代节点中查找可聚焦节点。<br/>
   *         取值为undefined时，不配置下一个焦点处理的详细参数，不在后代节点中查找焦点。
   * @returns { T } 返回当前对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  accessibilityNextFocusId(nextId: string, nextFocusParams : AccessibilityNextFocusParams | undefined): T;

  /**
   * 设置组件智慧手势响应行为。该属性仅用于声明组件是否响应智慧手势，不会直接触发点击、滚动、翻页或返回等动作。
   *
   * @param { SmartGestureShortcutOptions } [options] - 组件智慧手势响应配置。<br>SmartGestureShortcutOptions中enabled用于配置组件是否响应智慧手势。<br>selectable用于设置组件被智慧手势操作选中后是否展示并保留选中态。<br>action用于设置智慧手势响应优先级，当前仅支持GestureShortcut.PRIMARY，会使组件在智慧手势支持的操作中作为首选响应目标，例如滑动、点击。<br>建议显式传入，避免因缺省配置导致预期不一致，缺省配置处理参考[SmartGestureShortcutOptions](#smartgestureshortcutoptions)。
   * @returns { T } 返回当前组件，用于链式调用属性方法。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  smartGestureShortcut(options?: SmartGestureShortcutOptions): T;

  /**
   * 设置组件的自定义无障碍操作，支持开发者设置一个自定义actions的数组，用于给组件按操作名进行自定义操作的回调绑定。
   *
   * @param { Array<AccessibilityCustomAction> | undefined } actions - 自定义无障碍操作数组，每个操作包含操作名称和回调，用于给组件按操作名进行自定义操作的回调绑定。
   *         <br/>**说明：**<br/>数组长度最大支持16个，超出部分将不生效。
   *     取值为undefined时，不设置自定义操作。
   * @returns { T } 返回当前对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  accessibilityCustomActions(actions: Array<AccessibilityCustomAction> | undefined): T;

  /**
   * 设置组件的调测标签。未设置时，组件调测标签默认为空字符串。对同一组件多次调用本接口时，后设置的标签会覆盖先前的标签。
   *
   * @param { string | undefined } label - 组件的调测标签，需在整个应用内保持唯一，以便在调测时准确定位和区分节点。对同一组件多次调用本接口时，后设置的标签会覆盖先前的标签。
   *         传入undefined时清除调测标签，调测标签默认为空字符串。
   * @returns { T } 返回当前组件，可用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  inspectorLabel(label: string | undefined): T;

  /**
   * 为组件添加颜色滤镜效果。颜色滤镜通过4x5颜色矩阵对组件像素进行颜色变换，可用于实现护眼模式、色温调节等视觉效果。
   *
   * @param { ColorFilter | undefined } filter - 应用于组件的颜色滤镜。取值为由4x5颜色矩阵（20个数值）构造的
   *     [ColorFilter]{@link ColorFilter}对象。
   *     <br>**说明：**
   *     <br>当filter为有效的ColorFilter（非undefined）时，颜色滤镜优先生效，
   *     [grayscale]{@link CommonMethod#grayscale(value: number)}、
   *     [brightness]{@link CommonMethod#brightness(value: number)}、
   *     [contrast]{@link CommonMethod#contrast(value: number)}、
   *     [saturate]{@link CommonMethod#saturate(value: number)}、
   *     [sepia]{@link CommonMethod#sepia(value: number)}、
   *     [invert]{@link CommonMethod#invert(value: number | InvertOptions)}、
   *     [hueRotate]{@link CommonMethod#hueRotate(value: number | string)}、
   *     [colorBlend]{@link CommonMethod#colorBlend(value: Color | string | Resource)}
   *     属性均不生效。
   *     <br>当filter为undefined时，清除颜色滤镜，上述属性恢复生效。
   * @returns { T } 返回当前组件，用于链式调用。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  colorFilterEffect(filter: ColorFilter | undefined): T;
}

/**
 * IDE使用的CommonAttribute
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 7 dynamic
 * @noninterop
 */
declare class CommonAttribute extends CommonMethod<CommonAttribute> {}

/**
 * IDE使用的CommonInterface
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 7 dynamiconly
 * @noninterop
 */
interface CommonInterface {
  /**
   * 构造器。
   *
   * @returns { CommonAttribute }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamiconly
   */
  (): CommonAttribute;
}

/**
 * 公共通用属性实例
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 7 dynamic
 * @noninterop
 */
declare const CommonInstance: CommonAttribute;

/**
 * Common通用接口
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 7 dynamic
 * @noninterop
 */
declare const Common: CommonInterface;

/**
 * 组件属性方法参数可使用CustomBuilder类型来自定义UI描述。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 8 dynamic
 */
declare type CustomBuilder = (() => any) | void;

/**
 * 自定义UI描述，相比于CustomBuilder，本接口支持传入一个参数。
 *
 * @param { T } t - 生成用户自定义组件，在使用时结合[@Builder](docroot://ui/state-management/arkts-builder.md)使用，并允许传入一个参数。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 23 dynamic
 */
declare type CustomBuilderT<T> = (t: T) => void;

/**
 * 浮层的定位。
 *
 * >  **说明：**
 * >
 * >  为规范匿名对象的定义，API version 12修改了此处的元素定义。其中，保留了历史匿名对象的起始版本信息，会出现外层元素@since版本号高于内层元素版本号的情况，但这不影响接口的使用。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 12 dynamic
 */
declare interface OverlayOptions {

  /**
   * 设置浮层相对于组件的方位。
   *
   * 默认值：TopStart
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  align?: Alignment;

  /**
   * 设置浮层基于自身左上角的偏移量。浮层默认处于组件左上角。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  offset?: OverlayOffset;
}

/**
 * 设置浮层基于自身左上角的偏移量。浮层默认处于组件左上角。
 *
 * >  **说明：**
 * >
 * >  为规范匿名对象的定义，API version 12修改了此处的元素定义。其中，保留了历史匿名对象的起始版本信息，会出现外层元素@since版本号高于内层元素版本号的情况，但这不影响接口的使用。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 12 dynamic
 */
declare interface OverlayOffset {

  /**
   * 横向偏移量。
   *
   * 默认值：0
   *
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  x?: number;

  /**
   * 纵向偏移量。
   *
   * 默认值：0
   *
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  y?: number;
}

/**
 * 定义模糊段。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice
 * @since 12 dynamic
 */
declare type FractionStop = [ number, number ];

/**
 * CommonShapeMethod
 *
 * @extends CommonMethod<T>
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @since 7
 */
/**
 * CommonShapeMethod
 *
 * @extends CommonMethod<T>
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @form
 * @since 9
 */
/**
 * CommonShapeMethod
 *
 * @extends CommonMethod<T>
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform
 * @form
 * @since 10
 */
/**
 * CommonShapeMethod
 *
 * @extends CommonMethod<T>
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform
 * @form
 * @atomicservice
 * @since 11 dynamic
 */
declare class CommonShapeMethod<T> extends CommonMethod<T> {

  /**
   * constructor.
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @systemapi
   * @form [since 9]
   * @since 7 dynamic
   */
  constructor();

  /**
   * 设置边框颜色，支持[attributeModifier]{@link CommonMethod#attributeModifier}动态设置属性方法，不设置时，默认边框透明度为0，即无边框。
   *
   * @param { ResourceColor } value - 边框颜色。
   *     <br>默认值：Color.Transparent<br/>
   *     异常值undefined和null按照默认值处理，NaN和Infinity按照Color.Black处理。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  stroke(value: ResourceColor): T;

  /**
   * 设置填充区域的颜色，支持[attributeModifier]{@link CommonMethod#attributeModifier}动态设置属性方法，异常值按照默认值处理。与通用属性foregroundColor同时设置时，后设置的属性生效。
   *
   * @param { ResourceColor } value - 填充区域颜色。
   *     <br>默认值：Color.Black
   *     <br>异常值undefined、null、NaN和Infinity按照默认值处理。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  fill(value: ResourceColor): T;

  /**
   * 设置边框绘制起点的偏移量，支持[attributeModifier]{@link CommonMethod#attributeModifier}动态设置属性方法。异常值undefined和null按照默认值处理，
   * NaN和Infinity会导致strokeDashArray失效。
   *
   * @param { number | string } value - 边框绘制起点的偏移量。<br/>
   *     默认值：0<br/>
   *     默认单位：vp <br/>
   *     string类型可以显式指定像素单位（如'10px'、'10vp'），不指定单位时默认单位vp（如'10'等同于10vp）。<br/>
   *     异常值undefined和null按照默认值处理，NaN和Infinity会导致strokeDashArray失效。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  strokeDashOffset(value: number | string): T;

  /**
   * 设置边框端点绘制样式，支持[attributeModifier]{@link CommonMethod#attributeModifier}动态设置属性方法。
   *
   * @param { LineCapStyle } value - 边框端点绘制样式。
   *     <br>默认值：LineCapStyle.Butt
   *     <br>异常值undefined、null、NaN和Infinity按照默认值处理。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  strokeLineCap(value: LineCapStyle): T;

  /**
   * 设置边框拐角绘制样式，支持[attributeModifier]{@link CommonMethod#attributeModifier}动态设置属性方法。
   *
   * @param { LineJoinStyle } value - 边框拐角绘制样式。
   *     <br>默认值：LineJoinStyle.Miter
   *     <br>异常值undefined、null、NaN和Infinity按照默认值处理。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  strokeLineJoin(value: LineJoinStyle): T;

  /**
   * 设置斜接长度与边框宽度比值的极限值，支持[attributeModifier]{@link CommonMethod#attributeModifier}动态设置属性方法。斜接长度表示外边框外边交点到内边交点的距离，边框宽度即strokeWidth属性的值。
   * 该属性取值需在strokeLineJoin属性取值LineJoinStyle.Miter时生效。该属性的合法值范围应当大于等于1.0，当取值范围在[0,1)时按1.0处理，其余异常值undefined、null和NaN按默认值处理，Infinity会导致stroke失效。
   *
   * @param { number | string } value - 斜接长度与边框宽度比值的极限值。
   *     <br>默认值：4
   *     <br>异常值undefined、null和NaN按照默认值处理，Infinity会导致stroke失效。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  strokeMiterLimit(value: number | string): T;

  /**
   * 设置边框透明度，支持[attributeModifier]{@link CommonMethod#attributeModifier}动态设置属性方法。该属性的取值范围是[0.0, 1.0]，若给定值小于0.0，则取值为0.0；若给定值大于1.0，则取值为1.0。
   *
   * @param { number | string | Resource } value - 边框透明度。
   *     <br>默认值：stroke接口设置的透明度。
   *     <br>异常值NaN按0.0处理，undefined、null和Infinity按1.0处理。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  strokeOpacity(value: number | string | Resource): T;

  /**
   * 设置填充区域透明度，支持[attributeModifier]{@link CommonMethod#attributeModifier}动态设置属性方法。
   *
   * @param { number | string | Resource } value - 填充区域透明度。<br/>
   *     **说明：**<br/>
   *     number格式取值范围是[0.0, 1.0]，若给定值小于0.0，则取值为0.0；若给定值大于1.0，则取值为1.0，其余异常值按1.0处理。<br/>
   *     string格式支持number格式取值的字符串形式，取值范围与number格式相同。<br/>
   *     Resource格式支持系统资源或者应用资源中的字符串，取值范围和number格式相同。<br/>
   *     异常值NaN按0.0处理，undefined、null和Infinity按1.0处理。<br/>
   *     默认值：1.0
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  fillOpacity(value: number | string | Resource): T;

  /**
   * 设置边框宽度，支持[attributeModifier]{@link CommonMethod#attributeModifier}动态设置属性方法。该属性若为string类型，暂不支持百分比，百分比按照1px处理。
   *
   * @param { Length } value - 边框宽度，取值范围≥0。
   *     <br>默认值：1
   *     <br>默认单位：vp<br/>异常值undefined、null和NaN按照默认值处理，Infinity按0处理。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  strokeWidth(value: Length): T;

  /**
   * 设置是否开启抗锯齿效果，支持[attributeModifier]{@link CommonMethod#attributeModifier}动态设置属性方法。
   *
   * @param { boolean } value - 是否开启抗锯齿效果。
   *     <br>true：开启抗锯齿；false：关闭抗锯齿。
   *     <br>默认值：true
   *     <br>异常值undefined和null按照false处理。
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  antiAlias(value: boolean): T;

  /**
   * 设置边框的虚线长度和虚线间隙长度，支持[attributeModifier]{@link CommonMethod#attributeModifier}动态设置属性方法。取值范围≥0。异常值将按默认值处理。
   *
   * @param { Array<any> } value - 定义边框的虚线模式的数组，数组元素交替表示线段长度和间隙长度。<br/>
   *     默认值：[]（空数组）<br/>
   *     默认单位：vp <br/>
   *     异常值undefined和null按照默认值处理。<br/>
   *     **说明：**<br/>
   *     空数组：实线<br/>
   *     偶数多元素数组：数组元素按顺序循环，如[a, b, c, d]表示线段长度a->间隙长度b->线段长度c->间隙长度d->线段长度a->...<br/>
   *     奇数多元素数组：重复一次该数组元素，按偶数多元素数组的规则顺序循环，如[a, b, c]等效于[a, b, c, a, b, c]，
   *     表示线段长度a->间隙长度b->线段长度c->间隙长度a->线段长度b->间隙长度c->线段长度a->...
   * @returns { T } 返回当前组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  strokeDashArray(value: Array<any>): T;
}

/**
 * Linear Gradient Interface
 *
 * @interface LinearGradient
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @since 9
 */
/**
 * Linear Gradient Interface
 *
 * @interface LinearGradient
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform
 * @since 10
 */
/**
 * Linear Gradient Interface
 *
 * @interface LinearGradient
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform
 * @atomicservice
 * @since 11 dynamic
 */
declare interface LinearGradient {

  /**
   * Linear Gradient Angle
   *
   * @type { ?(number | string) }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @since 9
   */
  /**
   * Linear Gradient Angle
   *
   * @type { ?(number | string) }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform
   * @since 10
   */
  /**
   * Linear Gradient Angle
   *
   * @type { ?(number | string) }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform
   * @atomicservice
   * @since 11 dynamic
   */
  angle?: number | string;

  /**
   * Linear Gradient Direction
   *
   * @type { ?GradientDirection }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @since 9
   */
  /**
   * Linear Gradient Direction
   *
   * @type { ?GradientDirection }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform
   * @since 10
   */
  /**
   * Linear Gradient Direction
   *
   * @type { ?GradientDirection }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform
   * @atomicservice
   * @since 11 dynamic
   */
  direction?: GradientDirection;

  /**
   * Linear Gradient Colors
   *
   * @type { Array<any> }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @since 9
   */
  /**
   * Linear Gradient Colors
   *
   * @type { Array<any> }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform
   * @since 10
   */
  /**
   * Linear Gradient Colors
   *
   * @type { Array<any> }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform
   * @atomicservice
   * @since 11
   */
  /**
   * Linear Gradient Colors
   *
   * @type { Array<[ResourceColor, number]> }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  colors: Array<[ResourceColor, number]>;

  /**
   * Linear Gradient Repeating
   *
   * @type { ?boolean }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @since 9
   */
  /**
   * Linear Gradient Repeating
   *
   * @type { ?boolean }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform
   * @since 10
   */
  /**
   * Linear Gradient Repeating
   *
   * @type { ?boolean }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform
   * @atomicservice
   * @since 11 dynamic
   */
  repeating?: boolean;
}

/**
 * 当前组件边界的取整策略。
 *
 * @interface PixelRoundPolicy
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 11 dynamic
 */
declare interface PixelRoundPolicy {

  /**
   * 组件前部边界取整策略。<br/>
   * 从API version 12开始，默认按四舍五入规则取整。
   * 不设置pixelRound或者设置PixelRoundCalcPolicy枚举以外的值时采用默认值。
   *
   * @type { ?PixelRoundCalcPolicy }
   * @default undefined
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 11 dynamic
   */
  start?: PixelRoundCalcPolicy;

  /**
   * 组件上部边界取整策略。<br/>
   * 从API version 12开始，默认按四舍五入规则取整。
   * 不设置pixelRound或者设置PixelRoundCalcPolicy枚举以外的值时采用默认值。
   *
   * @type { ?PixelRoundCalcPolicy }
   * @default undefined
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 11 dynamic
   */
  top?: PixelRoundCalcPolicy;

  /**
   * 组件尾部边界取整策略。<br/>
   * 从API version 12开始，默认按四舍五入规则取整。
   * 不设置pixelRound或者设置PixelRoundCalcPolicy枚举以外的值时采用默认值。
   *
   * @type { ?PixelRoundCalcPolicy }
   * @default undefined
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 11 dynamic
   */
  end?: PixelRoundCalcPolicy;

  /**
   * 组件底部边界取整策略。<br/>
   * 从API version 12开始，默认按四舍五入规则取整。
   * 不设置pixelRound或者设置PixelRoundCalcPolicy枚举以外的值时采用默认值。
   *
   * @type { ?PixelRoundCalcPolicy }
   * @default undefined
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 11 dynamic
   */
  bottom?: PixelRoundCalcPolicy;
}

/**
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice
 * @since 12 dynamic
 */
declare interface LinearGradientBlurOptions {
  /**
   * 数组中保存的每一个二元数组（取值0-1，小于0则为0，大于1则为1）表示[模糊分数, 模糊位置]；模糊位置需严格递增，开发者传入的数据不符合规范会记录日志，渐变模糊数组中二元数组个数必须大于等于2，否则渐变模糊不生效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  fractionStops: FractionStop[];

  /**
   * 渐变模糊方向。
   * 
   * 默认值：
   * 
   * GradientDirection.Bottom
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  direction: GradientDirection;
}

/**
 * 运动模糊锚点坐标。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface MotionBlurAnchor {
  /**
   * 锚点坐标x值，取值范围[0.0, 1.0]，0.0表示组件左边缘，1.0表示组件右边缘，0.5表示水平中心。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  x: number;

  /**
   * 锚点坐标y值，取值范围[0.0, 1.0]，0.0表示组件上边缘，1.0表示组件下边缘，0.5表示垂直中心。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  y: number;
}

/**
 * 运动模糊选项。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface MotionBlurOptions {
  /**
   * 模糊半径，单位：vp，取值范围[0.0, +∞)，建议取值不超过1.0来实现较为美观的效果。传入负数时自动修正为0.0，超出建议值1.0时可能产生非预期效果。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  radius: number;

  /**
   * 运动模糊锚点坐标，需要与动画缩放[scale]{@link CommonMethod#scale(value: ScaleOptions)}属性的锚点（centerX/centerY）保持一致，否则会产生非预期效果。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  anchor: MotionBlurAnchor;
}

/**
 * 子组件border信息。
 *
 * @interface LayoutBorderInfo
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @form
 * @since 9 dynamiconly
 * @deprecated since 10
 * @useinstead Measurable/Layoutable
 */
declare interface LayoutBorderInfo {

  /**
   * 边框宽度类型，用于描述组件边框不同方向的宽度。单位：vp。
   *
   * @type { EdgeWidths }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @form
   * @since 9 dynamiconly
   * @deprecated since 10
   * @useinstead getBorderWidth
   */
  borderWidth: EdgeWidths;

  /**
   * 外边距类型，用于描述组件不同方向的外边距。单位：vp。
   *
   * @type { Margin }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @form
   * @since 9 dynamiconly
   * @deprecated since 10
   * @useinstead getMargin
   */
  margin: Margin;

  /**
   * 内边距类型，用于描述组件不同方向的内边距。单位：vp。
   *
   * @type { Padding }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @form
   * @since 9 dynamiconly
   * @deprecated since 10
   * @useinstead getPadding
   */
  padding: Padding;
}

/**
 * 子组件layout信息。
 *
 * @interface LayoutInfo
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @form
 * @since 9 dynamiconly
 * @deprecated since 10
 * @useinstead Layoutable
 */
declare interface LayoutInfo {

  /**
   * 子组件位置坐标。单位：vp。
   *
   * @type { Position }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @form
   * @since 9 dynamiconly
   * @deprecated since 10
   * @useinstead Layoutable
   */
  position: Position;

  /**
   * 子组件约束尺寸。取值原则：minWidth≤maxWidth，minHeight≤maxHeight；单位：vp。
   *
   * @type { ConstraintSizeOptions }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @form
   * @since 9 dynamiconly
   * @deprecated since 10
   * @useinstead Layoutable
   */
  constraint: ConstraintSizeOptions;
}

/**
 * 区域变化相关的参数。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare interface AreaChangeOptions {

  /**
   * 区域变化的计算时间间隔，单位为ms。当该字段大于2^31-1时，默认取值为2^31-1。
   * 
   * 默认值：1000
   *
   * @default 1000
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  expectedUpdateInterval?: int;
}

/**
 * 组件区域变化事件的回调类型。
 *
 * @param { Area } oldValue - 区域变化前的信息，包括：目标元素的宽度、高度、相对于父元素的坐标和目标元素左上角在当前窗口坐标系中的位置坐标。
 * @param { Area } newValue - 区域变化后的信息，包括：目标元素的宽度、高度、相对于父元素的坐标和目标元素左上角在当前窗口坐标系中的位置坐标。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare type AreaChangeCallback = (oldValue: Area, newValue: Area) => void;

/**
 * 子组件布局信息。
 *
 * @interface LayoutChild
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @form
 * @since 9 dynamiconly
 * @deprecated since 10
 * @useinstead Measurable/Layoutable
 */
declare interface LayoutChild {

  /**
   * 子组件名称。
   *
   * @type { string }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @form
   * @since 9 dynamiconly
   * @deprecated since 10
   * @useinstead Measurable/Layoutable
   */
  name: string;

  /**
   * 子组件id。
   *
   * @type { string }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @form
   * @since 9 dynamiconly
   * @deprecated since 10
   * @useinstead Measurable/Layoutable
   */
  id: string;

  /**
   * 子组件约束尺寸。取值原则：minWidth≤maxWidth，minHeight≤maxHeight；单位：vp。
   *
   * @type { ConstraintSizeOptions }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @form
   * @since 9 dynamiconly
   * @deprecated since 10
   * @useinstead Measurable/Layoutable
   */
  constraint: ConstraintSizeOptions;

  /**
   * 子组件border信息。
   *
   * @type { LayoutBorderInfo }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @form
   * @since 9 dynamiconly
   * @deprecated since 10
   * @useinstead Measurable/Layoutable
   */
  borderInfo: LayoutBorderInfo;

  /**
   * 子组件位置坐标。单位：vp。
   *
   *
   * @type { Position }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @form
   * @since 9 dynamiconly
   * @deprecated since 10
   * @useinstead Measurable/Layoutable
   */
  position: Position;

  /**
   * 调用此方法对子组件的尺寸范围进行限制。
   *
   * @param { ConstraintSizeOptions } childConstraint - 子组件的尺寸范围的约束信息，包含minWidth、maxWidth、minHeight、maxHeight等约束条件。单位：vp。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @form
   * @since 9 dynamiconly
   * @deprecated since 10
   * @useinstead Measurable/Layoutable
   */
  measure(childConstraint: ConstraintSizeOptions);

  /**
   * 调用此方法对子组件的位置信息进行限制。
   *
   * @param { LayoutInfo } childLayoutInfo - 子组件layout信息，包含position（位置坐标）和constraint（约束尺寸）。其中position用于设置子组件的位置，constraint用于传递约束信息给子组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @form
   * @since 9 dynamiconly
   * @deprecated since 10
   * @useinstead Measurable/Layoutable
   */
  layout(childLayoutInfo: LayoutInfo);
}

/**
 * 父组件（自定义组件）布局信息，继承自SizeResult。
 * 在onMeasureSize和onPlaceChildren方法中，可通过selfLayoutInfo参数获取GeometryInfo对象，
 * 其中包含父组件的边框宽度、外边距和内边距信息，开发者在计算子组件布局时需要考虑这些信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare interface GeometryInfo extends SizeResult {

  /**
   * 父组件边框宽度。
   * 单位：vp。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  borderWidth: EdgeWidth;

  /**
   * 父组件margin信息。
   * 单位：vp。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  margin: Margin;

  /**
   * 父组件padding信息。
   * 单位：vp。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  padding: Padding;
}

/**
 * 子组件布局信息。Layoutable对象由ArkUI框架在onPlaceChildren调用时创建并传入，包含子组件的测量结果和唯一标识。
 * 开发者通过Layoutable的layout方法设置子组件位置，通过getMargin、getPadding、getBorderWidth方法获取子组件的边距信息用于精确布局计算。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare interface Layoutable {

  /**
   * 子组件测量后的尺寸信息。<br/>
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  measureResult: MeasureResult;

  /**
   * 系统为子组件分配的唯一标识UniqueID。用于唯一标识子组件以进行后续操作（如通过getFrameNodeByUniqueId获取FrameNode）。取值范围[0, +∞)。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  uniqueId?: number;

  /**
   * 调用此方法设置子组件的位置信息。
   *
   * @param { Position } position - 绝对位置，包含x和y坐标（原点为父组件左上角，x轴向右为正，y轴向下为正）。单位：vp。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  layout(position: Position): void;

  /**
   * 调用此方法获取子组件的margin信息，返回其外边距。
   *
   * @returns { DirectionalEdgesT<number> } 子组件的外边距对象，包含四个方向的边距值。单位：vp。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  getMargin() : DirectionalEdgesT<number>;

  /**
   * 调用此方法获取子组件的padding信息，返回其内边距。
   *
   * @returns { DirectionalEdgesT<number> } 子组件的内边距对象，包含四个方向的内边距值。单位：vp。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  getPadding() : DirectionalEdgesT<number>;

  /**
   * 调用此方法获取子组件的borderWidth信息，返回其边框宽度。
   *
   * @returns { DirectionalEdgesT<number> } 子组件的边框宽度对象，包含四个方向的边框宽度值。单位：vp。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  getBorderWidth() : DirectionalEdgesT<number>;
}

/**
 * 子组件测量信息。Measurable对象由ArkUI框架在onMeasureSize调用时创建并传入，用于测量阶段。
 * 与Layoutable（用于布局阶段）不同，Measurable主要用于测量子组件尺寸，开发者通过measure方法设置约束条件并获取测量结果。
 * Measurable和Layoutable是同一子组件在不同布局阶段的两种表示形式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare interface Measurable {

  /**
   * 系统为子组件分配的唯一标识UniqueID。
   * 用于唯一标识子组件以进行后续操作（如通过getFrameNodeByUniqueId获取FrameNode）。取值范围[0, +∞)。
   * 系统会自动为每个子组件分配UniqueID，开发者可按需读取，无需主动设置。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  uniqueId?: number;

  /**
   * 调用此方法限制子组件的尺寸范围，返回测量后的组件布局信息。
   *
   * @param { ConstraintSizeOptions } constraint - 约束尺寸，包含minWidth、maxWidth、minHeight、maxHeight等约束条件，用于限制子组件的尺寸范围。取值原则：minWidth≤maxWidth，minHeight≤maxHeight；单位：vp。
   * @returns { MeasureResult } 测量后的组件布局信息，包含测量后的宽度和高度。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  measure(constraint: ConstraintSizeOptions) : MeasureResult;

  /**
   * 获取子组件的margin信息，返回其外边距。
   *
   * @returns { DirectionalEdgesT<number> } 子组件的外边距对象，包含四个方向的边距值。单位：vp。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  getMargin() : DirectionalEdgesT<number>;

  /**
   * 获取子组件的padding信息，返回其内边距。
   *
   * @returns { DirectionalEdgesT<number> } 子组件的内边距对象，包含四个方向的内边距值。单位：vp。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  getPadding() : DirectionalEdgesT<number>;

  /**
   * 获取子组件的borderWidth信息，返回其边框宽度。
   *
   * @returns { DirectionalEdgesT<number> } 子组件的边框宽度对象，包含四个方向的边框宽度值。单位：vp。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  getBorderWidth() : DirectionalEdgesT<number>;
}

/**
 * 组件尺寸信息。
 * > **说明：**
 * >
 * >- 使用builder形式的自定义布局创建，自定义组件的build()方法内只允许存在this.builder()，即示例的推荐用法。
 * >- 父容器（自定义组件）上设置的尺寸信息，除aspectRatio之外，优先级小于onMeasureSize设置的尺寸信息。
 * >- 子组件设置的位置信息（offset、position、markAnchor）优先级大于onPlaceChildren设置的位置信息，
 * > 其他位置设置属性不生效。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare interface SizeResult {

  /**
   * 测量后的宽。<br/>
   * 单位：vp。<br/>
   * 取值范围：[0, +∞)。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  width: number;

  /**
   * 测量后的高。<br/>
   * 单位：vp。<br/>
   * 取值范围：[0, +∞)。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  height: number;
}

/**
 * 测量后的组件布局信息。继承自SizeResult。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare interface MeasureResult extends SizeResult {}

/**
* NavDestinationInfo实例对象。
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare type NavDestinationInfo = import('../api/@ohos.arkui.observer').default.NavDestinationInfo;

/**
* NavigationInfo实例对象。
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare type NavigationInfo = import('../api/@ohos.arkui.observer').default.NavigationInfo;

/**
* RouterPageInfo实例对象。
*
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare type RouterPageInfo = import('../api/@ohos.arkui.observer').default.RouterPageInfo;

/**
 * UIContext
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare type UIContext = import('../api/@ohos.arkui.UIContext').UIContext;

/**
 * DrawContext
 *
 * @typedef { import('../api/arkui/Graphics').DrawContext } DrawContext
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare type DrawContext = import('../api/arkui/Graphics').DrawContext;

/**
 * 导入VisualEffect类型对象。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare type VisualEffect = import('../api/@ohos.graphics.uiEffect').default.VisualEffect;

/**
 * 导入Filter类型对象。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare type Filter = import('../api/@ohos.graphics.uiEffect').default.Filter;

/**
 * Blender
 *
 * @typedef { import('../api/@ohos.graphics.uiEffect').default.Blender } Blender
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @systemapi
 * @stagemodelonly
 * @form
 * @since 13 dynamic
 */
declare type Blender = import('../api/@ohos.graphics.uiEffect').default.Blender;

/**
 * 组件内容的实体封装。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare type ComponentContent<T = Object> = import('../api/arkui/ComponentContent').ComponentContent<T>;

/**
 * 主题对象。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare type Theme = import('../api/@ohos.arkui.theme').Theme;

/**
 * 从promptAction导入弹出框控制器类型
 *
 * @typedef { import('../api/@ohos.promptAction').promptAction.DialogController } PromptActionDialogController
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice
 * @since 18 dynamic
 */
declare type PromptActionDialogController = import('../api/@ohos.promptAction').promptAction.DialogController;

/**
 * 握持习惯跟随模式的枚举。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice
 * @since 26.1.0 dynamic
 */
declare type HandednessFollowMode = import('../api/@ohos.arkui.dialog').HandednessFollowMode;

/**
 * 自定义组件
 *
 * @extends CommonAttribute [since 7 - 17]
 * @extends BaseCustomComponent [since 18]
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 7 dynamic
 * @noninterop
 */
declare class CustomComponent extends BaseCustomComponent {
  /**
   * 当一个可复用的自定义组件从复用缓存中重新加入到节点树时，触发aboutToReuse生命周期回调，并将组件的构造参数传递给该回调。
   * 
   * > **说明：**
   * >
   * > * [避免对@Link/@ObjectLink/@Prop等自动更新的状态变量，在aboutToReuse()中重复赋值](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/arkts-component_reuse#避免对linkobjectlinkprop等自动更新的状态变量在abouttoreuse中重复赋值)。
   * >
   * > * 在滑动场景中，使用组件复用通常需要用该回调函数去更新组件的状态变量，因此在该回调函数中应避免耗时操作，否则会导致丢帧卡顿。最佳实践请参考
   * > [主线程耗时操作优化指导-组件复用回调](https://developer.huawei.com/consumer/cn/doc/best-practices/bpta-time-optimization-of-the-main-thread#section20815336174316)。
   *
   * @param { object } params - 自定义组件的构造参数。其中key为复用时外部传入的组件成员变量名，value为复用时外部传入的对应参数值。 [since 10 - 19]
   * @param { Record<string, Object | undefined | null> } params - 自定义组件的构造参数。其中key为复用时外部传入的组件成员变量名，value为复用时外部传入的对应参数
   *     值。 [since 20]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  aboutToReuse?(params: Record<string, Object | undefined | null>): void;

  /**
   * ArkUI框架会在自定义组件确定子组件位置时，将该自定义组件的子节点信息和自身的尺寸范围通过onLayout传递给自定义组件，
   * 开发者可在该方法中对子组件进行布局操作。不允许在onLayout函数中改变状态变量。
   *
   * @param { Array<LayoutChild> } children - 子组件布局信息。
   * @param { ConstraintSizeOptions } constraint - 父组件constraint信息，包含minWidth、maxWidth、minHeight、
   *     maxHeight等约束条件。取值原则：minWidth≤maxWidth，minHeight≤maxHeight；单位：vp。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @form
   * @since 9 dynamiconly
   * @deprecated since 10
   * @useinstead CustomComponent#onPlaceChildren
   */
  onLayout?(children: Array<LayoutChild>, constraint: ConstraintSizeOptions): void;

  /**
   * ArkUI框架会在自定义组件确定尺寸时，将该自定义组件的子节点信息和自身的尺寸范围通过onMeasure传递给自定义组件，
   * 开发者可在该方法中对子组件进行测量操作。不允许在onMeasure函数中改变状态变量。
   *
   * @param { Array<LayoutChild> } children - 子组件布局信息。
   * @param { ConstraintSizeOptions } constraint - 父组件constraint信息，包含minWidth、maxWidth、minHeight、
   *     maxHeight等约束条件。取值原则：minWidth≤maxWidth，minHeight≤maxHeight；单位：vp。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @form
   * @since 9 dynamiconly
   * @deprecated since 10
   * @useinstead CustomComponent#onMeasureSize
   */
  onMeasure?(children: Array<LayoutChild>, constraint: ConstraintSizeOptions): void;
}

/**
 * 自定义组件V2
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 18 dynamic
 * @noninterop
 */
declare class CustomComponentV2 extends BaseCustomComponent {
  /**
   * 当一个状态管理V2的可复用自定义组件从复用缓存中重新加入到节点树时，触发aboutToReuse生命周期回调。在频繁调用场景下，应避免在其中执行耗时操作，否则可能导致丢帧卡顿。
   * 
   * 详细内容请参考[\@ReusableV2](docroot://ui/state-management/arkts-new-reusableV2.md)。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  aboutToReuse?(): void;
}

/**
 * 自定义组件基类，它是从类CustomComponent迁移过来的。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 18 dynamic
 * @noninterop
 */
declare class BaseCustomComponent extends CommonAttribute {

  /**
   * build()函数用于定义自定义组件的声明式UI描述，自定义组件必须定义build()函数。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  build(): void;

  /**
   * aboutToAppear函数在创建自定义组件的新实例后，在其build()函数执行前调用。允许在aboutToAppear函数中改变
   * [状态变量](docroot://ui/state-management/arkts-state-management-glossary.md#state-variables状态变量)，更改将在后续执行build()函数中生效。实
   * 现[自定义布局]{@link Layoutable}的自定义组件的aboutToAppear生命周期在布局过程中触发。具体使用说明，详见
   * [自定义组件生命周期指南](docroot://ui/state-management/arkts-page-custom-components-lifecycle.md)。
   * 
   * > **说明：**
   * >
   * > * 在该回调函数内，建议仅执行当前节点组件的初始化逻辑，避免高耗时操作阻塞主线程。对于高耗时操作，推荐采用缓存或异步方案替代。最佳实践请参考
   * > [UI组件性能优化-避免在自定义组件的生命周期内执行高耗时操作](https://developer.huawei.com/consumer/cn/doc/best-practices/bpta-ui-component-performance-optimization#section18755173594714)。
   * >
   * > * 在需要频繁创建和销毁组件的场景中，将会频繁调用该回调函数。最佳实践请参考
   * > [主线程耗时操作优化指导-组件生命周期回调](https://developer.huawei.com/consumer/cn/doc/best-practices/bpta-time-optimization-of-the-main-thread#section418843713435)。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  aboutToAppear?(): void;

  /**
   * aboutToDisappear函数在自定义组件析构销毁时执行。不允许在aboutToDisappear函数中改变状态变量，特别是\@Link变量的修改可能会导致应用行为不稳定。具体使用说明，详见
   * [自定义组件生命周期指南](docroot://ui/state-management/arkts-page-custom-components-lifecycle.md)。不建议在aboutToDisappear函数调用后再触发
   * 例如[自定义弹窗的创建]{@link CustomDialogController#open}等逻辑，这可能会因为组件树信息丢失导致应用行为异常，例如
   * [@Consume](docroot://ui/state-management/arkts-provide-and-consume.md)找不到对应的
   * [@Provide](docroot://ui/state-management/arkts-provide-and-consume.md)、弹窗内白屏不显示组件等。
   * 
   * > **说明：**
   * >
   * > 在需要频繁创建和销毁组件的场景中，将会频繁调用该回调函数。最佳实践请参考
   * > [主线程耗时操作优化指导-组件生命周期回调](https://developer.huawei.com/consumer/cn/doc/best-practices/bpta-time-optimization-of-the-main-thread#section418843713435)。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  aboutToDisappear?(): void;

  /**
   * 组件的生命周期回调，在可复用组件从节点树上被加入到复用缓存之前调用。当该组件后续从复用缓存中被重新复用时，将触发
   * [aboutToReuse]{@link aboutToReuse}生命周期回调。在频繁调用
   * 场景下，应避免在其中执行耗时操作，否则可能导致丢帧卡顿。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  aboutToRecycle?(): void;

  /**
   * onWillApplyTheme函数用于获取当前组件上下文的Theme对象，在创建自定义组件的新实例后，在执行其build()函数之前执行。与aboutToAppear不同，onWillApplyTheme用于基于Theme对象初
   * 始化状态变量，aboutToAppear用于通用初始化逻辑。允许在onWillApplyTheme函数中改变状态变量，更改将在后续执行build()函数中生效。
   * 
   * > **说明：**
   * >
   * > 从API version 18开始，该接口支持在状态管理V2组件中使用。
   *
   * @param { Theme } theme - 自定义组件当前生效的Theme对象，可在回调中通过该对象获取主题配色等资源，用于更新组件的样式变量。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onWillApplyTheme?(theme: Theme): void;

  /**
   * ArkUI框架会在自定义组件确定位置时，将该自定义组件的子节点的布局信息通过onPlaceChildren传递给自定义组件。不允许在onPlaceChildren函数中改变状态变量。
   *
   * @param { GeometryInfo } selfLayoutInfo - 父组件（自定义组件）布局信息。 
   * @param { Array<Layoutable> } children - 计算子组件大小后的子组件布局信息。
   * @param { ConstraintSizeOptions } constraint - 父组件传入的布局约束信息，包含minWidth、maxWidth、minHeight、maxHeight等约束条件。
   *     取值原则：minWidth≤maxWidth，minHeight≤maxHeight；单位：vp。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 18 dynamic
   */
  onPlaceChildren?(selfLayoutInfo: GeometryInfo, children: Array<Layoutable>, constraint: ConstraintSizeOptions): void;

  /**
   * ArkUI（方舟UI框架）会在自定义组件确定尺寸时，将该自定义组件的节点信息和尺寸范围通过onMeasureSize传递给开发者。不允许在onMeasureSize函数中改变状态变量。
   * 
   * > **说明：**
   * >
   * > - 使用自定义布局方法时，推荐同时实现onMeasureSize和onPlaceChildren方法，否则可能出现布局异常。
   * > - 自定义布局内不支持使用懒加载（包含Repeat和LazyForEach）。
   * > - 父容器（自定义组件）上设置的尺寸信息，除aspectRatio之外，优先级小于onMeasureSize设置的尺寸信息。
   *
   * @param { GeometryInfo } selfLayoutInfo - 父组件（自定义组件）布局信息。<br/>**说明：** <br/>第一次布局时以自身设置的属性为准。
   * @param { Array<Measurable> } children - 计算子组件大小后的测量信息。<br/>**说明：**
   *     <br/>如果没有设置子组件的尺寸信息，子组件会维持上一次的尺寸，当子组件从来没有设置过尺寸时，尺寸默认为0。
   * @param { ConstraintSizeOptions } constraint - 父组件传入的布局约束信息，包含minWidth、maxWidth、minHeight、maxHeight等约束条件。
   *     取值原则：minWidth≤maxWidth，minHeight≤maxHeight；单位：vp。  
   * @returns { SizeResult } 自定义组件自身的尺寸信息，包含测量后的宽度和高度。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 18 dynamic
   */
  onMeasureSize?(selfLayoutInfo: GeometryInfo, children: Array<Measurable>, constraint: ConstraintSizeOptions): SizeResult;

  /**
   * router路由页面（即[\@Entry](docroot://ui/state-management/arkts-create-custom-components.md#entry)装饰的自定义组件）每次显示时触发一次，包括路由
   * 跳转、应用进入前台等场景。建议在该回调函数内避免执行高耗时操作阻塞主线程，以免影响页面显示性能。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  onPageShow?(): void;

  /**
   * router路由页面（即[\@Entry](docroot://ui/state-management/arkts-create-custom-components.md#entry)装饰的自定义组件）每次隐藏时触发一次，包括路由
   * 跳转、应用进入后台等场景。
   * 
   * > **说明：**
   * >
   * > 在该回调函数内，建议避免执行高耗时操作阻塞主线程造成卡顿。对于高耗时操作例如相机资源释放，推荐使用异步方案替代。最佳实践请参考
   * > [优化应用时延问题-延迟执行资源释放操作](https://developer.huawei.com/consumer/cn/doc/best-practices/bpta-application-latency-optimization-cases#section8783201923819)。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  onPageHide?(): void;

  /**
   * onFormRecycle回调函数在卡片回收时执行，卡片提供方可以返回需要卡片管理服务代保存的数据，在卡片恢复时通过
   * [onFormRecover]{@link onFormRecover}接口传给卡片提供方。
   *
   * @returns { string } 返回卡片提供方需要卡片管理服务代保存的数据。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  onFormRecycle?(): string;

  /**
   * onFormRecover回调函数在卡片恢复时执行，卡片提供方可以拿到卡片回收时卡片管理服务代保存的数据，该数据可以通过
   * [onFormRecycle]{@link onFormRecycle}卡片回收回调函数保存
   * 到卡片管理服务。
   *
   * @param { string } statusData - 卡片回收时卡片管理服务代保存的数据。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  onFormRecover?(statusData: string): void;

  /**
   * 在router路由页面（即[\@Entry](docroot://ui/state-management/arkts-create-custom-components.md#entry)装饰的自定义组件）生效，当用户点击返回按钮时
   * 触发。返回true表示页面自己处理返回逻辑，不进行页面路由；返回false表示使用默认的路由返回逻辑，不设置返回值按照false处理。典型使用场景包括：页面有未保存的编辑内容时阻止返回以提示用户保存、弹出自定义确认对话框替代系统默
   * 认返回行为等。
   *
   * @returns { void | boolean } 返回按钮动作。返回true表示由页面自行处理返回逻辑，不进行页面路由；返回false表示使用默认的路由返回逻辑，不设置返回值时按false处理。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  onBackPress?(): void | boolean;

  /**
   * pageTransition函数用于定义页面入场和页面退场的转场动效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  pageTransition?(): void;

  /**
   * 获取UIContext对象。
   *
   * @returns { UIContext } - 返回UIContext实例对象。在异步调用的回调方法中使用该接口，或者该接口的起始调用不在当前页面时，可能导致接口调用发生在自定义组件销毁之后，返回 undefined。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  getUIContext(): UIContext;

  /**
   * 获取当前组件的UniqueId。UniqueId由系统为每个组件分配，可保证在当前应用中唯一。若在组件对应的节点未创建或已销毁时获取，返回无效UniqueId：-1。
   *
   * @returns { number } - 返回当前Component的UniqueId。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  getUniqueId(): number;

  /**
   * 查询自定义组件所属的[NavDestination]{@link @global:NavDestination}信息，仅当自定义组件在NavDestination的内部时才生效。
   *
   * @returns { NavDestinationInfo | undefined } **NavDestinationInfo** instance obtained.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  queryNavDestinationInfo(): NavDestinationInfo | undefined;

  /**
   * 查询当前自定义组件距离最近的NavDestination信息（要求该NavDestination是Navigation的导航页或子页），isInner为true表示向内查找，false表示向外查找。
   *
   * @param { Optional<boolean> } [isInner] - -
   *     true：向内查询最近的，且在栈内的NavDestinationInfo的详细信息。<br/>false：向外查询最近的，且在栈内的NavDestinationInfo的详细信息。
   * @returns { NavDestinationInfo | undefined } **NavDestinationInfo** instance obtained.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  queryNavDestinationInfo(isInner: Optional<boolean>): NavDestinationInfo | undefined;

  /**
   * 查询自定义组件所属的[Navigation]{@link @global:Navigation}信息。
   *
   * @returns { NavigationInfo | undefined } **NavigationInfo** instance obtained.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  queryNavigationInfo(): NavigationInfo | undefined;

  /**
   * 获取RouterPageInfo实例对象。
   *
   * @returns { RouterPageInfo | undefined } **RouterPageInfo** instance obtained.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  queryRouterPageInfo(): RouterPageInfo | undefined;

  /**
   * onDidBuild函数在自定义组件的build()函数执行后调用，开发者可以在这个阶段实现埋点数据上报等不影响实际UI的功能。具体使用说明，详见
   * [自定义组件生命周期指南](docroot://ui/state-management/arkts-page-custom-components-lifecycle.md)。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onDidBuild?(): void;

  /**
   * 获取自定义组件的弹窗控制器。
   *
   * @returns { PromptActionDialogController | undefined } 返回PromptActionDialogController实例对象；如果不可用，则返回undefined。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  getDialogController(): PromptActionDialogController | undefined;

  /**
   * 该回调仅生效于由[\@Entry](docroot://ui/state-management/arkts-create-custom-components.md#entry)装饰的、作为
   * [router]{@link @ohos.router:router}路由页面存在的自定义组件。当之前存在于路由栈中的页面，通过单实例模式
   * [RouterMode]{@link @ohos.router:router.RouterMode}移动到栈顶时触发该回调。
   *
   * @param { ESObject } param - 路由跳转时传递到目标页面的数据，与router.pushUrl()中params字段传递的数据一致，数据结构由开发者自定义。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamic
   */
  onNewParam?(param: ESObject): void;
}
/**
 * 自定义组件
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @systemapi
 * @FaAndStageModel
 * @form [since 9]
 * @since 7 dynamic
 */
declare class View {
  /**
   * 只需使用生成tsbundle
   *
   * @param { any } value
   * @returns { any }
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @FaAndStageModel
   * @form [since 9]
   * @since 7 dynamic
   */
  create(value: any): any;
}

/**
 * 位置和尺寸类型，用于描述组件的位置和宽高。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare interface RectResult {

  /**
   * 水平方向横坐标。
   *
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  x: number;

  /**
   * 竖直方向纵坐标。
   *
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  y: number;

  /**
   * 内容宽度大小。
   *
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  width: number;

  /**
   * 内容高度大小。
   *
   * 单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  height: number;
}

/**
 * 光标相对输入框的位置信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare interface CaretOffset {
  /**
   * 光标所在位置的索引值，从0开始计数，取值范围为[0, 文本长度]。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 12]
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  index: number;

  /**
   * 光标相对输入框的x坐标值，单位px。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 12]
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  x: number;

  /**
   * 光标相对输入框的y坐标值，单位px。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 12]
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  y: number;
}

/**
 * 用于设置输入框插入字符时的配置选项。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 15 dynamic
 */
declare interface TextContentControllerOptions {
  /**
   * 插入文本的位置，取值范围[0, 文本长度]。超出范围时自动修正到有效边界位置。
   *
   * > **说明：**
   * >
   * > 当需要在指定位置（而非末尾）插入文本时传入此参数。不传入时默认插入到文本末尾。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  offset?: number;
}

/**
 * TextInput、TextArea、Search的基础控制器。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
declare abstract class TextContentControllerBase {
  /**
   * 返回当前光标所在位置信息。
   *
   * > **说明**
   * >
   * > - 在当前帧更新光标位置同时调用该接口，该接口不生效。
   * >
   * > - 在Search组件中，返回的位置信息是相对Search组件中搜索图标的偏移值。
   * >
   * > - 在Search组件中，不输入文本时，返回值中有相对Search组件的位置信息。
   * >
   * > - 返回值中的位置信息是光标相对于可编辑组件的位置。
   * >
   * > - 当无法获取光标位置时（例如[TextInputController]{@link TextInputController}未与[TextInput]{@link @global:TextInput}组件绑定时），该接口返回undefined。
   *
   * @returns { CaretOffset } 光标相对输入框的位置。
   *     *     <br>当controller未绑定组件或绑定controller的组件被释放时，返回undefined。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  getCaretOffset() : CaretOffset;

  /**
   * 获取已编辑文本内容区域相对于组件的位置和大小，返回值的单位为像素。
   * > **说明**
   * > - 初始不输入文本时，返回值中有相对组件的位置信息，大小为0。
   * > - 返回值中的位置信息是第一个字符相对于可编辑组件的位置。
   * > - 在Search组件中，返回的位置信息是相对Search组件中搜索图标的偏移值。
   * > - 有输入时，返回信息中的宽度是组件编辑区域的固定宽度。
   *
   * @returns { RectResult } 获取已编辑文本内容区域相对组件的位置和大小。
   *     <br>当controller未绑定组件或绑定controller的组件被释放时，返回undefined。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  getTextContentRect() : RectResult;

  /**
   * 获取已编辑文本内容的行数。
   *
   * @returns { number } 已编辑文本内容行数。
   *     <br>当controller未绑定组件或绑定controller的组件被释放时，返回undefined。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  getTextContentLineCount() : number;

  /**
   * 在已编辑文本的指定位置插入文本，默认插入至文本末尾。
   *
   * 拖拽文本的状态下不生效。
   *
   * `addText`仅影响应用内部的UI表现，不影响输入法应用的内部逻辑。预上屏状态由输入法管理，应用层调用`addText`/`deleteText`会破坏输入法的状态管理，因此应避免在预上屏状态下调用`addText`。
   *
   * > **说明**
   * >
   * > 当controller未绑定组件或绑定controller的组件被释放时，该接口不生效。
   *
   * @param { string } text - 插入的文本内容。
   * @param { TextContentControllerOptions } [textOperationOptions] - 插入文本的配置选项，用于自定义插入位置等参数。
   *     <br>默认值：无（插入文本至末尾）。
   * @returns { number } 插入文本后光标的位置。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  addText(text: string, textOperationOptions?: TextContentControllerOptions): number;

  /**
   * 删除已编辑文本的指定区域的内容。
   *
   * 拖拽文本的状态下不生效。
   *
   * `deleteText`仅影响应用内部的UI表现，不影响输入法应用的内部逻辑。预上屏状态由输入法管理，应用层调用`addText`/`deleteText`会破坏输入法的状态管理，因此应避免在预上屏状态下调用`deleteText`。
   *
    * > **说明：**
    * >
    * > 当controller未绑定组件或绑定controller的组件被释放时，该接口不生效。
    * > **与[deleteBackward]{@link TextContentControllerBase#deleteBackward}的差异：**
   * > - deleteText支持范围删除，可删除任意指定区域的文本；deleteBackward模拟用户删除操作，删除光标前一个字符或已选中文本。
   * > - deleteText在预上屏状态下应避免调用，deleteBackward在预上屏场景下不支持使用。
   * > - 建议根据删除需求选择：需要删除指定范围文本时使用deleteText，需要删除光标前字符时使用deleteBackward。
   *
   * @param { TextRange } [range] - 删除文本的范围，包括删除文本的起始位置和终止位置。
   *     <br>
   *     <br>未指定删除范围时，默认将删除全部文本。
   *     <br>未指定删除文本的起始位置，则默认从下标0开始删除；未指定删除文本的终止位置，则默认以文本末尾作为删除的结束点。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  deleteText(range?: TextRange): void;

  /**
   * 返回当前文本的选择范围。
   *
   * @returns { TextRange } 文本当前的选择范围，未选中返回光标位置。
   *      <br>当controller未绑定组件或绑定controller的组件被释放时，返回undefined。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  getSelection(): TextRange;

  /**
   * 获取指定范围的文本内容。可用于以下场景：
   * - 文本编辑器中获取用户选中的文本内容进行处理。
   * - 内容校验时获取特定范围的文本进行检查。
   * - 文本处理应用中提取部分文本内容进行分析或转换。
   *
   * @param { TextRange } [range] - 获取文本的范围，包括需要获取文本的起始位置和终止位置。<br>未指定范围时，默认将获取全部文本。未指定获取文本的起始位置，则默认从下标0开始；未指定获取文本的终止位置，则默认以文本末尾作为结束点。
   * @returns { string } 指定范围的文本内容。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @atomicservice
   * @since 19 dynamic
   */
  getText(range?: TextRange): string;

  /**
   * 通知输入法清除当前的预上屏文本内容。
   *
   * > **说明**
   * > 当controller未绑定组件或绑定controller的组件被释放时，该接口不生效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 23]
   * @atomicservice
   * @since 17 dynamic
   */
  clearPreviewText(): void;

  /**
   * 触发属性字符串的绑定或更新。
   *
   * > **说明：**
   * >
   * > 当controller未绑定组件或绑定controller的组件被释放时，该接口不生效。
   *
   * @param { StyledString } styledString - 设置属性字符串样式的Placeholder，其优先级高于纯文本的placeholder属性。<br>Placeholder不支持属性字符串事件手势，超链接跳转。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 22 dynamic
   */
  setStyledPlaceholder(styledString: StyledString): void;

  /**
   * 将起始索引与结束索引传递给与其绑定的输入框（TextInput、TextArea、Search）组件，并将此范围内的文字滚动到可视区域。
   *
   * > **说明**
   * > 当controller未绑定组件或绑定controller的组件被释放时，该接口不生效。
   *
   * @param { TextRange } [range] - 滚动到可视区域的文本范围，包括文本起始位置和终止位置。
   *     <br>起始位置应小于等于结束位置，否则接口调用无效。起始位置小于0视为0，结束位置大于全文长度视为全文长度。
   *     <br>未指定范围时，默认为全部文本。未指定起始位置，默认起始位置为0；未指定结束位置，默认结束位置为全文长度。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  scrollToVisible(range?: TextRange): void;

  /**
   * 删除基础控制器`controller`绑定的文本输入框内文本光标前的一个字符。如果在调用此功能前已用鼠标或键盘选中了部分文本，则会删除被选中的文本。
   *
   * 拖拽文本的状态下不生效。
   *
   * `deleteBackward`仅影响应用内部的UI表现，不影响输入法应用的内部逻辑，不支持在预上屏场景下使用。
   *
   * > **说明**
   * > 当controller未绑定组件或绑定controller的组件被释放时，该接口不生效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  deleteBackward(): void;
}

/**
  * 表示滚动容器的内容裁剪模式。
 *
 * @enum { number }
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 14 dynamic
 */
declare enum ContentClipMode {

  /**
   * 按内容区裁剪，对应图中的绿色区域。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 14 dynamic
   */
  CONTENT_ONLY = 0,

  /**
   * 按组件区域裁剪，对应图中的整个蓝色区域。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 14 dynamic
   */
  BOUNDARY = 1,

  /**
   * 按组件配置的SafeArea区域裁剪，对应图中的整个黄色区域。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 14 dynamic
   */
  SAFE_AREA = 2
}

/**
 * CommonScrollableMethod
 *
 * @extends CommonMethod<T>
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form [since 12]
 * @atomicservice
 * @since 11 dynamic
 */
declare class ScrollableCommonMethod<T> extends CommonMethod<T> {

  /**
   * 设置滚动条状态。
   *
   * @param { BarState } barState - 滚动条状态。
   * @returns { T }
   *    返回当前滚动组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 11 dynamic
   */
  scrollBar(barState: BarState): T;

  /**
   * 设置滚动条的颜色。
   *
   * @param { Color | number | string } color - 滚动条的颜色。
   * @returns { T }
   *    返回当前滚动组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 11 dynamic
   */
  scrollBarColor(color: Color | number | string): T;

  /**
   * 设置滚动条的颜色。与
   * [scrollBarColor<sup>11+</sup>](docroot://reference/apis-arkui/arkui-ts/ts-container-scrollable-common.md#scrollbarcolor11)
   * 相比，color参数开始支持Resource类型。
   *
   * @param { Color | number | string | Resource } color - 滚动条的颜色。
   * @returns { T }
   *    返回当前滚动组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 22 dynamic
   */
  scrollBarColor(color: Color | number | string | Resource): T;

  /**
   * 设置滚动条的宽度，不支持百分比设置。宽度设置后，滚动条正常状态和按压状态宽度均为滚动条的宽度值。如果滚动条的宽度超过滚动组件主轴方向的可视尺寸，则滚动条的宽度会变为默认值4vp。
   *
   * @param { number | string } value  - 滚动条的宽度。<br/>单位：vp <br/>取值范围：[0, +∞)。设置为小于0的值时，按4vp处理，
   *     儿童智能表则恢复至5vp。设置为0时，不显示滚动条。
   * @returns { T }
   *    返回当前滚动组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 11 dynamic
   */
  scrollBarWidth(value: number | string): T;

  /**
   * 设置滚动条的宽度，不支持百分比设置。宽度设置后，滚动条正常状态和按压状态宽度均为滚动条的宽度值。如果滚动条的宽度超过滚动组件主轴方向的可视尺寸，则滚动条的宽度会变为默认值4vp，支持Resource资源类型。
   *
   * 未通过该接口设置时，滚动条的宽度为4vp。
   *
   * @param { number | string | Resource } value - 滚动条的宽度。<br/>单位：vp <br/>取值范围：[0, +∞)。设置为小于0的值时，
   *     按4vp处理，儿童智能表则恢复至5vp。设置为0时，不显示滚动条。
   * @returns { T }
   *    返回当前滚动组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  scrollBarWidth(value: number | string | Resource): T;

  /**
   * 设置滚动条的边距。边距是在滚动条避让滚动组件圆角区域距离的基础上计算的，如果滚动条区域小于滚动条的最小长度，则不显示滚动条。如果设置了本属性，则
   * [autoAdjustScrollBarMargin]{@link CommonMethod#autoAdjustScrollBarMargin}
   * 的自动调整边距功能不生效。应注意确保
   * [scrollBarHeight]{@link CommonMethod#scrollBarHeight}与本属性的设定
   * 值之和不超过滚动组件高度，否则滚动条可能无法正常显示。
   *
   * @param { ScrollBarMargin } margin - 滚动条起始、末尾边距。
   * @returns { T }
   *    返回当前滚动组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  scrollBarMargin(margin: ScrollBarMargin): T;

  /**
   * 设置滚动条是否自动调整边距。默认不会自动调整边距。
   *
   * 打开滚动条自动边距调整后，滚动条滚动方向上会避让组件[padding]{@link CommonMethod#padding}、
   * [safeAreaPadding]{@link CommonMethod#safeAreaPadding}、
   * [contentStartOffset]{@link CommonMethod#contentStartOffset}
   * /[contentEndOffset]{@link CommonMethod#contentEndOffset}区
   * 域。如果设置了
   * [scrollBarMargin]{@link CommonMethod#scrollBarMargin}属性，则自
   * 动调整边距不生效。当[padding]{@link CommonMethod#padding}、[safeAreaPadding]{@link CommonMethod#safeAreaPadding}、
   * [contentStartOffset]{@link CommonMethod#contentStartOffset}
   * 、[contentEndOffset]{@link CommonMethod#contentEndOffset}在水
   * 平方向上的总和大于组件的宽度，或在垂直方向上的总和大于组件的高度时，滚动条不显示。
   *
   * @param { boolean | undefined } enable - 是否自动调整边距。
   *     <br>true：自动调整边距。
   *     <br>false：不自动调整边距。
   *     <br>undefined：不自动调整边距。
   * @returns { T }
   *    返回当前滚动组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  autoAdjustScrollBarMargin(enable: boolean | undefined): T;

  /**
   * 设置边缘滑动效果。
   *
   * @param { EdgeEffect } edgeEffect - 滚动组件的边缘滑动效果，支持弹簧效果和阴影效果。<br/>默认值：Grid、Scroll、WaterFlow组件默认EdgeEffect.None，List组件
   *     默认EdgeEffect.Spring。
   * @param { EdgeEffectOptions } options - 组件内容大小小于组件自身时是否开启滑动效果。从API version 18开始，支持设置边缘效果生效的边缘。设置为{ alwaysEnabled:
   *     true }会开启滑动效果，{ alwaysEnabled: false }不开启。<br/>默认值：<br/>List、Grid、WaterFlow组件默认{ alwaysEnabled: false }，Scroll组
   *     件默认{ alwaysEnabled: true }。从API version 18开始，默认增加effectEdge字段，取值为EffectEdge.START | EffectEdge.END。
   * @returns { T }
   *    返回当前滚动组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 11 dynamic
   */
  edgeEffect(edgeEffect: EdgeEffect, options?: EdgeEffectOptions): T;

  /**
   * 设置是否开启边缘渐隐效果及设置边缘渐隐长度。
   *
   * > **说明：**
   * >
   * > - fadingEdge是通过设置[overlay]{@link CommonMethod#overlay}属性和
   * >   [blendMode]{@link CommonMethod#blendMode(value: BlendMode, type?: BlendApplyType)}属性（参数值为BlendMode.SRC_OVER，
   * >   BlendApplyType.OFFSCREEN）实现的。当fadingEdge生效时，会覆盖原组件的.overlay()属性和.blendMode()属性，并将导致当前组件和其子组件需要截屏的接口无法截取到正确的画面。需要截
   * >   屏的接口有：[blur]{@link CommonMethod#blur(value: number, options?: BlurOptions)}、
   * >   [linearGradientBlur]{@link CommonMethod#linearGradientBlur(value: number, options: LinearGradientBlurOptions)}、
   * >   [brightness]{@link CommonMethod#brightness(value: number)}、[visualEffect]{@link CommonMethod#visualEffect}、
   * >   [grayscale]{@link CommonMethod#grayscale(value: number)}、[saturate]{@link CommonMethod#saturate(value: number)}、
   * >   [contrast]{@link CommonMethod#contrast(value: number)}、
   * >   [invert]{@link CommonMethod#invert(value: number | InvertOptions)}、
   * >   [sepia]{@link CommonMethod#sepia(value: number)}、
   * >   [hueRotate]{@link CommonMethod#hueRotate(value: number | string)}、
   * >   [colorBlend]{@link CommonMethod#colorBlend(value: Color | string | Resource)}、
   * >   [lightUpEffect]{@link CommonMethod#lightUpEffect(value: number)}、
   * >   [pixelStretchEffect]{@link CommonMethod#pixelStretchEffect(options: PixelStretchEffectOptions)}、
   * >   [blendMode]{@link CommonMethod#blendMode(value: BlendMode, type?: BlendApplyType)}、
   * >   [backgroundBrightness]{@link CommonMethod#backgroundBrightness(params: BackgroundBrightnessOptions)}。
   * >
   * > - fadingEdge生效时，建议不在设置fadingEdge属性的组件上设置[background]{@link CommonMethod#background}相关属性，会影响渐隐的显示效果。
   * >
   * > - fadingEdge生效时，建议不在设置fadingEdge属性的组件以及其子组件上设置[systemMaterial]{@link CommonMethod#systemMaterial}相关属性，会影响系统材质的显示效果，
   * >   导致材质效果与预期效果不一致。
   * >
   * > - fadingEdge生效时，设置fadingEdge属性的组件会裁剪到边界，所以不建议将[clip]{@link CommonMethod#clip(value: boolean)}属性设置为false，或将cachedCount属性的show参数设置为true。
   *
   * @param { Optional<boolean> } enabled - 是否开启边缘渐隐效果。设置为true时开启边缘渐隐效果，设置为false时不开启边缘渐隐效果。<br/>默认值：false
   * @param { FadingEdgeOptions } [options] - 边缘渐隐参数对象。可以通过该对象定义边缘渐隐效果属性，比如设置渐隐长度。<br/>如果设置小于0的值或undefined或者不设置则取默认值，默认长
   *     度为32vp。<br/>如果设置的长度超过容器高度的一半时，渐隐长度取容器高度的一半。
   * @returns { T } 返回当前滚动组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 14 dynamic
   */
  fadingEdge(enabled: Optional<boolean>, options?: FadingEdgeOptions): T;

  /**
   * 设置前后两个方向的嵌套滚动模式，实现与父组件的滚动联动。
   *
   * @param { NestedScrollOptions } value - 嵌套滚动选项。<br/>默认值：{ scrollForward: NestedScrollMode.SELF_ONLY, scrollBackward:
   *     NestedScrollMode.SELF_ONLY }
   * @returns { T }
   *    返回当前滚动组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 11 dynamic
   */
  nestedScroll(value: NestedScrollOptions): T;

  /**
   * 设置是否支持滚动手势。
   *
   * @param { boolean } value - 是否支持手指或鼠标滚动手势。设置为true时支持，设置为false时不支持，但不影响控制器[Scroller]{@link Scroller}的滚动接口和
   *     [backToTop]{@link CommonMethod#backToTop}属性。<br/>默认值：
   *     true
   * @returns { T }
   *    返回当前滚动组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 11 dynamic
   */
  enableScrollInteraction(value: boolean): T;

  /**
   * 设置摩擦系数，手动划动滚动区域时生效，仅影响惯性滚动过程，对惯性滚动过程中嵌套滚动组件间的联动效果（如List组件的链式动效[chainAnimation]{@link ListAttribute#chainAnimation}）
   * 有间接影响，适用于需要调整惯性滚动减速快慢的场景。设置为小于等于0的值时，按默认值处理。
   *
   * @param { number | Resource } value - 摩擦系数。<br/>默认值：非wearable设备为0.6，wearable设备为0.9。<br/>从API version 11开始，非wearable设
   *     备默认值为0.7。<br/>从API version 12开始，非wearable设备默认值为0.75。 <br/>取值范围：(0, +∞)，设置为小于等于0的值时，按默认值处理。
   * @returns { T }
   *    返回当前滚动组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 11 dynamic
   */
  friction(value: number | Resource): T;

  /**
   * 设置内容区域起始偏移量。滚动组件滚动到起始位置时，内容与组件显示区域边界保留指定距离。
   *
   * contentStartOffset + contentEndOffset超过滚动组件内容区长度后contentStartOffset和contentEndOffset会置0。
   *
   * @param { number | Resource } offset - 内容区域起始偏移量。<br/>默认值：0<br/>单位：vp <br/>取值范围：
   *     [0, +∞)<br/>设置异常值如负数、非数字Resource时，按默认值处理。
   * @returns { T }
   *    返回当前滚动组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 22 dynamic
   */
  contentStartOffset(offset: number | Resource): T;

  /**
   * 设置内容区末尾偏移量。滚动组件滚动到末尾位置时，内容与组件显示区域边界保留指定距离。
   *
   * contentStartOffset + contentEndOffset超过滚动组件内容区长度后contentStartOffset和contentEndOffset会置0。
   *
   * @param { number | Resource } offset - 内容区末尾偏移量。<br/>默认值：0<br/>单位：vp <br/>取值范围：
   *     [0, +∞)<br/>设置异常值如负数、非数字Resource时，按默认值处理。
   * @returns { T }
   *    返回当前滚动组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 22 dynamic
   */
  contentEndOffset(offset: number | Resource): T;

  /**
   * 设置是否支持左键拖动滚动。
   * 
   * @param { boolean | undefined } enabled - 是否支持左键按下拖动滚动。
   *     <br>true：支持鼠标左键按下拖动滚动。
   *     <br>false：不支持鼠标左键按下拖动滚动。
   *     <br>undefined：首次设置为undefined时，使用默认值。非首次设置为undefined时，保持上一次设置的效果不变。
   *     <br>默认值：API版本26.1.0之前为false。从API版本26.1.0开始，当可滚动组件水平滚动时为true，否则为false。
   * @returns { T } 当前滚动组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  enableScrollWithMouse(enabled: boolean | undefined): T;

  /**
   * 滚动组件滑动时触发。
   *
   * > **说明：**
   * >
   * > 从API version 11开始支持，从API version 12开始废弃。[List]{@link @global:List}、[Grid]{@link @global:Grid}和[WaterFlow]{@link @global:WaterFlow}
   * > 组件的onScroll事件在布局之后触发，
   *
   * @param { function } event - 滚动组件滑动时的回调。<br/>scrollOffset：相对于上一帧的偏移量，滚动组件的内容向上滚动时偏移量为正，向下滚动时偏移量为负。单位vp。<br/>
   *     scrollState：当前滑动状态。
   * @returns { T }
   *    返回当前滚动组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 11 dynamiconly
   * @deprecated since 12
   * @useinstead ScrollableCommonMethod#onDidScroll
   */
  onScroll(event: (scrollOffset: number, scrollState: ScrollState) => void): T;

  /**
   * 滚动事件回调，滚动组件滚动前触发。与
   * [onDidScroll]{@link UIScrollableCommonEvent#onDidScroll}的对比：
   * onWillScroll在滚动发生前触发，可通过返回值指定将要滚动的偏移量，适用于需要拦截或自定义滚动行为的场景；onDidScroll在滚动发生时触发，返回当前帧的实际滚动偏移量和滑动状态，适用于仅需监听滚动过程的场景。两者可同
   * 时使用。
   *
   * 回调当前帧将要滚动的偏移量、当前滚动状态及滚动操作来源，其中回调的偏移量为计算得到的将要滚动的偏移量值，并非最终实际滚动偏移。可以通过该回调返回值指定滚动组件将要滚动的偏移。[Scroll]{@link @global:Scroll}组件的
   * [onWillScroll]{@link ScrollAttribute#onWillScroll}接口的参数类型是
   * [ScrollOnWillScrollCallback]{@link ScrollOnWillScrollCallback}。
   *
   * > **说明：**
   * >
   * > - 从API version 14开始，该接口支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   * >
   * > - 调用不带动画的[ScrollEdge]{@link Scroller#scrollEdge}和[ScrollToIndex]{@link Scroller#scrollToIndex}时，不触发onWillScroll。
   *
   * @param { Optional<OnWillScrollCallback> } handler - 滚动组件滑动前触发的回调。
   * @returns { T }
   *    返回当前滚动组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onWillScroll(handler: Optional<OnWillScrollCallback>): T;

  /**
   * 滚动组件滑动时触发，返回当前帧滑动的偏移量和当前滑动状态。
   *
   * > **说明：**
   * >
   * > 从API version 14开始，该接口支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { OnScrollCallback } handler - 滚动组件滑动时触发的回调。
   * @returns { T }
   *    返回当前滚动组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 12 dynamic
   */
  onDidScroll(handler: OnScrollCallback): T;

  /**
   * 滚动组件开始拖动时触发。
   *
   * @param { VoidCallback } handler - 滚动组件开始拖动时触发的回调。
   * @returns { T }
   *    返回当前滚动组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 21 dynamic
   */
  onWillStartDragging(handler: VoidCallback): T;

  /**
   * 滚动组件划动离手时触发，使用鼠标滚轮划动时不会触发。
   *
   * @param { OnWillStopDraggingCallback } handler - 滚动组件划动离手时触发的回调。
   * @returns { T }
   *    返回当前滚动组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 20 dynamic
   */
  onWillStopDragging(handler: OnWillStopDraggingCallback): T;

  /**
   * 滚动组件结束拖动时触发。
   *
   * @param { OnDidStopDraggingCallback } handler - 滚动组件结束拖动时触发的回调。
   * @returns { T }
   *    返回当前滚动组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 21 dynamic
   */
  onDidStopDragging(handler: OnDidStopDraggingCallback): T;

  /**
   * 滚动组件将要开始惯性动效时触发。
   *
   * > **说明：**
   * >
   * > - 如果惯性动效通过[fling]{@link Scroller#fling}方法触发，则onWillStartFling不触发。
   * >
   * > - 惯性动效的触发场景参考
   * > [flingSpeedLimit]{@link CommonMethod#flingSpeedLimit}方法的
   * > 说明。
   *
   * @param { VoidCallback } handler - 滚动组件将要开始惯性动效时触发的回调。
   * @returns { T }
   *    返回当前滚动组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 21 dynamic
   */
  onWillStartFling(handler: VoidCallback): T;

  /**
   * 滚动组件结束惯性动效后触发，进行中的惯性动效被新的滑动事件打断时不触发。
   *
   * @param { VoidCallback } handler - 滚动组件结束惯性动效后触发的回调。
   * @returns { T }
   *    返回当前滚动组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 21 dynamic
   */
  onDidStopFling(handler: VoidCallback): T;

  /**
   * 滚动组件到达起始位置时触发。
   *
   * 滚动组件初始化时会触发一次，滚动到起始位置时触发一次。边缘效果为弹簧效果时，划动经过起始位置时触发一次，回弹回起始位置时再触发一次。
   *
   * @param { function } event - 滚动组件到达起始位置时的回调。
   * @returns { T }
   *    返回当前滚动组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 11 dynamic
   */
  onReachStart(event: () => void): T;

  /**
   * 滚动组件到达末尾位置时触发。
   *
   * 滚动组件初始化时，若已处于末尾位置则会触发一次。边缘效果为弹簧效果时，划动经过末尾位置时触发一次，回弹回末尾位置时再触发一次。
   *
   * @param { function } event - 滚动组件到达末尾位置时的回调。
   * @returns { T }
   *    返回当前滚动组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 11 dynamic
   */
  onReachEnd(event: () => void): T;

  /**
   * 滚动开始时触发。手指拖动滚动组件或其滚动条触发的滚动开始时，会触发该事件。使用[Scroller]{@link Scroller}滚动控制器触发的带动画的滚动，动画开始时会触发该事件。
   *
   * 触发该事件的条件：
   *
   * 1. 滚动组件开始滚动时触发，支持键鼠操作等其他触发滚动的输入设置。
   *
   * 2. 通过滚动控制器API接口调用后开始，带过渡动效。
   *
   * @param { function } event - 滚动开始时的回调。
   * @returns { T }
   *    返回当前滚动组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 11 dynamic
   */
  onScrollStart(event: () => void): T;

  /**
   * 滚动停止时触发。手指拖动滚动组件或其滚动条触发的滚动，手指离开屏幕后滚动停止时会触发该事件。使用[Scroller]{@link Scroller}滚动控制器触发的带动画的滚动，动画停止时会触发该事件。
   *
   * 触发该事件的条件：
   *
   * 1. 滚动组件触发滚动后停止，支持键鼠操作等其他触发滚动的输入设置。
   *
   * 2. 通过调用带过渡动画的滚动控制器API接口，动画停止时。
   *
   * @param { function } event - 滚动停止时的回调。
   * @returns { T }
   *    返回当前滚动组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 11 dynamic
   */
  onScrollStop(event: () => void): T;

  /**
   * 限制跟手滑动结束后，惯性动效开始时的最大初始速度。
   *
   * > **说明：**
   * >
   * > - 惯性动效是指手指快速滑动并离开屏幕后，滚动内容继续滚动并逐渐减速停止的效果，也称为惯性滚动。
   * >
   * > - 惯性动效触发场景包括：惯性手指快速滑动并离手时，或调用[fling]{@link Scroller#fling}方法。
   * >
   * > - 使用鼠标滚轮、键盘方向键方式滚动，或通过[scrollTo]{@link Scroller#scrollTo}等方法直接滚动到指定位置，不会产生惯性动效。
   * >
   * > - 如果惯性动效通过[fling]{@link Scroller#fling}方法触发，则flingSpeedLimit设置不生效。
   *
   * @param { number } speedLimit - 惯性动效开始时的最大初始速度。<br/>默认值：9000<br/>单位：vp/s <br/>取值范围：(0, +∞)，设置为小于等于0的值时，按默认值处理。
   * @returns { T }
   *    返回当前滚动组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 11 dynamic
   */
  flingSpeedLimit(speedLimit: number): T;

  /**
   * 设置滚动容器的内容层裁剪区域。
   *
   * 从API版本26.0.0开始，内容层裁剪区域内的子组件支持正常显示。API版本26.0.0以前的版本，当List组件的内容层裁剪区域大于组件自身时，完全在组件区域外但在裁剪区域内的子组件默认不会显示。
   * 若需要显示，可将组件的cachedCount属性的show参数设置为true。但由于cachedCount属性设置的预加载子组件仅在空闲时隙执行，在组件大小变化、数据更新等场景下可能存在更新不及时导致闪烁的问题。
   *
   * @param { ContentClipMode | RectShape } clip - 裁剪只针对滚动容器的内容，即其子节点，背景不受影响。通过RectShape传入自定义矩形区域时仅支持设置宽高和相对于组件左上角的
   *     [offset]{@link @ohos.arkui.shape:CommonShapeMethod#offset}，不支持圆角。
   *     <br>默认值：Grid、Scroll的默认值为ContentClipMode.BOUNDARY，List、WaterFlow的默认值为ContentClipMode.CONTENT_ONLY。
   * @returns { T }
   *    返回当前滚动组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 14 dynamic
   */
  clipContent(clip: ContentClipMode | RectShape): T;

  /**
   * 设置表冠响应事件灵敏度。
   *
   * 组件收到[表冠事件]{@link CommonMethod}的前提是该组件获焦，焦点控制可以通过[focusable]{@link CommonMethod#focusable}、
   * [defaultFocus]{@link CommonMethod#defaultFocus}、[focusOnTouch]{@link CommonMethod#focusOnTouch}进行管理。
   *
   * @param { Optional<CrownSensitivity> } sensitivity - 表冠响应灵敏度。CrownSensitivity.LOW表示低灵敏度，滚动响应较慢；
   *     CrownSensitivity.MEDIUM表示中灵敏度，滚动响应适中；CrownSensitivity.HIGH表示高灵敏度，滚动响应较快。<br/>默认值：CrownSensitivity.MEDIUM，响应速度适
   *     中。
   * @returns { T } 返回当前滚动组件。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  digitalCrownSensitivity(sensitivity: Optional<CrownSensitivity>): T;

  /**
   * 设置滚动组件是否支持点击状态栏回到顶部。
   *
   * 支持当前页面的滚动组件收到点击状态栏事件后，通过动画回到顶部。点击状态栏后，后台应用的滚动组件不受影响，不做回到顶部的动作。本属性不受
   * [enableScrollInteraction]{@link CommonMethod#enableScrollInteraction}
   * 设置的影响。
   *
   * @param { boolean } backToTop - 设置滚动组件是否支持点击状态栏回到顶部。设置为true支持点击状态栏通过动画回到顶部，设置为false不支持点击状态栏回到顶部。<br/>默认值：<br/>API
   *     version 18之前：false。 <br/>API version 18及以后：滚动方向是水平方向时为false，是垂直方向时为true。
   * @returns { T }
   *    返回当前滚动组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  backToTop(backToTop: boolean): T;

  /**
   * 设置滚动条滑轨高度。
   *
   * 未设置该接口时，滚动条滑轨高度默认自适应滚动组件高度，儿童智能表的默认高度为37vp。
   *
   * > **说明：**
   * >
   * > 应确保scrollBarHeight与
   * > [scrollBarMargin]{@link CommonMethod#scrollBarMargin}的设定
   * > 值之和不超过滚动组件高度，否则滚动条可能无法正常显示。
   *
   * @param { LengthMetrics | undefined } height - 滚动条滑轨高度。<br/>值必须大于等于0。设置为undefined或小于0时，自适应滚动组件高度，儿童智能表则恢复至默认值37vp。设置
   *     为0时，不显示滚动条。
   * @returns { T }
   *    返回当前滚动组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  scrollBarHeight(height: LengthMetrics | undefined): T;

  /**
   * 设置滚动组件是否支持键盘方向键滚动。开启后，滚动组件在获焦且未激活焦点态时会响应键盘方向键滚动。未通过该接口设置时，默认不支持键盘方向键滚动。
   *
   * @param { boolean | undefined } enabled - 是否支持键盘方向键滚动。
   *     <br/>true：支持键盘方向键滚动。
   *     <br/>false：不支持键盘方向键滚动。
   *     <br/>undefined：不支持键盘方向键滚动。
   * @returns { T }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  enableScrollWithKeyboard(enabled: boolean | undefined): T;

  /**
   * 设置走焦对齐方式和走焦滚动模式。仅支持List和沿横向或纵向滚动的Scroll。Grid、WaterFlow，以及自由方向滚动的Scroll，不支持该属性。
   * 设置或重置该属性时，不会请求焦点，也不会立即滚动。下一次走焦时，按当前配置处理。未设置该属性时，沿用组件原有的走焦露出规则。
   * 走焦滚动模式决定何时按指定位置对齐，走焦对齐方式决定对齐后走焦露出对象显示在什么位置。该属性不改变走焦顺序。
   * 走焦触发滚动时，需要通过滚动显示的组件称为走焦露出对象。默认情况下，走焦露出对象是获焦组件。如果焦点框由获焦组件的祖先组件绘制，则以该祖先组件为走焦露出对象。
   * ScrollAlign.START：起始端对齐。走焦露出对象与有效可见区域的起始端对齐。有效可见区域的起始端位置，取焦点框预留间距5vp与contentStartOffset中的较大值，两者不叠加。如果所在的ListItemGroup启用了吸顶header，则避让header，将走焦露出对象的起始端与header的末端对齐。
   * ScrollAlign.END：末端对齐。走焦露出对象与有效可见区域的末端对齐。有效可见区域的末端位置，取焦点框预留间距5vp与contentEndOffset中的较大值，两者不叠加。如果所在的ListItemGroup启用了吸底footer，则避让footer，将走焦露出对象的末端与footer的起始端对齐。
   * ScrollAlign.CENTER：居中对齐。走焦露出对象的中心与整个内容区的中心对齐。
   * ScrollAlign.AUTO：自动对齐。在可滚动范围内尽量完整地显示走焦露出对象。可见范围相同时，优先选择滚动距离较短的方式。对于ListItemGroup内的列表项，还需避让吸顶header和吸底footer。按需模式和始终模式的效果相同。
   * 对齐位置受可滚动范围限制。例如，List已滚动到起始位置时，如果首个列表项仍无法居中，List不会为了让它居中而在列表开头增加空白。
   * 当List启用sticky时，ListItemGroup的header和footer占用的区域按整行计算。走焦露出对象为ListItemGroup本身、header、footer或这两个区域内的组件时，无需避让该ListItemGroup的header或footer。
   * 选择居中对齐和按需模式时，如果走焦露出对象未完全位于有效可见区域内，例如部分被吸顶header或吸底footer遮挡，或未完整落入两端预留后的区域，则需要滚动。需要滚动时，将走焦露出对象的中心与整个内容区的中心对齐，计算中心时不扣除header和footer占用的空间。如果走焦露出对象完全位于有效可见区域内，则保持原位。
   *
   * @param { ScrollAlign | undefined } align - 走焦对齐方式，指定滚动后走焦露出对象在内容区中的位置。传入undefined或无效值时，重置该属性，效果与未设置该属性相同。
   * @param { FocusScrollOptions } [options] - 走焦滚动选项。通过FocusScrollOptions的mode参数设置走焦滚动模式，决定何时按指定位置对齐。未设置时，采用按需模式。
   * @returns { T } 返回当前滚动组件。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic
   */
  focusScrollAlign(align: ScrollAlign | undefined, options?: FocusScrollOptions): T;
}

/**
 * [OnWillScrollCallback]{@link OnWillScrollCallback}返回值对象。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare class ScrollResult {

  /**
   * 将要滑动偏移量，单位vp。
   *
   * @type { number }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  offsetRemain: number;
}

/**
 * 滚动组件滑动前触发的回调。
 *
 * @typedef { function } OnWillScrollCallback
 * @param { number } scrollOffset - 相对于上一帧的偏移量，滚动组件的内容向上滚动时偏移量为正，向下滚动时偏移量为负。<br/>单位vp。
 * @param { ScrollState } scrollState - 当前滑动状态。
 * @param { ScrollSource } scrollSource - 当前滑动操作的来源。
 * @returns { void | ScrollResult } 返回ScrollResult时按照开发者指定的相对上一帧的偏移量滑动；
 *     不返回时按回调参数scrollOffset滑动。<br/>ScrollResult中offsetRemain的取值范围：(-∞, +∞)
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare type OnWillScrollCallback =
(scrollOffset: number, scrollState: ScrollState, scrollSource: ScrollSource) => void | ScrollResult;

/**
 * 滚动组件滑动时触发的回调。
 *
 * @typedef { function } OnScrollCallback
 * @param { number } scrollOffset - 相对于上一帧的偏移量，滚动组件的内容向上滚动时偏移量为正，向下滚动时偏移量为负。<br/>单位vp。
 * @param { ScrollState } scrollState - 当前滑动状态。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 12 dynamic
 */
declare type OnScrollCallback = (scrollOffset: number, scrollState: ScrollState) => void;

/**
 * 开始拖拽列表或网格元素时触发的回调。
 *
 * @typedef { function } OnItemDragStartCallback
 * @param { ItemDragInfo } event - 拖拽点的信息。
 * @param { number } itemIndex - 被拖拽列表元素索引值。
 * @returns { CustomBuilder }
 *  返回CustomBuilder用于构建被拖拽元素的拖拽图。返回void表示不能拖拽。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform
 * @atomicservice
 * @since 23 dynamic
 */
declare type OnItemDragStartCallback = (event: ItemDragInfo, itemIndex: number) => CustomBuilder;

/**
 * 即将启动多选长按聚拢动画时，触发用于获取选中数量的回调。
 *
 * 返回true表示显示选中数量角标，对应Grid或List显示范围内选中item数量；false表示不显示角标。
 * 返回数字时默认显示角标，该数字表示角标中需要显示的数量。取值范围：[0, 2<sup>31</sup>-1]，超过取值范围时按返回true处理。
 * 返回浮点数时，向下取整。
 *
 * @typedef { function } OnGetPreviewBadgeCallback
 * @returns { boolean | number }
 *  多选长按聚拢动画后菜单预览图是否显示选中数量角标，或需要显示的数量。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 23 dynamic
 */
declare type OnGetPreviewBadgeCallback = () => boolean | number;

/**
 * 滚动组件划动离手时触发的回调。
 *
 * @typedef { function } OnWillStopDraggingCallback
 * @param { number } velocity - 划动离手速度，滚动组件的内容向上滚动时速度为正，向下滚动时速度为负。<br/>单位vp/s。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 20 dynamic
 */
declare type OnWillStopDraggingCallback = (velocity: number) => void;

/**
 * 滚动组件在结束拖拽时触发的回调。
 *
 * @typedef { function } OnDidStopDraggingCallback
 * @param { boolean } willFling - 结束拖拽后是否会有惯性动效。返回true代表拖拽结束后有惯性动效，返回false代表没有惯性动效。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 21 dynamic
 */
declare type OnDidStopDraggingCallback = (willFling: boolean) => void;

/**
 * 懒加载布局容器[LazyColumnLayout]{@link LazyColumnLayout}、
 * [LazyVGridLayout]{@link @global:LazyVGridLayout}、
 * [LazyVWaterFlowLayout]{@link LazyVWaterFlowLayout}所显示的子组件索引发生变化时的回调
 * 类型。
 *
 * > **说明：**
 * >
 * > - 当懒加载布局容器没有子组件时，start和end都返回-1。
 * >
 * > - 当懒加载布局容器在可视区域内无子组件时，start和end都返回-1。
 *
 * @typedef {function} OnVisibleIndexesChangeCallback
 * @param { int } start - 可视区域起始位置的索引值。<br/>取值范围：[0, 子节点总数-1]，当没有子节点或所有子节点都在可视区域外时，返回-1。
 * @param { int } end - 可视区域终止位置的索引值。<br/>取值范围：[0, 子节点总数-1]，当没有子节点或所有子节点都在可视区域外时，返回-1。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare type OnVisibleIndexesChangeCallback = (start: int, end: int) => void;

/**
 * 定义数据源拖拽回调。
 *
 * @typedef { function } OnMoveHandler
 * @param { number } from - 数据源拖拽起始索引号。取值范围是[0, 数据源长度-1]。
 * @param { number } to - 数据源拖拽目标索引号。取值范围是[0, 数据源长度-1]。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare type OnMoveHandler = (from: number, to: number) => void;

/**
 * 定义拖拽事件
 *
 * @interface ItemDragEventHandler
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 20 dynamic
 */
declare interface ItemDragEventHandler {

  /**
   * 当项目被长按时触发此回调。
   *
   * @type { ?Callback<number> }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  onLongPress?: Callback<number>;

  /**
   * 当项目被拖动时，会触发此回调。
   *
   * @type { ?Callback<number> }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  onDragStart?: Callback<number>;

  /**
   * 当项目通过其他项目移动时，会触发此回调。
   *
   * @type { ?OnMoveHandler }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  onMoveThrough?: OnMoveHandler;

  /**
   * 当项目被释放时，会触发此回调。
   *
   * @type { ?Callback<number> }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  onDrop?: Callback<number>;
}

/**
 * Define DynamicNode.
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare class DynamicNode<T> {

  /**
   * 拖拽排序数据移动回调。当父容器组件为[List]{@link @global:List}或[Grid]{@link @global:Grid}，并且ForEach/LazyForEach/Repeat每次迭代都生成一个ListItem或GridItem组
   * 件时才生效。调用后开启拖拽排序功能；拖拽排序离手后，如果数据位置发生变化，将触发handler回调，上报数据移动起始索引号和目标索引号。需要在回调中修改数据源，并确保数据仅顺序发生变化，才能正常执行落位动画。
   *
   * @param { Optional<OnMoveHandler> } handler
   * @returns { T }
   *    返回当前组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onMove(handler: Optional<OnMoveHandler>): T;

  /**
   * 拖拽排序数据移动回调。当父容器组件为[List]{@link @global:List}或[Grid]{@link @global:Grid}，并且ForEach/LazyForEach/Repeat每次迭代都生成一个ListItem或GridItem组
   * 件时才生效。调用后开启拖拽排序功能；拖拽排序离手后，如果数据位置发生变化，将触发handler回调，上报数据移动起始索引号和目标索引号。需要在回调中修改数据源，并确保数据仅顺序发生变化，才能正常执行落位动画。与
   * [onMove]{@link CommonMethod#onMove}相比，新增eventHandler参
   * 数，可监听长按、开始拖拽、经过其他组件、拖拽结束等拖拽阶段事件。
   *
   * @param { Optional<OnMoveHandler> } handler
   * @param { ItemDragEventHandler } eventHandler
   * @returns { T }
   *    返回当前组件。
      * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  onMove(handler: Optional<OnMoveHandler>, eventHandler: ItemDragEventHandler): T;
}

/**
 * [edgeEffect]{@link CommonMethod#edgeEffect}属性参数对象。
 *
 * @interface EdgeEffectOptions
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare interface EdgeEffectOptions {

  /**
   * 组件内容大小小于组件自身时，设置是否开启滑动效果。设置为true开启滑动效果，设置为false关闭滑动效果。[List]{@link @global:List}、[Grid]{@link @global:Grid}和
   * [WaterFlow]{@link @global:WaterFlow}组件默认值是false，[Scroll]{@link @global:Scroll}组件默认值是true。
   *
   * @type { boolean }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @since 11
   */
  /**
   * 组件内容大小小于组件自身时，设置是否开启滑动效果。设置为true开启滑动效果，设置为false关闭滑动效果。[List]{@link @global:List}、[Grid]{@link @global:Grid}和
   * [WaterFlow]{@link @global:WaterFlow}组件默认值是false，[Scroll]{@link @global:Scroll}组件默认值是true。
   *
   * @type { boolean }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  alwaysEnabled: boolean;

  /**
   * 设置边缘效果生效的边缘。
   *
   * 如果设置[EffectEdge]{@link EffectEdge}.START表示只有起始边生效。如果设置[EffectEdge]{@link EffectEdge}.END表示只有末尾边生效。
   *
   * 默认值为[EffectEdge]{@link EffectEdge}.START | [EffectEdge]{@link EffectEdge}.END表示双边同时生效。当设置为其它异常值时，则默认双边同时生效。
   *
   * 如果需要双边都不生效，可将edgeEffect设置为EdgeEffect.None。
   *
   * @type { ?number }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  effectEdge?: number;
}

/**
 * 表示当前边缘效果要生效的边缘。
 *
 * @enum { number }
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 18 dynamic
 */
declare enum EffectEdge {

  /**
   * 起始边生效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  START = 1,

  /**
   * 末尾边生效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  END = 2
}

/**
 * 维护List组件或ListItemGroup组件的子组件在主轴方向的大小信息，仅支持一对一绑定到List组件或ListItemGroup组件。
 *
 * > **说明：**
 * >
 * > - 提供的主轴方向大小信息必须与子组件实际在主轴方向的大小一致，子组件在主轴方向大小变化或者增删子组件时都必须通过ChildrenMainSize对象方法通知List组件或ListItemGroup组件。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare class ChildrenMainSize {

  /**
   * ChildrenMainSize有参构造函数。
   *
   * @param { number } childDefaultSize - 子组件在主轴方向的默认大小。<br/>单位：vp<br/>**说明：** <br/>必须是有限的非负数值，否则抛出异常。
   * @throws { BusinessError } 401 - Parameter error. Possible causes:
   * <br> 1. Mandatory parameters are left unspecified.
   * <br> 2. Incorrect parameters types.
   * <br> 3. Parameter verification failed.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  constructor(childDefaultSize: number);

  /**
   * 修改子组件在主轴方向的默认大小。
   *
   * @param { number } value - 子组件在主轴方向的默认大小。<br/>单位：vp<br/>**说明：** <br/>必须是有限的非负数值，否则抛出异常。
   * @throws { BusinessError } 401 - Parameter error. Possible causes:
   * <br> 1. Mandatory parameters are left unspecified.
   * <br> 2. Incorrect parameters types.
   * <br> 3. Parameter verification failed.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  set childDefaultSize(value: number);

  /**
   * Get default size
   *
   * @returns { number } - default main size, in vp. If the main axis is vertical, it indicates height.
   * If the main axis is horizontal, it indicates width.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  get childDefaultSize(): number;

  /**
   * 批量增删改子组件在主轴方向的大小信息。
   *
   * @param { number } start - 从0开始计算的索引值，表示要开始修改子组件在主轴方向大小信息的位置。<br/>**说明：** <br/>1. 必须是有限的非负数值，否则抛出异常。<br/>2. 非整数会被截断为
   *     整数。<br/>3. 超过最大索引值不生效。<br/>取值范围：[0, +∞)
   * @param { number } [deleteCount] - 从start开始删除的大小信息的数量。<br/>**说明：** <br/>1.  必须是有限的非负数值，否则处理为0。<br/>2. 非整数会被截断为整数。<br
   *     />3. start + deleteCount - 1可以超过最大索引值，会删除索引值start开始之后的所有子组件的大小信息。<br/>默认值为+∞。 <br/>取值范围：[0, +∞)
   * @param { Array<number> } [childrenSize] - 要在start位置插入的所有子组件的主轴方向的大小。<br/>Array中各个数值单位：vp <br/>**说明：** <br/>1.数组中数值如
   *     果是有限的非负值，则认为是指定的大小，后续不随默认大小的变化而变化。<br/>2. 数组中数值如果不是有限的非负值，会被处理成默认大小，后续会随默认大小的变化而变化。<br/>默认值为空数组。 <br/>取值范围：
   *     [0, +∞)
   * @throws { BusinessError } 401 - Parameter error. Possible causes:
   * <br> 1. Mandatory parameters are left unspecified.
   * <br> 2. Incorrect parameters types.
   * <br> 3. Parameter verification failed.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   * @example splice(1, 0, [100]), Insert a child after first child, the child's main size is 100vp.
   * splice(1, 1), Delete the second child.
   * splice(1, 2, [100, 100]), Change the main size of the second and third children to 100vp.
   */
  splice(start: number, deleteCount?: number, childrenSize?: Array<number>): void;

  /**
   * 修改指定索引值对应的子组件的主轴方向的大小信息。
   *
   * @param { number } index - 从0开始计算的索引值，表示要开始修改子组件在主轴方向大小信息的位置。<br/>**说明：** <br/>1. 必须是有限的非负数值，否则抛出异常。<br/>2. 非整数会被截断为
   *     整数。<br/>3. 超过最大索引值不生效。 <br/>取值范围：[0, +∞)
   * @param { number } childSize - 要更新成的大小。<br/>单位：vp <br/>**说明：** <br/>1.数值如果是有限的非负值，则认为是指定的大小，后续不随默认大小的变化而变化。<br/>2. 数
   *     值如果不是有限的非负值，会被处理成默认大小，后续会随默认大小的变化而变化。  <br/>取值范围：[0, +∞)
   * @throws { BusinessError } 401 - Parameter error. Possible causes:
   * <br> 1. Mandatory parameters are left unspecified.
   * <br> 2. Incorrect parameters types.
   * <br> 3. Parameter verification failed.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  update(index: number, childSize: number): void;
}

/**
 * List/Grid组件编辑模式选项属性参数对象。
 *
 * @interface EditModeOptions
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 23 dynamic
 */
declare interface EditModeOptions {

  /**
   * 定义当项目被长按上下文菜单时，是否在网格或列表中收集选定项目。
   *
   * @type { ?boolean }
   * @default false
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  enableGatherSelectedItemsAnimation?: boolean;

  /**
   * 调用以返回是否显示数字脚本或在上下文菜单预览的角标上显示的数字。如果未设置，将使用显示范围内的选定项的数量作为角标。
   * 返回false表示不显示角标。
   * 返回true表示使用显示范围内的选定项的数量。
   * 返回一个数字以包括显示范围之外的选定项。
   *
   * @type { ?OnGetPreviewBadgeCallback } onGetPreviewBadge
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  onGetPreviewBadge?: OnGetPreviewBadgeCallback;

  /**
   * 使用默认的多选样式。
   * {@code true}表示进入多选状态后为GridItem或ListItem显示复选框。
   * {@code false}表示进入多选状态后没有默认样式。
   *
   * @type { ?boolean }
   * @default true
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  useDefaultMultiSelectStyle?: boolean;

  /**
   * 启用双指滑动多选。
   * {@code true}表示双指滑动可以进入编辑模式，进行多选操作。
   * {@code false}表示两指滑动不支持多指滑动。
   *
   * @type { ?boolean }
   * @default true
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  enableTwoFingerMultiSelect?: boolean;
}

/**
 * 背景亮度选项。
 * 
 * > **说明：**
 * >
 * > 对于组件背景内容，每个像素自身的亮度（灰阶值）的计算公式为：
 * >
 * > `Y = （0.299R + 0.587G + 0.114B）/ 255.0`（R、G、B分别表示像素红色、绿色和蓝色通道的值，Y表示灰阶值），通过上述公式将像素点的灰阶值归一化至0~1的范围。
 * >
 * > 亮度提升计算公式为：`ΔY = -rate*Y + lightUpDegree`。例如，当rate=0.5，lightUpDegree=0.5时，灰阶值0.2的像素亮度增加值为`-0.5*0.2 + 0.5 = 0.4`，灰阶值1
 * > 的像素亮度增加值为`-0.5*1 + 0.5 = 0`。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice
 * @since 12 dynamic
 */
declare interface BackgroundBrightnessOptions {

  /**
   * 亮度变化速率，越大则提亮程度下降越快。若rate为0，则lightUpDegree将不生效，即不会产生任何提亮效果。
   * 
   * 默认值：0.0 
   * 
   * 取值范围：[0.0, +∞)
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  rate: number;

  /**
   * 提亮程度，越大则亮度提升越明显。
   * 
   * **说明：**
   * 
   * 当rate为0时，lightUpDegree不生效。
   * 
   * 默认值：0.0 
   * 
   * 取值范围：[-1.0, 1.0]
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  lightUpDegree: number;
}

/**
 * 通过设置光源和被照亮的类型实现点光源照亮周围组件的UI效果。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @systemapi
 * @stagemodelonly
 * @since 11 dynamic
 */
declare interface PointLightStyle {

  /**
   * 设置光源属性，光源会影响到周围标记为可以被照亮的组件，并在组件上产生光效。
   *
   * 默认值：无光源
   *
   * @default undefined
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 11 dynamic
   */
  lightSource?: LightSource;

  /**
   * 设置当前组件是否可以被光源照亮，以及被照亮的类型。
   *
   * 默认值：IlluminatedType.NONE
   *
   * @default IlluminatedType.NONE
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 11 dynamic
   */
  illuminated?: IlluminatedType;

  /**
   * 设置组件的发光强度，取值范围为[0, 1]，超出取值范围时会转换为默认值。
   *
   * 默认值：0
   *
   * @default 0
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 11 dynamic
   */
  bloom?: number;
}

/**
 * 一个组件支持添加1个光源。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @systemapi
 * @stagemodelonly
 * @since 11 dynamic
 */
declare interface LightSource {

  /**
   * 光源相对于当前组件的X坐标。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 11 dynamic
   */
  positionX: Dimension;

  /**
   * 光源相对于当前组件的Y坐标。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 11 dynamic
   */
  positionY: Dimension;

  /**
   * 光源高度。光源越高，照射范围越大。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 11 dynamic
   */
  positionZ: Dimension;

  /**
   * 光源强度，建议取值范围0-1。当光源强度为0时，光源不发光。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 11 dynamic
   */
  intensity: number;

  /**
   * 光源颜色。
   *
   * 默认值：Color.White
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 12 dynamic
   */
  color?: ResourceColor;
}

/**
 * `wrapBuilder`用于封装全局[@Builder]{@link Builder}，可以将全局`@Builder`函数作为参数传递，实现按引用传递和动态调用，提升代码复用性。
 * 开发指南见：[wrapBuilder：封装全局@Builder](docroot://ui/state-management/arkts-wrapBuilder.md)。
 *
 * @param { function } builder - `@Builder`装饰的全局函数，传入后将被封装为`WrappedBuilder`对象。该函数必须是无返回值（`void`）的函数，其参数列表`...args`的类型和顺序
 *     由泛型`Args`定义。当需要在组件间按引用传递或复用某个全局`@Builder`函数时传入此参数。
 * @returns { WrappedBuilder<Args> } `WrappedBuilder<Args>`的实例，用于在组件之间复用或传递全局`@Builder`函数。该实例封装了指定的全局`@Builder`函数，可通过其
 *     `builder`属性调用被封装的构建函数，便于在组件间作为参数传递或赋值给变量。
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare function wrapBuilder<Args extends Object[]>(builder: (...args: Args) => void): WrappedBuilder<Args>;

/**
 * `BuilderCallback`是全局`@Builder`函数的类型别名，作为`mutableBuilder`函数的入参类型，用于指定待封装的全局`@Builder`函数。
 *
 * @param { Args } args - 全局`@Builder`函数的入参。`...args`采用剩余参数语法，允许传入任意数量的参数，`Args`表示这些参数的类型列表。不传入参数时，传入的参数列表为空，
 *     `@Builder`函数以无参形式调用。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 22 dynamiconly
 */
declare type BuilderCallback<Args extends Object[] = any[]> = (...args: Args) => void;

/**
 * 使用`mutableBuilder`封装全局[\@Builder]{@link Builder}，以支持在运行时根据不同条件动态切换全局`@Builder`内容（如根据状态切换不同的UI构建逻辑）。
 * 开发指南参考：[mutableBuilder：实现全局@Builder动态更新](docroot://ui/state-management/arkts-mutableBuilder.md)。
 *
 * `mutableBuilder`是一个泛型函数，它返回一个`MutableBuilder`对象，只接受一个全局的`@Builder`函数作为其参数。
 *
 * `mutableBuilder`函数返回的[MutableBuilder]{@link MutableBuilder}对象，其`builder`属性方法只能在自定义组件的`build`函数或`@Builder`装饰的函数内部被调用。
 *
 * @param { BuilderCallback } builder - `@Builder`装饰的全局函数，作为`mutableBuilder`封装的目标构建函数。该函数需符合`BuilderCallback`类型，
 *     即`(...args: Args) => void`，是一个无返回值的函数，其参数列表`...args`的类型由泛型`Args`指定。
 * @returns { MutableBuilder<Args> } `MutableBuilder<Args>`的实例，用于封装全局`@Builder`函数，并支持在运行时动态切换构建逻辑。该实例持有对
 *     全局`@Builder`函数的引用，可通过其`builder`属性调用被封装的构建函数，或通过重新赋值`mutableBuilder`函数返回的新实例动态切换构建逻辑。
 *     其`builder`属性方法只能在自定义组件的`build`函数或`@Builder`装饰的函数内部被调用。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 22 dynamiconly
 */
declare function mutableBuilder<Args extends Object[]>(builder: BuilderCallback): MutableBuilder<Args>;

/**
 * `WrappedBuilder`是`@Builder`函数的包装类，用于封装全局`@Builder`函数及其参数，实现按引用传递和动态调用。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare class WrappedBuilder<Args extends Object[]> {
  /**
   * `@Builder`装饰的全局函数，用于生成对应的自定义构建内容。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  builder: (...args: Args) => void;

  /**
   * `WrappedBuilder`的构造函数。
   *
   * @param { function } builder - `@Builder`装饰的全局函数，作为构造参数用于初始化`WrappedBuilder`实例。函数参数`args`为该`@Builder`函数所需的参数列表。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  constructor(builder: (...args: Args) => void);
}

/**
 * `MutableBuilder`继承自[WrappedBuilder]{@link WrappedBuilder}，用于封装
 * [全局`@Builder`](docroot://ui/state-management/arkts-builder.md#全局自定义构建函数)，并支持在运行时切换构建函数。需要根据状态或条件动态替换全局`@Builder`内容时，建
 * 议使用[mutableBuilder](docroot://ui/state-management/arkts-mutableBuilder.md)函数创建`MutableBuilder`对象。其`builder`属性方法只能在自定义
 * 组件的`build`函数或`@Builder`装饰的函数内部被调用。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 22 dynamiconly
 */
declare class MutableBuilder<Args extends Object[]> extends WrappedBuilder<Args> {}

/**
 * 动画选项设置。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare interface KeyframeAnimateParam {
  /**
   * 动画的整体延迟时间，单位为ms（毫秒），默认不延迟播放。
   * 
   * 默认值：0
   * 
   * 取值范围：(-∞, +∞)
   * 
   * **说明：** 
   * 
   *  delay>=0为延迟播放，delay<0表示提前播放。设置浮点型的值时，截断取整。例如，设置值为200.5，按照200处理。对于delay<0的情况：当delay绝对值小于实际动画时长时，动画起始帧将直接跳至delay绝对值对
   * 应时刻的状态；当delay的绝对值大于等于实际动画时长，动画将在开始后第一帧直接运动到终点状态。其中实际动画时长等于单次动画时长乘以动画播放次数。
   *
   * @default 0
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  delay?: number;

  /**
   * 动画播放次数。默认播放一次，设置为-1时表示无限次播放，此时onFinish回调不会被触发。设置为0时表示无动画效果。设置大于1时，每次迭代从动画起始状态重新执行完整的关键帧序列。
   * 
   * 默认值：1
   * 
   * 取值范围：[-1, +∞)
   * 
   * **说明：**
   * 
   * - 设置浮点型类型的值时，截断取整。例如，设置值为1.2，按照1处理。
   * - 设置小于-1的值时按-1处理，即无限次播放。
   * - iterations的取值影响delay<0时的动画行为，具体参见delay参数说明。
   *
   * @default 1
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  iterations?: number;

  /**
   * 动画播放完成回调。当keyframe动画所有次数播放完成后调用。当iterations设置为0时，无动画效果，不触发该回调；当iterations设置为-1（无限播放）时，动画不会播放完成，不触发该回调。在系统设置的开发者选项中关
   * 闭过渡动画，或UIAbility从前台切换至后台时会立即结束仍在播放中的有限循环keyframe动画，触发播放完成回调。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  onFinish?: () => void;

  /**
   * 设置动画的期望帧率范围。
   * 
   * 默认值：{min:0, max:0, expected:0}，即跟随应用帧率。
   * 
   * **说明：** 
   * 
   * 开发者通过设置有效的期望帧率后，系统会收集设置的请求帧率，进行综合评估和调度，在渲染管线上进行帧率调节，尽量满足开发者的期望帧率。开发者设置的期望帧率值不能代表最终实际效果，会受限于系统能力和屏幕刷新率。
   *
   * @default { min: 0, expected: 0, max: 0 }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamic
   */
  expectedFrameRateRange?: ExpectedFrameRateRange;
}

/**
 * 设置关键帧选项。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare interface KeyframeState {
  /**
   * 该段关键帧动画的持续时间，单位为毫秒。
   * 
   * 取值范围：[0, +∞)
   * 
   * **说明：**
   * 
   * - 设置小于0的值时按0处理。
   * 
   * - 设置浮点型的值时，向下取整。例如，设置值为1.2，按照1处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  duration: number;

  /**
   * 该关键帧使用的动画曲线。
   * 
   * 推荐以Curve或ICurve形式指定。
   * 
   * 当类型为string时，为动画插值曲线，取值参考
   * [AnimateParam]{@link AnimateParam}的curve参数，有效取值为“
   * linear”、“ease”、“ease-in”、“ease-out”、“ease-in-out”、“fast-out-slow-in”、“linear-out-slow-in”、“fast-out-linear-in”、“
   * friction”、“extreme-deceleration”、“rhythm”、“sharp”、“smooth”，以及“cubic-bezier(x1,y1,x2,y2)”、“steps(number,step-
   * position)”格式字符串，不支持“springMotion”、“responsiveSpringMotion”、“interpolatingSpring”。
   * 
   * 默认值：Curve.EaseInOut
   * 
   * **说明：**
   * 
   * 由于[springMotion]{@link @ohos.curves:curves.springMotion}、
   * [responsiveSpringMotion]{@link @ohos.curves:curves.responsiveSpringMotion}、
   * [interpolatingSpring]{@link @ohos.curves:curves.interpolatingSpring}曲线时长不生效，故不支持这三种曲线。设置不支持的曲线时，使用默认曲线
   * Curve.EaseInOut。
   *
   * @default Curve.EaseInOut
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  curve?: Curve | string | ICurve;

  /**
   * 指定在该关键帧时刻状态的闭包函数，即在该关键帧时刻要达到的状态。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  event: () => void;
}

/**
 * 定义基础的回调函数。
 *
 * @typedef Callback<T, V = void>
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface Callback<T, V = void> {

  /**
   * 定义回调函数的信息。
   *
   * @param { T } data - 将会在回调函数中被使用的数据
   * @returns { V } - 返回回调函数的结果。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  (data: T): V;
}

/**
 * 悬浮事件的回调类型。
 *
 * @param { boolean } isHover - 是否处于悬浮状态，true 表示处于悬浮状态，false 表示不处于悬浮状态。
 * @param { HoverEvent } event - 鼠标或手写笔悬浮事件对象，用于提供悬浮位置坐标等事件信息。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare type HoverCallback = (isHover: boolean, event: HoverEvent) => void;

/**
 * 提供开启无障碍模式后的无障碍悬浮回调事件类型。
 *
 * @typedef { function } AccessibilityCallback
 * @param { boolean } isHover - 表示开启无障碍模式后，手指在组件上触发由Touch事件转换成的无障碍悬浮事件，手指进入时为true，退出时为false。
 * @param { AccessibilityHoverEvent } event - 无障碍悬浮事件对象，用于获取触发无障碍悬浮事件时的详细信息，包括无障碍悬浮动作类型（type）、手指相对于组件/窗口/屏幕的坐标（x、y、
 *         windowX、windowY、displayX、displayY、globalDisplayX、globalDisplayY）等属性。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare type AccessibilityCallback = (isHover: boolean, event: AccessibilityHoverEvent) => void;

/**
 * 提供开启朗读类辅助应用后未能被无障碍悬浮响应的触摸事件回调类型。
 *
 * @typedef { function } AccessibilityTransparentCallback
 * @param { TouchEvent } event - 原始Touch事件对象，用于获取无法被无障碍悬浮识别为可聚焦组件的触摸事件的详细信息，包括触摸点坐标、触摸类型等属性。
 *         <br>**说明：** TouchEvent对象的触摸事件类型TouchType为四种无障碍悬浮事件类型中的一种，分别为HOVER_ENTER、HOVER_MOVE、HOVER_EXIT和HOVER_CANCEL。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 20 dynamic
 */
declare type AccessibilityTransparentCallback = (event: TouchEvent) => void;

/**
 * 关于可见区域变化相关的参数。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface VisibleAreaEventOptions {

  /**
   * 阈值数组。其中，每个阈值代表组件可见面积（即组件在屏幕显示区的面积，只计算父组件内的面积，超出父组件部分不会计算）与组件自身面积的比值。每个阈值的取值范围为[0.0, 1.0]，如果开发者设置的阈值小于0.0，则实际取值为0.0；
   * 如果设置的阈值大于1.0，则实际取值为1.0。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  ratios: Array<number>;

  /**
   * 定义了开发者期望的计算间隔，单位为ms。当该字段小于100或为NaN时，默认取值为100；当该字段大于2^31-1时，默认取值为2^31-1。
   * 
   * 默认值：1000
   *
   * @default 1000
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  expectedUpdateInterval?: number;

  /**
   * 设置可见区域计算模式。
   * 
   * 当measureFromViewport设置为true时，系统在计算该组件的可见区域时，会考虑父组件的[clip]{@link CommonMethod#clip(value: boolean)} 属性设置。如果父组件的
   * [clip]{@link CommonMethod#clip(value: boolean)}为false，则认为其内的子组件可以超出其区域进行显示，因此超出父组件的区域也将被视为可见区域纳入计算；如果父组件的
   * [clip]{@link CommonMethod#clip(value: boolean)}设置为true，则组件超出父组件的区域会被裁剪，无法显示，因此会被视为不可见区域进行计算。而当measureFromViewport设置
   * 为false时，则不考虑[clip]{@link CommonMethod#clip(value: boolean)}的影响，直接将组件超出父组件的部分视为不可见区域。
   * 
   * 默认值：false 
   * 
   * measureFromViewport设置为true时，祖先节点设置[scale]{@link CommonMethod#scale(value: ScaleOptions)}属性，组件可见比例会被正确计算。
   *
   * @default false
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 22 dynamic
   */
  measureFromViewport?: boolean;
}

/**
 * 组件可见区域变化事件的回调类型。
 *
 * @param { boolean } isVisible - 视组件的可见面积与自身面积的比值与上一次回调相比的情况而定，比值变大为true，比值变小为false。 [since 12 - 12]
 * @param { number } currentRatio - 触发回调时，组件可见面积与自身面积的比值，取值范围为[0.0, 1.0]。
 * @param { boolean } isExpanding - 视组件的可见面积与自身面积的比值与上一次回调相比的情况而定，比值变大为true，比值变小为false。 [since 13]
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare type VisibleAreaChangeCallback = (isExpanding: boolean, currentRatio: number) => void;

/**
 * 用于设置组件基础事件回调，覆盖点击、触摸、显示/消失、按键、焦点、悬浮、鼠标、组件区域变化和可见区域变化等事件；方法入参为undefined时，重置对应的事件回调，适用于集中配置和清理组件基础事件处理逻辑的场景。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface UICommonEvent {

  /**
   * 设置[点击事件]{@link CommonMethod#onClick(event: (event: ClickEvent) => void)}的回调。当callback为undefined时，重置点击事件的回调。
   *
   * @param { Callback<ClickEvent> | undefined } callback - 点击事件的回调函数，签名为 (event: ClickEvent) => void，用于在组件触发点击事件时接收点击事件对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  setOnClick(callback: Callback<ClickEvent> | undefined): void;

  /**
   * 设置[触摸事件]{@link CommonMethod#onTouch(event: (event: TouchEvent) => void)}的回调。当callback为undefined时，重置触摸事件的回调。
   *
   * @param { Callback<TouchEvent> | undefined } callback - 触摸事件的回调函数，签名为 (event: TouchEvent) => void，用于在组件触发触摸事件时接收触摸事件对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  setOnTouch(callback: Callback<TouchEvent> | undefined): void;

  /**
   * 设置[onAppear]{@link CommonMethod#onAppear}挂载显示事件的回调。当callback为undefined时，重置挂载显示事件的回调。
   *
   * @param { Callback<void> | undefined } callback - 挂载显示事件的回调函数，签名为 () => void，用于组件挂载显示时触发。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  setOnAppear(callback: Callback<void> | undefined): void;

  /**
   * 设置[onDisappear]{@link CommonMethod#onDisAppear}卸载消失事件的回调。当callback为undefined时，重置卸载消失事件的回调。
   *
   * @param { Callback<void> | undefined } callback - 卸载消失事件的回调函数，签名为 () => void，用于组件卸载消失时触发。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  setOnDisappear(callback: Callback<void> | undefined): void;

  /**
   * 设置[按键事件]{@link CommonMethod}的回调。当callback为undefined时，重置按键事件的回调。
   *
   * @param { Callback<KeyEvent> | undefined } callback - 按键事件的回调函数，签名为 (event: KeyEvent) => void，用于在组件触发按键事件时接收按键事件对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  setOnKeyEvent(callback: Callback<KeyEvent> | undefined): void;

  /**
   * 设置[onFocus]{@link CommonMethod#onFocus}获焦事件的回调。当callback为undefined时，重置获焦事件的回调。
   *
   * @param { Callback<void> | undefined } callback - 获焦事件的回调函数，签名为 () => void，用于组件获得焦点时触发。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  setOnFocus(callback: Callback<void> | undefined): void;

  /**
   * 设置[onBlur]{@link CommonMethod#onBlur}失焦事件的回调。当callback为undefined时，重置失焦事件的回调。
   *
   * @param { Callback<void> | undefined } callback - 失焦事件的回调函数，签名为 () => void，用于组件失去焦点时触发。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  setOnBlur(callback: Callback<void> | undefined): void;

  /**
   * 设置[onHover]{@link CommonMethod#onHover}悬浮事件的回调。当callback为undefined时，重置悬浮事件的回调。
   *
   * @param { HoverCallback | undefined } callback - 悬浮事件的回调函数，签名为 (isHover: boolean, event: HoverEvent) => void，用于组件进入或退出悬浮状态时接收悬浮状态和事件对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  setOnHover(callback: HoverCallback | undefined): void;

  /**
   * 设置[onMouse]{@link CommonMethod#onMouse}鼠标事件的回调。当callback为undefined时，重置鼠标事件的回调。
   *
   * @param { Callback<MouseEvent> | undefined } callback - 鼠标事件的回调函数，签名为 (event: MouseEvent) => void，用于在组件触发鼠标事件时接收鼠标事件对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  setOnMouse(callback: Callback<MouseEvent> | undefined): void;

  /**
   * 设置[onSizeChange]{@link CommonMethod#onSizeChange}组件区域变化事件的回调。当callback为undefined时，重置组件区域变化事件的回调。
   *
   * @param { SizeChangeCallback | undefined } callback - 组件区域变化事件的回调函数，签名为 (oldValue: SizeOptions, newValue: SizeOptions) => void，用于在组件区域尺寸发生变化时接收变化前后的尺寸信息。其中 oldValue 表示变化前的尺寸信息，newValue 表示变化后的尺寸信息。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  setOnSizeChange(callback: SizeChangeCallback | undefined): void;

  /**
   * 设置限制回调间隔的[onVisibleAreaChange]{@link CommonMethod#onVisibleAreaChange}可见区域变化事件的回调。当event为undefined时，重置可见区域变化事件的回调。
   *
   * @param { VisibleAreaEventOptions } options - 可见区域变化事件的配置参数，用于设置可见面积比例阈值和期望更新间隔；当前接口的可见区域回调阈值默认包含0，当组件可见面积与自身面积的比值接近实际生效的阈值时触发 event 回调。
   * @param { VisibleAreaChangeCallback | undefined } event - 可见区域变化事件的回调函数，签名为 (isExpanding: boolean, currentRatio: number) => void。当组件可见面积与自身面积的比值接近options中设置的阈值时触发该回调，其中 isExpanding 表示可见区域比例是否正在增大，currentRatio 表示当前可见面积与组件自身面积的比值。为undefined时，重置可见区域变化事件的回调。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  setOnVisibleAreaApproximateChange(options: VisibleAreaEventOptions, event: VisibleAreaChangeCallback | undefined): void;
}

/**
 * 用于设置滚动事件回调。
 *
 * @extends UICommonEvent
 * @interface UIScrollableCommonEvent
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 19 dynamic
 */
declare interface UIScrollableCommonEvent extends UICommonEvent {

  /**
   * 设置[onReachStart]{@link UIScrollableCommonEvent#onReachStart}事件的回调。
   *
   * 方法入参为undefined时，会重置事件回调。
   *
   * @param { Callback<void> | undefined } callback - onReachStart事件的回调函数。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamic
   */
  setOnReachStart(callback: Callback<void> | undefined): void;

  /**
   * 设置[onReachEnd]{@link UIScrollableCommonEvent#onReachEnd}事件的回调。
   *
   * 方法入参为undefined时，会重置事件回调。
   *
   * @param { Callback<void> | undefined } callback - onReachEnd事件的回调函数。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamic
   */
  setOnReachEnd(callback: Callback<void> | undefined): void;

  /**
   * 设置[onScrollStart]{@link UIScrollableCommonEvent#onScrollStart}事件的回调。
   *
   * 方法入参为undefined时，会重置事件回调。
   *
   * @param { Callback<void> | undefined } callback - onScrollStart事件的回调函数。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamic
   */
  setOnScrollStart(callback: Callback<void> | undefined): void;

  /**
   * 设置[onScrollStop]{@link UIScrollableCommonEvent#onScrollStop}事件的回调。
   *
   * 方法入参为undefined时，会重置事件回调。
   *
   * @param { Callback<void> | undefined } callback - onScrollStop事件的回调函数。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamic
   */
  setOnScrollStop(callback: Callback<void> | undefined): void;

  /**
   * 设置[onScrollFrameBegin]{@link ScrollAttribute#onScrollFrameBegin}事件的回调。
   *
   * 方法入参为undefined时，会重置事件回调。
   *
   * @param { OnScrollFrameBeginCallback | undefined } callback - onScrollFrameBegin事件的回调函数。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamic
   */
  setOnScrollFrameBegin(callback: OnScrollFrameBeginCallback | undefined): void;
}

/**
 * 用于设置组件绑定的手势，支持为组件动态添加普通手势或并行手势，并可按手势标志移除或清除已绑定的手势，适用于运行时调整组件手势交互的场景。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface UIGestureEvent {

  /**
   * 添加手势。与addParallelGesture相比，addGesture用于为组件添加普通手势；当需要绑定可与子组件手势同时触发的手势时，建议使用addParallelGesture。
   *
   * @param { GestureHandler<T> } gesture - 要添加到当前组件的手势处理器对象，用于定义绑定到当前组件的普通手势行为。
   * @param { GesturePriority } priority - 绑定手势的优先级。GesturePriority.NORMAL表示普通优先级，适用于按默认手势识别顺序处理的场景；GesturePriority.PRIORITY表示高优先级，适用于需要当前组件手势优先识别的场景。不传入时默认值为GesturePriority.NORMAL。
   * @param { GestureMask } mask - 事件响应设置。GestureMask.Normal表示按默认事件响应策略处理，适用于当前组件手势按默认规则响应的场景；GestureMask.IgnoreInternal表示忽略内部或子组件手势响应，适用于需要避免子组件手势参与响应的场景。不传入时默认值为GestureMask.Normal。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  addGesture<T>(gesture: GestureHandler<T>, priority?: GesturePriority, mask?: GestureMask): void;

  /**
   * 绑定可与子组件手势同时触发的手势。
   *
   * @param { GestureHandler<T> } gesture - 要绑定到当前组件的手势处理器对象，用于定义可与子组件手势同时触发的手势行为。
   * @param { GestureMask } mask - 是否屏蔽子组件手势。GestureMask.Normal表示不屏蔽子组件的手势，按照默认手势识别顺序进行识别；GestureMask.IgnoreInternal表示屏蔽子组件的手势，包括子组件上系统内置的手势，适用于绑定并行手势时需要避免子组件手势参与识别的场景。不传入时默认值为GestureMask.Normal。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  addParallelGesture<T>(gesture: GestureHandler<T>, mask?: GestureMask): void;

  /**
   * 移除该组件上通过modifier绑定且设置了指定标志的手势，适用于组件交互模式切换或业务状态变化时取消某个已标记手势的场景。
   *
   * @param { string } tag - 要移除的手势处理器标志，用于匹配并移除当前组件上通过 modifier 绑定且设置了该标志的手势。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  removeGestureByTag(tag: string): void;

  /**
   * 清除该组件上通过modifier绑定的所有手势，适用于组件交互模式切换或需要禁用全部动态手势的场景。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  clearGestures(): void;
}

/**
 * GestureModifier用于封装组件手势的动态设置逻辑。开发者需自定义class实现GestureModifier接口，并在applyGesture中根据需要设置或切换组件绑定的手势。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface GestureModifier {

  /**
   * 手势应用函数，适用于需要根据组件状态或用户操作动态切换手势绑定的场景。
   *
   * 开发者可根据需要自定义实现该方法，通过调用UIGestureEvent的[addGesture()]{@link UIGestureEvent#addGesture}方法对组件设置需要绑定的手势，支持使用if/else语法进行动态设置。若在当次手势操作过程中触发了组件上的手势动态切换，该切换效果在当次手势结束（所有手指抬起）后的下一次手势操作中生效。
   *
   * @param { UIGestureEvent } event - 手势事件对象，用于设置组件需要绑定的手势。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  applyGesture(event: UIGestureEvent): void;
}

/**
 * setTextSelection选中文字时的配置。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface SelectionOptions {
  /**
   * 菜单弹出的策略。默认值：MenuPolicy.DEFAULT。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  menuPolicy?: MenuPolicy;
}

/**
 * 设置按键对应的走焦目的组件，缺省则遵循默认走焦规则。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 18 dynamic
 */
declare interface FocusMovement {

  /**
   * 通过tab键走焦到组件的id。
   * 
   * 默认值为重置forward为空。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  forward?: string;

  /**
   * 通过shift+tab键走焦到组件的id。
   * 
   * 默认值为重置backward为空。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  backward?: string;

  /**
   * 通过方向键上键走焦到组件的id。
   * 
   * 默认值为重置up为空。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  up?: string;

  /**
   * 通过方向键下键走焦到组件的id。
   * 
   * 默认值为重置down为空。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  down?: string;

  /**
   * 通过方向键左键走焦到组件的id。
   * 
   * 默认值为重置left为空。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  left?: string;

  /**
   * 通过方向键右键走焦到组件的id。
   * 
   * 默认值为重置right为空。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  right?: string;
}

/**
 * 气泡避让键盘时，避让模式的枚举类型。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare enum KeyboardAvoidMode {

  /**
   * 默认避让软键盘并在到达极限高度之后进行高度压缩。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  DEFAULT = 0,

  /**
   * 不避让软键盘。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  NONE = 1
}

/**
 * 悬停态显示区域类型。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 14 dynamic
 */
declare enum HoverModeAreaType {

  /**
   * 上半屏。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 14 dynamic
   */
  TOP_SCREEN = 0,

  /**
   * 下半屏。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 14 dynamic
   */
  BOTTOM_SCREEN = 1
}

/**
 * 日期区间，用于描述起止日期区间。
 *
 * @interface DateRange
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 19 dynamic
 */
declare interface DateRange {

  /**
   * 设置日期区间的开始日期，应不晚于结束日期。不传入、日期格式错误、日期超出系统支持范围或start晚于end时，该日期区间无效。
   *
   * @type { ?Date }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamic
   */
  start?: Date;

  /**
   * 设置日期区间的结束日期。不传入、日期格式错误、日期超出系统支持范围或end早于start时，该日期区间无效。
   *
   * @type { ?Date }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamic
   */
  end?: Date;
}

/**
 * 输入事件拦截结果接口，用于监听器回调[InputEventListener](#inputeventlistener)返回是否阻止事件传递的决策。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare interface InputEventInterceptResult {

  /**
   * 输入事件拦截动作。
   * 
   * CONTINUE：允许事件继续传递到UI框架。
   * 
   * BLOCK：阻止事件传递到UI框架。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  action: InputEventInterceptAction;
}

/**
 * 输入事件监听器标识对象。
 *
 * 此对象由系统创建并返回，作为监听器的唯一标识。
 *
 * > **说明：**
 * >
 * > - 对象为空对象，不包含任何可访问的成员。
 * > - 开发者无法主动构造此对象，只能通过[addLocalInputEventMonitor()]{@link @ohos.arkui.UIContext:UIContext#addLocalInputEventMonitor}接口注册获取。
 * > - 用于后续调用[removeLocalInputEventMonitor()]{@link @ohos.arkui.UIContext:UIContext#removeLocalInputEventMonitor}解除注册时验证身份。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare interface InputEventMonitor {}

/**
 * 原始输入事件包装器类。
 *
 * 提供统一的接口来访问不同类型的输入事件，确保类型安全和向后兼容性。
 *
 * 此类封装了原始的MouseEvent、TouchEvent或KeyEvent对象，并通过类型安全的方法访问。
 *
 * 此类为抽象类，开发者无法自行创建实例。系统会在触发输入事件监听器时自动创建实例，并将实例传递给回调函数。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare abstract class RawInputEventWrapper {

  /**
   * 判断是否为鼠标事件。
   *
   * @returns { boolean } 判断是否为鼠标事件，如果是鼠标事件则返回true，否则返回false。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  isMouseEvent(): boolean;

  /**
   * 判断是否为触摸事件。
   *
   * @returns { boolean } 判断是否为触摸事件，如果是触摸事件则返回true，否则返回false。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  isTouchEvent(): boolean;

  /**
   * 判断是否为按键事件。
   *
   * @returns { boolean } 判断是否为按键事件，如果是按键事件则返回true，否则返回false。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  isKeyEvent(): boolean;

  /**
   * 获取鼠标事件。
   *
   * @returns { MouseEvent | null } 获取鼠标事件，如果是鼠标事件则返回事件对象，否则返回null。由于监听器在事件分发给具体组件之前执行，返回的MouseEvent中触发对象target、相对于组件的坐标x和y等字段无法提供有效值。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  asMouseEvent(): MouseEvent | null;

  /**
   * 获取触摸事件。
   *
   * @returns { TouchEvent | null } 获取触摸事件，如果是触摸事件则返回事件对象，否则返回null。由于监听器在事件分发给具体组件之前执行，返回的TouchEvent中getCurrentLocalPosition、stopPropagation、preventDefault和getHistoricalPoints等方法无法提供有效值。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  asTouchEvent(): TouchEvent | null;

  /**
   * 获取按键事件。
   *
   * @returns { KeyEvent | null } 获取按键事件，如果是按键事件则返回事件对象，否则返回null。由于监听器在事件分发给具体组件之前执行，返回的KeyEvent中metaKey属性和getModifierKeyState方法无法提供有效值。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  asKeyEvent(): KeyEvent | null;
}

/**
 * 输入事件监听器回调函数类型。
 *
 * > **说明：**
 * >
 * > - RawInputEventWrapper是抽象类，开发者无法使用`new`运算符创建实例。
 * > - 系统会在事件触发时自动创建实例并通过此参数传递给回调函数。
 * > - 当前回调参数event仅会封装以下原始输入事件类型：[MouseEvent]{@link MouseEvent}、[TouchEvent]{@link TouchEvent}、[KeyEvent]{@link KeyEvent}。开发者可通过[asMouseEvent()](#asmouseevent)、[asTouchEvent()](#astouchevent)、[asKeyEvent()](#askeyevent)获取对应事件对象。
 * > - 请勿在回调中执行耗时操作（如复杂计算或网络请求），否则可能导致应用卡顿。
 * > - 监听器在UI线程中同步执行会直接阻塞事件处理流程。建议仅执行不会阻塞UI线程的本地条件判断和简单计算。
 *
 * @param { RawInputEventWrapper } event - 输入事件包装器，系统自动创建和传递，开发者无需手动创建。
 * @returns { InputEventInterceptResult } 事件拦截结果。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare type InputEventListener = (
  event: RawInputEventWrapper
) => InputEventInterceptResult;

/**
 * 定义边缘流光效果参数。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @systemapi
 * @stagemodelonly
 * @since 26.0.0 dynamic
 */
declare interface EdgeLightParams {
  /**
   * 边缘流光位置。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   */
  position: EdgeLightPosition;

  /**
   * 沿流动方向的边缘流光的投影长度（不支持百分比，传入百分比时不生效）。
   * 
   * 取值范围：[0, +∞)
   * 
   * 单位：vp
   * 
   * **说明：**
   * 
   * length为0时，无边缘流光投影效果。
   * 
   * 设置小于0的值时，按值为0处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   */
  length: Length;

  /**
   * 边缘流光效果的发光强度。
   * 
   * 取值范围：[0, 1]
   * 
   * 默认值：1
   * 
   * **说明：**
   * 
   * 值为0时，流光效果完全不可见。
   * 
   * 值为1时，流光效果达到最大亮度。
   * 
   * 设置大于1的值时，按值为1处理。
   * 
   * 设置小于0的值时，按值为0处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   */
  intensity?: double;

  /**
   * 边缘流光颜色。
   * 
   * 默认值：#FFFFFF，显示为白色。
   *
   * @default #FFFFFF
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   */
  color?: ResourceColor;

  /**
   * 边缘流光线条粗细（不支持百分比，传入百分比时不生效）。
   * 
   * 取值范围：[0, +∞)
   * 
   * 单位：vp
   * 
   * 默认值：0
   * 
   * **说明：**
   * 
   * thickness为0时，边缘流光线条不可见。
   * 
   * 设置小于0的值时，按值为0处理。
   *
   * @default 0vp
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   */
  thickness?: Length;
}

/**
 * 定义引力中心参数。
 * 
 * > **说明：**
 * >
 * > 此参数必须与[unionMode]{@link UnionEffectContainerAttribute#unionMode}一起使用，且unionMode须为UnionMode.GRAVITY_UNION，
 * > 同时useUnionEffect的value须为true时才生效，单独设置不生效。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @systemapi
 * @stagemodelonly
 * @since 26.0.0 dynamic
 */
declare interface GravityCenterOptions {
  /**
   * 指定当前组件是否为引力中心。
   * 
   * 设置为true表示当前组件是引力中心；设置为false表示当前组件不是引力中心。
   * 
   * 默认值：false
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   */
  gravityCenter?: boolean;

  /**
   * 定义引力中心处吸引力或排斥力的强度。
   * 
   * 仅在gravityCenter为true时生效。
   * 
   * 默认值：0
   * 
   * 负数表示排斥力，正数表示吸引力。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamic
   */
  gravityIntensity?: double;
}

/**
 * 智慧手势响应行为配置对象。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare interface SmartGestureShortcutOptions {

  /**
   * 智慧手势响应优先级。当前仅支持GestureShortcut.PRIMARY。
   * 
   * 当未显式传入该参数或参数异常时，会清空当前组件的智慧手势响应行为配置。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  action?: GestureShortcut;

  /**
   * 当前组件是否响应智慧手势。
   * 
   * true表示组件响应智慧手势，false表示组件不响应智慧手势。
   * 
   * 默认值为false。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  enabled?: boolean;

  /**
   * 组件被智慧手势操作选中后是否展示并保留选中态。
   * 
   * true表示显示选中框，false表示不显示选中框。
   * 
   * 当enabled为true时，默认值为true；当enabled为false时，默认值为false。
   *
    * @syscap SystemCapability.ArkUI.ArkUI.Full
    * @stagemodelonly
    * @atomicservice
    * @since 26.0.0 dynamic
    */
   selectable?: boolean;
}

/**
 * 定义DatePickerComponent与UIPickerComponent共用的文本样式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
declare interface PickerComponentTextStyle {
  /**
   * 字体颜色。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  color?: ResourceColor;

  /**
   * 文本样式。仅支持size与weight。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  font?: Font;

  /**
   * 文本最小字号，与maxFontSize配合使用以启用字号缩放。当minFontSize与maxFontSize同时设置时，font中的size不生效。
   * 详见TextAttribute的minFontSize。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  minFontSize?: number | ResourceStr;

  /**
   * 文本最大字号，与minFontSize配合使用以启用字号缩放。当minFontSize与maxFontSize同时设置时，font中的size不生效。详见TextAttribute的maxFontSize。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  maxFontSize?: number | ResourceStr;

  /**
   * 文本溢出处理。默认值：TextOverflow.Clip。设置overflow后每个选项仅显示一行，详见TextAttribute的textOverflow。
   *
   * @default TextOverflow.Clip
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  overflow?: TextOverflow;
}
