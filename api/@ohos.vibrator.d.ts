/*
 * Copyright (c) 2021-2025 Huawei Device Co., Ltd.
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
 * @file Vibration control module
 * @kit SensorServiceKit
 */

import { AsyncCallback, Callback } from './@ohos.base';

/**
 * The **vibrator** module allows precise control over the vibration of device vibrators. With the APIs provided by this
 *  module, you can start vibration in various modes such as specified duration, preset effect, and custom effect and 
 * stop any or all of them.
 *
 * @syscap SystemCapability.Sensors.MiscDevice
 * @crossplatform [since 22]
 * @atomicservice [since 11]
 * @since 8 dynamic
 * @since 23 static
 */
declare namespace vibrator {
  /**
   * Triggers vibration based on a specified duration. This API uses an asynchronous callback to return the result.
   *
   * > **NOTE**
   * >
   * > This API is supported since API version 8 and deprecated since API version 9. You are advised to use 
   * > [vibrator.startVibration]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)}
   * >  instead.
   *
   * @permission ohos.permission.VIBRATE
   * @param { number } duration - Vibration duration, in ms. The value range is (0,1800000]. The maximum vibration duration 
   *     varies with devices due to different component protection design specifications of drivers provided by different 
   *     vendors. It is recommended that a single vibration duration be less than or equal to 10s to maximize user 
   *     experience.
   * @param { AsyncCallback<void> } callback - Callback used to return the result. If the vibration starts, **err** is 
   *     **undefined**; otherwise, **err** is an error object.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @since 8 dynamiconly
   * @deprecated since 9
   * @useinstead vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)
   */
  function vibrate(duration: number, callback?: AsyncCallback<void>): void;

  /**
   * Triggers vibration based on a specified duration. This API uses a promise to return the result.
   *
   * > **NOTE**
   * >
   * > This API is supported since API version 8 and deprecated since API version 9. You are advised to use 
   * > [vibrator.startVibration]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute)}
   * >  instead.
   *
   * @permission ohos.permission.VIBRATE
   * @param { number } duration - Vibration duration, in ms. The value range is (0,1800000]. The maximum vibration duration 
   *     varies with devices due to different component protection design specifications of drivers provided by different 
   *     vendors. It is recommended that a single vibration duration be less than or equal to 10s to maximize user 
   *     experience.
   * @returns { Promise<void> } Promise that returns the result.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @since 8 dynamiconly
   * @deprecated since 9
   * @useinstead vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute)
   */
  function vibrate(duration: number): Promise<void>;

  /**
   * Triggers vibration based on a specified effect. This API uses a promise to return the result.
   *
   * > **NOTE**
   * >
   * > This API is supported since API version 8 and deprecated since API version 9. You are advised to use 
   * > [vibrator.startVibration]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute)} 
   * > instead.
   *
   * @permission ohos.permission.VIBRATE
   * @param { EffectId } effectId - Effect ID. The value is a string of a maximum of 64 characters. If the length
   *     exceeds 64 characters, the first 64 characters are used. You are advised to check whether the effect ID is
   *     supported.
   * @returns { Promise<void> } Promise that returns the result.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @since 8 dynamiconly
   * @deprecated since 9
   * @useinstead vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute)
   */
  function vibrate(effectId: EffectId): Promise<void>;

  /**
   * Triggers vibration based on a specified effect. This API uses an asynchronous callback to return the result.
   *
   * > **NOTE**
   * >
   * > This API is supported since API version 8 and deprecated since API version 9. You are advised to use 
   * > [vibrator.startVibration]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)} 
   * > instead.
   *
   * @permission ohos.permission.VIBRATE
   * @param { EffectId } effectId - Effect ID. The value is a string of a maximum of 64 characters. If the length
   *     exceeds 64 characters, the first 64 characters are used. You are advised to check whether the effect ID is
   *     supported.
   * @param { AsyncCallback<void> } callback - Callback used to return the result. If the vibration starts, **err** is 
   *     **undefined**; otherwise, **err** is an error object.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @since 8 dynamiconly
   * @deprecated since 9
   * @useinstead vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)
   */
  function vibrate(effectId: EffectId, callback?: AsyncCallback<void>): void;

  /**
   * Starts vibration based on a specified effect and attribute. This API uses an asynchronous callback to return the 
   * result.
   *
   * **Atomic service API**: This API can be used in atomic services since API version 11.
   *
   * @permission ohos.permission.VIBRATE
   * @param { VibrateEffect } effect - Vibration effect. The following options are supported:
   *     <br>1.[VibratePreset]{@link vibrator.VibratePreset}: triggers vibration according to preset vibration effects.
   *     This mode is suitable for short vibration scenarios in interactive feedback (such as tapping, long-pressing,
   *     sliding, dragging, etc.). This API is recommended to maintain consistency with the system's overall vibration
   *     feedback experience.
   *     <br>2. [VibrateFromFile]{@link vibrator.VibrateFromFile}: triggers vibration according to custom vibration 
   *     configuration file. This mode is suitable for interactive feedback in complex scenarios requiring precise
   *     vibration patterns (such as realistic effects triggered by emoji packs, or feedback for in-game
   *     actions/mechanics).
   *     <br>3.[VibrateTime]{@link vibrator.VibrateTime}: triggers vibration of the specified duration, providing basic
   *     control over the start and stop of vibration. This mode does not support customization of vibration intensity,
   *     frequency, or other parameters. As a result, the vibration adjustment is relatively coarse and not suitable
   *     for delivering a refined experience.
   *     <br>4. [VibrateFromPattern<sup>18+</sup>]{@link vibrator.VibrateFromPattern}: starts vibration according
   *     to a custom vibration pattern. The usage scenario is the same as **VibrateFromFile**. **VibrateFromFile** 
   *     utilizes predefined effects in a custom configuration file, passing specific vibration events to the API via
   *     file descriptors. By contrast, **VibrateFromPattern** enables more flexible vibration event combinations,
   *     delivering them to the API as a vibration event array.<br>
   * @param { VibrateAttribute } attribute - Vibration attribute.
   * @param { AsyncCallback<void> } callback - Callback used to return the operation result. If the operation is
   *     successful, **err** is **undefined**; otherwise, **err** is an error object, which contains the error code
   *     and error information.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     <br> required to call the API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     <br> 2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br> 1. The hardware does not support the capability;
   *     <br> 2. The chip does not support the capability;
   *     <br> 3. A dependent service feature is not supported.
   * @throws { BusinessError } 14600101 - Device operation failed.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @atomicservice [since 11]
   * @since 9 dynamic
   * @since 23 static
   */
  function startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>): void;

  /**
   * Starts vibration based on a specified effect and attribute. This API uses a promise to return the result.
   *
   * **Atomic service API**: This API can be used in atomic services since API version 11.
   *
   * @permission ohos.permission.VIBRATE
   * @param { VibrateEffect } effect - Vibration effect. The following options are supported:<br>1. 
   *     [VibrateTime]{@link vibrator.VibrateTime}: triggers vibration according to preset vibration effects. This mode
   *     is suitable for short vibration scenarios in interactive feedback (such as tapping, long-pressing, sliding,
   *     dragging, etc.). This API is recommended to maintain consistency with the system's overall vibration feedback
   *     experience.<br>2. [VibratePreset]{@link vibrator.VibratePreset}: triggers vibration according to custom
   *     vibration configuration file. This mode is suitable for interactive feedback in complex scenarios requiring
   *     precise vibration patterns (suchas realistic effects triggered by emoji packs, or feedback for in-game
   *     actions/mechanics).<br>3. [VibrateFromFile]{@link vibrator.VibrateFromFile}: triggers vibration of the
   *     specified duration, providing basic control over the start and stop of vibration. This mode does not support
   *     customization of vibration intensity, frequency, or other parameters. As a result, the vibration adjustment is
   *     relatively coarse and not suitable for delivering a refined experience.
   *     <br>4. [VibrateFromPattern<sup>18+</sup>]{@link vibrator.VibrateFromPattern}: starts
   *     vibration according to a custom vibration pattern. The usage scenario is the same as **VibrateFromFile**. 
   *     **VibrateFromFile** utilizes predefined effects in a custom configuration file, passing specific vibration
   *     events to the API via file descriptors. By contrast, **VibrateFromPattern** enables more flexible vibration
   *     event combinations, delivering them to the API as a vibration event array.
   * @param { VibrateAttribute } attribute - Vibration attribute.
   * @returns { Promise<void> } Promise that returns no value.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     <br> required to call the API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     <br> 2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br> 1. The hardware does not support the capability;
   *     <br> 2. The chip does not support the capability;
   *     <br> 3. A dependent service feature is not supported.
   * @throws { BusinessError } 14600101 - Device operation failed.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @atomicservice [since 11]
   * @since 9 dynamic
   * @since 23 static
   */
  function startVibration(effect: VibrateEffect, attribute: VibrateAttribute): Promise<void>;

  /**
   * Stops vibration in the specified mode. This API uses a promise to return the result.
   *
   * @permission ohos.permission.VIBRATE
   * @param { VibratorStopMode } stopMode - Vibration stop mode:<br>- **VIBRATOR_STOP_MODE_TIME**: used to stop
   *     vibration of the specified duration.<br>- **VIBRATOR_STOP_MODE_PRESET**: used to stop vibration of the preset
   *     effect.<br>To stop custom vibration,
   *     use [vibrator.stopVibration<sup>10+</sup>]{@link vibrator.stopVibration()}.
   * @returns { Promise<void> } Promise that returns the result.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     <br> required to call the API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     <br> 2. Incorrect parameter types; 3. Parameter verification failed.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 9 dynamic
   * @since 23 static
   */
  function stopVibration(stopMode: VibratorStopMode): Promise<void>;

  /**
   * Stops vibration in the specified mode. This API uses an asynchronous callback to return the result.
   *
   * @permission ohos.permission.VIBRATE
   * @param { VibratorStopMode } stopMode - Mode to stop the vibration. The options are as follows:<br>- 
   *     **VIBRATOR_STOP_MODE_TIME**: used to stop vibration of the specified duration.<br>- **VIBRATOR_STOP_MODE_PRESET**: 
   *     used to stop vibration of the preset effect.<br>To stop custom vibration, use 
   *     [vibrator.stopVibration<sup>10+</sup>]{@link vibrator.stopVibration(callback: AsyncCallback<void>)}.
   * @param { AsyncCallback<void> } callback - Callback used to return the result. If the vibration stops, **err** is 
   *     **undefined**; otherwise, **err** is an error object.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     <br> required to call the API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     <br> 2. Incorrect parameter types; 3. Parameter verification failed.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 9 dynamic
   * @since 23 static
   */
  function stopVibration(stopMode: VibratorStopMode, callback: AsyncCallback<void>): void;

  /**
   * Stops vibration in all modes. This API uses an asynchronous callback to return the result.
   *
   * **Atomic service API**: This API can be used in atomic services since API version 11.
   *
   * @permission ohos.permission.VIBRATE
   * @param { AsyncCallback<void> } callback - Callback used to return the result. If the vibration stops, **err** is 
   *     **undefined**; otherwise, **err** is an error object.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     <br> required to call the API.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @atomicservice [since 11]
   * @since 10 dynamic
   * @since 23 static
   */
  function stopVibration(callback: AsyncCallback<void>): void;

  /**
   * Stops vibration in all modes. This API uses a promise to return the result.
   *
   * **Atomic service API**: This API can be used in atomic services since API version 11.
   *
   * @permission ohos.permission.VIBRATE
   * @returns { Promise<void> } Promise that returns the result.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     <br> required to call the API.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @atomicservice [since 11]
   * @since 10 dynamic
   * @since 23 static
   */
  function stopVibration(): Promise<void>;

  /**
   * Stops any form of vibration.
   *
   * **Atomic service API**: This API can be used in atomic services since API version 12.
   *
   * @permission ohos.permission.VIBRATE
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     <br> required to call the API.
   * @throws { BusinessError } 14600101 - Device operation failed.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @atomicservice
   * @since 12 dynamic
   * @since 23 static
   */
  function stopVibrationSync(): void;

  /**
   * Stops vibration based on the specified vibrator parameters. If no parameters are passed, this API stops all 
   * vibrators of the local device by default. This API uses a promise to return the result.
   *
   * @permission ohos.permission.VIBRATE
   * @param { VibratorInfoParam } [param] - Vibrator parameters, such as the specified device and vibrator. If this
   *     parameter is left unspecified, this API applies to all vibrators of the local device by default.
   * @returns { Promise<void> } Promise that returns the result.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     <br> required to call the API.
   * @throws { BusinessError } 14600101 - Device operation failed.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 19 dynamic
   * @since 23 static
   */
  function stopVibration(param?: VibratorInfoParam): Promise<void>;

  /**
   * Checks whether an effect ID is supported. This API uses an asynchronous callback to return the result.
   *
   * @param { string } effectId - Effect ID. The value is a string of a maximum of 64 characters. If the length exceeds 64 
   *     characters, the first 64 characters are used.
   * @param { AsyncCallback<boolean> } callback - Callback used to return the result. The value **true** means that the 
   *     effect ID is supported, and the value **false** means the opposite.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     <br> required to call the API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     <br> 2. Incorrect parameter types; 3. Parameter verification failed.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 10 dynamic
   * @since 23 static
   */
  function isSupportEffect(effectId: string, callback: AsyncCallback<boolean>): void;

  /**
   * Checks whether an effect ID is supported. This API uses a promise to return the result.
   *
   * @param { string } effectId - Effect ID. The value is a string of a maximum of 64 characters. If the length exceeds
   *     64 characters, the first 64 characters are used.
   * @returns { Promise<boolean> } Promise that returns the result. The value **true** means that the effect ID is
   *     supported, and the value **false** means the opposite.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     <br> required to call the API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     <br> 2. Incorrect parameter types; 3. Parameter verification failed.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 10 dynamic
   * @since 23 static
   */
  function isSupportEffect(effectId: string): Promise<boolean>;

  /**
   * Checks whether the preset vibration effect is supported.
   *
   * @param { string } effectId - Effect ID. The value is a string of a maximum of 64 characters. If the length exceeds
   *     64 characters, the first 64 characters are used.
   * @returns { boolean } Returned object. The value **true** means that the effect ID is supported, and the
   *     value **false** means the opposite.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     <br> 2. Incorrect parameter types; 3. Parameter verification failed.
   * @throws { BusinessError } 14600101 - Device operation failed.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 12 dynamic
   * @since 23 static
   */
  function isSupportEffectSync(effectId: string): boolean;

  /**
   * Obtains the preset vibration effect based on the device ID and vibrator ID to determine whether the preset 
   * vibration effect is supported.
   *
   * @param { string } effectId - Effect ID. The value is a string of a maximum of 64 characters. If the length exceeds 64 
   *     characters, the first 64 characters are used.
   * @param { VibratorInfoParam } [param] - Device ID and vibrator ID. If this parameter is left unspecified, this API 
   *     applies to the local device by default.
   * @returns { EffectInfo } Whether the preset vibration effect is supported.
   * @throws { BusinessError } 14600101 - Device operation failed.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 19 dynamic
   * @since 23 static
   */
  function getEffectInfoSync(effectId: string, param?: VibratorInfoParam): EffectInfo;

  /**
   * Defines the preset effect.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 19 dynamic
   * @since 23 static
   */
  interface EffectInfo {
    /**
     * Whether the preset effect is supported. The value **true** indicates that the preset effect is supported, and the
     *  value **false** indicates the opposite.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 19 dynamic
     * @since 23 static
     */
    isEffectSupported: boolean;
  }

  /**
   * Stops vibration in the specified mode. This API uses a promise to return the result.
   *
   * > **NOTE**
   * >
   * > This API is supported since API version 8 and deprecated since API version 9. You are advised to use 
   * > [vibrator.stopVibration]{@link vibrator.stopVibration(stopMode: VibratorStopMode)}<sup>9+</sup> instead.
   *
   * @permission ohos.permission.VIBRATE
   * @param { VibratorStopMode } stopMode - Mode to stop the vibration.
   * @returns { Promise<void> } Promise that returns the result.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @since 8 dynamiconly
   * @deprecated since 9
   * @useinstead vibrator.stopVibration(stopMode: VibratorStopMode)
   */
  function stop(stopMode: VibratorStopMode): Promise<void>;

  /**
   * Stops vibration in the specified mode. This API uses an asynchronous callback to return the result.
   *
   * > **NOTE**
   * >
   * > This API is supported since API version 8 and deprecated since API version 9. You are advised to use 
   * > [vibrator.stopVibration]{@link vibrator.stopVibration(stopMode: VibratorStopMode, callback: AsyncCallback<void>)}
   * > <sup>9+</sup> instead.
   *
   * @permission ohos.permission.VIBRATE
   * @param { VibratorStopMode } stopMode - Mode to stop the vibration.
   * @param { AsyncCallback<void> } callback - Callback used to return the result. If the vibration stops, **err** is 
   *     **undefined**; otherwise, **err** is an error object.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @since 8 dynamiconly
   * @deprecated since 9
   * @useinstead vibrator.stopVibration(stopMode: VibratorStopMode, callback: AsyncCallback<void>)
   */
  function stop(stopMode: VibratorStopMode, callback?: AsyncCallback<void>): void;

  /**
   * Checks whether HD vibration is supported.
   *
   * @returns { boolean } Whether HD vibration is supported. The value **true** indicates that HD vibration is
   *     supported, and the value **false** indicates the opposite.
   * @throws { BusinessError } 14600101 - Device operation failed.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 12 dynamic
   * @since 23 static
   */
  function isHdHapticSupported(): boolean;

  /**
   * Enumerates the preset vibration effect IDs. This type is used when the 
   * [vibrator.startVibration<sup>9+</sup>]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)}
   *  or [vibrator.stopVibration<sup>9+</sup>]{@link vibrator.stopVibration(stopMode: VibratorStopMode)} API is called 
   * to deliver the [VibratePreset]{@link vibrator.VibratePreset} vibration. This parameter supports a variety of values
   * , such as **haptic.clock.timer**. [HapticFeedback<sup>12+</sup>]{@link vibrator.HapticFeedback} provides several 
   * frequently used **EffectId** values.
   *
   * > **NOTE**
   * >
   * > Preset effects vary according to devices. You are advised to call 
   * > [vibrator.isSupportEffect]{@link vibrator.isSupportEffect(effectId: string)}<sup>10+</sup> to check whether the 
   * > device supports the preset effect before use.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 8 dynamic
   * @since 23 static
   */
  enum EffectId {
    /**
     * Vibration effect when a user adjusts the timer.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 8 dynamic
     * @since 23 static
     */
    EFFECT_CLOCK_TIMER = 'haptic.clock.timer'
  }

  /**
   * Defines the vibration effect. The frequency of the same vibration effect may vary depending on the vibrator, but 
   * the frequency trend remains consistent. These vibration effects are specific values of the **EffectId** parameter. 
   * For details about how to use them, see the sample code for delivering the 
   * [VibratePreset]{@link vibrator.VibratePreset} vibration effect using the 
   * [vibrator.startVibration<sup>9+</sup>]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)}
   *  or [vibrator.stopVibration<sup>9+</sup>]{@link vibrator.stopVibration(stopMode: VibratorStopMode)} API.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 12 dynamic
   * @since 23 static
   */
  enum HapticFeedback {
    /**
     * Soft vibration, low frequency.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 12 dynamic
     * @since 23 static
     */
    EFFECT_SOFT = 'haptic.effect.soft',

    /**
     * Hard vibration, medium frequency.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 12 dynamic
     * @since 23 static
     */
    EFFECT_HARD = 'haptic.effect.hard',

    /**
     * Sharp vibration, high frequency.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 12 dynamic
     * @since 23 static
     */
    EFFECT_SHARP = 'haptic.effect.sharp',

    /**
     * Vibration for a success notification.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    EFFECT_NOTICE_SUCCESS = 'haptic.notice.success',

    /**
     * Vibration for a failure notification.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    EFFECT_NOTICE_FAILURE = 'haptic.notice.fail',

    /**
     * Vibration for an alert.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    EFFECT_NOTICE_WARNING = 'haptic.notice.warning',

    /**
     * Vibration effect of the input method keyboard. The strength is 1 (minimum strength).
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    EFFECT_IME_STRENGTH1 = 'haptic.grade.normal.strength1',

    /**
     * Vibration effect of the input method keyboard. The strength is 2.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    EFFECT_IME_STRENGTH2 = 'haptic.grade.normal.strength2',

    /**
     * Vibration effect of the input method keyboard. The strength is 3 (medium strength).
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    EFFECT_IME_STRENGTH3 = 'haptic.grade.normal.strength3',

    /**
     * Vibration effect of the input method keyboard. The strength is 4.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    EFFECT_IME_STRENGTH4 = 'haptic.grade.normal.strength4',

    /**
     * Vibration effect of the input method keyboard. The strength is 5 (maximum strength).
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    EFFECT_IME_STRENGTH5 = 'haptic.grade.normal.strength5'
  }

  /**
   * Enumerates vibration stop modes. This type is used to specify the vibration stop mode when the 
   * [vibrator.stopVibration<sup>9+</sup>]{@link vibrator.stopVibration(stopMode: VibratorStopMode, callback: AsyncCallback<void>)}
   *  or [vibrator.stopVibration<sup>9+</sup>]{@link vibrator.stopVibration(stopMode: VibratorStopMode)} API is called. 
   * The stop mode must match that delivered in 
   * [VibrateEffect<sup>9+</sup>]{@link vibrator.VibrateEffect}.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 8 dynamic
   * @since 23 static
   */
  enum VibratorStopMode {
    /**
     * The vibration to stop is in **duration** mode.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 8 dynamic
     * @since 23 static
     */
    VIBRATOR_STOP_MODE_TIME = 'time',

    /**
     * The vibration to stop is in **EffectId** mode.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 8 dynamic
     * @since 23 static
     */
    VIBRATOR_STOP_MODE_PRESET = 'preset'
  }

  /**
   * Enumerates the vibration scenarios.
   *
   * **Atomic service API**: This API can be used in atomic services since API version 11.
   *
   * <!--RP1End-->
   *
   * @unionmember { 'unknown' } Unknown scenario, with the lowest priority. This parameter has a fixed value of **unknown**.
   * @unionmember { 'alarm' } Vibration for alarms. This parameter has a fixed value of **alarm**.
   * @unionmember { 'ring' } Vibration for ringing. This parameter has a fixed value of **ring**.
   * @unionmember { 'notification' } Vibration for notification. This parameter has a fixed value of **notification**.
   * @unionmember { 'communication' } Vibration for communication. This parameter has a fixed value of **communication**.
   * @unionmember { 'touch' } Vibration for touch. This parameter has a fixed value of **touch**.
   * @unionmember { 'media' } Vibration for media. This parameter has a fixed value of **media**.
   * @unionmember { 'physicalFeedback' } Vibration for physical feedback. This parameter has a fixed value of 
   *     **physicalFeedback**.
   * @unionmember { 'simulateReality' } Vibration for simulated reality. This parameter has a fixed value of 
   *     **simulateReality**.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @atomicservice [since 11]
   * @since 9 dynamic
   * @since 23 static
   */
  type Usage = 'unknown' | 'alarm' | 'ring' | 'notification' | 'communication' |
  'touch' | 'media' | 'physicalFeedback' | 'simulateReality';

  /**
   * Describes the vibration attribute.
   *
   * **Atomic service API**: This API can be used in atomic services since API version 11.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @atomicservice [since 11]
   * @since 9 dynamic
   * @since 23 static
   */
  interface VibrateAttribute {
    /**
     * Vibrator ID. The default value is **0**.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @atomicservice [since 11]
     * @since 9 dynamic
     * @since 23 static
     */
    id?: int;

    /**
     * Device ID. The default value is **-1**, indicating the local device. Since API version 19, you can use 
     * [getVibratorInfoSync]{@link vibrator.getVibratorInfoSync} or [on]{@link vibrator.on_vibratorStateChange} to query
     *  the device ID.
     * <br>**Atomic service API**: This API can be used in atomic services since API version 19.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @atomicservice
     * @since 19 dynamic
     * @since 23 static
     */
    deviceId?: int;

    /**
     * Vibration scenario. The default value is **unknown**. The value must be an enum defined in 
     * [Usage]{@link vibrator.Usage}.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @atomicservice [since 11]
     * @since 9 dynamic
     * @since 23 static
     */
    usage: Usage;

    /**
     * Indicates whether to bypass system management switches.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @systemapi
     * @since 12 dynamic
     * @since 23 static
     */
    systemUsage?: boolean;
  }

  /**
   * Defines the vibration effect. This parameter is required for 
   * [vibrator.startVibration9+]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)}
   * or [vibrator.startVibration9+]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute)}.
   *
   * @unionmember { VibrateTime } Triggers vibration based on a specified duration.
   *     <br>**Atomic service API**: This API can be used in atomic services since API version 11.
   * @unionmember { VibratePreset } Triggers vibration based on a preset effect.
   * @unionmember { VibrateFromFile } Triggers vibration based on a custom vibration configuration file. [since 10]
   * @unionmember { VibrateFromPattern } Triggers vibration based on a custom effect. [since 18]
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @atomicservice [since 11]
   * @since 9 dynamic
   * @since 23 static
   */
  type VibrateEffect = VibrateTime | VibratePreset | VibrateFromFile | VibrateFromPattern;

  /**
   * Represents vibration of the specified duration.
   *
   * **Atomic service API**: This API can be used in atomic services since API version 11.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @atomicservice [since 11]
   * @since 9 dynamic
   * @since 23 static
   */
  interface VibrateTime {
    /**
     * The value is **time**, indicating vibration of the specified duration.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @atomicservice [since 11]
     * @since 9 dynamic
     * @since 23 static
     */
    type: 'time';

    /**
     * Vibration duration, in ms. The value range is (0,1800000]. The maximum vibration duration varies with devices due
     *  to different component protection design specifications of drivers provided by different vendors. It is 
     * recommended that a single vibration duration be less than or equal to 10s to maximize user experience.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @atomicservice [since 11]
     * @since 9 dynamic
     * @since 23 static
     */
    duration: int;
  }

  /**
   * Represents the preset vibration effect. When 
   * [vibrator.startVibration<sup>9+</sup>]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)}
   *  or 
   * [vibrator.startVibration<sup>9+</sup>]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute)}
   *  is called, the value of 
   * [VibrateEffect<sup>9+</sup>]{@link vibrator.VibrateEffect} can be
   *  **VibratePreset**, indicating that the preset vibration effect is triggered.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 9 dynamic
   * @since 23 static
   */
  interface VibratePreset {
    /**
     * The value **preset** means that vibration is triggered based on the specified effect.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 9 dynamic
     * @since 23 static
     */
    type: 'preset';

    /**
     * Effect ID. The value is a string of a maximum of 64 characters. If the length exceeds 64 characters, the first 64
     *  characters are used.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 9 dynamic
     * @since 23 static
     */
    effectId: string;

    /**
     * Number of repeated vibrations. This parameter is optional. The default value is **1**.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 9 dynamic
     * @since 23 static
     */
    count?: int;

    /**
     * Vibration intensity. This parameter is optional. The value range is (0, 100]. The default value is **100**. If 
     * vibration intensity adjustment is not supported, the default vibration intensity will be used.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 12 dynamic
     * @since 23 static
     */
    intensity?: int;
  }

  /**
   * Represents a custom vibration pattern. It is supported only by certain devices. An error code will be returned if a
   *  device does not support this vibration mode. When 
   * [vibrator.startVibration<sup>9+</sup>]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)}
   *  or 
   * [vibrator.startVibration<sup>9+</sup>]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute)}
   *  is called, the value of 
   * [VibrateEffect<sup>9+</sup>]{@link vibrator.VibrateEffect} can be
   *  **VibrateFromFile**, indicating that a custom vibration pattern is triggered.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 10 dynamic
   * @since 23 static
   */
  interface VibrateFromFile {
    /**
     * The value **file** means vibration according to a vibration configuration file.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 10 dynamic
     * @since 23 static
     */
    type: 'file';

    /**
     * File descriptor (FD) of the vibration configuration file.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 10 dynamic
     * @since 23 static
     */
    hapticFd: HapticFileDescriptor;
  }

  /**
   * Describes the FD of a custom vibration configuration file. Ensure that the file is available, and the parameters in
   *  it can be obtained from the sandbox path through the 
   * [fileIo.open](docroot://reference/apis-core-file-kit/js-apis-file-fs.md#fileioopen) API or from the HAP resource 
   * through the 
   * [getRawFd]{@link @ohos.resourceManager:resourceManager.ResourceManager.getRawFd(path: string, callback: _AsyncCallback<RawFileDescriptor>)}
   *  API. The application scenario is as follows: The vibration sequence is stored in a file and vibration needs to be 
   * triggered based on the offset and length. For details about the storage format of the vibration sequence, see 
   * [Vibration Effect Description](docroot://device/sensor/vibrator-guidelines.md#vibration-effect-description).
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 10 dynamic
   * @since 23 static
   */
  interface HapticFileDescriptor {
    /**
     * FD of the custom vibration configuration file.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 10 dynamic
     * @since 23 static
     */
    fd: int;

    /**
     * Offset from the start position of the file, in bytes. The default value is the start position of the file, and 
     * the value cannot exceed the valid range of the file.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 10 dynamic
     * @since 23 static
     */
    offset?: long;

    /**
     * Resource length, in bytes. The default value is the length from the offset position to the end of the file, and 
     * the value cannot exceed the valid range of the file.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 10 dynamic
     * @since 23 static
     */
    length?: long;
  }

  /**
   * Enumerates vibration event types.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 18 dynamic
   * @since 23 static
   */
  enum VibratorEventType {
    /**
     * Long vibration.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    CONTINUOUS = 0,

    /**
     * Short vibration.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    TRANSIENT = 1,
  }

  /**
   * Defines the gain relative to the vibration intensity.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 18 dynamic
   * @since 23 static
   */
  interface VibratorCurvePoint {
    /**
     * Start time offset, in milliseconds.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    time: int;

    /**
     * Gain relative to the vibration intensity. This parameter is optional. The value range is [0,100%]. If this 
     * parameter is left empty, the default value is **1**.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    intensity?: double;
    /**
     * Change relative to the vibration frequency. This parameter is optional. The value range is [-100,100]. If this 
     * parameter is left empty, the default value is **0**.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    frequency?: int;
  }

  /**
   * Enumerates vibration events.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 18 dynamic
   * @since 23 static
   */
  interface VibratorEvent {
    /**
     * Vibration event type.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    eventType: VibratorEventType;

    /**
     * Vibration start time, in ms. The value range is [0,1800000].
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    time: int;

    /**
     * Vibration duration, in ms. This parameter is optional. The value is an integer in the range (0, 5000]. The 
     * default value is **48** for short vibration and **1000** for long vibration.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    duration?: int;

    /**
     * Vibration intensity. This parameter is optional. The value range is [0,100]. If this parameter is left empty, the
     *  default value is **100**.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    intensity?: int;

    /**
     * Vibration frequency. This parameter is optional. The value range is [0,100]. If this parameter is left empty, the
     *  default value is **50**.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    frequency?: int;

    /**
     * Channel number. This parameter is optional. The value range is [0,2]. If this parameter is left empty, the 
     * default value is **0**.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    index?: int;

    /**
     * Adjustment points of the vibration curve.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    points?: Array<VibratorCurvePoint>;
  }

  /**
   * Defines the vibration sequence.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 18 dynamic
   * @since 23 static
   */
  interface VibratorPattern {
    /**
     * Absolute start time of the vibration, in milliseconds.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    time: int;

    /**
     * Array of vibration events.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    events: Array<VibratorEvent>;
  }

  /**
   * Defines the parameters for continuous vibration.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 18 dynamic
   * @since 23 static
   */
  interface ContinuousParam {
    /**
     * Vibration intensity. This parameter is optional. The value range is [0,100]. If this parameter is left empty, the
     *  default value is **100**.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    intensity?: int;

    /**
     * Vibration frequency. This parameter is optional. The value range is [0,100]. If this parameter is left empty, the
     *  default value is **50**.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    frequency?: int;

    /**
     * Adjustment points of the vibration curve.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    points?: VibratorCurvePoint[];

    /**
     * Channel number. This parameter is optional. The value range is [0,2]. If this parameter is left empty, the 
     * default value is **0**.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    index?: int;
  }

  /**
   * Defines the parameters for transient vibration.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 18 dynamic
   * @since 23 static
   */
  interface TransientParam {
    /**
     * Vibration intensity. This parameter is optional. The value range is [0,100]. If this parameter is left empty, the
     *  default value is **100**.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    intensity?: int;

    /**
     * Vibration frequency. This parameter is optional. The value range is [0,100]. If this parameter is left empty, the
     *  default value is **50**.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    frequency?: int;

    /**
     * Channel number. This parameter is optional. The value range is [0,2]. If this parameter is left empty, the 
     * default value is **0**.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    index?: int;
  }

  /**
   * Provides methods for adding continuous and transient vibration events and generating a **VibratorPattern** object.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @name VibratorPatternBuilder
   * @since 18 dynamic
   * @since 23 static
   */
  class VibratorPatternBuilder {
    /**
     * Adds a continuous vibration event. After the event is added, use the 
     * [build]{@link vibrator.VibratorPatternBuilder#build} method to generate a 
     * [VibratorPattern]{@link vibrator.VibratorPattern} object.
     *
     * @param { int } time - Start time of the long vibration event, in ms. The value range is [0, 1800000].
     * @param { int } duration - Duration of the long vibration event, in ms. The value range is (0,5000].
     * @param { ContinuousParam } [options] - Optional parameters.
     * @returns { VibratorPatternBuilder } **VibratorPatternBuilder** object representing a long vibration event.
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
     *     <br> 2. Incorrect parameter types; 3. Parameter verification failed.
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    addContinuousEvent(time: int, duration: int, options?: ContinuousParam): VibratorPatternBuilder;

    /**
     * Adds a transient vibration event. After the event is added, use the 
     * [build]{@link vibrator.VibratorPatternBuilder#build} method to generate a 
     * [VibratorPattern]{@link vibrator.VibratorPattern} object.
     *
     * @param { int } time - Start time of the short vibration event, in ms. The value range is [0, 1800000].
     * @param { TransientParam } [options] - Optional parameters.
     * @returns { VibratorPatternBuilder } **VibratorPatternBuilder** object representing a short vibration event.
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
     *     <br> 2. Incorrect parameter types; 3. Parameter verification failed.
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    addTransientEvent(time: int, options?: TransientParam): VibratorPatternBuilder;

    /**
     * Constructor used to create a **VibratorPattern** object, which determines the vibration sequence of short or long
     *  events.
     *
     * @returns { VibratorPattern } **VibratorPattern** object.
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    build(): VibratorPattern;
  }

  /**
   * Defines the custom vibration effect.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 18 dynamic
   * @since 23 static
   */
  interface VibrateFromPattern {
    /**
     * If the value is **pattern**, the vibrator vibrates based on the specified pattern.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    type: 'pattern';

    /**
     * Array of vibration events.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    pattern: VibratorPattern;
  }

  /**
   * Defines the vibrator parameters. If **VibratorInfoParam** is left unspecified, an API applies to all vibrators of 
   * the local device by default.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 19 dynamic
   * @since 23 static
   */
  interface VibratorInfoParam {
    /**
     * Device ID. The default value is **-1**, indicating the local device. Since API version 19, you can use 
     * [getVibratorInfoSync]{@link vibrator.getVibratorInfoSync} or [on]{@link vibrator.on_vibratorStateChange} to query
     *  the device ID.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 19 dynamic
     * @since 23 static
     */
    deviceId?: int;
    /**
     * Vibrator ID. The default value is **0**, which indicates all vibrators of the local device. Since API version 19,
     *  you can use [getVibratorInfoSync]{@link vibrator.getVibratorInfoSync} or 
     * [on]{@link vibrator.on_vibratorStateChange} to query the vibrator ID.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 19 dynamic
     * @since 23 static
     */
    vibratorId?: int;
  }

  /**
   * Defines the vibrator information.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 19 dynamic
   * @since 23 static
   */
  interface VibratorInfo {
    /**
     * Device ID.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 19 dynamic
     * @since 23 static
     */
    deviceId: int;

    /**
     * Vibrator ID.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 19 dynamic
     * @since 23 static
     */
    vibratorId: int;

    /**
     * Device name.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 19 dynamic
     * @since 23 static
     */
    deviceName: string;

    /**
     * Whether HD vibration is supported. The value **true** indicates that HD vibration is supported, and the value 
     * **false** indicates the opposite.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 19 dynamic
     * @since 23 static
     */
    isHdHapticSupported: boolean;

    /**
     * Indicates whether vibration intensity adjustment is supported. The value **true** indicates that vibration
     * intensity adjustment is supported, and the value **false** indicates that vibration intensity adjustment is not
     * supported.
     * Default value: false.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    isSupportIntensity?: boolean;

    /**
     * Whether the device is a local device. The value **true** indicates that the device is a local device, and the 
     * value **false** indicates the opposite.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 19 dynamic
     * @since 23 static
     */
    isLocalVibrator: boolean;
  }

  /**
   * Queries the vibrator list of one or all devices.
   *
   * @param { VibratorInfoParam } [param] - Vibrator parameters, such as the specified device and vibrator. If this
   *     parameter is left unspecified, this API applies to all vibrators of the local device by default.
   * @returns { Array<VibratorInfo> } Vibrator information.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 19 dynamic
   * @since 23 static
   */
  function getVibratorInfoSync(param?: VibratorInfoParam): Array<VibratorInfo>;

  /**
   * Enables listening for vibrator status changes.
   *
   * @param { 'vibratorStateChange' } type - Event type. The value **vibratorStateChange** indicates a vibrator online/
   *     offline event.
   * @param { Callback<VibratorStatusEvent> } callback - Callback used to return the vibrator status change event.
   * @throws { BusinessError } 14600101 - Device operation failed.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @since 19 dynamic
   */
  function on(type: 'vibratorStateChange', callback: Callback<VibratorStatusEvent>): void;

  /**
   * Disables listening for vibrator status changes.
   *
   * @param { 'vibratorStateChange' } type - Event type. The value **vibratorStateChange** indicates a vibrator online/
   *     offline event.
   * @param { Callback<VibratorStatusEvent> } [callback] - Callback used to return the vibrator status change event. If
   *     this parameter is not specified, all callbacks of vibrator status change events will be unregistered.
   * @throws { BusinessError } 14600101 - Device operation failed.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @since 19 dynamic
   */
  function off(type: 'vibratorStateChange', callback?: Callback<VibratorStatusEvent>): void;

  /**
   * Register a callback function to be called when a vibrator plugin or unplug event occurs.
   *
   * @param { Callback<VibratorStatusEvent> } callback - The callback function to be executed when
   *     <br> the event is triggered.
   * @throws { BusinessError } 14600101 - Device operation failed.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @since 23 static
   */
  function onVibratorStateChange(callback: Callback<VibratorStatusEvent>): void;

  /**
   * Unregister a callback function for vibrator plugin or unplug events.
   *
   * @param { Callback<VibratorStatusEvent> } [callback] - The callback function to be removed from the event listener.
   * @throws { BusinessError } 14600101 - Device operation failed.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @since 23 static
   */
  function offVibratorStateChange(callback?: Callback<VibratorStatusEvent>): void;

  /**
   * Defines the vibrator status change event.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @since 19 dynamic
   * @since 23 static
   */
  interface VibratorStatusEvent {
    /**
     * Timestamp when the event is reported, in milliseconds.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @since 19 dynamic
     * @since 23 static
     */
    timestamp: long;

    /**
     * Device ID.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @since 19 dynamic
     * @since 23 static
     */
    deviceId: int;

    /**
     * Number of vibrators on the device.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @since 19 dynamic
     * @since 23 static
     */
    vibratorCount: int;

    /**
     * Vibrator status. The value **true** indicates that the device is online, and the value **false** indicates the 
     * opposite.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @since 19 dynamic
     * @since 23 static
     */
    isVibratorOnline: boolean;
  }
}

export default vibrator;