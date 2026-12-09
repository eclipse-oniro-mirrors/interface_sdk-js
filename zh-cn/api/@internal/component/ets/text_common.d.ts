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
 * @file 文本类组件公共接口提供了文本处理的基础能力，包括光标样式设置、布局管理、文本选择控制、菜单项定制等功能。
 *  该模块适用于需要对文本组件进行精细控制的场景，例如文本编辑器、富文本应用、输入表单等。通过这些接口，开发者可以
 *  自定义光标样式、获取文本布局信息、处理文本选择、定制编辑菜单等，提升应用的文本交互体验。
 * @kit ArkUI
 */

/**
 * 定义文本数据检测类型。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare enum TextDataDetectorType {
  /**
   * 电话号码
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  PHONE_NUMBER = 0,

  /**
   * 链接
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  URL = 1,

  /**
   * 邮箱
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  EMAIL = 2,

  /**
   * 地址
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  ADDRESS = 3,

  /**
   * 日期时间
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  DATE_TIME = 4
}

/**
 * 文本垂直对齐的方式。默认值BASELINE，沿基线对齐。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 20 dynamic
 */
declare enum TextVerticalAlign {
  /**
   * 对齐文本基线。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  BASELINE = 0,

  /**
   * 对齐文本底部。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  BOTTOM = 1,

  /**
   * 垂直居中对齐。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  CENTER = 2,

  /**
   * 对齐文本顶部。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  TOP = 3
}

/**
 * 文本内容区垂直对齐方向。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 21 dynamic
 */
declare enum TextContentAlign {
  /**
   * 内容区顶部对齐。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 21 dynamic
   */
  TOP = 0,

  /**
   * 内容区中心对齐。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 21 dynamic
   */
  CENTER = 1,

  /**
   * 内容区底部对齐。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 21 dynamic
   */
  BOTTOM = 2
}

/**
 * 该配置只支持[Text]{@link @global:Text}组件和[RichEditor]{@link @global:RichEditor}组件。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice [since 12]
 * @since 11 dynamic
 */
declare interface TextDataDetectorConfig {
  /**
   * 设置文本识别的实体类型。设置types为null或者[]时，识别所有类型的实体，否则只识别指定类型的实体。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  types: TextDataDetectorType[];

  /**
   * 文本识别成功后，触发onDetectResultUpdate回调。
   *
   * 默认值：undefined，不触发回调。
   *
   * @type { ?function } [since 11 - 11]
   * @type { ?Callback<string> } [since 12]
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  onDetectResultUpdate?: Callback<string>;

  /**
   * 设置文本识别成功后的实体颜色。
   *
   * 默认值：'#ff0a59f7'，表示蓝色（不透明度为100%）
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  color?: ResourceColor;

  /**
   * 设置文本识别成功后的实体装饰线样式。
   *
   * 默认值：
   *
   * {
   *
   *  type: TextDecorationType.Underline,
   *
   *  color: 与实体颜色一致,
   *
   *  style: TextDecorationStyle.SOLID
   *
   * }
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  decoration?: DecorationStyleInterface;

  /**
   * 设置是否开启文本识别长按显示预览菜单。true表示开启，false表示未开启。
   *
   * 默认值：false
   *
   * 当[copyOptions]{@link RichEditorAttribute#copyOptions}设置为None时，若enablePreviewMenu设置为true，长按AI实体也不能显示预览菜单。
   *
   * 本接口实际支持的设备类型范围（Phone、Tablet）小于其所属系统能力支持的设备类型范围（Phone、PC/2in1、Tablet、TV、Car、Wearable）。因硬件形态限制，该接口在PC/2in1、TV、Car、
   * Wearable设备中调用功能不生效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 20 dynamic
   */
  enablePreviewMenu?: boolean;
}

/**
 * 文本范围。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface TextRange {
  /**
   * 起始索引。
   *
   * @default 0
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  start?: number;

  /**
   * 结束索引。
   *
   * @default text length
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  end?: number;
}

/**
 * 定义插入的文本值信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface InsertValue {
  /**
   * 插入的值的位置索引，从0开始。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  insertOffset: number;

  /**
   * 插入的值。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  insertValue: string;
}

/**
 * 定义删除文本方向。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare enum TextDeleteDirection {
  /**
   * 向后删除。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  BACKWARD = 0,

  /**
   * 向前删除。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  FORWARD = 1
}

/**
 * 定义文本上下角标样式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 20 dynamic
 */
declare enum SuperscriptStyle {
  /**
   * 普通文本样式。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  NORMAL = 0,

  /**
   * 上标文本样式。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  SUPERSCRIPT = 1,

  /**
   * 下标文本样式。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  SUBSCRIPT = 2
}

/**
 * 菜单类型。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 13 dynamic
 */
declare enum MenuType {
  /**
   * 文本选择菜单。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 13 dynamic
   */
  SELECTION_MENU = 0,

  /**
   * 图片预览菜单。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 13 dynamic
   */
  PREVIEW_MENU = 1
}

/**
 * 提供从文本中删除值的接口。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface DeleteValue {
  /**
   * 删除的值的位置索引，从0开始。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  deleteOffset: number;

  /**
   * 删除值的方向。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  direction: TextDeleteDirection;

  /**
   * 删除的值。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  deleteValue: string;
}

/**
 * 文本变化后回调。
 *
 * @param { TextRange } rangeBefore - Range of the text to be changed.
 * @param { TextRange } rangeAfter - Range of the text added.
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare type OnDidChangeCallback = (rangeBefore: TextRange, rangeAfter: TextRange) => void;

/**
 * 输入内容发生变化时，触发该回调。
 *
 * @param { string } value - Text displayed in the text box.
 * @param { PreviewText } [previewText] - Information about the preview text, including its start position and text
 *     content.
 * @param { TextChangeOptions } [options] - Information about the text change, including the selection range, text
 *     displayed in the text box, and preview text. [since 15]
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare type EditableTextOnChangeCallback = (value: string, previewText?: PreviewText, options?: TextChangeOptions) => void;

/**
 * 文本选择控制器。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface TextBaseController {
  /**
   * 支持设置组件内的内容选中，选中部分背板高亮。
   *
   * selectionStart和selectionEnd均为-1时表示全选。
   *
   * 未获焦时调用该接口不产生选中效果。
   *
   * 从API version 12开始，在PC/2in1设备中，无论options取何值，调用setSelection接口都不会弹出菜单，此外，如果组件中已经存在菜单，调用setSelection接口会关闭菜单。
   *
   * 在非2in1设备中，options取值为MenuPolicy.DEFAULT时，遵循以下规则：
   *
   * 1. 组件内有手柄菜单时，接口调用后不关闭菜单，并且调整菜单位置。
   *
   * 2. 组件内有不带手柄的菜单时，接口调用后不关闭菜单，并且菜单位置不变。
   *
   * 3. 组件内无菜单时，接口调用后也无菜单显示。
   *
   * @param { number } selectionStart - 选中开始位置。
   *     <br>取值小于0时，按0处理。取值大于文本长度时，按当前文本长度处理。
   *     <br>特殊取值效果：当selectionStart和selectionEnd均为-1时，表示全选。
   * @param { number } selectionEnd - 选中结束位置。
   *     <br>取值小于0时，按0处理。取值大于文本长度时，按当前文本长度处理。
   *     <br>特殊取值效果：当selectionStart和selectionEnd均为-1时，表示全选。
   * @param { SelectionOptions } [options] - 选择项配置。 默认值继承[SelectionOptions]{@link SelectionOptions}。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  setSelection(selectionStart: number, selectionEnd: number, options?: SelectionOptions): void;

  /**
   * 关闭自定义选择菜单或系统默认选择菜单。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  closeSelectionMenu(): void;

  /**
   * 获取布局管理器对象。
   *
   * @returns { LayoutManager } 布局管理器对象，用于获取文本布局信息，如行数、行度量、字形位置等。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  getLayoutManager(): LayoutManager;
}

/**
 * 文本扩展编辑控制器。
 * 
 * 继承自[TextBaseController]{@link TextBaseController}。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface TextEditControllerEx extends TextBaseController {
  /**
   * 获取当前富文本的编辑状态。
   *
   * @returns { boolean } true为编辑态，false为非编辑态。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  isEditing(): boolean;

  /**
   * 退出编辑态。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  stopEditing(): void;

  /**
   * 设置光标偏移位置。
   *
   * @param { number } offset - 光标偏移位置，取值范围[0, 文本长度]。超出所有内容范围时，设置失败。
   * @returns { boolean } 光标是否设置成功。
   *     <br>true表示光标设置成功，false表示设置失败。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  setCaretOffset(offset: number): boolean;

  /**
   * 返回当前光标所在位置。
   *
   * @returns { number } 当前光标所在位置。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  getCaretOffset(): number;

  /**
   * 获取预上屏信息。
   *
   * @returns { PreviewText } 预上屏信息，包含预上屏起始位置索引和预上屏文本内容。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  getPreviewText?(): PreviewText;
}

/**
 * 预上屏信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface PreviewText {
  /**
   * 预上屏内容的起始位置索引，从0开始。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  offset: number;

  /**
   * 预上屏的内容。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  value: string;
}

/**
 * 定义StyledString控制器。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface StyledStringController {
  /**
   * 设置富文本组件显示的属性字符串。
   *
   * @param { StyledString } styledString - 属性字符串。
   *     <br>**说明：**
   *     <br>StyledString的子类[MutableStyledString]{@link MutableStyledString}也可以作为入参值。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  setStyledString(styledString: StyledString): void;

  /**
   * 获取富文本组件显示的属性字符串。
   *
   * @returns { MutableStyledString } 富文本组件显示的属性字符串。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  getStyledString(): MutableStyledString;
}

/**
 * 属性字符串的文本内容变化监听器。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface StyledStringChangedListener {
  /**
   * 文本内容将要变化回调函数。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onWillChange?: Callback<StyledStringChangeValue, boolean>;

  /**
   * 文本内容完成变化回调函数。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onDidChange?: OnDidChangeCallback;
}

/**
 * 属性字符串的文本变化信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
interface StyledStringChangeValue {
  /**
   * 即将被替换的属性字符串子串在原字符串中的范围。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  range: TextRange;

  /**
   * 用于替换的属性字符串。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  replacementString: StyledString;

  /**
   * 预览内容属性字符串。
   * 
   * 该属性用于表示语音输入、拍摄输入、输入法预上屏场景下的未提交上屏的临时输入内容。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  previewText?: StyledString;
}

/**
 * 布局管理器对象。
 *
 * > **说明：**
 * >
 * > 文本内容变更后，需等待布局完成才可获取到最新的布局信息。
 *
 * ###### 导入对象
 *
 * 以Text组件为例，完整示例请参考Text组件的
 * [示例10（获取文本信息）](docroot://reference/apis-arkui/arkui-ts/ts-basic-components-text.md#示例10获取文本信息)。
 *
 * ```ts
 * controller: TextController = new TextController();
 * let layoutManager: LayoutManager = this.controller.getLayoutManager();
 * ```
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface LayoutManager {
  /**
   * 获取组件内容的总行数。
   *
   * > **说明：**
   * >
   * > 文本内容变更后，需等待布局完成才可获取到最新的总行数。
   *
   * @returns { number } 组件内容的总行数。当[LayoutManager]{@link LayoutManager}没有和组件绑定时，返回0。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  getLineCount(): number;

  /**
   * 获取较为接近给定坐标的字符位置信息。
   *
   * > **说明：**
   * >
   * > - 本接口实际获取的是UTF-16字符偏移量，而非字形偏移量。
   * >
   * > - 文本内容变更后，需等待布局完成才可获取到最新的位置信息。
   *
   * @param { number } x - 相对于组件的横坐标。
   *     <br>单位：[px](docroot://reference/apis-arkui/arkui-ts/ts-pixel-units.md#基本像素单位)
   * @param { number } y - 相对于组件的纵坐标。
   *     <br>单位：[px](docroot://reference/apis-arkui/arkui-ts/ts-pixel-units.md#基本像素单位)
   * @returns { PositionWithAffinity } 字符位置信息。当[LayoutManager]{@link LayoutManager}没有和组件绑定时，返回无效值。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  getGlyphPositionAtCoordinate(x: number, y: number): PositionWithAffinity;

  /**
   * 获取距离指定坐标最近的字符的位置信息。
   *
   * > **说明：**
   * >
   * > - 文本内容变更后，需等待布局完成才可获取到最新的位置信息。
   * >
   * > - 本接口返回的字符位置为UTF-8编码偏移量。
   *
   * @param { number } x - 相对于组件的横坐标。
   *     <br>单位：[px](docroot://reference/apis-arkui/arkui-ts/ts-pixel-units.md#基本像素单位)
   * @param { number } y - 相对于组件的纵坐标。
   *     <br>单位：[px](docroot://reference/apis-arkui/arkui-ts/ts-pixel-units.md#基本像素单位)
   * @returns { PositionWithAffinity | undefined } 字符的位置信息。当[LayoutManager]{@link LayoutManager}没有和组件绑定时，该接口会返回
   *     undefined。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 24 dynamic
   */
  getCharacterPositionAtCoordinate(x: number, y: number): PositionWithAffinity | undefined;

  /**
   * 根据指定编码类型，获取距离指定坐标最近的字符位置信息。
   *
   * 相比[getCharacterPositionAtCoordinate]{@link LayoutManager.getCharacterPositionAtCoordinate(x: number, y: number)}，本接
   * 口支持通过encoding参数指定字符位置使用的编码类型（UTF-8或UTF-16）。
   *
   * > **说明：**
   * >
   * > 文本内容变更后，需等待布局完成才可获取到最新的位置信息。
   *
   * @param { number } x - 相对于组件的横坐标。
   *     <br>单位为：[px]（docroot://reference/apis-arkui/arkui-ts/arkui-ts/ts-pixel-units.md#基本像素单位）。
   *     <br>单位：[px](docroot://reference/apis-arkui/arkui-ts/ts-pixel-units.md#基本像素单位)。
   * @param { number } y - 相对于组件的纵坐标。
   *     <br>单位为：[px]（docroot://reference/apis-arkui/arkui-ts/ts-pixel-units.md#基本像素单位）。
   *     <br>单位：[px](docroot://reference/apis-arkui/arkui-ts/ts-pixel-units.md#基本像素单位)。
   * @param { TextEncoding } [encoding] - 字符位置使用的编码类型。UTF-8编码时，字符位置以字节为单位；UTF-16编码时，字符位置以UTF-16码元为单位。
   *     <br>默认值：TextEncoding.TEXT_ENCODING_UTF8。
   * @returns { PositionWithAffinity | undefined } 字符的位置信息。当[LayoutManager]{@link LayoutManager}没有和组件绑定时，该接口会返回
   *     undefined。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  getCharacterPositionAtCoordinate(
    x: number, y: number, encoding?: TextEncoding): PositionWithAffinity | undefined;

  /**
   * 获取指定行的行信息、文本样式信息、以及字体属性信息。
   *
   * > **说明：**
   * >
   * > 文本内容变更后，需等待布局完成才可获取到最新的行信息。
   *
   * @param { number } lineNumber - 行号，取值范围[0, 实际行数-1]，从0开始。当行号小于0或超出实际行数时，返回无效值。
   * @returns { LineMetrics } 行信息、文本样式信息、以及字体属性信息。
   *     <br>当行号小于0或超出实际行数，返回无效值。当[LayoutManager]{@link LayoutManager}没有和组件绑定时，返回无效值。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  getLineMetrics(lineNumber: number): LineMetrics;

  /**
   * 根据给定的矩形区域宽度样式和高度样式，获取文本中任意区间范围内的字符或占位符所占的绘制区域信息。
   *
   * > **说明：**
   * >
   * > - 文本内容变更后，需等待布局完成才可获取到最新的绘制区域信息。
   * >
   * > - 参数range的[TextRange]{@link TextRange}为UTF-16字符偏移量。
   *
   * @param { TextRange } range - 需要获取的区域的文本区间。
   * @param { RectWidthStyle } widthStyle - 返回的矩形区域的宽度规格，用于控制返回矩形的宽度计算方式，不同规格值会影响矩形的宽度边界。
   * @param { RectHeightStyle } heightStyle - 返回的矩形区域的高度规格，用于控制返回矩形的高度计算方式，不同规格值会影响矩形的高度边界。
   * @returns { Array<TextBox> } 矩形区域数组。当[LayoutManager]{@link LayoutManager}没有和组件绑定时，返回空数组。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 14 dynamic
   */
  getRectsForRange(range: TextRange, widthStyle: RectWidthStyle, heightStyle: RectHeightStyle): Array<TextBox>;

  /**
   * 根据给定的文本字符范围来获取范围内的字形范围，以及实际的字符范围。本接口的字符偏移量为UTF-8编码。
   *
   * > **说明：**
   * >
   * > 文本内容变更后，需等待布局完成才可获取到最新的字形范围信息。
   * > 以文本“世界Hello”为例，UTF-8编码下其字形索引与字符索引的对应关系如下：
   *
   * | 文本 | 世 | 界 | H | e | l | l | o |
   * |---|---|---|---|---|---|---|---|
   * | 字形索引范围 | [0, 1] | [1, 2] | [2, 3] | [3, 4] | [4, 5] | [5, 6] | [6, 7] |
   * | 字符索引范围（UTF-8） | [0, 3] | [3, 6] | [6, 7] | [7, 8] | [8, 9] | [9, 10] | [10, 11] |
   *
   * 其中文本“世”的字形索引范围为[0, 1]，一个汉字占3个字节，所以其对应的字符索引范围为[0, 3]。如果指定的字符索引范围是[0, 1]，但无法解析出三分之一个汉字，所以实际的字符索引范围是[0, 3]。
   *
   * @param { TextRange } charRange - 文本的字符范围。
   * @returns { Array<TextRange> | undefined } 数组中含有两个元素，第一个元素是字形范围，第二个元素是实际的字符范围。
   *     <br>当返回的范围是异常值时，范围内元素为-1。
   *     <br>当[LayoutManager]{@link LayoutManager}没有和组件绑定时，该接口会返回undefined。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 24 dynamic
   */
  getGlyphRangeForCharacterRange(charRange: TextRange): Array<TextRange> | undefined;

  /**
   * 根据指定编码类型和文本字符范围，获取字形范围以及实际的字符范围。
   *
   * 相比[getGlyphRangeForCharacterRange]{@link LayoutManager.getGlyphRangeForCharacterRange(charRange: TextRange)}，本接口支持通
   * 过encoding参数指定字符范围使用的编码类型（UTF-8或UTF-16）。
   *
   * > **说明：**
   * >
   * > 文本内容变更后，需等待布局完成才可获取到最新的字形范围信息。
   * > 以文本“世界Hello”为例，不同编码类型下其字形索引与字符索引的对应关系如下：
   *
   * | 文本 | 世 | 界 | H | e | l | l | o |
   * |---|---|---|---|---|---|---|---|
   * | 字形索引范围 | [0, 1] | [1, 2] | [2, 3] | [3, 4] | [4, 5] | [5, 6] | [6, 7] |
   * | 字符索引范围（UTF-8） | [0, 3] | [3, 6] | [6, 7] | [7, 8] | [8, 9] | [9, 10] | [10, 11] |
   * | 字符索引范围（UTF-16） | [0, 1] | [1, 2] | [2, 3] | [3, 4] | [4, 5] | [5, 6] | [6, 7] |
   *
   * UTF-8编码时，一个汉字占3个字节，“世”的字形索引范围为[0, 1]，其对应的字符索引范围为[0, 3]。如果指定的字符索引范围是[0, 1]，但无法解析出三分之一个汉字，所以实际的字符索引范围是[0, 3]。
   *
   * UTF-16编码时，字符索引以UTF-16码元为单位，BMP字符（如“世”）占1个码元（2个字节），补充平面字符（如emoji）占2个码元（4字节代理对）。“世”的字形索引范围为[0, 1]，其对应的字符索引范围为[0, 1]。
   *
   * @param { TextRange } charRange - 文本的字符范围。
   * @param { TextEncoding } [encoding] - 字符范围使用的编码类型。UTF-8编码时，字符索引以字节为单位；UTF-16编码时，字符索引以UTF-16码元为单位。
   *     <br>默认值：TextEncoding.TEXT_ENCODING_UTF8
   * @returns { Array<TextRange> | undefined } 数组中含有两个元素，第一个元素是字形范围，第二个元素是实际的字符范围。
   *     <br>当返回的范围是异常值时，范围内元素为-1。
   *     <br>当[LayoutManager]{@link LayoutManager}没有和组件绑定时，该接口会返回undefined。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  getGlyphRangeForCharacterRange(charRange: TextRange, encoding?: TextEncoding): Array<TextRange> | undefined;

  /**
   * 根据给定的文本字形范围来获取范围内的字符范围，以及实际的字形范围。本接口的字符偏移量为UTF-8编码。
   *
   * > **说明：**
   * >
   * > 文本内容变更后，需等待布局完成才可获取到最新的字符范围信息。
   * > 以文本“世界Hello”为例，UTF-8编码下其字形索引与字符索引的对应关系如下：
   *
   * | 文本 | 世 | 界 | H | e | l | l | o |
   * |---|---|---|---|---|---|---|---|
   * | 字形索引范围 | [0, 1] | [1, 2] | [2, 3] | [3, 4] | [4, 5] | [5, 6] | [6, 7] |
   * | 字符索引范围（UTF-8） | [0, 3] | [3, 6] | [6, 7] | [7, 8] | [8, 9] | [9, 10] | [10, 11] |
   *
   * 其字形索引范围为[0, 7]，一个汉字占3个字节，所以其对应的字符索引范围为[0, 11]。如果指定的字形索引范围是[0, 11]，但字形一共只有7个，所以实际的字形索引范围是[0, 7]。
   *
   * @param { TextRange } glyphRange - 文本的字形范围。
   * @returns { Array<TextRange> | undefined } 数组中含有两个元素，第一个元素是字符范围，第二个元素是实际的字形范围。
   *     <br>当返回的范围是异常值时，范围内元素为-1。
   *     <br>当[LayoutManager]{@link LayoutManager}没有和组件绑定时，该接口会返回undefined。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 24 dynamic
   */
  getCharacterRangeForGlyphRange(glyphRange: TextRange): Array<TextRange> | undefined;

  /**
   * 根据指定编码类型和文本字形范围，获取字符范围以及实际的字形范围。
   *
   * 相比[getCharacterRangeForGlyphRange]{@link LayoutManager.getCharacterRangeForGlyphRange(glyphRange: TextRange)}，本接口支持
   * 通过encoding参数指定字符范围使用的编码类型（UTF-8或UTF-16）。
   *
   * > **说明：**
   * >
   * > 文本内容变更后，需等待布局完成才可获取到最新的字符范围信息。
   * > 以文本“世界Hello”为例，不同编码类型下其字形索引与字符索引的对应关系如下：
   *
   * | 文本 | 世 | 界 | H | e | l | l | o |
   * |---|---|---|---|---|---|---|---|
   * | 字形索引范围 | [0, 1] | [1, 2] | [2, 3] | [3, 4] | [4, 5] | [5, 6] | [6, 7] |
   * | 字符索引范围（UTF-8） | [0, 3] | [3, 6] | [6, 7] | [7, 8] | [8, 9] | [9, 10] | [10, 11] |
   * | 字符索引范围（UTF-16） | [0, 1] | [1, 2] | [2, 3] | [3, 4] | [4, 5] | [5, 6] | [6, 7] |
   *
   * UTF-8编码时，其字形索引范围为[0, 7]，一个汉字占3个字节，对应的字符索引范围为[0, 11]。如果指定的字形索引范围超出实际字形数量（如[0, 11]），由于字形一共只有7个，返回的实际字形索引范围为[0, 7]。
   *
   * UTF-16编码时，字符索引以UTF-16码元为单位，BMP字符（如“世”）占1个码元（2个字节），补充平面字符（如emoji）占2个码元（4字节代理对）。其字形索引范围为[0, 7]，对应的字符索引范围为[0, 7]。如果指定的
   * 字形索引范围超出实际字形数量（如[0, 10]），由于字形一共只有7个，返回的实际字形索引范围为[0, 7]。
   *
   * @param { TextRange } glyphRange - 文本的字形范围。
   * @param { TextEncoding } [encoding] - 字符范围使用的编码类型。UTF-8编码时，字符索引以字节为单位；UTF-16编码时，字符索引以UTF-16码元为单位。
   *     <br>默认值：TextEncoding.TEXT_ENCODING_UTF8
   * @returns { Array<TextRange> | undefined } 数组中含有两个元素，第一个元素是字符范围，第二个元素是实际的字形范围。
   *     <br>当返回的范围是异常值时，范围内元素为-1。
   *     <br>当[LayoutManager]{@link LayoutManager}没有和组件绑定时，该接口会返回undefined。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  getCharacterRangeForGlyphRange(glyphRange: TextRange, encoding?: TextEncoding): Array<TextRange> | undefined;
}

/**
 * 文本布局查询接口支持的文本编码类型。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare enum TextEncoding {
  /**
   * UTF-8编码。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  TEXT_ENCODING_UTF8 = 0,

  /**
   * UTF-16编码。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  TEXT_ENCODING_UTF16 = 1
}

/**
 * 位置以及亲和度。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
interface PositionWithAffinity {
  /**
   * 字形或字符相对于组件内容的索引，整数。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  position: number;

  /**
   * 位置亲和度，表示光标位置在字形边界处的倾向性，具体取值请参见Affinity枚举。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  affinity: Affinity;
}

/**
 * 位置亲和度枚举。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare type Affinity = import('../api/@ohos.graphics.text').default.Affinity;

/**
 * 用于描述文本布局中单行文字的度量信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare type LineMetrics = import('../api/@ohos.graphics.text').default.LineMetrics;

/**
 * 矩形区域宽度规格枚举。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 14 dynamic
 */
declare type RectWidthStyle = import('../api/@ohos.graphics.text').default.RectWidthStyle;

/**
 * 矩形区域高度规格枚举。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 14 dynamic
 */
declare type RectHeightStyle = import('../api/@ohos.graphics.text').default.RectHeightStyle;
/**
 * 文本矩形区域。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 14 dynamic
 */
declare type TextBox = import('../api/@ohos.graphics.text').default.TextBox;

/**
 * 输入法扩展信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice
 * @since 22 dynamic
 */
declare type InputMethodExtraConfig = import('../api/@ohos.inputMethod.ExtraConfig').InputMethodExtraConfig;

/**
 * 可变字体的属性。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form [since 26.0.1]
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare type FontVariation = import('../api/@ohos.graphics.text').default.FontVariation;

/**
 * 定义光标样式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
interface CaretStyle {
  /**
   * 光标尺寸，不支持百分比。
   *
   * 默认值：'2vp'
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  width?: Length;

  /**
   * 光标颜色。
   *
   * 默认值：'#ff007dff'，表示蓝色。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  color?: ResourceColor;
}

/**
 * 自定义菜单项的Id值。用于识别菜单选项，内置菜单项Id值见下列属性表格。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare class TextMenuItemId {
  /**
   * 根据id创建TextMenuItemId。
   *
   * @param { ResourceStr } id - 菜单项标识，用于创建TextMenuItemId对象以识别菜单选项。
   * @returns { TextMenuItemId } 根据传入id创建的菜单项标识对象，用于识别菜单选项。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  static of(id: ResourceStr): TextMenuItemId;

  /**
   * 判断TextMenuItemId是否相等。
   *
   * @param { TextMenuItemId } id - 需要比较的TextMenuItemId对象。
   * @returns { boolean } 两个TextMenuItemId是否相等。
   *     <br>true表示相等，false表示不相等。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  equals(id: TextMenuItemId): boolean;

  /**
   * 默认剪切，为一级菜单项。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  static readonly CUT: TextMenuItemId;

  /**
   * 默认复制，为一级菜单项。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  static readonly COPY: TextMenuItemId;

  /**
   * 默认粘贴，为一级菜单项。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  static readonly PASTE: TextMenuItemId;

  /**
   * 默认全选，为一级菜单项。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  static readonly SELECT_ALL: TextMenuItemId;

  /**
   * 互通服务，为一级菜单项。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  static readonly COLLABORATION_SERVICE: TextMenuItemId;

  /**
   * 拍摄输入，为一级菜单项。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  static readonly CAMERA_INPUT: TextMenuItemId;

  /**
   * <!--RP1--><!--RP1End-->可对选中的文本进行润色、摘要提取、排版等，为一级菜单项。该菜单项依赖大模型能力，否则不生效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 13 dynamic
   */
  static readonly AI_WRITER: TextMenuItemId;

  /**
   * 翻译，为一级菜单项。对选中的文本提供翻译服务。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 15 dynamic
   */
  static readonly TRANSLATE: TextMenuItemId;

  /**
   * 搜索，为一级菜单项。对选中的文本提供搜索服务，拉起浏览器搜索选中文本内容。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 18 dynamic
   */
  static readonly SEARCH: TextMenuItemId;

  /**
   * 分享，为一级菜单项。对选中的文本提供分享服务，拉起分享窗口分享选中文本内容。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 18 dynamic
   */
  static readonly SHARE: TextMenuItemId;

  /**
   * 打开链接，为一级菜单项。对选中的URL提供跳转服务，拉起浏览器搜索或者应用页面。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 20 dynamic
   */
  static readonly url: TextMenuItemId;

  /**
   * 新建邮件，为一级菜单项。对选中的邮箱地址提供跳转服务，拉起邮箱应用。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 20 dynamic
   */
  static readonly email: TextMenuItemId;

  /**
   * 呼叫，为一级菜单项。对选中的电话号码提供跳转服务，拉起电话拨号页面。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 20 dynamic
   */
  static readonly phoneNumber: TextMenuItemId;

  /**
   * 导航前往，为一级菜单项。对选中的地址提供跳转服务，拉起地图应用。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 20 dynamic
   */
  static readonly address: TextMenuItemId;

  /**
   * 新建日程，为一级菜单项。对选中的日期和时间提供跳转服务，拉起新建日程页面。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 20 dynamic
   */
  static readonly dateTime: TextMenuItemId;

  /**
   * <!--RP2--><!--RP2End-->对选中的文本提供AI问询能力，为一级菜单项。该菜单项依赖大模型能力，否则不生效。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 20 dynamic
   */
  static readonly askAI: TextMenuItemId;

  /**
   * 自动填充，为一级菜单项。点击后会展开二级菜单项“密码保险箱”，仅支持[Search]{@link @global:Search}、[TextInput]{@link @global:TextInput}、
   * [TextArea]{@link @global:TextArea}或[RichEditor]{@link @global:RichEditor}。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 23 dynamic
   */
  static readonly autoFill: TextMenuItemId;

  /**
   * 密码保险箱，为二级菜单项。点击该菜单项后会拉起密码保险箱应用，该应用提供自动填充账号密码能力，仅支持[Search]{@link @global:Search}、[TextInput]{@link @global:TextInput}、
   * [TextArea]{@link @global:TextArea}或[RichEditor]{@link @global:RichEditor}。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 23 dynamic
   */
  static readonly passwordVault: TextMenuItemId;

  /**
   * 快捷翻译，为一级菜单项。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  static readonly TRANSLATE_INPUT: TextMenuItemId;
}

/**
 * 文本菜单项
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface TextMenuItem {
  /**
   * 菜单名称。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  content: ResourceStr;
  /**
   * 菜单图标。
   *
   * 不支持网络图片。
   *
   * 默认值：undefined，不显示菜单图标。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  icon?: ResourceStr;
  /**
   * 菜单id。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  id: TextMenuItemId;
  /**
   * 快捷键提示。
   *
   * 该字段仅2in1设备支持。
   *
   * 默认值：undefined，不显示快捷键提示。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  labelInfo?: ResourceStr;
}

/**
 * 菜单创建时触发。
 *
 * @param { Array<TextMenuItem> } menuItems - 当前显示的菜单项。<br/>**说明：** <br/>对默认菜单项的名称、图标、快捷键提示修改不生效。
 * @returns { Array<TextMenuItem> } 处理后的菜单项。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
type OnCreateMenuCallback = (menuItems: Array<TextMenuItem>) => Array<TextMenuItem>;

/**
 * 当文本选择区域变化后显示菜单之前触发该回调，可在该回调中进行菜单数据设置。入参和返回值只包含一级菜单项，不包含二级菜单项。
 *
 * @param { Array<TextMenuItem> } menuItems - 将要显示的菜单项。
 *     <br>**说明：**
 *     <br>对默认菜单项的名称、图标、快捷键提示修改不生效。
 * @returns { Array<TextMenuItem> } 处理后的菜单项。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 20 dynamic
 */
type OnPrepareMenuCallback = (menuItems: Array<TextMenuItem>) => Array<TextMenuItem>;

/**
 * 编辑菜单选项
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface EditMenuOptions {
  /**
   * 在菜单创建时触发该回调，可在该回调中进行菜单数据设置。入参和返回值只包含一级菜单项，不包含二级菜单项。
   *
   * @param { Array<TextMenuItem> } menuItems - 将要显示的菜单项。
   *     <br>**说明：**
   *     <br>对默认菜单项的名称、图标、快捷键提示修改不生效。
   * @returns { Array<TextMenuItem> } 处理后的菜单项。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onCreateMenu(menuItems: Array<TextMenuItem>): Array<TextMenuItem>;
  /**
   * 在菜单项被点击时触发该回调，用于处理菜单项的点击行为。
   *
   * @param { TextMenuItem } menuItem - 菜单项。
   *     <br>**说明：**
   *     <br>从API version 23开始，对于具备可展开二级菜单能力的一级菜单项，例如自动填充，仅执行系统默认逻辑，不会执行用户自定义逻辑。
   * @param { TextRange } range - 选中的文本信息。
   * @returns { boolean } 菜单项的执行逻辑。
   *     <br>返回为true，拦截系统默认逻辑，仅执行自定义逻辑。
   *     <br>返回为false，先执行自定义逻辑，再执行系统逻辑。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onMenuItemClick(menuItem: TextMenuItem, range: TextRange): boolean;

  /**
   * 当文本选择区域变化后显示菜单之前触发该回调，可在该回调中进行菜单数据设置。
   *
   * 与[onCreateMenu]{@link EditMenuOptions.onCreateMenu}功能相似但触发时机不同：onCreateMenu在菜单创建时触发，适用于初始化菜单项；本接口在每次选择区域变化后、菜单显示前触
   * 发，适用于根据选择内容动态调整菜单。两者可同时使用。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  onPrepareMenu?: OnPrepareMenuCallback;
}

/**
 * 后端返回的文本装饰线样式信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
interface DecorationStyleResult {
  /**
   * 装饰线类型。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  type: TextDecorationType;

  /**
   * 装饰线颜色。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  color: ResourceColor;

  /**
   * 装饰线样式。
   *
   * 默认值：TextDecorationStyle.SOLID
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  style?: TextDecorationStyle;

  /**
   * 装饰线粗细缩放比例。
   *
   * 默认值：1.0
   *
   * 取值范围：[0, +∞)
   *
   * **说明：** 负值按默认值处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  thicknessScale?: number;
}

/**
 * 字体配置项。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form
 * @atomicservice
 * @since 12 dynamic
 */
declare interface FontSettingOptions {
  /**
   * 是否启用可变字重调节。字体配置项作为
   * [fontWeight]{@link TextAttribute#fontWeight(weight: number | FontWeight | ResourceStr, options?: FontSettingOptions)}
   * 接口的入参，fontWeight接口中weight取值为[100, 900]内非整百数值时，enableVariableFontWeight用于设置weight的值是否生效。
   *
   * 默认值：false
   *
   * true：启用可变字重调节。此时如果weight取值为[100, 900]范围内任意整数，字重取值为weight，否则取默认值400。
   *
   * false：禁用可变字重调节。此时如果weight取值为[100, 900]范围内的整百数值，字重取值为weight；weight是非整百数值时，字重取默认值400。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 12 dynamic
   */
  enableVariableFontWeight?: boolean;
}

/**
 * 文本变化相关信息，包括变化前后的选区范围、变化前的文本内容等。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 15 dynamic
 */
declare interface TextChangeOptions {
  /**
   * 变化前的选区范围。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  rangeBefore: TextRange;

  /**
   * 变化后的选区范围。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  rangeAfter: TextRange;

  /**
   * 变化前的文本内容。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  oldContent: string;

  /**
   * 变化前的预上屏信息。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  oldPreviewText: PreviewText;
}

/**
 * 文本变化的详细信息，包括预上屏。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 15 dynamic
 */
interface EditableTextChangeValue {
  /**
   * 当前的文本内容。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  content: string;

  /**
   * 预上屏的内容信息。
   *
   * 默认值：undefined，表示无预上屏内容。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  previewText?: PreviewText;

  /**
   * 变化的文本内容信息。
   *
   * 默认值：undefined。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  options?: TextChangeOptions;
}

/**
 * 菜单的显示模式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 16 dynamic
 */
declare enum TextMenuShowMode {
  /**
   * 显示在当前窗口中。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 16 dynamic
   */
  DEFAULT = 0,

  /**
   * 优先显示在独立窗口中，若不支持独立窗口，则显示在当前窗口中。
   *
   * **说明：**
   *
   * 除应用主窗口、应用子窗口、系统模态窗口及系统桌面类型的窗口外，其他类型的窗口不支持将文本选择菜单显示在独立窗口中。
   *
   * 在预览器中不支持将文本选择菜单显示在独立窗口中。
   *
   * 在[UIExtension]{@link @ohos.arkui.uiExtension:uiExtension}中不支持将文本选择菜单显示在独立窗口中。
   *
   * 当文本类组件已经显示在子窗类型的[Popup]{@link @ohos.arkui.advanced.Popup}、[Dialog]{@link @ohos.arkui.advanced.Dialog}、
   * [Toast](docroot://ui/arkts-create-toast.md)、[Menu]{@link @global:Menu}中时，不支持将其对应的文本选择菜单显示在独立窗口中。
   *
   * 当TextInput、TextArea可支持拉起AutoFill时，不支持将其对应的文本选择菜单显示在独立窗口中。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 16 dynamic
   */
  PREFER_WINDOW = 1
}

/**
 * 菜单选项。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 16 dynamic
 */
declare interface TextMenuOptions {
  /**
   * 菜单的显示模式。
   *
   * 默认值：TextMenuShowMode.DEFAULT
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 16 dynamic
   */
  showMode?: TextMenuShowMode;
}
/**
 * 键盘外观。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice
 * @since 15 dynamic
 */
declare enum KeyboardAppearance {
  /**
   * 默认外观模式，不采用沉浸式风格。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 15 dynamic
   */
  NONE_IMMERSIVE = 0,

  /**
   * 沉浸式模式，跟随系统。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 15 dynamic
   */
  IMMERSIVE = 1,

  /**
   * 浅色沉浸式风格。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 15 dynamic
   */
  LIGHT_IMMERSIVE = 2,

  /**
   * 深色沉浸式风格。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 15 dynamic
   */
  DARK_IMMERSIVE = 3
}

/**
 * 设置文本的行间距，是否仅在行与行之间生效。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 20 dynamic
 */
declare interface LineSpacingOptions {
  /**
   * 文本的行间距是否仅在行与行之间生效。
   *
   * 当设置为true时，行间距仅适用于行与行之间，首行上方和尾行下方无额外的行间距。当设置为false时，首行上方和尾行下方均会存在行间距。
   *
   * 默认值：false
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  onlyBetweenLines?: boolean;
}

/**
 * 语音按钮选项。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @systemapi
 * @stagemodelonly
 * @atomicservice
 * @since 23 dynamic
 */
interface VoiceButtonOptions {
  /**
   * 输入框启用或禁用语音按钮。
   * 
   * true表示启用语音按钮，false表示禁用语音按钮。
   * 
   * 默认值：false
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @atomicservice
   * @since 23 dynamic
   */
  enabled?: boolean;
}

/**
 * 字体配置项。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 24 dynamic
 */
declare interface FontConfigs {
  /**
   * 字体粗细配置。默认值继承[FontWeightConfigs]{@link FontWeightConfigs}。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 24 dynamic
   */
  fontWeightConfigs?: FontWeightConfigs;
}

/**
 * 字体粗细配置项。当传入该配置对象时（包括空对象{}），未显式设置的属性将使用默认值。当传入null或undefined时，不应用默认值，字体粗细行为与父组件文本保持一致。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 24 dynamic
 */
declare interface FontWeightConfigs {
  /**
   * 是否启用可变字重调节。当设置字体粗细的值weight为[100, 900]内非整百数值时，enableVariableFontWeight用于设置weight的值是否生效。
   *
   * 默认值：false
   *
   * true：启用可变字重调节。此时如果weight取值为[100, 900]范围内任意整数，字重取值为weight，否则取默认值400。
   *
   * false：禁用可变字重调节。此时如果weight取值为[100, 900]范围内的整百数值，字重取值为weight；weight是非整百数值时，字重取默认值400。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 24 dynamic
   */
  enableVariableFontWeight?: boolean;
  /**
   * 是否随设备的字体粗细级别自动更新字重。
   *
   * 默认值：true
   *
   * true：当设备的字体粗细级别发生变化时，字重会自动更新。
   *
   * false：当设备的字体粗细级别发生变化时，字重不会自动更新。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 24 dynamic
   */
  enableDeviceFontWeightCategory?: boolean;
}

/**
 * 文本着色器效果基类。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form [since 26.1.0]
 * @atomicservice
 * @since 20 dynamic
 */
declare class ShaderStyle {}

/**
 * 显示为线性渐变。LinearGradientStyle继承自[ShaderStyle]{@link ShaderStyle}。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form [since 26.1.0]
 * @atomicservice
 * @since 20 dynamic
 */
declare class LinearGradientStyle extends ShaderStyle {
  /**
   * 用于创建LinearGradientStyle对象的构造函数。
   *
   * @param { LinearGradientOptions } options - 显示为线性渐变效果。
   *     <br>[LinearGradientOptions]{@link LinearGradientOptions}中的direction默认值按
   *     [GradientDirection]{@link GradientDirection}中的NONE处理。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form [since 26.1.0]
   * @atomicservice
   * @since 20 dynamic
   */
  constructor(options: LinearGradientOptions);

  /**
   * 显示为线性渐变效果。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form [since 26.1.0]
   * @atomicservice
   * @since 20 dynamic
   */
  options: LinearGradientOptions;
}

/**
 * 显示为径向渐变。RadialGradientStyle继承自[ShaderStyle]{@link ShaderStyle}。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form [since 26.1.0]
 * @atomicservice
 * @since 20 dynamic
 */
declare class RadialGradientStyle extends ShaderStyle {
  /**
   * 用于创建RadialGradientStyle对象的构造函数。
   *
   * @param { RadialGradientOptions } options - 显示为径向渐变效果。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form [since 26.1.0]
   * @atomicservice
   * @since 20 dynamic
   */
  constructor(options: RadialGradientOptions);

  /**
   * 显示为径向渐变效果。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form [since 26.1.0]
   * @atomicservice
   * @since 20 dynamic
   */
  options: RadialGradientOptions;
}

/**
 * 显示为纯色。ColorShaderStyle继承自[ShaderStyle]{@link ShaderStyle}。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @form [since 26.1.0]
 * @atomicservice
 * @since 20 dynamic
 */
declare class ColorShaderStyle extends ShaderStyle {
  /**
   * 用于创建ColorShaderStyle对象的构造函数。
   *
   * @param { ResourceColor } color - 显示为纯色效果。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form [since 26.1.0]
   * @atomicservice
   * @since 20 dynamic
   */
  constructor(color: ResourceColor);

  /**
   * 显示为纯色效果。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form [since 26.1.0]
   * @atomicservice
   * @since 20 dynamic
   */
  color: ResourceColor;
}

/**
 * 文本动效基类。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 20 dynamic
 */
declare class ContentTransition {}

/**
 * 数字翻牌动效。仅限正整数，不支持小数和负数。不支持渐变色和Text跑马灯模式。不支持选中，[copyOption]{@link TextAttribute#copyOption}属性无效。当文本存在子组件时或通过属性字符串设置时，数字
 * 翻牌失效。
 * 
 * NumericTextTransition继承自[ContentTransition]{@link ContentTransition}。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform [since 23]
 * @atomicservice
 * @since 20 dynamic
 */
declare class NumericTextTransition extends ContentTransition {
  /**
   * 用于创建NumericTextTransition对象的构造函数。
   *
   * @param { NumericTextTransitionOptions } [options] - 设置数字翻牌动效。 默认值继承
   *     [NumericTextTransitionOptions]{@link NumericTextTransitionOptions}。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 23]
   * @atomicservice
   * @since 20 dynamic
   */
  constructor(options?: NumericTextTransitionOptions);

  /**
   * 翻牌方向。
   * 
   * 默认值：FlipDirection.DOWN
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  flipDirection?: FlipDirection;

  /**
   * 是否开启翻牌模糊效果。
   * 
   * 默认值：false
   * 
   * true：开启翻牌模糊效果。
   * 
   * false：不开启翻牌模糊效果。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  enableBlur?: boolean;
}

/**
 * 数字翻牌的参数。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 20 dynamic
 */
declare interface NumericTextTransitionOptions {
  /**
   * 翻牌方向。
   * 
   * 默认值：FlipDirection.DOWN
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  flipDirection?: FlipDirection;

  /**
   * 是否开启翻牌模糊效果。
   * 
   * 默认值：false
   * 
   * true：开启翻牌模糊效果。
   * 
   * false：不开启翻牌模糊效果。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  enableBlur?: boolean;
}

/**
 * 翻牌方向。默认值为DOWN。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 20 dynamic
 */
declare enum FlipDirection {
  /**
   * 内容往下翻。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  DOWN = 0,

  /**
   * 内容往上翻。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  UP = 1
}

/**
 * 保存文本内容及样式的载体，支持排版与绘制操作。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @since 20 dynamic
 */
declare type Paragraph = import('../api/@ohos.graphics.text').default.Paragraph;

/**
 * 自动大小写模式类型，只提供接口能力，具体实现由输入法应用决定。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 20 dynamic
 */
declare enum AutoCapitalizationMode {

  /**
   * 默认状态，不进行自动大小写处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  NONE = 0,

  /**
   * 按单词自动大小写，即输入单词的首个字符大写，其他字符小写。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  WORDS = 1,

  /**
   * 按句子自动大小写，即输入句子的首个字符大写，其他字符小写。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  SENTENCES = 2,

  /**
   * 按全字符自动大小写。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  ALL_CHARACTERS = 3
}

/**
 * 配置TextArea组件，文本超长时的显示效果。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 20 dynamic
 */
declare interface MaxLinesOptions {
  /**
   * `overflowMode`可配置[TextArea]{@link @global:TextArea}组件的非内联模式。当超出设置的`maxLines`最大行数时，会启用滚动效果。需同时配置
   * [textOverflow]{@link TextAreaAttribute#textOverflow}，且仅当`textOverflow`为None或Clip时，`MaxLinesMode`才能生效。默认情况下，
   * `MaxLinesMode`的值为Clip，超出`maxLines`后文本会被截断。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  overflowMode?: MaxLinesMode;
}

/**
 * TextArea组件在文本超长时显示效果。默认值为CLIP，按最大行截断显示。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 20 dynamic
 */
declare enum MaxLinesMode {
  /**
   * 文本超长时按最大行截断显示。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  CLIP = 0,

  /**
   * 文本超长时可滚动显示。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  SCROLL = 1
}

/**
 * 组件内容变化原因。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @systemapi
 * @stagemodelonly
 * @since 20 dynamic
 */
declare enum TextChangeReason {
  /**
   * 未知原因。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 20 dynamic
   */
  UNKNOWN = 0,

  /**
   * 用户输入。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 20 dynamic
   */
  INPUT = 1,

  /**
   * 粘贴。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 20 dynamic
   */
  PASTE = 2,

  /**
   * 剪切。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 20 dynamic
   */
  CUT = 3,

  /**
   * 拖拽。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 20 dynamic
   */
  DRAG = 4,

  /**
   * 自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 20 dynamic
   */
  AUTO_FILL = 5,

  /**
   * AI帮写。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 20 dynamic
   */
  AI_WRITE = 6,

  /**
   * 重做。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 20 dynamic
   */
  REDO = 7,

  /**
   * 撤销。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 20 dynamic
   */
  UNDO = 8,

  /**
   * 开发者调用组件接口。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 20 dynamic
   */
  CONTROLLER = 9,

  /**
   * 无障碍接口。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 20 dynamic
   */
  ACCESSIBILITY = 10,

  /**
   * 跨端拍照协同输入。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 20 dynamic
   */
  COLLABORATION = 11,

  /**
   * 手写笔。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 20 dynamic
   */
  STYLUS = 12
}

/**
 * 键盘模糊效果。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @systemapi
 * @stagemodelonly
 * @since 20 dynamic
 */
declare enum KeyboardGradientMode {
  /**
   * 键盘无模糊效果。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 20 dynamic
   */
  NONE = 0,

  /**
   * 键盘设置线性渐变模糊效果。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 20 dynamic
   */
  LINEAR_GRADIENT = 1
}

/**
 * 键盘流光效果。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @systemapi
 * @stagemodelonly
 * @since 20 dynamic
 */
declare enum KeyboardFluidLightMode {
  /**
   * 键盘无流光效果。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 20 dynamic
   */
  NONE = 0,

  /**
   * 键盘设置流光效果。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 20 dynamic
   */
  BACKGROUND_FLUID_LIGHT = 1
}

/**
 * 文本排版方向。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 22 dynamic
 */
declare enum TextDirection {
  /**
   * 文本排版方向从左到右。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 22 dynamic
   */
  LTR = 0,
  /**
   * 文本排版方向从右到左。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 22 dynamic
   */
  RTL = 1,
  /**
   * 文本排版方向遵循组件布局方向。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  DEFAULT = 2,
  /**
   * 遵循自身实际文本内容的排版方向，如果文本为 RTL（Right-to-Left）类语言（如藏文、维吾尔文），文本排版方向为从右到左。如果为 LTR（Left-to-Right）类语言（如中文、英文），文本排版方向为从左到右。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  AUTO = 3
}

/**
 * 键盘外观样式属性。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @systemapi
 * @stagemodelonly
 * @since 20 dynamic
 */
declare interface KeyboardAppearanceConfig {
  /**
   * 键盘的模糊效果。
   * 
   * 默认值：KeyboardGradientMode.NONE
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 20 dynamic
   */
  gradientMode?: KeyboardGradientMode;

  /**
   * 键盘的流光效果。
   * 
   * 默认值：KeyboardFluidLightMode.NONE
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 20 dynamic
   */
  fluidLightMode?: KeyboardFluidLightMode;
}

/**
 * 输入控件绑定输入法客户端类型。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 20 dynamic
 */
declare interface IMEClient {
  /**
   * 当前输入控件的组件UniqueId。取值范围大于等于0。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  nodeId: number;

  /**
   * 设置输入法扩展信息。
   *
   * @param { InputMethodExtraConfig } config - 输入法扩展信息。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 22 dynamic
   */
  setExtraConfig(config: InputMethodExtraConfig): void;
}

/**
 * 文本布局选项。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @since 20 dynamic
 */
declare interface TextLayoutOptions {
  /**
   * 设置被计算文本布局宽度。若不设置则宽度为单行布局所占最大宽度值。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @since 20 dynamic
   */
  constraintWidth?: LengthMetrics;
}

/**
 * 文本拖拽时的背板样式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 23 dynamic
 */
declare interface SelectedDragPreviewStyle {
  /**
   * 用于设置文本拖拽时的背板颜色。
   *
   * 默认值：跟随主题。默认主题时，浅色模式显示白色，深色模式显示黑色。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  color?: ResourceColor;
}

/**
 * Span的无障碍朗读功能属性。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 23 dynamic
 */
declare interface AccessibilitySpanOptions {
  /**
   * 无障碍文本属性。组件无文本属性时，屏幕朗读选中此组件不会播报。设置该属性后可为此类组件设置无障碍文本，屏幕朗读时将播报该文本，帮助使用者明确选中了什么组件。
   * 
   * 默认值：''
   * 
   * 值为undefined时，按默认值处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  accessibilityText?: ResourceStr;

  /**
   * 无障碍说明属性。此描述用于向用户详细解释当前组件，开发人员应提供详尽的文本说明，以协助用户理解即将执行的操作及其后果，尤其当这些后果无法仅从组件的属性和无障碍文本中直接获取时。
   * 
   * 默认值：''
   * 
   * 值为undefined时，按默认值处理。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  accessibilityDescription?: ResourceStr;

  /**
   * 无障碍重要性。用于设置组件是否可被无障碍辅助服务识别。
   * 支持取值如下：
   * "auto"：当前组件由无障碍辅助服务和ArkUI进行综合判断组件是否可被无障碍辅助服务所识别。
   * "yes"：当前组件可被无障碍辅助服务识别。
   * "no"：当前组件不可被无障碍辅助服务识别。
   * "no-hide-descendants"：当前组件及其所有子组件不可被无障碍辅助服务所识别。
   * **说明：**
   * 当accessibilityLevel设置成"auto"时，组件是否可被无障碍辅助服务所识别取决于以下多方面因素：
   * 1. 组件是否可被识别由无障碍辅助服务内部判断，自行选择。
   * 2. 若组件的父组件accessibilityGroup属性中isGroup设置为true，无障碍服务将不再关注其子组件内容，组件不可被无障碍辅助服务所识别。
   * 3. 若组件的父组件accessibilityLevel属性设置为"no-hide-descendants"，组件不可被无障碍辅助服务所识别。
   * 默认值："auto"
   * 值为undefined时，按默认值处理。
   *
   * @default "auto".
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  accessibilityLevel?: string;
}

/**
 * 定义线条拐角的样式，即在绘制折线时线段拐角处的画笔样式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare enum StrokeJoinStyle {

  /**
   * 拐角类型为锐角。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  MITER_JOIN = 0,

  /**
   * 拐角类型为圆角。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  ROUND_JOIN = 1,

  /**
   * 拐角类型为平角。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  BEVEL_JOIN = 2
}

/**
 * 文本渲染的增量更新策略。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare enum IncrementalUpdatePolicy {
  /**
   * 不启用增量更新，采用全量布局渲染。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  NONE = 0,

  /**
   * 启用增量更新，使用段落级缓存。该策略生效的前提是文本绑定的属性字符串对象保持不变，若属性字符串对象发生变化则无法命中缓存。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  PARAGRAPH_CACHE = 1
}