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
 * @file
 * @kit ArkUI
 */

/**
 * 描述滚动组件单个列表项的占位信息。真实列表项需要分帧创建时，可滚动组件会先显示该项的占位组件。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export interface PlaceholderOptions {
  /**
   * 占位模板的id。注册表通过UI实例的[getPlaceholderRegister()]{@link @ohos.arkui.UIContext#getPlaceholderRegister}获取，
   * 占位builder通过其register方法注册。未设置、设置为空字符串或未注册时，使用系统默认占位。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  id?: string;

  /**
   * 占位的建议尺寸。真实列表项创建完成后会按列表项的正常布局约束重新布局，
   * 建议尺寸越接近真实列表项的尺寸，替换时的视觉跳动越小。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  size?: SizeOptions;
}

/**
 * 提供可滚动组件子项的占位信息。
 *
 * <br>**说明：**</br>
 * 该函数在UI线程滚动过程中同步调用，须为纯计算，不得执行耗时操作。返回undefined表示该列表项不需要占位。
 *
 * @param { number } index - 即将创建的列表项索引。
 * @returns { PlaceholderOptions | undefined } 该项的占位信息；返回undefined表示该列表项不需要占位。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export type PlaceholderProvider = (index: number) => PlaceholderOptions | undefined;

/**
 * 滚动占位模板的注册表，提供占位模板的注册、注销和查询能力。每个UI实例持有独立的注册表，
 * 在一个UI实例中注册的占位模板对其他UI实例不可见。请勿自行构造PlaceholderRegister实例，应通过
 * [getPlaceholderRegister()]{@link @ohos.arkui.UIContext#getPlaceholderRegister}获取当前UI实例的注册表。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export class PlaceholderRegister {
  /**
   * 注册滚动占位模板，将占位builder绑定到指定id，供可滚动组件的scrollPlaceholder属性按id引用。
   *
   * 占位模板须为全局、无参的@Builder({ isPlaceholder: true })函数，且只做只读静态渲染：
   * 不得访问响应式状态，不得注册手势或业务回调。传入的builder须经过wrapBuilder包装。
   *
   * 重复注册相同id时，会原子地发布新版本的模板；已派发的占位任务在上屏前会先与模板版本做校验。
   *
   * 框架在注册时校验编译产物中携带的受限Builder标记：未在编译期标记@Builder({ isPlaceholder: true })的builder
   * （包括通过绕过编译期类型检查的动态方式传入的builder）会被拒绝注册，该id不会注册成功，
   * scrollPlaceholder的provider命中该id时使用系统默认占位。
   *
   * @param { string } id - 占位模板的id，scrollPlaceholder的PlaceholderProvider通过该id引用模板。
   * @param { WrappedBuilder<[]> } builder - 经wrapBuilder包装后的全局无参占位builder，不接受裸builder函数。
   * @throws { BusinessError } 100031 - Registration rejected: the builder is not marked with
   *     **@Builder({ isPlaceholder: true })**. The ID is not registered.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  register(id: string, builder: WrappedBuilder<[]>): void;

  /**
   * 注销当前UI实例下指定id的占位模板。
   *
   * 模板注销后，该id不再能被匹配：scrollPlaceholder的provider命中该id时使用系统默认占位，
   * 已为该模板派发的占位任务不会上屏。注销未注册的id时，静默处理，不产生异常。
   *
   * @param { string } id - 需要注销的占位模板id。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  unregister(id: string): void;

  /**
   * 查询当前UI实例下是否已注册指定id的占位模板。
   *
   * 该接口为只读查询，不改变注册状态，也不影响后续占位行为。无论框架当前是否为该模板保留预构建的占位实例，
   * 模板的注册状态均保持不变。
   *
   * @param { string } id - 需要查询的占位模板id。
   * @returns { boolean } true表示当前UI实例已注册该id，false表示未注册。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  isRegistered(id: string): boolean;
}
