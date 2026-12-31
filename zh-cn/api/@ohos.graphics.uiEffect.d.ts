/*
* Copyright (c) 2024 Huawei Device Co., Ltd.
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
 * @file 效果级联
 * @kit ArkGraphics2D
 */

import { AsyncCallback } from './@ohos.base';
import type common2D from './@ohos.graphics.common2D';
import type image from './@ohos.multimedia.image';
import type drawing from './@ohos.graphics.drawing';
/*** if arkts static */
import { LinearGradientBlurOptions } from '@ohos.arkui.component';
/*** endif */

/**
 * 本模块提供组件效果的一些基础能力，包括模糊、提亮等。效果被分为Filter和VisualEffect大类，同类效果可以级联在一个效果大类的实例下。
 * 使用该模块可以快速实现复杂的视觉效果，无需开发者掌握底层的图像处理算法，降低了开发复杂度，提升了用户体验。
 * 在实际开发中，模糊可用于背景虚化，提亮可用于亮屏显示等。
 *
 * - [Filter]{@link uiEffect.Filter}：用于添加指定Filter效果到组件上。
 * - [VisualEffect]{@link uiEffect.VisualEffect}：用于添加指定VisualEffect效果到组件上。
 *
 * > **说明：**
 * >
 * > 本模块的接口均依赖画布上已有的内容进行绘制，如果与具有离屏功能的接口（如[blendMode<sup>11+</sup>]{@link @global:CommonMethod#blendMode(value: BlendMode, type?: BlendApplyType)}的离屏模式）联合使用，可能会产生非预期效果。
 *
 * @syscap SystemCapability.Graphics.Drawing
 * @form [since 22]
 * @since 12 dynamic
 * @since 23 static
 */
declare namespace uiEffect {

  /**
   * Filter效果类，用于将模糊、边缘像素扩展、水波纹等效果添加到组件上。在调用Filter的方法前，
   * 需要先通过[createFilter]{@link uiEffect.createFilter}创建一个Filter实例。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @since 12 dynamic
   * @since 23 static
   */
  interface Filter {
     /**
     * 将边缘像素扩展效果添加至组件上。
     *
     * @param { Array<double> } stretchSizes - 上下左右四个方向边缘像素扩展的百分比比例，取值范围为[-1, 1]。
     *     正值表示向外扩展，上下左右四个方向分别用指定原图比例的边缘像素填充。负值表示内缩，但是最终图像大小不变。
     *     注意四个方向对应的参数需统一为非正值或非负值，否则效果无效。
     * @param { TileMode } tileMode - 边缘像素扩展的像素填充模式。
     * @returns { Filter } - 返回挂载了边缘像素扩展效果的Filter。
          * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 12 dynamic
     * @since 23 static
     */
    pixelStretch(stretchSizes: Array<double>, tileMode: TileMode): Filter;

    /**
     * 将模糊效果添加至组件上。
     *
     * @param { double } blurRadius - 模糊半径，单位为px。
     *     取值需大于等于0，模糊半径越大，模糊效果越强。
     *     模糊半径为0时无模糊效果。传入负数时自动修正为0。
     * @returns { Filter } - 返回挂载了模糊效果的Filter，支持链式调用继续添加其他效果。
          * @syscap SystemCapability.Graphics.Drawing
     * @since 12 dynamic
     * @since 23 static
     */
    blur(blurRadius: double): Filter;

    /**
     * 将水波纹效果添加至组件上。
     *
     * @param { double } progress - 表示水波纹的进度，取值范围为[0, 1]。
     *     水波纹进度越趋向于1，水波纹展示越完全。
     *     超出取值范围水波纹不会出现效果。
     * @param { int } waveCount - 水波纹波动时波纹的个数，取值范围为[1, 3]。
     *     水波纹的个数只能取整数，如果为浮点数或超出取值范围，水波纹不会出现效果。
     * @param { double } x - 水波纹中心在屏幕中第一次出现的x轴位置。
     *     水波纹对屏幕进行归一化处理，左上角的坐标为（0, 0），右上角坐标为（1, 0）。
     *     当x取值为负值时，代表在屏幕左侧。
     * @param { double } y - 水波纹中心在屏幕中第一次出现的y轴位置。
     *     水波纹对屏幕进行归一化处理，左上角的坐标为（0, 0），左下角坐标为（0, 1）。
     *     当y取值为负值时，代表在屏幕上方。
     * @param { WaterRippleMode } rippleMode - 水波纹的场景模式。
     * @returns { Filter } - 返回挂载了水波纹效果的Filter。
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 12 dynamic
     * @since 23 static
     */
    waterRipple(progress: double, waveCount: int, x: double, y: double, rippleMode: WaterRippleMode): Filter;

    /**
     * 将飞入飞出形变效果添加至组件上。典型应用场景包括页面切换动画、窗口进出动画、对话框弹出动画、列表项进出动画等。
     *
     * @param { double } degree - 表示控制飞入飞出形变的程度，取值范围为[0, 1]。
     *     越靠近1，变形程度越明显。
     *     超出取值范围形变不会出现效果。
     * @param { FlyMode } flyMode - 飞入飞出的场景模式。
     *     BOTTOM表示从设备底部飞入飞出形变场景。
     *     TOP表示从设备顶部飞入飞出形变场景。
     * @returns { Filter } - 返回挂载了飞入飞出形变效果的Filter。
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 12 dynamic
     * @since 23 static
     */
    flyInFlyOutEffect(degree: double, flyMode: FlyMode): Filter;

    /**
     * 将透镜畸变效果添加至组件上。
     *
     * @param { double } distortionK - 畸变系数，表示透镜畸变的程度，取值范围为[-1, 1]。
     *     畸变系数设置小于-1的值时，按值为-1处理；设置大于1的值时，按值为1处理。
     *     畸变系数小于0时，效果为桶形畸变；大于0时，效果为枕形畸变；
     *     越接近0时，畸变程度越小，等于0时，没有畸变效果。
     * @returns { Filter } - 返回挂载了透镜畸变效果的Filter。
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 13 dynamic
     * @since 23 static
     */
    distort(distortionK: double): Filter;

    /**
     * 为组件内容添加半径线性渐变模糊效果。
     *
     * @param { double } radius - 模糊半径，单位为px，模糊半径越大越模糊。
     *     取值范围为[0, 128]。模糊半径设置为0时不模糊；模糊半径设置小于0的值时，按值为0处理；
     *     设置大于128的值时，按值为128处理。
     * @param { LinearGradientBlurOptions } gradientParam - 线性渐变参数，包含两个部分fractionStops和direction。
     * @returns { Filter } - 返回挂载了半径线性渐变模糊效果的Filter。
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 19 dynamic
     * @since 23 static
     */
    radiusGradientBlur(radius: double, gradientParam: LinearGradientBlurOptions): Filter;

    /**
     * 将贝塞尔曲线变形的效果添加至组件上。该效果通过在图层边界上创建封闭的贝塞尔曲线，实现对图像的精准扭曲和形状调整。
     * 贝塞尔曲线共有四段，首尾顺次相连，每段包含一个顶点和两个切点。典型应用场景包括人脸形变特效、卡片透视变形等。
     *
     * @param { Array<common2D.Point> } controlPoints - 12个贝塞尔形变控制点，数组长度必须为12，
     *     更改控制点的位置可改变形成边缘的曲线形状，从而扭曲图像。控制点坐标使用归一化坐标系
     *     （默认范围为[0, 1]），且坐标值可大于1或小于0。数组长度不为12时效果不生效。
     * @returns { Filter } - 返回挂载了贝塞尔曲线变形效果的Filter。
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    bezierWarp(controlPoints: Array<common2D.Point>): Filter;

    /**
     * 为组件内容添加3D光照效果。
     *
     * @param { common2D.Point3d } lightPosition - 光源在组件空间的位置，[-1, -1, 0]为组件左上角，[1, 1, 0]为组件的右下角，
     *     z轴分量越大光源离组件平面越远，可照射区域越大。
     *     x分量取值范围为[-10, 10]，y分量取值范围为[-10, 10]，z分量取值范围为[0, 10]，超出范围会自动截断。
     * @param { common2D.Color } lightColor - 光源颜色，RGBA各分量取值范围为[0, 1]，超出范围会自动截断。
     * @param { double } lightIntensity - 光源强度，取值范围为[0, 1]，数值越大光源亮度越大，超出范围会自动截断。
     * @param { Mask } [displacementMap] - 置换贴图参数，该参数暂不生效，不建议传入。不设置时对功能无影响。
     * @returns { Filter } - 返回了具有内容光照效果的Filter。
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    contentLight(lightPosition: common2D.Point3d, lightColor: common2D.Color, lightIntensity: double,
      displacementMap?: Mask): Filter;

    /**
     * 为组件内容添加颜色渐变效果。
     *
     * @param { Array<Color> } colors - 颜色数组，多个颜色的渐变。数组长度取值范围为[0, 12], 每一个颜色值取值范围需大于等于0。
     *     数组长度等于0或大于12时无效果，colors、positions和strengths的数组长度不相等时无效果。
     * @param { Array<common2D.Point> } positions - 位置数组，颜色对应的分布位置。数组长度取值范围为[0, 12]。
     *     数组长度等于0或大于12时无效果，colors、positions和strengths的数组长度不相等时无效果。
     * @param { Array<double> } strengths - 强度数组，颜色对应的扩散强度。数组长度取值范围为[0, 12], 每一个强度值取值范围需大于等于0。
     *     数组长度等于0或大于12时无效果，colors、positions和strengths的数组长度不相等时无效果。
     * @param { Mask } [alphaMask] - 控制渐变效果透明度分布的遮罩。可通过Mask类的创建方法
     *     （如createRippleMask、createRadialGradientMask等）创建Mask实例。当需要控制颜色渐变效果的
     *     透明度分布（如局部透明或动态透明效果）时传入此参数。不设置时，颜色渐变效果的透明度
     *     完全由colors参数决定。
     * @returns { Filter } - 返回挂载了颜色渐变效果的Filter。
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    colorGradient(colors: Array<Color>, positions: Array<common2D.Point>, strengths: Array<double>,
        alphaMask?: Mask): Filter;

    /**
     * 为组件内容检测边缘，并添加边缘高亮效果。该效果自动检测组件内容的边缘轮廓并叠加高亮描边。
     *
     * @param { double } alpha - 指定描边高光透明度，越大描边越明显。取值范围为[0, 1]。
     *     设置为0时无描边；设置小于0的值时，按值为0处理；设置大于1的值时，按值为1处理。
     * @param { Color } [color] - 指定描边高光颜色，RGB各分量取值范围为[0, +∞)。
     *     当需要自定义描边高光颜色（如强调特定颜色效果）时传入此参数。不设置时，
     *     默认使用组件内容的原始颜色。设置了color参数时，Color中的alpha不发挥作用，仅使用rgb。
     * @param { Mask } [mask] - 指定描边高光强度遮罩。可通过Mask类的创建方法
     *     （如createRippleMask、createRadialGradientMask等）创建Mask实例。当需要控制描边高光效果的
     *     作用区域（如局部高光而非全局高光）时传入此参数。不设置时，默认组件内容全部有描边高光效果。
     * @param { boolean } [bloom] - 指定描边是否发光。当需要增强视觉效果时设置为true；
     *     当需要简洁描边效果时设置为false。不设置时默认为true（带发光效果）。
     *     小于16*16的图片默认只有描边效果，无发光效果，此参数失去作用。
     * @returns { Filter } - 返回挂载了描边高光效果的Filter。
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    edgeLight(alpha: double, color?: Color, mask?: Mask, bloom?: boolean): Filter;

    /**
     * 为组件内容添加扭曲效果。
     *
     * @param { Mask } displacementMap - 置换贴图，用于控制扭曲的方向和强度。可通过Mask类的创建方法
     *     （如createRippleMask、createPixelMapMask等）创建Mask实例。与factor相乘后共同决定扭曲程度。
     * @param { [double, double] } [factor] - 指定水平、竖直方向扭曲程度系数。当需要控制扭曲的方向和强度
     *     （如单向扭曲或差异扭曲）时传入此参数。系数的绝对值越大，扭曲程度越明显，建议取值范围为
     *     [-10.0, 10.0]。不设置时默认值为[1.0, 1.0]，表示水平和竖直方向均应用默认扭曲强度。
     *     设置为[0.0, 0.0]时，无扭曲效果。Mask的灰度值控制扭曲的方向和强度，factor与Mask灰度值
     *     相乘后共同决定最终的扭曲程度，即实际扭曲值 = Mask灰度值 × factor值。
     * @returns { Filter } - 返回挂载了扭曲效果的Filter。
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    displacementDistort(displacementMap: Mask, factor?: [double, double]): Filter;

    /**
     * 为组件内容添加由置换贴图控制的色散效果，模拟光线通过棱镜时的色散现象。典型应用场景包括炫彩特效、棱镜折射模拟等。
     *
     * @param { Mask } dispersionMap - 置换贴图，用于控制色散的强度、方向和透明度。建议使用
     *     PixelMapMask类型的置换贴图，可通过自定义图片纹理实现对色散区域和强度的精细控制。
     *     可通过createPixelMapMask方法创建Mask实例。
     * @param { double } alpha - 色散整体透明度，透明度越小效果越透明。取值范围为[0, 1.0]。
     *     透明度设置为0时色散效果不生效；透明度设置小于0的值时，按值为0处理；设置大于1.0的值时，按值为1.0处理。
     * @param { [double, double] } [rFactor] - X/Y方向上R通道的色散基础偏移。当需要自定义红色通道的
     *     色散强度和方向时传入此参数，偏移越大红色色散效果越明显。不传入时默认值为[0.0, 0.0]，
     *     无R通道色散偏移。每个方向上的取值范围为[-1.0, 1.0]，超出范围自动截断。
     * @param { [double, double] } [gFactor] - X/Y方向上G通道的色散基础偏移。当需要自定义绿色通道的
     *     色散强度和方向时传入此参数。不传入时默认值为[0.0, 0.0]，无G通道色散偏移。
     *     取值范围同rFactor，为[-1.0, 1.0]，超出范围自动截断。
     * @param { [double, double] } [bFactor] - X/Y方向上B通道的色散基础偏移。当需要自定义蓝色通道的
     *     色散强度和方向时传入此参数。不传入时默认值为[0.0, 0.0]，无B通道色散偏移。
     *     取值范围同rFactor，为[-1.0, 1.0]，超出范围自动截断。
     * @returns { Filter } - 返回挂载了由置换贴图控制的色散效果的Filter。
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    maskDispersion(dispersionMap: Mask, alpha: double, rFactor?: [double, double], gFactor?: [double, double],
      bFactor?: [double, double]): Filter;

    /**
     * 为组件内容添加HDR（高动态范围成像）提亮效果。不建议嵌套使用，强行嵌套使用可能造成过曝现象。
     *
     * 提亮效果需要开启HDR渲染管线才能生效，某些场景下即使尝试触发HDR渲染管线也无法开启HDR，例如：设备硬件规格不支持HDR。
     *
     * 设备当前支持最大提亮倍数为设备当前的最大亮度除以设备SDR参考白亮度得到的值。
     *
     * > **说明：**
     * >
     * > 使用HDR提亮效果会带来一定的性能功耗开销，建议在已有HDR图片或视频的场景使用。
     *
     * @permission ohos.permission.HDR_BRIGHTNESS [since 24]
     * @param { double } ratio - 提亮倍数，取值范围为[1.0, 设备当前支持的最大提亮倍数]。
     *     小于1.0按1.0处理；等于1.0不做处理；大于1.0尝试触发HDR渲染管线；
     *     超过最大倍数按最大倍数处理。
     * @returns { Filter } - 返回挂载了HDR提亮效果的Filter，支持链式调用继续添加其他效果。
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     *     [since 20 - 23]
     * @throws { BusinessError } 201 - Permission verification failed.
     *     The application does not have the permission required to call the API. [since 24]
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi [since 20 - 23]
     * @publicapi [since 24]
     * @since 20 dynamic
     * @since 23 static
     */
    hdrBrightnessRatio(ratio: double): Filter;

    /**
     * 为组件内容提供基于Mask的渐变模糊效果。
     *
     * @param { double } radius - 最大模糊半径，单位为px，该值越大越模糊。取值范围为[0, 128]。
     *     模糊半径设置为0时不模糊；模糊半径设置小于0的值时，按值为0处理；设置大于128的值时，按值为128处理。
     * @param { Mask } radiusMap - 代表模糊程度的Mask对象。Mask的灰度值代表对应位置的模糊程度，灰度值越大越模糊。
     * @returns { Filter } - 返回当前效果的Filter对象。
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    variableRadiusBlur(radius: double, radiusMap: Mask): Filter;

    /**
     * 为组件内容提供基于Mask和平行光的光照效果。平行光从统一方向照射组件平面，所有光线方向一致，
     *     不因距离衰减，光照强度在组件各处均匀分布，适合模拟太阳光等远距离光源场景。
     *     与contentLight的点光源不同，平行光无需指定光源具体位置。通过Mask可控制光照细节，
     *     通过factor可结合高度图增强浮雕效果。
     *
     * @param { common2D.Point3d } direction - 入射光的方向，通过三维坐标表示光线的入射方向。
     * @param { Color } color - 光照颜色。
     * @param { double } intensity - 光照强度，取值范围为[0, +∞)，数值越大光源亮度越大。
     * @param { Mask } [mask] - 置换贴图，用于描述二维图像表面的三维细节。可通过Mask类的创建方法
     *     （如createRippleMask、createRadialGradientMask等）创建Mask实例。
     *     当需要增强局部细节和光照反射效果（如浮雕、凹凸纹理）时传入此参数。通过法线或高度图实现，若输入为高度图需与factor参数配合使用。
     *     不设置时默认为空，表现为全局无细节的平面光照效果。
     * @param { double } [factor] - 采样缩放系数。当使用高度图作为mask且需要控制高度缩放时传入此参数。不设置时mask作为法线图采样直接使用；
     *     设置了值时mask作为高度图采样，实际高度值为mask采样值与factor的乘积。
     * @returns { Filter } - 返回挂载了由置换贴图控制的光照效果的Filter。
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    directionLight(direction: common2D.Point3d, color: Color, intensity: double, mask?: Mask, factor?: double): Filter;

    /**
     * 为组件内容提供基于Mask的转场效果，可用于页面切换动画、场景过渡效果等场景。
     *
     * 不建议在屏幕尺寸发生改变的过程中使用此效果，如：旋转屏幕，折叠屏开合屏幕等。
     *
     * @param { Mask } alphaMask - 通过遮罩指定转场效果的作用区域。可通过Mask类的创建方法
     *     （如createRippleMask、createRadialGradientMask等）创建Mask实例。Mask的灰度值
     *     决定转场效果的作用程度，灰度值越大的区域转场效果越明显。
     * @param { double } [factor] - 转场过渡系数。当需要控制转场进度（如动画中途或动态调整）时
     *     传入此参数，值越大画面越接近转场后页面。不设置时默认值为1.0（转场完成状态）。
     *     取值范围为[0.0, 1.0]，超出范围自动截断到[0.0, 1.0]。
     * @param { boolean } [inverse] - 是否启用反向转场。当需要反向转场效果（如从后页面向前页面过渡）
     *     时设置为true；当需要正向转场效果（从前页面向后页面过渡）时设置为false。
     *     默认值为false（正向转场）。
     * @returns { Filter } - 返回挂载了转场效果的Filter。
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    maskTransition(alphaMask: Mask, factor?: double, inverse?: boolean): Filter;

    /**
     * 应用热浪扭曲效果到图像，模拟热空气流动产生的视觉扭曲效果。
     *
     * @param { HeatDistortionEffectParam } param - 热浪扭曲效果的参数。
     * @returns { Filter } - 返回添加了热浪扭曲效果的Filter。
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    heatDistortion(param: HeatDistortionEffectParam): Filter;

    /**
     * 应用模糊气泡上升效果到图像，模拟气泡在液体中上升的梦幻模糊扭曲效果。
     *
     * @param { BlurBubblesRiseEffectParam } param - 模糊气泡上升效果的参数。
     * @returns { Filter } - 返回模糊气泡上升滤镜。
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    blurBubblesRise(param: BlurBubblesRiseEffectParam): Filter;

    /**
     * 对图像应用柔和光晕泛光效果，在明亮区域周围产生柔和的光晕。
     *
     * > **说明**
     * >
     * > 建议作为前景滤镜使用。
     *
     * @param { Color } tintColor - 指定应用于光晕泛光的颜色色调。
     *     该值无限制，推荐范围为 [0, 1)。Alpha 通道无效。
     *     小于 0 或大于等于 1 的值无实际效果。
     *     当红、绿、蓝三个分量均设为 0 时，不应用色调，光晕泛光保留原始颜色。
     * @param { double } bloomFactor - 控制光晕泛光的亮度。
     *     该值无限制，推荐范围为 [0, 10]。
     *     设为 0 时，光晕泛光无可见效果。
     * @param { double } glowExposure - 控制光晕泛光的扩散范围。
     *     该值无限制，推荐范围为 [0, 10]。
     *     设为 0 时，光晕泛光无可见效果。
     * @returns { Filter } - 返回附加了光晕泛光效果的 Filter。
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    haloBloom(tintColor: Color, bloomFactor: double, glowExposure: double): Filter;

    /**
     * 对图像应用旋转模糊效果，在指定中心点周围产生旋转运动拖影。
     *
     * > **说明**
     * >
     * > 建议作为前景滤镜使用。
     *
     * @param { common2D.Point } center - 以归一化坐标指定模糊中心点。
     *     [0, 0] 表示左上角，[0.5, 0.5] 表示中心，[1, 1] 表示右下角。
     * @param { double } angle - 以弧度指定旋转模糊的角度范围。
     *     该值无限制，推荐范围为 [-2π, 2π]。
     *     正值表示顺时针旋转，负值表示逆时针旋转。
     * @param { int } samples - 指定旋转模糊的采样数量。
     *     该值会被截断到 [0, 128] 范围内。
     *     值越大效果越平滑，但处理开销也越大；通常 32 即可满足需求。
     * @returns { Filter } - 返回附加了旋转模糊效果的 Filter。
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    spinBlur(center: common2D.Point, angle: double, samples: int): Filter;

    /**
     * 根据输入的颜色数组和对应的亮度锚点位置，将图片的亮度分布映射为指定的颜色渐变效果。
     * 颜色映射为循环方式，如输入5个颜色并按亮度锚点位置从小到大排序，
     * 则颜色映射顺序依次为第1个、第2个、第3个、第4个、第5个，然后循环回到第1个。
     *
     * > **说明**
     * >
     * > 建议作为前景滤镜使用。
     *
     * @param { Array<Color> } colors - 应用的颜色数组。每个颜色的各分量值（包括alpha）均参与映射，
     *     且必须大于等于0.0，推荐使用范围为[0.0, 1.0]。
     *     小于0.0时无效果。大于1.0时按1.0处理。
     *     数组长度范围为1到5，数组长度小于1时无效果；数组长度为1时为纯色效果；
     *     数组长度大于5时，效果仅应用前5个颜色。
     * @param { Array<double> } positions - 每个颜色对应的亮度锚点位置。
     *     亮度值越小对应图片中越暗的区域，0.0对应最暗（黑色），1.0对应最亮（白色）。
     *     取值范围为[0.0, 1.0]，超出范围时按边界值处理。
     *     数组长度必须与colors数组的长度一致，不一致时无效果。
     * @returns { Filter } - 返回挂载了颜色亮度映射效果的Filter。
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    mapColorByBrightness(colors: Array<Color>, positions: Array<double>): Filter;

    /**
     * 为组件内容添加浮雕效果。该效果提取内容中非透明区域的轮廓生成透明描边以呈现浮雕反光，
     * 并模拟折射、边缘光照、压暗、点光源和方向光等多重光效。支持调整描边宽度以及多重光效参数。
     *
     * > **说明**
     * >
     * > 建议作为材质滤镜或背景滤镜使用。
     * >
     * > 输入内容应为仅包含单个主体、轮廓清晰的抠图图像，主体部分完全不透明，背景区域完全透明，
     * > 不符合该标准的输入内容可能产生异常效果。
     * >
     * > 输入PixelMap的像素格式应为RGBA_8888、BGRA_8888、RGBA_F16或RGBA_1010102，
     * > 不符合该标准的像素格式会导致输出异常。
     *
     * @param { image.PixelMap } picture - 用于确定效果施加范围的图片，图片中主体区域不透明，其余区域透明。
     * @param { double } outlineWidth - 描边宽度，单位为px。主体向外扩展出宽度为outlineWidth的透明描边，
     *     超过作用图像范围自动截断。取值范围为[0.0, +∞)。
     * @param { EmbossParam } embossParam - 浮雕多重光效参数，包括折射、边缘光照、压暗、点光源和方向光等。
     * @returns { Filter } - 返回挂载了浮雕效果的Filter。
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    emboss(picture: image.PixelMap, outlineWidth: double, embossParam: EmbossParam): Filter;
  }

  /**
   * 像素填充模式枚举。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @since 12 dynamic
   * @since 23 static
   */
  enum TileMode {
    /**
     * 截断。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 12 dynamic
     * @since 23 static
     */
    CLAMP = 0,

    /**
     * 重复。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 12 dynamic
     * @since 23 static
     */
    REPEAT = 1,

    /**
     * 镜像。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 12 dynamic
     * @since 23 static
     */
    MIRROR = 2,

    /**
     * 透明。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 12 dynamic
     * @since 23 static
     */
    DECAL = 3,
  }

  /**
   * 水波纹场景模式枚举。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @since 12 dynamic
   * @since 23 static
   */
  enum WaterRippleMode {
    /**
     * 手机碰2in1设备（接收端）。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 12 dynamic
     * @since 23 static
     */
    SMALL2MEDIUM_RECV = 0,

    /**
     * 手机碰2in1设备（发送端）。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 12 dynamic
     * @since 23 static
     */
    SMALL2MEDIUM_SEND = 1,

    /**
     * 手机碰手机。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 12 dynamic
     * @since 23 static
     */
    SMALL2SMALL = 2,

    /**
     * 2in1设备与其它设备共享（键鼠共享场景）。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 17 dynamic
     * @since 23 static
     */
    MINI_RECV = 3,
  }

  /**
   * 飞入飞出形变场景模式枚举。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @since 12 dynamic
   * @since 23 static
   */
  enum FlyMode {

    /**
     * 从底部进行飞入飞出形变。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 12 dynamic
     * @since 23 static
     */
    BOTTOM = 0,

    /**
     * 从顶部进行飞入飞出形变。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 12 dynamic
     * @since 23 static
     */
    TOP = 1,
  }

  /**
   * VisualEffect效果类，用于将背景颜色混合、边框光照、颜色渐变等效果添加到组件上。
   * 在调用VisualEffect的方法前，需要先通过[createEffect]{@link uiEffect.createEffect}创建一个VisualEffect实例。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @form [since 22]
   * @since 12 dynamic
   * @since 23 static
   */
  interface VisualEffect {

    /**
     * 用于改变组件背景颜色的blender，目前仅支持提亮混合器。
     *
     * @param { BrightnessBlender } blender - 用于混合背景颜色的blender。
     * @returns { VisualEffect } 返回添加了背景颜色更改效果的VisualEffect。
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @form [since 22]
     * @since 12 dynamic
     * @since 23 static
     */
    backgroundColorBlender(blender: BrightnessBlender): VisualEffect;

    /**
     * 为圆角矩形组件边框添加3D光照效果。
     *
     * @param { common2D.Point3d } lightPosition - 光源在组件空间的3D位置，[-1, -1, 0]为组件左上角，[1, 1, 0]为组件的右下角，
     *     z轴分量越大，光源离组件平面越远，可照射区域越大。
     *     x轴分量取值范围为[-10, 10]，y轴分量取值范围为[-10, 10]，z轴分量取值范围为[0, 10]，超出范围会自动截断。
     * @param { common2D.Color } lightColor - 光源颜色，各元素取值范围为[0, 1]，超出范围会自动截断。
     * @param { double } lightIntensity - 光源强度，取值范围为[0, 1]，数值越大光源亮度越大，超出范围会自动截断。
     * @param { double } borderWidth - 组件边框的受光宽度，取值范围为[0.0, 30.0]，超出范围会自动截断。
     *     设置为0.0时，组件边框无光照效果，数值越大，光可照亮的区域越宽。
     * @returns { VisualEffect } - 返回了具有边框光照效果的VisualEffect。
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    borderLight(lightPosition: common2D.Point3d, lightColor: common2D.Color, lightIntensity: double,
      borderWidth: double): VisualEffect;

    /**
     * 此方法为组件添加颜色渐变效果。
     *
     * @param { Array<Color> } colors - 颜色数组，用于实现多颜色渐变。
     *     数组长度范围0到12，每个颜色值取值范围需大于等于0。数组长度为0或大于12，
     *     或colors、positions和strengths的数组长度不一致，则无颜色渐变效果。
     * @param { Array<common2D.Point> } positions - 位置数组，颜色对应的位置。
     *     数组长度范围为0到12。数组长度为0或大于12，或colors、positions和strengths的数组长度不一致，则无颜色渐变效果。
     * @param { Array<double> } strengths - 强度数组，表示颜色对应的强度。
     *     数组长度范围为0到12，每一个强度值需大于等于0。数组长度为0或大于12，或colors、positions和strengths的数组长度不一致时，则无颜色渐变效果。
     * @param { Mask } [alphaMask] - 遮罩alpha，颜色对应的alpha遮罩。可通过Mask类的创建方法
     *     （如createRippleMask、createRadialGradientMask等）创建Mask实例。当需要控制颜色渐变效果的
     *     透明度分布（如局部透明或动态透明效果）时传入此参数。不设置时，颜色渐变效果的透明度
     *     完全由colors参数决定。
     * @returns { VisualEffect } - 返回具有颜色渐变效果的VisualEffect。
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    colorGradient(colors: Array<Color>, positions: Array<common2D.Point>, strengths: Array<double>,
      alphaMask?: Mask): VisualEffect;

    /**
     * 此方法为组件添加材质效果。材质效果通过模拟物理材质的光学特性（折射、反射）和动态扰动效果，
     *     实现玻璃、金属等材质的视觉呈现。可用于模拟玻璃质感UI、流体材质动画、磨砂玻璃效果等场景。
     *
     * @param { LiquidMaterialEffectParam } param - 材质所需相关变量，用于控制材质显示，包含材质开关、折射系数、反射系数和扰动系数。
     * @param { Mask } useEffectMask - 声明是否使用模糊缓存。使用createUseEffectMask(true)创建的
     *     Mask实例使用模糊缓存，适用于需要复用模糊结果的场景以提升性能；
     *     使用createUseEffectMask(false)创建的Mask实例不使用模糊缓存，
     *     适用于模糊效果频繁变化的场景。
     * @param { Mask } [distortMask] - 材质扰动效果需要的扰动纹理，由pixelMap创建的Mask实例的图片纹理决定扰动效果的图案和方向。
     *     可通过createPixelMapMask方法创建Mask实例。当材质的扰动系数（distortFactor）不为0时，需要设置此参数否则无扰动效果；
     *     当材质的扰动系数为0或此参数不设置时，无扰动效果。默认不设置。
     * @param { BrightnessParam } [brightnessParam] - 为材质增加提亮效果。当需要增强材质的视觉亮度（如高亮显示、发光效果）时传入此参数。
     *     不设置时默认不添加提亮效果，材质保持原始亮度。
     * @returns { VisualEffect } - 返回具有材质效果的VisualEffect。
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    liquidMaterial(param : LiquidMaterialEffectParam, useEffectMask: Mask, distortMask?: Mask,
      brightnessParam?: BrightnessParam): VisualEffect;

    /**
     * 为组件添加非线性形变效果。典型应用场景包括页面坍塌动画、窗口关闭特效、卡片翻转动画、场景过渡效果等。
     *
     * 1. 该视效支持控件范围外的绘制，但仍会受到父控件Clip的影响。
     * 2. 因包含前景Filter，未与EffectComponent组合使用时不兼容组件自身及子组件的部分视效（如BrightnessBlender或systemMaterial）。
     * 3. 支持对系统材质进行扭曲，但是与EffectComponent组合使用时，会导致系统材质的背景扭曲。
     * 4. 调用distortionCollapse时，会创建与形变后区域等大的离屏画布，再将当前组件（含子组件）
     *     的内容绘制到离屏画布上，再对画布上的已有内容进行形变绘制。
     * 5. 使用该实现方式时，如果不与EffectComponent组合使用，将导致systemMaterial、
     *     backgroundEffect、brightness、blur等需要截屏的接口无法截取到正确的画面。
     *
     * @param { DistortionParam } distortionParam - 非线性形变效果的参数。
     * @returns { VisualEffect } - 返回添加了非线性形变效果的VisualEffect。
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    distortionCollapse(distortionParam: DistortionParam): VisualEffect;

    /**
     * 为组件添加玻璃弹珠效果。玻璃弹珠效果将玻璃弹珠与材质参数以及可选的内容层进行合成，
     * 产生具有折射、色散、光晕、阴影和发光的真实玻璃质感视觉效果。
     *
     * > **说明：**
     * >
     * > 作用于组件的背景层。
     *
     * @param { GlassMarbleMaterialParam } material - 材质参数，控制背景色、透明度、
     *     反射贴图、阴影、焦散和形状缩放。
     * @param { GlassMarbleSphereParam | Mask } marbleShell - 必选的形状参数；可以是球体几何参数
     *     （圆心和半径），也可以是预置的资源图遮罩。
     * @param { GlassMarbleContentParam } [content] - 可选的内容参数，包括内容遮罩、
     *     混合内容的着色颜色、缩放、饱和度和色散。
     * @returns { VisualEffect } - 返回附加了玻璃弹珠效果的VisualEffect。
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    glassMarbleEffect(material: GlassMarbleMaterialParam, marbleShell: GlassMarbleSphereParam | Mask,
      content?: GlassMarbleContentParam): VisualEffect;

    /**
     * 为组件内容添加镭射效果。该效果根据光谱参数在组件内容上生成光谱条纹，
     * 支持调整描边宽度、光谱条纹密度、光谱方向、流动进度以及阴影配置。
     *
     * > **说明**
     * >
     * > 作用于组件的背景层。
     * >
     * > 输入内容应为仅包含单个主体、轮廓清晰的抠图图像，主体部分完全不透明，背景区域完全透明，
     * > 不符合该标准的输入内容可能产生异常效果。
     * >
     * > 输入PixelMap的像素格式应为RGBA_8888、BGRA_8888、RGBA_F16或RGBA_1010102，
     * > 不符合该标准的像素格式会导致输出异常。
     *
     * @param { image.PixelMap } picture - 用于确定效果施加范围的图片，图片中主体区域不透明，其余区域透明。
     * @param { IridescenceParam } iridescenceParam - 光谱相关的参数，用于设置光谱条纹密度、光谱方向和进度。
     * @param { double } [outlineWidth] - 可选参数，描边宽度，单位为px。主体向外扩展出宽度为outlineWidth的白色边缘，
     *     超过作用图像范围自动截断。取值范围为[0.0, +∞)，默认值为0.0。
     * @param { ShadowOptions } [shadowOptions] - 可选参数，阴影配置参数，不传时使用默认阴影配置。
     * @returns { VisualEffect } - 返回挂载了镭射效果的VisualEffect。
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    iridescence(picture: image.PixelMap, iridescenceParam: IridescenceParam, outlineWidth?: double,
      shadowOptions?: ShadowOptions): VisualEffect;
  }

  /**
   * 材质提亮参数的详细说明。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @since 22 dynamic
   * @since 23 static
   */
  interface BrightnessParam {

    /**
     * 灰度调整线性系数。取值范围为[-1, 1]，小于-1时取值为-1，大于1时取值为1，值越大，灰度调整效果越强。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    rate : double;

    /**
     * 灰度调整比例。取值范围为[-1, 1]，小于-1时取值为-1，大于1时取值为1，值越大，灰度调整效果越强。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    lightUpDegree : double;

    /**
     * 灰度调整三阶系数。取值范围为[-1, 1]，小于-1时取值为-1，大于1时取值为1，值越大，灰度调整效果越强。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    cubicCoeff : double;

    /**
     * 灰度调整二阶系数。取值范围为[-1, 1]，小于-1时取值为-1，大于1时取值为1，值越大，灰度调整效果越强。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    quadCoeff : double;

    /**
     * 提亮基准饱和度。取值范围为[0, 1]，小于0时取值为0，大于1时取值为1，值越大基准饱和度越高。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    saturation : double;

    /**
     * 基于基准饱和度的正向调整系数。取值范围为[-1, 1]，小于-1时取值为-1，大于1时取值为1，值越大饱和度越高。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    posRgb : [double, double, double];

    /**
     * 基于基准饱和度的负向调整系数。取值范围为[-1, 1]，小于-1时取值为-1，大于1时取值为1，值越大饱和度越低。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    negRgb : [double, double, double];

    /**
     * 提亮效果混合比例。取值范围为[0, 1]，小于0时取值为0，大于1时取值为1，值越大，提亮效果越弱。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    fraction : double;
  }

  /**
   * 热浪扭曲效果的参数。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamiconly
   */
  interface HeatDistortionEffectParam {

    /**
     * 热浪扭曲的强度。
     * 取值范围为[0, 1]，超出边界会在实现时自动截断。0表示无扭曲，1表示最大扭曲程度。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    intensity: double;

    /**
     * 热浪扭曲的噪声缩放，控制噪声纹理的细度。
     * 取值范围为[0.1, 5.0]，超出边界会在实现时自动截断。值越大，噪声纹理越细腻。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    noiseScale: double;

    /**
     * 热浪扭曲的上升权重，控制气泡的上升速度。
     * 取值范围为[0, 1]，超出边界会在实现时自动截断。值越大，向上运动越明显。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    riseWeight: double;

    /**
     * 热浪扭曲的动画进度。
     * 取值范围为[0, 1]，超出边界会在实现时自动截断。0对应动画开始，1对应动画结束。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    progress: double;
  }

  /**
   * 模糊气泡上升效果的参数。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamiconly
   */
  interface BlurBubblesRiseEffectParam {

    /**
     * 模糊气泡上升效果的高斯模糊强度。
     * 取值范围为[0, 1]，超出边界会在实现时自动截断。0表示无模糊，1表示最大模糊程度。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    blurIntensity: double;

    /**
     * 原图与模糊图的混合强度。
     * 取值范围为[0, 1]，超出边界会在实现时自动截断。0对应原图，1对应模糊后的图像。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    mixStrength: double;

    /**
     * 模糊气泡上升效果的动画进度。
     * 取值范围为[0, 1]，超出边界会在实现时自动截断。0对应动画开始，1对应动画结束。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    progress: double;

    /**
     * 模糊气泡上升效果的遮罩图像，控制模糊气泡区域。
     * 被遮罩的区域有模糊效果，未遮罩的区域无模糊效果。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    maskImage: image.PixelMap;
  }

  /**
   * 材质效果参数，用于控制材质的折射、反射、扰动和叠加颜色等显示属性。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @since 22 dynamic
   * @since 23 static
   */
  interface LiquidMaterialEffectParam {

    /**
     * 是否开启材质效果。true表示开启，false表示关闭。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    enable : boolean;

    /**
     * 扰动效果进度。取值范围为[0, 1]，小于0时取值为0，大于1时取值为1。0表示开始扰动，1表示结束扰动。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    distortProgress : double;

    /**
     * 扰动效果系数。值大于等于0，值小于0时表示无扰动效果。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    distortFactor : double;

    /**
     * 水波效果进度。值大于等于0，值小于0时表示无水波效果。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    rippleProgress : double;

    /**
     * 水波效果作用的位置。当需要在多个指定位置同时触发水波效果时传入此参数。不传入时默认无水波位置，
     *     水波效果不生效。数组中每个位置包含x和y两个维度，坐标为归一化坐标，[0, 0]表示左上角，
     *     [1, 1]表示右下角。最多支持10个位置坐标，超出则整体无效。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    ripplePosition?: Array<[double, double]>;

    /**
     * 折射效果系数。取值范围为[0, 10]，小于0时取值为0，大于10时取值为10。值为0表示无折射效果，值越大折射强度越高。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    refractionFactor : double;

    /**
     * 反射系数。取值范围为[0, 10]，小于0时取值为0，大于10时取值为10。值为0表示无反射效果，值越大反射强度越高。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    reflectionFactor : double;

    /**
     * 材质系数。取值范围为[0, 1]，小于0时取值为0，大于1时取值为1。值为0表示无材质效果，使用叠加颜色填充，值越大材质效果越明显。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    materialFactor : double;

    /**
     * 材质叠加的颜色，四个变量分别对应RGBA。取值范围为[0, 1]，小于0时取值为0，大于1时取值为1。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    tintColor : [double, double, double, double];
  }

  /**
   * WarpedRingParam 用于指定光环的半径、宽度、变化量、旋转、3D 朝向和噪声演化。
   * 
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 26.0.1 dynamic&static
   */
  interface WarpedRingParam {

    /**
     * 定义光环的半径，从光环中心到其厚度中点测量。
     * 该值无限制，推荐范围为 [0, 1]。小于 0 的值无实际效果。
     * 设为 1 时，光环的直径等于组件宽度和高度中的较小值。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    radius: double;

    /**
     * 定义光环厚度的一半，从中心线到任一侧边缘测量。
     * 该值无限制，推荐范围为 [0, 0.5]。小于 0 的值无实际效果。
     * 调整该效果时，建议使用 0.01 的步长以获得更好的效果。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    baseHalfWidth: double;

    /**
     * 定义沿光环圆周方向的变化量。
     * 该值无限制，推荐范围为 [0, 1]。小于 0 的值无实际效果。
     * 值越接近 0，光环越接近圆形。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    widthVariation: double;

    /**
     * 定义光环绕其中心旋转的角度。
     * 该值无限制，推荐范围为 [-2π, 2π]。
     * 正值表示顺时针旋转，负值表示逆时针旋转。
     * 与 noiseEvolution 配合使用时，可使噪声沿光环圆周流动。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    rotateAngle: double;

    /**
     * 定义光环 3D 朝向循环的进度。
     * 输入值会对 1 取模，映射到 [0, 1) 范围内。
     * 值为 0 表示初始位置，值为 1 表示完成一次完整旋转后的位置。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    rotate3DProgress: double;

    /**
     * 定义噪声图案随时间的演化。
     * 该值无限制，持续动画化该值可产生动态噪声效果。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    noiseEvolution: double;
  }

  /**
   * 玻璃弹珠的材质参数。控制材质属性（背景色、透明度、反射贴图、阴影、焦散）以及形状缩放。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 26.0.1 dynamic&static
   */
  interface GlassMarbleMaterialParam {
    /**
     * 平均背景色，不使用alpha通道。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    averageBgColor: Color;

    /**
     * 玻璃效果的整体透明度。
     * 取值范围为[0, 1]；0表示完全透明，1表示完全不透明。
     * 超出范围的值将在内部被截断。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    opacity: double;

    /**
     * 阴影的垂直偏移量，按形状半径归一化。
     * 取值范围为[-1, 1]；超出范围的值将在内部被截断。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    shadowOffset: double;

    /**
     * 阴影的半径，按形状半径归一化。
     * 取值范围为[0, 1]；超出范围的值将在内部被截断。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    shadowRadius: double;

    /**
     * 阴影的边缘柔和度。
     * 取值范围为[0, 1]；0产生硬边缘，1产生完全柔和的边缘。
     * 超出范围的值将在内部被截断。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    shadowEdgeSoftness: double;

    /**
     * 阴影的整体透明度。
     * 取值范围为[0, 1]；超出范围的值将在内部被截断。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    shadowOpacity: double;

    /**
     * 焦散（聚焦光线）的垂直偏移量，按形状半径归一化。
     * 取值范围为[-1, 1]；超出范围的值将在内部被截断。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    causticOffset: double;

    /**
     * 焦散（聚焦光线）的半径，按形状半径归一化。
     * 取值范围为[0, 1]；超出范围的值将在内部被截断。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    causticRadius: double;

    /**
     * 焦散（聚焦光线）的边缘柔和度。
     * 取值范围为[0, 1]；0产生硬边缘，1产生完全柔和的边缘。
     * 超出范围的值将在内部被截断。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    causticEdgeSoftness: double;

    /**
     * 焦散（聚焦光线）的整体透明度。
     * 取值范围为[0, 1]；超出范围的值将在内部被截断。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    causticOpacity: double;

    /**
     * 应用于玻璃形状的缩放系数。
     * 取值范围为[0, 1]；超出范围的值将在内部被截断。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    shapeScale: double;

    /**
     * 用于玻璃表面环境反射的反射贴图。
     * 通过image模块创建为PixelMap实例。
     * 不设置时，默认值为undefined，不应用反射效果。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    reflectionMap?: image.PixelMap;
  }

  /**
   * 玻璃弹珠的内容参数。控制内容遮罩在玻璃形状内部的混合方式，
   * 包括内容遮罩本身、着色颜色、缩放、饱和度和色散。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 26.0.1 dynamic&static
   */
  interface GlassMarbleContentParam {
    /**
     * 用于在玻璃形状内部混合附加内容的内容遮罩。
     * 提供时，将对内容遮罩进行采样并与玻璃材质合成。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    contentMask: Mask;

    /**
     * 应用于玻璃形状内部混合内容的着色颜色。
     * alpha通道用作原始内容颜色与着色颜色之间的混合系数。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    contentTintColor: Color;

    /**
     * 应用于玻璃形状内部混合内容的缩放系数。
     * 取值范围为[0, 1]；超出范围的值将在内部被截断。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    contentScale: double;

    /**
     * 玻璃形状内部混合内容的饱和度。
     * 取值范围为[0, 1]；超出范围的值将在内部被截断。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    contentSaturation: double;

    /**
     * 玻璃形状内部混合内容的色散。
     * 控制内容边缘的颜色分离程度。
     * 取值范围为[0, 1]；超出范围的值将在内部被截断。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    contentDispersion: double;
  }

  /**
   * 玻璃弹珠的球体形状参数。通过圆心位置和半径定义玻璃形状的几何结构，
   * 均采用相对于组件边界的归一化坐标。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 26.0.1 dynamic&static
   */
  interface GlassMarbleSphereParam {
    /**
     * 球体形状的归一化圆心位置。
     * [0, 0]表示组件边界的左上角，[1, 1]表示组件边界的右下角。
     * 超出[0, 1]范围的值将在内部被截断。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    center: [double, double];

    /**
     * 球体形状的归一化半径。
     * 取值范围为[0, 1]；超出范围的值将在内部被截断。
     * 值为1表示球的直径等于组件宽度和高度的较小值。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    radius: double;
  }

  /**
   * 浮雕多重光效参数。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  interface EmbossParam {
    /**
     * 折射率，用于控制折射采样的偏移距离。
     * 取值范围为[0.0, 10.0]，超出取值范围时按边界值截断。0.0表示无折射效果，10.0表示折射偏移距离最大。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    refractionRate: double;

    /**
     * 方向光（轮廓光）亮度系数，其漫反射结果同时用于控制边缘光强度。
     * 取值范围为[0.0, 2.0]，超出取值范围时按边界值截断。0.0表示方向光效果消失，2.0表示方向光亮度最大。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    dirIntensity: double;

    /**
     * 边缘光带距离图像主体边缘的宽度，单位为px。
     * 边缘光带在[outlineWidth - edgeLightWidth, outlineWidth]区间内进行绘制，该区间以图像主体边缘为起点向外测量。
     * 取值范围为[0.0, outlineWidth]，超出取值范围时按边界值截断。
     * 0.0表示无边缘光带；取值为outlineWidth时，边缘光带宽度等于描边宽度，覆盖整个描边区域。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    edgeLightWidth: double;

    /**
     * 边缘羽化程度，取值范围为[0.0, 1.0]，超出取值范围时按边界值截断。0.0表示不羽化，
     * 1.0表示整个边缘光带均参与羽化。
     * 边缘羽化程度用于指定边缘光带内开始羽化的位置：0.0对应靠近图像的一端，1.0对应远离图像的一端。
     * 从该位置到远离图像的一端，边缘光强保持不变；从该位置到靠近图像的一端，边缘光强逐渐衰减至0.0，
     * 形成平滑过渡。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    edgeLightFeatherRate: double;

    /**
     * 边缘光提亮强度。取值范围为[0.0, +∞)，负值按0.0处理。0.0表示边缘提亮效果消失。
     * 以spotLightCenter指向图片中心的方向为光照方向，面朝光的边缘提亮。
     * 根据光照方向与像素位置处的法向量，对边缘光带内的像素进行提亮。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    edgeLightIntensity: double;

    /**
     * 边缘光压暗强度。取值范围为[0.0, +∞)，负值按0.0处理。0.0表示边缘压暗效果消失。
     * 与edgeLightIntensity同时设置时，面朝光的边缘由edgeLightIntensity提亮，背对的边缘由
     * edgeDarkIntensity压暗。光照方向为spotLightCenter指向图片中心的方向。
     * 同一像素只会被提亮或压暗，不会同时作用。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    edgeDarkIntensity: double;

    /**
     * 点光源位置，坐标原点为图像左上角，x轴向右为正，y轴向下为正，
     * x和y分量分别表示横坐标和纵坐标，单位为px，取值不限。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    spotLightCenter: common2D.Point;

    /**
     * 点光源整体亮度系数，同时控制其漫反射和高光强度。
     * 取值范围为[0.0, 1.0]，超出取值范围时按边界值截断。0.0表示点光源效果消失，1.0表示点光源亮度最大。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    spotLightIntensity: double;

    /**
     * 高光锐利度，对应Blinn-Phong模型中的高光指数。取值范围为[0.0, 1.0]，超出取值范围时按边界值截断。
     * 0.0表示高光区域最大，1.0表示高光区域最小、最锐利。高光区域指点光源在主体表面形成镜面反射的区域。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    specPow: double;

    /**
     * 镜面反射强度，用于在主体正面模拟镜面反光，通过提亮形成高光效果。
     * 取值范围为[0.0, 1.0]，超出取值范围时按边界值截断。0.0表示高光效果消失，1.0表示高光亮度最大。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    specIntensity: double;
  }

  /**
   * 光谱相关的参数。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  interface IridescenceParam {
    /**
     * 光谱条纹的空间频率，即沿direction方向每10px内的光谱周期数。一个光谱周期指沿direction方向
     * 完成一次完整光谱颜色变化的空间长度：周期内颜色连续变化，经过一个周期后回到相同颜色。
     * 周期宽度为10.0/frequency px。例如，取值为1.0表示每10px一个周期（周期宽度为10px），
     * 取值为0.5表示每20px一个周期。值越大，周期数越多、条纹越密集。取值范围为[0.0, +∞)，
     * 负值按0.0处理。取值为0时，不生成光谱条纹。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    frequency: double;

    /**
     * 光谱流动方向，与光谱条纹垂直。坐标原点为图像左上角，x轴向右为正，y轴向下为正。
     * 取值为(0, 0)时，光谱条纹沿竖直方向排列。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    direction: common2D.Point;

    /**
     * 光谱的流动进度，取值范围为[0.0, 1.0]，超出取值范围时按边界值截断。随着值增大，颜色沿direction指定的方向移动；
     * 从0.0增大至1.0时，恰好移动一个周期。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    progress: double;
  }

  /**
   * 阴影配置参数。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  interface ShadowOptions {
    /**
     * 阴影模糊半径，单位为px，取值范围为[0.0, +∞)，默认值为0.0，负值按0.0处理。
     * 值为0.0时阴影消失，值越大阴影边缘越柔和。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    radius?: double;

    /**
     * 光照方向向量，表示阴影偏移的方向，默认值为(0, 0)，取值范围为(-∞, +∞)。
     * x轴向右为正，y轴向下为正。当向量为(0, 0)时，shadowDistance取任何值，阴影均不发生偏移。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    lightDirection?: common2D.Point;

    /**
     * 阴影偏移距离，单位为px，取值范围为[0.0, +∞)，默认值为0.0，负值按0.0处理。
     * 该参数决定阴影偏移距离，与lightDirection共同确定阴影覆盖区域。
     * 当值为0.0时，lightDirection为任意方向时，阴影均不发生偏移。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    shadowDistance?: double;

    /**
     * 阴影颜色，默认值为黑色{red:0, green:0, blue:0, alpha:26}。可通过Alpha通道设置阴影透明度。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    color?: common2D.Color;
  }

  /**
   * 混合器类型，用于描述混合效果。
   *
   * @unionmember { BrightnessBlender } 提亮混合器
   * @unionmember { HdrBrightnessBlender } 支持HDR的提亮混合器
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 23 static
   */
  type Blender = BrightnessBlender | HdrBrightnessBlender;

  /**
   * 混合器类型，用于描述混合效果。
   *
   * @unionmember { BrightnessBlender } 提亮混合器
   * @unionmember { HdrBrightnessBlender } 支持HDR的提亮混合器 [since 20]
   * @unionmember { HdrDarkenBlender } 支持HDR的压暗混合器 [since 26.0.0]
    * @unionmember { ColorfulBrightnessBlender } 具有提亮压暗效果的混合器（保持色相） [since 26.1.0]
   * @unionmember { BlenderBase } 混合器基础类型 [since 26.1.0]
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 13 dynamic
   */
  type Blender = BrightnessBlender | HdrBrightnessBlender | HdrDarkenBlender | ColorfulBrightnessBlender | BlenderBase;

  /**
   * 提亮混合器，用于将提亮效果添加到指定的组件上。
   * 在调用BrightnessBlender前，需要先通过createBrightnessBlender创建一个BrightnessBlender实例。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @form [since 22]
   * @since 12 dynamic
   * @since 23 static
   */
  interface BrightnessBlender {

    /**
     * 灰度调整的三阶系数。 取值范围为[-20, 20]，超出边界会在实现时自动截断。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @form [since 22]
     * @since 12 dynamic
     * @since 23 static
     */
    cubicRate: double;

    /**
     * 灰度调整的二阶系数。 取值范围为[-20, 20]，超出边界会在实现时自动截断。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @form [since 22]
     * @since 12 dynamic
     * @since 23 static
     */
    quadraticRate: double;

    /**
     * 灰度调整的线性系数。 取值范围为[-20, 20]，超出边界会在实现时自动截断。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @form [since 22]
     * @since 12 dynamic
     * @since 23 static
     */
    linearRate: double;

    /**
     * 灰度调整的比例。 取值范围为[-20, 20]，超出边界会在实现时自动截断。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @form [since 22]
     * @since 12 dynamic
     * @since 23 static
     */
    degree: double;

    /**
     * 提亮的基准饱和度。 取值范围为[0, 20]，超出边界会在实现时自动截断。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @form [since 22]
     * @since 12 dynamic
     * @since 23 static
     */
    saturation: double;

    /**
     * 基于基准饱和度的RGB正向调整参数。 每个number的取值范围为[-20, 20]，超出边界会在实现时自动截断。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @form [since 22]
     * @since 12 dynamic
     * @since 23 static
     */
    positiveCoefficient: [double, double, double];

    /**
     * 基于基准饱和度的RGB负向调整参数。 每个number的取值范围为[-20, 20]，超出边界会在实现时自动截断。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @form [since 22]
     * @since 12 dynamic
     * @since 23 static
     */
    negativeCoefficient: [double, double, double];

    /**
     * 提亮效果的混合比例。 取值范围为[0, 1]，超出边界会在实现时自动截断。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @form [since 22]
     * @since 12 dynamic
     * @since 23 static
     */
    fraction: double;
  }

  /**
   * 支持HDR的提亮混合器（继承自BrightnessBlender），用于将提亮效果添加到指定的组件上。
   * 在调用HdrBrightnessBlender前，需要先通过createHdrBrightnessBlender创建一个HdrBrightnessBlender实例。
   * 该混合器参数可参考BrightnessBlender。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @since 20 dynamic
   * @since 23 static
   */
  interface HdrBrightnessBlender extends BrightnessBlender {  }

  /**
   * 支持HDR的压暗混合器，用于将压暗效果添加到指定的组件上。
   * 在调用HdrDarkenBlender前，需要先通过createHdrDarkenBlender创建一个HdrDarkenBlender实例。
   *
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamiconly
   */
  interface HdrDarkenBlender {

    /**
     * HDR的提亮倍数。取值范围为[1.0, 设备当前支持最大提亮倍数]，超出边界时会自动截断。
     * 当取值等于1.0时，为组件原本亮度。设备当前支持最大提亮倍数 = 设备最大亮度 / 设备默认亮度。
     * 设备最大亮度通过hdc命令获取：hdc shell param get const.display.brightness.max
     * 设备默认亮度通过hdc命令获取：hdc shell param get const.display.brightness.default
     *
     * @property { double }
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    hdrBrightnessRatio: double;

    /**
     * 将RGB颜色转换为灰度值。灰度转换公式的权重可随当前色域自动调整，不同色域下使用不同的权重计算方式；适用于sRGB等标准色域场景。
     * 当需要根据特定色域或视觉效果自定义灰度转换权重时传入此参数。三个分量均无边界限制。
     * 默认值为标准灰度权重[0.299, 0.587, 0.114]。
     *
     * @property { ?[double, double, double] }
     * @default [0.299, 0.587, 0.114]
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    grayscaleFactor?: [double, double, double];
  }

  /**
   * 基于保持色相的提亮压暗混合器的可选增强配置项，作为createColorfulBrightnessBlender的options参数传入。
   * 它在常规参数BrightnessBlenderParam之外，可进一步针对提亮或压暗方向、色彩增强强度、输入色彩影响度、
   * 与背景的对比度以及HDR开关进行精细调整，不传时各项采用默认值。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @form
   * @since 26.1.0 dynamic&static
   */
  interface ColorfulBrightnessBlenderOptions {
    /**
     * 前景压暗权重，控制提亮压暗的方向与强度。取0时提亮前景，前景倾向亮于背景以保证可读性；
     * 取1时压暗前景，前景倾向暗于背景；0到1之间为提亮与压暗的过渡。默认值为1。
     * 取值范围为[0, 1]，超出边界会自动截断。
     *
     * @default 1
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @form
     * @since 26.1.0 dynamic&static
     */
    darkenWeight?: double;

    /**
     * 色彩增强强度，控制对前景饱和度的增强程度。取0时不额外增强饱和度，前景保持原始饱和度；
     * 值越大饱和度增强越明显，取1时增强到最大、色彩最鲜艳。默认值为0。
     * 取值范围为[0, 1]，超出边界会自动截断。
     *
     * @default 0
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @form
     * @since 26.1.0 dynamic&static
     */
    vibrancyStrength?: double;

    /**
     * 保证可读性的亮度差阈值，用于约束前景与背景之间的亮度差以保持足够对比度。
     * 取0时不强制额外亮度差，可读性约束最弱；值越大强制的亮度差越大、对比度越强；取1时强制最大亮度差。默认值为0。
     * 取值范围为[0, 1]，超出边界会自动截断。
     *
     * @default 0
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @form
     * @since 26.1.0 dynamic&static
     */
    lumaDiff?: double;

    /**
     * 是否主动开启HDR。取true时主动开启HDR，结果亮度可超出SDR范围（>1.0），在HDR设备上呈现更高亮度，适合HDR内容；
     * 取false时不主动开启HDR，结果限制在SDR范围（≤1.0），但当前景或背景本身为HDR时仍可能被动触发HDR。默认值为false。
     *
     * @default false
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @form
     * @since 26.1.0 dynamic&static
     */
    hdrEnabled?: boolean;

    /**
     * 输入色彩影响度，控制输入色参与提亮压暗计算的程度。取1时输入色完全参与计算，输出结果保留输入色的色彩倾向；
     * 取0时输入色不参与计算，输出结果不受输入色的影响，直接基于背景颜色做提亮压暗；0到1之间为两者的插值过渡。默认值为1。
     * 取值范围为[0, 1]，超出边界会自动截断。
     *
     * @default 1
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @form
     * @since 26.1.0 dynamic&static
     */
    tintedColorPercent?: double;
  }

  /**
   * 基于保持色相的提亮压暗混合器，用于将该提亮压暗效果添加到指定的组件上。
   * 该效果在对前景提亮或压暗时通过逐通道重建保持色相、并可增强饱和度，避免普通提亮压暗的去色问题；
   * 同时依据亮度差阈值保证前景与背景的对比度。
   * 在调用ColorfulBrightnessBlender前，需要先通过createColorfulBrightnessBlender创建一个ColorfulBrightnessBlender实例。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @form
   * @since 26.1.0 dynamiconly
   */
  interface ColorfulBrightnessBlender {
    /**
     * 提亮压暗的常规参数，用于配置亮度映射、饱和度曲线等基础属性。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @form
     * @since 26.1.0 dynamiconly
     */
    brightnessBlenderParam: BrightnessBlenderParam;

    /**
     * 提亮压暗的增强参数，用于控制提亮压暗方向、色彩增强强度、可读性阈值及HDR开关。
     * 此参数不填时，使用ColorfulBrightnessBlenderOptions各字段的默认值。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @form
     * @since 26.1.0 dynamiconly
     */
    options?: ColorfulBrightnessBlenderOptions;
  }

  /**
   * RGBA格式的颜色描述。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @since 20 dynamic
   * @since 23 static
   */
  interface Color {

    /**
     * 颜色的R分量（红色）。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    red: double;

    /**
     * 颜色的G分量（绿色）。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    green: double;

    /**
     * 颜色的B分量（蓝色）。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    blue: double;

    /**
     * 颜色的A分量（透明度）。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    alpha: double;
  }

  /**
   * 枚举 SweepRefractionMask 的棱镜形状类型。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 26.0.1 dynamic&static
   */
  enum PrismShapeType {
  
    /**
     * 圆角矩形棱镜形状。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    ROUNDED_RECT = 0,

    /**
     * 椭圆棱镜形状。
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    ELLIPSE = 1
  }

  /**
   * 创建 SweepRefractionMask 的必选参数。
   * 
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 26.0.1 dynamic&static
   */
  interface SweepRefractionParam {

    /**
     * 设置棱镜遮罩的归一化半径。
     * 取值范围为 [0, 10]，超出范围的值在实现时会被截断。
     * 当 maskRadius等于1.0时, 等于组件高度。
     * 
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    maskRadius: double;

    /**
     * 设置棱镜的归一化边缘厚度。
     * 取值范围为 [1, 1000]，超出范围的值在实现时会被截断。
     * 
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    edgeThickness: double;

    /**
     * 设置棱镜的折射强度。
     * 取值范围为 [0, 1]，超出范围的值在实现时会被截断。
     * 
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    refractAmount: double;

    /**
     * 设置扫光波纹的宽度。
     * 取值范围为 [0.01, 1]，超出范围的值在实现时会被截断。
     * 
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    rippleWidth: double;

    /**
     * 设置扫光的位置偏移。
     * 取值范围为 [-2, 2]，超出范围的值在实现时会被截断。
     * 
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    sweepOffset: double;

    /**
     * 设置色散偏移量。
     * 取值范围为 [0, 0.5]，超出范围的值在实现时会被截断。
     * 
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    chromaDelta: double;
  }

  /**
   * 创建 SweepRefractionMask 的可选参数。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 26.0.1 dynamic&static
   */
  interface SweepRefractionMaskOptions {

    /**
     * 棱镜形状类型。
     *
     * @default {PrismShapeType.ROUNDED_RECT}
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    shapeType?: PrismShapeType;

    /**
     * 棱镜形状的归一化圆角半径，仅在 shapeType 为 ROUNDED_RECT 时生效。
     * 取值范围为 [0, 1]，超出范围的值将在实现时被截断。
     * 当 cornerRadius 为 1.0 时，等于组件高度。
     *
     * @default {0.16}
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    cornerRadius?: double;

    /**
     * 棱镜的归一化宽度。
     * 取值范围为 [0.01, 2]，超出范围的值将在实现时被截断。
     * 当 prismWidth 为 1.0 时，等于组件宽度。
     *
     * @default {1.0}
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    prismWidth?: double;

    /**
     * 棱镜的归一化高度。
     * 取值范围为 [0.01, 2]，超出范围的值将在实现时被截断。
     * 当 prismHeight 为 1.0 时，等于组件高度。
     *
     * @default {1.0}
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    prismHeight?: double;

    /**
     * 扫光中心的归一化 X 坐标。
     * 取值范围为 [0, 1]，超出范围的值将在实现时被截断。
     * 0.0 表示左边缘，1.0 表示右边缘，默认值为 0.0。
     *
     * @default {0.0}
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    sweepCenterX?: double;

    /**
     * 扫光中心的归一化 Y 坐标。
     * 取值范围为 [0, 1]，超出范围的值将在实现时被截断。
     * 0.0 表示上边缘，1.0 表示下边缘，默认值为 0.0。
     *
     * @default {0.0}
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    sweepCenterY?: double;
  }

  /**
   * Mask效果类，作为Filter以及VisualEffect的输入使用。不同类型的Mask提供不同的灰度分布模式，如波环遮罩、径向渐变、像素图遮罩等。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @since 20 dynamic
   * @since 23 static
   */
  class Mask {

    /**
     * 通过输入波环圆心的位置、半径和宽度创建波环遮罩效果Mask实例。
     *
     * @param { common2D.Point } center - 设置波环圆心在组件上的位置，[0, 0]为组件左上角，[1, 1]为组件的右下角。
     *     取值范围为[-10, 10]，超出边界会在实现时自动截断。
     * @param { double } radius - 设置波环的半径，使用归一化值。半径为1时，波环半径等于组件高度。
     *     取值范围为[0, 10]，超出边界会在实现时自动截断。
     * @param { double } width - 设置波环的宽度，使用归一化值。宽度为1时，波环宽度等于组件高度。
     *     取值范围为[0, 10]，超出边界会在实现时自动截断。
     * @param { double } [offset] - 设置波峰位置的偏移。
     *     默认值为0，表示波峰在波环的正中心；-1.0表示波峰在波环的最内侧；1.0表示波峰在波环的最外侧。
     *     取值范围为[-1, 1]，超出边界会在实现时自动截断。
     * @returns { Mask } - 返回具有波环遮罩效果的Mask。
          * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    static createRippleMask(center: common2D.Point, radius: double, width: double, offset?: double): Mask;

    /**
     * 通过输入的pixelMap，以及pixelMap的待绘制区域、挂载节点的绘制区域和绘制区域外填充的颜色创建具有缩放效果的Mask实例。
     *
     * @param { image.PixelMap } pixelMap - image模块创建的PixelMap实例。可通过图片解码或直接创建获得。
     * @param { common2D.Rect } srcRect - pixelMap的待绘制区域。
     *     图片最左侧和最上侧对应位置0，最右侧和最下侧对应位置1。right需大于left，bottom需大于top，违反约束时效果不生效。
     * @param { common2D.Rect } dstRect - pixelMap在mask挂载的节点上的绘制区域。
     *     节点最左侧和最上侧对应位置0，最右侧和最下侧对应位置1。right需大于left，bottom需大于top，违反约束时效果不生效。
     * @param { Color } [fillColor] - 节点上在pixelMap绘制区域之外的区域填充的颜色，
     *     各元素取值范围为[0, 1]，默认透明色，小于0的转为0，大于1的转为1。
     * @returns { Mask } - 返回基于pixelMap创建的Mask实例。
          * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    static createPixelMapMask(pixelMap: image.PixelMap, srcRect: common2D.Rect, dstRect: common2D.Rect,
      fillColor?: Color): Mask;

    /**
     * 通过输入的pixelMap创建Mask实例。该接口不会对传入的pixelMap进行缩放处理。
     *
     * @param { image.PixelMap } pixelMap - image模块创建的PixelMap实例。可通过图片解码或直接创建获得。
     * @returns { Mask } - 返回具有pixelMap的Mask。
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    static createPixelMapMask(pixelMap: image.PixelMap): Mask;

    /**
     * 通过输入椭圆中心点的位置、长短轴和形状参数创建椭圆遮罩效果Mask实例。
     *
     * @param { common2D.Point } center - 设置椭圆的中心点，[0, 0]为组件左上角，[1, 1]为组件的右下角。
     *     取值范围为[-10, 10]，可取浮点数，超出边界会在实现时自动截断。
     * @param { double } radiusX - 设置椭圆的长轴，半径为1等于组件的高度。
     *     取值范围为[0, 10]，可取浮点数，超出边界会在实现时自动截断。
     * @param { double } radiusY - 设置椭圆的短轴，半径为1等于组件的高度。
     *     取值范围为[0, 10]，可取浮点数，超出边界会在实现时自动截断。
     * @param { Array<[double, double]> } gradients - 数组中保存的二元数组表示梯度：[RGBA颜色, 位置]。
     *     RGBA颜色四通道使用相同的值，可看作一个灰度值；位置表示沿径向方向向外时RGBA颜色对应的分布位置；
     *     RGBA颜色与位置的取值范围均为[0, 1]，可取浮点数，小于0的转为0，大于1的转为1。
     *     位置参数值须严格递增，Array数组中二元数组个数必须大于等于2，二元数组中的元素不能为空，否则该椭圆分布效果不生效。
     * @returns { Mask } - 返回椭圆形状的径向分布效果的灰度Mask。
          * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    static createRadialGradientMask(center: common2D.Point, radiusX: double, radiusY: double,
      gradients: Array<[double, double]>): Mask;

    /**
     * 输入波源中心位置、单波参数创建单波遮罩效果Mask实例。
     *
     * @param { common2D.Point } center - 设置单波波源的中心点，[0, 0]为组件左上角，[1, 1]为组件的右下角。
     *     取值范围为[-10, 10]，可取浮点数，超出边界会在实现时自动截断。
     * @param { double } width - 设置单波圆环的宽度。
     *     取值范围为[0, 5]，可取浮点数，超出边界会在实现时自动截断。
     * @param { double } propagationRadius - 设置单波圆环的扩散外径。
     *     取值范围为[0, 10]，可取浮点数，超出边界会在实现时自动截断。
     * @param { double } blurRadius - 设置单波圆环的模糊外径，模糊半径为0则是实边圆环，否则是虚边圆环。
     *     取值范围为[0, 5]，可取浮点数，超出边界会在实现时自动截断。
     * @param { double } [turbulenceStrength] - 设置单波圆环的湍流强度，默认值为0，强度为0则是规则圆环，否则圆环边缘会湍流扭曲。
     *     取值范围为[-1, 1]，可取浮点数，超出边界会在实现时自动截断。
     * @returns { Mask } - 返回单个水波形状的灰度Mask。
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    static createWaveGradientMask(center: common2D.Point, width: double, propagationRadius: double,
      blurRadius: double, turbulenceStrength?: double): Mask;

    /**
     * 创建并设置Mask实例是否使用模糊缓存。此Mask实例专为liquidMaterial方法的useEffectMask参数设计，
     *     用于声明材质效果是否使用模糊缓存以提升性能。将此Mask实例用于其他Filter或VisualEffect方法时，
     *     useEffect属性可能不生效。
     *
     * @param { boolean } useEffect - 标记是否使用模糊缓存。值为true，表示使用，会正常显示模糊效果；值为false，表示不使用，不显示模糊效果。
     * @returns { Mask } - 返回标记是否使用模糊缓存的Mask实例。
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    static createUseEffectMask(useEffect: boolean): Mask;

    /**
     * 创建一个模拟棱镜色散效果的扫光折射遮罩 Mask 实例。
     * 该遮罩会在组件上生成一条带有颜色分离效果的扫光光带。
     * 
     * @param { SweepRefractionParam } param - 扫光折射遮罩的必选参数，
     * 包括mask半径、棱镜边缘厚度、折射强度、波纹宽度、扫光偏移和色散偏移.
     * @param { SweepRefractionMaskOptions } [options] - 扫光折射遮罩的可选参数，
     * 包括棱镜形状、圆角半径、棱镜尺寸和扫光中心。
     * @returns { Mask } - 返回带有扫光折射效果的 Mask。
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    static createSweepRefractionMask(param: SweepRefractionParam, options?: SweepRefractionMaskOptions): Mask;

    /**
     * 创建一个表示扭曲光环的 Mask 实例。
     *
     * @param { WarpedRingParam } ringParam - 配置扭曲光环的形状。
     * @returns { Mask } - 返回带有扭曲光环蒙版效果的 Mask。
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    static createWarpedRingMask(ringParam: WarpedRingParam): Mask;

    /**
     * 创建一个分形玻璃蒙版。它通过分形条纹对输入纹理进行周期性水平位移采样，
     * 产生类似玻璃折射的扭曲效果。
     * 扭曲效果关于图像垂直轴对称。
     * 配合 displacementDistort 使用，可产生光栅折射的视觉效果。
     *
     * @param { int } glassNum - 分形玻璃条纹的数量。
     *     取值范围为 [0, 100]；超出范围的值将在内部被截断。
     * @param { double } glassStrength - 分形玻璃的扭曲强度。
     *     取值范围为 [0, 10]；超出范围的值将在内部被截断。
     * @param { double } glassSoftness - 分形玻璃条纹的边缘柔和度。
     *     取值范围为 [0, 0.01]；超出范围的值将在内部被截断。
     * @param { boolean } isSymmetric - 是否启用对称扭曲。
     *     「对称」指关于图像的垂直轴进行对称。
     * @param { image.PixelMap } [refractMask] - 由 image 模块创建的 PixelMap 实例。
     *     可选参数，用于控制分形效果的有效区域。
     *     如果提供该参数，glassNum 不再表示条纹数量；glassNum 和 glassStrength 共同决定折射强度。
     * @returns { Mask } - 带有分形玻璃蒙版效果的 Mask 实例。
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    static createFractalGlassMask(glassNum: int, glassStrength: double, glassSoftness: double,
      isSymmetric: boolean, refractMask?: image.PixelMap): Mask;

    /**
     * 创建一个双目蒙版。生成一个左右对称的双椭圆弧形蒙版形状，
     * 与 maskDispersion 滤镜配合使用，用于控制色散效果的作用区域和方向。
     *
     * @param { double } radiusX - 双目椭圆的半长轴。
     *     取值范围为 [0, 1.0]；超出范围的值将在内部被截断。
     * @param { double } radiusY - 双目椭圆的半短轴。
     *     取值范围为 [0, 1.0]；超出范围的值将在内部被截断。
     * @param { double } gap - 每个椭圆中心相对于原点的水平偏移。
     *     取值范围为 [0, 1.0]；超出范围的值将在内部被截断。
     * @param { double } softness - 双目蒙版形状的边缘柔和度。
     *     取值范围为 [0, 1.0]；超出范围的值将在内部被截断。
     * @returns { Mask } - 带有双目蒙版效果的 Mask 实例。
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    static createBinocularMask(radiusX: double, radiusY: double, gap: double, softness: double): Mask;

    /**
     * 创建用于精灵图集序列帧动画的图集帧遮罩。
     * 该遮罩携带用于驱动图集序列帧动画的图集帧参数。
     *
     * @param { drawing.AtlasImage } atlasInfo - 图集帧参数。
     * @returns { Mask } - 返回携带图集帧参数的Mask实例。
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    static createAtlasFrameMask(atlasInfo: drawing.AtlasImage): Mask;
  }

  /**
   * 创建Filter实例用于给组件添加多种Filter效果。
   *
   * @returns { Filter } 返回Filter实例，支持添加多种Filter效果。
   * @syscap SystemCapability.Graphics.Drawing
   * @since 12 dynamic
   * @since 23 static
   */
  function createFilter(): Filter;

  /**
   * 创建VisualEffect实例用于给组件添加多种VisualEffect效果。
   *
   * @returns { VisualEffect } 返回VisualEffect实例，支持添加多种VisualEffect效果。
   * @syscap SystemCapability.Graphics.Drawing
   * @form [since 24]
   * @since 12 dynamic
   * @since 23 static
   */
  function createEffect(): VisualEffect;

  /**
   * 创建BrightnessBlender实例用于给组件添加提亮效果。
   *
   * @param { BrightnessBlenderParam } param - 实现提亮效果的参数，包含灰度调整系数、饱和度和混合比例等配置项。
   * @returns { BrightnessBlender } 返回提亮效果的BrightnessBlender混合器。
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @form [since 22]
   * @since 12 dynamic
   * @since 23 static
   */
  function createBrightnessBlender(param: BrightnessBlenderParam): BrightnessBlender;

  /**
   * 创建HdrBrightnessBlender实例用于给组件添加支持HDR的提亮效果。
   *
   * @param { BrightnessBlenderParam } param - 实现提亮效果的参数，包含灰度调整系数、饱和度和混合比例等配置项，用于配置提亮效果。
   * @returns { HdrBrightnessBlender } 返回具有提亮效果的混合器（支持HDR）。
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @since 20 dynamic
   * @since 23 static
   */
  function createHdrBrightnessBlender(param: BrightnessBlenderParam): HdrBrightnessBlender;

   /**
    * 创建HdrDarkenBlender实例用于HDR图层的压暗混合效果。
    *
    * @param { double } hdrBrightnessRatio - HDR的提亮倍数。取值范围为[1.0, 设备当前支持最大提亮倍数]，
    *     超出边界时会自动截断。当取值等于1.0时，为组件原本亮度。
    *     设备当前支持最大提亮倍数 = 设备最大亮度 / 设备默认亮度。
     *     设备最大亮度通过hdc命令获取：hdc shell param get const.display.brightness.max
     *     设备默认亮度通过hdc命令获取：hdc shell param get const.display.brightness.default
     * @param { [double, double, double] } [grayscaleFactor] - 将RGB颜色转换为灰度值。灰度转换公式的权重
     *     可随当前色域自动调整，不同色域下使用不同的权重计算方式；
     *     适用于sRGB等标准色域场景。当需要根据特定色域或视觉效果自定义灰度转换权重时传入此参数。
     *     三个分量均无边界限制。默认值为标准灰度权重[0.299, 0.587, 0.114]。
    * @returns { HdrDarkenBlender } 返回HDR压暗混合器，用于将压暗效果添加到指定的组件上。
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamiconly
   */
  function createHdrDarkenBlender(hdrBrightnessRatio: double,
    grayscaleFactor?: [double, double, double]): HdrDarkenBlender;

  /**
   * 创建ColorfulBrightnessBlender实例，用于给组件添加基于保持色相的提亮压暗效果。
   * 该效果在对前景提亮或压暗时通过逐通道重建保持色相、并可增强饱和度，避免普通提亮压暗的去色问题。
   *
   * @param { BrightnessBlenderParam } brightnessBlenderParam - 提亮压暗的常规参数，用于配置亮度映射、饱和度曲线等基础属性。
   * @param { ColorfulBrightnessBlenderOptions } [options] - 提亮压暗的增强参数，用于控制提亮压暗方向、色彩增强强度、可读性阈值及HDR开关。
   *     此参数不填时，使用ColorfulBrightnessBlenderOptions各字段的默认值。
   * @returns { ColorfulBrightnessBlender } 返回基于保持色相的提亮压暗混合器。
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @form
   * @since 26.1.0 dynamiconly
   */
  function createColorfulBrightnessBlender(brightnessBlenderParam: BrightnessBlenderParam,
    options?: ColorfulBrightnessBlenderOptions): ColorfulBrightnessBlender;

  /**
   * 混合器基础类型，提供各类混合效果的统一创建入口。推荐统一使用本类型的方法创建混合器。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @form [since 26.1.0]
   * @since 26.1.0 dynamic&static
   */
  class BlenderBase {

    /**
     * 输入提亮混合器参数创建提亮混合的BlenderBase实例。可选参数hdrEnabled为false时效果与调用
     * uiEffect.createBrightnessBlender()相同，为true时效果与调用uiEffect.createHdrBrightnessBlender()相同。
     *
     * @param { BrightnessBlenderParam } param - 提亮混合器参数，包含灰度调整系数、饱和度和混合比例等配置项，
     *     用于配置提亮混合效果。
     * @param { boolean } [hdrEnabled] - 是否为提亮混合效果开启HDR。设置为true时，提亮混合效果开启HDR；
     *     设置为false时，提亮混合效果不开启HDR。默认值为false。
     * @returns { BlenderBase } 返回带有提亮混合效果的BlenderBase实例。
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @form [since 26.1.0]
     * @since 26.1.0 dynamic&static
     */
    static createBrightnessBlender(param: BrightnessBlenderParam, hdrEnabled?: boolean): BlenderBase;

    /**
     * 创建HDR压暗混合的BlenderBase实例，用于HDR图层的压暗混合效果。
     * 效果与调用uiEffect.createHdrDarkenBlender()相同。
     *
     * @param { double } hdrBrightnessRatio - HDR的提亮倍数。取值范围为[1.0, 设备当前支持最大提亮倍数]，
     *     超出边界时会自动截断。当取值等于1.0时，为组件原本亮度。
     *     设备当前支持最大提亮倍数 = 设备最大亮度 / 设备默认亮度。
     *     设备最大亮度通过hdc命令获取：hdc shell param get const.display.brightness.max
     *     设备默认亮度通过hdc命令获取：hdc shell param get const.display.brightness.default
     * @param { [double, double, double] } [grayscaleFactor] - 将RGB颜色转换为灰度值。
     *     灰度转换公式的权重可随当前色域自动调整，不同色域下使用不同的权重计算方式；
     *     适用于sRGB等标准色域场景。当需要根据特定色域或视觉效果自定义灰度转换权重时传入此参数。
     *     三个分量均无边界限制。默认值为标准灰度权重[0.299, 0.587, 0.114]。
     * @returns { BlenderBase } 返回带有HDR压暗混合效果的BlenderBase实例，用于将压暗效果添加到指定的组件上。
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    static createHdrDarkenBlender(hdrBrightnessRatio: double, grayscaleFactor?: [double, double, double]): BlenderBase;

    /**
     * 创建BlenderBase实例，用于给组件添加基于保持色相的提亮压暗效果。
     * 效果与调用uiEffect.createColorfulBrightnessBlender()相同。
     *
     * @param { BrightnessBlenderParam } brightnessBlenderParam - 提亮压暗的常规参数，用于配置亮度映射、饱和度曲线等基础属性。
     * @param { ColorfulBrightnessBlenderOptions } [options] - 提亮压暗的增强参数，用于控制提亮压暗方向、
     *     色彩增强强度、可读性阈值及HDR开关。此参数不填时，使用ColorfulBrightnessBlenderOptions各字段的默认值。
     * @returns { BlenderBase } 返回带有基于保持色相的提亮压暗混合效果的BlenderBase实例。
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @form [since 26.1.0]
     * @since 26.1.0 dynamic&static
     */
    static createColorfulBrightnessBlender(brightnessBlenderParam: BrightnessBlenderParam,
      options?: ColorfulBrightnessBlenderOptions): BlenderBase;
  }
}

/**
 * BrightnessBlender的参数列表，用于配置提亮效果的各项属性，包括灰度调整系数、饱和度和混合比例等参数。
 *
 * @syscap SystemCapability.Graphics.Drawing
 * @systemapi
 * @form [since 22]
 * @since 12 dynamic
 * @since 23 static
 */
export declare interface BrightnessBlenderParam {

  /**
   * 灰度调整的三阶系数。 取值范围为[-20, 20]，超出边界会在实现时自动截断。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @form [since 22]
   * @since 12 dynamic
   * @since 23 static
   */
  cubicRate: double;

  /**
   * 灰度调整的二阶系数。 取值范围为[-20, 20]，超出边界会在实现时自动截断。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @form [since 22]
   * @since 12 dynamic
   * @since 23 static
   */
  quadraticRate: double;

  /**
   * 灰度调整的线性系数。 取值范围为[-20, 20]，超出边界会在实现时自动截断。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @form [since 22]
   * @since 12 dynamic
   * @since 23 static
   */
  linearRate: double;

  /**
   * 灰度调整的比例。 取值范围为[-20, 20]，超出边界会在实现时自动截断。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @form [since 22]
   * @since 12 dynamic
   * @since 23 static
   */
  degree: double;

  /**
   * 提亮的基准饱和度。 取值范围为[0, 20]，超出边界会在实现时自动截断。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @form [since 22]
   * @since 12 dynamic
   * @since 23 static
   */
  saturation: double;

  /**
   * 基于基准饱和度的RGB正向调整参数。 每个number的取值范围为[-20, 20]，超出边界会在实现时自动截断。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @form [since 22]
   * @since 12 dynamic
   * @since 23 static
   */
  positiveCoefficient: [double, double, double];

  /**
   * 基于基准饱和度的RGB负向调整参数。 每个number的取值范围为[-20, 20]，超出边界会在实现时自动截断。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @form [since 22]
   * @since 12 dynamic
   * @since 23 static
   */
  negativeCoefficient: [double, double, double];

  /**
   * 提亮效果的混合比例。 取值范围为[0, 1]，超出边界会在实现时自动截断。
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @form [since 22]
   * @since 12 dynamic
   * @since 23 static
   */
  fraction: double;
}

export default uiEffect;