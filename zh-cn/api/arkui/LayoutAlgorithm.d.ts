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
 * [DynamicLayout]{@link @ohos.arkui.components.ArkDynamicLayout}组件支持的布局算法详细信息。
 * 
 * LayoutAlgorithm是动态布局容器的布局算法基础类型，提供了多种布局算法实现，包括线性布局、堆叠布局和网格布局。
 * 开发者可以根据实际场景选择合适的布局算法，也可以继承CustomLayoutAlgorithm实现自定义布局。
 *
 * @file
 * @kit ArkUI
 */

import { FrameNode, LayoutConstraint } from './FrameNode';
import { Position, LengthMetrics } from './Graphics';

/**
 * 动态布局容器[DynamicLayout]{@link @ohos.arkui.components.ArkDynamicLayout}的布局算法基础类型。
 * 
 * > **说明：**
 * >
 * > 该类型变量可以赋值具体的布局算法类对象，如[CustomLayoutAlgorithm]{@link CustomLayoutAlgorithm}类对象、
 * > [RowLayoutAlgorithm]{@link RowLayoutAlgorithm}类对象等。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 24 dynamic
 */
export interface LayoutAlgorithm {}

/**
 * 自定义布局算法类，允许开发者实现自定义的测量和布局逻辑。
 * 适用于需要精细控制子组件尺寸和位置的复杂布局场景，如瀑布流布局、不规则网格布局、动态流式布局等。
 * 通过重写onMeasure和onLayout方法，开发者可以实现内置布局算法无法覆盖的布局策略。
 * 
 * > **说明：**
 * >
 * > CustomLayoutAlgorithm类对象可以作为[DynamicLayout]{@link @ohos.arkui.components.ArkDynamicLayout}组件的入参指定布局算法。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 24 dynamic
 */
@ObservedV2
export class CustomLayoutAlgorithm implements LayoutAlgorithm {
    /**
     * 通过重写此函数，开发者可以自定义测量子组件的大小。ArkUI框架会在动态布局组件确定尺寸时，
     * 将该组件对应的[FrameNode]{@link FrameNode:FrameNode}和布局约束通过onMeasure传递给开发者。
     * 不允许在onMeasure函数中改变状态变量。
     *
     * > **说明：**
     * >
     * > - onMeasure和[onLayout]{@link LayoutAlgorithm:CustomLayoutAlgorithm#onLayout}通常需要配合使用，共同完成完整的自定义布局流程。框架先调用onMeasure测量子组件大小，
     * > 再调用onLayout设置子组件位置。
     * > - 在此函数中，开发者可以调用[FrameNode]{@link FrameNode:FrameNode}的
     * > [getChild()]{@link FrameNode:FrameNode#getChild(index: number)}方法获取子组件
     * > [FrameNode]{@link FrameNode:FrameNode}，调用[FrameNode]{@link FrameNode:FrameNode}的
     * > [measure()]{@link FrameNode:FrameNode#measure}方法测量子组件大小，
     * > 参考DynamicLayout组件[示例1（自定义布局算法实现瀑布流布局）]{@link @ohos.arkui.components.ArkDynamicLayout}。
     *
     * @param { FrameNode } self - 动态布局组件在组件树上的实体节点，用于获取子组件FrameNode并测量子组件大小。
     * @param { LayoutConstraint } constraint - 动态布局组件进行测量时使用的布局约束。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @form
     * @atomicservice
     * @since 24 dynamic
     */
    onMeasure(self: FrameNode, constraint: LayoutConstraint): void;
    /**
     * 通过重写此函数，开发者可以自定义排列子组件的位置。ArkUI框架会在动态布局组件确定位置时，
     * 将该组件对应的[FrameNode]{@link FrameNode:FrameNode}和布局位置通过onLayout传递给开发者。
     * 不允许在onLayout函数中改变状态变量。
     *
     * > **说明：**
     * >
     * > - onLayout和[onMeasure]{@link LayoutAlgorithm:CustomLayoutAlgorithm#onMeasure}通常需要配合使用，共同完成完整的自定义布局流程。框架先调用onMeasure测量子组件大小，
     * > 再调用onLayout设置子组件位置。
     * > - 在此函数中，开发者可以调用[FrameNode]{@link FrameNode:FrameNode}的
     * > [getChild()]{@link FrameNode:FrameNode#getChild(index: number)}方法获取子组件
     * > [FrameNode]{@link FrameNode:FrameNode}，调用[FrameNode]{@link FrameNode:FrameNode}的
     * > [layout()]{@link FrameNode:FrameNode#layout}方法设置子组件位置，
     * > 参考DynamicLayout组件[示例1（自定义布局算法实现瀑布流布局）]{@link @ohos.arkui.components.ArkDynamicLayout}。
     *
     * @param { FrameNode } self - 动态布局组件在组件树上的实体节点，用于获取子组件FrameNode并设置子组件位置。
     * @param { Position } position - 动态布局组件进行布局时使用的位置信息。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @form
     * @atomicservice
     * @since 24 dynamic
     */
    onLayout(self: FrameNode, position: Position): void;
}
 
/**
 * 设置垂直方向线性布局算法的间距、主轴对齐方式、交叉轴对齐方式及主轴排列方向。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 24 dynamic
 */
interface ColumnLayoutAlgorithmOptions {
    /**
     * 子组件垂直方向间距。取值范围：非负数。
     * 
     * 默认值：LengthMetrics.vp(0) 
     * 
     * 非法值：按默认值处理。
     *
     * @default LengthMetrics.vp(0)
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @form
     * @atomicservice
     * @since 24 dynamic
     */
    space?: LengthMetrics;
    /**
     * 所有子组件在水平方向上的对齐格式。
     * 
     * 默认值：HorizontalAlign.Center 
     * 
     * 非法值：按默认值处理。
     *
     * @default HorizontalAlign.Center
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @form
     * @atomicservice
     * @since 24 dynamic
     */
    alignItems?: HorizontalAlign;
    /**
     * 所有子组件在垂直方向上的对齐格式。
     * 
     * 默认值：FlexAlign.Start 
     * 
     * 非法值：按默认值处理。
     *
     * @default FlexAlign.Start
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @form
     * @atomicservice
     * @since 24 dynamic
     */
    justifyContent?: FlexAlign;
    /**
     * 子组件在垂直方向上的排列是否反转。取值为true表示子组件在垂直方向上反转排列。垂直方向不受通用属性direction影响。取值为false表示子组件在垂直方向上正序排列。
     * 
     * 默认值：false 
     * 
     * 非法值：按默认值处理。
     *
     * @default false
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @form
     * @atomicservice
     * @since 24 dynamic
     */
    isReverse?: boolean;
}
 
/**
 * 垂直方向线性布局算法类，用于实现子组件的垂直线性排列。适用于需要垂直排列子组件的场景，如纵向列表、垂直堆叠的表单项、
 * 垂直菜单等。支持设置子组件间距、水平对齐方式、垂直对齐方式和排列方向，提供类似Column组件的布局能力。
 *
 * > **说明：**
 * >
 * > ColumnLayoutAlgorithm类对象可以作为[DynamicLayout]{@link @ohos.arkui.components.ArkDynamicLayout}组件的入参指定布局
 * > 算法。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 24 dynamic
 */
@ObservedV2
export class ColumnLayoutAlgorithm implements LayoutAlgorithm {
    /**
     * 垂直方向线性布局算法类的构造函数。
     *
     * @param { ColumnLayoutAlgorithmOptions } [option] - 垂直方向线性布局算法的构造入参，设置布局算法的间距、主轴对齐方式、交叉轴对齐方式及主轴排列方向。
     *     不传入时使用各属性的默认值。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @form
     * @atomicservice
     * @since 24 dynamic
     */
    constructor(option?: ColumnLayoutAlgorithmOptions);
    /**
     * 子组件垂直方向间距。取值范围：非负数。
     * 
     * 默认值：LengthMetrics.vp(0) 
     * 
     * 非法值：按默认值处理。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @form
     * @atomicservice
     * @since 24 dynamic
     */
    @Trace public space?: LengthMetrics;
    /**
     * 所有子组件在水平方向上的对齐格式。
     * 
     * 默认值：HorizontalAlign.Center 
     * 
     * 非法值：按默认值处理。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @form
     * @atomicservice
     * @since 24 dynamic
     */
    @Trace public alignItems?: HorizontalAlign;
    /**
     * 所有子组件在垂直方向上的对齐格式。
     * 
     * 默认值：FlexAlign.Start 
     * 
     * 非法值：按默认值处理。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @form
     * @atomicservice
     * @since 24 dynamic
     */
    @Trace public justifyContent?: FlexAlign;
    /**
     * 子组件在垂直方向上的排列是否反转。取值为true表示子组件在垂直方向上反转排列。垂直方向不受通用属性direction影响。取值为false表示子组件在垂直方向上正序排列。
     * 
     * 默认值：false 
     * 
     * 非法值：按默认值处理。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @form
     * @atomicservice
     * @since 24 dynamic
     */
    @Trace public isReverse?: boolean;
}
 
/**
 * 设置水平方向线性布局算法的间距、主轴对齐方式、交叉轴对齐方式及主轴排列方向。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 24 dynamic
 */
interface RowLayoutAlgorithmOptions {
    /**
     * 子组件水平方向间距。取值范围：非负数。<br/>
     * 默认值：LengthMetrics.vp(0) <br/>
     * 非法值：按默认值处理。
     *
     * @default LengthMetrics.vp(0)
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @form
     * @atomicservice
     * @since 24 dynamic
     */
    space?: LengthMetrics;
    /**
     * 所有子组件在垂直方向上的对齐格式。<br/>
     * 默认值：VerticalAlign.Center <br/>
     * 非法值：按默认值处理。
     *
     * @default VerticalAlign.Center
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @form
     * @atomicservice
     * @since 24 dynamic
     */
    alignItems?: VerticalAlign;
    /**
     * 所有子组件在水平方向上的对齐格式。<br/>
     * 默认值：FlexAlign.Start <br/>
     * 非法值：按默认值处理。
     *
     * @default FlexAlign.Start
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @form
     * @atomicservice
     * @since 24 dynamic
     */
    justifyContent?: FlexAlign;
    /**
     * 子组件在水平方向上的排列是否反转。取值为true表示子组件在水平方向上反转排列。水平方向受通用属性
     * [direction]{@link CommonMethod#direction}影响，当[direction]{@link CommonMethod#direction}属性设置后，
     * 子组件会先根据[direction]{@link CommonMethod#direction}排列，再根据isReverse进行反转。
     * 取值为false表示子组件在水平方向上正序排列。<br/>
     * 默认值：false <br/>
     * 非法值：按默认值处理。
     *
     * @default false
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @form
     * @atomicservice
     * @since 24 dynamic
     */
    isReverse?: boolean;
}
 
/**
 * 水平方向线性布局算法类，用于实现子组件的水平线性排列。适用于需要水平排列子组件的场景，如横向列表、工具栏、标签栏、
 * 操作按钮组等。支持设置子组件间距、垂直对齐方式、水平对齐方式和排列方向，提供类似Row组件的布局能力。
 *
 * > **说明：**
 * >
 * > RowLayoutAlgorithm类对象可以作为[DynamicLayout]{@link @ohos.arkui.components.ArkDynamicLayout}组件的入参指定布局算
 * > 法。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 24 dynamic
 */
@ObservedV2
export class RowLayoutAlgorithm implements LayoutAlgorithm {
    /**
     * 水平方向线性布局算法类的构造函数。
     *
     * @param { RowLayoutAlgorithmOptions } [option] - 水平方向线性布局算法的构造入参，设置布局算法的间距、主轴对齐方式、交叉轴对齐方式及主轴排列方向。
     *     不传入时使用各属性的默认值。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @form
     * @atomicservice
     * @since 24 dynamic
     */
    constructor(option?: RowLayoutAlgorithmOptions);
    /**
     * 子组件水平方向间距。取值范围：非负数。<br/>
     * 默认值：LengthMetrics.vp(0) <br/>
     * 非法值：按默认值处理。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @form
     * @atomicservice
     * @since 24 dynamic
     */
    @Trace public space?: LengthMetrics;
    /**
     * 所有子组件在垂直方向上的对齐格式。<br/>
     * 默认值：VerticalAlign.Center <br/>
     * 非法值：按默认值处理。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @form
     * @atomicservice
     * @since 24 dynamic
     */
    @Trace public alignItems?: VerticalAlign;
    /**
     * 所有子组件在水平方向上的对齐格式。<br/>
     * 默认值：FlexAlign.Start <br/>
     * 非法值：按默认值处理。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @form
     * @atomicservice
     * @since 24 dynamic
     */
    @Trace public justifyContent?: FlexAlign;
    /**
     * 子组件在水平方向上的排列是否反转。取值为true表示子组件在水平方向上反转排列。水平方向受通用属性
     * [direction]{@link CommonMethod#direction}影响，当[direction]{@link CommonMethod#direction}属性设置后，
     * 子组件会先根据[direction]{@link CommonMethod#direction}排列，再根据isReverse进行反转。
     * 取值为false表示子组件在水平方向上正序排列。<br/>
     * 默认值：false <br/>
     * 非法值：按默认值处理。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @form
     * @atomicservice
     * @since 24 dynamic
     */
    @Trace public isReverse?: boolean;
}
 
/**
 * 设置堆叠布局算法的对齐方式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 24 dynamic
 */
interface StackLayoutAlgorithmOptions {
    /**
     * 设置子组件在堆叠布局算法中对齐格式。
     * 
     * 默认值：LocalizedAlignment.CENTER 
     * 
     * 非法值：按默认值处理。
     *
     * @default LocalizedAlignment.Center
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @form
     * @atomicservice
     * @since 24 dynamic
     */
    alignContent?: LocalizedAlignment;
}
 
/**
 * 堆叠布局算法类，用于实现子组件的堆叠排列。
 * 适用于需要子组件重叠显示的场景，如图层叠加、悬浮按钮、带背景的内容区域、卡片叠加效果等。
 * 支持设置子组件在堆叠容器中的对齐方式，提供类似Stack组件的布局能力。
 * 
 * > **说明：**
 * >
 * > StackLayoutAlgorithm类对象可以作为[DynamicLayout]{@link @ohos.arkui.components.ArkDynamicLayout}组件的
 * > 入参指定布局算法。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 24 dynamic
 */
@ObservedV2
export class StackLayoutAlgorithm implements LayoutAlgorithm {
    /**
     * 堆叠布局算法类的构造函数。
     *
     * @param { StackLayoutAlgorithmOptions } [option] - 堆叠布局算法的构造入参，设置九宫格对齐格式。不传入时使用各属性的默认值。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @form
     * @atomicservice
     * @since 24 dynamic
     */
    constructor(option?: StackLayoutAlgorithmOptions);
    /**
     * 设置子组件在堆叠布局算法中对齐格式。 
     * 
     * 默认值：LocalizedAlignment.CENTER 
     * 
     * 非法值：按默认值处理。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @form
     * @atomicservice
     * @since 24 dynamic
     */
    @Trace public alignContent?: LocalizedAlignment;
}

/**
 * 设置网格布局算法的列数模板、列间距、行间距。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 24 dynamic
 */
interface GridLayoutAlgorithmOptions {
    /**
     * 设置当前网格布局的列模板，定义列的宽度和数量。string类型需符合模板格式，例如'1fr'表示单列布局，'1fr 1fr 1fr'表示三列等宽布局，
     * '1fr 2fr'表示两列且第二列宽度是第一列的两倍。使用ItemFillPolicy时可实现自适应列数。
     * 
     * 默认值：'1fr' 
     * 
     * 非法值：按默认值处理。
     *
     * @default '1fr'
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 24 dynamic
     */
    columnsTemplate?: string | ItemFillPolicy;
    /**
     * 列与列之间的间距。取值范围：非负数。
     * 
     * 默认值：LengthMetrics.vp(0) 
     * 
     * 非法值：按默认值处理。
     *
     * @default LengthMetrics.vp(0)
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 24 dynamic
     */
    columnsGap?: LengthMetrics;
    /**
     * 行与行之间的间距。取值范围：非负数。
     * 
     * 默认值：LengthMetrics.vp(0) 
     * 
     * 非法值：按默认值处理。
     *
     * @default LengthMetrics.vp(0)
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 24 dynamic
     */
    rowsGap?: LengthMetrics;
}
 
/**
 * 网格布局算法类，用于实现子组件的网格排列。适用于需要将子组件按网格形式排列的场景，如宫格菜单、相册网格、应用列表、商品展示等。支持设置列数模板、列间距和行间距，提供类似Grid组件的布局能力。
 * 
 * > **说明：**
 * >
 * > GridLayoutAlgorithm类对象可以作为[DynamicLayout]{@link @ohos.arkui.components.ArkDynamicLayout}组件的入
 * > 参指定布局算法。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 24 dynamic
 */
@ObservedV2
export class GridLayoutAlgorithm implements LayoutAlgorithm {
    /**
     * 网格布局算法类的构造函数。
     *
     * @param { GridLayoutAlgorithmOptions } [option] - 网格布局算法的构造入参，设置网格布局的列数、列间距、行间距。不传入时使用各属性的默认值。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 24 dynamic
     */
    constructor(option?: GridLayoutAlgorithmOptions);
    /**
     * 设置当前网格布局的列模板，定义列的宽度和数量。string类型需符合模板格式，例如'1fr'表示单列布局，'1fr 1fr 1fr'表示三列等宽布局，
     * '1fr 2fr'表示两列且第二列宽度是第一列的两倍。使用ItemFillPolicy时可实现自适应列数。
     * 
     * 默认值：'1fr' 
     * 
     * 非法值：按默认值处理。
     *
     * @default '1fr'
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 24 dynamic
     */
    @Trace public columnsTemplate?: string | ItemFillPolicy;
    /**
     * 列与列之间的间距。取值范围：非负数。
     * 
     * 默认值：LengthMetrics.vp(0) 
     * 
     * 非法值：按默认值处理。
     *
     * @default LengthMetrics.vp(0)
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 24 dynamic
     */
    @Trace public columnsGap?: LengthMetrics;
    /**
     * 行与行之间的间距。取值范围：非负数。
     * 
     * 默认值：LengthMetrics.vp(0) 
     * 
     * 非法值：按默认值处理。
     *
     * @default LengthMetrics.vp(0)
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 24 dynamic
     */
    @Trace public rowsGap?: LengthMetrics;
}