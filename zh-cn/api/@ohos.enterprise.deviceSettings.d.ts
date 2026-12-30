/*
 * Copyright (c) 2023-2024 Huawei Device Co., Ltd.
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
 * @file 设备设置管理
 * @kit MDMKit
 */

import type { AsyncCallback } from './@ohos.base';
import type Want from './@ohos.app.ability.Want';

/**
 * 本模块提供企业设备设置能力，支持设置和获取设备息屏时间、系统时间、电源策略、护眼模式、默认输入法、壁纸、隐藏设置项等。
 * 
 * > **说明：**
 * >
 * > 本模块接口仅对设备管理应用开放，且调用接口前需激活设备管理应用，具体请参考[MDM Kit开发指南](docroot://mdm/mdm-kit-guide.md)。
 *
 * @syscap SystemCapability.Customization.EnterpriseDeviceManager
 * @systemapi [since 10 - 11]
 * @publicapi [since 12]
 * @since 10
 */
declare namespace deviceSettings {
  /**
   * 电源策略。
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @systemapi
   * @stagemodelonly
   * @since 11
   */
  export interface PowerPolicy {
    /**
     * 执行电源策略的动作。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @systemapi
     * @stagemodelonly
     * @since 11
     */
    powerPolicyAction: PowerPolicyAction;

    /**
     * 延迟时间（单位：毫秒）。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @systemapi
     * @stagemodelonly
     * @since 11
     */
    delayTime: number;
  }

  /**
   * 执行电源策略的动作。
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @systemapi
   * @since 11
   */
  enum PowerPolicyAction {
    /**
     * 不执行动作。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @systemapi
     * @stagemodelonly
     * @since 11
     */
    NONE = 0,

    /**
     * 自动进入睡眠。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @systemapi
     * @stagemodelonly
     * @since 11
     */
    AUTO_SUSPEND = 1,

    /**
     * 强制进入睡眠。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @systemapi
     * @stagemodelonly
     * @since 11
     */
    FORCE_SUSPEND = 2,

    /**
     * 进入休眠，该策略暂不生效。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @systemapi
     * @stagemodelonly
     * @since 11
     */
    HIBERNATE = 3,

    /**
     * 关机。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @systemapi
     * @stagemodelonly
     * @since 11
     */
    SHUTDOWN = 4
  }

  /**
   * 执行电源策略的场景。
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @systemapi
   * @since 11
   */
  enum PowerScene {
    /**
     * 超时场景。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @systemapi
     * @stagemodelonly
     * @since 11
     */
    TIME_OUT = 0
  }

  /**
   * 证书信息。
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @systemapi
   * @stagemodelonly
   * @since 10
   * @deprecated since 26.0.0
   * @useinstead @ohos.enterprise.securityManager:securityManager.CertBlob
   */
  export interface CertBlob {
    /**
     * 证书的二进制内容。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @systemapi
     * @stagemodelonly
     * @since 10
     * @deprecated since 26.0.0
     * @useinstead @ohos.enterprise.securityManager:securityManager.inData
     */
    inData: Uint8Array;

    /**
     * 证书别名，别名长度小于40个字符。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @systemapi
     * @stagemodelonly
     * @since 10
     * @deprecated since 26.0.0
     * @useinstead @ohos.enterprise.securityManager:securityManager.alias
     */
    alias: string;
  }

  /**
   * 设置的策略类型。
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 24
   */
  enum SettingsItem {
    /**
     * 设备名称。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    DEVICE_NAME = 0,

    /**
     * 三键导航。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    FLOATING_NAVIGATION = 1,

    /**
     * Screen off policy for battery power supply scenario.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    SCREEN_OFF_DC = 2,

    /**
     * Screen off policy for AC power supply scenario.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    SCREEN_OFF_AC = 3,

    /**
     * Power policy for battery power supply scenario.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    POWER_POLICY_DC = 4,

    /**
     * Power policy for AC power supply scenario.
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    POWER_POLICY_AC = 5
  }

  /**
   * 设置项列表。
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 24
   */
  enum SettingsMenu {
    /**
     * 账号。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    ACCOUNT_ID = 0,

    /**
     * WLAN菜单
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    WIFI = 1,

    /**
     * WLAN 代理。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    WIFI_PROXY_SETTINGS = 2,

    /**
     * WALN IP设置
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    WIFI_IP_SETTINGS = 3,

    /**
     * 星闪和蓝牙/蓝牙。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    BLUETOOTH = 4,

    /**
     * 网络。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    NETWORK = 5,

    /**
     * 移动网络。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    MOBILE_NETWORK = 6,

    /**
     * 多设备协同-超级终端。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    SUPER_DEVICE = 7,

    /**
     * 多设备协同。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    MORE_CONNECTIVITY_OPTIONS = 8,

    /**
     * 桌面和个性化。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    HOME_SCREEN_STYLE = 9,

    /**
     * 显示和亮度。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    DISPLAY_BRIGHTNESS = 10,

    /**
     * 声音和振动。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    SOUND_VIBRATION = 11,

    /**
     * 通知和状态栏。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    NOTIFICATIONS = 12,

    /**
     * 生物识别和密码。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    BIOMETRICS_PASSWORD = 13,

    /**
     * 应用和元服务。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    APPS_AND_SERVICES = 14,

    /**
     * 电池。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    BATTERY = 15,

    /**
     * 存储。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    STORAGE = 16,

    /**
     * 隐私和安全。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    PRIVACY_AND_SECURITY = 17,

    /**
     * 健康使用设备。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    DIGITAL_BALANCE = 18,

    /**
     * 智能助手。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    SMART_ASSISTANT = 19,

    /**
     * 关怀和无障碍。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    ACCESSIBILITY = 20,

    /**
     * 系统。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    SYSTEM = 21,

    /**
     * 关于本机。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    ABOUT_DEVICE = 22,

    /**
     * 系统-系统导航。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    SYSTEM_NAVIGATION = 23,

    /**
     * 系统-语言和地区。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    LANGUAGE_REGION = 24,

    /**
     * 系统-输入法。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    INPUT_METHODS = 25,

    /**
     * 系统-日期和时间。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    DATE_TIME = 26,

    /**
     * 系统-数据克隆。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    DATA_CLONE = 27,

    /**
     * 系统-备份和恢复。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    BACKUP_SETTINGS = 28,

    /**
     * 系统-重置。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    RESET = 29,

    /**
     * 系统-中转站。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    SUPERHUB = 30,

    /**
     * 系统-用户体验改进计划。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    USER_EXPERIENCE = 31,

    /**
     * 多设备协同-无线投屏。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    SCREEN_CAST = 32,

    /**
     * 打印机和扫描仪。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    PRINTERS_SCANNERS = 33,

    /**
     * 移动网络-移动数据。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    MOBILE_DATA = 34,

    /**
     * 移动网络-个人热点。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    PERSONAL_HOTSPOT = 35,

    /**
     * 移动网络-SIM卡管理。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    SIM_MANAGEMENT = 36,

    /**
     * 移动网络-飞行模式。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    AIRPLANE_MODE = 37,

    /**
     * 移动网络-流量管理。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    MANAGE_DATA_USAGE = 38,

    /**
     * 移动网络-VPN。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    VPN_SETTINGS = 39,

    /**
     * 显示和亮度-字体大小和界面缩放。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    TEXT_DISPLAY_SIZE = 40,

    /**
     * 系统-应用分身。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    APP_DUPLICATOR = 41,

    /**
     * 搜索。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 24
     */
    SEARCH = 42,

    /**
     * 字体管理。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    FONT_MANAGE = 43,

    /**
     * 用户。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    USER = 44,

    /**
     * WLAN-Wi-Fi开关。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    WIFI_SWITCH = 45,

    /**
     * WLAN-WLAN-安全检测。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    WLAN_SECURITY_CHECK = 46,

    /**
     * 星闪和蓝牙-星闪。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    BLUETOOTH_NEARLINK = 47,

    /**
     * 星闪和蓝牙-蓝牙。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    BLUETOOTH_SWITCH = 48,

    /**
     * 系统-本地AI模型管理。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    SYSTEM_LOCAL_AI_MANAGER = 49,

    /**
     * 系统-企业和应用管理。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    SYSTEM_ENTERPRISE_DEVICES_APPS = 50,

    /**
     * 系统-企业空间管理。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    SYSTEM_MANAGE_ENTERPRISE_SPACES = 51,

    /**
     * 系统-智慧划词。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    SYSTEM_SMART_TEXT_SELECTION = 52,

    /**
     * 系统-快捷启动与手势。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    SYSTEM_SHORTCUTS_GESTURES = 53,

    /**
     * 系统-开发者选项。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    SYSTEM_DEVELOPER_OPTIONS = 54,

    /**
     * 系统-认证标志。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    SYSTEM_CERTIFICATION_LOGOS = 55,

    /**
     * 钱包和支付。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    WALLET_PAY = 56,

    /**
     * 畅连通信。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    MEETIME_COMMUNICATIONS = 57,

    /**
     * 键盘。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    KEYBOARD = 58,

    /**
     * 鼠标。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    MOUSE = 59,

    /**
     * 触摸板。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    TOUCHPAD = 60,

    /**
     * 手写笔。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    STYLUS = 61,

    /**
     * 网络-WLAN。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    WLAN_NETWORK_WLAN = 62,

    /**
     * 网络-以太网。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    WLAN_ETHERNET = 63,

    /**
     * 网络-代理。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    WLAN_PROXY_SETTING = 64,

    /**
     * 网络-VPN。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    WLAN_VPN = 65,

    /**
     * 用户-user。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    USER_SETTINGS = 66,

    /**
     * 用户-添加电脑用户。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    USER_ADD_USER_BUTTON_KEY = 67,

    /**
     * 用户-添加企业服务器。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    USER_ADD_DOMAIN_USER_BUTTON_KEY = 68
  }

  /**
   * 开关名称的枚举。
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.0.0
   */
  enum SwitchKey {
    /**
     * 星闪开关。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.0
     */
    NEARLINK = 0,

    /**
     * 蓝牙开关。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.0
     */
    BLUETOOTH = 1,

    /**
     * Wi-Fi开关。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.0
     */
    WIFI = 2,

    /**
     * NFC开关。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.0
     */
    NFC = 3
  }

  /**
   * 开关状态的枚举。
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.0.0
   */
  enum SwitchStatus {
    /**
     * 开启状态。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.0
     */
    ON = 0,

    /**
     * 关闭状态。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.0
     */
    OFF = 1,

    /**
     * 强制开启状态。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.0.0
     */
    FORCE_ON = 2
  }

  /**
   * 控制中心1×1区域可裁剪开关项枚举。不同设备支持的开关项可能不同；不支持的开关项设置后不生效，控制中心不会显示对应图标。
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  enum ControlPanelQuickToggleType {
    /**
     * 手电筒
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    FLASHLIGHT = 0,

    /**
     * 响铃
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    RING_MODE = 1,

    /**
     * 旋转锁定
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    ROTATION_LOCK = 2,

    /**
     * 扫一扫
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    SCAN = 3,

    /**
     * 鸿蒙分享
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    HARMONY_SHARE = 4,

    /**
     * 飞行模式
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    AIRPLANE_MODE = 5,

    /**
     * 移动数据
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    MOBILE_DATA = 6,

    /**
     * 个人热点
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    PERSONAL_HOTSPOT = 7,

    /**
     * 截图
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    SCREENSHOT = 8,

    /**
     * 录屏
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    SCREEN_RECORDING = 9,

    /**
     * 无线投屏
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    WIRELESS_CAST = 10,

    /**
     * 位置信息
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    LOCATION = 11,

    /**
     * 听歌识曲
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    MUSIC_RECOGNITION = 12,

    /**
     * NFC
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    NFC = 13,

    /**
     * 护眼模式
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    EYE_COMFORT_MODE = 14,

    /**
     * 深色模式
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    DARK_MODE = 15,

    /**
     * 超级隐私
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    SUPER_PRIVACY = 16,

    /**
     * 中转站
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    SUPER_HUB = 17,

    /**
     * 省电模式
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    POWER_SAVING_MODE = 18,

    /**
     * 性能模式
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    PERFORMANCE_MODE = 19,

    /**
     * 未成年模式
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    YOUTH_MODE = 20,

    /**
     * 电子书模式
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    EBOOK_MODE = 21,

    /**
     * 录音机
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    SOUND_RECORDER = 22,

    /**
     * 计算器
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    CALCULATOR = 23,

    /**
     * 时钟
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    CLOCK = 24,

    /**
     * 智能遥控
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    REMOTE_CONTROL = 25,

    /**
     * 相机
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    CAMERA = 26,

    /**
     * 无线反向充电
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    WIRELESS_REVERSE_CHARGING = 27,

    /**
     * 快提醒
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    QUICK_REMIND = 28,

    /**
     * 小艺翻译
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    CELIA_TRANSLATE = 29,

    /**
     * 速记
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    QUICK_NOTE = 30,

    /**
     * 自由多窗
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    MULTI_WINDOW = 31,

    /**
     * 极速散热
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    EXTREME_COOLING = 32,

    /**
     * 小艺字幕
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    CELIA_CAPTIONS = 33,

    /**
     * 单手模式
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    SINGLE_HAND_MODE = 34,

    /**
     * 小艺慧记
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    CELIA_MEETING = 35,

    /**
     * 教育空间
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    EDUCATION_SPACE = 36,

    /**
     * 电脑模式
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    COMPUTER_MODE = 37,

    /**
     * 屏幕防窥
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    ANTI_PEEPING = 38,

    /**
     * 麦克风
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    MICROPHONE = 39,

    /**
     * 键鼠共享
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    KEYBOARD_MOUSE_SHARING = 40,

    /**
     * 显示器模式
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    DISPLAY_MODE = 41,

    /**
     * 区域截屏
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    PARTIAL_SCREENSHOT = 42,

    /**
     * 历史剪贴板
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    CLIPBOARD_HISTORY = 43,

    /**
     * 心电测量
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    ECG_MEASUREMENT = 44,

    /**
     * 心率测量
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    HEART_RATE_MEASUREMENT = 45,

    /**
     * 虚拟触控板
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    VIRTUAL_TOUCHPAD = 46,

    /**
     * 随选朗读
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    SELECT_TO_SPEAK = 47
  }

  /**
   * 控制中心1×2区域可裁剪开关项枚举。不同设备支持的开关项可能不同；不支持的开关项设置后不生效，控制中心不会显示对应图标。
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  enum ControlPanelTopToggleType {
    /**
     * 超级终端
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    SUPER_DEVICE = 0,

    /**
     * 亮度
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    BRIGHTNESS = 1,

    /**
     * 情景模式
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    SCENARIO_MODE = 2,

    /**
     * 音量
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    VOLUME = 3,

    /**
     * 竖向音量亮度条
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    VOLUME_BRIGHTNESS_SLIDER = 4,

    /**
     * 热点
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    HOTSPOT = 5,

    /**
     * 移动数据
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    MOBILE_DATA = 6,

    /**
     * 鸿蒙分享
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    HARMONY_SHARE = 7,

    /**
     * 无线投屏
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    WIRELESS_CAST = 8,

    /**
     * 键鼠共享
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    KEYBOARD_MOUSE_SHARING = 9
  }

  /**
   * 扩展屏的扩展策略。
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  enum ExtendPolicy {
    /**
     * 镜像模式。扩展屏显示与主屏相同的内容。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    MIRROR = 0,

    /**
     * 扩展模式。扩展屏作为主屏的扩展显示屏使用。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    EXTEND = 1
  }

  /**
   * 企业展示信息。用于设置/查询锁屏与设置首页展示的企业定制文案（企业名称）。
   *
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  interface DisPlayInfo {
    /**
     * 企业展示信息，内层为按语言分别配置企业名称的 JSON 文本。
     *
     * @syscap SystemCapability.Customization.EnterpriseDeviceManager
     * @stagemodelonly
     * @since 26.1.0
     */
    enterpriseName: string;
  }

  /**
   * 设置设备息屏时间。
   *
   * @permission ohos.permission.ENTERPRISE_SET_SCREENOFF_TIME
   * @param { Want } admin - 企业设备管理扩展组件。Want中必须包含企业设备管理扩展能力的abilityName和所在应用的bundleName。
   * @param { number } time - 设备息屏时间（单位：毫秒，建议参数与设备可选息屏时间保持一致）。
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @systemapi
   * @stagemodelonly
   * @since 11
   * @deprecated since 26.0.0
   * @useinstead deviceSettings.setValue
   */
  function setScreenOffTime(admin: Want, time: number): void;

  /**
   * 获取设备息屏时间，使用callback异步回调。
   *
   * @permission ohos.permission.ENTERPRISE_GET_SETTINGS
   * @param { Want } admin - 企业设备管理扩展组件。Want中必须包含企业设备管理扩展能力的abilityName和所在应用的bundleName。
   * @param { AsyncCallback<number> } callback - 回调函数。当接口调用成功，err为null，data为设备息屏时间（单位：毫秒），否则err为错误对象。
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @systemapi
   * @StageModelOnly
   * @since 10
   * @deprecated since 26.0.0
   * @useinstead deviceSettings.getValue
   */
  function getScreenOffTime(admin: Want, callback: AsyncCallback<number>): void;

  /**
   * 获取设备息屏时间，使用Promise异步回调。
   *
   * @permission ohos.permission.ENTERPRISE_GET_SETTINGS
   * @param { Want } admin - 企业设备管理扩展组件。Want中必须包含企业设备管理扩展能力的abilityName和所在应用的bundleName。
   * @returns { Promise<number> } Promise对象，返回设备息屏时间（单位：毫秒）。
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @systemapi
   * @StageModelOnly
   * @since 10
   * @deprecated since 26.0.0
   * @useinstead deviceSettings.getValue
   */
  function getScreenOffTime(admin: Want): Promise<number>;

  /**
   * 安装用户证书，使用callback异步回调。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_CERTIFICATE
   * @param { Want } admin - 企业设备管理扩展组件。Want中必须包含企业设备管理扩展能力的abilityName和所在应用的bundleName。
   * @param { CertBlob } certificate - 证书信息。证书文件应放在应用沙箱路径(应用沙箱路径和真实路径的对应关系可参见：
   *     [应用沙箱路径和真实物理路径的对应关系](docroot://file-management/app-sandbox-directory.md#应用沙箱路径和真实物理路径的对应关系))等应用有权限访问的路径下。
   * @param { AsyncCallback<string> } callback - 回调函数，当接口调用成功，err为null，否则为错误对象。
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9201001 - Failed to manage the certificate.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @systemapi
   * @stagemodelonly
   * @since 10
   * @deprecated since 26.0.0
   * @useinstead @ohos.enterprise.securityManager:securityManager.installUserCertificate
   */
  function installUserCertificate(admin: Want, certificate: CertBlob, callback: AsyncCallback<string>): void;

  /**
   * 安装用户证书，使用Promise异步回调。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_CERTIFICATE
   * @param { Want } admin - 企业设备管理扩展组件。Want中必须包含企业设备管理扩展能力的abilityName和所在应用的bundleName。
   * @param { CertBlob } certificate - 证书信息。证书文件应放在应用沙箱路径(应用沙箱路径和真实路径的对应关系可参见：
   *     [应用沙箱路径和真实物理路径的对应关系](docroot://file-management/app-sandbox-directory.md#应用沙箱路径和真实物理路径的对应关系))等应用有权限访问的路径下。
   * @returns { Promise<string> } Promise对象，返回当前证书安装后的uri，用于卸载证书。
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9201001 - Failed to manage the certificate.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @systemapi
   * @stagemodelonly
   * @since 10
   * @deprecated since 26.0.0
   * @useinstead @ohos.enterprise.securityManager:securityManager.installUserCertificate
   */
  function installUserCertificate(admin: Want, certificate: CertBlob): Promise<string>;

  /**
   * 卸载用户证书，使用callback异步回调。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_CERTIFICATE
   * @param { Want } admin - 企业设备管理扩展组件。Want中必须包含企业设备管理扩展能力的abilityName和所在应用的bundleName。
   * @param { string } certUri - 证书uri，由安装用户证书接口[installUserCertificate]{@link deviceSettings.installUserCertificate}设置返
   *     回。
   * @param { AsyncCallback<void> } callback - 回调函数，当接口调用成功，err为null，否则为错误对象。
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9201001 - Failed to manage the certificate.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @systemapi
   * @stagemodelonly
   * @since 10
   * @deprecated since 26.0.0
   * @useinstead @ohos.enterprise.securityManager:securityManager.uninstallUserCertificate
   */
  function uninstallUserCertificate(admin: Want, certUri: string, callback: AsyncCallback<void>): void;

  /**
   * 卸载用户证书，使用Promise异步回调。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_CERTIFICATE
   * @param { Want } admin - 企业设备管理扩展组件。Want中必须包含企业设备管理扩展能力的abilityName和所在应用的bundleName。
   * @param { string } certUri - 证书uri，由安装用户证书接口[installUserCertificate]{@link deviceSettings.installUserCertificate}设置返
   *     回。
   * @returns { Promise<void> } 无返回结果的Promise对象。当卸载用户证书失败时会抛出错误对象。
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9201001 - Failed to manage the certificate.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @systemapi
   * @stagemodelonly
   * @since 10
   * @deprecated since 26.0.0
   * @useinstead @ohos.enterprise.securityManager:securityManager.uninstallUserCertificate
   */
  function uninstallUserCertificate(admin: Want, certUri: string): Promise<void>;

  /**
   * 设置电源策略。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_SETTINGS
   * @param { Want } admin - 企业设备管理扩展组件。Want中必须包含企业设备管理扩展能力的abilityName和所在应用的bundleName。
   * @param { PowerScene } powerScene - 电源策略场景，当前只支持超时场景。
   * @param { PowerPolicy } powerPolicy - 电源策略。
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @systemapi
   * @stagemodelonly
   * @since 11
   * @deprecated since 26.0.0
   * @useinstead deviceSettings.setValue
   */
  function setPowerPolicy(admin: Want, powerScene: PowerScene, powerPolicy: PowerPolicy): void;

  /**
   * 获取电源策略。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_SETTINGS
   * @param { Want } admin - 企业设备管理扩展组件。Want中必须包含企业设备管理扩展能力的abilityName和所在应用的bundleName。
   * @param { PowerScene } powerScene - 电源策略场景，当前只支持超时场景。
   * @returns { PowerPolicy } 电源策略。
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @systemapi
   * @stagemodelonly
   * @since 11
   * @deprecated since 26.0.0
   * @useinstead deviceSettings.getValue
   */
  function getPowerPolicy(admin: Want, powerScene: PowerScene): PowerPolicy;

  /**
   * 设置设备策略。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_SETTINGS
   * @param { Want } admin - 企业设备管理扩展组件。Want中必须包含企业设备管理扩展能力的abilityName和所在应用的bundleName。
   * @param { string } item - 设备设置策略类型。<br/>- screenOff：设备息屏策略。对于PC/2in1设备，支持设置电池和电源供电下的设备息屏策略。<br/>- dateTime：设置系统时间。<
   *     br/>- powerPolicy：设备电源策略。该能力仅支持PC/2in1设备，策略设置之后不刷新设置—电源和电池页面，在手机平板设备设置后不生效。<br/>对于PC/2in1设备，仅支持设置电池供电下的设备电源策略。设
   *     置设备超时灭屏时睡眠延迟策略，睡眠动作需要在设置—电源和电池页面显示的睡眠时间之后等待设置的delayTime才会生效。<br/>- eyeComfort：从API version 23开始支持，设置护眼模式开关状态，仅支
   *     持全天开启和关闭护眼模式。<br/>- defaultInputMethod：从API version 23开始支持，设置默认输入法。
   * @param { string } value - 策略类型值。<br/>当item为screenOff时，value为设备息屏时间（单位：毫秒）。建议value值和设置页面手动操作下拉框中的可选项保持一致。仅在PC/2in1设备
   *     上支持传-1设置永不息屏，其他设备无效。<br/>当item为dateTime时，value为要设置的系统时间（单位：毫秒）。<br/>当item为powerPolicy时，value为JSON字符串，格式：{"
   *     powerScene":xx,"powerPolicy":{"powerPolicyAction":xx,"delayTime":xx}}。<br/>powerScene为电源策略场景，可设置参数如下：<br/>- 0：超
   *     时灭屏场景。<br/>powerPolicyAction为休眠动作策略场景，可设置参数如下：<br/>- 0：不执行动作。<br/>- 1：自动进入睡眠。<br/>- 2：强制进入睡眠。<br/>- 3：进入休眠，该策略暂
   *     不生效。<br/>- 4：关机。<br/>delayTime为延迟时间（单位：毫秒），不支持设置为30000毫秒，其余数值均在允许范围内。<br/>当item为eyeComfort时，value为护眼模式开关状态的字符串。
   *     <br/>- on：全天开启护眼模式。<br/>- off：关闭护眼模式。<br/>当item为defaultInputMethod时，value为输入法应用包名字符串。<br/>- 可以通过
   *     [getCurrentInputMethod]{@link @ohos.inputMethod:inputMethod.getCurrentInputMethod}获取当前输入法应用包名。
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 12
   */
  function setValue(admin: Want, item: string, value: string): void;

  /**
   * 获取设备设置策略。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_SETTINGS
   * @param { Want } admin - 企业设备管理扩展组件。Want中必须包含企业设备管理扩展能力的abilityName和所在应用的bundleName。
   * @param { string } item - 设备设置策略类型。<br/>- screenOff：设备息屏策略，对于PC/2in1设备，支持查询电池供电下的设备息屏策略。<br/>- powerPolicy：设备电源策略，仅对
   *     PC/2in1设备生效，仅支持查询电池供电下的设备电源策略。<br/>- eyeComfort：从API version 23开始支持，护眼模式开关状态。
   * @returns { string } 策略类型值。<br/>当item为screenOff时，返回设备息屏时间（单位：毫秒），对于PC/2in1设备，返回设备电池供电下的息屏时间（单位：毫秒）。<br/>当item为
   *     powerPolicy时，返回电源策略，对于PC/2in1设备，返回设备电池供电下的电源策略，格式为JSON字符串:{"powerScene":xx,"powerPolicy":{"powerPolicyAction":
   *     xx,"delayTime":xx}}。powerScene为电源策略场景；delayTime为延迟时间（单位：毫秒）；powerPolicyAction为休眠策略。<br/>电源策略场景：<br/>- 0：超时场景。<
   *     br/>休眠策略：<br/>- 0：不执行动作。<br/>- 1：自动进入睡眠。<br/>- 2：强制进入睡眠。<br/>- 3：进入休眠，该策略暂不生效。<br/>- 4：关机。<br/>当item为eyeComfort
   *     时，返回的value为护眼模式开关状态的字符串。<br/>- on：全天开启护眼模式。<br/>- off：关闭护眼模式。<br/>- unknown：其他模式。
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;
   *     2. Incorrect parameter types; 3. Parameter verification failed.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 12
   */
  function getValue(admin: Want, item: string): string;

  /**
   * 设置桌面壁纸，使用Promise异步回调。
   *
   * @permission ohos.permission.ENTERPRISE_SET_WALLPAPER
   * @param { Want } admin - 企业设备管理扩展组件。Want中必须包含企业设备管理扩展能力的abilityName和所在应用的bundleName。
   * @param { number } fd - 需要设置为桌面壁纸图片的文件描述符，可以通过file.fs的[openSync]{@link @ohos.file.fs:openSync}接口获取应用沙箱目录下的图片文件描述符。壁纸
   *     图片大小不能超过100MB。
   * @returns { Promise<void> } 无返回结果的Promise对象。当设置桌面壁纸失败后会抛出错误对象。
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200012 - Parameter verification failed.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 20
   */
  function setHomeWallpaper(admin: Want, fd: number):  Promise<void>;

  /**
   * 设置锁屏壁纸，使用Promise异步回调。企业设备管理应用可通过此接口统一设置企业设备的锁屏壁纸，用于企业形象展示或安全管控等场景。
   *
   * @permission ohos.permission.ENTERPRISE_SET_WALLPAPER
   * @param { Want } admin - 企业设备管理扩展组件。Want中必须包含企业设备管理扩展能力的abilityName和所在应用的bundleName。
   * @param { number } fd - 需要设置为锁屏壁纸图片的文件描述符，可以通过file.fs的[openSync]{@link @ohos.file.fs:openSync}接口获取应用沙箱目录下的图片文件描述符。壁纸
   *     图片大小不能超过100MB。
   * @returns { Promise<void> } 无返回结果的Promise对象。当设置锁屏壁纸失败后会抛出错误对象。
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200012 - Parameter verification failed.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 20
   */
  function setUnlockWallpaper(admin: Want, fd: number):  Promise<void>;

  /**
   * 添加设置项至当前用户下的隐藏设置项列表。添加至隐藏设置项列表的设置项在当前用户的设置菜单中会被隐藏，隐藏后不可以在设置的搜索中搜索到。如果通过某种方式搜索到该设置项，点击后也无法打开。调用接口后即刻生效，无需重启设置应用。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_SETTINGS
   * @param { Want } admin - 企业设备管理扩展组件。Want中必须包含企业设备管理扩展能力的abilityName和所在应用的bundleName。
   * @param { Array<SettingsMenu> } menusToHidden - 隐藏的设置项列表。
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200012 - Parameter verification failed.
   * @throws { BusinessError } 9200016 - Service timeout.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported.
   *     Failed to call the API due to limited device capabilities.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 24
   */
  function addHiddenSettingsMenu(admin: Want, menusToHidden: Array<SettingsMenu>): void;

  /**
   * 将设置项从当前用户下的隐藏设置项列表中移除。隐藏设置项列表中的设置项在当前用户的设置菜单中会被隐藏，隐藏后不可以在设置的搜索中搜索到，如果通过某种方式搜索到该设置项，点击后也无法打开。若移除后剩余的隐藏设置项列表为空，则设置项会全
   * 部显示。调用接口后即刻生效，无需重启设置应用。
   * 
   * 从API版本26.0.0开始，调用
   * [setDisallowedPolicyForAccount]{@link @ohos.enterprise.restrictions:restrictions.setDisallowedPolicyForAccount}接口禁用
   * [SUPER_HUB]{@link @ohos.enterprise.restrictions:restrictions.FeatureForAccount}后，再调用该接口将中转站从隐藏设置项列表中移除时，会发生策略冲突，抛出9
   * 200010错误码。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_SETTINGS
   * @param { Want } admin - 企业设备管理扩展组件。Want中必须包含企业设备管理扩展能力的abilityName和所在应用的bundleName。
   * @param { Array<SettingsMenu> } menusToHidden - 隐藏的设置项列表。
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200010 - A conflict policy has been configured. [since 26.0.0]
   * @throws { BusinessError } 9200012 - Parameter verification failed.
   * @throws { BusinessError } 9200016 - Service timeout.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported.
   *     Failed to call the API due to limited device capabilities.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 24
   */
  function removeHiddenSettingsMenu(admin: Want, menusToHidden: Array<SettingsMenu>): void;

  /**
   * 获取配置在当前用户下被隐藏的设置项列表。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_SETTINGS
   * @param { Want } admin - 企业设备管理扩展组件。Want中必须包含企业设备管理扩展能力的abilityName和所在应用的bundleName。
   * @returns { Array<SettingsMenu> } 隐藏的设置项列表。
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported.
   *     Failed to call the API due to limited device capabilities.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 24
   */
  function getHiddenSettingsMenu(admin: Want): Array<SettingsMenu>;

  /**
   * 设置指定用户的设备设置策略。该接口可以设置指定用户在设置应用中的某个参数，比如设置用户100的设备名称等。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_SETTINGS
   * @param { Want } admin - 企业设备管理扩展组件。Want中必须包含企业设备管理扩展能力的abilityName和所在应用的bundleName。
   * @param { SettingsItem } item - 设备设置策略类型。
   * @param { number } accountId - 用户ID，取值范围：大于等于0。<br/>accountId可以通过
   *     [getOsAccountLocalId]{@link @ohos.account.osAccount:osAccount.AccountManager.getOsAccountLocalId()}等接口来获取。
   * @param { string } value - 策略类型值。<br/>当item为[SettingsItem.DEVICE_NAME]{@link deviceSettings.SettingsItem}时，value为设备名
   *     称的字符串。 字符串长度范围：大于等于1，小于等于100。只允许设置当前用户的设备名称，设置其他用户的设备名称返回9200012错误码。<br/>当item为
   *     [SettingsItem.FLOATING_NAVIGATION]{@link deviceSettings.SettingsItem}时，在Phone和Tablet设备中可正常调用，在其他设备中返回801错误码。只允许
   *     设置当前用户的三键导航，设置其他用户的三键导航不会生效，value为三键导航的开关状态。<br/>- '0'：表示开启三键导航（通过接口
   *     [enterKioskMode]{@link @ohos.app.ability.kioskManager:kioskManager.enterKioskMode}进入Kiosk模式下，三键导航显示依赖底部手势开启；即三键
   *     导航开关和底部手势开关同时开启时，三键导航才会显示。底部手势可通过接口
   *     [applicationManager.setKioskFeatures]{@link @ohos.enterprise.applicationManager:applicationManager.setKioskFeatures}
   *     设置开启或关闭）。<br/>- '1'：表示关闭三键导航。
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200012 - Parameter verification failed.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported.
   *     Failed to call the API due to limited device capabilities.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 24
   */
  function setValueForAccount(admin: Want, item: SettingsItem, accountId: number, value: string): void;

  /**
   * 设置指定用户的设备设置策略。该接口可以设置指定用户在设置应用中的某个参数，比如设置用户100的设备名称等。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_SETTINGS
   * @param { SettingsItem } item - 设备设置策略类型。
   * @param { number } accountId - 用户ID，取值范围：大于等于0。<br/>accountId可以通过
   *     [getOsAccountLocalId]{@link @ohos.account.osAccount:osAccount.AccountManager.getOsAccountLocalId()}等接口来获取。
   * @param { string } value - 策略类型值。<br/>当item为[SettingsItem.DEVICE_NAME]{@link deviceSettings.SettingsItem}时，value为设备名
   *     称的字符串。 字符串长度范围：大于等于1，小于等于100。只允许设置当前用户的设备名称，设置其他用户的设备名称返回9200012错误码。<br/>当item为
   *     [SettingsItem.FLOATING_NAVIGATION]{@link deviceSettings.SettingsItem}时，在Phone和Tablet设备中可正常调用，在其他设备中返回801错误码。只允许
   *     设置当前用户的三键导航，设置其他用户的三键导航不会生效，value为三键导航的开关状态。<br/>- '0'：表示开启三键导航（通过接口
   *     [enterKioskMode]{@link @ohos.app.ability.kioskManager:kioskManager.enterKioskMode}进入Kiosk模式下，三键导航显示依赖底部手势开启；即三键
   *     导航开关和底部手势开关同时开启时，三键导航才会显示。底部手势可通过接口
   *     [applicationManager.setKioskFeatures]{@link @ohos.enterprise.applicationManager:applicationManager.setKioskFeatures}
   *     设置开启或关闭）。<br/>- '1'：表示关闭三键导航。
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200006 - The specified account ID is invalid.
   * @throws { BusinessError } 9200012 - Parameter verification failed.
   * @throws { BusinessError } 9200016 - Service timeout.
   * @throws { BusinessError } 9200020 - Cross-user configuration is not supported.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  function setValueForAccount(item: SettingsItem, accountId: number, value: string): void;

  /**
   * 获取指定用户的设备设置策略。该接口可以获取指定用户在设置应用中的某个参数，比如获取用户100的设备名称等。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_SETTINGS
   * @param { Want } admin - 企业设备管理扩展组件。Want中必须包含企业设备管理扩展能力的abilityName和所在应用的bundleName。
   * @param { SettingsItem } item - 设备设置策略类型。支持的策略类型包括：DEVICE_NAME（设备名称）、FLOATING_NAVIGATION（三键导航）。
   * @param { number } accountId - 用户ID，取值范围：大于等于0。<br/>accountId可以通过
   *     [getOsAccountLocalId]{@link @ohos.account.osAccount:osAccount.AccountManager.getOsAccountLocalId()}等接口来获取。
   * @returns { string } 策略类型值。<br/>当item为[SettingsItem.DEVICE_NAME]{@link deviceSettings.SettingsItem}时，返回当前用户的设备名称，查询非
   *     当前用户的设备名称返回9200012错误码。 <br/>当item为[SettingsItem.FLOATING_NAVIGATION]{@link deviceSettings.SettingsItem}时，返回指定用户
   *     的三键导航的开关状态。<br/>当item为[SettingsItem.FLOATING_NAVIGATION]{@link deviceSettings.SettingsItem}时，该接口在Phone和Tablet设备
   *     中可正常调用，在其他设备中返回801错误码。
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200012 - Parameter verification failed.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported.
   *     Failed to call the API due to limited device capabilities.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 24
   */
  function getValueForAccount(admin: Want, item: SettingsItem, accountId: number): string;

  /**
   * 获取指定用户的设备设置策略。该接口可以获取指定用户在设置应用中的某个参数，比如获取用户100的设备名称等。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_SETTINGS
   * @param { SettingsItem } item - 设备设置策略类型。支持的策略类型包括：DEVICE_NAME（设备名称）、FLOATING_NAVIGATION（三键导航）。
   * @param { number } accountId - 用户ID，取值范围：大于等于0。<br/>accountId可以通过
   *     [getOsAccountLocalId]{@link @ohos.account.osAccount:osAccount.AccountManager.getOsAccountLocalId()}等接口来获取。
   * @returns { string } 策略类型值。<br/>当item为[SettingsItem.DEVICE_NAME]{@link deviceSettings.SettingsItem}时，返回当前用户的设备名称，查询非
   *     当前用户的设备名称返回9200012错误码。 <br/>当item为[SettingsItem.FLOATING_NAVIGATION]{@link deviceSettings.SettingsItem}时，返回指定用户
   *     的三键导航的开关状态。<br/>当item为[SettingsItem.FLOATING_NAVIGATION]{@link deviceSettings.SettingsItem}时，该接口在Phone和Tablet设备
   *     中可正常调用，在其他设备中返回空字符串。
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200006 - The specified account ID is invalid.
   * @throws { BusinessError } 9200012 - Parameter verification failed.
   * @throws { BusinessError } 9200016 - Service timeout.
   * @throws { BusinessError } 9200020 - Cross-user configuration is not supported.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  function getValueForAccount(item: SettingsItem, accountId: number): string;

  /**
   * 设置开关的状态。支持设置星闪、蓝牙、Wi-Fi、NFC的状态为开启或关闭，设置完毕后，用户可以手动开关。支持设置蓝牙、NFC的状态为强制开启，设置完毕后，用户不可以手动开关。若已经通过
   * [setDisallowedPolicy]{@link @ohos.enterprise.restrictions:restrictions.setDisallowedPolicy} 接口禁用了某个开关，则通过本接口设置这个开关的
   * 状态会抛出错误码203，需通过[setDisallowedPolicy]{@link @ohos.enterprise.restrictions:restrictions.setDisallowedPolicy} 接口解除该开关禁
   * 用策略。当设备有多个MDM应用时，各MDM应用设置开关状态不存在冲突，最后设置的策略生效。开启(用户可手动开启、关闭)、关闭(用户可手动开启、关闭)、强制开启(用户不可手动关闭)三个状态可以随意切换，也不存在冲突。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_SETTINGS or ohos.permission.PERSONAL_MANAGE_RESTRICTIONS
   * @param { Want } admin - 企业设备管理扩展组件。Want中必须包含企业设备管理扩展能力的abilityName和所在应用的bundleName。
   * @param { SwitchKey } key - 开关的名称，应用申请权限 ohos.permission.PERSONAL_MANAGE_RESTRICTIONS 并通过接口
   *     [startAdminProvision]{@link @ohos.enterprise.adminManager:adminManager.startAdminProvision}激活为自带设备管理应用，可以使用此接口设
   *     置以下开关：星闪、蓝牙、Wi-Fi。设置NFC开关时会报错误码9200002。
   * @param { SwitchStatus } status - 开关的状态，应用申请权限 ohos.permission.PERSONAL_MANAGE_RESTRICTIONS 并通过接口
   *     [startAdminProvision]{@link @ohos.enterprise.adminManager:adminManager.startAdminProvision}激活为自带设备管理应用，可以使用此接口设
   *     置以下状态：ON、OFF。设置为FORCE_ON状态时会报错误码9200002。
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200012 - Parameter verification failed.
   * @throws { BusinessError } 9201042 - Failed to toggle the switch state.
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 203 - This function is prohibited by enterprise management policies.
   * @throws { BusinessError } 801 - Capability not supported.
   *     Failed to call the API due to limited device capabilities.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.0.0
   */
  function setSwitchStatus(admin: Want, key: SwitchKey, status: SwitchStatus): void;

  /**
   * 查询开关状态。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_SETTINGS or ohos.permission.PERSONAL_MANAGE_RESTRICTIONS
   * @param { SwitchKey } key - 开关名称。
   * @returns { SwitchStatus } 开关状态。
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200012 - Parameter verification failed.
   * @throws { BusinessError } 9200016 - Service timeout.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  function getSwitchStatus(key: SwitchKey): SwitchStatus;

  /**
   * 获取企业展示信息。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_SETTINGS
   * @returns { DisPlayInfo } 获取企业展示信息，JSON格式。
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200016 - Service timeout.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  function getEnterpriseDisplayInfo(): DisPlayInfo;

  /**
   * 设置企业展示信息。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_SETTINGS
   * @param { DisPlayInfo } displayInfo - 需要设置的企业展示信息，JSON格式。
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200012 - Parameter verification failed.
   * @throws { BusinessError } 9200016 - Service timeout.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  function setEnterpriseDisplayInfo(displayInfo: DisPlayInfo): void;

  /**
   * 设置是否启用控制中心图标裁剪管控模式。启用后，控制中心仅显示白名单中的开关项，未配置白名单时，该区域所有可裁剪图标均隐藏。关闭后，白名单不生效。
   *
   * 本接口为设备级设置，对所有用户生效并在重启后保持，多个管理员调用时以最后一次成功设置为准。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_SETTINGS
   * @param { boolean } restricted - 是否启用控制中心图标裁剪管控模式。**true**表示启用；**false**表示关闭。
   * @returns { Promise<void> } 无返回结果的Promise对象。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200016 - Service timeout.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  function setControlPanelRestricted(restricted: boolean): Promise<void>;
  /**
   * 查询是否启用控制中心图标裁剪管控模式。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_SETTINGS
   * @returns { Promise<boolean> } Promise对象，返回管控模式状态。**true**表示已启用；**false**表示未启用。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200016 - Service timeout.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  function getControlPanelRestricted(): Promise<boolean>;
  /**
   * 设置指定用户控制中心1×2区域开关项白名单。白名单仅在管控模式启用时生效，未启用时仍会保存，但不会裁剪图标。新列表会覆盖原有列表，空数组表示该区域所有可裁剪图标均隐藏。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_SETTINGS
   * @param { Array<ControlPanelTopToggleType> } toggleList - 1×2区域开关项白名单。空数组表示该区域所有可裁剪图标均隐藏。
   * @param { number } accountId - 用户ID，取值大于等于0且对应用户必须存在。
   *     accountId可以通过
   *     [getOsAccountLocalId]{@link @ohos.account.osAccount:osAccount.AccountManager.getOsAccountLocalId()}获取。
   *     跨用户设置能力取决于设备管理员类型和设备。
   * @returns { Promise<void> } 无返回结果的Promise对象。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200006 - The specified account ID is invalid.
   * @throws { BusinessError } 9200012 - Parameter verification failed.
   * @throws { BusinessError } 9200016 - Service timeout.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  function setControlPanelTopToggleListForAccount(toggleList: Array<ControlPanelTopToggleType>,
    accountId: number): Promise<void>;
  /**
   * 查询指定用户控制中心1×2区域开关项白名单。未配置或配置为空数组时返回空数组。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_SETTINGS
   * @param { number } accountId - 用户ID，取值大于等于0且对应用户必须存在。
   *     accountId可以通过
   *     [getOsAccountLocalId]{@link @ohos.account.osAccount:osAccount.AccountManager.getOsAccountLocalId()}获取。
   * @returns { Promise<Array<ControlPanelTopToggleType>> } Promise对象，返回1×2区域开关项白名单。空数组表示未配置白名单或该区域所有可裁剪图标均隐藏。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200006 - The specified account ID is invalid.
   * @throws { BusinessError } 9200016 - Service timeout.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  function getControlPanelTopToggleListForAccount(accountId: number): Promise<Array<ControlPanelTopToggleType>>;
  /**
   * 设置指定用户控制中心1×1区域开关项白名单。白名单仅在管控模式启用时生效，未启用时仍会保存，但不会裁剪图标。新列表会覆盖原有列表，空数组表示该区域所有可裁剪图标均隐藏。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_SETTINGS
   * @param { Array<ControlPanelQuickToggleType> } toggleList - 1×1区域开关项白名单。空数组表示该区域所有可裁剪图标均隐藏。
   * @param { number } accountId - 用户ID，取值大于等于0且对应用户必须存在。
   *     accountId可以通过
   *     [getOsAccountLocalId]{@link @ohos.account.osAccount:osAccount.AccountManager.getOsAccountLocalId()}获取。
   *     跨用户设置能力取决于设备管理员类型和设备。
   * @returns { Promise<void> } 无返回结果的Promise对象。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200006 - The specified account ID is invalid.
   * @throws { BusinessError } 9200012 - Parameter verification failed.
   * @throws { BusinessError } 9200016 - Service timeout.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  function setControlPanelQuickToggleListForAccount(toggleList: Array<ControlPanelQuickToggleType>,
    accountId: number): Promise<void>;
  /**
   * 查询指定用户控制中心1×1区域开关项白名单。未配置或配置为空数组时返回空数组。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_SETTINGS
   * @param { number } accountId - 用户ID，取值大于等于0且对应用户必须存在。
   *     accountId可以通过
   *     [getOsAccountLocalId]{@link @ohos.account.osAccount:osAccount.AccountManager.getOsAccountLocalId()}获取。
   * @returns { Promise<Array<ControlPanelQuickToggleType>> } Promise对象，返回1×1区域开关项白名单。空数组表示未配置白名单或该区域所有可裁剪图标均隐藏。
   * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission
   *     required to call the API.
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200006 - The specified account ID is invalid.
   * @throws { BusinessError } 9200016 - Service timeout.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  function getControlPanelQuickToggleListForAccount(accountId: number): Promise<Array<ControlPanelQuickToggleType>>;

  /**
   * 设置主屏与扩展屏之间的显示模式。
   *
   * 调用方必须已提前被启用为企业管理员，例如通过调用
   * [enableAdmin]{@link @ohos.enterprise.adminManager:adminManager.enableAdmin}。该接口会自动使用
   * 调用方自身的管理员信息。
   *
   * 如果 **screenId** 为 **0**，则该策略应用于所有扩展屏；否则仅应用于指定的扩展屏。该策略立即生效
   * 且不会被持久化，设备重启后失效。
   *
   * @permission ohos.permission.ENTERPRISE_MANAGE_SETTINGS
   * @param { number } screenId - 屏幕 ID。取值为 **0** 时表示该策略应用于所有扩展屏；其他取值表示
   *     指定的扩展屏 ID。
   *     <br>不允许传入主屏 ID。如果传入主屏 ID 或未连接扩展屏，返回错误码 9201086。
   *     <br>如果指定的屏幕不存在，返回错误码 9201087。
   * @param { ExtendPolicy } extendPolicy - 扩展屏的显示模式。仅支持 **MIRROR** 和 **EXTEND**。
   *     如果传入无效值，返回错误码 9200012。
   * @throws { BusinessError } 201 - Permission verification failed.
   *     The application does not have the permission required to call the API.
   * @throws { BusinessError } 801 - Capability not supported. Possible causes:
   *     <br>1. The hardware does not support the capability.
   *     <br>2. The chip does not support the capability.
   *     <br>3. A dependent service feature is not supported.
   * @throws { BusinessError } 9200001 - The application is not an administrator application of the device.
   * @throws { BusinessError } 9200002 - The administrator application does not have permission to manage the device.
   * @throws { BusinessError } 9200012 - Parameter verification failed.
   * @throws { BusinessError } 9200016 - Service timeout.
   * @throws { BusinessError } 9201086 - Cannot set the extension policy on the main screen.
   * @throws { BusinessError } 9201087 - Screen does not exist.
   * @syscap SystemCapability.Customization.EnterpriseDeviceManager
   * @stagemodelonly
   * @since 26.1.0
   */
  function setScreenExtendPolicy(screenId: number, extendPolicy: ExtendPolicy): void;
}

export default deviceSettings;