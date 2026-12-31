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
 * @file Cascading Effect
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
 * This module provides basic capabilities for component effects, including blur, brightening, and more.
 * Effects are categorized into the Filter and VisualEffect classes, and effects of the same class can be cascaded
 * under an instance of that effect class. Using this module, you can quickly implement complex visual effects without
 * needing to master underlying image processing algorithms, reducing development complexity and improving
 * user experience.
 * In actual development, blur can be used for background blurring, and brightening can be used for
 * bright screen display, etc.
 *
 * - [Filter]{@link uiEffect.Filter}: Used to add specified Filter effects to a component.
 * - [VisualEffect]{@link uiEffect.VisualEffect}: Used to add specified VisualEffect effects to a component.
 *
 * > **NOTE**
 * >
 * > The APIs of this module all rely on existing content on the canvas for rendering.
 * > If used in conjunction with APIs that have offscreen capabilities (such as the offscreen mode of [blendMode<sup>11+</sup>]{@link @global:CommonMethod#blendMode(value: BlendMode, type?: BlendApplyType)}), unexpected effects may occur.
 *
 * @syscap SystemCapability.Graphics.Drawing
 * @form [since 22]
 * @since 12 dynamic
 * @since 23 static
 */
declare namespace uiEffect {

  /**
   * Filter effect class, used to apply corresponding effects to specified components.
   * Before calling Filter methods, you need to first create a Filter instance through createFilter.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @since 12 dynamic
   * @since 23 static
   */
  interface Filter {
    /**
     * Adds a pixel stretch effect to the component.
     *
     * @param { Array<double> } stretchSizes - The percentage ratios of edge pixel stretching in the top, bottom,
     *     left, and right directions. The value range is [-1, 1]. A positive value indicates outward stretching,
     *     and the edge pixels of the specified original image ratio are used to fill in the top, bottom, left, and
     *     right directions. A negative value indicates inward shrinking, but the final image size remains unchanged.
     *     Note that the parameters for all four directions must be uniformly non-positive or non-negative,
     *     otherwise the effect will not take effect.
     * @param { TileMode } tileMode - The pixel fill mode for edge pixel stretching.
     * @returns { Filter } - Returns the Filter with the pixel stretch effect attached.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 12 dynamic
     * @since 23 static
     */
    pixelStretch(stretchSizes: Array<double>, tileMode: TileMode): Filter;

    /**
     * Adds a blur effect to the component.
     *
     * @param { double } blurRadius - Blur radius, in px. The value must be greater than or equal to 0.
     *     A larger blur radius results in a stronger blur effect. When the blur radius is 0, there is no blur effect.
     *     If a negative number is passed in, it is automatically corrected to 0.
     * @returns { Filter } - Returns the Filter with the blur effect attached, supporting chained calls
     *     to add other effects.
     * @syscap SystemCapability.Graphics.Drawing
     * @since 12 dynamic
     * @since 23 static
     */
    blur(blurRadius: double): Filter;

    /**
     * Adds a water ripple effect to the component.
     *
     * @param { double } progress - Indicates the ripple progress. The value range is [0, 1].
     *     The closer the progress is to 1, the more fully the ripples are displayed.
     *     Values outside the range will not produce a ripple effect.
     * @param { int } waveCount - The number of waves when the water ripples. The value range is [1, 3].
     *     The wave count must be an integer. If a floating-point number or a value outside the range is provided,
     *     the ripple effect will not appear.
     * @param { double } x - The X-axis position of the center point where the water ripple first appears on the screen.
     *     The screen is normalized, with the top-left corner at (0, 0) and the top-right corner at (1, 0).
     *     A negative value indicates a position to the left of the screen.
     * @param { double } y - The Y-axis position of the center point where the water ripple first appears on the screen.
     *     The screen is normalized, with the top-left corner at (0, 0) and the bottom-left corner at (0, 1).
     *     A negative value indicates a position above the screen.
     * @param { WaterRippleMode } rippleMode - The scene mode of the water ripple.
     * @returns { Filter } - Returns the Filter with the water ripple effect attached.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 12 dynamic
     * @since 23 static
     */
    waterRipple(progress: double, waveCount: int, x: double, y: double, rippleMode: WaterRippleMode): Filter;

    /**
     * Adds a fly-in or fly-out deformation effect to the component.
     * Typical application scenarios include page transition animations, window entry/exit animations,
     * dialog pop-up animations, list item entry/exit animations, etc.
     *
     * @param { double } degree - Indicates the degree of fly-in or fly-out deformation. The value range is [0, 1].
     *     The closer the value is to 1, the more obvious the deformation.
     *     Values outside the range will not produce a deformation effect.
     * @param { FlyMode } flyMode - The scene mode of the fly-in or fly-out effect.
     *     BOTTOM indicates the fly-in or fly-out deformation scene from the bottom of the device.
     *     TOP indicates the fly-in or fly-out deformation scene from the top of the device.
     * @returns { Filter } - Returns the Filter with the fly-in or fly-out deformation effect attached.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 12 dynamic
     * @since 23 static
     */
    flyInFlyOutEffect(degree: double, flyMode: FlyMode): Filter;

    /**
     * Adds a lens distortion effect to the component.
     *
     * @param { double } distortionK - The distortion coefficient, indicating the degree of lens distortion.
     *     The value range is [-1, 1]. Values less than -1 are treated as -1; values greater than 1 are treated as 1.
     *     When the distortion coefficient is less than 0, the effect is barrel distortion; when greater than 0,
     *     the effect is pincushion distortion. The closer the value is to 0, the smaller the distortion;
     *     when the value is 0, there is no distortion effect.
     * @returns { Filter } - Returns the Filter with the lens distortion effect attached.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 13 dynamic
     * @since 23 static
     */
    distort(distortionK: double): Filter;

    /**
     * Adds a radius linear gradient blur effect to the component content.
     *
     * @param { double } radius - Blur radius, in px. A larger blur radius results in a stronger blur effect.
     *     The value range is [0, 128]. When the blur radius is 0, there is no blur effect;
     *     values less than 0 are treated as 0; values greater than 128 are treated as 128.
     * @param { LinearGradientBlurOptions } gradientParam - The linear gradient parameters, including
     *     fractionStops and direction.
     * @returns { Filter } - Returns the Filter with the radius linear gradient blur effect attached.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 19 dynamic
     * @since 23 static
     */
    radiusGradientBlur(radius: double, gradientParam: LinearGradientBlurOptions): Filter;

    /**
     * Adds a Bezier curve deformation effect to the component. This effect achieves precise distortion and
     * shape adjustment of the image by creating closed Bezier curves at the layer boundary.
     * There are four Bezier curve segments, connected head to tail in sequence, with each segment containing
     * one vertex and two tangent points. Typical application scenarios include face deformation effects,
     * card perspective distortion, etc.
     *
     * @param { Array<common2D.Point> } controlPoints - 12 Bezier deformation control points.
     *     The array length must be 12.
     *     Changing the positions of the control points changes the shape of the curves forming the edges,
     *     thereby distorting the image. The control point coordinates use a normalized coordinate system
     *     (default range [0, 1]), and coordinate values can be greater than 1 or less than 0.
     *     If the array length is not 12, the effect will not take effect.
     * @returns { Filter } - Returns the Filter with the Bezier curve deformation effect attached.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    bezierWarp(controlPoints: Array<common2D.Point>): Filter;

    /**
     * Adds a 3D lighting effect to the component content.
     *
     * @param { common2D.Point3d } lightPosition - The position of the light source in the component space.
     *     [-1, -1, 0] is the top-left corner of the component, [1, 1, 0] is the bottom-right corner of the component.
     *     The larger the z-axis component, the farther the light source is from the component plane,
     *     and the larger the illuminated area. The x component range is [-10, 10], the y component range is [-10, 10],
     *     and the z component range is [0, 10]. Values outside the range will be automatically clamped.
     * @param { common2D.Color } lightColor - The color of the light source. The RGBA components range from [0, 1].
     *     Values outside the range will be automatically clamped.
     * @param { double } lightIntensity - The intensity of the light source. The value range is [0, 1].
     *     A larger value indicates a brighter light source. Values outside the range will be automatically clamped.
     * @param { Mask } [displacementMap] - The displacement map parameter. This parameter is not currently effective
     *     and is not recommended to be passed in. Not setting it has no effect on the functionality.
     * @returns { Filter } - Returns the Filter with the content lighting effect attached.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    contentLight(lightPosition: common2D.Point3d, lightColor: common2D.Color, lightIntensity: double,
      displacementMap?: Mask): Filter;

    /**
     * Adds a color gradient effect to the component content.
     *
     * @param { Array<Color> } colors - The color array for multi-color gradient. The array length range is [0, 12],
     *     and each color value must be greater than or equal to 0.
     *     If the array length is 0 or greater than 12, or if the array lengths of colors, positions, and strengths
     *     are not equal, the effect will not take effect.
     * @param { Array<common2D.Point> } positions - The position array, corresponding to the
     *     distribution positions of colors.
     *     The array length range is [0, 12]. If the array length is 0 or greater than 12, or if the array lengths of
     *     colors, positions, and strengths are not equal, the effect will not take effect.
     * @param { Array<double> } strengths - The strength array, corresponding to the diffusion strength of colors.
     *     The array length range is [0, 12], and each strength value must be greater than or equal to 0.
     *     If the array length is 0 or greater than 12, or if the array lengths of colors, positions, and strengths
     *     are not equal, the effect will not take effect.
     * @param { Mask } [alphaMask] - The mask that controls the transparency distribution of the gradient effect.
     *     A Mask instance can be created through Mask creation methods (such as createRippleMask,
     *     createRadialGradientMask, etc.). Pass this parameter when you need to control the transparency distribution
     *     of the color gradient effect (such as local transparency or dynamic transparency effects).
     *     If not set, the transparency of the color gradient effect is entirely determined by the colors parameter.
     * @returns { Filter } - Returns the Filter with the color gradient effect attached.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    colorGradient(colors: Array<Color>, positions: Array<common2D.Point>, strengths: Array<double>,
        alphaMask?: Mask): Filter;

    /**
     * Detects edges of the component content and adds an edge highlight effect.
     * This effect automatically detects the edge contours of the component content and overlays a highlight stroke.
     *
     * @param { double } alpha - Specifies the stroke highlight transparency. A larger value makes
     *     the stroke more obvious.
     *     The value range is [0, 1]. Setting it to 0 results in no stroke; values less than 0 are treated as 0;
     *     values greater than 1 are treated as 1.
     * @param { Color } [color] - Specifies the stroke highlight color. The RGB components range from [0, +∞).
     *     Pass this parameter when you need to customize the stroke highlight color (such as emphasizing
     *     a specific color effect).
     *     If not set, the original color of the component content is used by default. When the color parameter is set,
     *     the alpha in Color does not take effect; only RGB is used.
     * @param { Mask } [mask] - Specifies the stroke highlight intensity mask. A Mask instance can be created through
     *     Mask creation methods (such as createRippleMask, createRadialGradientMask, etc.). Pass this parameter when
     *     you need to control the area of the stroke highlight effect (such as local highlight instead
     *     of global highlight).
     *     If not set, the entire component content has the stroke highlight effect by default.
     * @param { boolean } [bloom] - Specifies whether the stroke has a bloom effect. Set to true
     *     when you need to enhance
     *     the visual effect; set to false when you need a simple stroke effect. The default value
     *     is true (with bloom effect).
     *     For images smaller than 16x16, there is only a stroke effect by default, no bloom effect, and this parameter
     *     has no effect.
     * @returns { Filter } - Returns the Filter with the edge highlight effect attached.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    edgeLight(alpha: double, color?: Color, mask?: Mask, bloom?: boolean): Filter;

    /**
     * Adds a distortion effect to the component content.
     *
     * @param { Mask } displacementMap - The displacement map, used to control the direction and
     *     intensity of distortion.
     *     A Mask instance can be created through Mask creation methods (such as createRippleMask,
     *     createPixelMapMask, etc.). It works together with the factor to determine the degree of distortion.
     * @param { [double, double] } [factor] - Specifies the horizontal and vertical distortion intensity coefficients.
     *     Pass this parameter when you need to control the direction and intensity of distortion
     *     (such as one-way distortion or differential distortion). The larger the absolute value of the coefficient,
     *     the more obvious the distortion. The recommended value range is [-10.0, 10.0].
     *     If not set, the default value is [1.0, 1.0], indicating that both horizontal and vertical directions
     *     apply the default distortion intensity. Setting it to [0.0, 0.0] results in no distortion effect.
     *     The grayscale value of the Mask controls the direction and intensity of distortion, and the factor
     *     multiplied by the Mask grayscale value jointly determines the final distortion degree,
     *     i.e., actual distortion value = Mask grayscale value × factor value.
     * @returns { Filter } - Returns the Filter with the distortion effect attached.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    displacementDistort(displacementMap: Mask, factor?: [double, double]): Filter;

    /**
     * Adds a dispersion effect controlled by a displacement map to the component content, simulating the
     * dispersion phenomenon when light passes through a prism. Typical application scenarios include
     * colorful effects, prism refraction simulation, etc.
     *
     * @param { Mask } dispersionMap - The displacement map, used to control the intensity, direction, and transparency
     *     of dispersion. It is recommended to use a PixelMapMask-type displacement map, which allows fine-grained
     *     control over the dispersion area and intensity through custom image textures.
     *     A Mask instance can be created through the createPixelMapMask method.
     * @param { double } alpha - The overall transparency of the dispersion effect. A smaller transparency value results
     *     in a more transparent effect. The value range is [0, 1.0]. Setting it to 0 results in no dispersion effect;
     *     values less than 0 are treated as 0; values greater than 1.0 are treated as 1.0.
     * @param { [double, double] } [rFactor] - The basic offset of the R channel in the X/Y direction.
     *     Pass this parameter when you need to customize the dispersion intensity and direction of the red channel.
     *     A larger offset results in a more obvious red dispersion effect. If not passed, the default
     *     value is [0.0, 0.0],
     *     meaning no R channel dispersion offset. The value range for each direction is [-1.0, 1.0],
     *     and values outside the range will be automatically clamped.
     * @param { [double, double] } [gFactor] - The basic offset of the G channel in the X/Y direction.
     *     Pass this parameter when you need to customize the dispersion intensity and direction of the green channel.
     *     If not passed, the default value is [0.0, 0.0], meaning no G channel dispersion offset.
     *     The value range is the same as rFactor, [-1.0, 1.0], and values outside the range will
     *     be automatically clamped.
     * @param { [double, double] } [bFactor] - The basic offset of the B channel in the X/Y direction.
     *     Pass this parameter when you need to customize the dispersion intensity and direction of the blue channel.
     *     If not passed, the default value is [0.0, 0.0], meaning no B channel dispersion offset.
     *     The value range is the same as rFactor, [-1.0, 1.0], and values outside the range will
     *     be automatically clamped.
     * @returns { Filter } - Returns the Filter with the dispersion effect controlled by the displacement map attached.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    maskDispersion(dispersionMap: Mask, alpha: double, rFactor?: [double, double], gFactor?: [double, double],
      bFactor?: [double, double]): Filter;

    /**
     * Adds an HDR (High Dynamic Range) brightening effect to the component content.
     * Nesting is not recommended, as forced nesting may cause overexposure.
     *
     * The brightening effect requires the HDR rendering pipeline to be enabled to take effect.
     * In some scenarios, HDR cannot be enabled even if an attempt is made to trigger the HDR rendering pipeline,
     * for example, when the device hardware specifications do not support HDR.
     *
     * The maximum supported brightness boost multiple is calculated as the device's current maximum brightness
     * divided by its SDR reference white luminance.
     *
     * > **NOTE**
     * >
     * > Using the HDR brightening effect incurs certain performance and power consumption overhead.
     * > It is recommended to use it in scenarios where HDR images or videos already exist.
     *
     * @permission ohos.permission.HDR_BRIGHTNESS [since 24]
     * @param { double } ratio - Brightening ratio. The value range is [1.0, the maximum brightening ratio supported by
     *     the current device]. Values less than 1.0 are treated as 1.0; a value equal to 1.0 means no processing;
     *     values greater than 1.0 attempt to trigger the HDR rendering pipeline;
     *     values exceeding the maximum ratio are treated as the maximum ratio.
     * @returns { Filter } - Returns the Filter with the HDR brightening effect attached,
     *     supporting chained calls to add other effects.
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
     * Provides a Mask-based gradient blur effect for the component content.
     *
     * @param { double } radius - Maximum blur radius, in px. A larger value results in a stronger blur effect.
     *     The value range is [0, 128]. When the blur radius is 0, there is no blur effect;
     *     values less than 0 are treated as 0; values greater than 128 are treated as 128.
     * @param { Mask } radiusMap - The Mask object representing the degree of blurring.
     *     The grayscale value of the Mask represents the degree of blurring at the corresponding position;
     *     a larger grayscale value indicates more blurring.
     * @returns { Filter } - Returns the Filter with the current effect attached.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    variableRadiusBlur(radius: double, radiusMap: Mask): Filter;

    /**
     * Provides a Mask-based and directional light lighting effect for the component content.
     * Directional light illuminates the component plane from a uniform direction, with all light rays in the same
     * direction, not attenuating with distance, and the light intensity is evenly distributed across the component,
     * suitable for simulating distant light sources such as sunlight. Unlike the point light source of contentLight,
     * directional light does not need to specify the specific position of the light source.
     * Through the Mask, you can control lighting details, and through the factor, you can combine height maps
     * to enhance the relief effect.
     *
     * @param { common2D.Point3d } direction - The direction of the incident light, represented by three-dimensional
     *     coordinates indicating the direction of the light rays.
     * @param { Color } color - The light color.
     * @param { double } intensity - The light intensity. The value range is [0, +∞).
     *     A larger value indicates a brighter
     *     light source.
     * @param { Mask } [mask] - The displacement map, used to describe the three-dimensional details of the
     *     two-dimensional image surface. A Mask instance can be created through Mask creation methods
     *     (such as createRippleMask, createRadialGradientMask, etc.). Pass this parameter when you need to enhance
     *     local details and lighting reflection effects (such as relief, bump textures).
     *     Implemented through normal maps
     *     or height maps; if a height map is input, it needs to be used with the factor parameter.
     *     If not set, the default is empty, resulting in a global flat lighting effect without details.
     * @param { double } [factor] - The sampling scale coefficient. Pass this parameter when using a height map as the
     *     mask and needing to control the height scaling. If not set, the mask is sampled directly as a normal map;
     *     if a value is set, the mask is sampled as a height map, and the actual height value is the product of
     *     the mask sampling value and the factor.
     * @returns { Filter } - Returns the Filter with the lighting effect controlled by the displacement map attached.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    directionLight(direction: common2D.Point3d, color: Color, intensity: double, mask?: Mask, factor?: double): Filter;

    /**
     * Provides a Mask-based transition effect for the component content, which can be used for
     * page transition animations, scene transition effects, etc.
     *
     * It is not recommended to use this effect during screen size changes, such as screen rotation,
     * foldable screen opening/closing, etc.
     *
     * @param { Mask } alphaMask - Specifies the area of the transition effect through a mask.
     *     A Mask instance can be created through Mask creation methods (such as createRippleMask,
     *     createRadialGradientMask, etc.). The grayscale value of the Mask determines the degree of the
     *     transition effect; a larger grayscale value results in a more obvious transition effect in that area.
     * @param { double } [factor] - The transition coefficient. Pass this parameter when you need to control the
     *     transition progress (such as during animation or dynamic adjustment). A larger value makes the image
     *     closer to the post-transition page. If not set, the default value is 1.0 (transition completed state).
     *     The value range is [0.0, 1.0], and values outside the range will be automatically clamped to [0.0, 1.0].
     * @param { boolean } [inverse] - Whether to enable reverse transition. Set to true when you need a reverse
     *     transition effect (such as transitioning from the back page to the front page); set to false when you
     *     need a forward transition effect (such as transitioning from the front page to the back page).
     *     The default value is false (forward transition).
     * @returns { Filter } - Returns the Filter with the transition effect attached.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    maskTransition(alphaMask: Mask, factor?: double, inverse?: boolean): Filter;

    /**
     * Applies a heat distortion effect to the image, simulating the visual distortion caused by hot air flow.
     *
     * @param { HeatDistortionEffectParam } param - The heat distortion effect parameters.
     * @returns { Filter } - Returns the Filter with the heat distortion effect attached.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    heatDistortion(param: HeatDistortionEffectParam): Filter;

    /**
     * Applies a blur bubbles rise effect to the image, simulating a dreamy, bubbly distortion
     * similar to rising bubbles in liquid.
     *
     * @param { BlurBubblesRiseEffectParam } param - The blur bubbles rise effect parameters.
     * @returns { Filter } - Returns the Filter with the blur bubbles rise effect attached.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    blurBubblesRise(param: BlurBubblesRiseEffectParam): Filter;

    /**
     * Applies a soft halo bloom effect to the image, creating a gentle glow around bright areas.
     *
     * > **NOTE**
     * >
     * > It is recommended to use as a foreground filter.
     *
     * @param { Color } tintColor - Specifies the color tint applied to the halo bloom.
     *     The value is unrestricted, with a recommended range of [0, 1). The alpha channel has no effect.
     *     Values below 0 or greater than or equal to 1 have no meaningful effect.
     *     When all red, green, and blue are set to 0, no tint is applied and the halo bloom retains its original color.
     * @param { double } bloomFactor - Controls the brightness of the halo bloom.
     *     The value is unrestricted, with a recommended range of [0, 10].
     *     When set to 0, the halo bloom produces no visible effect.
     * @param { double } glowExposure - Controls how far the halo bloom spreads.
     *     The value is unrestricted, with a recommended range of [0, 10].
     *     When set to 0, the halo bloom produces no visible effect.
     * @returns { Filter } - Returns the Filter with the halo bloom effect attached.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    haloBloom(tintColor: Color, bloomFactor: double, glowExposure: double): Filter;

    /**
     * Applies a spin blur effect to the image, creating rotational motion trails around a specified center.
     *
     * > **NOTE**
     * >
     * > It is recommended to use as a foreground filter.
     *
     * @param { common2D.Point } center - Specifies the blur center in normalized coordinates.
     *     [0, 0] represents the top-left corner, [0.5, 0.5] the center, and [1, 1] the bottom-right corner.
     * @param { double } angle - Specifies the angular range of the spin blur in radians.
     *     The value is unrestricted, with a recommended range of [-2π, 2π].
     *     Positive values rotate clockwise, while negative values rotate counterclockwise.
     * @param { int } samples - Specifies the number of samples used for the spin blur.
     *     The value is clamped to the range [0, 128].
     *     Higher values produce smoother results but increase processing cost; 32 is usually sufficient.
     * @returns { Filter } - Returns the Filter with the spin blur effect attached.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    spinBlur(center: common2D.Point, angle: double, samples: int): Filter;

    /**
     * Maps the brightness distribution of an image to a specified color gradient
     * effect based on the input color array and corresponding brightness anchor positions.
     * The color mapping is cyclic; for example, given 5 colors sorted by brightness
     * anchor position in ascending order, the color mapping sequence is the 1st, 2nd,
     * 3rd, 4th, 5th, and then cycles back to the 1st.
     *
     * > **NOTE**
     * >
     * > It is recommended to use as a foreground filter.
     *
     * @param { Array<Color> } colors - The color array to apply. Each component value
     *     of each color (including alpha) participates in the mapping, and must be
     *     greater than or equal to 0.0, with a recommended range of [0.0, 1.0].
     *     When the value is less than 0.0, no effect is applied; when the value is greater than 1.0, 1.0 is used.
     *     The array length ranges from 1 to 5. When the array length is less than 1, no effect is applied;
     *     when the array length is 1, a solid color effect is applied;
     *     when the array length is greater than 5, the effect only applies the first 5 colors.
     * @param { Array<double> } positions - The brightness anchor position corresponding to each color.
     *     A smaller brightness value corresponds to a darker area in the image,
     *     where 0.0 represents the darkest (black) and 1.0 represents the brightest (white).
     *     The value range is [0.0, 1.0], and values outside the range are clamped to the boundary values.
     *     The array length must match the length of the colors array; if they do not match, no effect is applied.
     * @returns { Filter } - Returns the Filter with the color brightness mapping effect attached.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    mapColorByBrightness(colors: Array<Color>, positions: Array<double>): Filter;

    /**
     * Adds an emboss effect to the component content. This effect extracts the edges of non-transparent
     * areas in the content to generate a transparent outline that presents the emboss reflection, and
     * simulates multiple light effects including refraction, edge lighting, darkening, spot light, and
     * directional light. It supports adjusting the outline width and the multiple light effect parameters.
     *
     * > **NOTE**
     * >
     * > It is recommended to use this filter as a material filter or background filter.
     * >
     * > The input content should be a cutout image containing only a single subject with a clear contour,
     * > where the subject area is fully opaque and the background area is fully transparent. Input content
     * > that does not meet this standard may produce abnormal effects.
     * >
     * > The pixel format of the input PixelMap should be RGBA_8888, BGRA_8888, RGBA_F16, or RGBA_1010102;
     * > pixel formats that do not meet this standard may cause abnormal output.
     *
     * @param { image.PixelMap } picture - The image used to determine the range where the effect
     *     is applied. In the image, the subject area is opaque and other areas are transparent.
     * @param { double } outlineWidth - Outline width, in px. The subject extends outward with a transparent
     *     outline of the width specified by outlineWidth, which is automatically truncated beyond the image
     *     range. Value range: [0.0, +∞).
     * @param { EmbossParam } embossParam - Parameters of the multiple light effects of the emboss
     *     effect, including refraction, edge lighting, darkening, spot light, and directional light.
     * @returns { Filter } - Returns the Filter with the emboss effect attached.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    emboss(picture: image.PixelMap, outlineWidth: double, embossParam: EmbossParam): Filter;
  }

  /**
   * Pixel fill mode enumeration.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @since 12 dynamic
   * @since 23 static
   */
  enum TileMode {
    /**
     * Clamp mode.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 12 dynamic
     * @since 23 static
     */
    CLAMP = 0,

    /**
     * Repeat mode.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 12 dynamic
     * @since 23 static
     */
    REPEAT = 1,

    /**
     * Mirror mode.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 12 dynamic
     * @since 23 static
     */
    MIRROR = 2,

    /**
     * Decal mode.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 12 dynamic
     * @since 23 static
     */
    DECAL = 3,
  }

  /**
   * Water ripple scene mode enumeration.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @since 12 dynamic
   * @since 23 static
   */
  enum WaterRippleMode {
    /**
     * Phone tapping 2in1 device (receiving end).
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 12 dynamic
     * @since 23 static
     */
    SMALL2MEDIUM_RECV = 0,

    /**
     * Phone tapping 2in1 device (sending end).
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 12 dynamic
     * @since 23 static
     */
    SMALL2MEDIUM_SEND = 1,

    /**
     * Phone tapping phone.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 12 dynamic
     * @since 23 static
     */
    SMALL2SMALL = 2,

    /**
     * 2in1 device sharing with other devices (keyboard and mouse sharing scenario).
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 17 dynamic
     * @since 23 static
     */
    MINI_RECV = 3,
  }

  /**
   * Fly-in or fly-out deformation scene mode enumeration.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @since 12 dynamic
   * @since 23 static
   */
  enum FlyMode {

    /**
     * Fly-in or fly-out deformation from the bottom.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 12 dynamic
     * @since 23 static
     */
    BOTTOM = 0,

    /**
     * Fly-in or fly-out deformation from the top.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 12 dynamic
     * @since 23 static
     */
    TOP = 1,
  }

  /**
   * VisualEffect class, used to apply background color blending, border lighting, color gradient, and other
   * effects to a component. Before calling VisualEffect methods, you need to first create a VisualEffect instance
   * through createEffect.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @form [since 22]
   * @since 12 dynamic
   * @since 23 static
   */
  interface VisualEffect {

    /**
     * A blender for changing the background color of the component. Currently, only the brightness
     * blender is supported.
     *
     * @param { BrightnessBlender } blender - The blender for blending the background color.
     * @returns { VisualEffect } - Returns the VisualEffect with the background color change effect attached.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @form [since 22]
     * @since 12 dynamic
     * @since 23 static
     */
    backgroundColorBlender(blender: BrightnessBlender): VisualEffect;

    /**
     * Adds a 3D lighting effect to the border of a rounded rectangle component.
     *
     * @param { common2D.Point3d } lightPosition - The 3D position of the light source in the component space.
     *     [-1, -1, 0] is the top-left corner of the component, [1, 1, 0] is the bottom-right corner of the component.
     *     The larger the z-axis component, the farther the light source is from the component plane,
     *     and the larger the illuminated area. The x component range is [-10, 10], the y component range is [-10, 10],
     *     and the z component range is [0, 10]. Values outside the range will be automatically clamped.
     * @param { common2D.Color } lightColor - The color of the light source. Each component range is [0, 1].
     *     Values outside the range will be automatically clamped.
     * @param { double } lightIntensity - The intensity of the light source. The value range is [0, 1].
     *     A larger value indicates a brighter light source. Values outside the range will be automatically clamped.
     * @param { double } borderWidth - The illuminated width of the component border. The value range is [0.0, 30.0].
     *     Values outside the range will be automatically clamped. Setting it to 0.0 results in no lighting effect
     *     on the component border; a larger value results in a wider illuminated area.
     * @returns { VisualEffect } - Returns the VisualEffect with the border lighting effect attached.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    borderLight(lightPosition: common2D.Point3d, lightColor: common2D.Color, lightIntensity: double,
      borderWidth: double): VisualEffect;

    /**
     * Adds a color gradient effect to the component.
     *
     * @param { Array<Color> } colors - The color array for multi-color gradient. The array length range is [0, 12],
     *     and each color value must be greater than or equal to 0.
     *     If the array length is 0 or greater than 12, or if the array lengths of colors, positions, and strengths
     *     are not equal, there will be no color gradient effect.
     * @param { Array<common2D.Point> } positions - The position array, corresponding to the positions of colors.
     *     The array length range is [0, 12]. If the array length is 0 or greater than 12, or if the array lengths of
     *     colors, positions, and strengths are not equal, there will be no color gradient effect.
     * @param { Array<double> } strengths - The strength array, corresponding to the intensity of colors.
     *     The array length range is [0, 12], and each strength value must be greater than or equal to 0.
     *     If the array length is 0 or greater than 12, or if the array lengths of colors, positions, and
     *     strengths are not equal, there will be no color gradient effect.
     * @param { Mask } [alphaMask] - The alpha mask corresponding to the colors. A Mask instance can be created through
     *     Mask creation methods (such as createRippleMask, createRadialGradientMask, etc.). Pass this parameter when
     *     you need to control the transparency distribution of the color gradient effect (such as local transparency
     *     or dynamic transparency effects). If not set, the transparency of the color gradient effect is entirely
     *     determined by the colors parameter.
     * @returns { VisualEffect } - Returns the VisualEffect with the color gradient effect attached.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    colorGradient(colors: Array<Color>, positions: Array<common2D.Point>, strengths: Array<double>,
      alphaMask?: Mask): VisualEffect;

    /**
     * Adds a material effect to the component. The material effect simulates the optical properties
     * (refraction, reflection) and dynamic perturbation effects of physical materials to achieve visual
     * representations of glass, metal, and other materials. It can be used for scenarios such as glass-textured UI,
     * fluid material animation, frosted glass effects, etc.
     *
     * @param { LiquidMaterialEffectParam } param - The material-related variables used to control the material display,
     *     including the material switch, refraction coefficient, reflection coefficient, and perturbation coefficient.
     * @param { Mask } useEffectMask - Declares whether to use blur caching. A Mask instance created with
     *     createUseEffectMask(true) uses blur caching, suitable for scenarios that need to reuse blur results
     *     to improve performance; a Mask instance created with createUseEffectMask(false) does not use blur caching,
     *     suitable for scenarios where blur effects change frequently.
     * @param { Mask } [distortMask] - The perturbation texture required for the material perturbation effect.
     *     The image texture of the Mask instance created from a pixelMap determines the pattern and direction
     *     of the perturbation effect. A Mask instance can be created through the createPixelMapMask method.
     *     When the material's perturbation coefficient (distortFactor) is not 0, this parameter must be set;
     *     otherwise, there will be no perturbation effect. When the perturbation coefficient is 0 or this parameter
     *     is not set, there is no perturbation effect. The default is not set.
     * @param { BrightnessParam } [brightnessParam] - Adds a brightening effect to the material.
     *     Pass this parameter when you need to enhance the visual brightness of the material
     *     (such as highlight display, glow effects). If not set, no brightening effect is added by default,
     *     and the material maintains its original brightness.
     * @returns { VisualEffect } - Returns the VisualEffect with the material effect attached.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    liquidMaterial(param : LiquidMaterialEffectParam, useEffectMask: Mask, distortMask?: Mask,
      brightnessParam?: BrightnessParam): VisualEffect;

    /**
     * Adds a nonlinear deformation effect to the component. Typical application scenarios include
     * page collapse animations, window close effects, card flip animations, scene transition effects, etc.
     *
     * NOTE
     * 1. This visual effect supports drawing outside the bounds of the control,
     *    but it is still subject to the clipping (Clip) of the parent control.
     * 2. Because it contains a foreground Filter, some visual effects of the component itself and its child components
     *    (e.g., BrightnessBlender or systemMaterial) are incompatible when not used in combination
     *    with the EffectComponent.
     * 3. It supports distorting the system material, but when used in combination with the EffectComponent,
     *    it will cause the background of the system material to be distorted.
     * 4. When calling distortionCollapse, an offscreen canvas equal in size to the deformed area will be created.
     *    The content of the current component (including child components) is then drawn onto this offscreen canvas,
     *    and the existing content on the canvas is drawn with deformation.
     * 5. When using this implementation without combining with the EffectComponent, interfaces that require screen
     *    capture, such as systemMaterial, backgroundEffect, brightness, and blur, will not be able to capture
     *    the correct screen.
     *
     * @param { DistortionParam } distortionParam - The parameters of the nonlinear deformation effect.
     * @returns { VisualEffect } - Returns the VisualEffect with the nonlinear deformation effect attached.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    distortionCollapse(distortionParam: DistortionParam): VisualEffect;

    /**
     * Adds a glass marble effect to the component. The glass marble effect composites a glass sphere with material
     * parameters and an optional content layer to produce a realistic glass-like visual with refraction,
     * dispersion, halo, shadow, and glow.
     *
     * > **NOTE**
     * >
     * > It is applied to the background layer of the component.
     *
     * @param { GlassMarbleMaterialParam } material - The material parameters controlling background color, opacity,
     *     reflection map, shadow, caustic, and shape scaling.
     * @param { GlassMarbleSphereParam | Mask } marbleShell - Required shape parameter; it can be either sphere
     *     geometry parameters (center and radius) or a prebuilt resource map mask.
     * @param { GlassMarbleContentParam } [content] - Optional content parameters including a content mask,
     *     tint color, scaling, saturation, and chromatic dispersion of the blended content.
     * @returns { VisualEffect } - Returns the VisualEffect with the glass marble effect attached.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    glassMarbleEffect(material: GlassMarbleMaterialParam, marbleShell: GlassMarbleSphereParam | Mask,
      content?: GlassMarbleContentParam): VisualEffect;

    /**
     * Adds an iridescence effect to the component content. This effect generates spectrum stripes on the
     * component content based on the spectrum parameters. It supports adjusting the outline width, spectrum
     * stripe density, spectrum direction, flow progress, and shadow configuration.
     *
     * > **NOTE**
     * >
     * > It is applied to the background layer of the component.
     * >
     * > The input content should be a cutout image containing only a single subject with a clear contour,
     * > where the subject area is fully opaque and the background area is fully transparent. Input content
     * > that does not meet this standard may produce abnormal effects.
     * >
     * > The pixel format of the input PixelMap should be RGBA_8888, BGRA_8888, RGBA_F16, or RGBA_1010102;
     * > pixel formats that do not meet this standard may cause abnormal output.
     *
     * @param { image.PixelMap } picture - The image used to determine the range where the effect
     *     is applied. In the image, the subject area is opaque and other areas are transparent.
     * @param { IridescenceParam } iridescenceParam - Spectrum-related parameters, used to set the spectrum
     *     stripe density, spectrum direction, and progress.
     * @param { double } [outlineWidth] - Optional. Outline width, in px. The subject extends outward with a
     *     white edge of the width specified by outlineWidth, which is automatically truncated beyond the
     *     image range. Value range: [0.0, +∞). Default value: 0.0.
     * @param { ShadowOptions } [shadowOptions] - Optional. Shadow configuration parameters. When not
     *     specified, the default shadow configuration is used.
     * @returns { VisualEffect } - Returns the VisualEffect with the iridescence effect attached.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    iridescence(picture: image.PixelMap, iridescenceParam: IridescenceParam, outlineWidth?: double,
      shadowOptions?: ShadowOptions): VisualEffect;
  }

  /**
   * Detailed description of the material brightness parameters.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @since 22 dynamic
   * @since 23 static
   */
  interface BrightnessParam {

    /**
     * Linear coefficient for grayscale adjustment. The value range is [-1, 1]. Values less than -1 are treated as -1;
     * values greater than 1 are treated as 1. A larger value results in a stronger grayscale adjustment effect.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    rate : double;

    /**
     * Grayscale adjustment ratio. The value range is [-1, 1]. Values less than -1 are treated as -1;
     * values greater than 1 are treated as 1. A larger value results in a stronger grayscale adjustment effect.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    lightUpDegree : double;

    /**
     * Third-order coefficient for grayscale adjustment. The value range is [-1, 1]. Values less than -1 are treated
     * as -1; values greater than 1 are treated as 1. A larger value results in a stronger grayscale adjustment effect.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    cubicCoeff : double;

    /**
     * Second-order coefficient for grayscale adjustment. The value range is [-1, 1]. Values less than -1 are treated
     * as -1; values greater than 1 are treated as 1. A larger value results in a stronger grayscale adjustment effect.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    quadCoeff : double;

    /**
     * Base saturation for brightness. The value range is [0, 1]. Values less than 0 are treated as 0;
     * values greater than 1 are treated as 1. A larger value indicates a higher base saturation.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    saturation : double;

    /**
     * Positive adjustment coefficients based on the base saturation. The value range for each number is [-1, 1].
     * Values less than -1 are treated as -1; values greater than 1 are treated as 1.
     * A larger value indicates higher saturation.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    posRgb : [double, double, double];

    /**
     * Negative adjustment coefficients based on the base saturation. The value range for each number is [-1, 1].
     * Values less than -1 are treated as -1; values greater than 1 are treated as 1.
     * A larger value indicates lower saturation.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    negRgb : [double, double, double];

    /**
     * Blending ratio for the brightness effect. The value range is [0, 1]. Values less than 0 are treated as 0;
     * values greater than 1 are treated as 1. A larger value indicates a weaker brightness effect.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    fraction : double;
  }

  /**
   * The parameters of heat distortion effect.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamiconly
   */
  interface HeatDistortionEffectParam {

    /**
     * The intensity of the heat distortion.
     * The value range is [0, 1], and values outside the range will be clamped during implementation.
     * 0 means no distortion, and 1 represents the maximum distortion level.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    intensity: double;

    /**
     * The noise scale of the heat distortion, controlling the fineness of the noise texture.
     * The value range is [0.1, 5.0], and values outside the range will be clamped during implementation.
     * A larger value results in a finer noise texture.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    noiseScale: double;

    /**
     * The rise weight of the heat distortion, controlling the rising speed of bubbles.
     * The value range is [0, 1], and values outside the range will be clamped during implementation.
     * A larger value results in more obvious upward movement.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    riseWeight: double;

    /**
     * The animation progress of the heat distortion.
     * The value range is [0, 1], and values outside the range will be clamped during implementation.
     * 0 corresponds to the start of the animation, and 1 corresponds to the end of the animation.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    progress: double;
  }

  /**
   * The parameters of blur bubbles rise effect.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamiconly
   */
  interface BlurBubblesRiseEffectParam {

    /**
     * The Gaussian blur intensity of the blur bubbles rise effect.
     * The value range is [0, 1], and values outside the range will be clamped during implementation.
     * 0 means no blur, and 1 represents the maximum blur level.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    blurIntensity: double;

    /**
     * The mixing strength between the original and blurred images.
     * The value range is [0, 1], and values outside the range will be clamped during implementation.
     * 0 corresponds to the original image, and 1 corresponds to the blurred image.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    mixStrength: double;

    /**
     * The animation progress of the blur bubbles rise effect.
     * The value range is [0, 1], and values outside the range will be clamped during implementation.
     * 0 corresponds to the start of the animation, and 1 corresponds to the end of the animation.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    progress: double;

    /**
     * The mask image for the blur bubbles rise effect, controlling the blur bubbles area.
     * The masked area has a blur effect, while the unmasked area has no blur effect.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    maskImage: image.PixelMap;
  }

  /**
   * Material effect parameters, used to control the display properties of the material such as
   * refraction, reflection, perturbation, and overlay color.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @since 22 dynamic
   * @since 23 static
   */
  interface LiquidMaterialEffectParam {

    /**
     * Whether to enable the material effect. true means enabled, false means disabled.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    enable : boolean;

    /**
     * The perturbation effect progress. The value range is [0, 1]. Values less than 0 are treated as 0;
     * values greater than 1 are treated as 1. 0 indicates the start of perturbation, and 1 indicates the end.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    distortProgress : double;

    /**
     * The perturbation effect coefficient. The value must be greater than or equal to 0.
     * Values less than 0 indicate no perturbation effect.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    distortFactor : double;

    /**
     * The ripple effect progress. The value must be greater than or equal to 0.
     * Values less than 0 indicate no ripple effect.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    rippleProgress : double;

    /**
     * The positions where the ripple effect is applied. Pass this parameter when you need to trigger ripple effects
     * at multiple specified positions simultaneously. If not passed, there are no ripple positions by default,
     * and the ripple effect will not take effect. Each position in the array contains x and y dimensions,
     * using normalized coordinates where [0, 0] represents the top-left corner and [1, 1] represents
     * the bottom-right corner. A maximum of 10 position coordinates are supported; exceeding this will
     * make the entire parameter invalid.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    ripplePosition?: Array<[double, double]>;

    /**
     * The refraction coefficient. The value range is [0, 10]. Values less than 0 are treated as 0;
     * values greater than 10 are treated as 10. A value of 0 means no refraction effect;
     * a larger value indicates stronger refraction.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    refractionFactor : double;

    /**
     * The reflection coefficient. The value range is [0, 10]. Values less than 0 are treated as 0;
     * values greater than 10 are treated as 10. A value of 0 means no reflection effect;
     * a larger value indicates stronger reflection.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    reflectionFactor : double;

    /**
     * The material coefficient. The value range is [0, 1]. Values less than 0 are treated as 0;
     * values greater than 1 are treated as 1. A value of 0 means no material effect and the overlay color
     * is used for filling; a larger value indicates a more obvious material effect.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    materialFactor : double;

    /**
     * The overlay color of the material, where the four variables correspond to RGBA respectively.
     * The value range for each is [0, 1]. Values less than 0 are treated as 0; values greater than 1 are treated as 1.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    tintColor : [double, double, double, double];
  }

  /**
   * WarpedRingParam specifies the ring's radius, width, variation, rotation, 3D orientation and noise evolution.
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 26.0.1 dynamic&static
   */
  interface WarpedRingParam {

    /**
     * Defines the ring radius, measured from the ring's center to the midpoint of its thickness.
     * The value is unrestricted, with a recommended range of [0, 1]. Values below 0 have no meaningful effect.
     * When set to 1, the ring's diameter equals the minimum of the component's width and height.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    radius: double;

    /**
     * Defines half the ring's thickness, measured from the centerline to either edge.
     * The value is unrestricted, with a recommended range of [0, 0.5]. Values below 0 have no meaningful effect.
     * When adjusting the effect, a step size of 0.01 is recommended for better results.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    baseHalfWidth: double;

    /**
     * Defines the amount of variation along the ring's circumference.
     * The value is unrestricted, with a recommended range of [0, 1]. Values below 0 have no meaningful effect.
     * Values closer to 0 produce a more circular ring.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    widthVariation: double;

    /**
     * Defines the angle by which the ring is rotated around its center.
     * The value is unrestricted, with a recommended range of [-2π, 2π].
     * Positive values rotate clockwise, while negative values rotate counterclockwise.
     * When animated together with noiseEvolution, it makes the noise flow along the ring’s circumference.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    rotateAngle: double;

    /**
     * Defines the progress of the ring's 3D orientation cycle.
     * The input value is reduced modulo 1 to the range [0, 1).
     * A value of 0 represents the original position, while 1 represents the position after one full rotation.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    rotate3DProgress: double;

    /**
     * Defines the evolution of the noise pattern over time.
     * The value is unrestricted, animate this value continuously to produce dynamic noise.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    noiseEvolution: double;
  }

  /**
   * Material parameters for the glass marble. Controls material properties (background color,
   * opacity, reflection map, shadow, caustic) and shape scaling.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 26.0.1 dynamic&static
   */
  interface GlassMarbleMaterialParam {
    /**
     * Average background color. The alpha channel is not used.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    averageBgColor: Color;

    /**
     * Overall opacity of the glass effect.
     * The value range is [0, 1]; a value of 0 is fully transparent, 1 is fully opaque.
     * Out-of-range values will be clamped internally.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    opacity: double;

    /**
     * Vertical offset of the shadow, normalized to the shape radius.
     * The value range is [-1, 1]; out-of-range values will be clamped internally.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    shadowOffset: double;

    /**
     * Radius of the shadow, normalized to the shape radius.
     * The value range is [0, 1]; out-of-range values will be clamped internally.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    shadowRadius: double;

    /**
     * Edge softness of the shadow.
     * The value range is [0, 1]; a value of 0 produces a hard edge, and 1 produces a fully soft edge.
     * Out-of-range values will be clamped internally.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    shadowEdgeSoftness: double;

    /**
     * Overall opacity of the shadow.
     * The value range is [0, 1]; out-of-range values will be clamped internally.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    shadowOpacity: double;

    /**
     * Vertical offset of the caustic (focused light), normalized to the shape radius.
     * The value range is [-1, 1]; out-of-range values will be clamped internally.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    causticOffset: double;

    /**
     * Radius of the caustic (focused light), normalized to the shape radius.
     * The value range is [0, 1]; out-of-range values will be clamped internally.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    causticRadius: double;

    /**
     * Edge softness of the caustic (focused light).
     * The value range is [0, 1]; a value of 0 produces a hard edge, and 1 produces a fully soft edge.
     * Out-of-range values will be clamped internally.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    causticEdgeSoftness: double;

    /**
     * Overall opacity of the caustic (focused light).
     * The value range is [0, 1]; out-of-range values will be clamped internally.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    causticOpacity: double;

    /**
     * Scaling factor applied to the glass shape.
     * The value range is [0, 1]; out-of-range values will be clamped internally.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    shapeScale: double;

    /**
     * Reflection map used for environment reflections on the glass surface.
     * Created through the image module as a PixelMap instance.
     * If not set, the default is undefined, and no reflection is applied.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    reflectionMap?: image.PixelMap;
  }

  /**
   * Content parameters for the glass marble. Controls how the content mask is blended inside
   * the glass shape, including the content mask itself, tint color, scaling, saturation,
   * and chromatic dispersion.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 26.0.1 dynamic&static
   */
  interface GlassMarbleContentParam {
    /**
     * Content mask to blend additional content inside the glass shape.
     * When provided, the content mask is sampled and composited with the glass material.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    contentMask: Mask;

    /**
     * Tint color applied to the content blended inside the glass shape.
     * The alpha channel is used as the mix coefficient between the original content color and
     * the tint color.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    contentTintColor: Color;

    /**
     * Scaling factor applied to the content blended inside the glass shape.
     * The value range is [0, 1]; out-of-range values will be clamped internally.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    contentScale: double;
 
    /**
     * Saturation of the content blended inside the glass shape.
     * The value range is [0, 1]; out-of-range values will be clamped internally.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    contentSaturation: double;
 
    /**
     * Chromatic dispersion of the content blended inside the glass shape.
     * Controls the color separation at the content edges.
     * The value range is [0, 1]; out-of-range values will be clamped internally.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    contentDispersion: double;
  }

  /**
   * Sphere shape parameters for the glass marble. Defines the geometry of the glass shape
   * through a center position and a radius, all in normalized coordinates relative to the
   * component bounds.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 26.0.1 dynamic&static
   */
  interface GlassMarbleSphereParam {
    /**
     * Normalized center position of the sphere shape.
     * [0, 0] represents the top-left corner and [1, 1] represents the bottom-right corner
     * of the component bounds. Values outside [0, 1] will be clamped internally.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    center: [double, double];

    /**
     * Normalized radius of the sphere shape.
     * The value range is [0, 1]; out-of-range values will be clamped internally.
     * A value of 1 means the sphere diameter equals the minimum of the component's width and height.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    radius: double;
  }

  /**
   * Multiple light effect parameters of the emboss effect.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  interface EmbossParam {
    /**
     * Refraction rate, used to control the offset distance of refraction sampling.
     * Value range: [0.0, 10.0]; values outside the value range are clamped to the boundary value. 0.0
     * indicates no refraction effect, and 10.0 indicates the maximum refraction offset.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    refractionRate: double;

    /**
     * Brightness coefficient of the directional light (contour light), whose diffuse reflection result is
     * also used to control the edge light intensity.
     * Value range: [0.0, 2.0]; values outside the value range are clamped to the boundary value. 0.0
     * indicates the directional light effect disappears, and 2.0 indicates the maximum directional
     * light brightness.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    dirIntensity: double;

    /**
     * Width of the edge light band away from the image subject edge, in px. The edge light band is drawn
     * within the range of [outlineWidth - edgeLightWidth, outlineWidth], measured outward from the image
     * subject edge. Value range: [0.0, outlineWidth].
     * Values outside the value range are clamped to the boundary value. 0.0 indicates no edge light band.
     * When the value is outlineWidth, the edge light band width equals the outline width and covers the
     * entire outline.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    edgeLightWidth: double;

    /**
     * Edge feathering degree. Value range: [0.0, 1.0]; values outside the value range are clamped to the
     * boundary value. 0.0 indicates no feathering, and 1.0 indicates the entire edge light band is feathered.
     * The edge feathering degree specifies the position within the edge light band where feathering starts:
     * 0.0 corresponds to the end close to the image and 1.0 corresponds to the end away from the image.
     * The edge light intensity remains unchanged from this position to the end away from the image, and
     * gradually fades to 0.0 from this position to the end close to the image, forming a smooth transition.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    edgeLightFeatherRate: double;

    /**
     * Edge light brightening intensity. Value range: [0.0, +∞). Negative values are treated as 0.0.
     * 0.0 indicates the edge brightening effect disappears.
     * The light direction is from spotLightCenter toward the center of the image: the edge facing the light
     * is brightened. Pixels within the edge light band are brightened according to the light direction and
     * the normal vector at the pixel position.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    edgeLightIntensity: double;

    /**
     * Edge light darkening intensity. Value range: [0.0, +∞). Negative values are treated as 0.0.
     * 0.0 indicates the edge darkening effect disappears. When set together with edgeLightIntensity,
     * the edge facing the light is brightened by edgeLightIntensity, and the edge facing away from the
     * light is darkened by edgeDarkIntensity. The light direction is from spotLightCenter toward the center
     * of the image. A pixel is either brightened or darkened, not both.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    edgeDarkIntensity: double;

    /**
     * Spot light position. The coordinate origin is at the top-left corner of the image, the positive
     * X-axis points right, and the positive Y-axis points downward. The x and y components indicate the
     * horizontal and vertical coordinates respectively, in px. The value is unrestricted.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    spotLightCenter: common2D.Point;

    /**
     * Overall brightness coefficient of the spot light, which controls both its diffuse reflection and
     * specular intensity.
     * Value range: [0.0, 1.0]; values outside the value range are clamped to the boundary value. 0.0
     * indicates the spot light effect disappears, and 1.0 indicates the maximum spot light
     * brightness.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    spotLightIntensity: double;

    /**
     * Specular sharpness of the spot light highlight on the subject surface, corresponding to the
     * specular exponent in the Blinn-Phong model. Value range: [0.0, 1.0]; values outside the value range
     * are clamped to the boundary value. 0.0 indicates the largest highlight area, and 1.0 indicates the
     * smallest and sharpest highlight area. The highlight area is the region on the subject surface where
     * the spot light's specular reflection is visible.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    specPow: double;

    /**
     * Specular reflection intensity, used to simulate specular reflection on the front of the subject
     * and form a highlight effect through brightening. Value range: [0.0, 1.0]; values outside the value
     * range are clamped to the boundary value. 0.0 indicates the highlight effect disappears, and
     * 1.0 indicates the maximum highlight brightness.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    specIntensity: double;
  }

  /**
   * Spectrum-related parameters.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  interface IridescenceParam {
    /**
     * Spatial frequency of the spectrum stripes, i.e., the number of spectrum periods per 10 px
     * along the direction. One spectrum period is the spatial length of one complete spectrum color
     * cycle along the direction: the color changes continuously within a period and returns to the
     * same color after one period. The period width in px is 10.0 / frequency. For example, a value of
     * 1.0 means one period per 10 px (a 10 px period), and 0.5 means one period per 20 px. A larger
     * value produces more periods and denser stripes. Value range: [0.0, +∞). Negative values are
     * treated as 0.0. When the value is 0, no spectrum stripes are generated.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    frequency: double;

    /**
     * Spectrum flow direction, perpendicular to the spectrum stripes. The coordinate origin is at the
     * top-left corner of the image, the positive X-axis points right, and the positive Y-axis points
     * downward. When the value is (0, 0), the spectrum stripes are arranged along the vertical direction.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    direction: common2D.Point;

    /**
     * Spectrum flow progress. Value range: [0.0, 1.0]. Values outside the value range are clamped to the
     * boundary value. As the value increases, the colors move along the direction specified by
     * direction; when the value increases from 0.0 to 1.0, the colors move exactly one period.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    progress: double;
  }

  /**
   * Shadow configuration parameters.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  interface ShadowOptions {
    /**
     * Shadow blur radius, in px. Value range: [0.0, +∞). Default value: 0.0. Negative values are
     * treated as 0.0. When the value is 0.0, the shadow disappears.
     * A larger value produces a softer shadow edge.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    radius?: double;

    /**
     * Light direction vector, indicating the direction of shadow offset. Default value:
     * (0, 0). Value range: (-∞, +∞). The positive X-axis direction is to the right, and the positive
     * Y-axis direction is downward. When the vector is (0, 0), the shadow does not shift for any
     * shadowDistance value.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    lightDirection?: common2D.Point;

    /**
     * Shadow offset distance, in px. Value range: [0.0, +∞). Default value: 0.0. Negative
     * values are treated as 0.0. This parameter determines the shadow offset distance, and together
     * with lightDirection, determines the shadow coverage area. When the value is 0.0, the shadow does
     * not shift for any lightDirection value.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    shadowDistance?: double;

    /**
     * Shadow color. Default value: black {red:0, green:0, blue:0, alpha:26}. The shadow
     * opacity can be set through the Alpha channel.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    color?: common2D.Color;
  }

  /**
   * Blender type, used to describe the blending effect.
   *
   * @unionmember { BrightnessBlender } Brightness blender
   * @unionmember { HdrBrightnessBlender } HDR-enabled brightness blender
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 23 static
   */
  type Blender = BrightnessBlender | HdrBrightnessBlender;

  /**
   * Blender type, used to describe the blending effect.
   *
   * @unionmember { BrightnessBlender } Brightness blender
   * @unionmember { HdrBrightnessBlender } HDR-enabled brightness blender [since 20]
   * @unionmember { HdrDarkenBlender } HDR-adaptive darken blender [since 26.0.0]
   * @unionmember { ColorfulBrightnessBlender } Hue-preserving brightening and darkening blender [since 26.1.0]
   * @unionmember { BlenderBase } Blender base type [since 26.1.0]
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 13 dynamic
   */
  type Blender = BrightnessBlender | HdrBrightnessBlender | HdrDarkenBlender | ColorfulBrightnessBlender | BlenderBase;

  /**
   * Brightness blender, used to add a brightness effect to a specified component.
   * Before calling BrightnessBlender, you need to first create a BrightnessBlender instance
   * through createBrightnessBlender.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @form [since 22]
   * @since 12 dynamic
   * @since 23 static
   */
  interface BrightnessBlender {

    /**
     * Third-order coefficient for grayscale adjustment. The value range is [-20, 20].
     * Values outside the range will be clamped during implementation.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @form [since 22]
     * @since 12 dynamic
     * @since 23 static
     */
    cubicRate: double;

    /**
     * Second-order coefficient for grayscale adjustment. The value range is [-20, 20].
     * Values outside the range will be clamped during implementation.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @form [since 22]
     * @since 12 dynamic
     * @since 23 static
     */
    quadraticRate: double;

    /**
     * Linear coefficient for grayscale adjustment. The value range is [-20, 20].
     * Values outside the range will be clamped during implementation.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @form [since 22]
     * @since 12 dynamic
     * @since 23 static
     */
    linearRate: double;

    /**
     * Grayscale adjustment ratio. The value range is [-20, 20].
     * Values outside the range will be clamped during implementation.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @form [since 22]
     * @since 12 dynamic
     * @since 23 static
     */
    degree: double;

    /**
     * Base saturation for brightness. The value range is [0, 20].
     * Values outside the range will be clamped during implementation.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @form [since 22]
     * @since 12 dynamic
     * @since 23 static
     */
    saturation: double;

    /**
     * Positive RGB adjustment coefficients based on the base saturation. The value range for each number is [-20, 20].
     * Values outside the range will be clamped during implementation.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @form [since 22]
     * @since 12 dynamic
     * @since 23 static
     */
    positiveCoefficient: [double, double, double];

    /**
     * Negative RGB adjustment coefficients based on the base saturation. The value range for each number is [-20, 20].
     * Values outside the range will be clamped during implementation.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @form [since 22]
     * @since 12 dynamic
     * @since 23 static
     */
    negativeCoefficient: [double, double, double];

    /**
     * Blending ratio for the brightness effect. The value range is [0, 1].
     * Values outside the range will be clamped during implementation.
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
   * HDR-enabled brightness blender (inherited from BrightnessBlender), used to add a brightness effect
   * to a specified component. Before calling HdrBrightnessBlender, you need to first create an
   * HdrBrightnessBlender instance through createHdrBrightnessBlender.
   * The parameters of this blender can be referenced from BrightnessBlender.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @since 20 dynamic
   * @since 23 static
   */
  interface HdrBrightnessBlender extends BrightnessBlender {  }

  /**
   * HDR-adaptive darken blender, used to add a darken effect to a specified component.
   * Before calling HdrDarkenBlender, you need to first create an HdrDarkenBlender instance
   * through createHdrDarkenBlender.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamiconly
   */
  interface HdrDarkenBlender {

    /**
     * HDR brightness ratio. Value range [1.0, the maximum brightness ratio supported by the current device], and
     * values outside the range will be automatically clamped. When the value is equal to 1.0, it represents the
     * original brightness of the component.
     * The maximum brightness ratio supported by the current device = device maximum brightness / device default brightness.
     * Device maximum brightness can be obtained via hdc command: hdc shell param get const.display.brightness.max
     * Device default brightness can be obtained via hdc command: hdc shell param get const.display.brightness.default
     *
     * @property { double }
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.0 dynamiconly
     */
    hdrBrightnessRatio: double;

    /**
     * Converts RGB colors to grayscale values. The weights of the grayscale conversion formula can be
     * automatically adjusted according to the current color gamut, using different weight calculation methods
     * under different color gamuts; suitable for sRGB and other standard color gamut scenarios.
     * Pass this parameter when you need to customize grayscale conversion weights based on a specific color gamut
     * or visual effect. All three components have no boundary limits.
     * The default value is the standard grayscale weights [0.299, 0.587, 0.114].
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
   * Optional enhanced configuration for the hue-preserving brightening and darkening blender, passed in as the
   * options parameter of createColorfulBrightnessBlender. In addition to the regular BrightnessBlenderParam, it can
   * be further fine-tuned for the brightening or darkening direction, color enhancement strength, input color
   * influence, contrast against the background, and the HDR switch. If not passed, each item uses its default value.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @form
   * @since 26.1.0 dynamic&static
   */
  interface ColorfulBrightnessBlenderOptions {
    /**
     * Foreground darken weight, which controls the direction and strength of brightening/darkening. When set to 0,
     * the foreground is brightened, the foreground tends to be brighter than the background to ensure readability;
     * when set to 1, the foreground is darkened, the foreground tends to be darker than the background; values
     * between 0 and 1 are a transition between brightening and darkening. The default value is 1. Value range
     * [0, 1], and values outside the range will be clamped.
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
     * Color enhancement strength, which controls the degree of saturation enhancement for the foreground. When set
     * to 0, no additional saturation is enhanced and the foreground retains its original saturation; the larger the
     * value, the more obvious the saturation enhancement. When set to 1, the enhancement reaches its maximum and the
     * colors are most vivid. The default value is 0. Value range [0, 1], and values outside the range will be
     * clamped.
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
     * Luma difference threshold to ensure readability, used to constrain the luma difference between the foreground
     * and background to maintain sufficient contrast. When set to 0, no additional luma difference is enforced, the
     * weakest readability constraint; the larger the value, the larger the enforced luma difference and the stronger
     * the contrast; when set to 1, the maximum luma difference is enforced. The default value is 0. Value range
     * [0, 1], and values outside the range will be clamped.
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
     * Whether to actively enable HDR. When set to true, HDR is actively enabled and the resulting brightness can
     * exceed the SDR range (>1.0), presenting higher brightness on HDR devices, suitable for HDR content;
     * when set to false, HDR is not actively enabled and the result is limited to the SDR range (≤1.0), but HDR may
     * still be passively triggered when the foreground or background itself is HDR. The default value is false.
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
     * Input color influence, which controls the degree to which the input color participates in the
     * brightening/darkening calculation. When set to 1, the input color fully participates in the calculation and
     * the output result retains the color tendency of the input color; when set to 0, the input color does not
     * participate in the calculation and the output result is not affected by the input color, performing
     * brightening/darkening directly based on the background color; values between 0 and 1 are an interpolation
     * transition between the two. The default value is 1. Value range [0, 1], and values outside the range
     * will be clamped.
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
    * Hue-preserving brightening and darkening blender, used to add the brightening and darkening effect to a
    * specified component. This effect preserves hue by reconstructing it channel by channel when brightening or
    * darkening the foreground, and can enhance saturation to avoid the desaturation issue of common
    * brightening/darkening; it also uses a luma difference threshold to ensure the contrast between
    * the foreground and background. Before calling ColorfulBrightnessBlender, you need to first create a
    * ColorfulBrightnessBlender instance through createColorfulBrightnessBlender.
    *
    * @syscap SystemCapability.Graphics.Drawing
    * @systemapi
    * @stagemodelonly
    * @form
    * @since 26.1.0 dynamiconly
    */
  interface ColorfulBrightnessBlender {
    /**
     * Regular parameters for brightening and darkening, used to configure basic properties such as brightness
     * mapping and saturation curves.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @form
     * @since 26.1.0 dynamiconly
     */
    brightnessBlenderParam: BrightnessBlenderParam;

    /**
     * Enhanced parameters for brightening and darkening, used to control the brightening/darkening direction, color
     * enhancement strength, readability threshold, and HDR switch. If this parameter is not specified, the default
     * values of the fields in ColorfulBrightnessBlenderOptions are used.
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
   * RGBA color description.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @since 20 dynamic
   * @since 23 static
   */
  interface Color {

    /**
     * Red component of the color.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    red: double;

    /**
     * Green component of the color.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    green: double;

    /**
     * Blue component of the color.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    blue: double;

    /**
     * Alpha component of the color (transparency).
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    alpha: double;
  }

  /**
   * Enumerates the prism shape types for SweepRefractionMask.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 26.0.1 dynamic&static
   */
  enum PrismShapeType {
  
    /**
     * Rounded rectangle prism shape.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    ROUNDED_RECT = 0,

    /**
     * Ellipse prism shape.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    ELLIPSE = 1
  }

  /**
  * Required parameters for creating a SweepRefractionMask.
  *
  * @syscap SystemCapability.Graphics.Drawing
  * @systemapi
  * @stagemodelonly
  * @since 26.0.1 dynamic&static
  */
  interface SweepRefractionParam {

    /**
     * Normalized radius of the prism mask.
     * The value range is [0, 10], and values outside the range will be clamped during implementation.
     * When the maskRadius is 1.0, it equals to the component height.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    maskRadius: double;

    /**
     * Normalized edge thickness of the prism.
     * The value range is [1, 1000], and values outside the range will be clamped during implementation.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    edgeThickness: double;

    /**
     * Refraction intensity of the prism.
     * The value range is [0, 1], and values outside the range will be clamped during implementation.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    refractAmount: double;

    /**
     * Width of the sweep ripple.
     * The value range is [0.01, 1], and values outside the range will be clamped during implementation.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    rippleWidth: double;

    /**
     * Position offset of the sweep.
     * The value range is [-2, 2], and values outside the range will be clamped during implementation.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    sweepOffset: double;

    /**
     * Chromatic dispersion delta.
     * The value range is [0, 0.5], and values outside the range will be clamped during implementation.
     *
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    chromaDelta: double;
  }

  /**
   * Optional parameters for creating a SweepRefractionMask.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 26.0.1 dynamic&static
   */
  interface SweepRefractionMaskOptions {

    /**
     * Prism shape type.
     *
     * @default {PrismShapeType.ROUNDED_RECT}
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    shapeType?: PrismShapeType;

    /**
     * Normalized corner radius of the prism shape, effective when shapeType is ROUNDED_RECT.
     * The value range is [0, 1], and values outside the range will be clamped during implementation.
     * When the cornerRadius is 1.0, it equals to the component height.
     *
     * @default {0.16}
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    cornerRadius?: double;

    /**
     * Normalized width of the prism.
     * The value range is [0.01, 2], and values outside the range will be clamped during implementation.
     * When the prismWidth is 1.0, it equals to the component width.
     *
     * @default {1.0}
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    prismWidth?: double;

    /**
     * Normalized height of the prism.
     * The value range is [0.01, 2], and values outside the range will be clamped during implementation.
     * When the prismHeight is 1.0, it equals to the component height.
     *
     * @default {1.0}
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    prismHeight?: double;

    /**
     * Normalized X coordinate of the sweep center.
     * The value range is [0, 1], and values outside the range will be clamped during implementation.
     * 0.0 refers to the left edge, 1.0 refers to the right edge, default value is 0.0.
     *
     * @default {0.0}
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    sweepCenterX?: double;

    /**
     * Normalized Y coordinate of the sweep center.
     * The value range is [0, 1], and values outside the range will be clamped during implementation.
     * 0.0 refers to the top edge, 1.0 refers to the bottom edge, default value is 0.0.
     *
     * @default {0.0}
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    sweepCenterY?: double ;
  }

  /**
   * Mask effect class, used as input for Filter and VisualEffect. Different types of Mask provide different
   * grayscale distribution patterns, such as wave ring masks, radial gradients, pixel map masks, etc.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @since 20 dynamic
   * @since 23 static
   */
  class Mask {

    /**
     * Creates a wave ring mask Mask instance by inputting the center position, radius, and width of the wave ring.
     *
     * @param { common2D.Point } center - Sets the position of the wave ring center on the component.
     *     [0, 0] is the top-left corner of the component, [1, 1] is the bottom-right corner of the component.
     *     The value range is [-10, 10], and values outside the range will be clamped during implementation.
     * @param { double } radius - Sets the radius of the wave ring, using normalized values.
     *     When the radius is 1, the wave ring radius equals the component height.
     *     The value range is [0, 10], and values outside the range will be clamped during implementation.
     * @param { double } width - Sets the width of the wave ring, using normalized values.
     *     When the width is 1, the wave ring width equals the component height.
     *     The value range is [0, 10], and values outside the range will be clamped during implementation.
     * @param { double } [offset] - Sets the offset of the wave peak position.
     *     The default value is 0, meaning the wave peak is at the exact center of the wave ring;
     *     -1.0 means the wave peak is at the innermost edge of the wave ring;
     *     1.0 means the wave peak is at the outermost edge of the wave ring.
     *     The value range is [-1, 1], and values outside the range will be clamped during implementation.
     * @returns { Mask } - Returns a Mask with the wave ring mask effect.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    static createRippleMask(center: common2D.Point, radius: double, width: double, offset?: double): Mask;

    /**
     * Creates a Mask instance with scaling effect by inputting a pixelMap, the area of the pixelMap to be drawn,
     * the drawing area of the mounted node, and the color to fill outside the drawing area.
     *
     * @param { image.PixelMap } pixelMap - The PixelMap instance created by the image module.
     *     It can be obtained through image decoding or direct creation.
     * @param { common2D.Rect } srcRect - The area of the pixelMap to be drawn.
     *     The leftmost and topmost positions correspond to 0, and the rightmost and bottommost
     *     positions correspond to 1.
     *     right must be greater than left, and bottom must be greater than top; otherwise the
     *     effect will not take effect.
     * @param { common2D.Rect } dstRect - The drawing area of the pixelMap on the node where the mask is mounted.
     *     The leftmost and topmost positions of the node correspond to 0, and the rightmost and bottommost positions
     *     correspond to 1. right must be greater than left, and bottom must be greater than top;
     *     otherwise the effect will not take effect.
     * @param { Color } [fillColor] - The color to fill the area outside the pixelMap drawing area on the node.
     *     Each component range is [0, 1], default is transparent color. Values less than 0 are treated as 0,
     *     and values greater than 1 are treated as 1.
     * @returns { Mask } - Returns a Mask instance created based on the pixelMap.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    static createPixelMapMask(pixelMap: image.PixelMap, srcRect: common2D.Rect, dstRect: common2D.Rect,
      fillColor?: Color): Mask;

    /**
     * Creates a Mask instance by inputting a pixelMap. This interface does not perform scaling on the input pixelMap.
     *
     * @param { image.PixelMap } pixelMap - The PixelMap instance created by the image module.
     *     It can be obtained through image decoding or direct creation.
     * @returns { Mask } - Returns a Mask with the pixelMap.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    static createPixelMapMask(pixelMap: image.PixelMap): Mask;

    /**
     * Creates an elliptical mask Mask instance by inputting the center position of the ellipse,
     * the semi-major and semi-minor axes, and shape parameters.
     *
     * @param { common2D.Point } center - Sets the center point of the ellipse. [0, 0] is the top-left corner
     *     of the component, [1, 1] is the bottom-right corner of the component.
     *     The value range is [-10, 10], floating-point values are supported, and values outside the range will be
     *     clamped during implementation.
     * @param { double } radiusX - Sets the semi-major axis of the ellipse. When the radius is 1, it equals
     *     the component height. The value range is [0, 10], floating-point values are supported,
     *     and values outside the range will be clamped during implementation.
     * @param { double } radiusY - Sets the semi-minor axis of the ellipse. When the radius is 1, it equals
     *     the component height. The value range is [0, 10], floating-point values are supported,
     *     and values outside the range will be clamped during implementation.
     * @param { Array<[double, double]> } gradients - The binary arrays in the array represent gradients:
     *     [RGBA color, position]. The RGBA color uses the same value for all four channels, which can be regarded
     *     as a grayscale value; position represents the distribution position of the RGBA color along the radial
     *     direction outward. Both RGBA color and position have a value range of [0, 1], floating-point values are
     *     supported, values less than 0 are treated as 0, and values greater than 1 are treated as 1.
     *     The position parameter values must be strictly increasing, the number of binary arrays in the Array must be
     *     greater than or equal to 2, and the elements in the binary arrays must not be empty;
     *     otherwise the elliptical distribution effect will not take effect.
     * @returns { Mask } - Returns a grayscale Mask with the elliptical radial distribution effect.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    static createRadialGradientMask(center: common2D.Point, radiusX: double, radiusY: double,
      gradients: Array<[double, double]>): Mask;

    /**
     * Creates a single-wave mask Mask instance by inputting the wave source center position and single-wave parameters.
     *
     * @param { common2D.Point } center - Sets the center point of the single-wave source. [0, 0] is the top-left
     *     corner of the component, [1, 1] is the bottom-right corner of the component.
     *     The value range is [-10, 10], floating-point values are supported, and values outside the range will be
     *     clamped during implementation.
     * @param { double } width - Sets the width of the single-wave ring.
     *     The value range is [0, 5], floating-point values are supported, and values outside the range will be
     *     clamped during implementation.
     * @param { double } propagationRadius - Sets the outer diffusion radius of the single-wave ring.
     *     The value range is [0, 10], floating-point values are supported, and values outside the range will be
     *     clamped during implementation.
     * @param { double } blurRadius - Sets the blur outer radius of the single-wave ring. A blur radius of 0 results
     *     in a solid-edge ring; otherwise, it is a soft-edge ring.
     *     The value range is [0, 5], floating-point values are supported, and values outside the range will be
     *     clamped during implementation.
     * @param { double } [turbulenceStrength] - Sets the turbulence intensity of the single-wave ring.
     *     The default value is 0; an intensity of 0 results in a regular ring, otherwise the ring edges will be
     *     turbulently distorted. The value range is [-1, 1], floating-point values are supported,
     *     and values outside the range will be clamped during implementation.
     * @returns { Mask } - Returns a grayscale Mask with a single wave shape.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    static createWaveGradientMask(center: common2D.Point, width: double, propagationRadius: double,
      blurRadius: double, turbulenceStrength?: double): Mask;

    /**
     * Creates and sets a Mask instance indicating whether to use blur caching. This Mask instance is specifically
     * designed for the useEffectMask parameter of the liquidMaterial method, used to declare whether the material
     * effect uses blur caching to improve performance. When this Mask instance is used with other Filter or
     * VisualEffect methods, the useEffect property may not take effect.
     *
     * @param { boolean } useEffect - Flag indicating whether to use blur caching. A value of true means use,
     *     and the blur effect will be displayed normally; a value of false means not use,
     *     and the blur effect will not be displayed.
     * @returns { Mask } - Returns a Mask instance that indicates whether to use blur caching.
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    static createUseEffectMask(useEffect: boolean): Mask;

    /**
     * Creates a sweep refraction mask Mask instance that simulates a prism-like chromatic dispersion effect.
     * The mask generates a sweeping light band with color separation across the component.
     *
     * @param { SweepRefractionParam } param - Required parameters including mask radius, edge thickness,
     *     refraction amount, ripple width, sweep offset, and chroma delta.
     * @param { SweepRefractionMaskOptions } [options] - Optional parameters for the sweep refraction mask,
     *     including prism shape, corner radius, prism dimensions, and sweep center.
     * @returns { Mask } - Returns a Mask with the sweep refraction effect.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    static createSweepRefractionMask(param: SweepRefractionParam, options?: SweepRefractionMaskOptions): Mask;

    /**
     * Creates a Mask instance representing a warped ring.
     *
     * @param { WarpedRingParam } ringParam - Configures the warped ring's shape.
     * @returns { Mask } - Returns a Mask with the warped ring mask effect.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    static createWarpedRingMask(ringParam: WarpedRingParam): Mask;

    /**
      * Creates a fractal glass mask. It performs periodic horizontal displacement sampling on the input texture
      * via fractal stripes to produce a glass‑refraction‑like distortion effect.
      * Distortion can be made symmetric around the image vertical axis.
      * Combined with displacementDistort, it produces a grating refraction visual effect.
      *
      * @param { int } glassNum - Number of fractal glass stripes.
      *     Value range: [0, 100]; out‑of‑range values will be clamped internally.
      * @param { double } glassStrength - Distortion strength of the fractal glass.
      *     Value range: [0, 10]; out‑of‑range values will be clamped internally.
      * @param { double } glassSoftness - Edge softness of fractal glass stripes.
      *     Value range: [0, 0.01]; out‑of‑range values will be clamped internally.
      * @param { boolean } isSymmetric - Whether to enable symmetric distortion.
      *     "Symmetric" refers to centering around the vertical axis of the image.
      * @param { image.PixelMap } [refractMask] - PixelMap instance created by the image module.
      *     Optional parameter to control the effective region of the fractal effect.
      *     If provided, glassNum no longer denotes stripe quantity.
      *     GlassNum and glassStrength jointly determine refraction intensity.
      * @returns { Mask } - Mask instance carrying the fractal‑glass mask effect.
      * @syscap SystemCapability.Graphics.Drawing
      * @systemapi
      * @stagemodelonly
      * @since 26.0.1 dynamic&static
      */
    static createFractalGlassMask(glassNum: int, glassStrength: double, glassSoftness: double,
      isSymmetric: boolean, refractMask?: image.PixelMap): Mask;

    /**
     * Creates a binocular mask. Generates a left‑right symmetric dual‑elliptical‑arc mask shape,
     * which is used together with the maskDispersion filter to control the area and direction of the dispersion effect.
     *
     * @param { double } radiusX - Semi‑major axis of the binocular ellipses.
     *     Value range: [0, 1.0]; out‑of‑range values will be clamped internally.
     * @param { double } radiusY - Semi‑minor axis of the binocular ellipses.
     *     Value range: [0, 1.0]; out‑of‑range values will be clamped internally.
     * @param { double } gap - Horizontal offset of each ellipse center from origin.
     *     Value range: [0, 1.0]; out‑of‑range values will be clamped internally.
     * @param { double } softness - Edge softness of the binocular mask shape.
     *     Value range: [0, 1.0]; out‑of‑range values will be clamped internally.
     * @returns { Mask } - Mask instance carrying the binocular mask effect.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    static createBinocularMask(radiusX: double, radiusY: double, gap: double, softness: double): Mask;

    /**
     * Creates an atlas frame mask for sprite sheet frame animation.
     * The mask carries atlas frame parameters used to drive atlas frame animation.
     *
     * @param { drawing.AtlasImage } atlasInfo - the atlas frame parameters.
     * @returns { Mask } - Returns a Mask with the atlas frame parameters.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.0.1 dynamic&static
     */
    static createAtlasFrameMask(atlasInfo: drawing.AtlasImage): Mask;
  }

  /**
   * Creates a Filter instance for adding multiple filter effects to a component.
   *
   * @returns { Filter } Returns a Filter instance, which supports adding multiple filter effects.
   * @syscap SystemCapability.Graphics.Drawing
   * @since 12 dynamic
   * @since 23 static
   */
  function createFilter(): Filter;

  /**
   * Creates a VisualEffect instance for adding multiple VisualEffect effects to a component.
   *
   * @returns { VisualEffect } Returns a VisualEffect instance, which supports adding multiple VisualEffect effects.
   * @syscap SystemCapability.Graphics.Drawing
   * @form [since 24]
   * @since 12 dynamic
   * @since 23 static
   */
  function createEffect(): VisualEffect;

  /**
   * Creates a BrightnessBlender instance for adding a brightness effect to a component.
   *
   * @param { BrightnessBlenderParam } param - The brightness blender parameters, including grayscale adjustment
   *     coefficients, saturation, blending ratio, and other configuration items.
   * @returns { BrightnessBlender } Returns the brightness blender.
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @form [since 22]
   * @since 12 dynamic
   * @since 23 static
   */
  function createBrightnessBlender(param: BrightnessBlenderParam): BrightnessBlender;

  /**
   * Creates an HdrBrightnessBlender instance for adding an HDR-enabled brightness effect to a component.
   *
   * @param { BrightnessBlenderParam } param - The brightness blender parameters, including grayscale adjustment
     *     coefficients, saturation, blending ratio, and other configuration items, used to configure
     *     the brightness effect.
   * @returns { HdrBrightnessBlender } Returns the HDR-enabled brightness blender.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @since 20 dynamic
   * @since 23 static
   */
  function createHdrBrightnessBlender(param: BrightnessBlenderParam): HdrBrightnessBlender;

  /**
   * Creates an HdrDarkenBlender instance for HDR layer darken blending effect.
   *
   * @param { double } hdrBrightnessRatio - HDR brightness ratio. Value range [1.0, the maximum brightness ratio
   *     supported by the current device], and values outside the range will be automatically clamped. When the value
   *     is equal to 1.0, it represents the original brightness of the component.
   *     The maximum brightness ratio supported by the current device = device maximum brightness / device default brightness.
    *     Device maximum brightness can be obtained via hdc command: hdc shell param get const.display.brightness.max
     *     Device default brightness can be obtained via hdc command:
     *     hdc shell param get const.display.brightness.default
   * @param { [double, double, double] } [grayscaleFactor] - Converts RGB colors to grayscale values.
   *     The weights of the grayscale conversion formula can be automatically adjusted according to the current
   *     color gamut, using different weight calculation methods under different color gamuts;
   *     suitable for sRGB and other standard color gamut scenarios. Pass this parameter when you need to customize
   *     grayscale conversion weights based on a specific color gamut or visual effect.
   *     All three components have no boundary limits. The default value is the standard grayscale weights
   *     [0.299, 0.587, 0.114].
   * @returns { HdrDarkenBlender } Returns the HDR darken blender, used to add a darken effect to a specified component.
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @since 26.0.0 dynamiconly
   */
  function createHdrDarkenBlender(hdrBrightnessRatio: double,
    grayscaleFactor?: [double, double, double]): HdrDarkenBlender;

  /**
   * Creates a ColorfulBrightnessBlender instance to add a hue-preserving brightening and darkening effect to a
   * component. This effect preserves hue by reconstructing it channel by channel when brightening or darkening
   * the foreground, and can enhance saturation to avoid the desaturation issue of common brightening/darkening.
   *
   * @param { BrightnessBlenderParam } brightnessBlenderParam - Regular parameters for brightening and darkening,
   *     used to configure basic properties such as brightness mapping and saturation curves.
   * @param { ColorfulBrightnessBlenderOptions } [options] - Enhanced parameters for brightening and darkening,
   *     used to control the brightening/darkening direction, color enhancement strength, readability threshold,
   *     and HDR switch. If this parameter is not specified, the default values of the fields in
   *     ColorfulBrightnessBlenderOptions are used.
   * @returns { ColorfulBrightnessBlender } Returns the hue-preserving brightening and darkening blender.
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @form
   * @since 26.1.0 dynamiconly
   */
  function createColorfulBrightnessBlender(brightnessBlenderParam: BrightnessBlenderParam,
    options?: ColorfulBrightnessBlenderOptions): ColorfulBrightnessBlender;

  /**
   * Blender base type, providing the unified creation entry for various blending effects. It is recommended to
   * use the methods of this type to create blenders.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @stagemodelonly
   * @form [since 26.1.0]
   * @since 26.1.0 dynamic&static
   */
  class BlenderBase {

    /**
     * Creates a brightness blend BlenderBase instance by inputting the brightness blender parameters. When the
     * optional parameter hdrEnabled is set to false, the effect is the same as calling
     * uiEffect.createBrightnessBlender(); when it is set to true, the effect is the same as calling
     * uiEffect.createHdrBrightnessBlender().
     *
     * @param { BrightnessBlenderParam } param - The brightness blender parameters, including grayscale adjustment
     *     coefficients, saturation, blending ratio, and other configuration items, used to configure the
     *     brightness blend effect.
     * @param { boolean } [hdrEnabled] - Whether to enable HDR for the brightness blend effect. When set to true,
     *     HDR is enabled for the brightness blend effect; when set to false, HDR is not enabled for the brightness
     *     blend effect. The default value is false.
     * @returns { BlenderBase } - Returns a BlenderBase with the brightness blend effect.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @form [since 26.1.0]
     * @since 26.1.0 dynamic&static
     */
    static createBrightnessBlender(param: BrightnessBlenderParam, hdrEnabled?: boolean): BlenderBase;

    /**
     * Creates an HDR darken blend BlenderBase instance for HDR layer darken blending effect. The effect is the
     * same as calling uiEffect.createHdrDarkenBlender().
     *
     * @param { double } hdrBrightnessRatio - HDR brightness ratio. Value range [1.0, the maximum brightness ratio
     *     supported by the current device], and values outside the range will be automatically clamped. When the
     *     value is equal to 1.0, it represents the original brightness of the component.
     *     The maximum brightness ratio supported by the current device = device maximum brightness / device default brightness.
     *     Device maximum brightness can be obtained via hdc command: hdc shell param get const.display.brightness.max
     *     Device default brightness can be obtained via hdc command:
     *     hdc shell param get const.display.brightness.default
     * @param { [double, double, double] } [grayscaleFactor] - Converts RGB colors to grayscale values.
     *     The weights of the grayscale conversion formula can be automatically adjusted according to the current
     *     color gamut, using different weight calculation methods under different color gamuts;
     *     suitable for sRGB and other standard color gamut scenarios. Pass this parameter when you need to customize
     *     grayscale conversion weights based on a specific color gamut or visual effect.
     *     All three components have no boundary limits. The default value is the standard grayscale weights
     *     [0.299, 0.587, 0.114].
     * @returns { BlenderBase } - Returns a BlenderBase with the HDR darken blend effect, used to add a darken effect
     *     to a specified component.
     * @syscap SystemCapability.Graphics.Drawing
     * @systemapi
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    static createHdrDarkenBlender(hdrBrightnessRatio: double, grayscaleFactor?: [double, double, double]): BlenderBase;

    /**
     * Creates a BlenderBase instance to add a hue-preserving brightening and darkening effect to a component.
     * The effect is the same as calling uiEffect.createColorfulBrightnessBlender().
     *
     * @param { BrightnessBlenderParam } brightnessBlenderParam - Regular parameters for brightening and darkening,
     *     used to configure basic properties such as brightness mapping and saturation curves.
     * @param { ColorfulBrightnessBlenderOptions } [options] - Enhanced parameters for brightening and darkening,
     *     used to control the brightening/darkening direction, color enhancement strength, readability threshold,
     *     and HDR switch. If this parameter is not specified, the default values of the fields in
     *     ColorfulBrightnessBlenderOptions are used.
     * @returns { BlenderBase } - Returns a BlenderBase with the hue-preserving brightening and darkening blend effect.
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
 * Parameter list of BrightnessBlender, used to configure various properties of the brightness effect,
 * including grayscale adjustment coefficients, saturation, and blending ratio parameters.
 *
 * @syscap SystemCapability.Graphics.Drawing
 * @systemapi
 * @form [since 22]
 * @since 12 dynamic
 * @since 23 static
 */
export declare interface BrightnessBlenderParam {

  /**
   * Third-order coefficient for grayscale adjustment. The value range is [-20, 20].
   * Values outside the range will be clamped during implementation.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @form [since 22]
   * @since 12 dynamic
   * @since 23 static
   */
  cubicRate: double;

  /**
   * Second-order coefficient for grayscale adjustment. The value range is [-20, 20].
   * Values outside the range will be clamped during implementation.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @form [since 22]
   * @since 12 dynamic
   * @since 23 static
   */
  quadraticRate: double;

  /**
   * Linear coefficient for grayscale adjustment. The value range is [-20, 20].
   * Values outside the range will be clamped during implementation.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @form [since 22]
   * @since 12 dynamic
   * @since 23 static
   */
  linearRate: double;

  /**
   * Grayscale adjustment ratio. The value range is [-20, 20].
   * Values outside the range will be clamped during implementation.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @form [since 22]
   * @since 12 dynamic
   * @since 23 static
   */
  degree: double;

  /**
   * Base saturation for brightness. The value range is [0, 20].
   * Values outside the range will be clamped during implementation.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @form [since 22]
   * @since 12 dynamic
   * @since 23 static
   */
  saturation: double;

  /**
   * Positive RGB adjustment coefficients based on the base saturation. The value range for each number is [-20, 20].
   * Values outside the range will be clamped during implementation.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @form [since 22]
   * @since 12 dynamic
   * @since 23 static
   */
  positiveCoefficient: [double, double, double];

  /**
   * Negative RGB adjustment coefficients based on the base saturation. The value range for each number is [-20, 20].
   * Values outside the range will be clamped during implementation.
   *
   * @syscap SystemCapability.Graphics.Drawing
   * @systemapi
   * @form [since 22]
   * @since 12 dynamic
   * @since 23 static
   */
  negativeCoefficient: [double, double, double];

  /**
   * Blending ratio for the brightness effect. The value range is [0, 1].
   * Values outside the range will be clamped during implementation.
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