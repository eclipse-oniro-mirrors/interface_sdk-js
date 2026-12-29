/*
 * Copyright (c) 2023 Huawei Device Co., Ltd.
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
 * 用于[CanvasRenderingContext2D]{@link CanvasRenderingContext2D}、
 * [OffscreenCanvasRenderingContext2D]{@link OffscreenCanvasRenderingContext2D}、
 * [CanvasPattern]{@link CanvasPattern}和[Path2D]{@link Path2D}图形变换的矩阵对象，可以对矩阵进行缩放、旋转和平移等变换。
 *
 * Matrix2D的使用场景包括：
 *
 * 1. [CanvasRenderingContext2D]{@link CanvasRenderingContext2D}和
 * [OffscreenCanvasRenderingContext2D]{@link OffscreenCanvasRenderingContext2D}中调用
 * [getTransform]{@link CanvasRenderer#getTransform}接口获取画布的图形变换矩阵Matrix2D对象，
 * 调用setTransform接口对后续绘制内容进行Matrix2D对象对应的图形变换。
 *
 * 2. [CanvasPattern]{@link CanvasPattern}中调用setTransform接口对[CanvasPattern]{@link CanvasPattern}对象进行Matrix2D对象对
 * 应的图形变换。
 *
 * 3. [Path2D]{@link Path2D}中调用addPath接口对[Path2D]{@link Path2D}对象进行Matrix2D对象对应的图形变换。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @FaAndStageModel
 * @crossplatform [since 10]
 * @form [since 9]
 * @atomicservice [since 11]
 * @since 8 dynamic
 */
declare class Matrix2D {
  /**
   * 水平缩放系数，取值范围无限制。值大于1时放大，小于1时缩小，负值时水平翻转。<br/>
   * 默认值：1<br/>
   * 异常值undefined按无效值处理，NaN和Infinity会导致Matrix2D异常，设置后绘制内容不显示。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  scaleX?: number;

  /**
   * 垂直倾斜系数，取值范围无限制。<br/>
   * 默认值：0<br/>
   * 异常值undefined按无效值处理，NaN和Infinity会导致Matrix2D异常，设置后绘制内容不显示。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  rotateY?: number;

  /**
   * 水平倾斜系数，取值范围无限制。<br/>
   * 默认值：0<br/>
   * 异常值undefined按无效值处理，NaN和Infinity会导致Matrix2D异常，设置后绘制内容不显示。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  rotateX?: number;

  /**
   * 垂直缩放系数，取值范围无限制。值大于1时放大，小于1时缩小，负值时垂直翻转。<br/>
   * 默认值：1<br/>
   * 异常值undefined按无效值处理，NaN和Infinity会导致Matrix2D异常，设置后绘制内容不显示。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  scaleY?: number;

  /**
   * 水平平移距离，取值范围无限制。<br/>
   * 默认值：0<br/>
   * 异常值undefined按无效值处理，NaN和Infinity会导致Matrix2D异常，设置后绘制内容不显示。 <br/>
   * 默认单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  translateX?: number;

  /**
   * 垂直平移距离，取值范围无限制。<br/>
   * 默认值：0<br/>
   * 异常值undefined按无效值处理，NaN和Infinity会导致Matrix2D异常，设置后绘制内容不显示。 <br/>
   * 默认单位：vp
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  translateY?: number;

  /**
   * 创建单位矩阵。常用于重置变换矩阵，清除之前的所有变换操作，使后续绘制内容不受之前的变换影响。
   *
   * @returns { Matrix2D } 单位矩阵，可用于初始化或重置图形变换状态。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  identity(): Matrix2D;

  /**
   * 获取当前矩阵的逆矩阵。常用于撤销之前的变换操作，或计算反向变换，实现坐标系的反向映射。
   *
   * @returns { Matrix2D } 逆矩阵结果，可用于反向变换或撤销之前的变换操作。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  invert(): Matrix2D;

  /**
   * 当前矩阵与目标矩阵相乘。此接口为空接口，无实际效果。
   * 该接口从API version 10开始废弃，且无实际绘制效果，故不提供示例。
   *
   * @param { Matrix2D } other - 目标矩阵。<br/>
   *     异常值undefined和null按无效值处理。<br/>
   *     默认值：null
   * @returns { Matrix2D } 此接口为空实现，返回值无实际意义。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @form [since 9]
   * @since 8 dynamic
   * @deprecated since 10
   */
  multiply(other?: Matrix2D): Matrix2D;

  /**
   * 对当前矩阵进行旋转运算。此接口为空接口，无实际效果。
   *
   * @param { number } rx - 旋转点的水平方向坐标，取值范围无限制。<br/>
   *     默认单位：vp<br/>
   *     异常值undefined和null按无效值处理，NaN和Infinity会导致Matrix2D异常。<br/>
   *     默认值：0
   * @param { number } ry - 旋转点的垂直方向坐标，取值范围无限制。<br/>
   *     默认单位：vp<br/>
   *     异常值undefined和null按无效值处理，NaN和Infinity会导致Matrix2D异常。<br/>
   *     默认值：0
   * @returns { Matrix2D } 旋转后结果矩阵对象，可用于对图形进行旋转变换。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @form [since 9]
   * @since 8 dynamiconly
   * @deprecated since 10
   * @useinstead rotate
   */
  rotate(rx?: number, ry?: number): Matrix2D;

  /**
   * 以旋转点为中心，对当前矩阵进行左乘旋转运算。常用于图形旋转动画或图片旋转处理等场景。
   *
   * @param { number } degree - 旋转角度（弧度值），取值范围无限制。顺时针方向为正值，可以通过`角度 * Math.PI / 180`将角度转换为弧度值传入该接口。<br/>
   *     异常值undefined和null按无效值处理，NaN和Infinity会导致Matrix2D异常。<br/>
   *     默认单位：弧度
   * @param { number } rx - 旋转点的水平方向坐标，取值范围无限制。<br/>
   *     默认单位：vp<br/>
   *     异常值undefined和null按无效值处理，NaN和Infinity会导致Matrix2D异常。<br/>
   *     默认值：0
   * @param { number } ry - 旋转点的垂直方向坐标，取值范围无限制。<br/>
   *     默认单位：vp<br/>
   *     异常值undefined和null按无效值处理，NaN和Infinity会导致Matrix2D异常。<br/>
   *     默认值：0
   * @returns { Matrix2D } 旋转后结果矩阵对象，可用于对图形进行旋转变换。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  rotate(degree: number, rx?: number, ry?: number): Matrix2D;

  /**
   * 对当前矩阵进行左乘平移运算。常用于调整图形位置、实现位移动画或偏移画布坐标系等场景。
   *
   * @param { number } tx - 水平方向平移距离，取值范围无限制。<br/>
   *     异常值undefined和null按无效值处理，NaN和Infinity会导致Matrix2D异常。<br/>
   *     默认单位：vp<br/>
   *     默认值：0
   * @param { number } ty - 垂直方向平移距离，取值范围无限制。<br/>
   *     异常值undefined和null按无效值处理，NaN和Infinity会导致Matrix2D异常。<br/>
   *     默认单位：vp<br/>
   *     默认值：0
   * @returns { Matrix2D } 平移后结果矩阵对象，可用于对图形进行平移变换。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  translate(tx?: number, ty?: number): Matrix2D;

  /**
   * 对当前矩阵进行左乘缩放运算。常用于图形放大缩小或翻转等场景。
   *
   * @param { number } sx - 水平缩放比例系数，取值范围无限制。值大于1时放大，小于1时缩小，负值时水平翻转。<br/>
   *     异常值undefined和null按无效值处理，NaN和Infinity会导致Matrix2D异常。<br/>
   *     默认值：1.0
   * @param { number } sy - 垂直缩放比例系数，取值范围无限制。值大于1时放大，小于1时缩小，负值时垂直翻转。<br/>
   *     异常值undefined和null按无效值处理，NaN和Infinity会导致Matrix2D异常。<br/>
   *     默认值：1.0
   * @returns { Matrix2D } 缩放结果矩阵对象，可用于对图形进行缩放变换。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @FaAndStageModel
   * @crossplatform [since 10]
   * @form [since 9]
   * @atomicservice [since 11]
   * @since 8 dynamic
   */
  scale(sx?: number, sy?: number): Matrix2D;

  /**
   * 构造二维变换矩阵对象，默认值是属性全为0的矩阵。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice [since 11]
   * @since 10 dynamic
   */
  constructor();

  /**
   * 构造二维变换矩阵对象，默认值是属性全为0的矩阵，支持配置Matrix2D对象的单位模式。
   *
   * @param { LengthMetricsUnit } unit - 用来配置Matrix2D对象的单位模式，配置后无法动态更改，
   *     配置方法同[CanvasRenderingContext2D]{@link CanvasRenderingContext2D}。<br/>
   *     默认值：DEFAULT<br/>
   *     异常值NaN和Infinity按默认值处理。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @form
   * @atomicservice
   * @since 12 dynamic
   */
  constructor(unit: LengthMetricsUnit);
}
