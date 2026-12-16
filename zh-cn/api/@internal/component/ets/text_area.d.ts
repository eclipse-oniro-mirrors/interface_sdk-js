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
 * TextArea组件的控制器继承自[TextContentControllerBase]{@link TextContentControllerBase}，涉及的接口有
 * [getTextContentRect]{@link TextContentControllerBase#getTextContentRect}、
 * [getTextContentLineCount]{@link TextContentControllerBase#getTextContentLineCount}、
 * [getCaretOffset]{@link TextContentControllerBase#getCaretOffset}、[addText]{@link TextContentControllerBase#addText}、
 * [deleteText]{@link TextContentControllerBase#deleteText}、[getSelection]{@link TextContentControllerBase#getSelection}
 * 、[clearPreviewText]{@link TextContentControllerBase#clearPreviewText}、
 * [setStyledPlaceholder]{@link TextContentControllerBase#setStyledPlaceholder}、
 * [deleteBackward]{@link TextContentControllerBase#deleteBackward}、
 * [scrollToVisible]{@link TextContentControllerBase#scrollToVisible}<!--Del-->以及系统接口
 * [getText]{@link TextContentControllerBase#getText}<!--DelEnd-->。
 *
 * ###### 导入对象
 *
 * ```ts
 * controller: TextAreaController = new TextAreaController();
 * ```
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full [since 10]
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 8 dynamic
 */
declare class TextAreaController extends TextContentControllerBase {
  /**
   * TextAreaController的构造函数。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  constructor();

  /**
   * 设置输入光标的位置。
   *
   * @param { number } value - 从字符串开始到光标所在位置的字符长度。
   *     <br>当value<0时，按照0处理。当value>字符串长度时，按照字符串长度处理。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  caretPosition(value: number): void;

  /**
   * 组件在获焦状态下，调用该接口设置文本选择区域并高亮显示，且只有在selectionStart小于selectionEnd时，文字才会被选取、高亮显示。
   *
   * @param { number } selectionStart - 文本选择区域起始位置，文本框中文字的起始位置为0。
   *     <br>当selectionStart小于0时，按0处理；当selectionStart大于文字最大长度时，按照文字最大长度处理。
   *     <br>
   * @param { number } selectionEnd - 文本选择区域结束位置。
   *     <br>当selectionEnd小于0时，按0处理；当selectionEnd大于文字最大长度时，按照文字最大长度处理。
   *     <br>
   * @param { SelectionOptions } [options] - 选中文字时的配置。
   *     <br>默认值：MenuPolicy.DEFAULT
   *     <br> [since 12]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  setTextSelection(selectionStart: number, selectionEnd: number, options?: SelectionOptions): void;

  /**
   * 退出编辑态。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  stopEditing(): void;
}

/**
 * TextArea初始化参数。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 7 dynamic
 */
declare interface TextAreaOptions {
  /**
   * 设置无输入时的提示文本。输入内容后，提示文本不显示。
   *
   * 仅设置placeholder属性时，手柄依然跟随拖动，手柄松开后光标停留在文字开头位置。
   *
   * 默认值：空字符串，不设置时不显示提示文本。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  placeholder?: ResourceStr;

  /**
   * 设置输入框当前的文本内容。默认值：空字符串。
   *
   * 建议通过onChange事件将状态变量与文本实时绑定，
   *
   * 避免组件刷新时TextArea中的文本内容异常。
   *
   * 从API version 10开始，该参数支持[$$](docroot://ui/state-management/arkts-two-way-sync.md)双向绑定变量。
   *
   * 从API version 18开始，该参数支持[!!](docroot://ui/state-management/arkts-new-binding.md#系统组件参数双向绑定)双向绑定变量。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  text?: ResourceStr;

  /**
   * 设置TextArea控制器。不设置时，组件使用内部默认控制器，但无法调用控制器相关方法。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  controller?: TextAreaController;
}

/**
 * 多行文本输入框组件，当输入的文本内容超过组件宽度时会自动换行显示，适用于评论输入、反馈表单、内容编辑等需要多行文本输入的场景。
 *
 * 高度未设置时，组件无默认高度，自适应内容高度。宽度未设置时，默认撑满最大宽度。
 *
 * > **说明：**
 * >
 * > - 该组件从API version 7开始支持。后续版本的新增接口，采用上角标单独标记接口的起始版本。
 * >
 * > - 如需设置触摸文本组件外部时是否清除文本选中和手柄，可使用
 * > [setTextSelectionClearPolicy]{@link @ohos.arkui.UIContext:UIContext.setTextSelectionClearPolicy}接口。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 7 dynamic
 * @noninterop
 */
interface TextAreaInterface {
  /**
   *
   * 定义TextArea组件构造函数。
   *
   * @param { TextAreaOptions } value - TextArea组件参数。默认值：详见TextAreaOptions。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  (value?: TextAreaOptions): TextAreaAttribute;
}

/**
 * 多行文本输入框类型。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare enum TextAreaType {
  /**
   * 基本输入模式，无特殊限制。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  NORMAL = 0,

  /**
   * 纯数字输入模式。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  NUMBER = 2,

  /**
   * 电话号码输入模式。
   *
   * 支持输入数字、空格、+ 、-、*、#、(、)，长度不限。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  PHONE_NUMBER = 3,

  /**
   * 邮箱地址输入模式。
   *
   * 支持数字，字母，下划线、小数点、!、#、$、%、&、'、*、+、-、/、=、?、^、`、{、|、}、~，以及@字符（只能存在一个@字符）。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  EMAIL = 5,

  /**
   * 带小数点的数字输入模式。
   *
   * 支持数字，小数点（只能存在一个小数点）。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  NUMBER_DECIMAL = 12,

  /**
   * 带URL的输入模式，无特殊限制。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  URL = 13,

  /**
   * 验证码输入模式，无特殊限制。该模式下组件获焦后会默认拉起系统输入法。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 20 dynamic
   */
  ONE_TIME_CODE = 14
}

/**
 * 软键盘按下回车键时的回调事件。
 *
 * @param { EnterKeyType } enterKeyType - 软键盘输入法回车键类型。
 *     <br>类型为EnterKeyType.NEW_LINE时不触发onSubmit。
 * @param { SubmitEvent } [event] - 提交事件。用于获取提交事件的详细信息。不传入此参数时，无法获取提交事件的详细信息。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 14 dynamic
 */
declare type TextAreaSubmitCallback = (enterKeyType: EnterKeyType, event?: SubmitEvent) => void;

/**
 * 除支持[通用属性]{@link CommonMethod}，还支持以下属性：
 *
 * > **说明：**
 * >
 * > [通用属性padding]{@link CommonMethod#padding}的默认值为
 *
 * {
 *
 * &nbsp;top: '8vp',
 *
 * &nbsp;right: '16vp',
 *
 * &nbsp;bottom: '8vp',
 *
 * &nbsp;left: '16vp'
 *
 * }
 *
 * > 从API version 11开始，多行输入框可设置.width('auto')使组件宽度自适应文本宽度，自适应时组件宽度受constraintSize属性以及父容器传递的最大最小宽度限制，其余使用方式参考
 * > [尺寸设置]{@link CommonMethod}。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 7 dynamic
 * @noninterop
 */
declare class TextAreaAttribute extends CommonMethod<TextAreaAttribute> {
  /**
   * 设置placeholder文本颜色。未通过该接口设置时，默认placeholder文本颜色跟随主题，深色模式下显示为#ffffff（白色），浅色模式下显示为#000000（黑色）。
   *
   * @param { ResourceColor } value - placeholder文本颜色。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  placeholderColor(value: ResourceColor): TextAreaAttribute;

  /**
   * 设置placeholder文本样式，包括字体大小、字体粗细、字体族、字体风格。未通过该接口设置时，默认placeholder文本样式为：字体大小14fp，字体粗细FontWeight.Normal，字体族HarmonyOS
   * Sans，字体风格FontStyle.Normal。
   *
   * > **说明：**
   * >
   * > 可以使用[loadFontSync]{@link @ohos.graphics.text:text.FontCollection#loadFontSync}注册自定义字体。
   *
   * @param { Font } value - placeholder文本样式，包括字体大小、字体粗细、字体族、字体风格。用于自定义placeholder文本的显示样式。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  placeholderFont(value: Font): TextAreaAttribute;

  /**
   * 设置输入法回车键类型。未通过该接口设置时，默认输入法回车键类型为EnterKeyType.NEW_LINE。
   *
   * > **说明：**
   * >
   * > 从API version 12开始，该接口支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { EnterKeyType } value - 输入法回车键类型。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  enterKeyType(value: EnterKeyType): TextAreaAttribute;

  /**
   * 设置文本在输入框中的水平对齐方式。未通过该接口设置时，默认文本在输入框中的水平对齐方式为TextAlign.Start。
   *
   * 支持TextAlign.Start、TextAlign.Center和TextAlign.End。从API version 11开始，新增TextAlign.JUSTIFY选项。
   *
   * 可通过[align]{@link CommonMethod#align(value: Alignment)}属性控制文本段落在垂直方向上的位置，此组件中不可通过align属性控制文本段落在水平方向上的位置。
   *
   * - Alignment.TopStart、Alignment.Top、Alignment.TopEnd：内容顶部对齐。
   * - Alignment.Start、Alignment.Center、Alignment.End：内容垂直居中。
   * - Alignment.BottomStart、Alignment.Bottom、Alignment.BottomEnd：内容底部对齐。
   *
   * 当textAlign属性设置为TextAlign.JUSTIFY时，最后一行文本不参与两端对齐，为水平对齐首部效果。
   *
   * @param { TextAlign } value - 文本在输入框中的水平对齐方式。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  textAlign(value: TextAlign): TextAreaAttribute;

  /**
   * 设置输入框光标颜色。当同时设置caretColor属性和caretStyle属性中的color参数时，后设置的属性值生效。例如，先设置caretColor再设置caretStyle.color，则caretStyle.color生
   * 效；反之，先设置caretStyle.color再设置caretColor，则caretColor生效。未通过该接口设置时，默认输入框光标颜色为'#007DFF'（蓝色）。
   *
   * @param { ResourceColor } value - 输入框光标颜色。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  caretColor(value: ResourceColor): TextAreaAttribute;

  /**
   * 设置字体颜色。未通过该接口设置时，默认字体颜色跟随主题。
   *
   * @param { ResourceColor } value - 字体颜色，用于自定义输入文本的颜色。
   *     <br>**说明：** 当同时设置[shaderStyle]{@link TextAreaAttribute#shaderStyle}时，shaderStyle优先级更高，fontColor不生效。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  fontColor(value: ResourceColor): TextAreaAttribute;

  /**
   * 设置字体大小。未通过该接口设置时，默认字体大小为16fp。Wearable设备上默认字体大小为18fp。
   *
   * @param { Length } value - 字体大小。fontSize为number类型时，使用fp单位。不支持设置百分比字符串。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  fontSize(value: Length): TextAreaAttribute;

  /**
   * 设置字体样式。未通过该接口设置时，默认字体样式为FontStyle.Normal。
   *
   * @param { FontStyle } value - 字体样式。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  fontStyle(value: FontStyle): TextAreaAttribute;

  /**
   * 设置文本的字体粗细，设置过大可能会在不同字体下有截断。未通过该接口设置时，默认文本的字体粗细为FontWeight.Normal。
   *
   * @param { number | FontWeight | string } value - 文本的字体粗细
   *     <br>number类型取值[100, 900]，取值间隔为100，取值越大，字体越粗。string类型仅支持number类型取值的字符串形式，例如“400”，以及“bold”、“bolder”、“lighter”、“
   *     regular”、“medium”，分别对应FontWeight中相应的枚举值。设置过大可能会在不同字体下有截断。传入超出取值范围或不符合间隔要求的值时按400处理。
   *     <br>从API version 20开始，支持Resource类型。 [since 7 - 19]
   * @param { number | FontWeight | ResourceStr } value - 文本的字体粗细
   *     <br>number类型取值[100, 900]，取值间隔为100，取值越大，字体越粗。string类型仅支持number类型取值的字符串形式，例如“400”，以及“bold”、“bolder”、“lighter”、“
   *     regular”、“medium”，分别对应FontWeight中相应的枚举值。设置过大可能会在不同字体下有截断。传入超出取值范围或不符合间隔要求的值时按400处理。
   *     <br>从API version 20开始，支持Resource类型。 [since 20]
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  fontWeight(value: number | FontWeight | ResourceStr): TextAreaAttribute;

  /**
   * 设置字体列表。
   *
   * > **说明：**
   * >
   * > 可以使用[loadFontSync]{@link @ohos.graphics.text:text.FontCollection#loadFontSync}注册自定义字体。
   *
   * @param { ResourceStr } value - 字体列表。默认字体'HarmonyOS Sans'。
   *     <br>使用多个字体时，请用逗号','分隔，字体的优先级按顺序生效。例如：'Arial,HarmonyOS Sans'。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  fontFamily(value: ResourceStr): TextAreaAttribute;

  /**
   * 设置文本超长时的显示方式。未通过该接口设置时，默认文本超长时的显示方式为TextOverflow.Clip。
   *
   * 内联模式，主动配置textOverflow才会生效按[maxLines]{@link TextAreaAttribute#maxLines(value: number)}截断效果，不配置时，默认不截断。
   *
   * 文本截断是按字截断。例如，英文以单词为最小单位进行截断，若需要以字母为单位进行截断，[wordBreak]{@link @global:WordBreak}属性可设置为WordBreak.BREAK_ALL。
   *
   * 当textOverflow设置为TextOverflow.None、TextOverflow.Clip、TextOverflow.Ellipsis时，需配合
   * [maxLines]{@link TextAreaAttribute#maxLines(value: number)}使用，单独设置不生效。设置TextOverflow.None与TextOverflow.Clip效果一样。
   *
   * > **说明：**
   * >
   * > TextArea组件不支持设置TextOverflow.MARQUEE模式，当设置为TextOverflow.MARQUEE模式时，显示为TextOverflow.Clip。
   *
   * @param { TextOverflow } value - 文本超长时的显示方式。
   *     <br>内联模式需主动配置才生效，设置为None、Clip、Ellipsis时需配合maxLines使用，单独设置不生效。
   *     <br>不支持TextOverflow.MARQUEE模式，设置为MARQUEE时显示为Clip。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  textOverflow(value: TextOverflow): TextAreaAttribute;

  /**
   * 设置首行文本缩进。未通过该接口设置时，默认首行文本缩进为0。
   *
   * @param { Dimension } value - 首行文本缩进。
   *     <br>单位：[vp](docroot://reference/apis-arkui/arkui-ts/ts-pixel-units.md#基本像素单位)
   *     <br>取值范围：大于等于0。设置负数时，按默认值处理。
   * @returns { TextAreaAttribute } The attribute of the text.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  textIndent(value: Dimension): TextAreaAttribute;

  /**
   * 通过正则表达式设置输入过滤器。匹配表达式的输入允许显示，不匹配的输入将被过滤。
   *
   * 单字符输入场景仅支持单字符匹配，多字符输入场景支持字符串匹配，例如粘贴。
   *
   * 从API version 11开始，设置inputFilter且输入的字符不为空字符，会导致[type]{@link TextAreaAttribute#type}接口附带的文本过滤效果失效。
   *
   * @param { ResourceStr } value - 正则表达式。
   * @param { function } error - 正则匹配失败时，返回被过滤的内容。正则匹配成功时，无返回。不传入时，不处理被过滤的内容。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  inputFilter(value: ResourceStr, error?: (value: string) => void): TextAreaAttribute;

  /**
   * 设置光标风格。
   *
   * @param { CaretStyle } value - 光标的风格，用于自定义光标的显示样式，包括宽度和颜色。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  caretStyle(value: CaretStyle): TextAreaAttribute;

  /**
   * 设置文本选中高亮颜色。如果未设置不透明度或设置为完全不透明，默认使用20%不透明度。
   *
   * @param { ResourceColor } value - 文本选中高亮颜色。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  selectedBackgroundColor(value: ResourceColor): TextAreaAttribute;

  /**
   * 按下软键盘输入法回车键时，触发该回调。
   *
   * @param { function } callback - callback of the listened event.
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  onSubmit(callback: (enterKey: EnterKeyType) => void): TextAreaAttribute;

  /**
   * 输入内容发生变化时，触发该回调。
   *
   * 在本回调中，若执行了光标操作，需要开发者在预上屏场景下依据[EditableTextOnChangeCallback]{@link EditableTextOnChangeCallback}的previewText参数调整光标逻
   * 辑，以适应预上屏场景。
   *
   * > **说明：**
   * >
   * > onWillChange和onChange形成will/did时序模式：
   * >
   * > - onWillChange在文本变更前触发，可通过返回false拦截变更；返回true则允许变更，随后触发onChange。
   * >
   * > - onChange在变更完成后触发，无法拦截。
   * >
   * > - 两者可以同时使用，onWillChange用于拦截控制，onChange用于获取变更结果。
   *
   * @param { function } callback - 当前输入文本内容变化时的回调。 [since 7 - 11]
   * @param { EditableTextOnChangeCallback } callback - 当前输入文本内容变化时的回调。 [since 12]
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  onChange(callback: EditableTextOnChangeCallback): TextAreaAttribute;

  /**
   * 文本选择的位置或编辑状态下光标位置发生变化时，触发该回调。
   *
   * @param { function } callback - callback of the listened event.
   * @returns { TextAreaAttribute } returns the instance of the TextAreaAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  onTextSelectionChange(callback: (selectionStart: number, selectionEnd: number) => void): TextAreaAttribute;

  /**
   * 文本内容滚动时，触发该回调。
   *
   * @param { function } callback - callback of the listened event.
   * @returns { TextAreaAttribute } returns the instance of the TextAreaAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  onContentScroll(callback: (totalOffsetX: number, totalOffsetY: number) => void): TextAreaAttribute;

  /**
   * 输入状态变化时，触发该回调。有光标时为编辑态，无光标时为非编辑态。
   *
   * @param { function } callback - Triggered when the text area status changes.
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  onEditChange(callback: (isEditing: boolean) => void): TextAreaAttribute;

  /**
   * 进行复制操作时，触发该回调。
   *
   * > **说明：**
   * >
   * > onWillCopy和onCopy形成will/did时序模式：
   * >
   * > - onWillCopy在复制操作前触发，可通过返回false拦截复制操作；返回true则允许复制，随后触发onCopy。
   * >
   * > - onCopy在复制操作完成后触发，无法拦截。
   * >
   * > - 两者可以同时使用，onWillCopy用于拦截控制，onCopy用于获取复制结果。
   *
   * @param { function } callback - Called when using the Clipboard menu.
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  onCopy(callback: (value: string) => void): TextAreaAttribute;

  /**
   * 在进行复制操作前，触发该回调。
   *
   * > **说明：**
   * >
   * > onWillCopy和onCopy形成will/did时序模式：
   * >
   * > - onWillCopy在复制操作前触发，可通过返回false拦截复制操作；返回true则允许复制，随后触发onCopy。
   * >
   * > - onCopy在复制操作完成后触发，无法拦截。
   * >
   * > - 两者可以同时使用，onWillCopy用于拦截控制，onCopy用于获取复制结果。
   *
   * @param { Callback<string, boolean> } callback - 复制操作前的回调。回调参数为将要被复制的文本内容（string类型）。回调返回boolean值：true表示允许文本被复制，false
   *     表示不允许文本被复制。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  onWillCopy(callback: Callback<string, boolean>): TextAreaAttribute;

  /**
   * 进行剪切操作时，触发该回调。
   *
   * > **说明：**
   * >
   * > onWillCut和onCut形成will/did时序模式：
   * >
   * > - onWillCut在剪切操作前触发，可通过返回false拦截剪切操作；返回true则允许剪切，随后触发onCut。
   * >
   * > - onCut在剪切操作完成后触发，无法拦截。
   * >
   * > - 两者可以同时使用，onWillCut用于拦截控制，onCut用于获取剪切结果。
   *
   * @param { function } callback - Called when using the Clipboard menu.
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  onCut(callback: (value: string) => void): TextAreaAttribute;

  /**
   * 在进行剪切操作前，触发该回调。
   *
   * > **说明：**
   * >
   * > onWillCut和onCut形成will/did时序模式：
   * >
   * > - onWillCut在剪切操作前触发，可通过返回false拦截剪切操作；返回true则允许剪切，随后触发onCut。
   * >
   * > - onCut在剪切操作完成后触发，无法拦截。
   * >
   * > - 两者可以同时使用，onWillCut用于拦截控制，onCut用于获取剪切结果。
   *
   * @param { Callback<string, boolean> } callback - 剪切操作前的回调。回调参数为将要被剪切的文本内容（string类型）。回调返回boolean值：true表示允许文本被剪切，false
   *     表示不允许文本被剪切。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  onWillCut(callback: Callback<string, boolean>): TextAreaAttribute;

  /**
   * 进行粘贴操作时，触发该回调。
   *
   * @param { function } callback - Called when using the Clipboard menu.
   * @returns { TextAreaAttribute } returns the instance of the TextAreaAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  onPaste(callback: (value: string, event: PasteEvent) => void): TextAreaAttribute;

  /**
   * 设置输入的文本是否可复制。设置CopyOptions.None时，只支持粘贴和全选。未通过该接口设置时，默认输入的文本可复制（CopyOptions.LocalDevice，支持设备内复制）。
   *
   * 设置CopyOptions.None时，不支持拖拽操作。[enableSelectedDataDetector]{@link TextAreaAttribute#enableSelectedDataDetector}功能需要
   * CopyOptions为CopyOptions.LocalDevice或CopyOptions.CROSS_DEVICE时才生效。
   *
   * @param { CopyOptions } value - 输入的文本是否可复制。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  copyOption(value: CopyOptions): TextAreaAttribute;

  /**
   * 设置TextArea通过点击以外的方式获焦时，是否主动拉起软键盘。未通过该接口设置时，默认通过点击以外的方式获焦时主动拉起软键盘。
   *
   * 从API version 10开始，获焦默认绑定输入法。
   *
   * @param { boolean } value - 通过点击以外的方式获焦时，是否主动拉起软键盘。
   *     <br>true表示主动拉起，false表示不主动拉起。
   * @returns { TextAreaAttribute } Returns the instance of the TextAreaAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  enableKeyboardOnFocus(value: boolean): TextAreaAttribute;

  /**
   * 设置文本的最大输入字符数。到达文本最大字符限制，将无法继续输入字符。未通过该接口设置时，默认不设置最大输入字符数限制。
   *
   * @param { number } value - 文本的最大输入字符数。
   *     <br>取值范围：[0, UINT32_MAX]。当value<0时，不设限制。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  maxLength(value: number): TextAreaAttribute;

  /**
   * 设置当输入的字符数超过阈值时显示计数器，阈值通过InputCounterOptions配置。未调用showCounter接口时，默认不显示计数器。
   *
   * 参数value为true时，才能设置options，文本框开启计数器功能，需要配合maxLength（设置最大字符限制）一起使用，未设置maxLength时计数器功能不生效。字符计数器显示的效果是当前输入字符数/最大可输入字符数。
   *
   * 当输入字符数大于最大字符数乘以InputCounterOptions中的thresholdPercentage百分比值时，显示字符计数器。如果用户设置计数器时不设置InputCounterOptions，那么当前输入字符数超过最大字符数时，边框和计数器下标将变为红色。用户同时设置参数value为true和
   * InputCounterOptions，当InputCounterOptions中的thresholdPercentage数值在有效区间[1, 100]内，且输入字符数超过最大字符数时，边框和计数器下标将变为红色，框体抖动；InputCounterOptions中的highlightBorder设置为
   * false时，则不显示红色边框。内联模式下字符计数器不显示。
   *
   * [示例2（设置计数器）](docroot://reference/apis-arkui/arkui-ts/ts-basic-components-textarea.md#示例2设置计数器)展示了设置showCounter的效果。
   *
   * @param { boolean } value - 是否显示计数器。
   *     <br>true表示显示计数器，false表示不显示。
   * @param { InputCounterOptions } options - 计数器的配置项，用于自定义计数器的显示阈值（thresholdPercentage）和红色边框（highlightBorder）。不传入时，计数器在
   *     输入字符数达到最大字符数时显示，边框和计数器下标默认变为红色。 [since 11]
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  showCounter(value: boolean, options?: InputCounterOptions): TextAreaAttribute;

  /**
   * 设置文本框多态样式，内联输入风格只支持TextAreaType.NORMAL类型。未通过该接口设置时，默认文本框多态样式为TextContentStyle.DEFAULT。
   *
   * @param { TextContentStyle } value - 文本框多态样式。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  style(value: TextContentStyle): TextAreaAttribute;

  /**
   * 设置输入框滚动条的显示模式。未通过该接口设置时，默认输入框滚动条的显示模式为BarState.Auto。
   *
   * @param { BarState } value - 输入框滚动条的显示模式。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 23]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  barState(value: BarState): TextAreaAttribute;

  /**
   * 设置滚动条的颜色。未通过该接口设置时，默认滚动条的颜色为'#66182431'，表示深灰色（不透明度为40%），显示为灰色。
   *
   * @param { ColorMetrics | undefined } thumbColor - 滚动条的颜色。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 22 dynamic
   */
  scrollBarColor(thumbColor: ColorMetrics | undefined): TextAreaAttribute;

  /**
   * 设置是否不弹出系统文本选择菜单。未通过该接口设置时，默认弹出系统文本选择菜单。
   *
   * @param { boolean } value - 是否不弹出系统文本选择菜单。
   *     <br>设置为true时，单击输入框光标、长按输入框、双击输入框、三击输入框或者右键输入框，不弹出系统文本选择菜单。
   *     <br>设置为false时，弹出系统文本选择菜单。
   *     <br>**说明：** 设置为true时，即使[setTextSelection]{@link TextAreaController#setTextSelection}方法中options设置为
   *     MenuPolicy.SHOW，也不会弹出菜单。
   * @returns { TextAreaAttribute } returns the instance of the TextAreaAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  selectionMenuHidden(value: boolean): TextAreaAttribute;

  /**
   * 设置文本最小显示字号。string类型支持number类型取值的字符串形式，可以附带单位，例如"10"、"10fp"。
   *
   * 需配合[maxFontSize]{@link TextAreaAttribute#maxFontSize}以及[maxLines]{@link TextAreaAttribute#maxLines(value: number)}或
   * 布局大小限制使用，单独设置不生效。
   *
   * 自适应字号生效时，fontSize设置不生效。
   *
   * minFontSize小于或等于0时，自适应字号不生效，此时按照[fontSize]{@link TextAreaAttribute#fontSize}属性的值生效，未设置时按照其默认值生效。
   *
   * @param { number | string | Resource } value - 文本最小显示字号。
   *     <br>需配合maxFontSize以及maxLines或布局大小限制使用，单独设置不生效。
   *     <br>取值范围：(0, maxFontSize]。超出取值范围时按照fontSize属性值生效。
   *     <br>单位：[fp](docroot://reference/apis-arkui/arkui-ts/ts-pixel-units.md#基本像素单位)
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  minFontSize(value: number | string | Resource): TextAreaAttribute;

  /**
   * 设置文本最大显示字号。string类型支持number类型取值的字符串形式，可以附带单位，例如"10"、"10fp"。
   *
   * 需配合[minFontSize]{@link TextAreaAttribute#minFontSize}以及[maxLines]{@link TextAreaAttribute#maxLines(value: number)}或
   * 布局大小限制使用，单独设置不生效。
   *
   * 自适应字号生效时，fontSize设置不生效。
   *
   * maxFontSize小于等于0或者maxFontSize小于minFontSize时，自适应字号不生效，此时按照[fontSize]{@link TextAreaAttribute#fontSize}属性的值生效，未设置时按照其
   * 默认值生效。
   *
   * @param { number | string | Resource } value - 文本最大显示字号。
   *     <br>需配合minFontSize以及maxLines或布局大小限制使用，单独设置不生效。
   *     <br>取值范围：(0, +∞)。超出取值范围时按照fontSize属性值生效。
   *     <br>单位：[fp](docroot://reference/apis-arkui/arkui-ts/ts-pixel-units.md#基本像素单位)
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  maxFontSize(value: number | string | Resource): TextAreaAttribute;

  /**
   * 设置文本自适应高度的方式。未通过该接口设置时，默认文本自适应高度的方式为TextHeightAdaptivePolicy.MAX_LINES_FIRST。
   *
   * 当设置为TextHeightAdaptivePolicy.MAX_LINES_FIRST时，优先使用[maxLines]{@link TextAreaAttribute#maxLines(value: number)}属性来调整文
   * 本高度。如果使用maxLines属性的布局大小超过了布局约束，则尝试在[minFontSize]{@link TextAreaAttribute#minFontSize}和
   * [maxFontSize]{@link TextAreaAttribute#maxFontSize}的范围内缩小字体以显示更多文本。
   *
   * 组件设置为内联输入风格时，编辑态与非编辑态的字体大小可能不一致。
   *
   * 当设置为TextHeightAdaptivePolicy.MIN_FONT_SIZE_FIRST时，优先使用minFontSize属性来调整文本高度。如果使用minFontSize属性可以将文本布局在一行中，则尝试在
   * minFontSize和maxFontSize的范围内增大字体并使用最大可能的字体大小。
   *
   * 当设置为TextHeightAdaptivePolicy.LAYOUT_CONSTRAINT_FIRST时，优先使用布局约束来调整文本高度。如果布局大小超过布局约束，则尝试在minFontSize和maxFontSize的范围内缩
   * 小字体以满足布局约束。
   *
   * @param { TextHeightAdaptivePolicy } value - 文本自适应高度的方式。
   *     <br>MAX_LINES_FIRST优先使用maxLines调整高度，超出布局约束时在minFontSize和maxFontSize范围内缩小字体；MIN_FONT_SIZE_FIRST优先使用minFontSize调整
   *     高度；LAYOUT_CONSTRAINT_FIRST优先使用布局约束调整高度，超出约束时缩小字体。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  heightAdaptivePolicy(value: TextHeightAdaptivePolicy): TextAreaAttribute;

  /**
   * 设置文本可显示的最大行数，可选设置超出最大行数的行为为滚动或截断。未通过该接口设置时，默认内联输入风格编辑态时文本可显示的最大行数为3，非内联模式下默认值为UINT32_MAX。
   *
   * > **说明：**
   * >
   * > 配置textOverflow时：
   * >
   * > - maxLines为文本可显示的最大行数，超出部分直接截断。
   * >
   * > 未配置textOverflow时：
   * >
   * > - 内联模式（获焦状态）：内容超出maxLines时，文本支持滚动显示；
   * >
   * > - 内联模式（非获焦状态）：maxLines不生效；
   * >
   * > - 非内联模式：文本按maxLines指定的行数截断。
   *
   * @param { number } value - 内联输入风格编辑态时文本可显示的最大行数。
   *     <br>配置textOverflow时超出截断；未配置textOverflow时，内联模式获焦状态下文本可滚动显示，非获焦状态下不生效；非内联模式按行截断。
   *     <br>取值范围：(0, UINT32_MAX]。传入0或负数时，按照默认值处理。
   * @returns { TextAreaAttribute } returns the instance of the TextAreaAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  maxLines(value: number): TextAreaAttribute;

  /**
   * 设置最小行数。组件的高度将根据lines自动调整，确保显示高度不低于lines对应的高度。如果设置了[constraintSize]{@link CommonMethod#constraintSize}，那么组件最后显示高度会在
   * [constraintSize]{@link CommonMethod#constraintSize}约束内。未通过该接口设置时，默认最小行数为1。
   *
   * @param { Optional<number> } lines - 最小行数。
   *     <br>取值范围：[1, INT32_MAX]
   *     <br>如果lines的值小于1，取默认值。
   * @returns { TextAreaAttribute } returns the instance of the TextAreaAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  minLines(lines: Optional<number>): TextAreaAttribute;

  /**
   * 设置文本可显示的最大行数，可选设置超出最大行数的行为为滚动或截断。未通过该接口设置时，默认内联输入风格编辑态时文本可显示的最大行数为3，非内联模式下默认值为UINT32_MAX。
   *
   * > **说明：**
   * >
   * > 配置textOverflow时：
   * >
   * > - maxLines为文本可显示的最大行数，超出部分直接截断。
   * >
   * > 未配置textOverflow时：
   * >
   * > - 内联模式（获焦状态）：内容超出maxLines时，文本支持滚动显示；
   * >
   * > - 内联模式（非获焦状态）：maxLines不生效；
   * >
   * > - 非内联模式：文本按maxLines指定的行数截断。
   *
   * @param { number } lines - 内联输入风格编辑态时文本可显示的最大行数。
   *     <br>配置textOverflow时超出可配置为截断或滚动；未配置textOverflow时，内联模式获焦状态下文本可滚动显示，非获焦状态下不生效；非内联模式按行截断。
   *     <br>取值范围：(0, +∞)。传入0或负数时，按照默认值处理。
   * @param { MaxLinesOptions } options - 文本超长时显示效果。
   * @returns { TextAreaAttribute } returns the instance of the TextAreaAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  maxLines(lines: number, options: MaxLinesOptions): TextAreaAttribute;

  /**
   * 设置文本断行规则。该属性对placeholder文本无效。当设置为WordBreak.BREAK_ALL时，
   * [lineBreakStrategy]{@link TextAreaAttribute#lineBreakStrategy}属性不生效，
   * [orphanCharOptimization]{@link TextAreaAttribute#orphanCharOptimization}功能也不生效。未通过该接口设置时，默认文本断行规则为
   * WordBreak.BREAK_WORD。
   *
   * @param { WordBreak } value - 文本断行规则。
   * @returns { TextAreaAttribute } returns the instance of the TextAreaAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  wordBreak(value: WordBreak): TextAreaAttribute;

  /**
   * 设置折行规则。适用于需要优化多行文本换行效果的场景，例如GREEDY策略适合一般文本的快速排版，HIGH_QUALITY策略适合对排版质量要求较高的正式文档，BALANCED策略适合需要各行宽度均衡的展示场景。该属性在
   * [wordBreak]{@link TextAreaAttribute#wordBreak}不等于WordBreak.BREAK_ALL的时候生效，不支持连词符。未通过该接口设置时，默认文本的折行规则为
   * LineBreakStrategy.GREEDY。
   *
   * @param { LineBreakStrategy } strategy - 文本的折行规则。该属性在[wordBreak]{@link TextAreaAttribute#wordBreak}不等于
   *     WordBreak.BREAK_ALL时生效，不支持连词符。
   * @returns { TextAreaAttribute } The attribute of the TextAreaAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  lineBreakStrategy(strategy: LineBreakStrategy): TextAreaAttribute;

  /**
   * 设置自定义键盘。
   *
   * 当设置自定义键盘时，输入框激活后不会打开系统输入法，而是加载指定的自定义组件。
   *
   * 自定义键盘的高度可以通过自定义组件根节点的height属性设置，宽度则使用系统默认值。
   *
   * 自定义键盘采用覆盖原始界面的方式呈现，当没有开启避让模式或者输入框所在区域不会被键盘遮挡的场景，不会对应用原始界面产生压缩或者上提。
   *
   * 自定义键盘无法获取焦点，但是会拦截手势事件。
   *
   * 默认在输入控件失去焦点时，关闭自定义键盘，开发者也可以通过[TextAreaController]{@link TextAreaController}.
   * [stopEditing]{@link TextAreaController#stopEditing}方法控制键盘关闭。
   *
   * 当设置自定义键盘时，可以通过绑定[onKeyPreIme]{@link CommonMethod#onKeyPreIme}事件规避物理键盘的输入。
   *
   * 从API version 23开始，自定义键盘可以通过
   * [setCustomKeyboardContinueFeature]{@link @ohos.arkui.UIContext:UIContext.setCustomKeyboardContinueFeature}开启接续，在切换至
   * 其他自定义键盘时，会直接切换，不会触发键盘关闭和拉起动画。
   *
   * > **说明：**
   * >
   * > 该接口不支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { CustomBuilder } value - 自定义键盘。设定值为undefined时，关闭自定义键盘。 [since 10 - 21]
   * @param { CustomBuilder | ComponentContent | undefined } value - 自定义键盘。设定值为undefined时，关闭自定义键盘。 [since 10 - 21]
   * @param { KeyboardOptions } [options] - 设置自定义键盘是否支持避让功能。不传入时，默认不支持避让功能。 [since 12]
   * @returns { TextAreaAttribute } returns the instance of the TextAreaAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  customKeyboard(value: CustomBuilder | ComponentContent | undefined, options?: KeyboardOptions): TextAreaAttribute;

  /**
   * 设置文本装饰线类型样式及其颜色。未通过该接口设置时，默认文本装饰线对象为
   *
   * {
   *
   * &nbsp;type:&nbsp;TextDecorationType.None,
   *
   * &nbsp;color:&nbsp;Color.Black,
   *
   * &nbsp;style:&nbsp;TextDecorationStyle.SOLID,
   *
   * &nbsp;thicknessScale:&nbsp;1.0
   *
   * }
   *
   * @param { TextDecorationOptions } value - 文本装饰线对象。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  decoration(value: TextDecorationOptions): TextAreaAttribute;

  /**
   * 设置文本字符间距。设置该值为百分比时，按默认值显示。当设置该值为0时，使用默认值。string类型支持number类型取值的字符串形式，可以附带单位，例如"10"、"10fp"。未通过该接口设置时，默认文本字符间距为0fp。
   *
   * 当取值为负值时，文字会发生压缩，负值过小时会将组件内容区大小压缩为0，导致无内容显示。
   *
   * 对每个字符生效，包括行尾字符。
   *
   * @param { number | string | Resource } value - 文本字符间距。
   *     <br>设置为百分比时按默认值处理；设置为0时使用默认值；负值会导致文字压缩，过小时可能无内容显示。
   *     <br>单位：[fp](docroot://reference/apis-arkui/arkui-ts/ts-pixel-units.md#基本像素单位)
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  letterSpacing(value: number | string | Resource): TextAreaAttribute;

  /**
   * 设置文本的行间距，设置值不大于0时，取默认值0。未通过该接口设置时，默认文本的行间距为0。
   *
   * @param { LengthMetrics } value - 文本的行间距。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  lineSpacing(value: LengthMetrics): TextAreaAttribute;

  /**
   * 设置文本的行间距。当不配置LineSpacingOptions时，首行上方和尾行下方默认会有行间距。未通过该接口设置时，默认文本的行间距为0。
   *
   * @param { LengthMetrics } value - 文本的行间距。设置值不大于0时，取默认值0。
   * @param { LineSpacingOptions } options - 设置行间距配置项。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  lineSpacing(value: LengthMetrics, options?: LineSpacingOptions): TextAreaAttribute;

  /**
   * 设置文本的行高，设置值不大于0时，不限制文本行高，自适应字体大小。
   *
   * @param { number | string | Resource } value - 文本的行高。需要显式指定[像素单位]{@link CommonMethod}，如'10px'，也可设置百分比字符串，如'100%'。
   *     <br>**说明**：不指定像素单位时，默认单位fp，如'10'，等同于10。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  lineHeight(value: number | string | Resource): TextAreaAttribute;

  /**
   * 设置输入框类型。未通过该接口设置时，默认输入框类型为TextAreaType.NORMAL。
   *
   * 不同的TextAreaType会拉起对应类型的键盘，同时限制输入。从API version 11开始，设置[inputFilter]{@link TextAreaAttribute#inputFilter}且输入的字符不为空字符
   * 时，type接口附带的文本过滤效果失效。
   *
   * @param { TextAreaType } value - 输入框类型。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  type(value: TextAreaType): TextAreaAttribute;

  /**
   * 设置是否启用自动填充。<!--RP2--><!--RP2End-->未通过该接口设置时，默认启用自动填充。
   *
   * <!--RP6--><!--RP6End-->
   *
   * @param { boolean } value - 是否启用自动填充。
   *     <br>true表示启用，false表示不启用。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  enableAutoFill(value: boolean): TextAreaAttribute;

  /**
   * 设置自动填充类型。<!--RP3--><!--RP3End-->
   *
   * @param { ContentType } contentType - 自动填充类型，用于指定输入框的自动填充内容类型，以便系统提供正确的自动填充建议。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  contentType(contentType: ContentType): TextAreaAttribute;

  /**
   * 设置是否对选中文本进行实体识别。该接口依赖设备底层应具有文本识别能力，否则设置不会生效。未通过该接口设置时，默认开启选中文本进行实体识别。
   *
   * 当enableSelectedDataDetector设置为true时，默认识别所有类型的实体。
   *
   * 启用后可识别选区中的邮件、电话、网址、日期、地址等，并在文本选择菜单中展示对应的AI菜单项。默认启用AI菜单功能。
   *
   * AI菜单功能启用时，在组件中选中文本后，文本选择菜单能够展示对应的AI菜单项，包括[TextMenuItemId]{@link TextMenuItemId}中的url（打开链接）、email（新建邮件）、phoneNumber（
   * 呼叫）、address（导航前往）、dateTime（新建日程）。
   *
   * AI菜单生效时，选中范围内需包括且仅包括一个完整的AI实体，才能展示对应的选项。该菜单项与[TextMenuItemId]{@link TextMenuItemId}中的askAI菜单项不同时出现。
   *
   * 需要[CopyOptions]{@link CopyOptions}为CopyOptions.LocalDevice或CopyOptions.CROSS_DEVICE时，本功能生效。
   *
   * @param { boolean | undefined } enable - 是否对选中文本进行实体识别。
   *     <br>true：开启识别，false：关闭识别。
   *     <br>需要[CopyOptions]{@link CopyOptions}为CopyOptions.LocalDevice或CopyOptions.CROSS_DEVICE时本功能才生效。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 22 dynamic
   */
  enableSelectedDataDetector(enable: boolean | undefined): TextAreaAttribute;

  /**
   * 设置文字特性效果，比如数字等宽的特性。
   *
   * 格式为：normal \| \<feature-tag-value\>
   *
   * \<feature-tag-value\>的格式为：\<string\> \[ \<integer\> \| on \| off ]
   *
   * \<feature-tag-value\>的个数可以有多个，中间用','隔开。
   *
   * 例如，使用等宽数字的输入格式为："ss01" on。
   *
   * @param { string } value - 文字特性效果，用于设置文字的特殊显示效果，如数字等宽等。格式为：normal | <feature-tag-value>。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  fontFeature(value: string): TextAreaAttribute;

  /**
   * 在将要输入时，触发该回调。
   *
   * > **说明：**
   * >
   * > onWillInsert和onDidInsert形成will/did时序模式：
   * >
   * > - onWillInsert在插入操作前触发，可通过返回false拦截插入操作；返回true则允许插入，随后触发onDidInsert。
   * >
   * > - onDidInsert在插入完成后触发，无法拦截。
   * >
   * > - 两者可以同时使用，onWillInsert用于拦截控制，onDidInsert用于获取插入结果。
   *
   * @param { Callback<InsertValue, boolean> } callback - 在将要输入时调用的回调。
   *     <br>在返回true时，表示正常插入，返回false时，表示不插入。
   *     <br>在预上屏和候选词操作时，该回调不触发。
   *     <br>仅支持系统输入法输入的场景。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onWillInsert(callback: Callback<InsertValue, boolean>): TextAreaAttribute;

  /**
   * 在输入完成时，触发该回调。
   *
   * > **说明：**
   * >
   * > onWillInsert和onDidInsert形成will/did时序模式：
   * >
   * > - onWillInsert在插入操作前触发，可通过返回false拦截插入操作；返回true则允许插入，随后触发onDidInsert。
   * >
   * > - onDidInsert在插入完成后触发，无法拦截。
   * >
   * > - 两者可以同时使用，onWillInsert用于拦截控制，onDidInsert用于获取插入结果。
   *
   * @param { Callback<InsertValue> } callback - 在输入完成时调用的回调。
   *     <br>仅支持系统输入法输入的场景。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onDidInsert(callback: Callback<InsertValue>): TextAreaAttribute;

  /**
   * 在将要删除时，触发该回调。
   *
   * 点击清除按钮不触发onWillDelete回调。
   *
   * > **说明：**
   * >
   * > - 点击清除按钮不触发onWillDelete回调。
   * >
   * > - onWillDelete和onDidDelete形成will/did时序模式：
   * >
   * > - onWillDelete在删除操作前触发，可通过返回false拦截删除操作；返回true则允许删除，随后触发onDidDelete。
   * >
   * > - onDidDelete在删除完成后触发，无法拦截。
   * >
   * > - 两者可以同时使用，onWillDelete用于拦截控制，onDidDelete用于获取删除结果。
   *
   * @param { Callback<DeleteValue, boolean> } callback - 在将要删除时调用的回调。
   *     <br>在返回true时，表示正常删除，返回false时，表示不删除。
   *     <br>在预上屏和候选词操作时，该回调不触发。点击清除按钮不触发onDidDelete回调。
   *     <br>仅支持系统输入法输入的场景。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onWillDelete(callback: Callback<DeleteValue, boolean>): TextAreaAttribute;

  /**
   * 在删除完成时，触发该回调。
   *
   * > **说明：**
   * >
   * > - 点击清除按钮不触发onDidDelete回调。
   * >
   * > - onWillDelete和onDidDelete形成will/did时序模式：
   * >
   * > - onWillDelete在删除操作前触发，可通过返回false拦截删除操作；返回true则允许删除，随后触发onDidDelete。
   * >
   * > - onDidDelete在删除完成后触发，无法拦截。
   * >
   * > - 两者可以同时使用，onWillDelete用于拦截控制，onDidDelete用于获取删除结果。
   *
   * @param { Callback<DeleteValue> } callback - 在删除完成时调用的回调。
   *     <br>点击清除按钮不触发onDidDelete回调。
   *     <br>仅支持系统输入法输入的场景。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onDidDelete(callback: Callback<DeleteValue>): TextAreaAttribute;

  /**
   * 在输入框将要绑定输入法前触发该回调。
   *
   * <!--Del-->
   *
   * 在输入框将要绑定输入法前，可以通过`UIContext`的系统接口
   * [setKeyboardAppearanceConfig]{@link @ohos.arkui.UIContext:UIContext#setKeyboardAppearanceConfig}设置键盘的样式。<!--DelEnd-
   * ->
   *
   * 从API version 22开始，调用[IMEClient]{@link IMEClient}的[setExtraConfig]{@link IMEClient.setExtraConfig}方法可以设置输入法扩展信息。在绑定输
   * 入法成功后，输入法会收到扩展信息，输入法可以依据此信息实现自定义功能。
   *
   * IMEClient仅在onWillAttachIME执行期间有效，不可进行异步调用。
   *
   * @param { Callback<IMEClient> | undefined } callback - 在输入框将要绑定输入法前触发该回调。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 22 dynamic
   */
  onWillAttachIME(callback: Callback<IMEClient> | undefined): TextAreaAttribute;

  /**
   * 设置自定义菜单扩展项，允许用户设置扩展项的文本内容、图标、回调方法。
   *
   * 调用[disableMenuItems]{@link @ohos.arkui.UIContext:TextMenuController.disableMenuItems}或
   * [disableSystemServiceMenuItems]{@link @ohos.arkui.UIContext:TextMenuController.disableSystemServiceMenuItems}接口屏蔽文本
   * 选择菜单内的系统服务菜单项时，editMenuOptions接口内回调方法[onCreateMenu]{@link EditMenuOptions.onCreateMenu}的入参列表中不包含被屏蔽的菜单选项。
   *
   * @param { EditMenuOptions } editMenu - 扩展菜单选项，用于自定义文本选择菜单扩展项，允许设置扩展项的文本内容、图标、回调方法。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  editMenuOptions(editMenu: EditMenuOptions): TextAreaAttribute;

  /**
   * 设置是否开启输入预上屏。未通过该接口设置时，默认开启输入预上屏。
   *
   * 预上屏内容定义为文字暂存态，目前不支持文字拦截功能。
   *
   * @param { boolean } enable - 是否开启输入预上屏。
   *     <br>true表示开启，false表示不开启。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  enablePreviewText(enable: boolean): TextAreaAttribute;

  /**
   * 设置自动大小写模式的文本模式，只提供接口能力，具体实现以输入法应用为主。未通过该接口设置时，默认不产生大小写转换效果，具体实现以输入法应用为主。
   *
   * @param { AutoCapitalizationMode } mode - 自动大小写模式，用于设置输入法的大小写转换规则，具体实现以输入法应用为主。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  autoCapitalizationMode(mode: AutoCapitalizationMode): TextAreaAttribute;

  /**
   * 设置是否开启触控反馈。未通过该接口设置时，默认开启触控反馈。
   *
   * 开启触控反馈时，需要在工程的[module.json5](docroot://quick-start/module-configuration-file.md)中配置requestPermissions字段以开启振动权限，配置如
   * 下：
   *
   * @param { boolean } isEnabled - 是否开启触控反馈。
   *     <br>true表示开启，false表示不开启。
   * @returns { TextAreaAttribute } returns the instance of the TextAreaAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 13 dynamic
   */
  enableHapticFeedback(isEnabled: boolean): TextAreaAttribute;

  /**
   * 设置输入框拉起的键盘样式，需要输入法适配后生效。具体参考[输入法应用沉浸模式](docroot://inputmethod/inputmethod-immersive-mode-guide.md)。未通过该接口设置时，默认键盘样式
   * 为KeyboardAppearance.NONE_IMMERSIVE。
   *
   * @param { Optional<KeyboardAppearance> } appearance - 键盘样式。
   *     <br>设置为KeyboardAppearance.NONE_IMMERSIVE时，显示非沉浸式键盘；设置为KeyboardAppearance.IMMERSIVE时，显示沉浸式键盘。
   * @returns { TextAreaAttribute } returns the instance of the TextAreaAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 15 dynamic
   */
  keyboardAppearance(appearance: Optional<KeyboardAppearance>): TextAreaAttribute;

  /**
   * 设置文本最小的字体缩放倍数。
   *
   * @param { Optional<number | Resource> } scale - 文本最小的字体缩放倍数，支持undefined类型。
   *     <br>取值范围：[0, 1]
   *     <br>**说明：**
   *     <br>设置的值小于0时，按值为0处理。设置的值大于1，按值为1处理。异常值默认不生效。
   *     <br>使用前需在工程中配置configuration.json文件和app.json5文件，具体详见
   *     [示例17（设置最小字体范围与最大字体范围）](docroot://reference/apis-arkui/arkui-ts/ts-basic-components-textarea.md#示例17设置最小字体范围与最大字体范围)。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 20]
   * @atomicservice
   * @since 18 dynamic
   */
  minFontScale(scale: Optional<number|Resource>): TextAreaAttribute;

  /**
   * 设置语音输入按钮选项。
   *
   * @param { Optional<VoiceButtonOptions> } options - 语音按钮选项参数，用于配置输入框的语音输入按钮功能。该参数为 Optional 类型，若不指定具体选项值，则使用系统默认的语音按钮
   *     配置。
   * @returns { TextAreaAttribute } returns the instance of the TextAreaAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @atomicservice
   * @since 23 dynamic
   */
  voiceButton(options: Optional<VoiceButtonOptions>): TextAreaAttribute;

  /**
   * 设置是否阻止返回键事件向其他组件或系统传递。设置为true时，TextArea拦截返回键事件，不向其他组件传递；设置为false时，返回键事件正常向其他组件或系统传递。适用于需要自定义返回键行为的场景，如表单未保存时拦截返回操作并
   * 弹出确认提示、自定义导航流程、游戏或特殊交互场景中需要接管返回键控制等。未通过该接口设置时，默认阻止返回键。
   *
   * @param { Optional<boolean> } isStopped - 是否阻止返回键。
   *     <br>true表示阻止，false表示不阻止。异常值取默认值。
   * @returns { TextAreaAttribute } - returns the instance of the TextAreaAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 23]
   * @atomicservice
   * @since 15 dynamic
   */
  stopBackPress(isStopped: Optional<boolean>): TextAreaAttribute;

  /**
   * 设置文本在行内垂直居中，将行间距平分至行的顶部与底部。未通过该接口设置时，默认不平分行间距。
   *
   * @param { Optional<boolean> } halfLeading - 设置文本是否垂直居中。
   *     <br>true表示将行间距平分至行的顶部与底部，false则不平分。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  halfLeading(halfLeading: Optional<boolean>): TextAreaAttribute;

  /**
   * 设置省略位置。ellipsisMode属性需要配合[textOverflow]{@link TextAreaAttribute#textOverflow}设置为TextOverflow.Ellipsis以及
   * [maxLines]{@link TextAreaAttribute#maxLines(value: number)}使用，单独设置ellipsisMode属性不生效。未通过该接口设置时，默认省略位置为
   * EllipsisMode.END。
   *
   * EllipsisMode.START和EllipsisMode.CENTER仅在[maxLines]{@link TextAreaAttribute#maxLines(value: number)}设置为1生效。
   *
   * @param { EllipsisMode } mode - 省略位置。需配合[textOverflow]{@link TextAreaAttribute#textOverflow}设置为TextOverflow.Ellipsis
   *     以及[maxLines]{@link TextAreaAttribute#maxLines(value: number)}使用，单独设置不生效。
   *     <br>EllipsisMode.START和EllipsisMode.CENTER仅在maxLines设置为1时生效。
   * @returns { TextAreaAttribute } The attribute of TextArea.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  ellipsisMode(mode: Optional<EllipsisMode>): TextAreaAttribute;

  /**
   * 设置文本最大的字体缩放倍数。
   *
   * @param { Optional<number | Resource> } scale - 文本最大的字体缩放倍数，支持undefined类型。
   *     <br>取值范围：[1, +∞)
   *     <br>**说明：**
   *     <br>设置的值小于1时，按值为1处理。异常值默认不生效。
   *     <br>使用前需在工程中配置configuration.json文件和app.json5文件，具体详见
   *     [示例17（设置最小字体范围与最大字体范围）](docroot://reference/apis-arkui/arkui-ts/ts-basic-components-textarea.md#示例17设置最小字体范围与最大字体范围)。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 20]
   * @atomicservice
   * @since 18 dynamic
   */
  maxFontScale(scale: Optional<number|Resource>): TextAreaAttribute;

  /**
   * 在文本内容将要发生变化时，触发该回调。
   *
   * > **说明：**
   * >
   * > - onWillChange的回调时序晚于onWillInsert、onWillDelete，早于onDidInsert、onDidDelete。
   * >
   * > - onWillChange和onChange形成will/did时序模式：
   * >
   * > - onWillChange在文本变更前触发，可通过返回false拦截变更；返回true则允许变更，随后触发onChange。
   * >
   * > - onChange在变更完成后触发，无法拦截。
   * >
   * > - 两者可以同时使用，onWillChange用于拦截控制，onChange用于获取变更结果。
   * > onWillChange的回调时序晚于onWillInsert、onWillDelete，早于onDidInsert、onDidDelete。
   *
   * @param { Callback<EditableTextChangeValue, boolean> } callback - 在文本内容将要发生变化时的回调。
   *     <br>返回true时，表示正常修改。返回false时，表示拦截此次触发。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  onWillChange(callback: Callback<EditableTextChangeValue, boolean>): TextAreaAttribute;

  /**
   * 按下软键盘输入法回车键触发该回调事件。回调参数提供保持TextArea编辑状态的方法。
   *
   * @param { TextAreaSubmitCallback } callback - 按下软键盘输入法回车键时的回调事件。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 14 dynamic
   */
  onSubmit(callback: TextAreaSubmitCallback): TextAreaAttribute;

  /**
   * 设置是否开启中文与西文的自动间距。未通过该接口设置时，默认不开启中文与西文的自动间距。
   *
   * @param { Optional<boolean> } enabled - 是否开启中文与西文的自动间距。
   *     <br>true为开启自动间距，false为不开启。
   * @returns { TextAreaAttribute } returns the instance of the TextAreaAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  enableAutoSpacing(enabled: Optional<boolean>): TextAreaAttribute;

  /**
   * 设置文本描边的宽度。当同时设置strokeWidth属性和[shaderStyle]{@link TextAreaAttribute#shaderStyle}时，shaderStyle不生效。未通过该接口设置时，默认值为0，不做描
   * 边处理。
   *
   * @param { Optional<LengthMetrics> } width - 文本描边的宽度。
   *     <br>若设置值小于0，显示实心字；若大于0，显示空心字。
   * @returns { TextAreaAttribute } returns the instance of the TextAreaAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  strokeWidth(width: Optional<LengthMetrics>): TextAreaAttribute;

  /**
   * 设置文本描边的颜色。未通过该接口设置时，默认描边颜色为字体颜色。
   *
   * @param { Optional<ResourceColor> } color - 描边颜色。设置异常值时取默认值。
   * @returns { TextAreaAttribute } returns the instance of the TextAreaAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  strokeColor(color: Optional<ResourceColor>): TextAreaAttribute;

  /**
   * 设置多行文本输入框内文本拖拽时的背板样式。
   *
   * @param { SelectedDragPreviewStyle | undefined } value - 文本拖拽时的背板样式。
   *     <br>设置为undefined时：背板颜色跟随主题，浅色模式显示白色，深色模式显示黑色。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  selectedDragPreviewStyle(value: SelectedDragPreviewStyle | undefined): TextAreaAttribute;

  /**
   * 指定文本排版方向。未通过该接口设置时，默认文本排版方向遵循组件布局方向。
   *
   * @param { TextDirection | undefined } direction - 文本排版方向。
   *     <br>设置为undefined时，按照TextDirection.DEFAULT处理，表现为文本排版方向遵循组件布局方向。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  textDirection(direction: TextDirection | undefined): TextAreaAttribute;

  /**
   * 设置是否在首行和尾行增加间距以避免文字截断。未通过该接口设置时，默认不增加间距。
   * 
   * 从API版本26.1.0开始，该接口与[fallbackLineSpacing]{@link TextAreaAttribute#fallbackLineSpacing}支持通过module.json5中配置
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
   * @param { Optional<boolean> } include - 是否在首行和尾行增加间距以避免文字截断。
   *     <br>true表示在首行和尾行增加间距；false表示在首行和尾行不增加间距。
   * @returns { TextAreaAttribute } - returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  includeFontPadding(include: Optional<boolean>): TextAreaAttribute;

  /**
   * 针对多行文字叠加，支持行高基于文字实际高度自适应。此接口仅当行高小于文字实际高度时生效。未通过该接口设置时，默认行高不基于文字实际高度自适应。
   * 
   * 从API版本26.1.0开始，该接口与[includeFontPadding]{@link TextAreaAttribute#includeFontPadding}支持通过module.json5中配置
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
   * @param { Optional<boolean> } enabled - 行高是否基于文字实际高度自适应。
   *     <br>true表示行高基于文字实际高度自适应；false表示行高不基于文字实际高度自适应。
   * @returns { TextAreaAttribute } - returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  fallbackLineSpacing(enabled: Optional<boolean>): TextAreaAttribute;

  /**
   * 设置是否开启行首标点符号压缩。未通过该接口设置时，默认不开启行首标点符号压缩。
   *
   * > **说明：**
   * >
   * > - 行首标点符号默认不压缩。
   * >
   * > - 支持压缩的标点符号，请参考[ParagraphStyle]{@link @ohos.graphics.text:text.ParagraphStyle}的行首压缩的标点范围。
   *
   * @param { Optional<boolean> } enabled - 是否开启行首标点符号压缩。
   *     <br>true表示开启行首标点符号压缩；false表示不开启行首标点符号压缩。
   * @returns { TextAreaAttribute } - returns the instance of the TextAreaAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  compressLeadingPunctuation(enabled: Optional<boolean>): TextAreaAttribute;
  /**
   * 设置文本排版时是否使能孤字优化。不通过该接口设置，默认不使能孤字优化。
   *
   * 孤字优化通过更高效地处理孤立字符（段落尾行首字符）来改善文本布局。使能后，它会调整换行点以尽可能避免孤立字符。孤字优化特性需在[wordBreak]{@link TextAreaAttribute#wordBreak}为非
   * BREAK_ALL并且待排版文本首个[TextStyle]{@link @ohos.graphics.text:text.TextStyle}的
   * [locale]{@link @ohos.graphics.text:text.TextStyle}为“zh-Hans”或“zh-Hant”时生效。
   *
   * @param { Optional<boolean> } enabled - 段落最后一行是否使能孤字优化。
   *     <br>true表示使能孤字优化，false表示不使能孤字优化。
   *     <br>值为undefined或null时，不使能孤字优化。
   * @returns { TextAreaAttribute } - returns the instance of the TextAreaAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  orphanCharOptimization(enabled: Optional<boolean>): TextAreaAttribute;
  /**
   * 设置当文本宽度超过内容区宽度时是否启用水平滚动。未通过该接口设置时，禁用水平滚动。
   *
   * > **说明：**
   * >
   * > 以下<!--Del-->任一<!--DelEnd-->场景不支持水平滚动：[TextContentStyle]{@link TextContentStyle}为INLINE，即文本框多态样式为内联模式<!--Del-->；启用
   * > [voiceButton]{@link TextAreaAttribute.voiceButton}<!--DelEnd-->。
   *
   * @param { Optional<boolean> } enabled - 是否启用水平滚动。
   *     <br>true表示启用水平滚动；false表示禁用水平滚动，文本将自动换行。
   * @returns { TextAreaAttribute } returns the instance of the TextAreaAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 24 dynamic
   */
  horizontalScrolling(enabled: Optional<boolean>): TextAreaAttribute;

  /**
   * 设置文本描边拐角样式。
   *
   * @param { StrokeJoinStyle | undefined } strokeJoinStyle - 文本描边拐角样式。
   *     <br>值为undefined时，按照StrokeJoinStyle.MITER_JOIN处理，请参考[StrokeJoinStyle]{@link StrokeJoinStyle}，文本拐角处表现为锐角。
   * @returns { TextAreaAttribute } returns the instance of the TextAreaAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  strokeJoinStyle(strokeJoinStyle: StrokeJoinStyle | undefined): TextAreaAttribute;

  /**
   * 设置文本着色器效果，如线性渐变、径向渐变效果等。
   *
   * > **说明：**
   * >
   * > 当同时设置shaderStyle和[strokeWidth]{@link TextAreaAttribute#strokeWidth}时，shaderStyle不生效。
   * >
   * > shaderStyle的优先级高于[fontColor]{@link TextAreaAttribute#fontColor}。
   *
   * @param { ShaderStyle | undefined } shader - 文本着色器效果，用于设置文本渐变效果（如线性渐变、径向渐变等）。
   *     <br>值为undefined时，无渐变效果。
   * @returns { TextAreaAttribute } returns the instance of the TextAreaAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  shaderStyle(shader: ShaderStyle | undefined): TextAreaAttribute;

  /**
   * 设置是否启用行尾标点符号悬挂。不通过该接口设置，默认标点符号不悬挂。
   *
   * @param { Optional<boolean> } enabled - 是否启用行尾标点符号悬挂。
   *     <br>true表示启用行尾标点符号悬挂，false表示不启用行尾标点符号悬挂。设置为undefined或null时，不启用标点符号悬挂。
   * @returns { TextAreaAttribute } returns the instance of the TextAreaAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  punctuationOverflow(enabled: Optional<boolean>): TextAreaAttribute;

  /**
   * 设置文本的提亮压暗模式。
   *
   * @param { VibrancyMode | undefined } mode - 文本的提亮压暗模式，undefined表示不生效或压暗。
   * @returns { TextAreaAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic
   */
  vibrancyMode(mode: VibrancyMode | undefined): TextAreaAttribute;
}

/**
 * 多行文本输入框组件，当输入的文本内容超过组件宽度时会自动换行显示，适用于评论输入、反馈表单、内容编辑等需要多行文本输入的场景。
 *
 * 高度未设置时，组件无默认高度，自适应内容高度。宽度未设置时，默认撑满最大宽度。
 *
 * > **说明：**
 * >
 * > - 该组件从API version 7开始支持。后续版本的新增接口，采用上角标单独标记接口的起始版本。
 * >
 * > - 如需设置触摸文本组件外部时是否清除文本选中和手柄，可使用
 * > [setTextSelectionClearPolicy]{@link @ohos.arkui.UIContext:UIContext.setTextSelectionClearPolicy}接口。
 *
 * ###### 子组件
 *
 * 无
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 7 dynamic
 * @noninterop
 */
declare const TextArea: TextAreaInterface;

/**
 * 定义多行文本输入组件实例。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 7 dynamic
 * @noninterop
 */
declare const TextAreaInstance: TextAreaAttribute;