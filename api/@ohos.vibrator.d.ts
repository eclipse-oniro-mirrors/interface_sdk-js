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
 * @file Vibrator
 * @kit SensorServiceKit
 */

import { AsyncCallback, Callback } from './@ohos.base';

/**
 * The **vibrator** module is a device vibration control module in Sensor Service Kit. This module provides precise control over device vibration. It allows you to trigger vibration based on the specified duration, preset effect, custom configuration file, or custom vibration pattern, and to stop vibration in a specified pattern or all patterns.
 * In addition, this module provides capabilities such as querying vibration effects, querying vibration information, and listening for vibrator status changes.
 * The **vibrator** module is mainly used to enhance user interaction experience by providing intuitive physical feedback for apps through tactile perception. Typical use scenarios are as follows:
 *
 * - Interaction feedback: short vibration feedback for haptic controls such as tapping, long press, swiping, and dragging. You are advised to use the preset effects in **VibratePreset** to ensure consistency with the overall vibration style of the system.
 * - Notification reminder: vibration reminders for notifications, incoming calls, alarms, and other scenarios.
 * - Games and multimedia: In complex scenarios such as game operation feedback and emoticon simulation effects, you are advised to use **VibrateFromFile** or **VibrateFromPattern** to customize vibration effects.
 * - Multi-device collaboration: In distributed scenarios, you can specify the device ID and vibrator ID to control the vibration of a remote device.
 * The core capabilities of the **vibrator** module focus on starting and stopping vibration. The overall usage process is as follows:
 * Process of starting vibration:
 *
 * 1. To use a preset vibration effect (**VibratePreset**), you are advised to call [vibrator.isSupportEffect]{@link vibrator.isSupportEffect(effectId: string, callback: AsyncCallback<boolean>)}
 * or [vibrator.isSupportEffectSync]{@link vibrator.isSupportEffectSync} to check whether the device supports the effect. To use a custom vibration configuration file (**VibrateFromFile**),
 * you are advised to check whether the device supports the custom vibration mode. You can call [vibrator.isHdHapticSupported]{@link vibrator.isHdHapticSupported} to check whether high-definition vibration is supported.
 * To use a custom vibration pattern (**VibrateFromPattern**), you need to use [VibratorPatternBuilder]{@link vibrator.VibratorPatternBuilder} to build a vibration sequence first.
 * 2. To start vibration by calling [vibrator.startVibration]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)},
 * you need to specify both **VibrateEffect** and **VibrateAttribute**. The **usage** parameter determines the vibration scenario type. Different scenario types are controlled by different system vibration switch rules.
 * Process of stopping vibration:
 *
 * - Stop vibration for a specified duration or preset effect.
 * Call [vibrator.stopVibration]{@link vibrator.stopVibration(stopMode: VibratorStopMode, callback: AsyncCallback<void>)} (API
 *  version 9) and pass the corresponding **VibratorStopMode**.
 * - Stop custom vibration (**VibrateFromFile** or **VibrateFromPattern**). Call [vibrator.stopVibration]{@link vibrator.stopVibration()} (version with no parameters since API version
 * 10) to stop vibration in all modes.
 * - Stop vibration in all modes. Call [vibrator.stopVibration]{@link vibrator.stopVibration()} (version with no parameters) or
 * [vibrator.stopVibrationSync]{@link vibrator.stopVibrationSync} (synchronous version).
 * - Stop vibrator vibration on a specified device. Call [vibrator.stopVibration]{@link vibrator.stopVibration(param?: VibratorInfoParam)}.
 * Since API version 19+, pass **VibratorInfoParam**.
 * Multi-vibrator device scenarios:
 * Since API version 19, multi-device and multi-vibrator scenarios are supported. You can call [vibrator.getVibratorInfoSync]{@link vibrator.getVibratorInfoSync} to query vibrator information and call
 * [vibrator.on]{@link vibrator.on_vibratorStateChange} to listen for vibrator status changes. Based on the information, you can dynamically select a vibrator to trigger vibration.
 * Vibration effect types:
 * | Vibration Effect Type | Scenario | Personalization Degree | Recommendation Priority |
 * | --- | --- | --- | --- |
 * | VibratePreset | Short vibration scenarios in interactive feedback (such as tapping, long-pressing, sliding, and dragging). | Low. Use the preset effect. | Recommended. The effect is consistent with the overall vibration feedback experience of the system. |
 * | VibrateFromFile | Complex effect scenarios (such as realistic effects of emoji packs, or feedback for in-game actions/mechanics). | High. The vibration configuration file can be customized. | Applicable to scenarios that require fine vibration. |
 * | VibrateFromPattern | Same as **VibrateFromFile**, but more flexible. | High. The combination of vibration event arrays is supported. | Applicable to scenarios that require dynamic combination of vibration events. |
 * | VibrateTime | Vibration of the basic duration. Only the start and stop need to be controlled in this scenario. | Low. The intensity and frequency cannot be adjusted. | Only basic function requirements are met. |
 *
 * @syscap SystemCapability.Sensors.MiscDevice
 * @crossplatform [since 22]
 * @atomicservice [since 11]
 * @since 8 dynamic
 * @since 23 static
 */
declare namespace vibrator {
  /**
   * Starts vibration with the specified effect and attribute.
   *
   * > **NOTE**
   * >
   * > This API is supported since API version 8 and deprecated since API version 9. You are advised to use
   * > [vibrator.startVibration]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)}
   * > instead.
   *
   * @permission ohos.permission.VIBRATE
   * @param { number } duration - Vibration duration, in ms. The value must be an integer within the range of (0,1800000]. The maximum vibration duration varies with devices due to different component protection design specifications of drivers provided by different vendors. It is recommended that a single vibration duration
   *     be less than or equal to 10,000 ms (10s) to maximize user experience.
   * @param { AsyncCallback<void> } callback - Callback used to return the result. If the vibration starts, **err** is **undefined**; otherwise, **err** is an error object. Use scenarios: If this parameter is not specified, only the vibration is triggered and the callback result is not obtained.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @since 8 dynamiconly
   * @deprecated since 9
   * @useinstead vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)
   */
  function vibrate(duration: number, callback?: AsyncCallback<void>): void;

  /**
   * Starts vibration with the specified effect and attribute.
   *
   * > **NOTE**
   * >
   * > This API is supported since API version 8 and deprecated since API version 9. You are advised to use
   * > [vibrator.startVibration]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute)} instead.
   *
   * @permission ohos.permission.VIBRATE
   * @param { number } duration - Vibration duration, in ms. The value must be an integer within the range of (0,1800000]. The maximum vibration duration varies with devices due to different component protection design specifications of drivers provided by different vendors. It is recommended that a single vibration duration
   *     be less than or equal to 10,000 ms (10s) to maximize user experience.
   * @returns { Promise<void> } Promise used to return the result. If the API is called successfully, the promise returns a value through **resolve**, indicating that the vibration is started successfully. If the call fails, the promise returns an error object through **reject**. The error object contains the error code and error message.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @since 8 dynamiconly
   * @deprecated since 9
   * @useinstead vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute)
   */
  function vibrate(duration: number): Promise<void>;

  /**
   * Starts vibration with the preset effect and attribute.
   *
   * > **NOTE**
   * >
   * > This API is supported since API version 8 and deprecated since API version 9. You are advised to use
   * > [vibrator.startVibration]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute)} instead.
   *
   * @permission ohos.permission.VIBRATE
   * @param { EffectId } effectId - Preset vibration effect ID. The value can contain a maximum of 64 characters. If the length exceeds 64 characters, the first 64 characters are used. You are advised to use
   *     [vibrator.isSupportEffect]{@link vibrator.isSupportEffect(effectId: string, callback: AsyncCallback<boolean>)} or
   *     [vibrator.isSupportEffectSync]{@link vibrator.isSupportEffectSync} to check whether the effect is supported.
   * @returns { Promise<void> } Promise used to return the result. If the API is called successfully, the promise returns a value through **resolve**, indicating that the vibration is started successfully. If the call fails, the promise returns an error object through **reject**. The error object contains the error code and error message.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @since 8 dynamiconly
   * @deprecated since 9
   * @useinstead vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute)
   */
  function vibrate(effectId: EffectId): Promise<void>;

  /**
   * Starts vibration with the specified effect and attribute.
   *
   * > **NOTE**
   * >
   * > This API is supported since API version 8 and deprecated since API version 9. You are advised to use
   * > [vibrator.startVibration]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)}
   * > instead.
   *
   * @permission ohos.permission.VIBRATE
   * @param { EffectId } effectId - Preset vibration effect ID. The value can contain a maximum of 64 characters. If the length exceeds 64 characters, the first 64 characters are used. You are advised to use
   *     [vibrator.isSupportEffect]{@link vibrator.isSupportEffect(effectId: string, callback: AsyncCallback<boolean>)} or
   *     [vibrator.isSupportEffectSync]{@link vibrator.isSupportEffectSync} to check whether the effect is supported.
   * @param { AsyncCallback<void> } callback - Callback used to return the result. If the vibration starts, **err** is **undefined**; otherwise, **err** is an error object. Use scenarios: If this parameter is not specified, only the vibration is triggered and the callback result is not obtained.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @since 8 dynamiconly
   * @deprecated since 9
   * @useinstead vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)
   */
  function vibrate(effectId: EffectId, callback?: AsyncCallback<void>): void;

  /**
   * Starts vibration with the specified effect and attribute. This API uses an asynchronous callback to return the result.
   * This function is applicable to scenarios where tactile feedback is required for user interaction, vibration reminders are needed for events such as notifications and alarms, or immersive vibration experience is desired in games and multimedia. After the API is successfully called, the vibrator will start to vibrate based on the specified effect and attribute. If the same vibrator is already vibrating, the new request will be processed based on the system priority rules.
   * The **vibrator.startVibration** (**#vibratorstartvibration9-1**) is also provided when the API uses a promise to return the result. You can choose either version based on your preference for the callback style.
   *
   * @permission ohos.permission.VIBRATE
   * @param { VibrateEffect } effect - Vibration effect. The following options are supported:<br>1. [VibratePreset]{@link vibrator.VibratePreset}: triggers vibration according to preset vibration effects. This mode is suitable
   *     for short vibration scenarios in interactive feedback (such as tapping, long-pressing, sliding, and dragging). This API is recommended to maintain consistency with the system's overall vibration feedback experience. <br>2. [VibrateFromFile]{@link vibrator.VibrateFromFile}: triggers vibration according to the custom vibration configuration file.
   *     This mode is suitable for interactive feedback in complex scenarios (such as realistic effects triggered by emoji packs, or feedback for in-game actions/mechanics).<br>3. [VibrateTime]{@link vibrator.VibrateTime}: triggers vibration of the specified duration,
   *     providing basic control over the start and stop of vibration. This mode does not support customization of vibration intensity, frequency, or other parameters. As a result, the vibration adjustment is relatively coarse and not suitable for delivering a refined experience.<br/>4.
   *     [VibrateFromPattern<sup>18+</sup>]{@link vibrator.VibrateFromPattern}: starts vibration according to a custom vibration pattern. The usage scenario is the same as **VibrateFromFile**.
   *     **VibrateFromFile** utilizes predefined effects in a custom configuration file, passing specific vibration events to the API via file descriptors. By contrast, **VibrateFromPattern** enables more flexible vibration event combinations, delivering them to the API as a vibration event array. <br/>
   * @param { VibrateAttribute } attribute - Vibration attribute, which specifies the vibrator ID, device ID, and vibration usage scenario. The **usage** parameter in **attribute** determines the vibration scenario type. Different scenario types are controlled by different system vibration switch rules.
   *     You need to select a proper value for **usage** based on the actual service scenario.
   * @param { AsyncCallback<void> } callback - Callback used to return the result. If the operation is successful, **err** is **undefined**; otherwise, **err** is an error object, which contains the error code and error information. The callback result can be used to check whether the vibration is started successfully. If the vibration fails to be started, you can rectify the fault
   *     based on the error code.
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
   * Starts vibration with the specified effect and attribute. This API uses a promise to return the result.
   * This method is applicable to interactive tactile feedback, event vibration notifications, and immersive vibration scenarios such as games and multimedia. If this API is called successfully, the promise returns no value through **resolve**. If the call fails, the promise returns an error object through **reject**. If the same vibrator is already vibrating, the new request will be processed based on the system priority rules.
   * The **vibrator.startVibration** (**#vibratorstartvibration9**) is also provided when the API uses a callback to return the result. You can choose either version based on your preference for the callback style.
   *
   * @permission ohos.permission.VIBRATE
   * @param { VibrateEffect } effect - Vibration effect. The following options are supported:<br>1. [VibratePreset]{@link vibrator.VibratePreset}: triggers vibration according to preset vibration effects. This mode is suitable
   *     for short vibration scenarios in interactive feedback (such as tapping, long-pressing, sliding, and dragging). This API is recommended to maintain consistency with the system's overall vibration feedback experience. <br>2. [VibrateFromFile]{@link vibrator.VibrateFromFile}: triggers vibration according to the custom vibration configuration file.
   *     This mode is suitable for interactive feedback in complex scenarios (such as realistic effects triggered by emoji packs, or feedback for in-game actions/mechanics).<br>3. [VibrateTime]{@link vibrator.VibrateTime}: triggers vibration of the specified duration,
   *     providing basic control over the start and stop of vibration. This mode does not support customization of vibration intensity, frequency, or other parameters. As a result, the vibration adjustment is relatively coarse and not suitable for delivering a refined experience.<br/>4.
   *     [VibrateFromPattern<sup>18+</sup>]{@link vibrator.VibrateFromPattern}: starts vibration according to a custom vibration pattern. The usage scenario is the same as **VibrateFromFile**.
   *     **VibrateFromFile** utilizes predefined effects in a custom configuration file, passing specific vibration events to the API via file descriptors. By contrast, **VibrateFromPattern** enables more flexible vibration event combinations, delivering them to the API as a vibration event array.
   * @param { VibrateAttribute } attribute - Vibration attribute, which specifies the vibrator ID, device ID, and vibration usage scenario. The **usage** parameter in **attribute** determines the vibration scenario type. Different scenario types are controlled by different system vibration switch rules.
   *     You need to select a proper value for **usage** based on the actual service scenario.
   * @returns { Promise<void> } Promise that returns no value. If the API is called successfully, the promise returns a value through **resolve**, indicating that the vibration is started successfully. If the call fails, the promise returns an error object through **reject**. The error object contains the error code and error message, which can
   *     be used to locate the cause of the vibration startup failure.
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
   * Stops vibration in the specified mode. If the API is called successfully, the vibrator stops vibrating in the specified mode. This API returns the result asynchronously through a promise.
   * Stops the vibration of the specified duration triggered by **VibrateTime** or the preset vibration triggered by **VibratePreset**. If the API is called successfully, the promise returns a value through **resolve**. If the API fails to be called, an error object is returned. If no vibration is in progress, a success message is returned. To stop custom vibration
   * (**VibrateFromFile** and **VibrateFromPattern**, use **vibrator.stopVibration** (**#vibratorstopvibration10-1**). The value of **stopMode** must match the type of
   * **VibrateEffect** used to start the vibration. Otherwise, the vibration cannot be stopped. **VibrateTime** corresponds to **VIBRATOR_STOP_MODE_TIME**, and **VibratePreset** corresponds to **VIBRATOR_STOP_MODE_PRESET**.
   *
   * @permission ohos.permission.VIBRATE
   * @param { VibratorStopMode } stopMode - Specified vibration stop mode, which is used to stop vibration in the specified mode. The following modes are supported:<br>**VIBRATOR_STOP_MODE_TIME**:
   *     used to stop vibration of the [VibrateTime]{@link vibrator.VibrateTime} type with the specified duration.<br>**VIBRATOR_STOP_MODE_PRESET**:
   *     used to stop vibration of the [VibratePreset]{@link vibrator.VibratePreset} type with the preset effect. <br>To stop custom vibration
   *     ([VibrateFromFile]{@link vibrator.VibrateFromFile} and [VibrateFromPattern]{@link vibrator.VibrateFromPattern}), use
   *     [vibrator.stopVibration<sup>10+</sup>]{@link vibrator.stopVibration()}. The value of **stopMode** must match the **VibrateEffect** type used to start vibration. Otherwise, the stop operation may fail.
   * @returns { Promise<void> } Promise used to return the result. If the API is called successfully, the promise returns a value through **resolve**, indicating that the vibration is stopped successfully. If the call fails, the promise returns an error object through **reject**. The error object contains the error code and error message, which can be used to locate the cause of the vibration stop failure.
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
   * Stops vibration in the specified mode. If the API is called successfully, the vibrator stops vibrating in the specified mode. This API uses an asynchronous callback to return the result.
   * The value of **stopMode** must match the **VibrateEffect** type used to start vibration. **VIBRATOR_STOP_MODE_TIME** is used to stop vibration of the **VibrateTime** type, and **VIBRATOR_STOP_MODE_PRESET**
   * is used to stop vibration of the **VibratePreset** type. Otherwise, the stop operation may be invalid. If the API is called successfully, the vibration in the specified mode stops. If no vibration is in progress, a success message is returned. This API cannot stop custom vibration (**VibrateFromFile** and **VibrateFromPattern**). To stop custom
   * vibration or vibration in all modes, use **vibrator.stopVibration** (**#vibratorstopvibration10**).
   *
   * @permission ohos.permission.VIBRATE
   * @param { VibratorStopMode } stopMode - Specified vibration stop mode, which is used to stop vibration in the specified mode. The following modes are supported:<br>**VIBRATOR_STOP_MODE_TIME**:
   *     used to stop vibration of the [VibrateTime]{@link vibrator.VibrateTime} type with the fixed duration.<br>**VIBRATOR_STOP_MODE_PRESET**:
   *     used to stop vibration of the [VibratePreset]{@link vibrator.VibratePreset} type with the preset effect. <br>To stop custom vibration
   *     ([VibrateFromFile]{@link vibrator.VibrateFromFile} and [VibrateFromPattern]{@link vibrator.VibrateFromPattern}), use
   *     [vibrator.stopVibration<sup>10+</sup>]{@link vibrator.stopVibration(callback: AsyncCallback<void>)}. The value of **stopMode** must match
   *     the **VibrateEffect** type used to start vibration. Otherwise, the stop operation may fail.
   * @param { AsyncCallback<void> } callback - Callback used to return the result. If the vibration stops, **err** is **undefined**; otherwise, **err** is an error object. The callback result can be used to check whether the vibration is stopped successfully.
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
   * Stops vibration in all modes. If the API is called successfully, the vibrator stops vibrating. This API uses an asynchronous callback to return the result.
   * This method is used to stop all types of vibration on the device (including **VibrateTime**, **VibratePreset**, **VibrateFromFile**, and **VibrateFromPattern**). This API is applicable to scenarios where all types of vibration need to be stopped immediately, such as when an app exits or a page is switched. Unlike
   * **vibrator.stopVibration** (**#vibratorstopvibration9**) which requires the stop mode to be specified, this method does not require the stop mode to be specified and can stop all types of vibration, including custom vibration.
   *
   * @permission ohos.permission.VIBRATE
   * @param { AsyncCallback<void> } callback - Callback used to return the result. If the vibrator stops vibration successfully, **err** is **undefined**; otherwise, **err** is an error object, which contains the error code and error information. The callback result can be used to check whether all types of vibration are stopped successfully.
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
   * Stops vibration in all modes. If the API is called successfully, the vibrator stops vibrating. This API returns the result asynchronously through a promise.
   * This method is used to stop all types of vibration on the device (including **VibrateTime**, **VibratePreset**, **VibrateFromFile**, and **VibrateFromPattern**). This API is applicable to scenarios where all types of vibration need to be stopped immediately, such as when an app exits or a page is switched. If the API is called successfully,
   * the promise returns a value through **resolve**. If the operation fails, an error object is returned. Unlike **vibrator.stopVibration** (**#vibratorstopvibration9-1**) which requires the stop mode to be specified, this method does not require the stop mode to be specified
   * and can stop all types of vibration, including custom vibration.
   *
   * @permission ohos.permission.VIBRATE
   * @returns { Promise<void> } Promise used to return the result. If the API is called successfully, the promise returns a value through **resolve**, indicating that all types of vibration are stopped successfully. If the call fails, the promise returns an error object through **reject**. The error object contains the error code and error message, which can be used to locate the cause of the vibration stop failure.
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
   * Stops any form of vibrator vibration. If the API is called successfully, the vibrator stops vibrating. This API is a synchronous API. It blocks the main thread until the vibration stops, which may affect UI interaction. Exercise caution when using this API.
   * Use this API when you need to stop all types of vibration immediately and do not care about the asynchronous callback result. This API is suitable for scenarios that require high real-time performance (for example, emergency vibration interruption). After the API is called successfully, all ongoing vibrator vibration on the device stops immediately. If the call fails, an exception will be thrown. You need to use **try catch** to catch the exception. Compared with the asynchronous version
   * [vibrator.stopVibration]{@link vibrator.stopVibration()}, this API is a synchronous API that directly returns the result without a callback, but it will block the main thread. You are advised to use this API in a non-UI thread or preferentially use the asynchronous version in the UI thread
   * to avoid affecting interaction response.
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
   * Stops vibration of a specified device. If no parameters are passed, this API stops all vibrators of the local device by default. This API returns the result asynchronously through a promise.
   * This method is used to stop vibration of a specified device or vibrator in a multi-device and multi-vibrator scenario. If no parameter is passed, this API stops all vibrators of the local device by default. If **VibratorInfoParam** is passed, a specific vibrator of a remote device can be specified. If the API is called successfully, the promise returns a value through **resolve**. If the operation fails, an error object is returned. Compared with
   * **vibrator.stopVibration** (**#vibratorstopvibration10-1**) with no parameters passed, this API adds the optional parameter **VibratorInfoParam** to specify the vibrator to stop. **vibrator.stopVibration** stops all vibrators of the local device.
   *
   *
   * @permission ohos.permission.VIBRATE
   * @param { VibratorInfoParam } [param] - Information about the device and vibrator whose vibration needs to be stopped. If no parameter is passed, all types of vibration on the local device is stopped by default. The default value of **deviceId** is **-1** (local device), and the default value of **vibratorId** is **0** (all vibrators on the device).
   * You can obtain the values of **deviceId** and **vibratorId** by calling [vibrator.getVibratorInfoSync]{@link vibrator.getVibratorInfoSync} or
   *     [vibrator.on]{@link vibrator.on_vibratorStateChange}.
   * @returns { Promise<void> } Promise used to return the result. If the API is called successfully, the promise returns a value through **resolve**, indicating that the vibration of a specified device is stopped successfully. If the call fails, the promise returns an error object through **reject**. The error object contains the error code and error message, which can be used to locate the cause of the vibration stop failure.
   *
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
   * Checks whether the current device supports the preset vibration effect specified by the effect ID. This API uses an asynchronous callback to return the result.
   * This API is used when you need to check whether the current device supports the specified preset vibration effect before triggering the effect. Different devices may have different preset vibration effects. Therefore, you are advised to call this API to query the preset vibration effect before using the **VibratePreset** type of
   * [vibrator.startVibration]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)}
   * to avoid poor vibration effect on unsupported devices. After the API is successfully called, a boolean value is returned through the callback. If **true** is returned, the device supports the effect ID and can directly use it in **startVibration**.
   * If **false** is returned, the device does not support the effect ID. In this case, using the effect ID to trigger vibration may result in poor effect or no vibration.
   *
   * @param { string } effectId - ID of the preset vibration effect to be confirmed. The value can contain a maximum of 64 characters. If the length exceeds 64 characters, the first 64 characters are used. Use scenarios: The preset vibration effects may vary depending on the device. You need to pass the specific effect ID to check whether the effect is supported. For details about the values, see
   *     [EffectId]{@link vibrator.EffectId} and [HapticFeedback]{@link vibrator.HapticFeedback}.
   * @param { AsyncCallback<boolean> } callback - Callback used to return the result. If **true** is returned, the device supports the effect ID and the effect ID can be used in
   *     [startVibration]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)}.
   *     If **false** is returned, the device does not support the effect ID, and using the effect ID to trigger vibration may result in poor effect.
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
   * Checks whether the current device supports the preset vibration effect specified by the effect ID. This API returns the result asynchronously through a promise.
   * This API is used when you need to check whether the current device supports the specified preset vibration effect before triggering the effect. The functionality is the same as the callback version. You can choose either based on your preference for the asynchronous callback style. If the API is called successfully, the promise returns a boolean value through **resolve**. The value **true** indicates that the device supports the specified effect ID,
   * while the value **false** indicates the opposite. In this case, using the effect ID to trigger vibration may result in poor effect or no vibration.
   *
   * @param { string } effectId - ID of the preset vibration effect to be confirmed. The value can contain a maximum of 64 characters. If the length exceeds 64 characters, the first 64 characters are used. Use scenarios: The preset vibration effects may vary depending on the device. You need to pass the specific effect ID to check whether the effect is supported. For details about the values, see
   *     [EffectId]{@link vibrator.EffectId} and [HapticFeedback]{@link vibrator.HapticFeedback}.
   * @returns { Promise<boolean> } Promise used to return the result. If **true** is returned, the device supports the effect ID and the effect ID can be used in
   * [startVibration]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute)}. If **false** is returned, the device does not support the effect ID,
   *     and using the effect ID to trigger vibration may result in poor effect.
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
   * Checks whether the current device supports the preset vibration effect. This API is a synchronous API. It blocks the main thread until the query is complete, which may affect UI interaction. Exercise caution when using this API.
   * This API is used when you need to check whether the current device supports the specified preset vibration effect immediately before triggering the effect. This API is applicable to scenarios that have high requirements for real-time performance and simple query logic. The boolean result is returned. If **true** is returned, the device supports the effect ID and the effect ID can be used in
   * [startVibration]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)}.
   * If **false** is returned, the device does not support the effect ID, and using the effect ID to trigger vibration may result in poor effect or no vibration. Compared with the asynchronous version
   * [vibrator.isSupportEffect]{@link vibrator.isSupportEffect(effectId: string, callback: AsyncCallback<boolean>)}, this API
   * is a synchronous API that directly returns the result without a callback, but it will block the main thread. You are advised to use this API in a non-UI thread or preferentially use the asynchronous version in the UI thread to avoid affecting interaction response.
   *
   * @param { string } effectId - ID of the preset vibration effect to be confirmed. The value can contain a maximum of 64 characters. If the length exceeds 64 characters, the first 64 characters are used. Use scenarios: The preset vibration effects may vary depending on the device. You need to pass the specific effect ID to check whether the effect is supported. For details about the values, see
   *     [EffectId]{@link vibrator.EffectId} and [HapticFeedback]{@link vibrator.HapticFeedback}.
   * @returns { boolean } Boolean result. If **true** is returned, the device supports the effect ID and the effect ID can be used in
   *     [startVibration]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)}.
   * If **false** is returned, the device does not support the effect ID, and using the effect ID to trigger vibration may result in poor effect or no vibration.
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
   * Obtains the preset vibration effect based on the device ID and vibrator ID to determine whether the preset vibration effect is supported by the specified vibrator of the specified device.
   * <br>This method is used to check whether a specified vibrator of a specified device supports a preset vibration effect in a multi-device and multi-vibrator scenario. If **param** is not passed, the local device is queried by default. This method is used to check the availability of the effect before triggering vibration, preventing poor vibration effects on devices or vibrators that do not support the effect. The **EffectInfo** object is returned.
   * The **isEffectSupported** field indicates whether the preset vibration effect is supported. If **true** is returned, the effect can be directly used in **startVibration** (**#vibratorstartvibration9**). If **false** is returned, using the effect ID to trigger vibration may result in poor effect.
   * To query whether a preset vibration effect is supported across devices, use **getEffectInfoSync**. To query whether a preset vibration effect is supported on the local device, use **isSupportEffect**.
   *
   * @param { string } effectId - ID of the preset vibration effect to be confirmed. The value can contain a maximum of 64 characters. If the length exceeds 64 characters, the first 64 characters are used. Use scenarios: The preset vibration effects may vary depending on the device. You need to pass the specific effect ID to check whether the effect is supported. For details about the values, see
   *     [EffectId]{@link vibrator.EffectId} and [HapticFeedback]{@link vibrator.HapticFeedback}.
   * @param { VibratorInfoParam } [param] - Information about the device and vibrator to be queried. If **param** is not specified, the local device is queried by default. The default value of **deviceId** is **-1** (local device), and the default value of **vibratorId** is **0** (all vibrators on the device).
   *     You can obtain the values of **deviceId** and **vibratorId** by calling [vibrator.getVibratorInfoSync]{@link vibrator.getVibratorInfoSync} or
   *     [vibrator.on]{@link vibrator.on_vibratorStateChange}.
   * @returns { EffectInfo } Preset vibration effect information. If the value of **isEffectSupported** is **true**, the effect is supported and can be used in
   *     [startVibration]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)}.
   *     If the value is **false**, the effect is not supported and using the effect ID to trigger vibration may result in poor effect.
   * @throws { BusinessError } 14600101 - Device operation failed.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 19 dynamic
   * @since 23 static
   */
  function getEffectInfoSync(effectId: string, param?: VibratorInfoParam): EffectInfo;

  /**
   * Defines the preset effect. This object is returned through [vibrator.getEffectInfoSync]{@link vibrator.getEffectInfoSync}, which is used to determine whether the preset vibration effect is supported by the specified vibrator of the specified device.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 19 dynamic
   * @since 23 static
   */
  interface EffectInfo {
    /**
     * Whether a preset effect is supported. If the value is **true**, the preset effect is supported and can be used in
     * [startVibration]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)}.
     * If the value is **false**, the effect is not supported and using the effect ID to trigger vibration may result in poor effect.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 19 dynamic
     * @since 23 static
     */
    isEffectSupported: boolean;
  }

  /**
   * Stops vibration in the specified mode.
   *
   * > **NOTE**
   * >
   * > This API is supported since API version 8 and deprecated since API version 9. You are advised to use
   * > [vibrator.stopVibration]{@link vibrator.stopVibration(stopMode: VibratorStopMode)} instead.
   *
   * @permission ohos.permission.VIBRATE
   * @param { VibratorStopMode } stopMode - Mode to stop the vibration. The mode must correspond to the mode used to start the vibration. **VIBRATOR_STOP_MODE_TIME** is used to stop duration-based vibration,
   *     and **VIBRATOR_STOP_MODE_PRESET** is used to stop preset vibration.
   * @returns { Promise<void> } Promise used to return the result. If the API is called successfully, the promise returns a value through **resolve**, indicating that the vibration is stopped successfully. If the call fails, the promise returns an error object through **reject**. The error object contains the error code and error message.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @since 8 dynamiconly
   * @deprecated since 9
   * @useinstead vibrator.stopVibration(stopMode: VibratorStopMode)
   */
  function stop(stopMode: VibratorStopMode): Promise<void>;

  /**
   * Stops vibration in the specified mode.
   *
   * > **NOTE**
   * >
   * > This API is supported since API version 8 and deprecated since API version 9. You are advised to use
   * > [vibrator.stopVibration]{@link vibrator.stopVibration(stopMode: VibratorStopMode, callback: AsyncCallback<void>)}
   * > instead.
   *
   * @permission ohos.permission.VIBRATE
   * @param { VibratorStopMode } stopMode - Mode to stop the vibration. The mode must correspond to the mode used to start the vibration. **VIBRATOR_STOP_MODE_TIME** is used to stop duration-based vibration,
   *     and **VIBRATOR_STOP_MODE_PRESET** is used to stop preset vibration.
   * @param { AsyncCallback<void> } callback - Callback used to return the result. If the vibration stops, **err** is **undefined**; otherwise, **err** is an error object. Use scenarios: If this parameter is not specified, only the vibration is stopped and the callback result is not obtained.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @since 8 dynamiconly
   * @deprecated since 9
   * @useinstead vibrator.stopVibration(stopMode: VibratorStopMode, callback: AsyncCallback<void>)
   */
  function stop(stopMode: VibratorStopMode, callback?: AsyncCallback<void>): void;

  /**
   * Checks whether the device supports HD vibration.
   * This method is used to check whether the device supports HD vibration before triggering it, preventing poor vibration effects or error code 801 when **VibrateFromFile** or **VibrateFromPattern** is called on a device that does not support HD vibration. If **true** is returned, the device supports HD vibration, and you can use
   * **VibrateFromFile** or **VibrateFromPattern** to trigger vibration. If **false** is returned, the device does not support HD vibration, and using a custom vibration type will return error code 801 or result in poor vibration effects.
   *
   * @returns { boolean } Whether HD vibration is supported. The value **true** indicates that HD vibration is supported, and the **VibrateFromFile** and **VibrateFromPattern** types can be used. **false** indicates that HD vibration is not supported. If a custom vibration type is used, error code 801 may be returned or the effect may be poor.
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
   * or [vibrator.stopVibration<sup>9+</sup>]{@link vibrator.stopVibration(stopMode: VibratorStopMode)} API is called to deliver
   * the [VibratePreset]{@link vibrator.VibratePreset} vibration. This parameter supports a variety of values, such as **haptic.clock.timer**.
   * [HapticFeedback<sup>12+</sup>]{@link vibrator.HapticFeedback} provides several commonly used **EffectId** values.
   *
   * > **NOTE**
   * >
   * > Preset effects vary according to devices. You are advised to call
   * > [vibrator.isSupportEffect<sup>10+</sup>]{@link vibrator.isSupportEffect(effectId: string, callback: AsyncCallback<boolean>)}
   * > or [vibrator.isSupportEffectSync]{@link vibrator.isSupportEffectSync} to check whether the device supports the preset effect before use.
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
   * Defines the vibration effect. The frequency of the same vibration effect may vary depending on the vibrator, but the frequency trend remains consistent. These vibration effects are specific values of the **EffectId** parameter. For details about how to use them, see the sample code for delivering the [VibratePreset]{@link vibrator.VibratePreset} vibration effect using
   * [vibrator.startVibration<sup>9+</sup>]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)}
   * or [vibrator.stopVibration<sup>9+</sup>]{@link vibrator.stopVibration(stopMode: VibratorStopMode)}.
   *
   *
   * > **NOTE**
   * >
   * > Preset effects vary according to devices. You are advised to call
   * > [vibrator.isSupportEffect<sup>10+</sup>]{@link vibrator.isSupportEffect(effectId: string, callback: AsyncCallback<boolean>)}
   * > or [vibrator.isSupportEffectSync]{@link vibrator.isSupportEffectSync} to check whether the device supports the preset effect before use.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 12 dynamic
   * @since 23 static
   */
  enum HapticFeedback {
    /**
     * Soft vibration, low frequency. This effect is applicable to soft haptic feedback scenarios.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 12 dynamic
     * @since 23 static
     */
    EFFECT_SOFT = 'haptic.effect.soft',

    /**
     * Hard vibration, medium frequency. This effect is applicable to firm haptic feedback scenarios.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 12 dynamic
     * @since 23 static
     */
    EFFECT_HARD = 'haptic.effect.hard',

    /**
     * Sharp vibration, high frequency. This effect is applicable to warning haptic feedback scenarios.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 12 dynamic
     * @since 23 static
     */
    EFFECT_SHARP = 'haptic.effect.sharp',

    /**
     * Vibration for a success notification. This effect is applicable to operation success notification scenarios.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    EFFECT_NOTICE_SUCCESS = 'haptic.notice.success',

    /**
     * Vibration for a failure notification. This effect is applicable to operation failure notification scenarios.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    EFFECT_NOTICE_FAILURE = 'haptic.notice.fail',

    /**
     * Vibration for an alert. This effect is applicable to risk warning notification scenarios.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    EFFECT_NOTICE_WARNING = 'haptic.notice.warning',

    /**
     * Vibration effect of the input method keyboard. The intensity is 1 (minimum intensity).
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    EFFECT_IME_STRENGTH1 = 'haptic.grade.normal.strength1',

    /**
     * Vibration effect of the input method keyboard. The intensity is 2.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    EFFECT_IME_STRENGTH2 = 'haptic.grade.normal.strength2',

    /**
     * Vibration effect of the input method keyboard. The intensity is 3 (medium intensity).
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    EFFECT_IME_STRENGTH3 = 'haptic.grade.normal.strength3',

    /**
     * Vibration effect of the input method keyboard. The intensity is 4.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    EFFECT_IME_STRENGTH4 = 'haptic.grade.normal.strength4',

    /**
     * Vibration effect of the input method keyboard. The intensity is 5 (maximum intensity).
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    EFFECT_IME_STRENGTH5 = 'haptic.grade.normal.strength5'
  }

  /**
   * Enumerates vibration stop modes. This type is used to specify the vibration stop mode when
   * [vibrator.stopVibration<sup>9+</sup>]{@link vibrator.stopVibration(stopMode: VibratorStopMode, callback: AsyncCallback<void>)}
   * or [vibrator.stopVibration<sup>9+</sup>]{@link vibrator.stopVibration(stopMode: VibratorStopMode)} is called.
   * The stop mode must correspond to the mode delivered in [VibrateEffect<sup>9+</sup>]{@link vibrator.VibrateEffect}. **VIBRATOR_STOP_MODE_TIME** corresponds to the **VibrateTime** type,
   * and **VIBRATOR_STOP_MODE_PRESET** corresponds to the **VibratePreset** type.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 8 dynamic
   * @since 23 static
   */
  enum VibratorStopMode {
    /**
     * Vibration of the [VibrateTime]{@link vibrator.VibrateTime} type (duration mode). The value must correspond to the **VibrateTime** type used in **startVibration**.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 8 dynamic
     * @since 23 static
     */
    VIBRATOR_STOP_MODE_TIME = 'time',

    /**
     * Vibration of the [VibratePreset]{@link vibrator.VibratePreset} type (preset **EffectId** mode). The value must correspond to the **VibratePreset** type used in **startVibration**.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 8 dynamic
     * @since 23 static
     */
    VIBRATOR_STOP_MODE_PRESET = 'preset'
  }

  /**
   * Enumerates the vibration scenarios. Different **usage** values correspond to different system vibration control rules. You need to select a proper **usage** value based on the actual service scenario.
   *
   * <!--RP1End-->
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @unionmember { 'unknown' } Unknown vibration scenario, lowest priority. This parameter has a fixed value of **unknown**. It is not controlled by any specific vibration switch.
   * @unionmember { 'alarm' } Alarm vibration scenario. This parameter has a fixed value of **alarm**. It is controlled by the alarm vibration switch.
   * @unionmember { 'ring' } Ringing vibration scenario. This parameter has a fixed value of **ring**. It is controlled by the ring vibration switch.
   * @unionmember { 'notification' } Notification vibration scenario. This parameter has a fixed value of **notification**. It is controlled by the notification vibration switch.
   * @unionmember { 'communication' } Communication vibration scenario. This parameter has a fixed value of **communication**. It is controlled by the communication vibration switch.
   * @unionmember { 'touch' } Touch vibration scenario. This parameter has a fixed value of **touch**. It is controlled by the haptic vibration switch.
   * @unionmember { 'media' } Multimedia vibration scenario. This parameter has a fixed value of **media**. It is controlled by the media vibration switch.
   * @unionmember { 'physicalFeedback' } Physical feedback vibration scenario. This parameter has a fixed value of **physicalFeedback**. It is controlled by the physical feedback vibration switch.
   * @unionmember { 'simulateReality' } Simulated reality vibration scenario. This parameter has a fixed value of **simulateReality**. It is controlled by the simulated reality vibration switch.
   * @crossplatform [since 22]
   * @atomicservice [since 11]
   * @since 9 dynamic
   * @since 23 static
   */
  type Usage = 'unknown' | 'alarm' | 'ring' | 'notification' | 'communication' |
  'touch' | 'media' | 'physicalFeedback' | 'simulateReality';

  /**
   * Describes the vibration attribute. This parameter is used as the **attribute** parameter in the
   * [startVibration]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)}
   * API to specify the vibrator ID, device ID, and vibration use scenario.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @atomicservice [since 11]
   * @since 9 dynamic
   * @since 23 static
   */
  interface VibrateAttribute {
    /**
     * Vibrator ID. The default value is **0**. Use scenarios: When there are multiple vibrators on the device, you can select a specific vibrator by specifying the vibrator ID to trigger vibration. You can query the vibrator ID by calling
     * [getVibratorInfoSync]{@link vibrator.getVibratorInfoSync}. If this parameter is not specified, the vibrator whose ID is **0** is used by default.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @atomicservice [since 11]
     * @since 9 dynamic
     * @since 23 static
     */
    id?: int;

    /**
     * Device ID. The default value is **-1**, which indicates the local device. Use scenarios: This parameter is used when a remote device needs to be specified in a multi-device scenario. If this parameter is not set, the local device is controlled by default. Since API version 19, the device ID can be obtained by calling
     * [getVibratorInfoSync]{@link vibrator.getVibratorInfoSync} or [on]{@link vibrator.on_vibratorStateChange}.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @atomicservice
     * @since 19 dynamic
     * @since 23 static
     */
    deviceId?: int;

    /**
     * Vibration scenario. The default value is **'unknown'**. The value must be an enum defined in [Usage]{@link vibrator.Usage}. Different **usage** values correspond to different system vibration control rules. You need to select a proper **usage** value
     * based on the actual service scenario.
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
  Defines the vibration effect. This parameter is required for
   * [vibrator.startVibration<sup>9+</sup>]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)}
   * or
   * [vibrator.startVibration<sup>9+</sup>]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute)}.
   *
   *
   * @unionmember { VibrateTime } Triggers vibration based on a specified duration. This effect is applicable to basic scenarios where only the vibration duration needs to be controlled.
   * @unionmember { VibratePreset } Triggers vibration based on a preset effect. This effect is applicable to short vibration scenarios in interactive feedback. You are advised to use this effect to maintain consistent style with the overall vibration feedback experience of the system.
   * @unionmember { VibrateFromFile } Triggers vibration based on a custom vibration configuration file. This effect is applicable to complex scenarios that require fine-grained vibration control.
   * @unionmember { VibrateFromPattern } Triggers vibration based on a custom effect. This effect is applicable to scenarios that require flexible combination of vibration events.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @atomicservice [since 11]
   * @since 9 dynamic
   * @since 23 static
   */
  type VibrateEffect = VibrateTime | VibratePreset | VibrateFromFile | VibrateFromPattern;

  /**
   * Represents vibration of the specified duration. This API provides basic control over the start and stop of vibration, but does not support customization of vibration intensity, frequency, or other parameters.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @atomicservice [since 11]
   * @since 9 dynamic
   * @since 23 static
   */
  interface VibrateTime {
    /**
     * The value is **'time'**, indicating vibration of the specified duration. The value is fixed and cannot be changed.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @atomicservice [since 11]
     * @since 9 dynamic
     * @since 23 static
     */
    type: 'time';

    /**
     * Continuous vibration duration of the vibrator, in ms. The value must be an integer within the range of (0,1800000]. The maximum vibration duration varies with devices due to different component protection design specifications of drivers provided by different vendors. It is recommended that a single vibration duration be less than or equal to 10,000 ms (10s) to maximize user
     * experience.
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
   * or
   * [vibrator.startVibration<sup>9+</sup>]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute)}
   * is called, the value of [VibrateEffect<sup>9+</sup>]{@link vibrator.VibrateEffect} can be **VibratePreset**, indicating that the preset vibration effect is triggered. This mode is suitable for short vibration scenarios in interactive feedback (such as tapping, long-pressing, sliding,
   * and dragging). You are advised to use this vibration type to maintain consistency with the system's overall vibration feedback experience.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 9 dynamic
   * @since 23 static
   */
  interface VibratePreset {
    /**
     * The value **'preset'** means that vibration is triggered based on the specified effect. The value is fixed and cannot be changed.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 9 dynamic
     * @since 23 static
     */
    type: 'preset';

    /**
     * Preset vibration effect ID. The value can contain a maximum of 64 characters. If the length exceeds 64 characters, the first 64 characters are used. Use scenarios: The preset vibration effects may vary depending on the device. You are advised to call
     * [vibrator.isSupportEffect]{@link vibrator.isSupportEffect(effectId: string, callback: AsyncCallback<boolean>)} or
     * [vibrator.isSupportEffectSync]{@link vibrator.isSupportEffectSync} to check whether the effect is supported. For details about the values, see [EffectId]{@link vibrator.EffectId}
     * and [HapticFeedback]{@link vibrator.HapticFeedback}.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 9 dynamic
     * @since 23 static
     */
    effectId: string;

    /**
     * Number of repeated vibrations. This parameter is optional. The default value is **1**. The value must be a positive integer. Use scenarios: This parameter is applicable to interaction feedback scenarios where the same vibration effect needs to be repeated for multiple times, for example, reminders for continuous tapping. If this parameter is not specified, the vibration is repeated once by default.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 9 dynamic
     * @since 23 static
     */
    count?: int;

    /**
     * Vibration adjustment strength. This is an optional parameter. The value must be an integer within the range of (0,100]. The default value is **100**. Use scenarios: This parameter is applicable to interactive feedback scenarios where the vibration intensity needs to be adjusted. If this parameter is not specified, the maximum intensity is used by default. If vibration intensity adjustment is not supported, the default vibration intensity will be used.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 12 dynamic
     * @since 23 static
     */
    intensity?: int;
  }

  /**
   * Represents a custom vibration pattern. Only some devices support HD vibration. If a device does not support this vibration type, error code 801 will be returned. When
   * [vibrator.startVibration<sup>9+</sup>]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)}
   * or
   * [vibrator.startVibration<sup>9+</sup>]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute)}
   * is called, the value of [VibrateEffect<sup>9+</sup>]{@link vibrator.VibrateEffect} can be **VibrateFromFile**, indicating that a custom vibration pattern is triggered. This mode is suitable for interactive feedback in complex scenarios
   * (such as realistic effects triggered by emoji packs, or feedback for in-game actions/mechanics).
   * This mode is suitable for interactive feedback scenarios where precise vibration effects need to be customized based on vibration configuration files. You are advised to call [vibrator.isHdHapticSupported]{@link vibrator.isHdHapticSupported} to check whether the device supports HD vibration first.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 10 dynamic
   * @since 23 static
   */
  interface VibrateFromFile {
    /**
     * The value **'file'** means vibration according to a vibration configuration file. The value is fixed and cannot be changed.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 10 dynamic
     * @since 23 static
     */
    type: 'file';

    /**
     * File descriptor (FD) of the vibration configuration file. Ensure that the file is available and in the correct format. For details about the storage format of the vibration sequence, see [Vibration Effect Description](docroot://device/sensor/vibrator-guidelines.md#vibration-effect-description).
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 10 dynamic
     * @since 23 static
     */
    hapticFd: HapticFileDescriptor;
  }

  /**
   * Describes the FD of a custom vibration configuration file. Ensure that the file is available, and the parameters in it can be obtained from the sandbox path by calling [fileIo.open](docroot://reference/apis-core-file-kit/js-apis-file-fs.md#fileioopen)
   * or from the HAP resource by calling
   * [getRawFd]{@link @ohos.resourceManager:resourceManager.ResourceManager.getRawFd(path: string, callback: _AsyncCallback<RawFileDescriptor>)}.
   * The use case is as follows: The system triggers vibration according to the sequence set in a configuration file, based on the specified offset and length. For details about the storage format of the vibration sequence, see
   * [Vibration Effect Description](docroot://device/sensor/vibrator-guidelines.md#vibration-effect-description).
   * Pay attention to the following when using this method:
   *
   * - After the vibration ends, you are advised to close the file descriptor in a timely manner to prevent resource leaks. The file descriptor obtained using **getRawFd** must be closed using **closeRawFd**, and the file descriptor obtained using **fileIo.open** must be closed using **fileIo.close**.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 10 dynamic
   * @since 23 static
   */
  interface HapticFileDescriptor {
    /**
     * FD of the custom vibration configuration file. It can be obtained from the sandbox path by calling [fileIo.open](docroot://reference/apis-core-file-kit/js-apis-file-fs.md#fileioopen) API or from the HAP resource by calling
     * [getRawFd]{@link @ohos.resourceManager:resourceManager.ResourceManager.getRawFd(path: string, callback: _AsyncCallback<RawFileDescriptor>)}.
     *
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 10 dynamic
     * @since 23 static
     */
    fd: int;

    /**
     * Offset from the start position of the file, in bytes. The default value is **0**, indicating the start position of the file. The value cannot exceed the valid range of the file. Use scenarios: This parameter is applicable when the vibration configuration file contains multiple vibration effects and you need to specify the start position of the vibration. If this parameter is not specified, the vibration starts from the start position of the file by default.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 10 dynamic
     * @since 23 static
     */
    offset?: long;

    /**
     * Resource length, in bytes. The default value is the length from the offset position to the end of the file. The value cannot exceed the valid range of the file. Use scenarios: This parameter is applicable when the vibration configuration file contains multiple vibration effects and you need to specify vibration of the specific duration. If this parameter is not specified, all content from the offset position to the end of the file is read by default.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 10 dynamic
     * @since 23 static
     */
    length?: long;
  }

  /**
   * Enumerates vibration event types. This parameter is used to specify the type of a vibration event in the **eventType** field of [VibratorEvent]{@link vibrator.VibratorEvent}.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 18 dynamic
   * @since 23 static
   */
  enum VibratorEventType {
    /**
     * Long vibration. This method is applicable to scenarios where continuous vibration feedback is required, such as engine vibration and haptic vibration.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    CONTINUOUS = 0,

    /**
     * Short vibration. This method is applicable to scenarios where short vibration feedback is required, such as tapping and key feedback.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    TRANSIENT = 1
  }

  /**
   * Defines the gain relative to the vibration intensity. This parameter is used in the **points** field of [ContinuousParam]{@link vibrator.ContinuousParam} and [VibratorEvent]{@link vibrator.VibratorEvent}
   * to precisely control the change trend of vibration intensity and frequency.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 18 dynamic
   * @since 23 static
   */
  interface VibratorCurvePoint {
    /**
     * Start time offset, in ms. This parameter indicates the time position of the adjustment point in the vibration adjustment curve.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    time: int;

    /**
     * Gain relative to the vibration intensity. This is an optional parameter. The value range is [0,1]. The default value is **1**. Use scenarios: This parameter is used for fine-tuning the vibration intensity in interactive feedback scenarios. A larger value indicates stronger vibration. If this parameter is not set, the maximum gain is used by default.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    intensity?: double;
    /**
     * Change relative to the vibration frequency. This is an optional parameter. The value must be an integer within the range of [-100,100]. The default value is **0**. Use scenarios: This parameter is used for fine-tuning the vibration frequency in interactive feedback scenarios. A positive value indicates an increase in frequency, while a negative value indicates a decrease. If this parameter is not specified, the frequency remains unchanged by default.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    frequency?: int;
  }

  /**
   * Enumerates vibration events. This API defines specific vibration events in the **events** array of [VibratorPattern]{@link vibrator.VibratorPattern}.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 18 dynamic
   * @since 23 static
   */
  interface VibratorEvent {
    /**
     * Enumerates vibration event types. **CONTINUOUS (0)** indicates long vibration, and **TRANSIENT (1)** indicates short vibration.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    eventType: VibratorEventType;

    /**
     * Vibration start time, in ms. The value must be an integer within the range of (0,1800000]. This parameter is used to specify the start time of a vibration event in the sequence. The time values of multiple events cannot overlap.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    time: int;

    /**
     * Vibration duration, in ms. This is an optional parameter. in ms. The value must be an integer within the range of (0,5000]. The default value is **48** for short vibration and **1000** for long vibration. Use scenarios: This parameter is used for interactive feedback of long and short vibration. If this parameter is not specified, the default duration of the corresponding type is used.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    duration?: int;

    /**
     * Vibration intensity. This is an optional parameter. The value must be an integer within the range of [0,100]. The default value is **100**. If this parameter is not specified, the maximum intensity is used by default.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    intensity?: int;

    /**
     * Vibration frequency. This is an optional parameter. The value must be an integer within the range of [0,100]. The default value is **50**. If this parameter is not specified, the medium frequency is used by default.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    frequency?: int;

    /**
     * Vibrator channel ID. This is an optional parameter. The value must be an integer within the range of [0,2]. The default value is **0**. Use scenarios: Different channels correspond to different vibrator components. This parameter is applicable to fine-grained control of multi-vibrator devices. If this parameter is not specified, channel 0 is used by default.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    index?: int;

    /**
     * Adjustment points of the vibration curve. Use scenarios: This method is applicable to interaction feedback scenarios where fine-grained control over the vibration intensity and frequency change trend is required. The array must contain four to 16 elements.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    points?: Array<VibratorCurvePoint>;
  }

  /**
   * Defines the vibration sequence. The sequence is generated by [VibratorPatternBuilder.build]{@link vibrator.VibratorPatternBuilder#build}
   * and passed to
   * [startVibration]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)}
   * as the **pattern** parameter of [VibrateFromPattern]{@link vibrator.VibrateFromPattern} to trigger vibration.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 18 dynamic
   * @since 23 static
   */
  interface VibratorPattern {
    /**
     * Absolute vibration start time, in ms.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    time: int;

    /**
     * Array of vibration events. It is generated by the **build** method after the **addContinuousEvent** and **addTransientEvent** methods
     * of [VibratorPatternBuilder]{@link vibrator.VibratorPatternBuilder} are called. The time values of multiple **VibratorEvent** objects in the same **VibratorPattern** cannot overlap.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    events: Array<VibratorEvent>;
  }

  /**
   * Defines the parameters for continuous vibration. This API defines the **options** parameter used in [VibratorPatternBuilder.addContinuousEvent]{@link vibrator.VibratorPatternBuilder#addContinuousEvent},
   * which specifies the vibration intensity, frequency, vibration adjustment curve, and channel ID of a long vibration event.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 18 dynamic
   * @since 23 static
   */
  interface ContinuousParam {
    /**
     * Vibration intensity. This is an optional parameter. The value must be an integer within the range of [0,100]. The default value is **100**. If this parameter is not specified, the maximum intensity is used by default.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    intensity?: int;

    /**
     * Vibration frequency. This is an optional parameter. The value must be an integer within the range of [0,100]. The default value is **50**. If this parameter is not specified, the medium frequency is used by default.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    frequency?: int;

    /**
     * Adjustment points of the vibration curve. Use scenarios: This method is applicable to interaction feedback scenarios where fine-grained control over the vibration intensity and frequency change trend is required. The array must contain four to 16 elements.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    points?: VibratorCurvePoint[];

    /**
     * Vibrator channel ID. This is an optional parameter. The value must be an integer within the range of [0,2]. The default value is **0**. Use scenarios: Different channels correspond to different vibrator components. This parameter is applicable to fine-grained control of multi-vibrator devices. If this parameter is not specified, channel 0 is used by default.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    index?: int;
  }

  /**
   * Defines the parameters for transient vibration. This API defines the **options** parameter used in [VibratorPatternBuilder.addContinuousEvent]{@link vibrator.VibratorPatternBuilder#addContinuousEvent},
   * which specifies the vibration intensity, frequency, and channel ID of a short vibration event.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 18 dynamic
   * @since 23 static
   */
  interface TransientParam {
    /**
     * Vibration intensity. This is an optional parameter. The value must be an integer within the range of [0,100]. The default value is **100**. If this parameter is not specified, the maximum intensity is used by default.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    intensity?: int;

    /**
     * Vibration frequency. This is an optional parameter. The value must be an integer within the range of [0,100]. The default value is **50**. If this parameter is not specified, the medium frequency is used by default.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    frequency?: int;

    /**
     * Vibrator channel ID. This is an optional parameter. The value must be an integer within the range of [0,2]. The default value is **0**. Use scenarios: Different channels correspond to different vibrator components. This parameter is applicable to fine-grained control of multi-vibrator devices. If this parameter is not specified, channel 0 is used by default.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    index?: int;
  }

  /**
   * Provides methods for adding continuous and transient vibration events and generating a **VibratorPattern** object. Use process: Call
   * [addContinuousEvent]{@link vibrator.VibratorPatternBuilder#addContinuousEvent} or
   * [addTransientEvent]{@link vibrator.VibratorPatternBuilder#addTransientEvent} to add vibration events, call
   * [build]{@link vibrator.VibratorPatternBuilder#build} to generate a **VibratorPattern** object, and then pass the object
   * as the **pattern parameter** of [VibrateFromPattern]{@link vibrator.VibrateFromPattern} to
   * [vibrator.startVibration]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)}
   * to trigger vibration.
   * This API is used when you need to flexibly combine vibration events (long vibration and short vibration) to create a custom vibration pattern. This API is applicable to interactive feedback scenarios that require dynamic arrangement of vibration events (such as realistic effects of emoji packs, or feedback for in-game actions). Compared with **VibrateFromFile**, which transfers vibration events using file descriptors,
   * **VibratorPatternBuilder** transfers vibration events using vibration event arrays, supporting more flexible arrangement and combination of vibration events.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @name VibratorPatternBuilder
   * @since 18 dynamic
   * @since 23 static
   */
  class VibratorPatternBuilder {
    /**
     * Adds a long vibration event. After adding the event, use the build (#build18) method to generate a **VibratorPattern** (**#vibratorpattern18**) object.
     * Adds a continuous vibration event to a custom vibration pattern. This method is applicable to scenarios where continuous vibration feedback is required, such as engine vibration and haptic vibration. This API returns a **VibratorPatternBuilder** object, which allows you to call **addContinuousEvent** or
     * **addTransientEvent** to add more vibration events.
     *
     * @param { int } time - Start time of the long vibration event, in ms. The value must be an integer within the range of (0,1800000]. Use scenarios: Specify the start time of a long vibration event in the vibration sequence. The time values of multiple events cannot overlap.
     * @param { int } duration - Duration of the long vibration event, in ms. The value must be an integer within the range of (0,5000].
     * @param { ContinuousParam } [options] - Optional parameters used to specify the vibration intensity, frequency, vibration adjustment curve, and channel ID of a long vibration event. If this parameter is left empty, the default values of the parameters are used (**100** for **intensity**, **50** for **frequency**,
     *     and **0** for **index**).
     * @returns { VibratorPatternBuilder } **VibratorPatternBuilder** object representing a long vibration event. You can continue to chain call **addContinuousEvent** or **addTransientEvent** to add more vibration events,
     *     and then call [build]{@link vibrator.VibratorPatternBuilder#build} to generate a **VibratorPattern** object.
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
     *     <br> 2. Incorrect parameter types; 3. Parameter verification failed.
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    addContinuousEvent(time: int, duration: int, options?: ContinuousParam): VibratorPatternBuilder;

    /**
     * Adds a transient vibration event. After the event is added, use the [build]{@link vibrator.VibratorPatternBuilder#build} method
     * to generate a [VibratorPattern]{@link vibrator.VibratorPattern} object. This method is applicable to scenarios where short vibration feedback is required, such as clicks and key presses. It returns a **VibratorPatternBuilder** object, which supports chain calls to add more vibration events.
     *
     * @param { int } time - Start time of the short vibration event, in ms. The value must be an integer within the range of (0,1800000]. Use scenarios: Specify the start time of a short vibration event in the vibration sequence. The time values of multiple events cannot overlap.
     * @param { TransientParam } [options] - Optional parameters used to specify the vibration intensity, frequency, and channel ID of a short vibration event. If this parameter is left empty, the default values of the parameters are used (**100** for **intensity**, **50** for **frequency**, and **0** for **index**).
     * @returns { VibratorPatternBuilder } **VibratorPatternBuilder** object representing a short vibration event. You can continue to chain call **addContinuousEvent** or **addTransientEvent** to add more vibration events,
     *     and then call [build]{@link vibrator.VibratorPatternBuilder#build} to generate a **VibratorPattern** object.
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
     *     <br> 2. Incorrect parameter types; 3. Parameter verification failed.
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    addTransientEvent(time: int, options?: TransientParam): VibratorPatternBuilder;

    /**
     * Constructor used to create a **VibratorPattern** object, which determines the vibration sequence of short or long events.
     * This method is applicable to scenarios where custom vibration events need to be combined into a vibration sequence and then vibration is triggered by calling [VibrateFromPattern]{@link vibrator.VibrateFromPattern}. You need to add vibration events by calling
     * [addContinuousEvent]{@link vibrator.VibratorPatternBuilder#addContinuousEvent} or
     * [addTransientEvent]{@link vibrator.VibratorPatternBuilder#addTransientEvent} before calling this method to generate a **VibratorPattern** object. A
     * **VibratorPattern** object is returned, which contains the start time of the vibration sequence and the array of vibration events. This object can be passed as the **pattern** parameter of **VibrateFromPattern** and passed to
     * [startVibration]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)}
     * to trigger vibration. You need to add at least one vibration event by calling [addContinuousEvent]{@link vibrator.VibratorPatternBuilder#addContinuousEvent} or
     * [addTransientEvent]{@link vibrator.VibratorPatternBuilder#addTransientEvent} before calling this method. Otherwise, the generated **VibratorPattern** object
     * is an empty sequence.
     *
     * @returns { VibratorPattern } Vibration pattern object. It contains the start time of the vibration pattern and the vibration event array. It can be passed as the **pattern** parameter of [VibrateFromPattern]{@link vibrator.VibrateFromPattern}
     *     to
     *     [startVibration]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)}
     *     to trigger vibration.
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    build(): VibratorPattern;
  }

  /**
   * Defines the custom vibration effect. This mode is suitable for interactive feedback scenarios that require flexible combination of vibration events (such as realistic effects triggered by emoji packs, or feedback for in-game actions/mechanics). Compared with **VibrateFromFile**, which is designed for effects pre-defined in files and transfers vibration events as file descriptors,
   * **VibrateFromPattern** offers more flexible arrangement and combination of vibration events, transferring them as an array of vibration events.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 18 dynamic
   * @since 23 static
   */
  interface VibrateFromPattern {
    /**
    If the value is **'pattern'**, the vibrator vibrates based on the specified pattern. The value is fixed and cannot be changed.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    type: 'pattern';

    /**
     * A [VibratorPattern]{@link vibrator.VibratorPattern} object returned by the [build]{@link vibrator.VibratorPatternBuilder#build} method.
     * You need to add vibration events using [VibratorPatternBuilder]{@link vibrator.VibratorPatternBuilder} before calling the **build** method to generate a **VibratorPattern** object.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 18 dynamic
     * @since 23 static
     */
    pattern: VibratorPattern;
  }

  /**
   * Defines the vibrator parameters. This API defines information about the device and vibrator to be queried or controlled. If **VibratorInfoParam** is left unspecified, an API applies to all vibrators of the local device by default.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 19 dynamic
   * @since 23 static
   */
  interface VibratorInfoParam {
    /**
     * Device ID. The default value is **-1**, which indicates the local device. Use scenarios: This parameter is used when a remote device needs to be specified in a multi-device scenario. If this parameter is not set, the local device is controlled by default. Since API version 19, the device ID can be obtained by calling
     * [getVibratorInfoSync]{@link vibrator.getVibratorInfoSync} or [on]{@link vibrator.on_vibratorStateChange}.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 19 dynamic
     * @since 23 static
     */
    deviceId?: int;
    /**
     * Vibrator ID. The default value is **0**, indicating all vibrators on the device. Use scenarios: This parameter is used when a vibrator needs to be specified on a device with multiple vibrators. If this parameter is not specified, all vibrators on the device are controlled by default. Since API version 19, the vibrator ID can be obtained by calling
     * [getVibratorInfoSync]{@link vibrator.getVibratorInfoSync} or [on]{@link vibrator.on_vibratorStateChange}.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 19 dynamic
     * @since 23 static
     */
    vibratorId?: int;
  }

  /**
   * Defines the vibrator information. This object is returned through [vibrator.getVibratorInfoSync]{@link vibrator.getVibratorInfoSync}, which is to obtain the vibrator capabilities of the device and select a proper vibrator to trigger vibration.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 19 dynamic
   * @since 23 static
   */
  interface VibratorInfo {
    /**
     * Device ID. It can be used in APIs such as
     * [startVibration]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)}
     * and [stopVibration]{@link vibrator.stopVibration(param?: VibratorInfoParam)} to specify the target device.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 19 dynamic
     * @since 23 static
     */
    deviceId: int;

    /**
     * Vibrator ID. It can be used in APIs such as
     * [startVibration]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)}
     * and [stopVibration]{@link vibrator.stopVibration(param?: VibratorInfoParam)} to specify the target vibrator.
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
     * Whether HD vibration is supported. The value **true** indicates that HD vibration is supported and can be triggered by **VibrateFromFile** and **VibrateFromPattern**. The value **false** indicates that HD vibration is not supported, and using a custom vibration type may result in poor effect.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 19 dynamic
     * @since 23 static
     */
    isHdHapticSupported: boolean;

    /**
     * Whether vibration intensity adjustment is supported. The value **true** indicates that vibration intensity adjustment is supported, and the value **false** indicates that it is not supported. Default value: **false**.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    isSupportIntensity?: boolean;

    /**
     * Whether the device is a local device. The value **true** indicates that the device is a local device, which can directly trigger vibration. The value **false** indicates that the device a remote device, which needs to be used in distributed scenarios.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @crossplatform [since 22]
     * @since 19 dynamic
     * @since 23 static
     */
    isLocalVibrator: boolean;
  }

  /**
   * Queries the vibrator list of one or all devices. This method is used to query the vibrator capabilities of a device and the vibrator IDs of a multi-vibrator device before triggering vibration, so that a proper vibrator can be selected to trigger vibration.
   * If **param** is not specified, the vibrator information of all devices is queried. If **VibratorInfoParam** is passed, the vibrator information of a specified device or vibrator is queried. A **VibratorInfo** array is returned, which contains attributes such as **deviceId**, **vibratorId**, **deviceName**,
   * **isHdHapticSupported**, **isSupportIntensity**, and **isLocalVibrator**.
   * This array can be used to specify the vibrator and device in **startVibration** (**#vibratorstartvibration9**) and **stopVibration** (**#vibratorstopvibration19**).
   *
   * @param { VibratorInfoParam } [param] - Information about the device and vibrator to be queried. If **param** is not specified, information about all vibrators of all devices is queried by default. The default value of **deviceId** is **-1**, indicating all devices are queried. The default value of **vibratorId** is **0**,
   *     indicating all vibrators of the device are queried.
   * @returns { Array<VibratorInfo> } Array of vibrator information. Each element contains attributes such as **deviceId**, **vibratorId**, **deviceName**, **isHdHapticSupported**, **isSupportIntensity**, and **isLocalVibrator**,
   *     which can be used to select the appropriate vibrator to trigger vibration or determine the vibration capability of the device.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @crossplatform [since 22]
   * @since 19 dynamic
   * @since 23 static
   */
  function getVibratorInfoSync(param?: VibratorInfoParam): Array<VibratorInfo>;

  /**
   * Enables listening for vibrator status changes. The callback is triggered when a vibrator goes online or offline.
   * Use this API when you need to detect vibrator status changes in real time. This API is used to dynamically obtain vibrator information in distributed multi-device scenarios, so that vibration can be triggered in a timely manner when a vibrator goes online or stopped when it goes offline. After the callback is successfully registered, when a vibrator goes online or offline, the system calls back
   * the **VibratorStatusEvent** object, which contains information such as the device ID, number of vibrators, and online/offline status. The device ID obtained in the callback can be used in APIs such as
   * [startVibration]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)}
   * and [stopVibration]{@link vibrator.stopVibration(param?: VibratorInfoParam)} to specify the target device.
   * After the callback is registered, call
   * [vibrator.off]{@link vibrator.off(type: 'vibratorStateChange', callback?: Callback<VibratorStatusEvent>)} at a proper time to unregister the callback to avoid memory
   * leaks. If the same callback is repeatedly registered for the same type, the callback will not be overwritten. You need to call **vibrator.off** first, and then **vibrator.on**.
   *
   * @param { 'vibratorStateChange' } type - Event type. The value is fixed at **vibratorStateChange**, indicating the vibrator status change event.
   * @param { Callback<VibratorStatusEvent> } callback - Callback used to return the result. This callback is triggered when a vibrator goes online or offline. The callback parameter is a **VibratorStatusEvent** object, which contains information such as **timestamp**, **deviceId**,
   *     **vibratorCount**, and **isVibratorOnline**. The device ID obtained in the callback can be used in APIs such as
   *     [startVibration]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)}
   *     and [stopVibration]{@link vibrator.stopVibration(param?: VibratorInfoParam)} to specify the target device.
   * @throws { BusinessError } 14600101 - Device operation failed.
   * @syscap SystemCapability.Sensors.MiscDevice
   * @since 19 dynamic
   */
  function on(type: 'vibratorStateChange', callback: Callback<VibratorStatusEvent>): void;

  /**
   * Disables listening for vibrator status changes.
   * Use this API to unregister the callback when you no longer need to listen for vibrator status changes. If a **callback** value is passed, the specified callback is unregistered. If no **callback** value is passed, all registered callbacks of the specified type are unregistered. After the callback is unregistered, the corresponding callback function will not be triggered. If the passed **callback** has not been registered, the unregistration operation is invalid
   * but no error is reported. The callback can be unregistered only after being registered using [vibrator.on]{@link vibrator.on_vibratorStateChange}. If the same callback is repeatedly registered for the same type, the callback will not be overwritten. You need to call **vibrator.off** first, and then **vibrator.on**.
   *
   * @param { 'vibratorStateChange' } type - Event type. The value is fixed at **vibratorStateChange**, indicating the vibrator status change event.
   * @param { Callback<VibratorStatusEvent> } [callback] - Callback to be unregistered. If this parameter is not passed, all callbacks of the **vibratorStateChange** type are unregistered. Use scenarios: If only a specific callback needs to be unregistered, pass the corresponding
   *     **callback**. If all callbacks need to be unregistered, do not pass this parameter.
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
   * Defines the vibrator status change event. This object is passed through the [[vibrator.on]{@link vibrator.on_vibratorStateChange} callback when a vibrator goes online or offline.
   *
   * @syscap SystemCapability.Sensors.MiscDevice
   * @since 19 dynamic
   * @since 23 static
   */
  interface VibratorStatusEvent {
    /**
     * Event timestamp, in ms.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @since 19 dynamic
     * @since 23 static
     */
    timestamp: long;

    /**
     * Device ID. It can be used in APIs such as
     * [startVibration]{@link vibrator.startVibration(effect: VibrateEffect, attribute: VibrateAttribute, callback: AsyncCallback<void>)}.
     * and [stopVibration]{@link vibrator.stopVibration(param?: VibratorInfoParam)} to specify the target device.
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
     * Whether a vibrator is online. The value **true** indicates that the vibrator is online and can be used to trigger vibration. The value **false** indicates that the vibrator is offline and cannot be used.
     *
     * @syscap SystemCapability.Sensors.MiscDevice
     * @since 19 dynamic
     * @since 23 static
     */
    isVibratorOnline: boolean;
  }
}

export default vibrator;