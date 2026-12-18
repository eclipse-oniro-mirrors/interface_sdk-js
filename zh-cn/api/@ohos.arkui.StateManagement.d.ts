/*
 * Copyright (C) 2024-2025 Huawei Device Co., Ltd.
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
 * 状态管理模块具备应用数据存储、持久化管理以及UIAbility（包含用户界面的应用组件）数据存储能力，同时覆盖环境状态、工具和UI状态同步等场景，从而帮助开发者简化状态管理逻辑，提升应用的响应能力和数据一致性。
 * 
 * 本文中T和S的含义如下：
 * 
 * | 类型   | 说明                                     |
 * | ---- | -------------------------------------- |
 * | T    | Class、number、boolean、string和这些类型的数组形式。 |
 * | S    | number、boolean、string。                 |
 *
 * @file 状态管理
 * @kit ArkUI
 */

import contextConstant from '@ohos.app.ability.contextConstant';

import collections from '@arkts.collections';

import { PlaceholderOptions } from '@ohos.arkui.placeholderRegister';

/**
 * 返回默认构造器的函数。
 *
 * @returns { T } 默认构造器执行得到的返回值。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
export declare type StorageDefaultCreator<T> = () => T;

/**
 * 含有任意入参的类构造器。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
export interface TypeConstructorWithArgs<T> {

  /**
   * 创建并返回一个指定类型T的实例。
   *
   * @param { any } args - 创建类型T实例时传入的构造参数，用于初始化实例。
   * @returns { T } 通过new方法创建的T类型实例。默认不传入任何构造参数。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  new(...args: any): T;
}

/**
 * globalConnect参数类型。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice
 * @since 18 dynamic
 */
export class ConnectOptions<T extends object> {
  /**
   * 指定的类型。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 18 dynamic
   */
  type: TypeConstructorWithArgs<T>;

  /**
   * 传入的key，不传则使用type的名字作为key。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 18 dynamic
   */
  key?: string;

  /**
   * 默认数据的构造器，建议传递，如果globalConnect是第一次连接key，不传会报错。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 18 dynamic
   */
  defaultCreator?: StorageDefaultCreator<T>;

  /**
   * 加密级别：EL1-EL5，对应数值：0-4，详见[加密级别](docroot://application-models/application-context-stage.md#获取和修改加密分区)。不传时默认为EL2，不同加密级
   * 别对应不同的加密分区，即不同的存储路径，传入的加密级别数值不在0-4范围内，将抛出**BusinessError**异常（140106）。
   * 同一个key使用不同的加密级别时，以第一次globalConnect的加密级别为准。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 18 dynamic
   */
  areaMode?: contextConstant.AreaMode;

  /**
   * 是否忽略只读属性。
   * 当值为false时，反序列化含有只读属性的类（例如被\@Computed装饰的getter函数）时会抛出错误。
   * 当值为true时，将忽略只读属性，不会抛出错误。
   * 默认值为false。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  ignoreReadOnlyProperties?: boolean;

}

/**
 * AppStorageV2提供应用级全局共享状态变量的能力，开发者可以通过connect绑定同一个key，进行跨Ability的数据共享。具体UI使用说明，详见
 * [AppStorageV2(应用全局的UI状态存储)](docroot://ui/state-management/arkts-new-appstoragev2.md)。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
export declare class AppStorageV2 {
  /**
   * 将键值对数据存储在应用内存中。如果给定的key已经存在于[AppStorageV2](docroot://ui/state-management/arkts-new-appstoragev2.md)中，返回对应的值；否则，通过获取
   * 默认值的构造器构造默认值，并返回。
   * 
   * > **说明：**
   * >
   * > 1、若未指定key，使用第二个参数作为默认构造器；否则使用第三个参数（第二个参数非法也使用第三个参数作为默认构造器）。
   * >
   * > 2、确保数据已经存储在AppStorageV2中，可省略默认构造器，获取存储的数据；否则必须指定默认构造器，不指定将导致应用异常。
   * >
   * > 3、同一个key，connect不同类型的数据会导致应用异常，应用需要确保类型匹配。
   * >
   * > 4、key建议使用有意义的值，可由字母、数字、下划线组成，长度不超过255个字符，使用非法字符或空字符的行为是未定义的。
   *
   * @param { TypeConstructorWithArgs<T> } type - 指定的类型，若未指定key，则使用type的name作为key。
   * @param { string | StorageDefaultCreator<T> } [keyOrDefaultCreator] - 指定的key，或者是获取默认值的构造器。默认值为undefined。
   * @param { StorageDefaultCreator<T> } [defaultCreator] - 获取默认值的构造器。默认值为undefined。如果数据未存储在AppStorageV2中，且没有传递默认构造器，则返回
   *     undefined。
   * @returns { T | undefined } 创建或获取AppStorageV2数据成功时，返回数据；否则返回undefined。
   * @throws { BusinessError } 140103 - The specified type is not supported.
   * @throws { BusinessError } 140104 - The data is not stored in AppStorageV2, and the constructor used to
   *     obtain the default value is not a valid function.
   * @throws { BusinessError } 140107 - The default value type or the connected data type does not match the key.
   * @throws { BusinessError } 140116 - The key is invalid; for example, the type name cannot be resolved to a valid key.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  static connect<T extends object>(
    type: TypeConstructorWithArgs<T>,
    keyOrDefaultCreator?: string | StorageDefaultCreator<T>,
    defaultCreator?: StorageDefaultCreator<T>
  ): T | undefined;

  /**
   * 将指定的键值对数据从[AppStorageV2](docroot://ui/state-management/arkts-new-appstoragev2.md)里面删除。如果指定的键值不存在于AppStorageV2中，将删除失
   * 败。
   *
   * > **说明：**
   * >
   * > 删除AppStorageV2中不存在的key会报警告。
   *
   * @param { string | TypeConstructorWithArgs<T> } keyOrType - 需要删除的key；如果指定的是type类型，删除的key为type的name。
   * @throws { BusinessError } 140116 - The key is invalid: the actual type does not match the type or the string.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  static remove<T>(keyOrType: string | TypeConstructorWithArgs<T>): void;

  /**
   * 获取[AppStorageV2](docroot://ui/state-management/arkts-new-appstoragev2.md)中的所有key。
   *
   * > **说明：**
   * >
   * > key在Array中的顺序是无序的，与key插入到AppStorageV2中的顺序无关。
   *
   * @returns { Array<string> } 所有AppStorageV2中的key。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  static keys(): Array<string>;
}

/**
 * 持久化失败时返回错误原因的回调。
 *
 * @param { string } key - 出错的键值。
 * @param { 'quota' | 'serialization' | 'unknown' } reason - 出错的原因类型。取值包括：'quota'表示存储配额超限；'serialization'表示序列化或反序列化失败；'
 *     unknown'表示未知错误。
 * @param { string } message - 出错的更多消息。
 * @param { string } [oldValue] - 反序列化失败时，返回旧的存储于磁盘的序列化数据；非反序列化失败场景下该参数默认值为undefined。
 *     <br> 
 *     。 [since 26.0.0]
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
export declare type PersistenceErrorCallback = (key: string, reason: 'quota' | 'serialization' | 'unknown', 
    message: string, oldValue?: string) => void;

/**
 * globalConnect的入参泛型，用于定义globalConnect支持的持久化集合数据类型。
 *
 * @unionmember { Array<S> } 表示值类型为Array类型。
 * @unionmember { Map<string | number, S> } 表示值类型为Map类型。
 * @unionmember { Set<S> } 表示值类型为Set类型。
 * @unionmember { collections.Array<S> } 表示值类型为collections.Array类型。
 * @unionmember { collections.Map<string | number, S> } 表示值类型为collections.Map类型。
 * @unionmember { collections.Set<S> } 表示值类型为collections.Set类型。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice
 * @since 23 dynamic
 */
export declare type CollectionType<S> = Array<S> | Map<string | number, S> |
  Set<S> | collections.Array<S> | collections.Map<string | number, S> | collections.Set<S>;

/**
 * [globalConnect]{@link PersistenceV2.globalConnect<T extends CollectionType<S>, S extends object>( type: ConnectOptionsCollections<T, S> | ConnectOptions<T> )}
 * 接口参数类型，ConnectOptionsCollections继承自[ConnectOptions\<T\>]{@link ConnectOptions}。当开发者需要持久化容器类型数据（如`Array<S>`）时，需要使用
 * `ConnectOptionsCollections`入参。
 * 
 * 如下展示`StorageDefaultCreator<T>`和`StorageDefaultCreator<S>`示例：
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice
 * @since 23 dynamic
 */
export class ConnectOptionsCollections<T extends CollectionType<S>, S extends object> extends ConnectOptions<T> {
  /**
   * 用于持久化容器类型数据，当提供默认`defaultSubCreator`时，则需要同时提供默认构造器`defaultCreator`，不提供默认构造器会导致持久化失败。集合项类型`S`必须与`defaultSubCreator`的
   * 返回类型相同。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 23 dynamic
   */
  defaultCreator?: StorageDefaultCreator<T>;

  /**
   * 使用该集合项默认构造函数，用于持久化容器类数据。使用此参数时，必须同时提供`defaultCreator`，否则会导致持久化失败。如果defaultSubCreator返回的是`undefined`或`null`时，会导致持久化失
   * 败。 当持久化用户自定义class类集合（如`Array<ClassA>`）时，`defaultCreator`中的泛型类型`T`为`Array<ClassA>`，则`defaultSubCreator`中的泛型类型`S`为
   * `ClassA`。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 23 dynamic
   */
  defaultSubCreator?: StorageDefaultCreator<S>;
}

/**
 * 继承自[AppStorageV2]{@link AppStorageV2}，PersistenceV2提供UI状态的持久化存储能力，支持将应用状态数据持久化到磁盘，在应用重启后恢复数据，适用于需要保留UI状态数据的场景。具体UI使用说
 * 明，详见[PersistenceV2(持久化存储UI状态)](docroot://ui/state-management/arkts-new-persistencev2.md)。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
export declare class PersistenceV2 extends AppStorageV2 {

  /**
   * 将键值对数据存储在应用磁盘中。如果给定的key已经存在于[PersistenceV2](docroot://ui/state-management/arkts-new-persistencev2.md)中，返回对应的值；否则，会通
   * 过获取默认值的构造器构造默认值，并返回。如果通过globalConnect连接的对象是
   * [\@ObservedV2](docroot://ui/state-management/arkts-new-observedV2-and-trace.md)对象，该对象
   * [\@Trace](docroot://ui/state-management/arkts-new-observedV2-and-trace.md)属性的变化，会触发整个关联对象的自动刷新；非\@Trace属性变化则不会自动持久
   * 化，如需持久化非\@Trace属性的变化，可调用[PersistenceV2.save]{@link PersistenceV2#save}接口手动存储。
   *
   * > **说明：**
   * >
   * > 1、若未指定key，使用默认构造器defaultCreator返回数据的类名作为key存入PersistenceV2中。
   * >
   * > 2、确保数据已经存储在PersistenceV2中，可省略默认构造器，获取存储的数据；否则必须指定默认构造器，不指定将导致应用异常。
   * >
   * > 3、同一个key，globalConnect不同类型的数据会导致应用异常，应用需要确保类型匹配。
   * >
   * > 4、key建议使用有意义的值，可由字母、数字、下划线组成，长度不超过255个字符，使用非法字符或空字符的行为是未定义的。
   * >
   * > 5、关联[\@Observed](docroot://ui/state-management/arkts-observed-and-objectlink.md)对象时，因为该类型的name属性未定义，
   * > 需要指定key或者自定义name属性。
   * >
   * > 6、数据的存储路径为应用级别，不同module使用相同的key和相同的加密分区进行globalConnect，存储的数据副本应用仅有一份。
   * >
   * > 7、globalConnect使用同一个key但设置了不同的加密级别，数据为第一个使用globalConnect的加密级别，并且PersistenceV2中的数据也会存入最先使用key的加密级别。
   * >
   * > 8、connect和globalConnect不建议混用，因为数据副本路径不同，如果混用，则key不可以一样，否则会crash。
   * >
   * > 9、EL5加密要想生效，需要开发者在module.json中配置字段ohos.permission.PROTECT_SCREEN_LOCK_DATA，
   * > 使用说明见[声明权限](docroot://security/AccessToken/declare-permissions.md)。
   *
   * @param { ConnectOptions<T> } type - globalConnect的配置参数，包含指定的类型、key、默认构造器和加密级别等配置项，详细说明见ConnectOptions参数说明。
   * @returns { T | undefined } 创建或获取数据成功时，返回数据；否则返回undefined。
   * @throws { BusinessError } 140103 - The specified type is not supported.
   * @throws { BusinessError } 140105 - The key has already been connected by connect.
   * @throws { BusinessError } 140106 - The specified security level is not in the range **0** to **4**.
   * @throws { BusinessError } 140107 - The data type does not match the key.
   * @throws { BusinessError } 140116 - The key is invalid; for example, the key cannot be parsed as a valid key.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 18 dynamic
   */
  static globalConnect<T extends object>(
    type: ConnectOptions<T>
  ): T | undefined;

  /**
   * 将键值对数据存储在应用磁盘中。支持集合类型
   * [`Array`，`Map`，`Set`，`collections.Array`，`collections.Map`，`collections.Set`类型的持久化](docroot://ui/state-management/arkts-new-persistencev2.md#globalconnect支持集合的类型)。
   * 注意在持久化`Array<ClassA>`类型的数据时，需要调用[`makeObserved`]{@link UIUtils#makeObserved}使返回的对象被观察到。不支持多个嵌套集合，例如不支持
   * `Array<Array<ClassA>>`的持久化。
   *
   * > **说明：**
   * >
   * > 1、若未指定key，使用默认构造器defaultCreator返回数据的类名作为key存入PersistenceV2中。
   * >
   * > 2、key建议使用有意义的值，可由字母、数字、下划线组成，长度不超过255，使用非法字符或空字符的行为是未定义的。
   * >
   * > 3、connect和globalConnect不建议混用，因为数据副本路径不同，如果混用，则key不可以一样，否则会crash。
   * >
   * > 其他通用条件详见globalConnect<sup>18+</sup>的说明。
   *
   * @param { ConnectOptionsCollections<T, S> | ConnectOptions<T> } type - globalConnect的配置参数，支持ConnectOptions和
   *     ConnectOptionsCollections两种类型，包含类型、key、默认构造器、集合项构造器等配置项，详细说明见ConnectOptions和ConnectOptionsCollections参数说明。
   *     <br>当开发者在ConnectOptionsCollections中提供默认defaultSubCreator时，则需要同时提供默认创建器defaultCreator，如果不提供，会导致持久化失败。且集合项类型S必须与
   *     defaultSubCreator的返回类型相同。如果返回类型不一致，编译会报错。
   * @returns { T | undefined } 创建或获取数据成功时，返回数据；否则返回undefined。
   * @throws { BusinessError } 140103 - The specified type is not supported.
   * @throws { BusinessError } 140105 - The key has already been connected by connect.
   * @throws { BusinessError } 140106 - The specified security level is not in the range **0** to **4**.
   * @throws { BusinessError } 140107 - The data type does not match the key.
   * @throws { BusinessError } 140116 - The key is invalid; for example, the key cannot be parsed as a valid key.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 23 dynamic
   */
  static globalConnect<T extends CollectionType<S>, S extends object>(
    type: ConnectOptionsCollections<T, S> | ConnectOptions<T>
  ): T | undefined;

  /**
   * 将指定的键值对数据持久化一次。
   *
   * > **说明：**
   * >
   * > 由于非[\@Trace](docroot://ui/state-management/arkts-new-observedV2-and-trace.md)的数据改变
   * > 不会触发[PersistenceV2](docroot://ui/state-management/arkts-new-persistencev2.md)的自动持久化，当非\@Trace的数据发生变化且需要持久化时，
   * > 可调用该接口持久化对应key的数据。
   * >
   * > 手动持久化当前内存中不处于connect状态的key是无意义的。
   * >
   * > 持久化过程中发生错误（如序列化失败或配额超限）时，若已通过[notifyOnError]{@link PersistenceV2#notifyOnError}注册回调，则错误通过该回调
   * > 上报。建议开发者注册回调以感知持久化失败；否则，错误将依据类型以抛出异常或记录错误日志的方式暴露。
   * >
   * > 入参为**null**或**undefined**时不会抛出异常，仅上报警告，该接口不生效。
   *
   * @param { string | TypeConstructorWithArgs<T> } keyOrType - 需要持久化的key；如果指定的是type类型，持久化的key为type的name。
   * @throws { BusinessError } 140103 - The specified type is not supported.
   * @throws { BusinessError } 140116 - The key is invalid; for example, the key cannot be parsed as a valid key.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  static save<T>(keyOrType: string | TypeConstructorWithArgs<T>): void;

  /**
   * 注册持久化失败时的回调函数。
   *
   * @param { PersistenceErrorCallback | undefined } callback - 持久化失败时的回调函数。回调参数包括：key（出错的键值）、reason（出错原因类型，取值为'quota'、'
   *     serialization'或'unknown'）、message（出错的详细信息）和oldValue（反序列化失败时返回的旧数据，可选）。
   *     若未调用该接口（或传入**undefined**取消注册回调），持久化错误将依据类型以抛出异常或记录错误日志的方式暴露。建议开发者注册回调以感知持久化失败。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  static notifyOnError(callback: PersistenceErrorCallback | undefined): void;
}

/**
 * 类构造函数。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
export interface TypeConstructor<T> {

  /**
   * 创建并返回一个指定类型T的实例。
   *
   * @returns { T } T类型的实例。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  new(): T;
}

/**
 * 属性装饰器，用于装饰嵌套类中属于自定义class类的属性。
 *
 * @param { TypeConstructor<T> } type - 标记类属性的类型，仅支持自定义class类型，传入其他类型会导致持久化失败。
 * @returns { PropertyDecorator } 属性装饰器，用于装饰嵌套类中属于自定义class类的属性。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
export declare type TypeDecorator = <T>(type: TypeConstructor<T>) => PropertyDecorator;

/**
 * @Type装饰类属性，用于[状态管理V2](docroot://ui/state-management/arkts-state-management-overview.md#状态管理v2)，确保序列化类时不丢失属性的复杂类型。
 * 在使用[PersistenceV2]{@link PersistenceV2}等持久化能力对复杂类对象进行序列化和反序列化时，类的属性类型信息可能会丢失。通过@Type标记属性的原始类型，
 * 可确保在序列化过程中正确保留和还原属性的复杂类型信息，适用于需要持久化或序列化复杂对象的场景，例如应用状态持久化存储、跨组件复杂数据传递等。
 *
 * 开发指南参考：[@Type装饰器：标记类属性的类型](docroot://ui/state-management/arkts-new-type.md)。
 *
 * @Type标记属性的原始类型，可确保在序列化过程中正确保留和还原属性的复杂类型信息。
 *
 * type：标记类属性的原始类型，取值为对应类的构造函数，需与被装饰属性的类型一致。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 * @noninterop
 */
export declare const Type: TypeDecorator;

/**
 * UIUtils状态管理相关的工具方法，包括获取代理对象的原始对象、将非观察数据变为可观察数据、动态添加和删除状态变量监听、同步刷新状态变量修改、创建数据绑定等，适用于需要手动管理状态观察、监听和同步刷新的场景。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 12 dynamic
 */
export declare class UIUtils {
  /**
   * 从状态管理框架包裹的代理对象中获取原始对象。详见[getTarget接口：获取状态管理框架代理前的原始对象](docroot://ui/state-management/arkts-new-getTarget.md)。
   *
   * @param { T } source - 数据源对象，即被状态管理框架包裹的代理对象，用于获取去除代理后的原始对象。
   * @returns { T } 数据源对象去除状态管理框架所加代理后的原始对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  static getTarget<T extends object>(source: T): T;

  /**
   * 将普通不可观察数据变为可观察数据。详见[makeObserved接口：将非观察数据变为可观察数据](docroot://ui/state-management/arkts-new-makeObserved.md)。
   *
   * @param { T } source - 数据源对象。支持非@Observed和@ObservedV2装饰的class，JSON.parse返回的Object和@Sendable修饰的class。
   *     <br>支持Array、Map、Set和Date。
   *     <br>支持collections.Array、collections.Set和collections.Map。
   *     <br>具体使用规则，详见[makeObserved接口：将非观察数据变为可观察数据](docroot://ui/state-management/arkts-new-makeObserved.md)。
   * @returns { T } 对于支持的入参类型，返回可观察的数据。对于不支持的入参类型，返回数据源对象本身。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 12 dynamic
   */
  static makeObserved<T extends object>(source: T): T;

  /**
   * 将不可观察的对象包装成状态管理V1可观察的对象，其能力等同于@Observed，可初始化@ObjectLink。
   * 
   * 该接口可搭配[enableV2Compatibility]{@link UIUtils#enableV2Compatibility}应用于状态管理V1和V2混用场景，详见
   * [状态管理V1和V2混用指导（API version 19及之后）](docroot://ui/state-management/arkts-v1-v2-mixusage.md)。
   *
   * @param { T } source - 数据源。支持普通class、Array、Map、Set、Date类型。
   *     <br>不支持[@arkts.collections (ArkTS容器集)]{@link @arkts.collections:collections}和
   *     [@Sendable](docroot://arkts-utils/arkts-sendable.md)修饰的class。
   *     <br>不支持undefined和null。不支持状态管理V2的数据和[makeObserved]{@link UIUtils#makeObserved}的返回值。
   * @returns { T } 对于支持的入参类型，返回状态管理V1的观察数据。对于不支持的入参类型，返回数据源对象本身。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamiconly
   */
  static makeV1Observed<T extends object>(source: T): T;

  /**
   * 使V1的状态变量能够在\@ComponentV2中观察，主要应用于状态管理V1、V2混用场景。详见
   * [状态管理V1和V2混用指导（API version 19及之后）](docroot://ui/state-management/arkts-v1-v2-mixusage.md)。
   *
   * @param { T } source - 数据源，仅支持V1状态数据，如被@Observed装饰的对象或被makeV1Observed方法转换的对象。传入非V1状态数据时返回数据源本身。
   * @returns { T } 如果数据源是V1的状态数据，则返回能够在@ComponentV2中观察的数据。否则返回数据源本身。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 19 dynamiconly
   */
  static enableV2Compatibility<T extends object>(source: T): T;

  /**
   * 给状态管理V2的状态变量动态添加监听方法，详见
   * [addMonitor/clearMonitor](docroot://ui/state-management/arkts-new-addMonitor-clearMonitor.md)。
   *
   * @param { object } target - 目标对象，仅支持
   *     [@ComponentV2](docroot://ui/state-management/arkts-create-custom-components.md#componentv2)和
   *     [@ObservedV2](docroot://ui/state-management/arkts-new-observedV2-and-trace.md)实例。
   *     <br>对于不支持的类型，会抛出运行时错误，错误码见表格。
   * @param { string | string[] } path - 添加监听的变量名路径。可指定一个路径或者传入string数组用于一次性指定多个监听的变量路径。
   *     <br>仅支持string和string数组，对于不支持的类型，会抛出运行时错误，错误码见表格。
   * @param { MonitorCallback } monitorCallback - 给对应的状态变量注册的监听函数，即path路径对应的状态变量改变时，会回调对应的函数。
   *     <br>对于不支持的类型，会抛出运行时错误，错误码见表格。
   * @param { MonitorOptions} [options] - 监听函数的配置项，具体可见[MonitorOptions]{@link MonitorOptions}。默认为异步回调。
   * @throws { BusinessError } 130000 - addMonitor failed because the target is illegal. The target must be an instance
   *     of @ObservedV2 (with at least one @Trace inside) or @ComponentV2.
   * @throws { BusinessError } 130001 - addMonitor failed because path must be string or Array of string.
   * @throws { BusinessError } 130002 - addMonitor failed because the monitorFunc is illegal, monitorFunc must be
   *     function or but cannot be an anonymous function.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  static addMonitor(target: object, path: string | string[], monitorCallback: MonitorCallback, options?: MonitorOptions): void;

  /**
   * 删除通过[addMonitor]{@link UIUtils#addMonitor}给状态管理V2的状态变量添加的监听方法，详见
   * [addMonitor/clearMonitor](docroot://ui/state-management/arkts-new-addMonitor-clearMonitor.md)。
   *
   * @param { object } target - 目标对象，仅支持
   *     [@ComponentV2](docroot://ui/state-management/arkts-create-custom-components.md#componentv2)和
   *     [@ObservedV2](docroot://ui/state-management/arkts-new-observedV2-and-trace.md)实例。
   *     <br>对于不支持的类型，会抛出运行时错误，错误码见表格。
   * @param { string | string[] } path - 删除监听的变量名路径。可指定一个路径或者传入string数组用于一次性指定删除多个状态变量的监听函数。
   *     <br>仅支持string和数组，对于不支持的类型，会抛出运行时错误，错误码见表格。
   * @param { MonitorCallback } [monitorCallback] - 指定被删除的监听函数。
   *     <br>当开发者不传此参数时，将删除path对应变量注册的所有监听函数。
   *     <br>对于不支持的类型，会抛出运行时错误，错误码见表格。
   * @throws { BusinessError } 130000 - clearMonitor failed because the target is illegal. The target must be an
   *     instance of @ObservedV2 (with at least one @Trace inside) or @ComponentV2.
   * @throws { BusinessError } 130001 - clearMonitor failed because path must be string or Array of string.
   * @throws { BusinessError } 130002 - clearMonitor failed because the monitorFunc is illegal, monitorFunc must be
   *     function or but cannot be an anonymous function.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  static clearMonitor(target: object, path: string | string[], monitorCallback?: MonitorCallback) : void;

  /**
   * 创建只读的单向数据绑定实例，用于构建[\@Builder](docroot://ui/state-management/arkts-builder.md)函数中参数类型为`Binding`的对应实参。
   *
   * @param { GetterCallback<T> } getter - 获取值的回调函数，每次访问值都会重新执行函数，获取最新值。
   * @returns { Binding<T> } 仅包含一个`value`属性，用于获取当前绑定的值。只能读取值，不能直接修改。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  static makeBinding<T>(getter: GetterCallback<T>): Binding<T>;

  /**
   * 创建可修改的双向数据绑定实例，用于构建\@Builder函数中参数类型为`MutableBinding`的对应实参。
   *
   * @param { GetterCallback<T> } getter - 获取值的回调函数，每次访问值都会重新执行函数，获取最新值。
   * @param { SetterCallback<T> } [setter] - 定义如何更新值，当`.value`被修改时自动调用此函数。
   * @returns { MutableBinding<T> } 包含一个`value`属性，支持通过`.value`读取和修改数据，设置值时会检查类型是否匹配泛型`T`。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  static makeBinding<T>(getter: GetterCallback<T>, setter: SetterCallback<T>): MutableBinding<T>;

  /**
   * 同步刷新指定的状态变量，该接口接收一个闭包函数，仅刷新闭包函数内的修改，包括更新[@Computed计算](docroot://ui/state-management/arkts-new-computed.md)、
   * [@Monitor回调](docroot://ui/state-management/arkts-new-monitor.md)以及重新渲染UI节点，详见
   * [applySync/flushUpdates/flushUIUpdates接口：同步刷新](docroot://ui/state-management/arkts-new-applySync-flushUpdates-flushUIUpdates.md)。
   *
   * @param { TaskCallback } task - 闭包函数，该闭包中产生的状态变量修改会同步执行。
   * @returns { T } 闭包函数执行得到的返回值。
   * @throws { BusinessError } 140001 - The function is not allowed to be called in @Computed
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 22 dynamic
   */
  static applySync<T>(task: TaskCallback): T;
  /**
   * 同步刷新在调用该函数之前所有的状态变量修改，包括更新@Computed计算、@Monitor回调以及重新渲染UI节点，详见
   * [applySync/flushUpdates/flushUIUpdates接口：同步刷新](docroot://ui/state-management/arkts-new-applySync-flushUpdates-flushUIUpdates.md)。
   *
   * @throws { BusinessError } 140001 - The function is not allowed to be called in @Computed
   * @throws { BusinessError } 140002 - The function is not allowed to be called in @Monitor
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 22 dynamic
   */
  static flushUpdates(): void;

  /**
   * 立即处理在调用该函数之前所有的状态变量修改，同步[标脏](docroot://ui/state-management/arkts-state-management-introduce.md#触发更新)对应的UI节点，但不会同步执行
   * @Computed计算和@Monitor回调，详见
   * [applySync/flushUpdates/flushUIUpdates接口：同步刷新](docroot://ui/state-management/arkts-new-applySync-flushUpdates-flushUIUpdates.md)。
   *
   * @throws { BusinessError } 140001 - The function is not allowed to be called in @Computed
   * @throws { BusinessError } 140002 - The function is not allowed to be called in @Monitor
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 22 dynamic
   */
  static flushUIUpdates(): void;

  /**
   * 判断数据对象是否为可观察对象，并返回观察结果。详见[canBeObserved接口：判断对象是否为可被观察对象](docroot://ui/state-management/arkts-new-canBeObserved.md)。
   *
   * @param { T } source - 输入一个数据对象，判断其是否可被观察。支持Array、Map、Set和Date类型数据。
   *     <br>具体使用规则，详见[canBeObserved接口：判断对象是否为可被观察对象](docroot://ui/state-management/arkts-new-canBeObserved.md)。
   * @returns { ObservedResult } 返回对象是否可被观察的结果。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  static canBeObserved<T extends object>(source: T): ObservedResult;

  /**
   * getLifecycle用于获取[自定义组件的生命周期]{@link @ohos.arkui.StateManagement}实例。
   *
   * @param { T } customComponent - 自定义组件实例。
   * @returns { CustomComponentLifecycle } 自定义组件的生命周期实例。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  static getLifecycle<T extends BaseCustomComponent>(customComponent: T): CustomComponentLifecycle;

  /**
   * 返回给定@Component(V1)或@ComponentV2的[CustomComponentContext]{@link CustomComponentContext}。使用它来访问组件的复用池。有关复用池的详细信息，请参阅
   * [全局复用池：集中化的组件回收与复用](docroot://ui/state-management/arkts-global-reuse-pool.md)。
   *
   * @param { T } customComponent - 要获取其上下文的@Component或@ComponentV2实例。
   * @returns { CustomComponentContext } 给定组件实例的上下文对象。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  static getCustomComponentContext<T extends BaseCustomComponent>(customComponent: T): CustomComponentContext;
}

/**
 * 同步执行的回调方法。
 *
 * @returns { T } 闭包函数执行得到的返回值。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 22 dynamic
 */
declare type TaskCallback = () => T;

/**
 * 参数为[IMonitor]{@link IMonitor}类型的监听回调函数。
 *
 * @param { IMonitor} monitorValue - 回调函数传入的变化信息，包含状态变量变化的路径（dirty）、变化前后的值（通过value方法获取）等详细信息。具体属性和方法详见IMonitor。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 20 dynamic
 */
export declare type MonitorCallback = (monitorValue: IMonitor) => void;

/**
 * [addMonitor]{@link UIUtils#addMonitor}的可选参数，用于配置回调类型以及是否使能通配符能力。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 20 dynamic
 */
export interface MonitorOptions {
  /**
   * 配置当前回调函数是否为同步回调。true为同步回调。默认值为false，即异步回调。
   *
   * @default false
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  isSynchronous?: boolean;

  /**
   * 配置当前addMonitor是否使能通配符能力。true表示使能，false表示关闭。默认值为false，即关闭。当关闭通配符能力，但路径中含有通配符时，该路径将视为不合法路径。
   *
   * @default false
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  enableWildcard?: boolean;
}

/**
 * 获取值的回调方法。
 *
 * @returns { T } 回调函数获取到的值。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 20 dynamic
 */
export declare type GetterCallback<T> = () => T;

/**
 * 设置值的回调方法。
 *
 * @param { T } newValue - 要设置的新值，当绑定值被修改时传入此参数。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 20 dynamic
 */
export declare type SetterCallback<T> = (newValue: T) => void;

/**
 * 只读数据绑定的泛型类，可以绑定任意类型的数据。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 20 dynamic
 */
export declare class Binding<T> {
  /**
   * 提供get访问器，用于获取绑定的值。
   *
   * @returns { T } 当前绑定的值，返回值类型为泛型参数T，与Binding<T>定义的类型一致。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  get value(): T;
}

/**
 * 可变数据绑定的泛型类，允许对绑定值进行读写操作，提供完整的get和set访问器。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 20 dynamic
 */
export declare class MutableBinding<T> {
  /**
   * 提供get访问器，用于获取绑定的值。
   *
   * @returns { T } 当前绑定的值，返回值类型为泛型参数T，与Binding<T>定义的类型一致。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  get value(): T;

  /**
   * 提供set访问器，用于设置当前绑定值的值。构造MutableBinding类实例时必须提供set访问器，否则触发set访问器会造成运行时错误。
   *
   * @param { T } newValue - 要设置的新值，当绑定值被修改时传入此参数。类型与MutableBinding<T>定义的泛型T一致。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 20 dynamic
   */
  set value(newValue: T);
}

/**
 * 对象是否可被观察的结果。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 23 dynamic
 */
export interface ObservedResult {
  /**
   * 对象是否可被观察。
   * 
   * true：表示是可被观察对象。
   * 
   * false：表示不是可被观察对象。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  isObserved: boolean;

  /**
   * 对象是否可被观察的原因。
   * 
   * 不可被观察原因：对象本身是不可被观察的。
   * 
   * 可被观察原因或使用场景：
   * 
   * 1. V1对象被[@Observed](docroot://ui/state-management/arkts-observed-and-objectlink.md)装饰器装饰或对象是被[makeV1Observed]{@link UIUtils#makeV1Observed}方法转换的。 
   * 2. V1对象被[@Observed](docroot://ui/state-management/arkts-observed-and-objectlink.md)装饰器装饰或对象是被[makeV1Observed]{@link UIUtils#makeV1Observed}方法转换的，但对象没有被UI组件使用。 
   * 3. V1对象被[enableV2Compatibility]{@link UIUtils#enableV2Compatibility}方法转换后传入V2组件。 
   * 4. V1对象被[enableV2Compatibility]{@link UIUtils#enableV2Compatibility}方法转换后传入V2组件，但没有被V2组件使用。 
   * 5. V2对象是被[@ObservedV2/@Trace](docroot://ui/state-management/arkts-new-observedV2-and-trace.md)装饰的。
   * 6. V2对象是被[makeObserved]{@link UIUtils#makeObserved}方法转换的。 
   * 7. V2对象属于Array/Map/Set/Date类型。 
   * 8. V2对象是被[@ObservedV2/@Trace](docroot://ui/state-management/arkts-new-observedV2-and-trace.md)装饰的，但对象没有被UI组件使用。 
   * 9. V2对象是被[makeObserved]{@link UIUtils#makeObserved}方法转换的，但没有被UI组件使用。 
   * 10. V2对象属于Array/Map/Set/Date类型，但没有被UI组件使用。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  reason: string;

  /**
   * 对象可被观察时，数组中内容为对象关联的装饰器和组件信息。对象不可被观察时，此数组为空。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  decoratorInfo: Array<DecoratorInfo>;
}

/**
 * 可被观察对象关联的装饰器和组件信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 23 dynamic
 */
export interface DecoratorInfo {
  /**
   * 当对象是V1对象时，值是对象关联的装饰器名称。
   * 
   * 当V1对象使用[@Track](docroot://ui/state-management/arkts-track.md)时，值为：'@Track'。
   * 
   * 当V2对象使用[@Trace](docroot://ui/state-management/arkts-new-observedV2-and-trace.md)时，值为：'@Trace'。
   * 
   * 当V2对象使用[makeObserved]{@link UIUtils#makeObserved}时，值为：'MakeObserved'。
   * 
   * 当V2对象使用[enableV2Compatibility]{@link UIUtils#enableV2Compatibility}时，值为：'EnableV2Compatible'。 
   * 
   * 当V2对象使用built-in类型数据时，值为：'ProxyObservedV2'。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  decoratorName: string;

  /**
   * 被装饰器装饰的属性名称。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  stateVariableName: string;

  /**
   * V1对象返回被使用的组件名称。
   * 
   * V1对象有属性使用[@Track](docroot://ui/state-management/arkts-track.md)装饰器时返回对象名称。
   * 
   * V2对象返回对象名称。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  owningComponentOrClassName: string;

  /**
   * V1对象返回被使用的组件id。
   * 
   * **当V1对象有属性使用[@Track](docroot://ui/state-management/arkts-track.md)装饰器时，无组件id，返回-1；V2对象同样无组件id，返回-1。**
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  owningComponentId: number;

  /**
   * 使用该可观察对象的组件信息。若对象没有用在任何UI上，则返回空数组。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  dependentInfo: Array<ElementInfo>;
}

/**
 * 可被观察对象关联的组件信息，包含系统组件和自定义组件。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 23 dynamic
 */
export interface ElementInfo {
  /**
   * 组件的名称。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  elementName: string;

  /**
   * 组件的ID。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  elementId: number;
}

/**
 * CustomComponentLifecycle用于监控自定义组件生命周期的变化，
 * 开发者可以通过[UIUtils.getLifecycle]{@link UIUtils#getLifecycle}获取CustomComponentLifecycle实例。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 23 dynamic
 */
export declare interface CustomComponentLifecycle {
  /**
   * getCurrentState函数用于获取自定义组件当前的生命周期状态。调用此方法前，
   * 需先通过[UIUtils.getLifecycle]{@link UIUtils#getLifecycle}获取CustomComponentLifecycle实例。
   *
   * @returns { CustomComponentLifecycleState } - 自定义组件当前的生命周期状态。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  getCurrentState(): CustomComponentLifecycleState;

  /**
   * addObserver函数用于注册自定义组件生命周期监听器。调用此方法前，
   * 需先通过[UIUtils.getLifecycle]{@link UIUtils#getLifecycle}获取CustomComponentLifecycle实例。
   * 当自定义组件的生命周期发生变化时，会触发监听器中相应的生命周期回调函数。
   * 
   * 调用addObserver注册监听器后，必须在组件销毁或不再需要监听时调用[removeObserver]{@link CustomComponentLifecycle#removeObserver}移除监听器，两者需成对使用。
   * 若未调用removeObserver移除监听器，可能导致监听器持续触发回调并引发内存泄漏。
   *
   * @param { CustomComponentLifecycleObserver } observer - 自定义组件生命周期的监听器。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  addObserver(observer: CustomComponentLifecycleObserver): void;

  /**
   * removeObserver函数用于移除自定义组件生命周期监听器。调用此方法前，
   * 需先通过[UIUtils.getLifecycle]{@link UIUtils#getLifecycle}获取CustomComponentLifecycle实例。解除注册后，即使自定义组件的生命周期状态发生变化，
   * 也不会触发监听器中相应的生命周期回调函数。
   *
   * @param { CustomComponentLifecycleObserver } observer - 自定义组件生命周期的监听器。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  removeObserver(observer: CustomComponentLifecycleObserver): void;
}

/**
 * 开发者注册自定义组件生命周期回调后，当该自定义组件的生命周期发生变化时，将触发监听器中相应的生命周期回调。与生命周期装饰器的区别在于：生命周期装饰器由组件自身响应生命周期事件，
 * CustomComponentLifecycleObserver从外部观察组件生命周期事件；若仅需组件自身响应生命周期变化，使用生命周期装饰器即可，若需集中监控多个组件的生命周期，
 * 则使用CustomComponentLifecycleObserver。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 23 dynamic
 */
export declare interface CustomComponentLifecycleObserver {
  /**
   * aboutToAppear函数在创建自定义组件的新实例后、其build()函数执行之前被调用。开发者可以在此阶段修改状态变量，更改将在后续执行build()函数中生效。
   * 其功能与[aboutToAppear]{@link BaseCustomComponent.aboutToAppear}类似，受自定义组件状态机约束，
   * 在被监听的自定义组件向CustomComponentLifecycleState.APPEARED转变时触发回调。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  aboutToAppear?(): void;

  /**
   * onDidBuild函数在自定义组件的build()函数执行后被调用，受自定义组件状态机约束，在被监听的自定义组件状态向CustomComponentLifecycleState.BUILT转变时触发回调。
   * 开发者可以在此阶段实现不影响实际UI的功能，例如事件数据上报。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  onDidBuild?(): void;

  /**
   * aboutToDisappear函数在自定义组件被销毁之前执行。不建议在aboutToDisappear函数中修改状态变量，特别是\@Link变量的修改可能会导致应用程序行为不稳定。
   * 其功能与[aboutToDisappear]{@link BaseCustomComponent.aboutToDisappear}类似，不同的是，
   * CustomComponentLifecycleObserver中的aboutToDisappear函数受状态机约束，
   * 只有被监听的自定义组件状态向CustomComponentLifecycleState.DISAPPEARED转变前触发回调。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  aboutToDisappear?(): void;

  /**
   * 当可复用的自定义组件从缓存中重新添加到节点树时调用aboutToReuse函数，受自定义组件状态机约束，即从CustomComponentLifecycleState.RECYCLED
   * 到CustomComponentLifecycleState.BUILT阶段触发回调。最后，复用会递归遍历所有子组件，对每个完成复用的子组件调用子组件中注册的aboutToReuse函数。在状态管理V1的组件里，
   * 该函数允许有一个入参或者无参，当params存在时表示V1组件的复用回调；在状态管理V2的组件里，该函数没有入参。
   *
   * > **说明：**
   * >
   * > - 在状态管理V1的组件里，aboutToReuse函数允许有一个入参或者无参。入参params建议为Record\<string, Object \| undefined \| null\>类型。
   * >
   * > - 在状态管理V2的组件里，aboutToReuse函数没有入参。
   *
   * @param { Record<string, Object | undefined |null> } [params] - 组件复用时接收的构造参数，仅V1组件的复用回调支持该参数。不传此参数时，复用回调函数无入参。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  aboutToReuse?(params?: Record<string, Object | undefined | null>): void;

  /**
   * 当组件被回收后，先执行应用程序中定义的资源释放等回收操作，完成回收后调用aboutToRecycle函数，受自定义组件状态机约束，即从CustomComponentLifecycleState.BUILT
   * 到CustomComponentLifecycleState.RECYCLED阶段触发回调。随后该组件被冻结，以避免该组件处于复用池时进行UI更新。最后，回收会递归遍历所有子组件，
   * 对每个完成回收的子组件调用子组件中注册的aboutToRecycle函数。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  aboutToRecycle?(): void;
}

/**
 * 自定义组件当前的生命周期状态。
 * 
 * 生命周期状态由内部状态机驱动。仅以下状态转换为合法转换，[CustomComponentLifecycleObserver]{@link CustomComponentLifecycleObserver}的回调和生命周期
 * 装饰器仅在这些转换时触发：
 *
 * | 当前状态       | 合法的下一状态                        | 触发的回调 |
 * | -------------- | ------------------------------------ | ------------------ |
 * | INIT           | APPEARED, DISAPPEARED                | \@ComponentAppear / aboutToAppear |
 * | APPEARED       | BUILT, DISAPPEARED                   | \@ComponentBuilt / onDidBuild |
 * | BUILT          | RECYCLED, DISAPPEARED                | \@ComponentRecycle / aboutToRecycle, \@ComponentDisappear / aboutToDisappear |
 * | RECYCLED       | BUILT（复用）, DISAPPEARED           | \@ComponentReuse / aboutToReuse |
 * | DISAPPEARED    | （终态）                              | - |
 *
 * 可随时调用[getCurrentState]{@link CustomComponentLifecycle#getCurrentState}查询当前状态。非法的状态事件将被状态机忽略并记录于错误日志中。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 23 dynamic
 */
export declare enum CustomComponentLifecycleState {
  /**
   * 初始化状态。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  INIT = 0,

  /**
   * 准备展开状态。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  APPEARED = 1,

  /**
   * 已展开状态。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  BUILT = 2,

  /**
   * 回收状态。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  RECYCLED = 3,

  /**
   * 已销毁状态。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 23 dynamic
   */
  DISAPPEARED = 4,
}

/**
 * \@ComponentInit装饰的函数在自定义组件初始化即将完成时执行，先于\@ComponentAppear触发。开发者可以在此时注册生命周期监听器和修改状态变量。
 * 与\@ComponentAppear的区别在于：\@ComponentInit侧重于初始化阶段的准备操作（如注册监听），\@ComponentAppear侧重于组件即将展现前的状态变更，两者配合使用可分别承担初始化与显现前的职责。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 23 dynamic
 */
export declare const ComponentInit: MethodDecorator;

/**
 * 与aboutToAppear相似，\@ComponentAppear装饰的函数在创建自定义组件的新实例后，在其build()函数执行前调用，不同的是，\@ComponentAppear装饰的函数
 * 仅在自定义组件处于[CustomComponentLifecycleState]{@link CustomComponentLifecycleState}.INIT状态才会触发。
 * 允许在\@ComponentAppear装饰的函数中改变状态变量，更改将在后续执行build()函数中生效。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 23 dynamic
 */
export declare const ComponentAppear: MethodDecorator;

/**
 * \@ComponentBuilt装饰的函数在自定义组件的build()函数首次执行后调用，即从CustomComponentLifecycleState.APPEARED到
 * CustomComponentLifecycleState.BUILT的阶段触发。开发者可以在此阶段实现埋点数据上报等不影响实际UI的功能。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 23 dynamic
 */
export declare const ComponentBuilt: MethodDecorator;

/**
 * 当可复用的自定义组件从缓存中重新添加到节点树时调用\@ComponentReuse装饰的函数，即从CustomComponentLifecycleState.RECYCLED
 * 到CustomComponentLifecycleState.BUILT阶段触发，以接收组件的构造参数。最后，复用会递归遍历所有子组件，对每个完成复用的子组件，会调用子组件中\@ComponentReuse装饰的函数。
 *
 * > **说明：**
 * >
 * > - 在状态管理V1的组件里，\@ComponentReuse装饰的函数允许有一个入参或者无参。入参params建议为Record\<string, Object \| undefined \| null\>类型。
 * >
 * > - 在状态管理V2的组件里，\@ComponentReuse装饰的函数没有入参。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 23 dynamic
 */
export declare const ComponentReuse: MethodDecorator;

/**
 * 当组件被回收后，先执行应用程序中定义的资源释放等回收操作，完成回收后调用\@ComponentRecycle装饰的函数，即从CustomComponentLifecycleState.BUILT
 * 到CustomComponentLifecycleState.RECYCLED阶段触发。随后该组件被冻结，以避免该组件处于复用池时进行UI更新。最后，回收会递归遍历所有子组件，
 * 对每个完成回收的子组件调用子组件中\@ComponentRecycle装饰的函数。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 23 dynamic
 */
export declare const ComponentRecycle: MethodDecorator;

/**
 * 自定义组件由非激活状态转变为激活状态后，调用@ComponentActive装饰的函数。在组件回收复用场景下，当缓存的组件被重新复用（即从复用池重新添加到节点树）时，组件由非激活状态转为激活状态，触发此回调。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
export declare const ComponentActive: MethodDecorator;

/**
 * 自定义组件由激活状态转变为非激活状态后，调用@ComponentInactive装饰的函数。在组件回收复用场景下，当组件被回收到复用池时，组件由激活状态转为非激活状态，触发此回调。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
export declare const ComponentInactive: MethodDecorator;

/**
 * @ComponentDisappear装饰的函数在自定义组件销毁前执行，即向CustomComponentLifecycleState.DISAPPEARED状态转变时触发。不建议在此函数中改变状态变量，
 * 特别是\@Link变量的修改可能会导致应用程序行为不稳定。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 23 dynamic
 */
export declare const ComponentDisappear: MethodDecorator;

/**
 * `CustomComponentContext`类提供对组件级服务的访问，包括复用池。通过
 * [UIUtils.getCustomComponentContext]{@link UIUtils#getCustomComponentContext}获取实例。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
export declare interface CustomComponentContext {
  /**
   * 返回该自定义组件拥有的全局复用池。如果组件或其上层组件没有通过`reusePool`和`poolAccepts`配置全局复用池，则返回`undefined`。配置全局复用池方式请参考
   * [全局复用开发指南](docroot://ui/state-management/arkts-global-reuse-pool.md)。
   *
   * @returns { IReusePool | undefined } 当前组件配置全局复用池时，返回复用池信息，否则返回`undefined`。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  getReusePool(): IReusePool | undefined;

  /**
   * 返回该自定义组件拥有的默认复用池。
   *
   * @returns { IDefaultReusePool | undefined } 当前组件存在默认复用池时，返回默认复用池，否则返回`undefined`。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  getDefaultReusePool(): IDefaultReusePool | undefined;

  /**
   * 将当前自定义组件置为异步加载。组件实际内容由框架在异步任务中加载，不再阻塞页面转场主线程。
   *
   * 当开发者需要在页面转场等对帧率敏感的场景下，避免自定义组件同步加载导致丢帧卡顿时，使用本方法。调用成功后，
   * 该自定义组件进入由组件上下文管理的异步加载状态。加载未完成期间，显示已注册的占位组件（已配置且可找到时）或
   * 不显示；加载完成后，占位组件自动替换为实际内容，并由框架自动触发渲染更新。
   *
   * 与[IReusePool.preRender()]{@link IReusePool#preRender}（预渲染可复用组件实例）不同，本方法延后的是组件实例的
   * 加载时机；本方法为配置型接口，返回**void**。
   *
   * > **说明：**
   * >
   * > 1、本方法仅对当前自定义组件实例生效；未调用本方法的组件保持既有同步加载行为。
   * > 2、占位模板须先通过
   * > [getPlaceholderRegister()]{@link @ohos.arkui.UIContext:UIContext#getPlaceholderRegister}注册，且builder须为全局
   * > 无参**\@Builder({ isPlaceholder: true })** 函数。
   * > 3、**timeout**取值（正数、**0**、负数）的语义请参考
   * > [CustomComponentAsyncLoadOptions.timeout]{@link CustomComponentAsyncLoadOptions#timeout}。
   * > 4、本期不处理异步加载失败场景，由超时强制加载机制兜底。
   *
   * @param { CustomComponentAsyncLoadOptions } [options] - 异步加载配置。默认值**undefined**表示加载完成前不显示
   *     占位组件，并使用缺省超时阈值（**1000** ms）。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  enableAsyncLoad(options?: CustomComponentAsyncLoadOptions): void;
}

/**
 * 描述自定义组件异步加载的配置选项。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export declare interface CustomComponentAsyncLoadOptions {
  /**
   * 异步加载期间显示的占位组件。取值为
   * [PlaceholderOptions]{@link @ohos.arkui.placeholderRegister:PlaceholderOptions}对象：**id**指向经
   * [getPlaceholderRegister()]{@link @ohos.arkui.UIContext:UIContext#getPlaceholderRegister}注册的模板，**size**为
   * **SizeOptions**类型的布局建议。若配置，该尺寸作为占位根节点的理想尺寸参与测量：数字单位为vp，带单位
   * 字符串保留其单位，Resource类型视为未设置。**size**未配置，或其中某一维未设置或非法时，占位组件按占位
   * 模板自身的设置布局。
   *
   * 未配置**placeholder**，或其**id**为空或未注册时，异步加载完成前不显示占位组件。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  placeholder?: PlaceholderOptions;

  /**
   * 异步加载的超时阈值，单位ms，默认值为**1000**。
   *
   * 取值可为任意数值。**NaN**按默认值（**1000**）处理，**正/负无穷大**按负值处理。正小数值向上取整到整毫秒。
   * 若组件在**timeout**毫秒内未完成加载，框架会在后续帧中强制加载该组件，且单帧强制加载的组件数量不超过
   * 系统定义的上限。取值**0**表示不等待：组件在后续帧中被强制加载。取值为负数（含**正/负无穷大**）表示
   * 永不超时：组件持续等待直至异步加载完成。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  timeout?: number;
}

/**
 * `IReusePool`接口提供自定义组件上的全局复用池的相关功能，包括查询回收组件的当前数量和上限信息、预渲染可复用组件到复用池中等，适用于开发者需要手动管理和优化组件复用效率的场景。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
export declare interface IReusePool {
  /**
   * 检索此复用池中给定可复用组件类型的回收实例信息。
   *
   * @param { ReusableComponentConstructor } constructor - 要查询的可复用自定义组件的构造函数。
   * @param { string } [reuseId] - 可选的reuseId用于过滤结果。如果指定，则仅返回此特定reuseId复用池的信息。默认值是undefined，返回所有reuseId复用池信息。
   * @returns { IReusableInfo[] | IReusableInfo | undefined } 如果此复用池未配置为接受给定的组件类型，则返回`undefined`。
   *     <br>如果将`reuseId`指定为参数，则返回单个`IReusableInfo`（即使计数为0 且maxCount为默认值）。
   *     <br>如果未指定`reuseId`参数且复用组件在创建时未使用reuseId，则返回单个`IReusableInfo`。
   *     <br>如果未指定`reuseId`参数但复用组件在创建时使用了reuseId，则返回一个`Array<IReusableInfo>`，为每个具有正计数或非默认maxCount的reuseId提供单独的条目，外加一个
   *     `reuseId: undefined`的条目。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  getReusableInfo(constructor: ReusableComponentConstructor,
    reuseId?: string): IReusableInfo[] | IReusableInfo | undefined;

  /**
   * 调用空闲任务以预创建可复用组件并在首次使用前将其放入复用池。
   *
   * > **说明：**
   * >
   * > 1. `preRender`仅将池配置为接受的组件放入池中。预渲染池不接受的组件会立即创建并销毁。
   * >
   * > 2. 预渲染期间不会从池中复用组件；池仅接受新创建的实例。
   * >
   * > 3. @Builder函数执行完整的深度渲染，包括嵌套的子组件。
   *
   * @param { WrappedBuilder<[]> } builder - 包含要执行`times`次的@Builder函数的 `WrappedBuilder`。每次执行应创建一个或多个
   *     [@Reusable](docroot://ui/state-management/arkts-create-custom-components.md#reusable)/
   *     [@ReusableV2](docroot://ui/state-management/arkts-create-custom-components.md#reusablev2)组件。
   * @param { number } times - 执行@Builder函数的次数。取值范围为正整数。传入0或负数时不生效。传入小数时会向上取整。
   * @returns { Promise<void> } 当空闲任务成功完成时兑现的Promise。Promise对象无返回结果。当预渲染任务执行失败时，Promise会被拒绝。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  preRender(builder: WrappedBuilder<[]>, times: number): Promise<void>;
}

/**
 * `IDefaultReusePool`接口提供自定义组件上的默认复用池的相关功能，包括清理复用池中的节点。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export declare interface IDefaultReusePool {
  /**
   * 清理复用池中的节点。
   *
   * 指定reuseId时，仅清理该reuseId对应的可复用自定义组件的节点；未指定时，清理复用池中的全部节点。
   *
   * @param { string } [reuseId] - 需要清理的复用池中可复用自定义组件的复用标识ID。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  clearCache(reuseId?: string): void;
}

/**
 * `IReusableInfo`接口提供有关复用池管理的可复用组件的当前数量和数量上限的信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
export declare interface IReusableInfo {
  /**
   * 池中当前回收的组件数。如果设置了`reuseId`，则`count`指的是具有此特定reuseId的组件数。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  readonly count: number;

  /**
   * 池中允许的最大回收组件数。如果设置了`reuseId`，则`maxCount`指的是具有此特定reuseId的组件数。将此设置为小于当前`count`的值会导致框架异步清除多余组件。在延迟期间，`count`可能暂时超过
   * `maxCount`。默认值：100，最大值：200，最小值：0。赋值超出范围时，取最接近的最大值或最小值。赋值为小数时会向下取整。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  maxCount: number;

  /**
   * 回收组件时指定的reuseId。如果组件没有使用reuseId回收，则此属性为`undefined`。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.0.0 dynamic
   */
  readonly reuseId?: string;
}

/**
 * 复用自定义组件初始化函数。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.0.0 dynamic
 */
declare type ReusableComponentConstructor = Function;

/**
 * 定义[RecoverableStorage](docroot://ui/state-management/arkts-new-recoverablestorage.md)回调上报的错误信息。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export declare interface RecoverableStorageError {
  /**
   * 错误原因。取值为**'serialization'**（序列化失败，如超出序列化上限或字段不可序列化）或
   * **'deserialization'**（反序列化失败，如数据损坏、类型不匹配）。**connect**入口错误（类型不支持、
   * 参数非法）以**BusinessError(140124)**直接**抛出**，不经本回调上报。
   * 推荐用户数据总量：每实例≤100KB（150KB序列化预算，与系统数据共享）。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  reason: 'serialization' | 'deserialization';
  /**
   * 受错误影响的key列表。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  keys: Array<string>;
  /**
   * 错误的附加信息。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  message: string;
}

/**
 * 定义用于上报[RecoverableStorage](docroot://ui/state-management/arkts-new-recoverablestorage.md)错误的回调。
 * 回调在UI线程执行，回调内不应抛出异常。
 *
 * @param { RecoverableStorageError } error - 错误信息。
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export type NotifyOnErrorCallback = (error: RecoverableStorageError) => void;

/**
 * 定义[RecoverableStorage.connect]{@link RecoverableStorage.connect}的连接选项。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export declare class RecoverableConnectOptions<T extends object, S extends object> {
  /**
   * 自定义组件实例，传入**this**，用于获取窗口级实例ID实现实例间隔离。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  component: BaseCustomComponent;
  /**
   * 可恢复状态变量的类型。仅支持对象类型；**number**、**string**、**boolean**等简单类型会被拒绝。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  type: TypeConstructorWithArgs<T>;
  /**
   * 可恢复状态变量的key。不指定时使用类型名作为key。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  key?: string;
  /**
   * 默认值构造器。首次连接（内存与快照中均不存在该key）时使用，恢复失败时作为回退。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  defaultCreator: StorageDefaultCreator<T>;
  /**
   * 集合嵌套**\@Type**成员的构造器，恢复时用于重建嵌套对象。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  defaultSubCreator?: StorageDefaultCreator<S>;
  /**
   * 序列化/反序列化错误回调。不指定时错误在内部处理，不会导致应用崩溃。
   *
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  notifyOnError?: NotifyOnErrorCallback;
}

/**
 * 提供在应用被资源管控终止或异常退出时自动保存与恢复所声明的状态变量的能力。通过
 * [connect]{@link RecoverableStorage.connect}声明变量后，其值在系统恢复链路的保存时机自动保存，并在下一次
 * 恢复重启时自动恢复。
 *
 * > **说明：**
 * >
 * > 1. 资源管控终止（如低内存）场景：恢复退后台时保存的值。
 * >
 * > 2. **JS_ERROR**与**APP_FREEZE**异常退出场景：异常发生时刻的值被保存，并在系统自动重启后恢复。前提是
 * > 应用已调用**enableAppRecovery**（默认参数即可满足）且未注册错误观察者。
 * >
 * > 3. 仅系统携带恢复重启参数拉起的启动会执行恢复。用户手动启动应用始终为冷启动，**connect**返回默认值。
 *
 * @syscap SystemCapability.ArkUI.ArkUI.Full
 * @stagemodelonly
 * @atomicservice
 * @since 26.1.0 dynamic
 */
export declare class RecoverableStorage {
  /**
   * 声明一个可恢复的状态变量。若该变量已存在（内存或快照中），返回已存的值；否则通过**defaultCreator**
   * 构造默认值并返回。
   *
   * > **说明：**
   * >
   * > 1. 仅支持对象类型。连接**number**、**string**、**boolean**等简单类型会**抛出**
   * > **BusinessError(140124)**（与PersistenceV2同款）。
   * >
   * > 2. 同一实例的同一key以相同类型重复连接时，返回已有引用；类型不匹配时**抛出**
   * > **BusinessError(140124)**。
   * >
   * > 3. 恢复重启时恢复值优先于默认值；恢复失败时返回通过**defaultCreator**构造的默认值，并经
   * > **notifyOnError**上报错误。
   * >
   * > 4. 典型用法为修改所连接对象的属性。对V1 **\@State**变量整体重新赋值会导致已存引用失效，不被跟踪。
   * >
   * > 5. 变量按**component**获取的窗口级实例ID隔离，不同实例的变量互不影响。
   *
   * @param { RecoverableConnectOptions<T, S> } params - 连接选项。
   * @returns { T } 连接成功时返回恢复值或默认值。
   * @throws { BusinessError } 140124 - Unsupported type or parameters.
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  static connect<T extends object, S extends object>(
    params: RecoverableConnectOptions<T, S>
  ): T;

  /**
   * 获取当前实例（以**component**的窗口级实例ID标识）注册的所有可恢复状态变量的key。
   *
   * > **说明：**
   * >
   * > key在Array中的顺序是无序的，与key注册的顺序无关。
   *
   * @param { BaseCustomComponent } component - 自定义组件实例，传入**this**。
   * @returns { Array<string> } 当前实例注册的所有key。未注册变量时返回空数组。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  static keys(component: BaseCustomComponent): Array<string>;

  /**
   * 注销当前实例（以**component**的窗口级实例ID标识）指定key的可恢复状态变量。注销后该变量不再保存与
   * 恢复，再次连接该key时返回默认值。
   *
   * > **说明：**
   * >
   * > 注销不存在的key时会报告警告。
   *
   * @param { BaseCustomComponent } component - 自定义组件实例，传入**this**。
   * @param { string | TypeConstructorWithArgs<T> } keyOrType - 待注销的key。若传入类型，则注销以该类型名为
   *     key的变量。
   * @syscap SystemCapability.ArkUI.ArkUI.Full
   * @stagemodelonly
   * @atomicservice
   * @since 26.1.0 dynamic
   */
  static remove<T>(component: BaseCustomComponent, keyOrType: string | TypeConstructorWithArgs<T>): void;
}
