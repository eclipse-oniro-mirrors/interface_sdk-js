/*
 * Copyright (c) 2021-2024 Huawei Device Co., Ltd.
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
 * 单行文本输入框类型。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 7 dynamic
 */
declare enum InputType {
  /**
   * 基本输入模式，无特殊限制。
   *
   * 内联输入风格只支持InputType.Normal类型。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  Normal,

  /**
   * 纯数字输入模式。
   *
   * 不支持负数、小数。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  Number,

  /**
   * 电话号码输入模式。
   *
   * 支持输入数字、空格、+ 、-、*、#、(、)，长度不限。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  PhoneNumber,

  /**
   * 邮箱地址输入模式。
   *
   * 支持数字、字母、下划线、小数点、!、#、$、%、&、'、"、*、+、-、/、=、?、^、`、{、|、}、~，以及@（仅支持一个）。邮箱地址格式需符合基本规范：@字符前为用户名部分，@字符后为域名部分。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  Email,

  /**
   * 密码输入模式。
   *
   * 默认输入文字短暂显示后变成圆点。从API version 12开始，PC/2in1设备上输入文字直接显示为圆点。
   *
   * TV设备上输入框末尾默认不显示小眼睛图标，其他设备输入框末尾默认显示小眼睛图标。
   *
   * 密码输入模式中，[decoration]{@link TextInputAttribute#decoration}、[showUnderline]{@link TextInputAttribute#showUnderline}、
   * [lineHeight]{@link TextInputAttribute#lineHeight}、[fontFeature]{@link TextInputAttribute#fontFeature}不生效。
   *
   * 在已启用密码保险箱的情况下，支持用户名、密码的自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  Password,

  /**
   * 纯数字密码输入模式。
   *
   * 默认输入文字短暂显示后变成圆点。从API version 12开始，PC/2in1设备上输入文字直接显示为圆点。
   *
   * TV设备上输入框末尾默认不显示小眼睛图标，其他设备输入框末尾默认显示小眼睛图标。
   *
   * 密码输入模式中，[decoration]{@link TextInputAttribute#decoration}、[showUnderline]{@link TextInputAttribute#showUnderline}、
   * [lineHeight]{@link TextInputAttribute#lineHeight}、[fontFeature]{@link TextInputAttribute#fontFeature}不生效。在已启用密码保险箱的
   * 情况下，支持用户名、密码的自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  NUMBER_PASSWORD = 8,

  /**
   * 锁屏应用密码输入模式。支持输入数字、字母、下划线、空格、特殊字符。密码显示小眼睛图标并且默认会将文字变成圆点，从API version 12开始，Wearable设备上输入文字直接显示为圆点。密码输入模式不支持下划线样式。 
   * 
   * **系统接口：** 此接口为系统接口。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @since 11 dynamic
   */
  SCREEN_LOCK_PASSWORD = 9,

  /**
   * 用户名输入模式，无特殊限制。
   *
   * 在已启用密码保险箱的情况下，支持用户名的自动保存和自动填充，用于配合[InputType.Password]{@link InputType}、
   * [InputType.NUMBER_PASSWORD]{@link InputType}、[InputType.NEW_PASSWORD]{@link InputType}完成用户名密码配对填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  USER_NAME = 10,

  /**
   * 新密码输入模式。
   *
   * 默认输入文字短暂显示后变成圆点。从API version 12开始，PC/2in1设备上输入文字直接显示为圆点。
   *
   * TV设备上输入框末尾默认不显示小眼睛图标，其他设备输入框末尾默认显示小眼睛图标。
   *
   * 密码输入模式中，[decoration]{@link TextInputAttribute#decoration}、[showUnderline]{@link TextInputAttribute#showUnderline}、
   * [lineHeight]{@link TextInputAttribute#lineHeight}、[fontFeature]{@link TextInputAttribute#fontFeature}不生效。在已启用密码保险箱的
   * 情况下，支持自动生成新密码。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  NEW_PASSWORD = 11,

  /**
   * 带小数点的数字输入模式。
   *
   * 支持数字，小数点（只能存在一个小数点）。不支持负数（包括负数整数和负数小数）。若需支持负数输入，请使用[inputFilter]{@link TextInputAttribute#inputFilter}属性实现负数过滤。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 11 dynamic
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
 * 自动填充类型。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice
 * @since 12 dynamic
 */
declare enum ContentType {
  /**
   * 【用户名】在已启用密码保险箱的情况下，支持用户名的自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  USER_NAME = 0,

  /**
   * 【密码】在已启用密码保险箱的情况下，支持密码的自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  PASSWORD = 1,

  /**
   * 【新密码】在已启用密码保险箱的情况下，支持自动生成新密码。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  NEW_PASSWORD = 2,

  /**
   * 【详细地址】在已启用情景化自动填充的情况下，支持详细地址的自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  FULL_STREET_ADDRESS = 3,

  /**
   * 【门牌号】在已启用情景化自动填充的情况下，支持门牌号的自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  HOUSE_NUMBER = 4,

  /**
   * 【区/县】在已启用情景化自动填充的情况下，支持区/县的自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  DISTRICT_ADDRESS = 5,

  /**
   * 【市】在已启用情景化自动填充的情况下，支持市的自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  CITY_ADDRESS = 6,

  /**
   * 【省】在已启用情景化自动填充的情况下，支持省的自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  PROVINCE_ADDRESS = 7,

  /**
   * 【国家】在已启用情景化自动填充的情况下，支持国家的自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  COUNTRY_ADDRESS = 8,

  /**
   * 【姓名】在已启用情景化自动填充的情况下，支持姓名的自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  PERSON_FULL_NAME = 9,

  /**
   * 【姓氏】在已启用情景化自动填充的情况下，支持姓氏的自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  PERSON_LAST_NAME = 10,

  /**
   * 【名字】在已启用情景化自动填充的情况下，支持名字的自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  PERSON_FIRST_NAME = 11,

  /**
   * 【手机号码】在已启用情景化自动填充的情况下，支持手机号码的自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  PHONE_NUMBER = 12,

  /**
   * 【国家代码】在已启用情景化自动填充的情况下，支持国家代码的自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  PHONE_COUNTRY_CODE = 13,

  /**
   * 【包含国家代码的手机号码】在已启用情景化自动填充的情况下，支持包含国家代码的手机号码的自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  FULL_PHONE_NUMBER = 14,

  /**
   * 【邮箱地址】在已启用情景化自动填充的情况下，支持邮箱地址的自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  EMAIL_ADDRESS = 15,

  /**
   * 【银行卡号】在已启用情景化自动填充的情况下，支持银行卡号的自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  BANK_CARD_NUMBER = 16,

  /**
   * 【身份证号】在已启用情景化自动填充的情况下，支持身份证号的自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  ID_CARD_NUMBER = 17,

  /**
   * 【昵称】在已启用情景化自动填充的情况下，支持昵称的自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  NICKNAME = 23,

  /**
   * 【无街道地址】在已启用情景化自动填充的情况下，支持无街道地址的自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  DETAIL_INFO_WITHOUT_STREET = 24,

  /**
   * 【标准地址】在已启用情景化自动填充的情况下，支持标准地址的自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  FORMAT_ADDRESS = 25,

  /**
   * 【护照号】在已启用情景化自动填充的情况下，支持护照号的自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 18 dynamic
   */
  PASSPORT_NUMBER = 26,

  /**
   * 【护照有效期】在已启用情景化自动填充的情况下，支持护照有效期的自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 18 dynamic
   */
  VALIDITY = 27,

  /**
   * 【护照签发地】在已启用情景化自动填充的情况下，支持护照签发地的自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 18 dynamic
   */
  ISSUE_AT = 28,

  /**
   * 【发票抬头名称】在已启用情景化自动填充的情况下，支持发票抬头名称的自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 18 dynamic
   */
  ORGANIZATION = 29,

  /**
   * 【税号】在已启用情景化自动填充的情况下，支持税号的自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 18 dynamic
   */
  TAX_ID = 30,

  /**
   * 【所在地区】在已启用情景化自动填充的情况下，支持所在地区的自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 18 dynamic
   */
  ADDRESS_CITY_AND_STATE = 31,

  /**
   * 【航班号】暂不支持自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 18 dynamic
   */
  FLIGHT_NUMBER = 32,

  /**
   * 【驾驶证号】暂不支持自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 18 dynamic
   */
  LICENSE_NUMBER = 33,

  /**
   * 【驾驶证档案编号】暂不支持自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 18 dynamic
   */
  LICENSE_FILE_NUMBER = 34,

  /**
   * 【车牌号】在已启用情景化自动填充的情况下，支持车牌号的自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 18 dynamic
   */
  LICENSE_PLATE = 35,

  /**
   * 【行驶证发动机号】暂不支持自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 18 dynamic
   */
  ENGINE_NUMBER = 36,

  /**
   * 【车架号】暂不支持自动保存和自动填充。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 18 dynamic
   */
  LICENSE_CHASSIS_NUMBER = 37
}

/**
 * 输入法回车键类型。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 7 dynamic
 */
declare enum EnterKeyType {
  /**
   * 显示为开始样式。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  Go = 2,

  /**
   * 显示为搜索样式。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  Search = 3,

  /**
   * 显示为发送样式。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  Send = 4,

  /**
   * 显示为下一步样式。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  Next = 5,

  /**
   * 显示为完成样式。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  Done = 6,

  /**
   * 显示为上一步样式。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  PREVIOUS = 7,

  /**
   * 显示为换行样式。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  NEW_LINE = 8
}

/**
 * 定义下划线颜色宽度属性。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
declare interface UnderlineColor {
  /**
   * 键入时下划线颜色。不填写、undefined、null、无效值时恢复默认，默认为主题配置的下划线颜色。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  typing?: ResourceColor | undefined;
  /**
   * 非特殊状态时下划线颜色。不填写、undefined、null、无效值时恢复默认，默认为主题配置的下划线颜色。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  normal?: ResourceColor | undefined;
  /**
   * 错误时下划线颜色。不填写、undefined、null、无效值时恢复默认，默认为主题配置的下划线颜色。此选项会修改showCounter属性中达到最大字符数时的颜色。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  error?: ResourceColor | undefined;
  /**
   * 禁用时下划线颜色。不填写、undefined、null、无效值时恢复默认，默认为主题配置的下划线颜色。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  disable?: ResourceColor | undefined;
}

/**
 * 定义用户提交事件。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 11 dynamic
 */
declare interface SubmitEvent {
  /**
   * 用户自定义输入框编辑状态，调用时保持编辑态。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 11 dynamic
   */
  keepEditableState(): void;

  /**
   * 输入框文本内容。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 11 dynamic
   */
  text: string;
}

/**
 * TextInput组件的控制器继承自[TextContentControllerBase]{@link TextContentControllerBase}，涉及的接口有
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
 * controller: TextInputController = new TextInputController();
 * ```
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full [since 10]
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 8 dynamic
 */
declare class TextInputController extends TextContentControllerBase {
  /**
   * TextInputController的构造函数。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  constructor();

  /**
   * 设置输入光标的位置。当取值小于0时，取0，大于文本长度时，显示在文本末尾。
   *
   * @param { number } value - 从字符串开始到光标所在位置的字符长度。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  caretPosition(value: number): void;

  /**
   * 设置文本选择区域并高亮显示。
   *
   * @param { number } selectionStart - 文本选择区域起始位置，文本框中文字的起始位置为0。当selectionStart<0时，按照0处理；当selectionStart大于文本长度时，按照文本长度处
   *     理。
   * @param { number } selectionEnd - 文本选择区域结束位置。当selectionEnd<0时，按照0处理；当selectionEnd大于文本长度时，按照文本长度处理。
   * @param { SelectionOptions } [options] - 选中文字时的配置，用于控制文本选择菜单的显示策略。
   *     <br>配置项包括menuPolicy，用于指定菜单显示方式：MenuPolicy.DEFAULT表示按系统默认行为显示菜单；MenuPolicy.SHOW表示强制显示菜单；MenuPolicy.HIDE表示强制隐藏菜单。
   *     <br>默认值MenuPolicy.DEFAULT
   *     <br>从API version 12开始，该接口中的options参数支持在原子化服务中使用。 [since 12]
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
 * TextInput初始化参数。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 7 dynamic
 */
declare interface TextInputOptions {
  /**
   * 设置无输入时的提示文本。不设置时默认无提示文本。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  placeholder?: ResourceStr;

  /**
   * 设置输入框当前的文本内容。不设置时默认为空字符串。
   *
   * 建议通过onChange事件将状态变量与文本实时绑定，
   *
   * 避免组件刷新时TextInput中的文本内容异常。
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
   * 设置TextInput控制器。当需要通过控制器调用光标设置、文本选择等方法时传入此参数。不设置时默认无控制器，无法使用控制器相关方法。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  controller?: TextInputController;
}

/**
 * 文本输入样式。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 9 dynamic
 */
declare enum TextInputStyle {
  /**
   * 默认风格，光标宽1.5vp，光标高度与文本选中高亮高度和字体大小相关。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  Default,

  /**
   * 内联输入风格，也称内联模式。文本选中高亮高度与输入框高度相同。
   *
   * 内联输入是在有明显的编辑态/非编辑态的区分场景下使用，例如：文件列表视图中的重命名。
   *
   * 不支持showError属性。
   *
   * 不支持showCounter属性，内联模式下字符计数器不显示。
   *
   * 内联模式下，不支持拖入文本。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  Inline,
}

/**
 * 单行文本输入框组件，用于接收用户的单行文本输入。支持多种输入类型（如文本、密码、邮箱、数字等）、自定义样式（字体、颜色、下划线、装饰线等）、输入过滤、密码输入模式、自动填充等功能，适用于登录注册、搜索、表单填写等多种场景。能够解决文本
 * 输入验证、格式化、安全输入等常见需求，简化开发流程、提升用户体验并增强数据安全性。
 *
 * > **说明：**
 * >
 * > - 该组件从API version 7开始支持。后续版本的新增接口，采用上角标单独标记接口的起始版本。
 * >
 * > - 该组件仅支持单文本样式，若需实现富文本样式，建议使用[RichEditor]{@link @global:RichEditor}组件。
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
interface TextInputInterface {
  /**
   *
   * 定义单行文本输入组件构造函数。
   *
   * @param { TextInputOptions } value - TextInput组件参数。默认值undefined。不设置该参数时，输入框初始化为空。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  (value?: TextInputOptions): TextInputAttribute;
}

/**
 * PasswordIcon对象。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform [since 11]
 * @atomicservice [since 11]
 * @since 10 dynamic
 */
interface PasswordIcon {
  /**
   * 密码输入模式时，能够切换密码可见时显示的图标。默认为系统提供的密码图标。
   *
   * string格式可用于加载网络图片和本地图片。
   *
   * 网络图片支持http或https协议的URL格式；本地图片支持应用资源路径格式。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  onIconSrc?: string | Resource;

  /**
   * 密码输入模式时，能够切换密码不可见时显示的图标。默认为系统提供的密码图标。
   *
   * string格式可用于加载网络图片和本地图片。
   *
   * 网络图片支持http或https协议的URL格式；本地图片支持应用资源路径格式。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  offIconSrc?: string | Resource;
}

/**
 * 提交回调。
 *
 * @param { EnterKeyType } enterKey - 输入法回车键类型。
 * @param { SubmitEvent } event - 提交事件。可以控制是否收起键盘。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 18 dynamic
 */
declare type OnSubmitCallback = (enterKey: EnterKeyType, event: SubmitEvent) => void;

/**
 * 文本选择变化回调或光标位置变化回调。
 *
 * @param { number } selectionStart - 所选文本的起始位置，文字的起始位置为0。
 * @param { number } selectionEnd - 所选文本的结束位置。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 18 dynamic
 */
declare type OnTextSelectionChangeCallback = (selectionStart: number, selectionEnd: number) => void;

/**
 * 文本内容滚动回调。
 *
 * @param { number } totalOffsetX - 文本在内容区的横坐标偏移，单位px。
 * @param { number } totalOffsetY - 文本在内容区的纵坐标偏移，单位px。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 18 dynamic
 */
declare type OnContentScrollCallback = (totalOffsetX: number, totalOffsetY: number) => void;

/**
 * 粘贴回调。
 *
 * @param { string } content - 粘贴的文本内容。
 * @param { PasteEvent } event - 用户自定义的粘贴事件。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 18 dynamic
 */
declare type OnPasteCallback = (content: string, event: PasteEvent) => void;

/**
 * 除支持[通用属性]{@link CommonMethod}，还支持以下属性：
 *
 * > **说明：**
 * >
 * > 默认情况下，通用属性[padding]{@link CommonMethod#padding}的默认值为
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
 * > 输入框开启下划线模式时，通用属性padding的默认值为
 *
 * {
 *
 * &nbsp;top: '12vp',
 *
 * &nbsp;right: '0vp',
 *
 * &nbsp;bottom: '12vp',
 *
 * &nbsp;left: '0vp'
 *
 * }
 *
 * > 当输入框设置padding为0时，可设置
 * > [borderRadius]{@link CommonMethod#borderRadius(value: Length | BorderRadiuses | LocalizedBorderRadiuses)}为0避免光标被截断。
 * > 当光标在文本框边缘显示异常时，请检查是否是padding、borderRadius属性影响造成。
 * >
 * > 从API version 10开始，单行输入框可设置.width('auto')使组件宽度自适应文本宽度，自适应时组件宽度受constraintSize属性以及父容器传递的最大最小宽度限制，其余使用方式参考
 * > [尺寸设置]{@link CommonMethod}。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 7 dynamic
 * @noninterop
 */
declare class TextInputAttribute extends CommonMethod<TextInputAttribute> {
  /**
   * 设置输入框类型。
   *
   * 不同的InputType会拉起对应类型的键盘，同时限制输入。未通过该接口设置时，默认为InputType.Normal。
   *
   * > **说明：**
   * >
   * > 密码填充服务需要密码相关的[输入框类型]{@link InputType}(如InputType.Password、InputType.NUMBER_PASSWORD、InputType.NEW_PASSWORD、InputType.USER_NAME)。<!--RP2--><!--RP2End-->
   * >
    * > 设置[密码模式](docroot://ui/arkts-common-components-text-input.md#密码模式)时，装饰线[decoration]{@link TextInputAttribute#decoration}、下划线[showUnderline]{@link TextInputAttribute#showUnderline}、
    * > 行高[lineHeight]{@link TextInputAttribute#lineHeight}、文字特性[fontFeature]{@link TextInputAttribute#fontFeature}不生效。
   *
   * @param { InputType } value - 输入框类型。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  type(value: InputType): TextInputAttribute;

  /**
   * 设置自动填充类型。<!--RP7--><!--RP7End-->
   *
   * @param { ContentType } value - 自动填充类型。取值范围：详见ContentType枚举说明。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamic
   */
  contentType(value: ContentType): TextInputAttribute;

  /**
   * 设置是否对选中文本进行实体识别。该接口依赖设备底层应具有文本识别能力，否则设置不会生效。未通过该接口设置时，默认开启选中文本实体识别，并识别所有类型的实体，同时启用AI菜单功能。
   *
   * 当enableSelectedDataDetector设置为true时，默认识别所有类型的实体。
   *
   * 启用后可识别选区中的邮件、电话、网址、日期、地址等，并在文本选择菜单中展示对应的AI菜单项。
   *
   * AI菜单功能启用时，在组件中选中文本后，文本选择菜单能够展示对应的AI菜单项，包括[TextMenuItemId]{@link TextMenuItemId}中的url（打开链接）、email（新建邮件）、phoneNumber（
   * 呼叫）、address（导航前往）、dateTime（新建日程）。
   *
   * AI菜单生效时，选中范围内需包括且仅包括一个完整的AI实体，才能展示对应的选项。该菜单项与[TextMenuItemId]{@link TextMenuItemId}中的askAI菜单项不同时出现。
   *
   * 需要[CopyOptions]{@link CopyOptions}为CopyOptions.LocalDevice或CopyOptions.CROSS_DEVICE时，本功能生效。
   *
   * @param { boolean | undefined } enable - 是否开启选中文本实体识别。
   *     <br>true：开启识别，false：关闭识别。
   *     <br>值为undefined时，按默认值处理。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 22 dynamic
   */
  enableSelectedDataDetector(enable: boolean | undefined): TextInputAttribute;

  /**
   * 设置placeholder文本颜色。未通过该接口设置时，默认颜色跟随主题，Wearable设备上默认值为'#99ffffff'（白色，不透明度为60%）。
   *
   * @param { ResourceColor } value - placeholder文本颜色。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  placeholderColor(value: ResourceColor): TextInputAttribute;

  /**
   * 设置文本超长时的显示方式。仅在[TextInputStyle]{@link TextInputStyle}值为内联模式的编辑态、非编辑态下支持。未通过该接口设置时，内联模式非编辑态下默认为
   * TextOverflow.Ellipsis，内联模式编辑态下默认为TextOverflow.Clip。
   *
   * 文本截断是按字进行。例如，英文以单词为最小单位进行截断，若需要以字母为单位进行截断，可将wordBreak属性设置为WordBreak.BREAK_ALL。
   *
   * 当overflow设置为TextOverflow.None时，效果与TextOverflow.Clip相同。
   *
   * @param { TextOverflow } value - 文本超长时的显示方式。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  textOverflow(value: TextOverflow): TextInputAttribute;

  /**
   * 设置首行文本缩进。未通过该接口设置时，默认为0。
   *
   * @param { Dimension } value - 首行文本缩进。
   *     <br>单位：[vp](docroot://reference/apis-arkui/arkui-ts/ts-pixel-units.md#基本像素单位)
   *     <br>取值范围：大于等于0。设置负数时，按默认值处理。
   * @returns { TextInputAttribute } The attribute of the text.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  textIndent(value: Dimension): TextInputAttribute;

  /**
   * 设置placeholder文本样式，包括字体大小、字体粗细、字体族、字体风格。
   *
   * > **说明：**
   * >
   * > 可以使用[loadFontSync]{@link @ohos.graphics.text:text.FontCollection#loadFontSync}注册自定义字体。
   *
   * @param { Font } value - placeholder文本样式。
   *     <br>省略该参数时使用系统默认字体样式。
   *     <br>Wearable设备上字体大小默认值为18fp
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  placeholderFont(value?: Font): TextInputAttribute;

  /**
   * 设置输入法回车键类型。未通过该接口设置时，默认为EnterKeyType.Done。
   *
   * @param { EnterKeyType } value - 输入法回车键类型。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  enterKeyType(value: EnterKeyType): TextInputAttribute;

  /**
   * 设置输入框光标颜色。未通过该接口设置时，默认为'#007DFF'（蓝色），Wearable设备上默认值为'#5EA1FF'（蓝色，比'#007DFF'颜色稍浅）。
   *
   * @param { ResourceColor } value - 输入框光标颜色。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  caretColor(value: ResourceColor): TextInputAttribute;

  /**
   * 输入状态变化时，触发该回调。
   *
   * > **说明：**
   * >
   * > 从API version 7开始支持，从API version 8开始废弃。
   *
   * @param { function } callback - callback of the listened event.
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @since 7 dynamiconly
   * @deprecated since 8
   * @useinstead TextInputAttribute#onEditChange
   */
  onEditChanged(callback: (isEditing: boolean) => void): TextInputAttribute;

  /**
   * 输入状态变化时，触发该回调。有光标时为编辑态，无光标时为非编辑态。
   *
   * @param { function } callback - 输入状态变化回调，返回值为true表示输入框处于编辑态（有光标显示，可以接收用户输入）；返回值为false表示输入框处于非编辑态（无光标显示，不能接收用户输入）
   *     。 [since 8 - 17]
   * @param { Callback<boolean> } callback - 输入状态变化回调，返回值为true表示输入框处于编辑态（有光标显示，可以接收用户输入）；返回值为false表示输入框处于非编辑态（无光标显示，不能接收
   *     用户输入）。 [since 18]
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  onEditChange(callback: Callback<boolean>): TextInputAttribute;

  /**
   * 按下输入法回车键时，触发该回调。
   *
   * 非TV设备按下回车键时输入框默认会失焦且收起键盘，可在OnSubmitCallback回调中配置是否收起键盘，参考
   * [示例2（设置下划线）](docroot://reference/apis-arkui/arkui-ts/ts-basic-components-textinput.md#示例2设置下划线)。
   *
   * @param { function } callback - 提交回调。 [since 7 - 17]
   * @param { OnSubmitCallback } callback - 提交回调。 [since 18]
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  onSubmit(callback: OnSubmitCallback): TextInputAttribute;

  /**
   * 输入内容发生变化时，触发该回调。
   *
   * 在本回调中，若执行了光标操作，需要开发者在预上屏场景下依据previewText参数调整光标逻辑，以适应预上屏场景。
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
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  onChange(callback: EditableTextOnChangeCallback): TextInputAttribute;

  /**
   * 文本选择的位置或编辑状态下光标位置发生变化时，触发该回调。
   *
   * @param { function } callback - 文本选择变化回调或光标位置变化回调。 [since 10 - 17]
   * @param { OnTextSelectionChangeCallback } callback - 文本选择变化回调或光标位置变化回调。 [since 18]
   * @returns { TextInputAttribute } Returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  onTextSelectionChange(callback: OnTextSelectionChangeCallback): TextInputAttribute;

  /**
   * 文本内容滚动时，触发该回调。
   *
   * @param { function } callback - 文本内容滚动回调。 [since 10 - 17]
   * @param { OnContentScrollCallback } callback - 文本内容滚动回调。 [since 18]
   * @returns { TextInputAttribute } Returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  onContentScroll(callback: OnContentScrollCallback): TextInputAttribute;

  /**
   * 设置文本的最大输入字符数。未通过该接口设置时，默认可以无限输入。
   *
   * @param { number } value - 文本的最大输入字符数。
   *     <br>取值范围：[0, 2^31-1]
   *     <br>**说明：**
   *     <br>当不设置该属性或设置异常值时，取默认值。设置小数时，取整数部分。设置值超过取值范围上限时，可能导致组件显示或功能异常，请勿超过上限值。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  maxLength(value: number): TextInputAttribute;

  /**
   * 设置字体颜色。未通过该接口设置时，默认颜色跟随主题，Wearable设备上默认值为'#dbffffff'（白色，不透明度为86%）。
   *
   * @param { ResourceColor } value - 字体颜色。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  fontColor(value: ResourceColor): TextInputAttribute;

  /**
   * 设置字体大小。未通过该接口设置时，默认字体大小为16fp，Wearable设备上默认值为18fp。
   *
   * @param { Length } value - 字体大小。fontSize为number类型时，使用fp单位。不支持设置百分比字符串。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  fontSize(value: Length): TextInputAttribute;

  /**
   * 设置字体样式。未通过该接口设置时，默认为FontStyle.Normal。
   *
   * @param { FontStyle } value - 字体样式。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  fontStyle(value: FontStyle): TextInputAttribute;

  /**
   * 设置文本的字体粗细，设置过大可能会在不同字体下有截断。未通过该接口设置时，默认为FontWeight.Normal。
   *
   * @param { number | FontWeight | string } value - 文本的字体粗细，number类型取值[100,900]，取值间隔为100，取值越大，字体越粗。string类型仅支持number类型取
   *     值的字符串形式，例如“400”，以及“bold”、“bolder”、“lighter”、“regular”、“medium”，分别对应FontWeight中相应的枚举值。
   *     <br>从API version 20开始，支持Resource类型。 [since 7 - 19]
   * @param { number | FontWeight | ResourceStr } value - 文本的字体粗细，number类型取值[100,900]，取值间隔为100，取值越大，字体越粗。string类型仅支持
   *     number类型取值的字符串形式，例如“400”，以及“bold”、“bolder”、“lighter”、“regular”、“medium”，分别对应FontWeight中相应的枚举值。
   *     <br>从API version 20开始，支持Resource类型。 [since 20]
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  fontWeight(value: number | FontWeight | ResourceStr): TextInputAttribute;

  /**
   * 设置字体列表。未通过该接口设置时，默认字体为'HarmonyOS Sans'。
   *
   * > **说明：**
   * >
   * > 推荐使用[loadFontSync]{@link @ohos.graphics.text:text.FontCollection#loadFontSync}注册自定义字体。
   *
   * @param { ResourceStr } value - 字体列表。使用多个字体时，请用逗号','分隔，字体的优先级按顺序生效。例如：'Arial,HarmonyOS Sans'。
   *     <br>应用当前支持'HarmonyOS Sans'字体和自定义字体。
   *     <br>卡片当前仅支持'HarmonyOS Sans'字体。
   *     <br>Wearable设备支持'HarmonyOS Sans'字体和自定义字体。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 7 dynamic
   */
  fontFamily(value: ResourceStr): TextInputAttribute;

  /**
   * 通过正则表达式设置输入过滤器。匹配表达式的输入允许显示，不匹配的输入将被过滤。单字符输入场景仅支持单字符匹配，多字符输入场景支持字符串匹配，例如粘贴。未通过该接口设置时，默认无输入过滤规则，所有输入都允许显示。
   *
   * 从API version 11开始，设置inputFilter且输入的字符不为空字符，会导致[type]{@link TextInputAttribute#type}接口附带的文本过滤效果失效。
   *
   * @param { ResourceStr } value - 正则表达式。
   * @param { function } error - 正则匹配失败时，返回被过滤的内容。 [since 8 - 17]
   * @param { Callback<string> } [error] - 正则匹配失败时，返回被过滤的内容。 [since 18]
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  inputFilter(value: ResourceStr, error?: Callback<string>): TextInputAttribute;

  /**
   * 进行复制操作时，触发该回调。
   *
   * @param { function } callback - 复制回调，其返回值为复制的文本内容。 [since 8 - 17]
   * @param { Callback<string> } callback - 复制回调，其返回值为复制的文本内容。 [since 18]
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  onCopy(callback: Callback<string>): TextInputAttribute;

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
   * @param { Callback<string, boolean> } callback - 复制操作前的回调。回调参数类型为string时，表示将要被复制的文本内容。回调参数类型为boolean时，表示当前选中文本是否允许被复
   *     制，true：允许文本被复制，执行正常的复制操作；false：不允许文本被复制，拦截此次复制操作，文本不会被复制到剪贴板。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  onWillCopy(callback: Callback<string, boolean>): TextInputAttribute;

  /**
   * 进行剪切操作时，触发该回调。
   *
   * @param { function } callback - 剪切回调，其返回值为剪切的文本内容。 [since 8 - 17]
   * @param { Callback<string> } callback - 剪切回调，其返回值为剪切的文本内容。 [since 18]
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  onCut(callback: Callback<string>): TextInputAttribute;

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
   * @param { Callback<string, boolean> } callback - 剪切操作前的回调。回调参数类型为string时，表示将要被剪切的文本内容。回调参数类型为boolean时，表示当前选中文本是否允许被剪
   *     切，true：允许文本被剪切，执行正常的剪切操作；false：不允许文本被剪切，拦截此次剪切操作，文本不会被剪切到剪贴板也不会从输入框中删除。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  onWillCut(callback: Callback<string, boolean>): TextInputAttribute;

  /**
   * 进行粘贴操作时，触发该回调。
   *
   * @param { function } callback
      *     Executed when a paste operation is performed.
   *     { string } value - The text content to be pasted.
   *     { PasteEvent } event - The user-defined paste event. [since 8 - 17]
   * @param { OnPasteCallback } callback - Executed when a paste operation is performed. [since 18]
   * @returns { TextInputAttribute } Returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  onPaste(callback: OnPasteCallback): TextInputAttribute;

  /**
   * 设置输入的文本是否可复制。设置CopyOptions.None时，只支持粘贴和全选。设置CopyOptions.None时，不允许拖拽。未通过该接口设置时，默认为CopyOptions.LocalDevice，支持设备内复制。
   *
   * @param { CopyOptions } value - 输入的文本是否可复制。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  copyOption(value: CopyOptions): TextInputAttribute;

  /**
   * 设置在密码模式下，输入框末尾的图标是否显示。未通过该接口设置时，默认TV设备为false，其他设备为true。
   *
   * @param { boolean } value - 密码输入模式时，输入框末尾的图标是否显示。
   *     <br>true表示显示，false表示不显示。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  showPasswordIcon(value: boolean): TextInputAttribute;

  /**
   * 设置文本在输入框中的水平对齐方式。未通过该接口设置时，默认为TextAlign.Start。
   *
   * 支持TextAlign.Start、TextAlign.Center和TextAlign.End。TextAlign.JUSTIFY的对齐方式按照TextAlign.Start处理。
   *
   * 可通过[align]{@link CommonMethod#align(value: Alignment)}属性控制文本段落在垂直方向上的位置。此组件不支持通过align属性控制文本段落在水平方向上的位置。
   *
   * - Alignment.TopStart、Alignment.Top、Alignment.TopEnd：内容顶部对齐。
   * - Alignment.Start、Alignment.Center、Alignment.End：内容垂直居中。
   * - Alignment.BottomStart、Alignment.Bottom、Alignment.BottomEnd：内容底部对齐。
   *
   * @param { TextAlign } value - 文本在输入框中的水平对齐方式。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  textAlign(value: TextAlign): TextInputAttribute;

  /**
   * 设置输入框为默认风格或内联输入风格，内联输入风格只支持InputType.Normal类型。
   *
   * 输入框类型介绍请参考[type]{@link TextInputAttribute#type}接口。未通过该接口设置时，默认为TextInputStyle.Default。
   *
   * @param { TextInputStyle | TextContentStyle } value - 输入框为默认风格或内联输入风格。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform [since 10]
   * @atomicservice [since 11]
   * @since 9 dynamic
   */
  style(value: TextInputStyle | TextContentStyle): TextInputAttribute;

  /**
   * 设置光标风格。
   *
   * @param { CaretStyle } value - 光标的风格，用于自定义光标的显示样式。配置项包括width（光标宽度）和color（光标颜色）等。不设置时使用系统默认光标样式。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  caretStyle(value: CaretStyle): TextInputAttribute;

  /**
   * 设置文本选中高亮颜色。如果未设置不透明度或设置为完全不透明，默认使用20%不透明度。未通过该接口设置时，默认为'#007DFF'（蓝色），Wearable设备上默认值为'#1F71FF'（蓝色，比'#007DFF'颜色稍深）。
   *
   * @param { ResourceColor } value - 文本选中高亮颜色。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  selectedBackgroundColor(value: ResourceColor): TextInputAttribute;

  /**
   * 设置光标位置。
   *
   * @param { number } value - 光标的位置。
   *     <br>第一个字符前的位置是0。
   *     <br>当取值小于0时，取0；大于文本长度时，显示在文本末尾。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  caretPosition(value: number): TextInputAttribute;

  /**
   * 设置TextInput通过点击以外的方式获焦时，是否主动拉起软键盘。未通过该接口设置时，默认TV设备为false，其他设备为true。
   *
   * 从API version 10开始，获焦默认绑定输入法。
   *
   * @param { boolean } value - 通过点击以外的方式获焦时，是否主动拉起软键盘。
   *     <br>true表示主动拉起软键盘，false表示不主动拉起。
   * @returns { TextInputAttribute } Returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  enableKeyboardOnFocus(value: boolean): TextInputAttribute;

  /**
   * 设置在密码模式下，输入框末尾的图标。未通过该接口设置时，默认使用系统提供的密码图标。支持jpg、png、bmp、heic和webp类型的图片格式。普通设备上该图标的固定尺寸为24vp，Wearable设备上固定尺寸为28vp，若引用的图标过
   * 大或过小，均显示为固定尺寸。
   *
   * @param { PasswordIcon } value - 密码输入模式时，输入框末尾的图标。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  passwordIcon(value: PasswordIcon): TextInputAttribute;

  /**
   * 设置错误状态下提示的错误文本或者不显示错误状态。
   *
   * 当参数类型为ResourceStr并且输入内容不符合定义规范时，提示错误文本，当提示错误单行文本超长时，末尾以省略号显示。当参数类型为undefined时，不显示错误状态。请参考
   * [示例2](docroot://reference/apis-arkui/arkui-ts/ts-basic-components-textinput.md#示例2设置下划线)。
   *
   * @param { string | undefined } value - 错误状态下提示的错误文本或者不显示错误状态。
   *     <br>默认不显示错误状态。
   *     <br>Wearable设备上字体大小为：13fp，对齐方式为：居中对齐
   *     <br>**说明：**
   *     <br>从API version 12开始，value支持Resource类型。
   *     <br>不支持[TextInputStyle]{@link TextInputStyle}的内联模式。 [since 10 - 11]
   * @param { ResourceStr | undefined } [value] - 错误状态下提示的错误文本或者不显示错误状态。
   *     <br>默认不显示错误状态。
   *     <br>Wearable设备上字体大小为：13fp，对齐方式为：居中对齐
   *     <br>**说明：**
   *     <br>从API version 12开始，value支持Resource类型。
   *     <br>不支持[TextInputStyle]{@link TextInputStyle}的内联模式。 [since 12]
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  showError(value?: ResourceStr | undefined): TextInputAttribute;

  /**
   * 设置控件作为输入框单位。需搭配[showUnderline]{@link TextInputAttribute#showUnderline}使用，当showUnderline为true时生效。
   *
   * @param { CustomBuilder } value - 文本输入时，文本框的显示单位。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  showUnit(value: CustomBuilder): TextInputAttribute;

  /**
    * 设置是否开启下划线。未通过该接口设置时，默认不开启下划线，下划线默认颜色为'#33182431'（深灰色，不透明度为20%），默认粗细为1px，输入框默认高度为48vp，下划线只支持InputType.Normal类型。设置密码模式时，
    * 下划线不生效。
    *
    * > **说明：**
    * >
    * > - 下划线只支持InputType.Normal类型。
    * >
    * > - 设置密码模式时，装饰线[decoration]{@link TextInputAttribute#decoration}、下划线[showUnderline]{@link TextInputAttribute#showUnderline}、行高[lineHeight]{@link TextInputAttribute#lineHeight}、文字特性[fontFeature]{@link TextInputAttribute#fontFeature}不生效。
    *
    * @param { boolean } value - 是否开启下划线。
   *     <br>true表示开启，false表示不开启。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  showUnderline(value: boolean): TextInputAttribute;

  /**
   * 设置下划线颜色。未通过该接口设置时，默认为主题配置的下划线颜色，主题配置的默认下划线颜色为'#33182431'（深灰色，不透明度为20%）。
   *
   * 开启输入框下划线[showUnderline]{@link TextInputAttribute#showUnderline}时，支持配置下划线颜色。
   *
   * @param { ResourceColor | UnderlineColor | undefined } value - 设置下划线颜色。
   *     <br>当设置下划线颜色模式时，修改下划线颜色。当只设定非特殊状态下的颜色，可以直接输入ResourceColor。设定值为undefined、null、无效值时，所有下划线恢复为默认值。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  underlineColor(value: ResourceColor | UnderlineColor | undefined): TextInputAttribute;

  /**
   * 设置是否隐藏系统文本选择菜单。未通过该接口设置时，默认显示系统文本选择菜单。
   *
   * @param { boolean } value - 是否隐藏系统文本选择菜单。
   *     <br>设置为true时，单击输入框光标、长按输入框、双击输入框、三击输入框或者右键输入框，隐藏系统文本选择菜单。
   *     <br>设置为false时，显示系统文本选择菜单。
   * @returns { TextInputAttribute } returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  selectionMenuHidden(value: boolean): TextInputAttribute;

  /**
   * 设置内联输入风格编辑态时滚动条的显示模式。未通过该接口设置时，默认为BarState.Auto。
   *
   * @param { BarState } value - 内联输入风格编辑态时滚动条的显示模式。仅设置内联模式时该属性生效。
   * @returns { TextInputAttribute } - returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 23]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  barState(value: BarState): TextInputAttribute;

  /**
   * 设置内联输入风格编辑态时文本可显示的最大行数。未通过该接口设置时，默认为3。
   *
   * @param { number } value - 内联输入风格编辑态时文本可显示的最大行数。仅设置内联模式且处于编辑态时该属性生效。
   *     <br>取值范围：(0, UINT32_MAX]。传入0或负数时，按默认值3处理；超出UINT32_MAX时，自动修正为UINT32_MAX。
   * @returns { TextInputAttribute } returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  maxLines(value: number): TextInputAttribute;

  /**
   * 设置文本断行规则。该属性在组件设置[TextInputStyle]{@link TextInputStyle}的内联模式时样式生效，但对placeholder文本无效。未通过该接口设置时，默认为
   * WordBreak.BREAK_WORD。
   *
   * @param { WordBreak } value - 内联输入风格编辑态时断行规则。
   * @returns { TextInputAttribute } returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  wordBreak(value: WordBreak): TextInputAttribute;

  /**
   * 设置折行规则。该属性在wordBreak不等于BREAK_ALL的时候生效，不支持连字符。未通过该接口设置时，默认为LineBreakStrategy.GREEDY。
   *
   * 适用于需要优化文本换行效果的场景：LineBreakStrategy.GREEDY适用于优先填充每行的快速换行；LineBreakStrategy.HIGH_QUALITY适用于追求更优视觉效果的排版；
   * LineBreakStrategy.BALANCED适用于需要均匀分配各行内容的布局。
   *
   * @param { LineBreakStrategy } strategy - 文本的折行规则。
   *     <br>LineBreakStrategy.GREEDY表示贪婪折行，优先填充每行；LineBreakStrategy.HIGH_QUALITY表示高质量折行，平衡行长；LineBreakStrategy.BALANCED
   *     表示均衡折行，优化排版美观。
   *     <br>**说明：**
   *     <br>仅设置[TextInputStyle]{@link TextInputStyle}的内联模式时该属性生效。
   * @returns { TextInputAttribute } The attribute of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  lineBreakStrategy(strategy: LineBreakStrategy): TextInputAttribute;

  /**
   * 设置自定义键盘。
   *
   * 当设置自定义键盘时，输入框激活后不会打开系统输入法，而是加载指定的自定义组件。
   *
   * 自定义键盘的高度可以通过自定义组件根节点的height属性设置，宽度不可设置，使用系统默认值。
   *
   * 自定义键盘采用覆盖原始界面的方式呈现，当没有开启避让模式或者输入框不需要避让的场景不会对应用原始界面产生压缩或者上提。
   *
   * 自定义键盘无法获取焦点，但是会拦截手势事件。
   *
   * 默认在输入控件失去焦点时，关闭自定义键盘，开发者也可以通过[TextInputController]{@link TextInputController}.
   * [stopEditing]{@link TextInputController#stopEditing}方法控制键盘关闭。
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
   * @param { KeyboardOptions } [options] - 设置自定义键盘是否支持避让功能。
   *     <br>不设置该参数时，自定义键盘默认不支持避让功能。 [since 12]
   * @returns { TextInputAttribute } returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 11]
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  customKeyboard(value: CustomBuilder | ComponentContent | undefined, options?: KeyboardOptions): TextInputAttribute;

  /**
   * 设置当输入的字符数超过阈值时显示计数器，阈值通过[InputCounterOptions]{@link InputCounterOptions}配置。
   * 未调用showCounter接口时，默认不显示计数器。
   *
   * 参数value为true时，才能设置options，输入框开启计数器下标功能，
   * 需要配合[maxLength]{@link TextInputAttribute#maxLength}（设置最大输入字符数）一起使用。
   * 字符计数器显示的效果是当前输入字符数/最大可输入字符数。
   *
   * 当输入字符数大于最大输入字符数乘以[InputCounterOptions]{@link InputCounterOptions}中的thresholdPercentage百分比值时，显示字符计数器。
   * 如果用户设置计数器时不设置InputCounterOptions，那么当前输入字符数超过最大输入字符数时，
   * 边框和计数器下标将变为红色。用户同时设置参数value为true和[InputCounterOptions]{@link InputCounterOptions}，
   * 当InputCounterOptions中的thresholdPercentage数值在有效区间[1, 100]内，且输入字符数超过最大输入字符数时，
   * 边框和计数器下标将变为红色，框体抖动；InputCounterOptions中的highlightBorder设置为false时，则不显示红色边框。
   *
   * [TextInputStyle]{@link TextInputStyle}的内联模式、
   * [密码模式](docroot://ui/arkts-common-components-text-input.md#密码模式)下字符计数器不显示。
   *
   * [示例5（设置计数器）](docroot://reference/apis-arkui/arkui-ts/ts-basic-components-textinput.md#示例5设置计数器)
   * 展示了设置showCounter的效果。
   *
   *
   * > **说明：**
   * >
   * > 从API version 12开始，该接口支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { boolean } value - 是否显示计数器。
   *     <br>true表示显示计数器，false表示不显示。
   * @param { InputCounterOptions } options - 计数器的配置项，用于设置计数器阈值百分比、边框高亮等。
   *     当需要自定义计数器显示规则时传入此参数。不传入时使用默认计数器配置（阈值百分比为100%，边框高亮为true）。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 11 dynamic
   */
  showCounter(value: boolean, options?: InputCounterOptions): TextInputAttribute;

  /**
   * 设置右侧清除按钮样式，仅支持图片类型的图标。不支持[TextInputStyle]{@link TextInputStyle}的内联模式。示例请参考
   * [示例4（设置右侧清除按钮样式）](docroot://reference/apis-arkui/arkui-ts/ts-basic-components-textinput.md#示例4设置右侧清除按钮样式)。未通过该接口设置
   * 时，默认为{
   *
   * style: CancelButtonStyle.INPUT
   *
   * }，Wearable设备上图标默认尺寸为28vp。
   *
   * @param { object } value - indicates the style of the cancel button. [since 11 - 17]
   * @param { CancelButtonOptions } options - 右侧清除按钮样式选项。 [since 18]
   * @returns { TextInputAttribute } Returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  cancelButton(options: CancelButtonOptions): TextInputAttribute;

  /**
   * 设置右侧清除按钮样式，仅支持symbol图标。不支持[TextInputStyle]{@link TextInputStyle}的内联模式。示例请参考
   * [示例15（设置symbol类型清除按钮）](docroot://reference/apis-arkui/arkui-ts/ts-basic-components-textinput.md#示例15设置symbol类型清除按钮)。
   * 未通过该接口设置时，默认为{
   *
   * style: CancelButtonStyle.INPUT
   *
   * }。
   *
   * @param { CancelButtonSymbolOptions } symbolOptions - 右侧清除按钮样式。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 23]
   * @atomicservice
   * @since 18 dynamic
   */
  cancelButton(symbolOptions: CancelButtonSymbolOptions): TextInputAttribute;

  /**
   * 设置初始状态时，是否全选文本。不支持[TextInputStyle]{@link TextInputStyle}的内联模式。未通过该接口设置时，默认不会全选文本。
   *
   * @param { boolean } value - 是否全选文本。
   *     <br>true表示会全选文本，false表示不会全选文本。
   * @returns { TextInputAttribute } returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  selectAll(value: boolean): TextInputAttribute;

  /**
   * 设置文本最小显示字号。string类型支持number类型取值的字符串形式，可以附带单位，例如"10"、"10fp"。
   *
   * 需配合[maxFontSize]{@link TextInputAttribute#maxFontSize}以及[maxLines]{@link TextInputAttribute#maxLines}(组件设置为内联输入风格且编
   * 辑态时使用)或布局大小限制使用，单独设置不生效。
   *
   * 自适应字号生效时，fontSize设置不生效。
   *
   * minFontSize小于或等于0时，自适应字号不生效，此时按照[fontSize]{@link TextInputAttribute#fontSize}属性的值生效，未设置时按照其默认值生效。
   *
   * @param { number | string | Resource } value - 文本最小显示字号。
   *     <br>单位：[fp](docroot://reference/apis-arkui/arkui-ts/ts-pixel-units.md#基本像素单位)
   *     <br>需大于0，小于或等于0时自适应字号不生效，按fontSize属性值生效。
   *     <br>需配合maxFontSize使用，单独设置不生效。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  minFontSize(value: number | string | Resource): TextInputAttribute;

  /**
   * 设置文本最大显示字号。string类型支持number类型取值的字符串形式，可以附带单位，例如"10"、"10fp"。
   *
   * 需配合[minFontSize]{@link TextInputAttribute#minFontSize}以及[maxLines]{@link TextInputAttribute#maxLines}(组件设置为内联输入风格且编
   * 辑态时使用)或布局大小限制使用，单独设置不生效。
   *
   * 自适应字号生效时，fontSize设置不生效。
   *
   * maxFontSize小于等于0或者maxFontSize小于minFontSize时，自适应字号不生效，此时按照[fontSize]{@link TextInputAttribute#fontSize}属性的值生效，未设置时按照
   * 其默认值生效。
   *
   * @param { number | string | Resource } value - 文本最大显示字号。
   *     <br>单位：[fp](docroot://reference/apis-arkui/arkui-ts/ts-pixel-units.md#基本像素单位)
   *     <br>需大于0且大于minFontSize，否则自适应字号不生效，按fontSize属性值生效。
   *     <br>需配合minFontSize使用，单独设置不生效。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  maxFontSize(value: number | string | Resource): TextInputAttribute;

  /**
   * 组件设置为内联输入风格时，设置文本自适应高度的方式。未通过该接口设置时，默认为TextHeightAdaptivePolicy.MAX_LINES_FIRST。
   *
   * 当设置为TextHeightAdaptivePolicy.MAX_LINES_FIRST时，优先使用[maxLines]{@link TextInputAttribute#maxLines}属性来调整文本高度。如果使用
   * maxLines属性的布局大小超过了布局约束，则尝试在[minFontSize]{@link TextInputAttribute#minFontSize}和
   * [maxFontSize]{@link TextInputAttribute#maxFontSize}的范围内缩小字体以显示更多文本。
   *
   * 当设置为TextHeightAdaptivePolicy.MIN_FONT_SIZE_FIRST时，优先使用minFontSize属性来调整文本高度。如果使用minFontSize属性可以将文本布局在一行中，则尝试在
   * minFontSize和maxFontSize的范围内增大字体并使用最大限度的字体大小。
   *
   * 当设置为TextHeightAdaptivePolicy.LAYOUT_CONSTRAINT_FIRST时，与TextHeightAdaptivePolicy.MIN_FONT_SIZE_FIRST效果一样。
   *
   * 组件设置为非内联输入风格时，设置文本自适应高度(TextHeightAdaptivePolicy)的三种方式效果一样，即在minFontSize和maxFontSize的范围内缩小字体以显示更多文本。
   *
   * > **说明：**
   * >
   * > 组件设置为内联输入风格，编辑态与非编辑态存在字体大小不一致情况。
   *
   * @param { TextHeightAdaptivePolicy } value - 文本自适应高度的方式。仅设置内联输入风格时该属性生效。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  heightAdaptivePolicy(value: TextHeightAdaptivePolicy): TextInputAttribute;

  /**
   * 设置是否启用自动填充。未通过该接口设置时，默认启用自动填充。<!--RP6--><!--RP6End-->
   *
   * @param { boolean } value - 是否启用自动填充。
   *     <br>true表示启用，false表示不启用。
   * @returns { TextInputAttribute } Returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  enableAutoFill(value: boolean): TextInputAttribute;

  /**
   * 设置文本装饰线类型样式及其颜色。未通过该接口设置时，默认为{
   *
   * &nbsp;type:&nbsp;TextDecorationType.None,
   *
   * &nbsp;color:&nbsp;Color.Black,
   *
   * &nbsp;style:&nbsp;TextDecorationStyle.SOLID,
   *
   * &nbsp;thicknessScale:&nbsp;1.0
   *
   * }。
   *
   * @param { TextDecorationOptions } value - 文本装饰线对象。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  decoration(value: TextDecorationOptions): TextInputAttribute;

  /**
   * 设置文本字符间距。设置该值为百分比时，按默认值显示。设置该值为0时，按默认值显示。string类型支持number类型取值的字符串形式，可以附带单位，例如"10"、"10fp"。
   *
   * 当取值为负值时，文字会发生压缩，负值过小时会将组件内容区大小压缩为0，导致无内容显示。
   *
   * 对每个字符生效，包括行尾字符。
   *
   * @param { number | string | Resource } value - 文本字符间距。
   *     <br>单位：[fp](docroot://reference/apis-arkui/arkui-ts/ts-pixel-units.md#基本像素单位)
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  letterSpacing(value: number | string | Resource): TextInputAttribute;

  /**
   * 设置文本的行高。
   *
   * 设置值不大于0时，不限制文本行高，自适应字体大小，number类型时单位为fp。string类型支持number类型取值的字符串形式，可以附带单位，例如"10"、"10fp"。
   *
   * > **说明：**
   * >
   * > - 特殊字符字体高度远超出同行的其他字符高度时，文本框出现截断、遮挡、内容相对位置发生变化等不符合预期的显示异常，需要开发者调整组件高度、行高等属性，修改对应的页面布局。
   * >
   * > - 设置[密码模式](docroot://ui/arkts-common-components-text-input.md#密码模式)时，通过该接口设置行高
   * > [lineHeight]{@link TextInputAttribute#lineHeight}不生效。
   *
   * @param { number | string | Resource } value - 文本行高。
   *     <br>number类型时单位为fp。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  lineHeight(value: number | string | Resource): TextInputAttribute;

  /**
   * 定义生成密码的规则。在触发自动填充时，所设置的密码规则会透传给密码保险箱，用于新密码的生成。<!--RP1--><!--RP1End-->
   *
   * @param { string } value - 定义生成密码的规则。
   *     <br>**说明：**
   *     <br>需先设置[enableAutoFill]{@link TextInputAttribute#enableAutoFill}启用自动填充功能，并设置
   *     [contentType]{@link TextInputAttribute#contentType}为NEW_PASSWORD类型，该属性在触发自动填充时生效。
   * @returns { TextInputAttribute } Returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice [since 12]
   * @since 11 dynamic
   */
  passwordRules(value: string): TextInputAttribute;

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
   * @param { string } value - 文字特性效果，用于设置OpenType字体高级排版能力（如等宽数字、连字等）。格式为normal或<feature-tag-value>，例如"ss01" on。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  fontFeature(value: string): TextInputAttribute;

  /**
   * 设置密码的显隐状态。未通过该接口设置时，默认不显示密码。
   *
   * 当[InputType]{@link InputType}设置为Password、NEW_PASSWORD和NUMBER_PASSWORD模式时，密码保护功能才能生效。非密码输入模式则不会触发该功能。
   *
   * [密码模式](docroot://ui/arkts-common-components-text-input.md#密码模式)时，由于输入框组件内部状态与应用侧状态管理变量可能不一致，可能导致末尾图标的状态异常。建议在
   * [onSecurityStateChange]{@link TextInputAttribute#onSecurityStateChange}回调中增加状态同步。参考
   * [示例1（设置与获取光标位置）](docroot://reference/apis-arkui/arkui-ts/ts-basic-components-textinput.md#示例1设置与获取光标位置)。
   *
   * @param { boolean } visible - 是否显示密码。
   *     <br>true表示会显示密码，false表示不会显示密码。
   *     <br>建议在[onSecurityStateChange]{@link TextInputAttribute#onSecurityStateChange}回调中同步状态，避免末尾图标状态异常。
   * @returns { TextInputAttribute } Returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  showPassword(visible: boolean): TextInputAttribute;

  /**
   * 密码显隐状态切换时，触发该回调。
   *
   * > **说明：**
   * >
   * > 从API version 20开始，该接口支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { Callback<boolean> } callback - 回调函数。
   *     <br>true表示密码显示；false表示密码隐藏。
   * @returns { TextInputAttribute } Returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onSecurityStateChange(callback: Callback<boolean>): TextInputAttribute;

  /**
   * 在将要输入时，触发该回调。
   *
   * > **说明：**
   * >
   * > onWillInsert和onDidInsert形成will/did时序模式：
   * >
   * > - onWillInsert在输入操作前触发，可通过返回false拦截输入操作；返回true则允许输入，随后触发onDidInsert。
   * >
   * > - onDidInsert在输入完成后触发，无法拦截。
   * >
   * > - 两者可以同时使用，onWillInsert用于拦截控制，onDidInsert用于获取输入结果。
   *
   * @param { Callback<InsertValue, boolean> } callback - 在将要输入时调用的回调。
   *     <br>回调参数类型为InsertValue时，包含将要插入的文本内容等信息。回调参数类型为boolean时，表示是否允许此次插入，返回true：允许文本正常插入到输入框中；返回false：拦截此次插入操作，文本不会被插
   *     入。开发者可通过此回调实现对输入内容的过滤和拦截。
   *     <br>在预上屏和候选词操作时，该回调不触发。
   *     <br>仅支持系统输入法输入的场景。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onWillInsert(callback: Callback<InsertValue, boolean>): TextInputAttribute;

  /**
   * 在输入完成时，触发该回调。
   *
   * @param { Callback<InsertValue> } callback - 在输入完成时调用的回调。
   *     <br>仅支持系统输入法输入的场景。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onDidInsert(callback: Callback<InsertValue>): TextInputAttribute;

  /**
   * 在将要删除时，触发该回调。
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
   *     <br>回调参数类型为DeleteValue时，包含将要删除的文本内容等信息。回调参数类型为boolean时，表示是否允许此次删除，返回true：允许文本正常删除；返回false：拦截此次删除操作，文本不会被删除。开发者可
   *     通过此回调实现对删除操作的拦截和控制。
   *     <br>在预上屏删除操作时，该回调不触发。
   *     <br>仅支持系统输入法输入的场景。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onWillDelete(callback: Callback<DeleteValue, boolean>): TextInputAttribute;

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
   *     <br>仅支持系统输入法输入的场景。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  onDidDelete(callback: Callback<DeleteValue>): TextInputAttribute;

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
   * > **说明：**
   * >
   * > 该接口不支持在[attributeModifier]{@link CommonMethod#attributeModifier}中调用。
   *
   * @param { Callback<IMEClient> } callback - 在输入框将要绑定输入法前触发该回调。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  onWillAttachIME(callback: Callback<IMEClient>): TextInputAttribute;

  /**
   * 设置自定义菜单扩展项，允许用户设置扩展项的文本内容、图标、回调方法。
   *
   * 调用[disableMenuItems]{@link @ohos.arkui.UIContext:TextMenuController.disableMenuItems}或
   * [disableSystemServiceMenuItems]{@link @ohos.arkui.UIContext:TextMenuController.disableSystemServiceMenuItems}接口屏蔽文本
   * 选择菜单内的系统服务菜单项时，editMenuOptions接口内回调方法[onCreateMenu]{@link EditMenuOptions.onCreateMenu}的入参列表中不包含被屏蔽的菜单选项。
   *
   * @param { EditMenuOptions } editMenu - 扩展菜单选项。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  editMenuOptions(editMenu: EditMenuOptions): TextInputAttribute;

  /**
   * 设置是否开启输入预上屏。未通过该接口设置时，默认开启输入预上屏。
   *
   * 预上屏内容定义为文字暂存态，目前不支持文字拦截功能。
   *
   * @param { boolean } enable - 是否开启输入预上屏。
   *     <br>true表示开启输入预上屏，false表示不开启输入预上屏。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  enablePreviewText(enable: boolean): TextInputAttribute;

  /**
   * 设置自动大小写模式的文本模式，只提供接口能力，具体实现以输入法应用为主。未通过该接口设置时，默认不产生大小写转换效果，具体实现以输入法应用为主。
   *
   * @param { AutoCapitalizationMode } mode - 自动大小写模式，用于设置输入法的大小写转换规则，具体实现以输入法应用为主。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  autoCapitalizationMode(mode: AutoCapitalizationMode): TextInputAttribute;

  /**
   * 设置是否开启触控反馈。未通过该接口设置时，默认开启触控反馈。
   *
   * 开启触控反馈时，需要在工程的[module.json5](docroot://quick-start/module-configuration-file.md)中配置requestPermissions字段以开启振动权限，配置如
   * 下：
   *
   * @param { boolean } isEnabled - 是否开启触控反馈。
   *     <br>true表示开启触控反馈，false表示不开启触控反馈。
   * @returns { TextInputAttribute } returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 13 dynamic
   */
  enableHapticFeedback(isEnabled: boolean): TextInputAttribute;

  /**
   * 设置省略位置。ellipsisMode属性仅在[TextInputStyle]{@link TextInputStyle}的内联模式下生效，需要配合
   * [textOverflow]{@link TextInputAttribute#textOverflow}设置为TextOverflow.Ellipsis使用，单独设置ellipsisMode属性不生效。未通过该接口设置时，默认为
   * EllipsisMode.END。
   *
   * 非编辑态时正常生效，编辑态时EllipsisMode.START和EllipsisMode.CENTER仅在maxLines设置为1时生效，EllipsisMode.END、EllipsisMode.MULTILINE_START
   * 和EllipsisMode.MULTILINE_CENTER正常生效。
   *
   * @param { Optional<EllipsisMode> } mode - 省略位置。
   * @returns { TextInputAttribute } The attribute of TextInput.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  ellipsisMode(mode: Optional<EllipsisMode>): TextInputAttribute;

  /**
   * 设置输入框拉起的键盘样式，需要输入法适配后生效。具体参考[输入法应用沉浸模式](docroot://inputmethod/inputmethod-immersive-mode-guide.md)。未通过该接口设置时，默认为
   * KeyboardAppearance.NONE_IMMERSIVE。
   *
   * @param { Optional<KeyboardAppearance> } appearance - 键盘样式。
   * @returns { TextInputAttribute } returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 15 dynamic
   */
  keyboardAppearance(appearance: Optional<KeyboardAppearance>): TextInputAttribute;

  /**
   * 设置语音按钮选项，启用后将在输入框中显示语音输入按钮，用户可通过语音进行输入。
   *
   * @param { Optional<VoiceButtonOptions> } options - 语音按钮配置选项，用于控制语音输入按钮的启用状态和行为。当需要在TextInput组件中启用语音输入功能时使用此参数，具体配置项参
   *     见VoiceButtonOptions类型定义。
   * @returns { TextInputAttribute } returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @systemapi
   * @stagemodelonly
   * @atomicservice
   * @since 23 dynamic
   */
  voiceButton(options: Optional<VoiceButtonOptions>): TextInputAttribute;

  /**
   * 设置文本最大的字体缩放倍数。
   *
   * @param { Optional<number | Resource> } scale - 文本最大的字体缩放倍数，支持undefined类型。
   *     <br>取值范围：[1, +∞)
   *     <br>**说明：**
   *     <br>设置的值小于1时，按值为1处理。异常值默认不生效。
   *     <br>当设置maxFontScale属性后，showError最多放大到2倍。
   *     <br>使用前需在工程中配置[configuration.json](docroot://quick-start/app-configuration-file.md#configuration标签)文件和
   *     [app.json5](docroot://quick-start/app-configuration-file.md)文件，具体详见
   *     [示例18（设置最小字体范围与最大字体范围）](docroot://reference/apis-arkui/arkui-ts/ts-basic-components-textinput.md#示例18设置最小字体范围与最大字体范围)。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 20]
   * @atomicservice
   * @since 18 dynamic
   */
  maxFontScale(scale: Optional<number|Resource>): TextInputAttribute;

  /**
   * 设置文本在行内垂直居中，将行间距平分至行的顶部与底部。未通过该接口设置时，默认为false。
   *
   * @param { Optional<boolean> } halfLeading - 设置文本是否垂直居中。
   *     <br>true表示将行间距平分至行的顶部与底部，false则不平分。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 18 dynamic
   */
  halfLeading(halfLeading: Optional<boolean>): TextInputAttribute;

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
   *
   * @param { Callback<EditableTextChangeValue, boolean> } callback - 在文本内容将要发生变化时的回调。
   *     <br>回调参数类型为EditableTextChangeValue时，包含文本变化的相关信息。回调参数类型为boolean时，表示是否允许此次文本变化，返回true：允许文本正常修改，变化会生效；返回false：拦截此次
   *     文本变化操作，文本内容不会发生改变。开发者可通过此回调实现对文本变化的拦截和控制。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 15 dynamic
   */
  onWillChange(callback: Callback<EditableTextChangeValue, boolean>): TextInputAttribute;

  /**
   * 设置文本最小的字体缩放倍数。
   *
   * @param { Optional<number | Resource> } scale - 文本最小的字体缩放倍数，支持undefined类型。
   *     <br>取值范围：[0, 1]
   *     <br>**说明：**
   *     <br>设置的值小于0时，按值为0处理。设置的值大于1，按值为1处理。异常值默认不生效。
   *     <br>使用前需在工程中配置[configuration.json](docroot://quick-start/app-configuration-file.md#configuration标签)文件和
   *     [app.json5](docroot://quick-start/app-configuration-file.md)文件，具体详见
   *     [示例18（设置最小字体范围与最大字体范围）](docroot://reference/apis-arkui/arkui-ts/ts-basic-components-textinput.md#示例18设置最小字体范围与最大字体范围)。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 20]
   * @atomicservice
   * @since 18 dynamic
   */
  minFontScale(scale: Optional<number|Resource>): TextInputAttribute;

  /**
   * 设置是否阻止返回键事件向其他组件或系统传递。设置为true时，TextInput拦截返回键事件，不向其他组件传递；设置为false时，返回键事件正常向其他组件或系统传递。适用于需要自定义返回键行为的场景，如表单未保存时拦截返回操作
   * 并弹出确认提示、自定义导航流程、游戏或特殊交互场景中需要接管返回键控制等。未通过该接口设置时，默认为true，异常值取默认值。
   *
   * @param { Optional<boolean> } isStopped - 是否阻止返回键。
   *     <br>true表示阻止，false表示不阻止。
   * @returns { TextInputAttribute } - returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform [since 23]
   * @atomicservice
   * @since 15 dynamic
   */
  stopBackPress(isStopped: Optional<boolean>): TextInputAttribute;

  /**
   * 设置是否开启中文与西文的自动间距。未通过该接口设置时，默认为false。
   *
   * @param { Optional<boolean> } enabled - 是否开启中文与西文的自动间距。
   *     <br>true为开启自动间距，false为不开启。
   * @returns { TextInputAttribute } returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  enableAutoSpacing(enabled: Optional<boolean>): TextInputAttribute;

  /**
   * 设置是否启用自动填充动效。未通过该接口设置时，默认为true。
   *
   * @param { Optional<boolean> } enabled - 是否启用自动填充动效。
   *     <br>true表示启用，false表示不启用。
   *     <br>**说明：**
   *     <br>需先设置[enableAutoFill]{@link TextInputAttribute#enableAutoFill}启用自动填充功能。启用之后，仅输入模式
   *     [InputType]{@link InputType}设置为Password、NEW_PASSWORD或NUMBER_PASSWORD的输入框在进行自动填充时动效可生效。
   * @returns { TextInputAttribute } Returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 20 dynamic
   */
  enableAutoFillAnimation(enabled: Optional<boolean>): TextInputAttribute;

  /**
   * 设置文本描边的宽度。未通过该接口设置时，默认值为0，不做描边处理。
   *
   * @param { Optional<LengthMetrics> } width - 文本描边的宽度。
   *     <br>若设置值小于0，显示实心字；若大于0，显示空心字。
   * @returns { TextInputAttribute } returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  strokeWidth(width: Optional<LengthMetrics>): TextInputAttribute;

  /**
   * 设置文本描边的颜色。未通过该接口设置时，默认为字体颜色，设置异常值时取默认值。
   *
   * @param { Optional<ResourceColor> } color - 描边颜色。
   * @returns { TextInputAttribute } returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  strokeColor(color: Optional<ResourceColor>): TextInputAttribute;

  /**
   * 设置文本输入框内文本拖拽时的背板样式。
   *
   * @param { SelectedDragPreviewStyle | undefined } value - 文本拖拽时的背板样式。
   *     <br>设置为undefined时：背板颜色跟随主题，浅色模式显示白色，深色模式显示黑色。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  selectedDragPreviewStyle(value: SelectedDragPreviewStyle | undefined): TextInputAttribute;

  /**
   * 指定文本排版方向，未通过该接口设置时，默认文本排版方向遵循组件布局方向。
   *
   * @param { TextDirection | undefined } direction - 文本排版方向。
   *     <br>设置为undefined时，按照TextDirection.DEFAULT处理，表现为文本排版方向遵循组件布局方向。
   * @returns { TextInputAttribute }
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  textDirection(direction: TextDirection | undefined): TextInputAttribute;

  /**
   * 设置是否在首行和尾行增加间距以避免文字截断。不通过该接口设置，默认不增加间距。
   * 
   * 从API版本26.1.0开始，该接口与[fallbackLineSpacing]{@link TextInputAttribute#fallbackLineSpacing}支持通过module.json5中配置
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
   * @returns { TextInputAttribute } - returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  includeFontPadding(include: Optional<boolean>): TextInputAttribute;

  /**
   * 针对多行文字叠加，支持行高基于文字实际高度自适应。此接口仅当行高小于文字实际高度时生效。不通过该接口设置，默认行高不基于文字实际高度自适应。
   * 
   * 从API版本26.1.0开始，该接口与[includeFontPadding]{@link TextInputAttribute#includeFontPadding}支持通过module.json5中配置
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
   *     <br>此接口仅当行高小于文字实际高度时生效。
   * @returns { TextInputAttribute } - returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  fallbackLineSpacing(enabled: Optional<boolean>): TextInputAttribute;

  /**
   * 设置是否开启行首标点符号压缩。未通过该接口设置时，默认不开启行首标点符号压缩。
   *
   * > **说明：**
   * >
   * > - 支持压缩的标点符号，请参考[ParagraphStyle]{@link @ohos.graphics.text:text.ParagraphStyle}的行首压缩的标点范围。
   *
   * @param { Optional<boolean> } enabled - 是否开启行首标点符号压缩。
   *     <br>true表示开启行首标点符号压缩；false表示不开启行首标点符号压缩。
   * @returns { TextInputAttribute } - returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  compressLeadingPunctuation(enabled: Optional<boolean>): TextInputAttribute;
  /**
   * 设置文本排版时是否使能孤字优化。不通过该接口设置，默认不使能孤字优化。
   *
   * 使能后，会调整换行点以尽可能避免孤立字符（段落尾行首字符），改善文本布局。该特性需在wordBreak为非BREAK_ALL且待排版文本首个
   * [TextStyle]{@link @ohos.graphics.text:text.TextStyle}的[locale]{@link @ohos.graphics.text:text.TextStyle}为"zh-Hans"或
   * "zh-Hant"时生效。
   *
   * @param { Optional<boolean> } enabled - 段落最后一行是否使能孤字优化。
   *     <br>true表示使能孤字优化，false表示不使能孤字优化。
   *     <br>值为undefined或null时，不使能孤字优化。
   *     <br>孤字优化需在wordBreak为非BREAK_ALL并且待排版文本首个TextStyle的locale为"zh-Hans"或"zh-Hant"时生效。
   * @returns { TextInputAttribute } - returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  orphanCharOptimization(enabled: Optional<boolean>): TextInputAttribute;

  /**
   * 设置文本描边拐角样式，仅在使用strokeWidth设置文本描边时生效。
   *
   * @param { StrokeJoinStyle | undefined } strokeJoinStyle - 设置文本描边拐角样式，仅在使用strokeWidth设置文本描边时生效。
   *     <br>值为undefined时，按照StrokeJoinStyle.MITER_JOIN处理，请参考[StrokeJoinStyle]{@link StrokeJoinStyle}，文本拐角处表现为锐角。
   * @returns { TextInputAttribute } returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  strokeJoinStyle(strokeJoinStyle: StrokeJoinStyle | undefined): TextInputAttribute;

  /**
   * 设置文本着色器效果，如线性渐变、径向渐变效果等。
   *
   * > **说明：**
   * >
   * > 当同时设置shaderStyle和[strokeWidth]{@link TextInputAttribute#strokeWidth}时，shaderStyle不生效。
   * >
   * > shaderStyle的优先级高于[fontColor]{@link TextInputAttribute#fontColor}。
   *
   * @param { ShaderStyle | undefined } shader - 文本着色器效果，用于设置文本的渐变或特殊颜色效果。支持线性渐变、径向渐变、纯色等类型。
   *     <br>当同时设置shaderStyle和strokeWidth时，shaderStyle不生效。
   *     <br>值为undefined时，无渐变效果。
   * @returns { TextInputAttribute } returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  shaderStyle(shader: ShaderStyle | undefined): TextInputAttribute;

  /**
   * 设置是否启用行尾标点符号悬挂。不通过该接口设置，默认标点符号不悬挂。
   *
   * @param { Optional<boolean> } enabled - 是否启用行尾标点符号悬挂。
   *     <br>true表示启用行尾标点符号悬挂，false表示不启用行尾标点符号悬挂。设置为undefined或null时，不启用标点符号悬挂。
   * @returns { TextInputAttribute } returns the instance of the TextInputAttribute.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  punctuationOverflow(enabled: Optional<boolean>): TextInputAttribute;
}

/**
 * 单行文本输入框组件，用于接收用户的单行文本输入。支持多种输入类型（如文本、密码、邮箱、数字等）、自定义样式（字体、颜色、下划线、装饰线等）、输入过滤、密码输入模式、自动填充等功能，适用于登录注册、搜索、表单填写等多种场景。能够解决文本
 * 输入验证、格式化、安全输入等常见需求，简化开发流程、提升用户体验并增强数据安全性。
 *
 * > **说明：**
 * >
 * > - 该组件从API version 7开始支持。后续版本的新增接口，采用上角标单独标记接口的起始版本。
 * >
 * > - 该组件仅支持单文本样式，若需实现富文本样式，建议使用[RichEditor]{@link @global:RichEditor}组件。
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
declare const TextInput: TextInputInterface;

/**
 * 定义文本输入组件实例。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @crossplatform [since 10]
 * @atomicservice [since 11]
 * @since 7 dynamic
 * @noninterop
 */
declare const TextInputInstance: TextInputAttribute;