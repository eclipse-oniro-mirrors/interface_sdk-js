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
 * 支持图文混排和文本交互式编辑的组件。
 *
 * @file
 * @kit ArkUI
 */
import { ShadowOptions, ClickEvent, SelectionOptions, CommonMethod, Callback, HapticFeedbackMode, RectResult, HoverEvent, PixelMap } from './common';
import { Builder, CustomBuilder, CustomBuilderT, ComponentBuilder } from './builder';
import { ResourceColor, Length, ResourceStr, Dimension, Margin, BorderRadiuses, Font, VoidCallback } from './units';
import { FontStyle, FontWeight, TextAlign, WordBreak, LineBreakStrategy, ImageSpanAlignment, ImageFit, ResponseType, CopyOptions, BarState } from './enums';
import { DecorationStyleInterface, StyledString, MutableStyledString } from './styledString';
import { Resource } from './../../../api/global/resource';
import { SymbolEffectStrategy, SymbolRenderingStrategy } from './symbolglyph';
import { DecorationStyleResult, TextRange, MenuType, TextEditControllerEx, LayoutManager, PreviewText, StyledStringController, StyledStringChangedListener, TextDataDetectorConfig, OnDidChangeCallback, EditMenuOptions, KeyboardAppearance, AccessibilitySpanOptions, TextDirection, SelectedDragPreviewStyle, TextVerticalAlign, TextChangeReason, IMEClient, ShaderStyle, StrokeJoinStyle } from './textCommon';
import { GestureEvent } from './gesture';
import { EnterKeyType, SubmitEvent } from './textInput';
import { LengthMetrics, ColorMetrics } from '../Graphics';
import { TextBackgroundStyle } from './span';
import { AttributeModifier, CommonMethod } from './common';
import { ComponentContentBase } from '../ComponentContent';
/**
 * 删除方向。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare enum RichEditorDeleteDirection {
    /**
     * 向后删除。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    BACKWARD,
    /**
     * 向前删除。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    FORWARD
}
/**
 * Span类型信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare enum RichEditorSpanType {
    /**
     * Span类型为文字。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    TEXT = 0,
    /**
     * Span类型为图像。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    IMAGE = 1,
    /**
     * Span类型为图文混合。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    MIXED = 2,
    /**
     * Span类型为自定义布局。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    BUILDER = 3,
    /**
     * 注册此类型的菜单，但未注册TEXT、IMAGE、MIXED、BUILDER菜单时，文字类型、图像类型、图文混合类型、自定义布局类型都会触发并显示此类型对应的菜单。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    DEFAULT = 4
}
/**
 * 撤销还原是否保留原样式选项。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 24 static
 */
export declare enum UndoStyle {
    /**
     * 撤销还原内容不保留原样式。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 24 static
     */
    CLEAR_STYLE = 0,
    /**
     * 撤销还原内容保留原样式。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 24 static
     */
    KEEP_STYLE = 1
}
/**
 * 菜单的响应类型。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare enum RichEditorResponseType {
    /**
     * 通过鼠标右键触发菜单弹出。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    RIGHT_CLICK = 0,
    /**
     * 通过长按触发菜单弹出。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    LONG_PRESS = 1,
    /**
     * 通过鼠标选中触发菜单弹出。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    SELECT = 2,
    /**
     * 注册此响应类型的菜单，但未注册RIGHT_CLICK、LONG_PRESS、SELECT响应类型的菜单时，通过鼠标右键、长按、鼠标选中都会触发菜单弹出。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    DEFAULT = 3
}
/**
 * Span位置信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorSpanPosition {
    /**
     * Span索引值。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    spanIndex: int;
    /**
     * Span内容在RichEditor内的起始和结束位置。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    spanRange: [
        int,
        int
    ];
}
/**
 * 文本样式信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorTextStyle {
    /**
     * 文本颜色。
     *
     * 默认值：$r('sys.color.font_primary')。当[shaderStyle]{@link RichEditorParagraphStyle}同时设置时，shaderStyle优先级高于fontColor。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    fontColor?: ResourceColor;
    /**
     * 设置字体大小，Length为number类型时，使用fp单位。number类型取值范围：(0, +∞)。设置为0或负值时，按默认值处理。字体默认大小为16fp。不支持设置百分比字符串。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    fontSize?: Length | double;
    /**
     * 字体样式。
     *
     * 默认值：FontStyle.Normal。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    fontStyle?: FontStyle;
    /**
     * 字体粗细。
     *
     * number类型取值[100,900]，取值间隔为100，默认为400，取值越大，字体越粗。超出范围时按默认值400生效。
     *
     * string类型仅支持number类型取值的字符串形式，例如"400"，以及"bold"、"bolder"、"lighter"、"regular"、"medium"分别对应FontWeight中相应的枚举值。
     *
     * 默认值：FontWeight.Normal。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    fontWeight?: int | FontWeight | string;
    /**
     * 设置字体列表，当前支持'HarmonyOS Sans'字体和[注册自定义字体]{@link @ohos.font:font}。默认字体:'HarmonyOS Sans'。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    fontFamily?: ResourceStr;
    /**
     * 设置文本装饰线的样式、颜色和粗细。
     *
     * type默认值：TextDecorationType.None
     *
     * color默认值：跟随字体颜色。
     *
     * style默认值：TextDecorationStyle.SOLID
     *
     * thicknessScale默认值：1.0
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    decoration?: DecorationStyleInterface;
    /**
     * 设置文字阴影效果。
     *
     * 默认值：undefined，不设置文字阴影效果。
     *
     * 该接口支持以数组形式入参，实现多重文字阴影。
     *
     * **说明：**
     *
     * 仅支持设置阴影模糊半径、颜色和偏移量，不支持智能取色。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    textShadow?: ShadowOptions | Array<ShadowOptions>;
    /**
     * 设置文本字符间距，默认单位为fp。默认值：0。当取值为负值时，文字会发生压缩。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    letterSpacing?: double | string;
    /**
     * 设置文本的文本行高。
     *
     * 默认值：不设置时自适应字体大小。
     *
     * number类型取值范围：(0, +∞)，设置值不大于0时，不限制文本行高，自适应字体大小。number类型时单位为fp，不支持设置百分比字符串。
     * 当lineHeight设置值小于当前字号下文本渲染出的实际高度时，[fallbackLineSpacing]{@link RichEditorAttribute#fallbackLineSpacing}属性将生效。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    lineHeight?: double | string | Resource;
    /**
     * 文本是否将行间距平分至行的顶部与底部。
     * 
     * true表示将行间距平分至行的顶部与底部，false则不平分。
     * 
     * 默认值：false。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    halfLeading?: boolean;
    /**
     * 设置文字特性效果，比如数字等宽的特性。如果未设置，默认为变宽数字。设置无效字符保持默认。
     *
     * 格式为：normal | <feature-tag-value>
     *
     * <feature-tag-value>的格式为：<string> [ <integer> | on | off ]
     *
     * <feature-tag-value>的个数可以有多个，中间用','隔开。
     *
     * 例如，使用等宽时钟数字的输入格式为："ss01" on。
     *
     * Font Feature当前支持的属性见[fontFeature]{@link TextAttribute#fontFeature}属性列表。
     *
     * 设置 Font Feature 属性，Font Feature 是 OpenType 字体的高级排版能力，如支持连字、数字等宽等特性，一般用在自定义字体中，其能力需要字体本身支持。
     *
     * 更多 Font Feature 能力介绍可参考
     * https://www.w3.org/TR/css-fonts-3/#font-feature-settings-prop 和 https://sparanoid.com/lab/opentype-features/
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    fontFeature?: string;
    /**
     * 文本背景样式。
     *
     * 默认值：
     *
     * {
     * color: Color.Transparent,
     * radius: 0
     * }
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    textBackgroundStyle?: TextBackgroundStyle;
    /**
     * 文本描边宽度。如果LengthMetrics的unit值是[PERCENT]{@link ./../Graphics:LengthUnit}，当前设置不生效，作为0处理。
     * 
     * 值小于0时为实体字，大于0时为轮廓字，等于0时无描边效果。
     * 
     * 默认值：0。
     * 
     * 单位：LengthMetrics类型时跟随LengthMetrics，number类型时是vp。
     * 
     * 取值范围：(-∞, +∞)
     *
     * 与[shaderStyle]{@link RichEditorParagraphStyle}同时设置时，shaderStyle不生效。
     * 
     * **模型约束：** 此接口仅可在Stage模型下使用。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    strokeWidth?: LengthMetrics | double;
    /**
     * 文本描边颜色。
     * 
     * 默认值：跟随字体颜色。
     * 
     * 设置异常值时跟随字体颜色。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    strokeColor?: ResourceColor;
    /**
     * 文本描边拐角样式。
     * 
     * 默认值：StrokeJoinStyle.MITER_JOIN。
     * 
     * **模型约束：** 此接口仅可在Stage模型下使用。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 26.0.0 static
     */
    strokeJoinStyle?: StrokeJoinStyle;
}
/**
 * 前导边距占位符，用于表示文本段落左侧与组件边缘之间的距离。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface LeadingMarginPlaceholder {
    /**
     * 图片内容。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    pixelMap: PixelMap;
    /**
     * 图片大小，默认单位为vp。不支持设置百分比。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    size: [
        Dimension,
        Dimension
    ];
}
/**
 * 段落样式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorParagraphStyle {
    /**
     * 设置文本段落在水平方向的对齐方式。默认值：TextAlign.START
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    textAlign?: TextAlign;
    /**
     * 设置文本段落在垂直方向的对齐方式。
     * 
     * 默认值：TextVerticalAlign.BASELINE 
     * 
     * **模型约束：** 此接口仅可在Stage模型下使用。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 24 static
     */
    textVerticalAlign?: TextVerticalAlign;
    /**
     * 设置文本段落缩进，当段落仅存在ImageSpan或BuilderSpan时，此属性值不生效。参数为Dimension类型时，不支持以Percentage形式设置，
     * 默认单位为vp。默认值：{"size":["0.00px","0.00px"]}
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    leadingMargin?: Dimension | LeadingMarginPlaceholder;
    /**
     * 设置断行规则。 
     * 
     * 默认值：WordBreak.BREAK_WORD。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    wordBreak?: WordBreak;
    /**
     * 设置折行规则。 
     * 
     * 默认值：LineBreakStrategy.GREEDY
     * 
     * 在wordBreak不等于breakAll的时候生效，不支持连字符。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    lineBreakStrategy?: LineBreakStrategy;
    /**
     * 设置段落间距大小。
     * 
     * 单位：fp
     * 
     * 取值范围：[0, +∞)。传入负值时，按默认值处理。
     * 
     * 段落间距默认大小为0。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    paragraphSpacing?: double;
    /**
     * 设置文本方向。
     * 
     * 默认值：TextDirection.DEFAULT
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    textDirection?: TextDirection;
    /**
     * 设置文本着色器效果。
     * 
     * 默认值：undefined，不设置着色器效果。
     * 
     * 该接口与[RichEditorTextStyle]{@link RichEditorTextStyle}中的strokeWidth同时设置时，该接口不生效，shaderStyle的优先级高于
     * [RichEditorTextStyle]{@link RichEditorTextStyle}的fontColor。
     * 
     * **模型约束：** 此接口仅可在Stage模型下使用。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 26.0.0 static
     */
    shaderStyle?: ShaderStyle;
}
/**
 * 定义用户粘贴事件。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface PasteEvent {
    /**
     * 阻止系统默认粘贴事件。
     *
     * 省略时，执行系统默认粘贴行为。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    preventDefault(): void;
}
/**
 * 文本Span信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorTextSpan {
    /**
     * Span位置。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    spanPosition: RichEditorSpanPosition;
    /**
     * 文本Span内容。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    value: string;
    /**
     * 文本Span样式信息。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    textStyle?: RichEditorTextStyle;
}
/**
 * 图片布局信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export interface RichEditorLayoutStyle {
    /**
     * 外边距类型，用于描述组件不同方向的外边距。
     * 
     * 默认值：四个方向外边距均为0。
     * 
     * 参数为Dimension类型时，四个方向外边距同时生效。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    margin?: Dimension | Margin;
    /**
     * 圆角类型，用于描述组件边框圆角半径。
     * 
     * 默认值：圆角半径为0。
     * 
     * 参数为Dimension类型时，不支持以Percentage形式设置。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    borderRadius?: Dimension | BorderRadiuses;
}
/**
 * 图片样式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorImageSpanStyle {
    /**
     * 图片宽度和高度，默认单位为vp。默认值：与objectFit的值相关，不同的objectFit值有不同的默认尺寸。objectFit的值为Cover时，
     * 图片高度为组件高度减去组件上下内边距，宽度为组件宽度减去组件左右内边距。不支持以Percentage形式设置。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    size?: [
        Dimension,
        Dimension
    ];
    /**
     * 图片垂直对齐方式。
     *
     * 默认值：ImageSpanAlignment.BOTTOM
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    verticalAlign?: ImageSpanAlignment;
    /**
     * 图片缩放类型。
     *
     * 默认值：ImageFit.Cover。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    objectFit?: ImageFit;
    /**
     * 图片布局样式。默认值：{"borderRadius":"","margin":""}
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    layoutStyle?: RichEditorLayoutStyle;
}
/**
 * 组件SymbolSpan样式信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorSymbolSpanStyle {
    /**
     * 设置SymbolSpan组件大小，默认单位为fp。
     * 
     * number类型取值范围：(0, +∞)，设置为0时显示默认字体大小。
     * 
     * 默认值：跟随主题。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    fontSize?: double | string | Resource;
    /**
     * 设置SymbolSpan组件颜色。
     * 
     * 默认值：不同渲染策略下默认值不同。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    fontColor?: Array<ResourceColor>;
    /**
     * 设置SymbolSpan组件粗细。
     * 
     * number类型取值[100,900]，取值间隔为100，默认为400，取值越大，字体越粗。
     * 
     * string类型仅支持number类型取值的字符串形式，例如“400”，以及“bold”、“bolder”、“lighter”、“regular” 、“medium”分别对应FontWeight中相应的枚举值。
     * 
     * 默认值：FontWeight.Normal。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    fontWeight?: int | FontWeight | string;
    /**
     * 设置SymbolSpan组件动效策略。
     * 
     * 默认值：SymbolEffectStrategy.NONE。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    effectStrategy?: SymbolEffectStrategy;
    /**
     * 设置SymbolSpan组件渲染策略。
     * 
     * 默认值：SymbolRenderingStrategy.SINGLE。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    renderingStrategy?: SymbolRenderingStrategy;
}
/**
 * 后端返回的文本样式信息。
 * 
 * 在RichEditorTextStyle中，fontWeight是设置字体粗细的输入参数。
 * 
 * 而在RichEditorTextStyleResult中，会将之前设置的字体粗细转换为数字后返回。
 * 
 * 转换关系如下：
 * | RichEditorTextStyle中的fontWeight | RichEditorTextStyleResult中的fontWeight |
 * | ---- | ----------------------------------- |
 * | 100   | 0 |
 * | 200   | 1 |
 * | 300   | 2 |
 * | 400   | 3 |
 * | 500   | 4 |
 * | 600   | 5 |
 * | 700   | 6 |
 * | 800   | 7 |
 * | 900   | 8 |
 * | Lighter   | 12 |
 * | Normal   | 10 |
 * | Regular   | 14 |
 * | Medium   | 13 |
 * | Bold   | 9 |
 * | Bolder   | 11 |
 * 
 * RichEditorSymbolSpanStyle和RichEditorSymbolSpanStyleResult中fontWeight的转换关系，与RichEditorTextStyle和
 * RichEditorTextStyleResult中fontWeight的转换关系一致。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorTextStyleResult {
    /**
     * 文本颜色。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    fontColor: ResourceColor;
    /**
     * 字体大小，默认单位为fp。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    fontSize: double;
    /**
     * 字体样式。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    fontStyle: FontStyle;
    /**
     * 字体粗细。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    fontWeight: int;
    /**
     * 字体列表。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    fontFamily: string;
    /**
     * 文本装饰线样式信息。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    decoration: DecorationStyleResult;
    /**
     * 文字阴影效果。
     * 
     * **说明：**
     * 
     * 仅支持查询阴影模糊半径、颜色和偏移量。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    textShadow?: Array<ShadowOptions>;
    /**
     * 文本字符间距，默认单位为fp。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    letterSpacing?: double;
    /**
     * 文本行高，默认单位为fp。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    lineHeight?: double;
    /**
     * 文本是否将行间距平分至行的顶部与底部。
     * 
     * true表示将行间距平分至行的顶部与底部，false则不平分。
     * 
     * 默认值：false。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    halfLeading?: boolean;
    /**
     * 文字特性效果。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    fontFeature?: string;
    /**
     * 文本背景样式。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    textBackgroundStyle?: TextBackgroundStyle;
    /**
     * 文本描边宽度。
     * 
     * 单位为[vp]{@link Length}。
     * 
     * **模型约束：** 此接口仅可在Stage模型下使用。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    strokeWidth?: double;
    /**
     * 文本描边颜色。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    strokeColor?: ResourceColor;
    /**
     * 文本描边拐角样式。
     * 
     * 默认值：StrokeJoinStyle.MITER_JOIN。
     * 
     * **模型约束：** 此接口仅可在Stage模型下使用。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 26.0.0 static
     */
    strokeJoinStyle?: StrokeJoinStyle;
}
/**
 * 后端返回的段落信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorParagraphResult {
    /**
     * 段落样式。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    style: RichEditorParagraphStyle;
    /**
     * 段落起始和结束位置。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    range: [
        int,
        int
    ];
}
/**
 * 后端返回的SymbolSpan样式信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorSymbolSpanStyleResult {
    /**
     * SymbolSpan组件大小，默认单位为fp。
     * 
     * 默认值：跟随主题。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    fontSize: double | string | Resource;
    /**
     * SymbolSpan组件颜色。
     * 
     * 默认值：不同渲染策略下默认值不同。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    fontColor: Array<ResourceColor>;
    /**
     * SymbolSpan组件粗细。
     * 
     * number类型取值[100,900]，取值间隔为100，默认为400，取值越大，字体越粗。
     * 
     * string类型仅支持number类型取值的字符串形式，例如“400”，以及“bold”、“bolder”、“lighter”、“regular” 、“medium”分别对应FontWeight中相应的枚举值。
     * 
     * 默认值：FontWeight.Normal。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    fontWeight: int | FontWeight | string;
    /**
     * SymbolSpan组件动效策略。
     * 
     * 默认值：SymbolEffectStrategy.NONE。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    effectStrategy: SymbolEffectStrategy;
    /**
     * SymbolSpan组件渲染策略。
     * 
     * 默认值：SymbolRenderingStrategy.SINGLE。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    renderingStrategy: SymbolRenderingStrategy;
}
/**
 * 文本Span信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorTextSpanResult {
    /**
     * Span位置。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    spanPosition: RichEditorSpanPosition;
    /**
     * 文本Span内容或Symbol的id。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    value: string;
    /**
     * 文本Span样式信息。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    textStyle: RichEditorTextStyleResult;
    /**
     * 文本Span内容里有效内容的起始和结束位置。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    offsetInSpan: [
        int,
        int
    ];
    /**
     * 组件SymbolSpan样式信息。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    symbolSpanStyle?: RichEditorSymbolSpanStyle;
    /**
     * SymbolSpan资源内容。
     * 
     * 默认值：undefined。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    valueResource?: Resource;
    /**
     * 段落样式。
     * 
     * 省略时，使用系统默认段落样式。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    paragraphStyle?: RichEditorParagraphStyle;
    /**
     * 文本Span预上屏内容。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    previewText?: string;
    /**
     * url信息。
     * 
     * 默认值：undefined。
     * 
     * 当需要为文本设置超链接样式时传入此参数。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    urlStyle?: RichEditorUrlStyle;
}
/**
 * 后端返回的图片样式信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorImageSpanStyleResult {
    /**
     * 图片的宽度和高度，单位为px。默认值：size的默认值与objectFit的值有关，不同的objectFit值对应的size默认值也不同。objectFit的值为Cover时，图片高度为组件高度减去组件上下内边距，图片宽度为组
     * 件宽度减去组件左右内边距。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    size: [
        int,
        int
    ];
    /**
     * 图片垂直对齐方式。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    verticalAlign: ImageSpanAlignment;
    /**
     * 图片缩放类型。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    objectFit: ImageFit;
    /**
     * 图片布局样式。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    layoutStyle?: RichEditorLayoutStyle;
}
/**
 * 后端返回的图片信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorImageSpanResult {
    /**
     * Span位置。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    spanPosition: RichEditorSpanPosition;
    /**
     * 图片内容。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    valuePixelMap?: PixelMap;
    /**
     * 图片资源id。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    valueResourceStr?: ResourceStr;
    /**
     * 图片样式。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    imageStyle: RichEditorImageSpanStyleResult;
    /**
     * Span里图片的起始和结束位置。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    offsetInSpan: [
        int,
        int
    ];
    /**
     * 图片文本标签。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 26.1.0 static
     */
    imageTag?: string;
}

/**
 * 图片Span信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorImageSpan {
    /**
     * Span位置。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    spanPosition: RichEditorSpanPosition;
    /**
     * 图片内容。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    value: PixelMap | ResourceStr;
    /**
     * 图片样式。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    imageStyle?: RichEditorImageSpanStyle;
}
/**
 * 定义RichEditor的范围。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorRange {
    /**
     * 文本的起始位置，省略或者设置负值时表示从0开始。
     *
     * @default 0
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    start?: int;
    /**
     * 文本的结束位置，省略或者超出文本范围时表示无穷大。
     *
     * @default text length
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    end?: int;
}
/**
 * 用户手势事件。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorGesture {
    /**
     * [ClickEvent]{@link ./../../@internal/component/ets/common:ClickEvent}为用户点击事件。
     * 
     * 点击完成时回调事件。
     * 
     * 双击时，第一次点击触发回调事件。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    onClick?: Callback<ClickEvent>;
    /**
     * [GestureEvent]{@link GestureEvent}为用户长按事件。
     * 
     * 长按完成时回调事件。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    onLongPress?: Callback<GestureEvent>;
    /**
     * 双击事件回调函数，在用户双击操作完成时触发。回调参数为
     * [GestureEvent]{@link GestureEvent}对象，包含手势事件信息。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @systemapi
     * @stagemodelonly
     * @since 23 static
     */
    onDoubleClick?: Callback<GestureEvent>;
}
/**
 * 添加文本的偏移位置和文本样式信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorTextSpanOptions {
    /**
     * 添加文本的位置。省略时，添加到所有内容的最后。
     * 
     * 当值小于0时，放在所有内容最前面；当值大于所有内容长度时，放在所有内容最后面。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    offset?: int;
    /**
     * 文本样式信息。当需要设置文本的颜色、字体大小、粗细等自定义样式时传入此参数。省略时，使用系统默认文本信息。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    style?: RichEditorTextStyle;
    /**
     * 段落样式。当需要设置文本的对齐方式、缩进、断行规则等段落级排版属性时传入此参数。不传入时，使用系统默认段落样式（左对齐、无缩进、按单词断行）。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    paragraphStyle?: RichEditorParagraphStyle;
    /**
     * 行为触发回调。当需要自定义文本Span的点击或长按交互行为时传入此参数；省略时，仅使用系统默认行为。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    gesture?: RichEditorGesture;
    /**
     * url信息。
     * 
     * 默认值：undefined
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    urlStyle?: RichEditorUrlStyle;
}
/**
 * 设置自定义键盘是否支持避让功能。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface KeyboardOptions {
    /**
     * 设置自定义键盘是否支持避让功能。默认值为 `false`，表示不支持避让；`true` 表示支持避让。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    supportAvoidance?: boolean;
}
/**
 * 设置图片的偏移位置和图片样式信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorImageSpanOptions {
    /**
     * 添加图片的位置。省略时，添加到所有内容的末尾。
     * 
     * 当值小于0时，设置在所有内容最前面；当值大于所有内容长度时，设置在所有内容最后面。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    offset?: int;
    /**
     * 图片样式信息。当需要自定义图片的大小、垂直对齐方式、缩放类型等样式时传入此参数；省略时，使用系统默认图片样式。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    imageStyle?: RichEditorImageSpanStyle;
    /**
     * 行为触发回调。省略时，仅使用系统默认行为。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    gesture?: RichEditorGesture;
    /**
     * 鼠标悬停触发回调。省略时，不执行鼠标悬停回调行为。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    onHover?: OnHoverCallback;
    /**
     * 图片文本标签。省略时，不设置图片文本标签。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 26.1.0 static
     */
    imageTag?: string;
}

/**
 * 设置builder插入的偏移位置和样式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorBuilderSpanOptions {
    /**
     * 添加builder的位置。取值范围：[0, 所有内容长度]。省略或当值小于0或大于所有内容长度时，添加到所有内容最后面。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    offset?: int;
    /**
     * 设置BuilderSpan单独拖拽时的背板颜色。未配置或传入无效颜色值时，按默认值处理。
     * 
     * 默认值：跟随系统主题拖拽背板色。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @systemapi
     * @stagemodelonly
     * @since 23 static
     */
    dragBackgroundColor?: ColorMetrics;
    /**
     * 设置BuilderSpan单独拖拽时是否需要投影。true表示需要投影，false表示不需要投影。未配置或传入无效值时，按默认值处理。<br/>
     * 默认值： true
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @systemapi
     * @stagemodelonly
     * @since 23 static
     */
    isDragShadowNeeded?: boolean;

    /**
     * 无障碍朗读功能属性。缺省时，取
     * [AccessibilitySpanOptions]{@link ./../../@internal/component/ets/text_common:AccessibilitySpanOptions}的默认值。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    accessibilitySpanOptions?: AccessibilitySpanOptions;
}
/**
 * 定义**RichEditor**中BuilderSpan的身份与位置信息。
 *
 * > **说明：**
 * >
 * > 当**RichEditor**组件使用[RichEditorStyledStringOptions]{@link RichEditorStyledStringOptions}构造时，不支持此接口。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 26.1.0 static
 */
export declare interface BuilderSpanInfo {
    /**
     * 开发者自定义的身份标识，用于标识BuilderSpan。框架不强制唯一性约束，由开发者自行保证唯一性。
     * 未传入时，值为**undefined**，表示该BuilderSpan为匿名BuilderSpan。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 26.1.0 static
     */
    id?: string;
    /**
     * 当作为[addRichEditorBuilderSpan]{@link RichEditorController#addRichEditorBuilderSpan}的参数传入时，表示BuilderSpan的插入位置。
     * 省略或当值小于0或大于所有内容长度时，添加到所有内容最后面。
     * 当通过[getRichEditorBuilderSpans]{@link RichEditorController#getRichEditorBuilderSpans}或回调获取时，表示BuilderSpan在文本内容中的当前偏移位置，
     * 该值由框架维护，随文本内容变化动态更新。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 26.1.0 static
     */
    offset?: int;
}
/**
 * 定义**RichEditor**的BuilderSpan对象，提供身份识别与生命周期感知能力。
 *
 * > **说明：**
 * >
 * > 当**RichEditor**组件使用[RichEditorStyledStringOptions]{@link RichEditorStyledStringOptions}构造时，不支持此接口。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 26.1.0 static
 */
export declare interface RichEditorBuilderSpan {
    /**
     * 自定义组件构造器。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 26.1.0 static
     */
    builder: CustomBuilder;
    /**
     * BuilderSpan挂载到**RichEditor**时触发的回调。
     * 回调接收一个[BuilderSpanInfo]{@link BuilderSpanInfo}对象，包含id和offset。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 26.1.0 static
     */
    onAttach?: Callback<BuilderSpanInfo>;
    /**
     * BuilderSpan从**RichEditor**中被移除时触发的回调。
     * 包括通过deleteSpans API删除、IME键盘删除、剪切操作以及普通Undo降级等删除场景。
     * 回调接收一个[BuilderSpanInfo]{@link BuilderSpanInfo}对象，包含id和offset。
     *
     * > **说明：**
     * >
     * > 在拖拽撤销（undoStyle=KEEP_STYLE）场景中，onDetach回调不会被触发，
     * > 因为BuilderSpan正在被恢复而非被删除。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 26.1.0 static
     */
    onDetach?: Callback<BuilderSpanInfo>;
    /**
     * 无障碍朗读功能属性。缺省时，取
     * [AccessibilitySpanOptions]{@link ./../../@internal/component/ets/text_common:AccessibilitySpanOptions}的默认值。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 26.1.0 static
     */
    accessibilitySpanOptions?: AccessibilitySpanOptions;
}
/**
 * 设置提示文本的字体样式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface PlaceholderStyle {
    /**
     * 设置提示文本样式。
     * 
     * 默认值遵循主题设置。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    font?: Font;
    /**
     * 设置提示文本颜色。
     * 
     * 默认值遵循主题设置。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    fontColor?: ResourceColor;
}
/**
 * 文本样式选项。
 * 
 * 继承自[RichEditorRange]{@link RichEditorRange}。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorSpanStyleOptions extends RichEditorRange {
}
/**
 * 段落样式选项。
 * 
 * 继承自[RichEditorRange]{@link RichEditorRange}。
 * 
 * > **说明：**
 * >
 * > 接口作用的范围：设定的区间所覆盖的段落，即区间起始位置和结束位置所在的段落及其之间的所有段落。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorParagraphStyleOptions extends RichEditorRange {
    /**
     * 段落样式。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    style: RichEditorParagraphStyle;
}
/**
 * 文本样式选项。
 * 
 * 继承自[RichEditorSpanStyleOptions]{@link RichEditorSpanStyleOptions}。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorUpdateTextSpanStyleOptions extends RichEditorSpanStyleOptions {
    /**
     * 文本样式。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    textStyle: RichEditorTextStyle;
    /**
     * url信息。
     * 
     * 默认值：undefined
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    urlStyle?: RichEditorUrlStyle;
}
/**
 * 图片的样式选项。
 * 
 * 继承自[RichEditorSpanStyleOptions]{@link RichEditorSpanStyleOptions}。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorUpdateImageSpanStyleOptions extends RichEditorSpanStyleOptions {
    /**
     * 图片样式。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    imageStyle: RichEditorImageSpanStyle;
}
/**
 * SymbolSpan样式选项。
 * 
 * 继承自[RichEditorSpanStyleOptions]{@link RichEditorSpanStyleOptions}。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorUpdateSymbolSpanStyleOptions extends RichEditorSpanStyleOptions {
    /**
     * SymbolSpan的样式信息。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    symbolStyle: RichEditorSymbolSpanStyle;
}
/**
 * 设置SymbolSpan组件的偏移位置和样式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorSymbolSpanOptions {
    /**
     * 添加SymbolSpan的位置。省略时，添加到所有内容的最后。
     * 
     * 如果值小于0，添加到所有内容的最前面；如果值大于所有内容的长度，添加到所有内容的最后面。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    offset?: int;
    /**
     * SymbolSpan样式信息。当需要自定义SymbolSpan的颜色、大小、粗细、渲染策略等样式时传入此参数；省略时，使用系统默认样式信息。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    style?: RichEditorSymbolSpanStyle;
}
/**
 * 选中内容信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorSelection {
    /**
     * 选中范围。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    selection: [
        int,
        int
    ];
    /**
     * span信息。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    spans: Array<RichEditorTextSpanResult | RichEditorImageSpanResult>;
}
/**
 * 插入文本的信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorInsertValue {
    /**
     * 插入的文本偏移位置。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    insertOffset: int;
    /**
     * 插入的文本内容。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    insertValue: string;
    /**
     * 插入的预上屏文本内容。
     * 
     * 默认值：空字符串。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    previewText?: string;
}
/**
 * 删除操作和被删除内容的信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorDeleteValue {
    /**
     * 删除内容的偏移位置。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    offset: int;
    /**
     * 删除操作的方向。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    direction: RichEditorDeleteDirection;
    /**
     * 删除内容长度。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    length: int;
    /**
     * 删除的文本或图片Span的信息。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    richEditorDeleteSpans: Array<RichEditorTextSpanResult | RichEditorImageSpanResult>;
}
/**
 * 图文变化信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorChangeValue {
    /**
     * 即将被替换内容的开始和结束索引。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    rangeBefore: TextRange;
    /**
     * 替换后文本Span的具体信息。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    replacedSpans: Array<RichEditorTextSpanResult>;
    /**
     * 替换后ImageSpan的具体信息。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    replacedImageSpans: Array<RichEditorImageSpanResult>;
    /**
     * 替换后SymbolSpan的具体信息。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    replacedSymbolSpans: Array<RichEditorTextSpanResult>;
    /**
     * 组件内容变化的原因，用于标识触发内容变化的操作类型（如用户输入、粘贴、剪切等），需通过注册onWillChange回调获取。
     * 开发者可根据changeReason的值在onWillChange回调中针对不同变化原因做出相应处理决策。
     * 字段缺省值为undefined。<br/>**系统接口：** 此接口为系统接口。<br>
     * **模型约束：** 此接口仅可在Stage模型下使用。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @systemapi
     * @stagemodelonly
     * @since 24 static
     */
    changeReason?: TextChangeReason;
}
/**
 * RichEditor初始化参数。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorOptions {
    /**
     * 富文本控制器。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    controller: RichEditorController;
}
/**
 * RichEditor初始化参数。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorStyledStringOptions {
    /**
     * 富文本控制器。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    controller: RichEditorStyledStringController;
}
/**
 * 菜单的选项。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface SelectionMenuOptions {
    /**
     * 自定义选择菜单弹出时回调。若需在菜单弹出时执行自定义逻辑（如记录用户操作、动态调整菜单内容），可传入此参数；不传入则无额外回调触发。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    onAppear?: MenuOnAppearCallback;
    /**
     * 自定义选择菜单关闭时回调。若需在菜单关闭时执行自定义逻辑（如恢复界面状态、清理临时数据），可传入此参数；不传入则无额外回调触发。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    onDisappear?: VoidCallback;
    /**
     * 自定义选择菜单类型。
     * 
     * 默认值：MenuType.SELECTION_MENU。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    menuType?: MenuType;
    /**
     * 自定义选择菜单显示时回调。若需在菜单显示时执行自定义逻辑，可传入此参数；不传入则无回调触发。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    onMenuShow?: MenuCallback;
    /**
     * 自定义选择菜单隐藏时回调。若需在菜单隐藏时执行自定义逻辑，可传入此参数；不传入则无回调触发。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    onMenuHide?: MenuCallback;
    /**
     * 预览菜单的选项。该参数只在RichEditor中生效。
     * 
     * 从API版本26.0.0开始，该参数在Text组件中也生效。
     * 
     * 不传入时，预览菜单使用默认配置。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    previewMenuOptions?: PreviewMenuOptions;
}
/**
 * 预览菜单的选项。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface PreviewMenuOptions {
    /**
     * 菜单弹出时振动效果，当ImageSpan或BuilderSpan绑定预览菜单时生效。
     * 
     * 默认值：HapticFeedbackMode.DISABLED，菜单弹出时不振动。
     * 
     * **说明：** 仅当应用具备ohos.permission.VIBRATE权限，用户已启用触感反馈，且系统硬件支持时才会生效。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    hapticFeedbackMode?: HapticFeedbackMode;
}
/**
 * RichEditor组件控制器基类。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare class RichEditorBaseController implements TextEditControllerEx {
    /**
     * 返回当前光标所在位置。
     * 
     * 当无法获取光标位置时（例如controller未与组件绑定时），该接口返回-1。
     *
     * @returns { int | undefined } 当前光标所在位置。<br/>返回undefined时表示controller未与组件绑定。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    getCaretOffset(): int | undefined;
    /**
     * 设置光标位置。
     * 
     * 当controller未绑定组件或绑定controller的组件被释放时，该接口返回false，设置不成功。
     *
     * @param { int } offset - 光标偏移位置。超出所有内容范围时，设置失败。
     * @returns { boolean | undefined } 光标是否设置成功。<br/>true表示光标位置设置成功，false表示未成功。<br/>返回undefined时表示controller未与组件绑定。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    setCaretOffset(offset: int): boolean | undefined;
    /**
     * 关闭自定义选择菜单或系统默认选择菜单。
     * 
     * 当controller未绑定组件或绑定controller的组件被释放时，该接口调用无效。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    closeSelectionMenu(): void;
    /**
     * 获取用户预设的文本样式。
     *
     * @returns { RichEditorTextStyle | undefined } 用户预设的文本输入样式对象，包含字体颜色、大小、粗细等样式属性，可用于查询当前组件的输入文本样式配置。
     *     <br/>当controller未绑定组件或绑定controller的组件被释放时，返回undefined。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    getTypingStyle(): RichEditorTextStyle | undefined;
    /**
     * 设置用户预设的文本样式。
     * 
     * 当controller未绑定组件或绑定controller的组件被释放时，该接口调用无效。
     *
     * @param { RichEditorTextStyle } value - 预设的文本输入样式，包含字体颜色、大小、粗细等属性，用于设置后续输入文本的默认样式。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    setTypingStyle(value: RichEditorTextStyle): void;
    /**
     * 设置用户预设的段落样式。仅在组件内容为空或组件末尾换行后，输入文本生效。
     * 
     * 当controller未绑定组件或绑定controller的组件被释放时，该接口调用无效。
     *
     * @param { RichEditorParagraphStyle | undefined } style - 预设段落样式。<br/>取值为undefined时，与上一段落的段落样式一致。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 24 static
     */
    setTypingParagraphStyle(style: RichEditorParagraphStyle | undefined): void;
    /**
     * 设置组件内的内容选中，选中部分背板高亮。
     * 
     * selectionStart和selectionEnd均为-1时表示全选，均为0时可以清空选中区。
     * 
     * 未获焦时调用该接口不产生选中效果。
     * 
     * 从API version 12开始，在PC/2in1设备（可通过deviceInfo.deviceType获取设备类型进行判断）中，无论options取何值，调用setSelection接口都不会弹出菜单；
     * 如果组件中已经存在菜单，调用setSelection接口会关闭菜单。
     * 
     * 在非PC/2in1设备中，options取值为MenuPolicy.DEFAULT时，遵循以下规则：
     * 
     * 1. 组件内有手柄菜单时，接口调用后不关闭菜单，并且调整菜单位置。
     * 
     * 2. 组件内有不带手柄的菜单时，接口调用后不关闭菜单，并且菜单位置不变。
     * 
     * 3. 组件内无菜单时，接口调用后也无菜单显示。
     *
     * @param { int } selectionStart - 选中开始位置。
     * @param { int } selectionEnd - 选中结束位置。
     * @param { SelectionOptions } [options] - 选择项配置，用于控制选中操作时的菜单弹出策略。
     *     <br>当需要自定义菜单弹出行为（如强制显示或隐藏菜单）时传入此参数；
     *     <br>省略时默认使用MenuPolicy.DEFAULT，遵循系统默认菜单弹出策略。
     *     <br>各MenuPolicy取值的适用场景请参考SelectionOptions对象说明。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    setSelection(selectionStart: int, selectionEnd: int, options?: SelectionOptions): void;
    /**
     * 获取当前富文本的编辑状态。当controller未绑定组件或绑定controller的组件被释放时，返回false。
     *
     * @returns { boolean | undefined } true表示编辑态，false表示非编辑态。<br/>返回undefined时表示controller未与组件绑定。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    isEditing(): boolean | undefined;
    /**
     * 退出编辑态。
     * 
     * 当controller未绑定组件或绑定controller的组件被释放时，该接口调用无效。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    stopEditing(): void;
    /**
     * 获取布局管理器对象。
     *
     * @returns { LayoutManager | undefined } 布局管理器对象，可用于获取组件内容的布局位置等信息。
     *     <br/>当controller未绑定组件或绑定controller的组件被释放时，返回undefined。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    getLayoutManager(): LayoutManager | undefined;
    /**
     * 获取预上屏信息。
     *
     * @returns { PreviewText | undefined } 预上屏文本信息，包含输入法预显示的候选文本内容及起始位置。
     *     <br/>当controller未绑定组件或绑定controller的组件被释放时，返回undefined。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    getPreviewText(): PreviewText | undefined;
    /**
     * 返回当前光标与RichEditor组件的相对位置。如果光标不闪烁或controller未绑定组件，返回undefined。
     *
     * @returns { RectResult | undefined } 当前光标与RichEditor的相对位置。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    getCaretRect(): RectResult | undefined;

    /**
     * 将指定范围内的内容滚动到可视区域。
     *
     * @param { TextRange } [range] - 滚动到可视区域的内容范围，包括内容起始位置和终止位置。
     *     <br>起始位置应小于等于结束位置，否则接口调用无效。起始位置小于0视为0，结束位置大于全文长度视为全文长度。
     *     <br>未指定范围时，默认为全部内容。未指定起始位置，默认起始位置为0；未指定结束位置，默认结束位置为全文长度。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @since 26.0.0 static
     */
    scrollToVisible(range?: TextRange): void;

    /**
     * 删除光标前字符或选中内容。没有内容被选中时，删除当前光标位置前的1个字符；有内容被选中时，删除选中内容。
     * 
     * 该接口不支持预上屏场景使用。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    deleteBackward(): void;

    /**
     * 设置无输入时的属性字符串样式的提示文本。
     *
     * @param { StyledString } styledString - 设置属性字符串样式的提示文本，其优先级高于[placeholder]{@link RichEditorAttribute.placeholder}属
     *     性设置的提示文本。<br>提示文本不支持触发属性字符串[GestureStyle]{@link ./../../@internal/component/ets/styled_string:GestureStyle}样式
     *     绑定的手势事件，以及[UrlStyle]{@link ./../../@internal/component/ets/styled_string:UrlStyle}样式的超链接跳转能力。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 24 static
     */
    setStyledPlaceholder(styledString: StyledString): void;
}
/**
 * RichEditor组件的控制器，继承自[RichEditorBaseController]{@link RichEditorBaseController}。
 * 
 * > **说明：**
 * >
 * > 当内容的长度超过组件显示区域的高度时，调用插入接口（例如[addTextSpan]{@link RichEditorController.addTextSpan}、
 * > [addImageSpan]{@link RichEditorController.addImageSpan}、[addBuilderSpan]{@link RichEditorController.addBuilderSpan}
 * > 、[addSymbolSpan]{@link RichEditorController.addSymbolSpan}），组件会自动滚动内容使得插入内容末尾可见。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare class RichEditorController extends RichEditorBaseController {
    /**
     * 添加文本内容。如果组件光标闪烁，插入后光标位置更新为新插入文本的后面。
     *
     * @param { ResourceStr } content - 文本内容。 <br>从API version 20开始，支持Resource类型。
     * @param { RichEditorTextSpanOptions } [options] - 文本选项。<br/>缺省时，按照
     *     [RichEditorTextSpanOptions]{@link RichEditorTextSpanOptions}中的默认值生效。
     * @returns { int | undefined } 添加完成的TextSpan所在的位置。<br/>返回undefined时表示controller未与组件绑定。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    addTextSpan(content: ResourceStr, options?: RichEditorTextSpanOptions): int | undefined;
    /**
     * 添加图片内容。如果组件光标闪烁，插入后光标位置更新为新插入图片的后面。
     * 
     * 该接口为同步接口，在弱网环境下，直接添加网络图片可能会阻塞UI线程造成冻屏问题。不建议直接添加网络图片。
     * 
     * 当controller未绑定组件或绑定controller的组件被释放时，该接口调用无效。
     *
     * @param { PixelMap | ResourceStr } value - 图片内容。
     * @param { RichEditorImageSpanOptions } [options] - 图片选项。
     *     <br>当需要设置图片样式、偏移位置或段落样式时传入此参数；不传入时，图片将使用默认样式插入到内容末尾。
     * @returns { int | undefined } 添加完成的ImageSpan在所有Span中的索引位置。<br/>返回undefined时表示controller未与组件绑定。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    addImageSpan(value: PixelMap | ResourceStr, options?: RichEditorImageSpanOptions): int | undefined;
    /**
     * 在RichEditor中添加用户自定义布局（BuilderSpan）。
     * 
     * > **说明：**
     * >
     * > - RichEditor组件添加占位Span，占位Span调用系统的measure方法计算真实的长宽和位置。
     * >
     * > - 可通过[RichEditorBuilderSpanOptions]{@link RichEditorBuilderSpanOptions}设置此builder在RichEditor中的index（一个文字为一个单位）。
     * > 
     * >
     * > - 此占位Span不可获焦，支持拖拽，支持部分通用属性，占位、删除等能力等同于ImageSpan，长度视为一个文字。
     * >
     * > - 支持通过[bindSelectionMenu]{@link RichEditorAttribute.bindSelectionMenu}设置自定义菜单。
     * >
     * > - 不支持通过[getSpans]{@link RichEditorController.getSpans}，[getSelection]{@link RichEditorController.getSelection}，
     * > [onSelect]{@link RichEditorAttribute.onSelect}，[aboutToDelete]{@link RichEditorAttribute.aboutToDelete}获取
     * > builderSpan信息。
     * >
     * > - 不支持通过[updateSpanStyle]{@link RichEditorController.updateSpanStyle}，
     * > [updateParagraphStyle]{@link RichEditorController.updateParagraphStyle}等方式更新builder。
     * >
     * > - 对此builder节点进行复制或粘贴不生效。
     * >
     * > - builder的布局约束由RichEditor传入，如果builder里最外层组件不设置大小，则会用RichEditor的大小作为maxSize。
     * >
     * > - builder的手势相关事件机制与通用手势事件相同，如果builder中未设置透传，则仅有builder中的子组件响应。
     * >
     * > - 如果组件光标闪烁，插入后光标位置更新为新插入builder的后面。
     * > - 对[addBuilderSpan]{@link RichEditorController.addBuilderSpan}的节点文本，
     * > [enableDataDetector]{@link RichEditorAttribute.enableDataDetector}、
     * > [dataDetectorConfig]{@link RichEditorAttribute.dataDetectorConfig}、
     * > [enableSelectedDataDetector]{@link RichEditorAttribute.enableSelectedDataDetector}功能不会生效。
     * 
     * 通用属性仅支持[size]{@link CommonMethod#size}、
     * [padding]{@link CommonMethod#padding}、
     * [margin]{@link CommonMethod#margin}、
     * [aspectRatio]{@link CommonMethod#aspectRatio}、
     * [borderStyle]{@link CommonMethod#borderStyle}、
     * [borderWidth]{@link CommonMethod#borderWidth}、
     * [borderColor]{@link CommonMethod#borderColor}、
     * [borderRadius]{@link CommonMethod#borderRadius}、
     * [backgroundColor]{@link CommonMethod#backgroundColor}、
     * [backgroundBlurStyle]{@link CommonMethod#backgroundBlurStyle}
     * 、[opacity]{@link CommonMethod#opacity}、
     * [blur]{@link CommonMethod#blur}、
     * [backdropBlur]{@link CommonMethod#backdropBlur}、
     * [shadow]{@link CommonMethod#shadow}、
     * [grayscale]{@link CommonMethod#grayscale}、
     * [brightness]{@link CommonMethod#brightness}、
     * [saturate]{@link CommonMethod#saturate}、
     * [contrast]{@link CommonMethod#contrast}、
     * [invert]{@link CommonMethod#invert}、
     * [sepia]{@link CommonMethod#sepia}、
     * [hueRotate]{@link CommonMethod#hueRotate}、
     * [colorBlend]{@link CommonMethod#colorBlend}、
     * [linearGradientBlur]{@link CommonMethod#linearGradientBlur}
     * 、[clip]{@link CommonMethod#clip}、
     * [mask]{@link CommonMethod#mask}、
     * [foregroundBlurStyle]{@link CommonMethod#foregroundBlurStyle}
     * 、
     * [accessibilityGroup]{@link CommonMethod#accessibilityGroup}
     * 、
     * [accessibilityText]{@link CommonMethod#accessibilityText}
     * 、
     * [accessibilityDescription]{@link CommonMethod#accessibilityDescription}
     * 、
     * [accessibilityLevel]{@link CommonMethod#accessibilityLevel}
     * 、
     * [sphericalEffect]{@link CommonMethod#sphericalEffect}
     * 、[lightUpEffect]{@link CommonMethod#lightUpEffect}
     * 、
     * [pixelStretchEffect]{@link CommonMethod#pixelStretchEffect}
     * 。
     *
     * @param { CustomBuilder } value - 自定义布局内容，用于在RichEditor中创建BuilderSpan占位组件。
     * @param { RichEditorBuilderSpanOptions } [options] - builder选项。当需要设置builder的偏移位置或无障碍属性时传入此参数；省略时，builder添加到所有内容末尾。
     * @returns { int | undefined } 添加完成的builderSpan在所有Span中的索引位置。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    addBuilderSpan(value: CustomBuilder, options?: RichEditorBuilderSpanOptions): int | undefined;
    /**
     * 在RichEditor中添加自定义布局（BuilderSpan），提供身份识别与生命周期感知能力。
     *
     * > **说明：**
     * >
     * > - BuilderSpan对象中的[onAttach]{@link RichEditorBuilderSpan#onAttach}和
     * > [onDetach]{@link RichEditorBuilderSpan#onDetach}回调接收一个[BuilderSpanInfo]{@link BuilderSpanInfo}
     * > 对象，包含span的id和offset。
     * >
     * > - 当RichEditor组件使用[RichEditorStyledStringOptions]{@link RichEditorStyledStringOptions}构造时，
     * > 不支持此接口。
     * >
     * > - 撤销/重做不会还原BuilderSpan对象。通过撤销还原时，被移除的BuilderSpan会降级为空格文本Span。
     *
     * @param { RichEditorBuilderSpan } value - BuilderSpan对象，包含构造器、生命周期回调和无障碍配置。
     * @param { BuilderSpanInfo } [info] - BuilderSpan的身份与位置信息。info.id用于标识BuilderSpan，
     *     info.offset用于指定插入位置。省略时，BuilderSpan追加到末尾且id为undefined。
     * @returns { int | undefined } 添加完成的builderSpan在所有Span中的索引位置。无法添加
     *     BuilderSpan时返回undefined，例如value.builder不是函数，或builder执行后未生成自定义节点。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 26.1.0 static
     */
    addRichEditorBuilderSpan(value: RichEditorBuilderSpan, info?: BuilderSpanInfo): int | undefined;
    /**
     * 在RichEditor中添加图标小符号（SymbolSpan）。如果组件光标闪烁，插入后光标位置更新为新插入SymbolSpan的后面。
     * 
     * SymbolSpan暂不支持手势、复制操作和拖拽处理。
     *
     * @param { Resource } value - SymbolSpan图标资源引用，用于指定系统预置或自定义的Symbol图标。
     * @param { RichEditorSymbolSpanOptions } [options] - symbol选项。当需要设置SymbolSpan的偏移位置或样式时传入此参数；
     *     不传入时，SymbolSpan将使用默认样式插入到内容末尾。
     * @returns { int | undefined } 添加完成的SymbolSpan在所有Span中的索引位置。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    addSymbolSpan(value: Resource, options?: RichEditorSymbolSpanOptions): int | undefined;
    /**
     * 更新文本、图片或SymbolSpan样式。
     * 
     * 若只更新了一个Span的部分内容，则会根据更新部分、未更新部分将该Span拆分为多个Span。
     * 
     * 使用该接口更新文本、图片或SymbolSpan样式时默认不会关闭自定义文本选择菜单。
     * 
     * 当controller未绑定组件或绑定controller的组件被释放时，该接口调用无效。
     *
     * @param { RichEditorUpdateTextSpanStyleOptions | RichEditorUpdateImageSpanStyleOptions |
     *     RichEditorUpdateSymbolSpanStyleOptions } value - 文本、图片或SymbolSpan的样式选项信息。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    updateSpanStyle(value: RichEditorUpdateTextSpanStyleOptions | RichEditorUpdateImageSpanStyleOptions |
        RichEditorUpdateSymbolSpanStyleOptions): void;
    /**
     * 更新段落的样式。
     *
     * @param { RichEditorParagraphStyleOptions } value - 段落的样式选项信息。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    updateParagraphStyle(value: RichEditorParagraphStyleOptions): void;
    /**
     * 删除指定范围内的文本和图片。
     * 
     * 当controller未绑定组件或绑定controller的组件被释放时，该接口调用无效。
     *
     * @param { RichEditorRange } [value] - 删除范围。省略时，删除所有文本和图片。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    deleteSpans(value?: RichEditorRange): void;
    /**
     * 获取span信息。
     *
     * @param { RichEditorRange } [value] - 需要获取span的范围。<br/>缺省时，获取所有span信息。
     * @returns { Array<RichEditorImageSpanResult | RichEditorTextSpanResult> | undefined } 指定范围内的文本和图片Span详细信息，
     *     包含各Span的位置、内容、样式等属性，可用于查询和操作组件内的文本与图片内容。
     *     <br/>当controller未绑定组件或绑定controller的组件被释放时，返回undefined。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    getSpans(value?: RichEditorRange): Array<RichEditorImageSpanResult | RichEditorTextSpanResult> | undefined;
    /**
     * 获取指定范围内BuilderSpan的身份与位置信息。
     *
     * > **说明：**
     * >
     * > - 当**RichEditor**组件使用[RichEditorStyledStringOptions]{@link RichEditorStyledStringOptions}构造时，
     * > 不支持此接口。
     * >
     * > - 通过接口[addBuilderSpan]{@link RichEditorController#addBuilderSpan}创建的BuilderSpan，
     * > 返回的[BuilderSpanInfo]{@link BuilderSpanInfo}中id为**undefined**（匿名）。
     * >
     * > - 返回的[BuilderSpanInfo]{@link BuilderSpanInfo}中的**offset**字段反映当前实际偏移位置，
     * > 随文本内容变化动态更新。
     *
     * @param { RichEditorRange } [value] - 目标BuilderSpan的范围。<br>省略时，返回所有BuilderSpan信息。
     * @returns { Array<BuilderSpanInfo> | undefined } BuilderSpan身份与位置信息数组。<br>当controller未绑定组件或绑定controller的组件被释放时，返回**undefined**。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 26.1.0 static
     */
    getRichEditorBuilderSpans(value?: RichEditorRange): Array<BuilderSpanInfo> | undefined;
    /**
     * 获取指定范围的段落信息。
     *
     * @param { RichEditorRange } [value] - 需要获取段落的范围。<br/>缺省时，获取所有段落信息。
     * @returns { Array<RichEditorParagraphResult> | undefined } 选中范围内的段落信息，包含各段落的样式和起始结束位置，
     *     可用于查询段落排版属性或进行段落样式更新。<br/>当controller未绑定组件或绑定controller的组件被释放时，返回undefined。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    getParagraphs(value?: RichEditorRange): Array<RichEditorParagraphResult> | undefined;
    /**
     * 获取选中内容的范围和span信息。未选中时，返回光标所在span信息。
     *
     * @returns { RichEditorSelection | undefined } 选中区域起始/结束位置及选中文本和图片的详细信息。
     *     <br/>当controller未绑定组件或绑定controller的组件被释放时，返回undefined。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    getSelection(): RichEditorSelection | undefined;
    /**
     * 将属性字符串转换为span信息。
     *
     * @param { StyledString } value - 转换前的属性字符串。
     * @returns { Array<RichEditorSpan> | undefined } 将属性字符串解析后得到的文本和图片Span信息，可用于查询属性字符串中各Span的内容、样式和位置。
     *     <br/>当controller未绑定组件或绑定controller的组件被释放时，返回undefined。
     * @throws { BusinessError } 401 - The parameter check failed.
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    fromStyledString(value: StyledString): Array<RichEditorSpan> | undefined;
    /**
     * 将给定范围的组件内容转换成属性字符串，SymbolSpan和BuilderSpan不支持转换。
     *
     * @param { RichEditorRange } value - 需要获取的范围。
     * @returns { StyledString | undefined } 组件指定范围内容转换后的属性字符串，可用于跨组件传递富文本内容或进行样式编辑操作。
     *     <br/>当controller未绑定组件或绑定controller的组件被释放时，返回undefined。
     * @throws { BusinessError } 401 - The parameter check failed.
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    toStyledString(value: RichEditorRange): StyledString | undefined;
}
/**
 * RichEditor span信息。
 *
 * @unionmember { RichEditorImageSpanResult } 后端返回的图片信息。
 * @unionmember { RichEditorTextSpanResult } 后端返回的文本信息。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */

export type RichEditorSpan = RichEditorImageSpanResult | RichEditorTextSpanResult;
/**
 * # 导入对象
 * 
 * ```ts
 * controller: RichEditorStyledStringController = new RichEditorStyledStringController()；
 * ```
 */
/**
 * 使用属性字符串构建的RichEditor组件的控制器，继承自[RichEditorBaseController]{@link RichEditorBaseController}。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare class RichEditorStyledStringController extends RichEditorBaseController
    implements StyledStringController {
    /**
     * 设置富文本组件显示的属性字符串。
     * > **说明：**
     * >
     * > - 调用该接口时，会全量替换富文本组件的StyledString，并重新渲染。
     * >
     * > - 当内容超过组件本身区域时，组件会自动向上滚动内容直到末尾处可见。
     *
     * @param { StyledString } styledString - 属性字符串。<br/>**说明：** <br/>StyledString的子类
     *     [MutableStyledString]{@link ./../../@internal/component/ets/styled_string:MutableStyledString}也可以作为入参值。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    setStyledString(styledString: StyledString): void;
    /**
     * 获取富文本组件显示的属性字符串。
     *
     * @returns { MutableStyledString | undefined } 富文本组件显示的属性字符串。<br/>当controller未绑定组件或绑定controller的组件被释放时，返回undefined。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    getStyledString(): MutableStyledString | undefined;
    /**
     * 获取富文本当前的选中区域范围。
     *
     * @returns { RichEditorRange | undefined } 选中区域范围。<br/>当controller未绑定组件或绑定controller的组件被释放时，返回undefined。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    getSelection(): RichEditorRange | undefined;
    /**
     * 注册文本内容变化回调，该回调仅在后端程序导致文本内容变更时触发，调用[setStyledString]{@link RichEditorStyledStringController#setStyledString}时不会触发。
     *
     * @param { StyledStringChangedListener } listener - 文本内容变化回调监听器。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    onContentChanged(listener: StyledStringChangedListener): void;
}
/**
 * 除支持[通用属性]{@link ./../../@internal/component/ets/common}外，还支持以下属性：
 * 
 * > **说明：**
 * >
 * > - align属性只支持上方、中间和下方位置的对齐方式。
 * >
 * > - 不支持[borderImage]{@link CommonMethod#borderImage}属性。
 * >
 * > - 组件水平方向默认padding为16vp，竖直方向默认padding为8vp。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 * @noninterop
 */
export declare interface RichEditorAttribute extends CommonMethod {
    /**
     * 富文本组件初始化完成后触发回调。初始化完成后组件可正常响应输入和交互。
     *
     * @param { VoidCallback | undefined } callback - 订阅富文本组件初始化完成的回调。<br/>取值为undefined时，无回调。
     * @returns { RichEditorAttribute }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default onReady(callback: VoidCallback | undefined): this;
    /**
     * 鼠标左键双击选中内容触发回调；松开鼠标左键再次触发回调。
     * 
     * 手指长按选中内容触发回调；松开手指再次触发回调。
     * 
     * 通过手指或鼠标连续修改选中区、三击选段场景，不回调onSelect。
     * 
     * 需要实时感知选中区变化的场景和使用[RichEditorStyledStringOptions]{@link RichEditorStyledStringOptions}构建的RichEditor组件，请使用
     * onSelectionChange接口。
     *
     * @param { Callback<RichEditorSelection> | undefined } callback - [RichEditorSelection]{@link RichEditorSelection}为
     *     选中的所有span信息。<br/>选择时触发的回调。<br/>取值为undefined时，无回调。
     * @returns { RichEditorAttribute }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default onSelect(callback: Callback<RichEditorSelection> | undefined): this;
    /**
     * 内容选择区域或编辑状态下的光标位置发生变化时，将触发该回调。光标位置变化时，回调中选择区域的起始和终止位置相等。
     *
     * @param { Callback<RichEditorRange> | undefined } callback - [RichEditorRange]{@link RichEditorRange}为所有内容的选择区域起始和
     *     终止位置。<br/>订阅文本选择区域发生变化或编辑状态下光标位置发生变化时触发的回调。<br/>取值为undefined时，无回调。
     * @returns { RichEditorAttribute }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default onSelectionChange(callback: Callback<RichEditorRange> | undefined): this;
    /**
     * 输入法输入内容前触发回调。
     * 
     * 可用于需要拦截输入内容的场景，如过滤敏感词、限制输入格式、实时校验输入合法性等。
     *
     * 使用[RichEditorStyledStringOptions]{@link RichEditorStyledStringOptions}构建的RichEditor组件不支持该回调。
     *
     * @param { Callback<RichEditorInsertValue, boolean> | undefined } callback -
     *     [RichEditorInsertValue]{@link RichEditorInsertValue}为输入法将要输入内容信息。<br/>true:组件执行添加内容操作。<br/>false:组件不执行添加内容操作。
     *     <br/>输入法输入内容前的回调。<br/>取值为undefined时，无回调。
     * @returns { RichEditorAttribute }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default aboutToIMEInput(callback: Callback<RichEditorInsertValue, boolean> | undefined): this;
    /**
     * 输入法输入完成后，触发回调。
     * 
     * 该接口仅支持返回一个文本span的信息，当编辑操作涉及返回多个文本span信息时，建议使用[onDidIMEInput]{@link RichEditorAttribute.onDidIMEInput}接口。
     * 
     * 使用[RichEditorStyledStringOptions]{@link RichEditorStyledStringOptions}构建的RichEditor组件不支持该回调。
     *
     * @param { Callback<RichEditorTextSpanResult> | undefined } callback -
     *     [RichEditorTextSpanResult]{@link RichEditorTextSpanResult}为输入法完成输入后的文本Span信息。<br/>输入法完成输入后的回调。<br/>取值为
     *     undefined时，无回调。
     * @returns { RichEditorAttribute }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default onIMEInputComplete(callback: Callback<RichEditorTextSpanResult> | undefined): this;
    /**
     * 输入法输入完成后，触发回调。
     * 
     * 使用[RichEditorStyledStringOptions]{@link RichEditorStyledStringOptions}构建的RichEditor组件不支持该回调。
     *
     * @param { Callback<TextRange> | undefined } callback - TextRange为输入法本次输入内容的范围。<br/>输入法完成输入时的回调。<br/>取值为undefined时，
     *     无回调。
     * @returns { RichEditorAttribute }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default onDidIMEInput(callback: Callback<TextRange> | undefined): this;
    /**
     * 输入法删除内容前，触发回调。
     * 
     * 使用[RichEditorStyledStringOptions]{@link RichEditorStyledStringOptions}构建的RichEditor组件不支持该回调。
     *
     * @param { Callback<RichEditorDeleteValue, boolean> | undefined } callback -
     *     [RichEditorDeleteValue]{@link RichEditorDeleteValue}为准备删除的内容所在的文本或者图片Span信息。<br/>true:组件执行删除操作。<br/>false:组件不
     *     执行删除操作。<br/>输入法删除内容前的回调，英文预上屏点击候选词时会执行该回调。<br/>取值为undefined时，无回调。
     * @returns { RichEditorAttribute }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default aboutToDelete(callback: Callback<RichEditorDeleteValue, boolean> | undefined): this;
    /**
     * 输入法删除内容后，触发回调。
     * 
     * 使用[RichEditorStyledStringOptions]{@link RichEditorStyledStringOptions}构建的RichEditor组件不支持该回调。
     *
     * @param { VoidCallback | undefined } callback - 订阅输入法完成删除内容的回调。<br/>取值为undefined时，无回调。
     * @returns { RichEditorAttribute }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default onDeleteComplete(callback: VoidCallback | undefined): this;
    /**
     * 设置组件是否支持复制和粘贴文本内容。
     * 
     * 从API version 20开始，RichEditor组件在执行复制或剪切操作时，会将HTML格式的内容添加到剪贴板中。
     * 
     * - 仅支持TextSpan和ImageSpan向剪贴板中添加HTML内容，其他Span类型（如BuilderSpan、SymbolSpan、CustomSpan）则不能添加。
     * - 设置RichEditor组件的属性字符串时，请参考属性字符串[toHtml]{@link ./../../@internal/component/ets/styled_string:StyledString.toHtml}
     * 接口文档，以了解支持转换为HTML的范围。
     * 
     * copyOptions不为CopyOptions.None时，长按组件内容，会弹出文本选择菜单。如果通过bindSelectionMenu等方式自定义文本选择菜单，则会弹出自定义的菜单。
     * 
     * 设置copyOptions为CopyOptions.None时，禁用复制、剪切、翻译、分享、搜索、帮写功能，且不支持拖拽操作。
     * 同时
     * [enableDataDetector]{@link RichEditorAttribute#enableDataDetector}的实体识别菜单和
     * [enableSelectedDataDetector]{@link RichEditorAttribute#enableSelectedDataDetector}的AI菜单功能将受限。
     *
     * @param { CopyOptions | undefined } value - 组件支持文本内容是否可复制粘贴。<br/>取值为undefined时，按照默认值处理。<br/>默认值：
     *     CopyOptions.LocalDevice
     * @returns { RichEditorAttribute }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default copyOptions(value: CopyOptions | undefined): this;
    /**
     * 设置自定义选择菜单。支持自定义菜单风格和触发条件，适合需要深度自定义菜单的场景。自定义菜单超长时，建议内部嵌套
     * [Scroll]{@link ./../../@internal/component/ets/scroll}组件使用，避免键盘被遮挡。
     *
     * @param { RichEditorSpanType | undefined } spanType - 菜单的类型。<br/>取值为undefined时，按照默认值处理。<br/>默认值：<br/>
     *     RichEditorSpanType.TEXT
     * @param { CustomBuilder | undefined } content - 菜单的内容。<br/>取值为undefined时，取消绑定该种类型的选择菜单。
     * @param { ResponseType | RichEditorResponseType | undefined } responseType - 菜单的响应类型。<br/>取值为undefined时，按照默认值处理。<
     *     br/> 默认值：<br/>ResponseType.LongPress
     * @param { SelectionMenuOptions | undefined } [options] - 菜单的选项。<br/>取值为undefined或缺省时，按照
     *     [SelectionMenuOptions]{@link SelectionMenuOptions}中的默认值处理。
     * @returns { RichEditorAttribute }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default bindSelectionMenu(spanType: RichEditorSpanType | undefined, content: CustomBuilder | undefined,
        responseType: ResponseType | RichEditorResponseType | undefined,
        options?: SelectionMenuOptions | undefined): this;
    /**
     * 设置自定义键盘。
     * 
     * 当设置自定义键盘时，输入框激活后不会打开系统输入法，而是加载指定的自定义组件。
     * 
     * 自定义键盘的高度可以通过自定义组件根节点的height属性设置，宽度不可设置，使用系统默认键盘宽度。
     * 
     * 自定义键盘无法获取焦点，但是会拦截手势事件。
     * 
     * 默认在输入控件失去焦点时，关闭自定义键盘。
     * 
     * 自定义键盘支持接续功能，使用
     * [setCustomKeyboardContinueFeature]{@link UIContext#setCustomKeyboardContinueFeature}
     * 接口，可以设置自定义键盘之间切换时是否接续。
     * 
     * > **说明：**
     * >
     * > 从API version 23开始，该接口支持在
     * > [attributeModifier]{@link CommonMethod#attributeModifier}
     * > 中调用。
     *
     * @param { CustomBuilder | ComponentContentBase | undefined } value - 自定义键盘。<br>传入undefined时默认使用系统键盘。
     * @param { KeyboardOptions | undefined } [options] - 设置自定义键盘是否支持避让功能。 <br>传入undefined或缺省时默认不支持避让。
     * @returns { RichEditorAttribute } - 返回RichEditorAttribute实例。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default customKeyboard(value: CustomBuilder | ComponentContentBase | undefined,
                           options?: KeyboardOptions | undefined): this;
    /**
     * 粘贴完成前，触发回调。开发者可以通过该方法，覆盖系统默认行为，实现图文的粘贴。
     *
     * @param { PasteEventCallback | undefined } callback - 订阅粘贴时的回调。<br/>取值为undefined时，无回调。
     * @returns { RichEditorAttribute } - 返回RichEditorAttribute实例。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default onPaste(callback: PasteEventCallback | undefined): this;
    /**
     * 设置是否进行文本特殊实体识别，识别的类型包括电话号码、邮箱地址、网址链接、日期、地址等。具体识别类型可通过
     * [dataDetectorConfig]{@link RichEditorAttribute#dataDetectorConfig}属性配置。
     * 
     * 该接口依赖设备系统具备文本实体识别能力，否则设置不会生效。
     * 
     * 当enableDataDetector设置为true且未指定[dataDetectorConfig]{@link RichEditorAttribute.dataDetectorConfig}属性时，系统将默认识别所有类型的实
     * 体，并将这些实体的color和decoration更改为预设样式：
     * 
     * 触摸点击或鼠标右键点击实体时，会根据实体类型弹出对应的实体操作菜单，鼠标左键点击实体会直接响应菜单的第一个选项。
     * 
     * 对addBuilderSpan的节点文本，该功能不会生效。
     * 
     * 当copyOptions设置为CopyOptions.None时，点击实体弹出的菜单没有选择文本和复制功能。
     * 
     * <!--RP1--><!--RP1End-->
     *
     * @param { boolean | undefined } enable - 是否启用文本识别。<br/>true表示启用文本特殊实体识别，false表示不启用文本特殊实体识别。
     *     <br/>取值为undefined时，按照默认值处理。<br/>默认值： false
     * @returns { RichEditorAttribute } 富文本编辑器的属性。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default enableDataDetector(enable: boolean | undefined): this;
    /**
     * 设置是否开启预上屏功能。
     * 
     * 开启后，组件内显示输入法输入过程中的拼音、笔画字符。
     *
     * > **说明：**
     * >
     * > 从API version 18开始，该接口支持在
     * > [attributeModifier]{@link CommonMethod#attributeModifier}
     * > 中调用。
     *
     * @param { boolean | undefined } enable - 是否启用预上屏功能。<br/>true表示启用，false表示不启用。<br/>取值为undefined时，按照默认值处理。<br/>默认值：
     *     true
     * @returns { RichEditorAttribute } 富文本编辑器的属性。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default enablePreviewText(enable: boolean | undefined): this;
    /**
     * 设置文本特殊实体识别配置，可配置识别类型、实体显示样式，并可选择是否开启长按预览功能。
     * 
     * 需配合[enableDataDetector]{@link RichEditorAttribute.enableDataDetector}一起使用，设置enableDataDetector为true时，
     * dataDetectorConfig的配置才能生效。
     * 
     * 当有两个实体A、B重叠时，按以下规则保留实体：
     * 
     * 1.&nbsp;若A&nbsp;⊂&nbsp;B，则保留B，反之则保留A。
     * 
     * 2.&nbsp;当A&nbsp;⊄&nbsp;B且B&nbsp;⊄&nbsp;A时，若A.start&nbsp;<&nbsp;B.start，则保留A，反之则保留B。
     *
     * @param { TextDataDetectorConfig | undefined } config - 文本识别配置。<br/>取值为undefined时，按照
     *     [TextDataDetectorConfig]{@link ./../../@internal/component/ets/text_common:TextDataDetectorConfig}中的默认值处理。
     * @returns { RichEditorAttribute } 富文本编辑器的属性。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default dataDetectorConfig(config: TextDataDetectorConfig | undefined): this;
    /**
     * 设置是否启用文本选择的AI菜单功能。启用后可识别选区中的邮件、电话、网址、日期、地址等，并在文本选择菜单中展示对应的AI菜单项。默认启用AI菜单功能。
     * 
     * AI菜单功能启用时，在组件中选中文本后，文本选择菜单能够展示对应的AI菜单项，包括
     * [TextMenuItemId]{@link ./../../@internal/component/ets/text_common:TextMenuItemId}中的url（打开链接）、email（新建邮件）、
     * phoneNumber（呼叫）、address（导航前往）、dateTime（新建日程）。
     * 
     * AI菜单生效时，选中范围内需包括且仅包括一个完整的AI实体，才能展示对应的选项。该菜单项与
     * [TextMenuItemId]{@link ./../../@internal/component/ets/text_common:TextMenuItemId}中的askAI菜单项不同时出现。
     * 
     * 本功能仅在[copyOptions]{@link RichEditorAttribute.copyOptions}为CopyOptions.LocalDevice或CopyOptions.CROSS_DEVICE时生效。
     * 
     * 该接口依赖设备底层具有文本识别能力，否则设置不会生效。
     *
     * @param { boolean | undefined } enable - 是否启用文本选择AI菜单功能，true表示启用，false表示不启用。
     *     <br/>默认值：true。<br/>设置为undefined或null时，取默认值。
     * @returns { RichEditorAttribute }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 24 static
     */
    default enableSelectedDataDetector(enable: boolean | undefined): this;
    /**
     * 设置无输入时的提示文本。
     * 
     * 设置后，组件无内容时显示提示文本，用户开始输入内容后提示文本自动消失。
     * 
     * > **说明：**
     * >
     * > 从API version 18开始，该接口支持在
     * > [attributeModifier]{@link CommonMethod#attributeModifier}
     * > 中调用。
     *
     * @param { ResourceStr | undefined } value - 无输入时的提示文本。<br/>取值为undefined时，无提示文本。
     * @param { PlaceholderStyle | undefined } [style] - 提示文本的字体样式。<br/>取值为undefined或缺省时默认跟随主题。
     * @returns { RichEditorAttribute } 富文本编辑器的属性。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default placeholder(value: ResourceStr | undefined, style?: PlaceholderStyle | undefined): this;
    /**
     * 设置输入框光标、手柄颜色。
     *
     * @param { ResourceColor | undefined } value - 输入框光标、手柄颜色。<br/>取值为undefined时，按照默认值处理。<br/>默认值：'#007DFF'
     * @returns { RichEditorAttribute } 富文本编辑器的属性。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default caretColor(value: ResourceColor | undefined): this;
    /**
     * 设置文本选中的底板颜色。如果未设置不透明度，默认为20%不透明度。
     *
     * @param { ResourceColor | undefined } value - 文本选中的底板颜色。<br/>取值为undefined时，按照默认值处理。<br/>默认为20%不透明度。
     * @returns { RichEditorAttribute } 富文本编辑器的属性。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default selectedBackgroundColor(value: ResourceColor | undefined): this;
    /**
     * 组件内容的编辑状态发生变化时触发该回调函数。
     *
     * @param { Callback<boolean> | undefined } callback - 编辑状态变化时触发的回调。
     *     <br>true表示编辑态，false表示非编辑态。<br/>取值为undefined时，无回调。
     * @returns { RichEditorAttribute } returns 富文本编辑器的属性。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default onEditingChange(callback: Callback<boolean> | undefined): this;
    /**
     * 设置软键盘输入法回车键类型。
     * 
     * 设置后，软键盘回车键的图标和触发行为将根据指定类型变化，不同EnterKeyType对应不同的回车键样式。
     *
     * @param { EnterKeyType | undefined } value - 软键盘输入法回车键类型。<br/>取值为undefined时，按照默认值处理。<br/>默认为EnterKeyType.NEW_LINE。
     * @returns { RichEditorAttribute }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default enterKeyType(value: EnterKeyType | undefined): this;
    /**
     * 按下软键盘输入法回车键时触发该回调。
     *
     * @param { SubmitCallback | undefined } callback - 按下软键盘回车键时的回调，用于接收回车键类型和提交事件信息。<br/>取值为undefined时，无回调。
     * @returns { RichEditorAttribute }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default onSubmit(callback: SubmitCallback | undefined): this;
    /**
     * 在组件执行增删操作前，触发回调。
     * 
     * 与[onDidChange]{@link RichEditorAttribute#onDidChange}形成will/did时序模式：onWillChange在增删操作前触发，onDidChange在增删操作后触发；
     * onWillChange返回false时，组件不执行增删操作，onDidChange不会触发。两者可同时使用。
     * 
     * 使用[RichEditorStyledStringOptions]{@link RichEditorStyledStringOptions}构建的RichEditor组件不支持该回调。
     * 
     * > **说明：**
     * >
     * > 从API version 18开始，该接口支持在
     * > [attributeModifier]{@link CommonMethod#attributeModifier}
     * > 中调用。
     *
     * @param { Callback<RichEditorChangeValue, boolean> | undefined } callback - 文本内容即将变化时触发的函数。<br/>取值为undefined时，无回调。
     * @returns { RichEditorAttribute }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default onWillChange(callback: Callback<RichEditorChangeValue, boolean> | undefined): this;
    /**
     * 在组件执行增删操作后，触发回调。如果文本实际未发生增删，则不触发该回调。
     * 
     * 使用[RichEditorStyledStringOptions]{@link RichEditorStyledStringOptions}构建的RichEditor组件不支持该回调。
     * 
     * > **说明：**
     * >
     * > 从API version 18开始，该接口支持在
     * > [attributeModifier]{@link CommonMethod#attributeModifier}
     * > 中调用。
     *
     * @param { OnDidChangeCallback | undefined } callback - 内容变化后触发的函数。<br/>取值为undefined时，无回调。
     * @returns { RichEditorAttribute }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default onDidChange(callback: OnDidChangeCallback | undefined): this;
    /**
     * 剪切时触发回调。开发者可以通过该方法，覆盖系统默认行为，实现图文的剪切。
     * 
     * 使用[RichEditorStyledStringOptions]{@link RichEditorStyledStringOptions}构建的RichEditor组件，默认支持图文的剪切。
     *
     * @param { Callback<CutEvent> | undefined } callback - 定义用户剪切事件。<br/>取值为undefined时，无回调。
     * @returns { RichEditorAttribute } - 返回RichEditorAttribute实例。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default onCut(callback: Callback<CutEvent> | undefined): this;
    /**
     * 复制时触发回调。开发者可以通过该方法，覆盖系统默认行为，实现图文的复制。
     * 
     * 使用[RichEditorStyledStringOptions]{@link RichEditorStyledStringOptions}构建的RichEditor组件，默认支持图文的复制。
     *
     * @param { Callback<CopyEvent> | undefined } callback - 定义用户复制事件。<br/>取值为undefined时，无回调。
     * @returns { RichEditorAttribute } - 返回RichEditorAttribute实例。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default onCopy(callback: Callback<CopyEvent> | undefined): this;
    /**
     * 在组件绑定输入法前，触发回调。
     *
     * 适用于需要定制输入法行为的场景，如设置输入法扩展配置以实现特定输入模式、自定义输入法功能。
     *
     * 调用[IMEClient]{@link IMEClient}的[setExtraConfig]{@link IMEClient.setExtraConfig}方法设置输入法扩展信息。在绑定输入法成功后，
     * 输入法会收到扩展信息，输入法可以依据此信息实现自定义功能。
     * 
     * <!--Del-->
     * 
     * 从API版本26.0.0开始，在输入框将要绑定输入法前，可以通过`UIContext`的系统接口
     * [setKeyboardAppearanceConfig]{@link @ohos.arkui.UIContext:UIContext#setKeyboardAppearanceConfig}设置键盘的样式。<!--DelEnd-->
     *
     * @param { Callback<IMEClient> | undefined } callback - 在组件绑定输入法前触发的回调。
     *     <br>值为undefined时清除已绑定的回调事件。<br/>取值为undefined时，无回调。
     * @returns { RichEditorAttribute }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 24 static
     */
    default onWillAttachIME(callback: Callback<IMEClient> | undefined): this;
    /**
     * 设置系统默认菜单的扩展项，允许配置扩展项的文本内容、图标和回调方法。
     *
     * 与[bindSelectionMenu]{@link RichEditorAttribute#bindSelectionMenu}的区别：editMenuOptions在系统默认菜单风格基础上添加扩展项，触发条件不变，
     * 适合仅需扩展菜单项的场景；bindSelectionMenu完全自定义菜单风格和触发条件，适合需要深度自定义菜单的场景。
     *
     * 调用[disableMenuItems]{@link @ohos.arkui.UIContext:TextMenuController.disableMenuItems}或
     * [disableSystemServiceMenuItems]{@link @ohos.arkui.UIContext:TextMenuController.disableSystemServiceMenuItems}接口屏蔽文本
     * 选择菜单内的系统服务菜单项时，editMenuOptions接口内回调方法[onCreateMenu]{@link EditMenuOptions.onCreateMenu}的入参列表中不包含被屏蔽的菜单选项。
     *
     * @param { EditMenuOptions | undefined } editMenu - 扩展菜单选项。<br/>取值为undefined时，按照
     *     [editMenuOptions]{@link editMenuOptions}中的默认值处理。
     * @returns { RichEditorAttribute }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default editMenuOptions(editMenu: EditMenuOptions | undefined): this;
    /**
     * 设置RichEditor通过点击以外的方式获焦时，是否主动拉起软键盘。
     *
     * @param { boolean | undefined } isEnabled - 通过点击以外的方式获焦时，是否主动拉起软键盘。<br/>true表示主动拉起软键盘，false表示不主动拉起软键盘。<br/>取值为
     *     undefined时，按照默认值处理。<br/>默认值： true
     * @returns { RichEditorAttribute } - 返回RichEditorAttribute实例。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default enableKeyboardOnFocus(isEnabled: boolean | undefined): this;
    /**
     * 设置RichEditor是否支持触感反馈。
     * 
     * > **说明：**
     * >
     * > 从API version 20开始，该接口支持在
     * > [attributeModifier]{@link CommonMethod#attributeModifier}
     * > 中调用。
     *
     * @param { boolean | undefined } isEnabled - 控制触感反馈的开关。<br/>true表示开启触感反馈，false表示关闭触感反馈。<br/>取值为undefined时，按照默认值处理。<
     *     br/>默认值：true。<br/>**说明：**
     *     <br>触感反馈需应用具备ohos.permission.VIBRATE权限，用户已启用触感反馈，且系统硬件支持时才会生效。
     *     <br>不同设备品类对振动硬件的支持情况存在差异，无振动硬件的设备品类上触感反馈功能不可用。
     * @returns { RichEditorAttribute } - 返回RichEditorAttribute实例。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default enableHapticFeedback(isEnabled: boolean | undefined): this;
    /**
     * RichEditor滚动条的显示模式。
     * 
     * > **说明：**
     * >
     * > 从API version 18开始，该接口支持在
     * > [attributeModifier]{@link CommonMethod#attributeModifier}
     * > 中调用。
     *
     * @param { BarState | undefined } state - RichEditor滚动条的显示模式。<br/>取值为undefined时，按照默认值处理。<br/>默认值：BarState.Auto
     * @returns { RichEditorAttribute } - 返回RichEditorAttribute实例。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default barState(state: BarState | undefined): this;
    /**
     * 设置组件内容的最大长度。
     *
     * @param { int | undefined } maxLength - 内容的最大输入长度。当内容（包含文本、图片、Symbol和Builder）的总长度达到此值时，将无法继续添加内容。
     *     <br/>默认值：Infinity，可以无限输入，支持undefined类型。
     *     <br/>**说明：** <br/>取值范围：[0, +∞)。当不设置该属性或设置为undefined或负数时，取默认值Infinity；设置为0时，无法输入内容；
     *     设置小数时，取整数部分。
     * @returns { RichEditorAttribute } - 返回RichEditorAttribute实例。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default maxLength(maxLength: int | undefined): this;
    /**
     * 设置组件可显示的最大行数。
     *
     * @param { int | undefined } maxLines - 设置富文本可显示的最大行数。<br/>maxLines为可显示行数，当设置maxLines时，超出内容可滚动显示。<br/>同时设置组件高度和最大行数
     *     ，组件高度优先生效。<br/>取值为undefined时，按照默认值处理。<br/>默认值：UINT32_MAX，可以无限输入。 <br/>取值范围：(0, UINT32_MAX]
     * @returns { RichEditorAttribute } - 返回RichEditorAttribute实例。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default maxLines(maxLines: int | undefined): this;
    /**
     * 设置是否开启中文与西文的自动间距。
     * 
     * 适用于混排中英文内容（如新闻文章、技术文档）等需要改善中西文之间阅读体验的场景。开启后，中文字符与西文字符之间将自动插入间距；关闭后不自动插入间距。
     *
     * @param { boolean | undefined } enable - 是否开启中文与西文的自动间距。<br/>true为开启自动间距，false为不开启。<br/>取值为undefined时，按照默认值处理。
     *     <br/>默认值：false
     * @returns { RichEditorAttribute } - 返回RichEditorAttribute实例。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 24 static
     */
    default enableAutoSpacing(enable: boolean | undefined): this;
    /**
     * 设置键盘外观。
     * 
     * 适用于需要根据应用主题或沉浸式场景调整键盘视觉风格的场景，如深色模式下使用DARK外观。
     *
     * @param { KeyboardAppearance | undefined } appearance - 键盘外观。<br/>取值为undefined时，按照默认值处理。<br/>默认值：
     *     KeyboardAppearance.NONE_IMMERSIVE
     * @returns { RichEditorAttribute } - 返回RichEditorAttribute实例。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default keyboardAppearance(appearance: KeyboardAppearance | undefined): this;
    /**
     * 设置撤销还原时是否保留原内容的样式。
     * 
     * 使用[RichEditorStyledStringOptions]{@link RichEditorStyledStringOptions}构建RichEditor组件时，撤销还原时默认保留原内容样式，不受该接口设置的属性影响
     * 。
     *
     * @param { UndoStyle | undefined } style - 撤销还原是否保留原样式选项。默认值：UndoStyle.CLEAR_STYLE。
     * 
     * 设置为undefined或null时，取默认值。
     * @returns { RichEditorAttribute } - 返回RichEditorAttribute实例。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 24 static
     */
    default undoStyle(style: UndoStyle | undefined): this;
    /**
     * 设置组件滚动条颜色。
     *
     * @param { ColorMetrics | undefined } color - 设置组件滚动条颜色。<br />默认值：'#66182431'，显示为灰色。<br />**说明：** 设置异常值时按默认值处理。
     * @returns { RichEditorAttribute } - 返回RichEditorAttribute实例。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 24 static
     */
    default scrollBarColor(color: ColorMetrics | undefined): this;
    /**
     * 设置是否阻止返回键传递。
     * 
     * 适用于编辑内容未保存时阻止返回避免数据丢失、弹窗编辑等需要防止用户误操作退出编辑的场景。
     *
     * @param { boolean | undefined } isStopped - 是否阻止返回键。<br/>默认值：true，true表示阻止返回键，false表示不阻止返回键。<br/>**说明：** <br/>当不设置
     *     该属性或设置为undefined或设置异常值时，取默认值。
     * @returns { RichEditorAttribute } - 返回RichEditorAttribute实例。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default stopBackPress(isStopped: boolean | undefined): this;

    /**
     * 设置是否在首行和尾行增加间距以避免文字截断。
     * 
     * 适用于自定义字体行高较小导致文字被裁剪、紧凑排版等场景。不通过该接口设置，默认不增加间距。
     * 
     * 从API版本26.1.0开始，该接口与[fallbackLineSpacing]{@link RichEditorAttribute#fallbackLineSpacing}支持通过module.json5中配置
     * [metadata]{@link EntryAbility}字段统一开启，两个能力同时生效，不支持单独开启。配置后，[Text]{@link Text}、
     * [TextArea]{@link TextArea}、[TextInput]{@link TextInput}、[RichEditor]{@link RichEditor}、[Search]{@link Search}等文本类组件在未显式设置对应属性时默认按true处理；
     * 组件显式设置的值优先于metadata开关；未配置metadata的应用行为不变。配置如下：
     * ```json
     * "metadata": [
     *   {
     *     "name": "configTextStyleOptimizeFlagInArkUI",
     *     "value": "true"
     *   }
     * ]
     * ```
     *
     * @param { boolean | undefined } include - 是否在首行和尾行增加间距以避免文字截断。<br/>true表示在首行和尾行增加间距；false表示在首行和尾行不增加间距。<br/>设置为
     *     undefined时，首行和尾行不增加间距。
     * @returns { RichEditorAttribute } - 返回RichEditorAttribute实例。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default includeFontPadding(include: boolean | undefined): this;

    /**
     * 在多行文字叠加场景下，设置行高是否基于文字实际高度自适应。
     * 
     * 适用于混排不同字号文字、聊天消息气泡等需要避免文字重叠的场景。不通过该接口设置，默认行高不基于文字实际高度自适应。
     * 
     * 该接口依赖[RichEditorTextStyle]{@link RichEditorTextStyleResult}的lineHeight属性。当lineHeight设置值小于当前字号下文本渲染出的实际高度时，
     * fallbackLineSpacing属性将生效。
     * 
     * 从API版本26.1.0开始，该接口与[includeFontPadding]{@link RichEditorAttribute#includeFontPadding}支持通过module.json5中配置
     * [metadata]{@link EntryAbility}字段统一开启，两个能力同时生效，不支持单独开启。配置后，[Text]{@link Text}、
     * [TextArea]{@link TextArea}、[TextInput]{@link TextInput}、[RichEditor]{@link RichEditor}、[Search]{@link Search}等文本类组件在未显式设置对应属性时默认按true处理；
     * 组件显式设置的值优先于metadata开关；未配置metadata的应用行为不变。配置如下：
     * ```json
     * "metadata": [
     *   {
     *     "name": "configTextStyleOptimizeFlagInArkUI",
     *     "value": "true"
     *   }
     * ]
     * ```
     *
     * @param { boolean | undefined } enabled - 行高是否基于文字实际高度自适应。<br/>true表示行高基于文字实际高度自适应；false表示行高不基于文字实际高度自适应。<br/>设置为
     *     undefined时，行高不基于文字实际高度自适应。
     * @returns { RichEditorAttribute } - 返回RichEditorAttribute实例。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default fallbackLineSpacing(enabled: boolean | undefined): this;
    /**
     * 设置是否启用单行模式。未通过该接口设置时，默认不启用单行模式。
     * 
     * > **说明：**
     * >
     * > 单行模式不显示滚动条。
     * >
     * > 单行模式下换行符会显示为空格。
     *
     * @param { boolean | undefined } isEnable - 是否启用单行模式。<br/>true表示启用单行模式；false表示不启用单行模式。<br/>设置为undefined或null时，按照
     *     false处理，不启用单行模式。
     * @returns { RichEditorAttribute } - 返回RichEditorAttribute实例。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default singleLine(isEnable: boolean | undefined): this;
    /**
     * 设置是否开启行首标点符号压缩。
     * 
     * 适用于行首标点符号需要与正文内容对齐的场景。
     *
     * > **说明：**
     * >
     * > 行首标点符号默认不压缩。
     * >
     * > 支持压缩的标点符号，请参考[ParagraphStyle]{@link ./../../@ohos.graphics.text:text.ParagraphStyle}的行首压缩的标点范围。
     *
     * @param { boolean | undefined } enabled - 是否开启行首标点符号压缩。<br/>true表示开启行首标点符号压缩；false表示不开启行首标点符号压缩。<br/>设置为undefined时
     *     ，不开启行首标点符号压缩。
     * @returns { RichEditorAttribute } - 返回RichEditorAttribute实例。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default compressLeadingPunctuation(enabled: boolean | undefined): this;
    /**
     * 设置属性修改器。
     *
     * @param { AttributeModifier<RichEditorAttribute> | AttributeModifier<CommonMethod> | undefined } modifier.
     * @returns { RichEditorAttribute } - 返回RichEditorAttribute实例。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */    
    default attributeModifier(modifier: AttributeModifier<RichEditorAttribute> | AttributeModifier<CommonMethod> |
        undefined): this;

    /**
     * 设置 RichEditor 选项。
     *
     * @param { RichEditorOptions | RichEditorStyledStringOptions } options - RichEditor 构造函数选项。
     * @returns { RichEditorAttribute } - 返回RichEditorAttribute实例。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @unpublished
     * @stagemodelonly
     * @since 26.0.1 staticonly
     */
    default setRichEditorOptions(options: RichEditorOptions | RichEditorStyledStringOptions): this;

    /**
     * 设置拖动预览样式。
     * 
     * 适用于需要自定义拖拽内容外观的场景，如匹配应用主题风格的拖拽预览效果。
     *
     * @param { SelectedDragPreviewStyle | undefined } value - 拖动预览样式。如果设置为undefined，样式将被重置。
     * @returns { RichEditorAttribute }
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    default selectedDragPreviewStyle(value: SelectedDragPreviewStyle | undefined): this;
    /**
     * 设置文本排版时是否启用孤字优化。
     * 
     * 适用于长文排版、电子书阅读等需要避免段落末行仅剩一个字影响阅读体验的场景。不通过该接口设置，默认不启用孤字优化。
     * 
     * 孤字优化通过更高效地处理孤立字符（段落尾行首字符）来改善文本布局。启用后，它会调整换行点以尽可能避免孤立字符。孤字优化特性需在
     * [RichEditorParagraphStyle]{@link RichEditorParagraphStyle}的wordBreak属性为非BREAK_ALL并且待排版文本首个
     * [TextStyle]{@link ./../../@ohos.graphics.text:text.TextStyle}的
     * [locale]{@link ./../../@ohos.graphics.text:text.TextStyle}为“zh-Hans”或“zh-Hant”时生效。
     *
     * @param { boolean | undefined } enabled - 段落最后一行是否启用孤字优化。<br/>true表示启用孤字优化，false表示不启用孤字优化。设置为undefined或null时，不启用孤字
     *     优化。
     * @returns { RichEditorAttribute } - 返回RichEditorAttribute实例。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @since 26.0.0 static
     */
    default orphanCharOptimization(enabled: boolean | undefined): this;
    /**
     * 设置当文本宽度超过内容区宽度时是否启用水平滚动。
     * 
     * 适用于需要显示长文本内容（如代码片段、长URL等）而不希望自动换行的场景。不通过该接口设置，默认禁用水平滚动。
     *
     * @param { boolean | undefined } enabled - 是否启用水平滚动。<br/>true表示启用水平滚动，false表示禁用水平滚动，文本将自动换行。设置为undefined或null时，不启用水
     *     平滚动。
     * @returns { RichEditorAttribute } - 返回RichEditorAttribute实例。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 26.0.0 static
     */
    default horizontalScrolling(enabled: boolean | undefined): this;
    /**
     * 设置是否启用行尾标点符号悬挂。
     * 
     * 启用后，允许行尾单个标点符号超出排版宽度而不换行，适用于需要避免行尾标点符号换行至下一行行首以提升排版美观度的场景。不通过该接口设置，默认标点符号不悬挂。
     *
     * @param { boolean | undefined } enabled - 是否启用行尾标点符号悬挂。<br/>true表示启用行尾标点符号悬挂，false表示不启用行尾标点符号悬挂。设置为undefined或null时
     *     ，不启用标点符号悬挂。
     * @returns { RichEditorAttribute } - 返回RichEditorAttribute实例。
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 26.0.0 static
     */
    default punctuationOverflow(enabled: boolean | undefined): this;
}
/**
 * 定义用户剪切事件。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface CutEvent {
    /**
     * 阻止系统默认剪切事件。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    preventDefault(): void;
}
/**
 * 定义用户复制事件。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface CopyEvent {
    /**
     * 阻止系统默认复制事件。
     *
     * 省略时，执行系统默认复制行为。
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    preventDefault(): void;
}
/**
 * Url信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export declare interface RichEditorUrlStyle {
    /**
     * url地址。
     * 
     * 默认值：undefined
     *
     * @syscap SystemCapability.ArkUI.ArkUI.Full
     * @stagemodelonly
     * @since 23 static
     */
    url?: ResourceStr;
}
/**
 * 软键盘按下回车键时的回调事件。
 *
 * @param { EnterKeyType } enterKey - 软键盘输入法回车键类型。具体类型见EnterKeyType枚举说明。
 * @param { SubmitEvent } event - 当提交的时候，提供保持组件编辑状态的方法。EnterKeyType指定为NEW_LINE时，默认保持编辑态。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export type SubmitCallback = (enterKey: EnterKeyType, event: SubmitEvent) => void;
/**
 * 自定义选择菜单弹出时触发的回调事件。
 *
 * @param { int } start - 选中内容的起始位置。
 * @param { int } end - 选中内容的终止位置。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export type MenuOnAppearCallback = (start: int, end: int) => void;
/**
 * 自定义选择菜单显示或隐藏时触发的回调事件。
 *
 * @param { int } start - 选中内容的起始位置。
 * @param { int } end - 选中内容的终止位置。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export type MenuCallback = (start: int, end: int) => void;
/**
 * 粘贴完成前，触发回调。
 *
 * @param { PasteEvent } [event] - 定义用户粘贴事件。省略时，不接收粘贴事件信息。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export type PasteEventCallback = (event?: PasteEvent) => void;
/**
 * 鼠标悬浮触发回调。
 *
 * @param { boolean } status - 表示鼠标是否悬浮在组件上。true表示鼠标悬浮在组件上，false表示鼠标离开组件。
 * @param { HoverEvent } event - 鼠标悬浮事件对象，包含悬浮事件的详细信息（如鼠标位置等）。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 */
export type OnHoverCallback = (status: boolean, event: HoverEvent) => void;

/**
 * 创建富文本组件。
 *
 * @param { RichEditorOptions | RichEditorStyledStringOptions } options
 * @returns { RichEditorAttribute }
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @since 23 static
 * @noninterop
 */
@ComponentBuilder
export declare function RichEditor(
    options: RichEditorOptions | RichEditorStyledStringOptions, 
): RichEditorAttribute

/**
 * 创建富文本组件。
 *
 * @param { CustomBuilderT<RichEditorAttribute> } style - RichEditor attribute instance
 * @returns { RichEditorAttribute }
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @unpublished
 * @stagemodelonly
 * @since 26.0.1 staticonly
 * @noninterop
 */
@Builder
export declare function RichEditor(
    style: CustomBuilderT<RichEditorAttribute>,
): RichEditorAttribute;