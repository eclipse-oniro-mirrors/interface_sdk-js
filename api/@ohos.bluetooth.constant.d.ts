/*
 * Copyright (C) 2023-2024 Huawei Device Co., Ltd.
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
 * @file Bluetooth constant Module
 * @kit ConnectivityKit
 */

/**
 * This module provides constant definitions related to Bluetooth
 * [profiles](docroot://connectivity/bluetooth/terminology.md#profile) and device types. You can use these constants to
 * determine the Bluetooth profile connection status and identify device types. This module is applicable to scenarios
 * such as Bluetooth device pairing, connection management, and device classification and filtering. By using the
 * constant values of standard protocols and device types, you can improve code readability and maintainability.
 *
 * @syscap SystemCapability.Communication.Bluetooth.Core
 * @crossplatform [since 13]
 * @atomicservice [since 12]
 * @since 10 dynamic
 * @since 23 static
 */
declare namespace constant {
  /**
   * Enumerates the Bluetooth profile IDs.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @crossplatform [since 13]
   * @since 10 dynamic
   * @since 23 static
   */
  export enum ProfileId {
    /**
     * [A2DP Source](docroot://connectivity/bluetooth/terminology.md#a2dp-source) profile, which is used to send audio
     * data.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    PROFILE_A2DP_SOURCE = 1,

    /**
     * [HFP AG](docroot://connectivity/bluetooth/terminology.md#hfp-ag) profile, which is used to send call audio data.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    PROFILE_HANDSFREE_AUDIO_GATEWAY = 4,

    /**
     * [HID Host](docroot://connectivity/bluetooth/terminology.md#hid-host) profile, which is used to establish
     * communication with the [HID Device](docroot://connectivity/bluetooth/terminology.md#hid-device) and exchange
     * data.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    PROFILE_HID_HOST = 6,

    /**
     * [NAP](docroot://connectivity/bluetooth/terminology.md#nap) profile, which is used to implement network sharing.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    PROFILE_PAN_NETWORK = 7
  }

  /**
   * Enumerates the [Universally Unique Identifiers (UUIDs)](docroot://connectivity/bluetooth/terminology.md#uuid) of
   * Bluetooth profiles, which are defined by
   * [Bluetooth Special Interest Group](docroot://connectivity/bluetooth/terminology.md#bluetooth-sig).
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi [since 10 - 11]
   * @publicapi [since 12]
   * @crossplatform [since 13]
   * @since 10 dynamic
   * @since 23 static
   */
  export enum ProfileUuids {
    /**
     * Hands-free audio gateway profile.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi [since 10 - 11]
     * @publicapi [since 12]
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    PROFILE_UUID_HFP_AG = '0000111F-0000-1000-8000-00805F9B34FB',
    /**
     * Hands-free profile.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi [since 10 - 11]
     * @publicapi [since 12]
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    PROFILE_UUID_HFP_HF = '0000111E-0000-1000-8000-00805F9B34FB',
    /**
     * Headset audio gateway profile.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi [since 10 - 11]
     * @publicapi [since 12]
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    PROFILE_UUID_HSP_AG = '00001112-0000-1000-8000-00805F9B34FB',
    /**
     * Headset profile.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi [since 10 - 11]
     * @publicapi [since 12]
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    PROFILE_UUID_HSP_HS = '00001108-0000-1000-8000-00805F9B34FB',
    /**
     * A2DP source profile.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi [since 10 - 11]
     * @publicapi [since 12]
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    PROFILE_UUID_A2DP_SRC = '0000110A-0000-1000-8000-00805F9B34FB',
    /**
     * A2DP sink profile.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi [since 10 - 11]
     * @publicapi [since 12]
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    PROFILE_UUID_A2DP_SINK = '0000110B-0000-1000-8000-00805F9B34FB',
    /**
     * AVRCP controller profile.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi [since 10 - 11]
     * @publicapi [since 12]
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    PROFILE_UUID_AVRCP_CT = '0000110E-0000-1000-8000-00805F9B34FB',
    /**
     * AVRCP target profile.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi [since 10 - 11]
     * @publicapi [since 12]
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    PROFILE_UUID_AVRCP_TG = '0000110C-0000-1000-8000-00805F9B34FB',
    /**
     * HID profile.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi [since 10 - 11]
     * @publicapi [since 12]
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    PROFILE_UUID_HID = '00001124-0000-1000-8000-00805F9B34FB',
    /**
     * HID over GATT profile.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi [since 10 - 11]
     * @publicapi [since 12]
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    PROFILE_UUID_HOGP = '00001812-0000-1000-8000-00805F9B34FB'
  }

  /**
   * Enumerates the states of the profile connection between the local and peer Bluetooth devices.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @crossplatform [since 13]
   * @atomicservice [since 12]
   * @since 10 dynamic
   * @since 23 static
   */
  export enum ProfileConnectionState {
    /**
     * The profile connection is disconnected.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    STATE_DISCONNECTED = 0,
    /**
     * The profile connection is being established.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    STATE_CONNECTING = 1,
    /**
     * The profile connection is established.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    STATE_CONNECTED = 2,
    /**
     * The profile connection is being disconnected.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @atomicservice [since 12]
     * @since 10 dynamic
     * @since 23 static
     */
    STATE_DISCONNECTING = 3
  }

  /**
   * Enumerates the types of Bluetooth devices. This is a standard field in the Bluetooth protocol.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @crossplatform [since 13]
   * @since 10 dynamic
   * @since 23 static
   */
  export enum MajorClass {
    /**
     * Miscellaneous device, which that does not belong to any standard category.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    MAJOR_MISC = 0x0000,
    /**
     * Computer.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    MAJOR_COMPUTER = 0x0100,
    /**
     * Mobile phone.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    MAJOR_PHONE = 0x0200,
    /**
     * LAN or network access point.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    MAJOR_NETWORKING = 0x0300,
    /**
     * Audio or video device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    MAJOR_AUDIO_VIDEO = 0x0400,
    /**
     * Peripheral device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    MAJOR_PERIPHERAL = 0x0500,
    /**
     * Imaging device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    MAJOR_IMAGING = 0x0600,
    /**
     * Wearable device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    MAJOR_WEARABLE = 0x0700,
    /**
     * Toy.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    MAJOR_TOY = 0x0800,
    /**
     * Health device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    MAJOR_HEALTH = 0x0900,
    /**
     * Unclassified device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    MAJOR_UNCATEGORIZED = 0x1F00
  }

  /**
   * Enumerates the Bluetooth device subclasses, which are further subdivided based on
   * [MajorClass]{@link constant.MajorClass}. This is a standard field in the Bluetooth protocol.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @crossplatform [since 13]
   * @since 10 dynamic
   * @since 23 static
   */
  export enum MajorMinorClass {
    /**
     * Unclassified computer.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    COMPUTER_UNCATEGORIZED = 0x0100,
    /**
     * Desktop computer.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    COMPUTER_DESKTOP = 0x0104,
    /**
     * Server.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    COMPUTER_SERVER = 0x0108,
    /**
     * Laptop.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    COMPUTER_LAPTOP = 0x010C,
    /**
     * Hand-held computer.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    COMPUTER_HANDHELD_PC_PDA = 0x0110,
    /**
     * Palmtop computer.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    COMPUTER_PALM_SIZE_PC_PDA = 0x0114,
    /**
     * Wearable computer.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    COMPUTER_WEARABLE = 0x0118,
    /**
     * Tablet.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    COMPUTER_TABLET = 0x011C,

    /**
     * Unclassified mobile phone.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    PHONE_UNCATEGORIZED = 0x0200,
    /**
     * Portable phone.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    PHONE_CELLULAR = 0x0204,
    /**
     * Cordless phone.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    PHONE_CORDLESS = 0x0208,
    /**
     * Smartphone.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    PHONE_SMART = 0x020C,
    /**
     * Modem or gateway phone.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    PHONE_MODEM_OR_GATEWAY = 0x0210,
    /**
     * ISDN phone.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    PHONE_ISDN = 0x0214,

    /**
     * Network device with a network load of 0%.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    NETWORK_FULLY_AVAILABLE = 0x0300,
    /**
     * Network device with a network load of 1% to 17%.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    NETWORK_1_TO_17_UTILIZED = 0x0320,
    /**
     * Network device with a network load of 17% to 33%.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    NETWORK_17_TO_33_UTILIZED = 0x0340,
    /**
     * Network device with a network load of 33% to 50%.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    NETWORK_33_TO_50_UTILIZED = 0x0360,
    /**
     * Network device with a network load of 60% to 67%.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    NETWORK_60_TO_67_UTILIZED = 0x0380,
    /**
     * Network device with a network load of 67% to 83%.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    NETWORK_67_TO_83_UTILIZED = 0x03A0,
    /**
     * Network device with a network load of 83% to 99%.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    NETWORK_83_TO_99_UTILIZED = 0x03C0,
    /**
     * Network device with a network load of 100%.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    NETWORK_NO_SERVICE = 0x03E0,

    /**
     * Unclassified audio or video device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    AUDIO_VIDEO_UNCATEGORIZED = 0x0400,
    /**
     * Wearable audio or video headset.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    AUDIO_VIDEO_WEARABLE_HEADSET = 0x0404,
    /**
     * Hands-free audio or video device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    AUDIO_VIDEO_HANDSFREE = 0x0408,
    /**
     * Audio or video microphone.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    AUDIO_VIDEO_MICROPHONE = 0x0410,
    /**
     * Audio or video loudspeaker.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    AUDIO_VIDEO_LOUDSPEAKER = 0x0414,
    /**
     * Audio or video headphones.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    AUDIO_VIDEO_HEADPHONES = 0x0418,
    /**
     * Portable audio or video device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    AUDIO_VIDEO_PORTABLE_AUDIO = 0x041C,
    /**
     * In-vehicle audio or video device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    AUDIO_VIDEO_CAR_AUDIO = 0x0420,
    /**
     * Audio or video STB device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    AUDIO_VIDEO_SET_TOP_BOX = 0x0424,
    /**
     * High-fidelity audio or video device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    AUDIO_VIDEO_HIFI_AUDIO = 0x0428,
    /**
     * Video cassette recording (VCR) device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    AUDIO_VIDEO_VCR = 0x042C,
    /**
     * Video camera.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    AUDIO_VIDEO_VIDEO_CAMERA = 0x0430,
    /**
     * Camcorder.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    AUDIO_VIDEO_CAMCORDER = 0x0434,
    /**
     * Video monitor.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    AUDIO_VIDEO_VIDEO_MONITOR = 0x0438,
    /**
     * Video device with a display and speaker.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    AUDIO_VIDEO_VIDEO_DISPLAY_AND_LOUDSPEAKER = 0x043C,
    /**
     * Video conference device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    AUDIO_VIDEO_VIDEO_CONFERENCING = 0x0440,
    /**
     * Video gaming toy.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    AUDIO_VIDEO_VIDEO_GAMING_TOY = 0x0448,

    /**
     * Non-keyboard or non-pointing peripheral device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    PERIPHERAL_NON_KEYBOARD_NON_POINTING = 0x0500,
    /**
     * Peripheral keyboard.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    PERIPHERAL_KEYBOARD = 0x0540,
    /**
     * Pointing peripheral device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    PERIPHERAL_POINTING_DEVICE = 0x0580,
    /**
     * Keyboard pointing device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    PERIPHERAL_KEYBOARD_POINTING = 0x05C0,
    /**
     * Unclassified peripheral device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    PERIPHERAL_UNCATEGORIZED = 0x0500,
    /**
     * Peripheral joystick.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    PERIPHERAL_JOYSTICK = 0x0504,
    /**
     * Peripheral game pad.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    PERIPHERAL_GAMEPAD = 0x0508,
    /**
     * Peripheral remote control device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    PERIPHERAL_REMOTE_CONTROL = 0x05C0,
    /**
     * Peripheral sensing device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    PERIPHERAL_SENSING_DEVICE = 0x0510,
    /**
     * Peripheral digitizer tablet.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    PERIPHERAL_DIGITIZER_TABLET = 0x0514,
    /**
     * Peripheral card reader.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    PERIPHERAL_CARD_READER = 0x0518,
    /**
     * Peripheral digital pen.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    PERIPHERAL_DIGITAL_PEN = 0x051C,
    /**
     * Peripheral RFID scanner.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    PERIPHERAL_SCANNER_RFID = 0x0520,
    /**
     * Gesture input device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    PERIPHERAL_GESTURAL_INPUT = 0x0522,

    /**
     * Unclassified imaging device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    IMAGING_UNCATEGORIZED = 0x0600,
    /**
     * Imaging display device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    IMAGING_DISPLAY = 0x0610,
    /**
     * Imaging camera device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    IMAGING_CAMERA = 0x0620,
    /**
     * Imaging scanner.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    IMAGING_SCANNER = 0x0640,
    /**
     * Imaging printer.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    IMAGING_PRINTER = 0x0680,

    /**
     * Unclassified wearable device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    WEARABLE_UNCATEGORIZED = 0x0700,
    /**
     * Smart watch.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    WEARABLE_WRIST_WATCH = 0x0704,
    /**
     * Wearable pager.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    WEARABLE_PAGER = 0x0708,
    /**
     * Wearable jacket.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    WEARABLE_JACKET = 0x070C,
    /**
     * Wearable helmet.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    WEARABLE_HELMET = 0x0710,
    /**
     * Wearable glasses.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    WEARABLE_GLASSES = 0x0714,

    /**
     * Unclassified toy.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    TOY_UNCATEGORIZED = 0x0800,
    /**
     * Toy robot.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    TOY_ROBOT = 0x0804,
    /**
     * Toy vehicle.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    TOY_VEHICLE = 0x0808,
    /**
     * Humanoid toy doll.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    TOY_DOLL_ACTION_FIGURE = 0x080C,
    /**
     * Toy controller.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    TOY_CONTROLLER = 0x0810,
    /**
     * Toy gaming device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    TOY_GAME = 0x0814,

    /**
     * Unclassified health devices.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    HEALTH_UNCATEGORIZED = 0x0900,
    /**
     * Blood pressure device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    HEALTH_BLOOD_PRESSURE = 0x0904,
    /**
     * Thermometer.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    HEALTH_THERMOMETER = 0x0908,
    /**
     * Body scale.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    HEALTH_WEIGHING = 0x090C,
    /**
     * Blood glucose monitor.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    HEALTH_GLUCOSE = 0x0910,
    /**
     * Pulse oximeter.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    HEALTH_PULSE_OXIMETER = 0x0914,
    /**
     * Heart rate monitor.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    HEALTH_PULSE_RATE = 0x0918,
    /**
     * Health data display.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @crossplatform [since 13]
     * @since 10 dynamic
     * @since 23 static
     */
    HEALTH_DATA_DISPLAY = 0x091C,
    /**
     * Step counter.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    HEALTH_STEP_COUNTER = 0x0920,
    /**
     * Body composition analyzer.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    HEALTH_BODY_COMPOSITION_ANALYZER = 0x0924,
    /**
     * Peak flow monitor.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    HEALTH_PEAK_FLOW_MONITOR = 0x0928,
    /**
     * Medication monitor.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    HEALTH_MEDICATION_MONITOR = 0x092C,
    /**
     * Prosthetic knee.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    HEALTH_KNEE_PROSTHESIS = 0x0930,
    /**
     * Prosthetic ankle.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    HEALTH_ANKLE_PROSTHESIS = 0x0934,
    /**
     * Generic health management device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    HEALTH_GENERIC_HEALTH_MANAGER = 0x0938,
    /**
     * Personal mobility device.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @since 10 dynamic
     * @since 23 static
     */
    HEALTH_PERSONAL_MOBILITY_DEVICE = 0x093C
  }

  /**
   * Enumerates the Bluetooth access authorization states. This method can be used to indicate the authorization state
   * for a peer Bluetooth device to access the local Bluetooth profile (such as contacts and messages), which can be
   * used in Bluetooth data access authorization scenarios.
   *
   * @syscap SystemCapability.Communication.Bluetooth.Core
   * @systemapi
   * @since 11 dynamic
   * @since 23 static
   */
  export enum AccessAuthorization {
    /**
     * Unknown.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 11 dynamic
     * @since 23 static
     */
    UNKNOWN = 0,
    /**
     * Access allowed.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 11 dynamic
     * @since 23 static
     */
    ALLOWED = 1,
    /**
     * Access rejected.
     *
     * @syscap SystemCapability.Communication.Bluetooth.Core
     * @systemapi
     * @since 11 dynamic
     * @since 23 static
     */
    REJECTED = 2
  }
}

export default constant;