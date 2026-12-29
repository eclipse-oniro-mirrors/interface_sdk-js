/*
* Copyright (C) 2025-2026 Huawei Device Co., Ltd.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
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
 * 节点事件回调函数类型。
 *
 * @param { CallbackParamV2 } callbackParam - 节点回调参数，用于传递节点事件回调的参数信息。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare type OnChangedCallback = (callbackParam: CallbackParamV2) => void;
/**
 * 树视图组件的监听器，用于监听树视图节点的变化。将此对象绑定至树视图组件后使用，同一个树视图监听器不可以控制多个树视图组件。该监听器提供on和once两种事件注册方式：on方法持续监听事件直至取消，once方法监听一次后自动销毁。使用完毕后，需在组件销毁时调用offNodeClick、offNodeAdd等方法取消监听，避免内存泄漏。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
export declare class TreeListenerV2 {
  /**
     * 注册节点点击事件监听，持续监听节点点击事件。使用callback回调。
     *
   * @param { OnChangedCallback } callback - 节点点击回调函数。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  onNodeClick(callback: OnChangedCallback): void;

  /**
     * 注册节点点击事件监听，监听一次后自动销毁。使用callback回调。
     *
   * @param { OnChangedCallback } callback - 节点点击回调函数。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  onceNodeClick(callback: OnChangedCallback): void;

  /**
     * 取消节点点击事件监听。使用callback回调。
     *
   * @param { OnChangedCallback } [callback] - 节点点击回调函数。传入时取消对应的监听，否则取消所有节点点击监听。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  offNodeClick(callback?: OnChangedCallback): void;

  /**
     * 注册节点添加事件监听，持续监听节点添加事件。使用callback回调。
     *
   * @param { OnChangedCallback } callback - 节点添加回调函数。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  onNodeAdd(callback: OnChangedCallback): void;

  /**
     * 注册节点添加事件监听，监听一次后自动销毁。使用callback回调。
     *
   * @param { OnChangedCallback } callback - 节点添加回调函数。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  onceNodeAdd(callback: OnChangedCallback): void;

  /**
     * 取消节点添加事件监听。使用callback回调。
     *
   * @param { OnChangedCallback } [callback] - 节点添加回调函数。传入时取消对应的监听，否则取消所有节点添加监听。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  offNodeAdd(callback?: OnChangedCallback): void;

  /**
     * 注册节点删除事件监听，持续监听节点删除事件。使用callback回调。
     *
   * @param { OnChangedCallback } callback - 节点删除回调函数。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  onNodeDelete(callback: OnChangedCallback): void;

  /**
     * 注册节点删除事件监听，监听一次后自动销毁。使用callback回调。
     *
   * @param { OnChangedCallback } callback - 节点删除回调函数。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  onceNodeDelete(callback: OnChangedCallback): void;

  /**
     * 取消节点删除事件监听。使用callback回调。
     *
   * @param { OnChangedCallback } [callback] - 节点删除回调函数。传入时取消对应的监听，否则取消所有节点删除监听。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  offNodeDelete(callback?: OnChangedCallback): void;

  /**
     * 注册节点修改事件监听，持续监听节点修改事件。使用callback回调。
     *
   * @param { OnChangedCallback } callback - 节点修改回调函数。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  onNodeModify(callback: OnChangedCallback): void;

  /**
     * 注册节点修改事件监听，监听一次后自动销毁。使用callback回调。
     *
   * @param { OnChangedCallback } callback - 节点修改回调函数。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  onceNodeModify(callback: OnChangedCallback): void;

  /**
     * 取消节点修改事件监听。使用callback回调。
     *
   * @param { OnChangedCallback } [callback] - 节点修改回调函数。传入时取消对应的监听，否则取消所有节点修改监听。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  offNodeModify(callback?: OnChangedCallback): void;

  /**
     * 注册节点移动事件监听，持续监听节点移动事件。节点移动通过拖拽操作触发。使用callback回调。
     *
   * @param { OnChangedCallback } callback - 节点移动回调函数。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  onNodeMove(callback: OnChangedCallback): void;

  /**
     * 注册节点移动事件监听，监听一次后自动销毁。节点移动通过拖拽操作触发。使用callback回调。
     *
   * @param { OnChangedCallback } callback - 节点移动回调函数。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  onceNodeMove(callback: OnChangedCallback): void;

  /**
     * 取消节点移动事件监听。使用callback回调。
     *
   * @param { OnChangedCallback } [callback] - 节点移动回调函数。传入时取消对应的监听，否则取消所有节点移动监听。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  offNodeMove(callback?: OnChangedCallback): void;
}

/**
 * 树视图组件的监听管理器，用于管理树视图监听器的变化。将此对象绑定至树视图组件后使用，同一个监听管理器不可以控制多个树视图组件。该管理器采用单例模式设计，通过getInstance获取全局唯一实例，再通过getTreeListener获取监听器实例。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
export declare class TreeListenerManagerV2 {
  /**
     * 获取树视图组件的监听管理器单例对象。
     *
   * @returns { TreeListenerManagerV2 } - 返回获取到的树视图组件的监听管理器单例对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  static getInstance(): TreeListenerManagerV2;
  /**
     * 获取树视图监听器实例。
     *
   * @returns { TreeListenerV2 } - 树视图监听器实例，用于注册或取消树视图节点的点击、添加、删除、修改、移动等事件监听。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  getTreeListener(): TreeListenerV2;
}

/**
 * 树视图V2组件。树视图作为一种分层显示的列表，适合显示嵌套结构。拥有父列表项和子列表项，可展开或折叠。
 * 
 * 用于效率型应用，如备忘录、电子邮件、图库中的侧边导航栏。
 * 
 * 该组件基于[状态管理（V2）](docroot://ui/state-management/arkts-state-management-overview.md#状态管理v2)实现，相较于
 * [状态管理（V1）](docroot://ui/state-management/arkts-state-management-overview.md#状态管理v1)，状态管理（V2）增强了对数据对象的深度观察与管理能力，不再局限于组
 * 件层级。借助状态管理（V2），开发者可以通过该组件更灵活地控制树视图的数据和状态，实现更高效的用户界面刷新。
 * 
 * > **说明：**
 * >
 * > - 如果TreeViewV2设置[通用属性]{@link ./@internal/component/ets/common}和[通用事件]{@link ./@internal/component/ets/common}，编译工具链
 * > 会额外生成节点__Common__，并将通用属性或通用事件挂载在__Common__上，而不是直接应用到TreeViewV2本身。这可能导致开发者设置的通用属性或通用事件不生效或不符合预期，因此，不建议TreeViewV2设置通用
 * > 属性和通用事件。
 *
 * ###### 子组件
 *
 * 无
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
@ComponentV2
export declare struct TreeViewV2 {
  /**
     * 树视图节点控制器。
     *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  @Param
  treeControllerV2: TreeControllerV2;
}

/**
 * 节点回调参数接口，用于传递节点事件回调的参数信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
export interface CallbackParamV2 {
  /**
     * 返回当前子节点id。
     * 
     * 取值范围：大于等于0。
     *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  currentNodeId: number;
  /**
     * 返回当前父节点id。
     * 
     * 取值范围：大于等于-1。
     * 
     * 默认值：-1
     *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  parentNodeId?: number;
  /**
     * 返回子索引。
     * 
     * 取值范围：大于等于-1。
     * 
     * 默认值：-1
     * 
     * 仅在节点移动事件中有效，表示移动后的位置索引。
     *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  childIndex?: number;
}
/**
 * 容器回调函数类型，用于定义绑定在树节点上的子组件回调。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare type OnContainerCallback = () => void;
/**
 * 节点参数接口，用于配置树节点的属性。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
export interface NodeParamV2 {
  /**
     * 父节点Id。
     * 
     * 取值范围：大于等于-1。
     * 
     * 默认值：-1，根节点id值为-1。若设置数值小于-1，该节点无效，不显示在树视图上。
     *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  parentNodeId?: number;

  /**
     * 当前子节点Id。
     * 
     * 取值范围：大于等于-1。
     * 
     * 不能为根节点id，不能为null，否则会抛出异常。且不能设置两个相同的currentNodeId。
     * 
     * 默认值：-1
     *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  currentNodeId?: number;

  /**
     * 是否是目录。
     * 
     * 默认值：false
     * 
     * true：是目录，false：不是目录。
     *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  isFolder?: boolean;

  /**
     * 图标。
     * 
     * 默认值：空字符串。
     *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  icon?: ResourceStr;

  /**
     * Symbol图标样式，显示优先级大于icon，同时设置symbolIconStyle和icon，只显示Symbol图标。
     * 
     * 默认值：undefined，表示不显示Symbol图标。
     *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  symbolIconStyle?: SymbolGlyphModifier;

  /**
     * 选中图标。
     * 
     * 默认值：空字符串。
     *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  selectedIcon?: ResourceStr;

  /**
     * Symbol选中图标样式，优先级大于selectedIcon。
     * 
     * 默认值：undefined，选中时显示与未选中一样
     *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  symbolSelectedIconStyle?: SymbolGlyphModifier;

  /**
     * 编辑图标。
     * 
     * 默认值：空字符串。
     *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  editIcon?: ResourceStr;

  /**
     * Symbol编辑图标样式，优先级大于editIcon。
     * 
     * 默认值：undefined，编辑时显示与非编辑态一样
     *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  symbolEditIconStyle?: SymbolGlyphModifier;

  /**
     * 主标题。
     * 
     * 默认值：空字符串。
     *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  primaryTitle?: ResourceStr;

  /**
     * 副标题。
     * 
     * 默认值：空字符串。
     *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  secondaryTitle?: ResourceStr;

  /**
     * 绑定在节点上的右键子组件，子组件由@Builder修饰。
     * 
     * 默认值：() => void
     *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  container?: OnContainerCallback;
}

/**
 * 树视图组件的控制器，可以将此对象绑定至树视图组件，然后通过它控制树的节点信息，同一个控制器不可以控制多个树视图组件。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
export declare class TreeControllerV2 {
  /**
     * 点击某个节点后，调用该方法可以触发删除该节点。
     *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  removeNode(): void;

  /**
     * 点击某个节点后，调用该方法可以触发修改该节点，该节点进入编辑态。
     *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  modifyNode(): void;

  /**
     * 点击某个节点后，调用该方法可以触发新增子节点。添加节点完成后，必须调用buildDone()方法触发树信息的保存，否则添加的节点不会显示在树视图上。支持链式调用，如addNode().addNode().buildDone()。
     *
   * @param { NodeParamV2 } [nodeParam] - 节点信息，用于指定新增节点的属性。如果不传该参数，在当前选中的节点下添加一个标题为"新建文件夹"的节点。
   * @returns { TreeControllerV2 } - 树视图组件的控制器，用于链式调用其他树视图控制方法。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  addNode(nodeParam?: NodeParamV2): TreeControllerV2;

  /**
     * 更新树视图。调用该方法，更新当前节点的信息。
     *
   * @param { number } parentId - 父节点Id。<br />取值范围：大于等于-1。
   * @param { ResourceStr } parentSubTitle - 父节点副标题。
   * @param { ResourceStr } currentSubtitle - 当前节点副标题。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  refreshNode(parentId: number, parentSubTitle: ResourceStr, currentSubtitle: ResourceStr): void;

  /**
     * 建立树视图。节点增加完毕后，必须调用该方法，触发树信息的保存。
     *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  buildDone(): void;
}