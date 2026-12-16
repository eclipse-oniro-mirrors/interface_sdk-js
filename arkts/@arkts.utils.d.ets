/*
 * Copyright (c) 2024-2025 Huawei Device Co., Ltd.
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
 * @file Defines the utils for ArkTS
 * @kit ArkTS
 */

import collections from './@arkts.collections';
import lang from './@arkts.lang';

/**
 * Integer ArkTS typed arrays that support atomic element operations.
 *
 * @unionmember { collections.Int8Array }
 * @unionmember { collections.Uint8Array }
 * @unionmember { collections.Int16Array }
 * @unionmember { collections.Uint16Array }
 * @unionmember { collections.Int32Array }
 * @unionmember { collections.Uint32Array }
 * @syscap SystemCapability.Utils.Lang
 * @stagemodelonly
 * @crossplatform
 * @atomicservice
 * @since 26.1.0 dynamiconly
 */
type AtomicIntegerArray = collections.Int8Array | collections.Uint8Array |
  collections.Int16Array | collections.Uint16Array |
  collections.Int32Array | collections.Uint32Array;

/**
 *
 * @syscap SystemCapability.Utils.Lang
 * @crossplatform [since 18]
 * @atomicservice
 * @since 12 dynamiconly
 */
declare namespace utils {
  /**
   * Provides atomic operations for ArkTS integer typed arrays backed by an ArkTS ArrayBuffer.
   * Unlike the ECMAScript built-in Atomics object, this class is exposed through the utils module and provides
   * only static methods for ArkTS typed arrays.
   *
   * @syscap SystemCapability.Utils.Lang
   * @stagemodelonly
   * @crossplatform
   * @atomicservice
   * @since 26.1.0 dynamiconly
   */
  class Atomics {
    /**
     * Atomically adds a value and returns the previous value.
     *
     * @param { AtomicIntegerArray } typedArray - Integer typed array containing the target element.
     * @param { number } index - Index of the target element.
     * @param { number } value - Value to add.
     * @returns { number } Value of the element before the operation.
     * @throws { BusinessError } 10200001 - The value of index is out of range.
     * @syscap SystemCapability.Utils.Lang
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 26.1.0 dynamiconly
     */
    static add(typedArray: AtomicIntegerArray, index: number, value: number): number;
    /**
     * Atomically applies bitwise AND and returns the previous value.
     *
     * @param { AtomicIntegerArray } typedArray - Integer typed array containing the target element.
     * @param { number } index - Index of the target element.
     * @param { number } value - Value used in the bitwise AND operation.
     * @returns { number } Value of the element before the operation.
     * @throws { BusinessError } 10200001 - The value of index is out of range.
     * @syscap SystemCapability.Utils.Lang
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 26.1.0 dynamiconly
     */
    static and(typedArray: AtomicIntegerArray, index: number, value: number): number;
    /**
     * Atomically replaces a matching value and returns the previous value.
     *
     * @param { AtomicIntegerArray } typedArray - Integer typed array containing the target element.
     * @param { number } index - Index of the target element.
     * @param { number } expectedValue - Value to compare with the target element.
     * @param { number } replacementValue - Value stored when the comparison succeeds.
     * @returns { number } Value of the element before the operation.
     * @throws { BusinessError } 10200001 - The value of index is out of range.
     * @syscap SystemCapability.Utils.Lang
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 26.1.0 dynamiconly
     */
    static compareExchange(typedArray: AtomicIntegerArray, index: number, expectedValue: number,
      replacementValue: number): number;
    /**
     * Atomically replaces a value and returns the previous value.
     *
     * @param { AtomicIntegerArray } typedArray - Integer typed array containing the target element.
     * @param { number } index - Index of the target element.
     * @param { number } value - Replacement value.
     * @returns { number } Value of the element before the operation.
     * @throws { BusinessError } 10200001 - The value of index is out of range.
     * @syscap SystemCapability.Utils.Lang
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 26.1.0 dynamiconly
     */
    static exchange(typedArray: AtomicIntegerArray, index: number, value: number): number;
    /**
     * Returns whether atomic operations of the specified byte size are lock-free.
     *
     * @param { number } size - Size of the atomic operation, in bytes.
     * @returns { boolean } Returns true if atomic operations of the specified size are lock-free; otherwise false.
     * @syscap SystemCapability.Utils.Lang
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 26.1.0 dynamiconly
     */
    static isLockFree(size: number): boolean;
    /**
     * Atomically loads and returns a value.
     *
     * @param { AtomicIntegerArray } typedArray - Integer typed array containing the target element.
     * @param { number } index - Index of the target element.
     * @returns { number } Value of the target element.
     * @throws { BusinessError } 10200001 - The value of index is out of range.
     * @syscap SystemCapability.Utils.Lang
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 26.1.0 dynamiconly
     */
    static load(typedArray: AtomicIntegerArray, index: number): number;
    /**
     * Atomically applies bitwise OR and returns the previous value.
     *
     * @param { AtomicIntegerArray } typedArray - Integer typed array containing the target element.
     * @param { number } index - Index of the target element.
     * @param { number } value - Value used in the bitwise OR operation.
     * @returns { number } Value of the element before the operation.
     * @throws { BusinessError } 10200001 - The value of index is out of range.
     * @syscap SystemCapability.Utils.Lang
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 26.1.0 dynamiconly
     */
    static or(typedArray: AtomicIntegerArray, index: number, value: number): number;
    /**
     * Atomically stores a value and returns the converted stored value.
     *
     * @param { AtomicIntegerArray } typedArray - Integer typed array containing the target element.
     * @param { number } index - Index of the target element.
     * @param { number } value - Value to store.
     * @returns { number } Converted value stored in the target element.
     * @throws { BusinessError } 10200001 - The value of index is out of range.
     * @syscap SystemCapability.Utils.Lang
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 26.1.0 dynamiconly
     */
    static store(typedArray: AtomicIntegerArray, index: number, value: number): number;
    /**
     * Atomically subtracts a value and returns the previous value.
     *
     * @param { AtomicIntegerArray } typedArray - Integer typed array containing the target element.
     * @param { number } index - Index of the target element.
     * @param { number } value - Value to subtract.
     * @returns { number } Value of the element before the operation.
     * @throws { BusinessError } 10200001 - The value of index is out of range.
     * @syscap SystemCapability.Utils.Lang
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 26.1.0 dynamiconly
     */
    static sub(typedArray: AtomicIntegerArray, index: number, value: number): number;
    /**
     * Waits while the selected Int32 element equals the expected value.
     *
     * @param { collections.Int32Array } typedArray - Int32Array containing the target element.
     * @param { number } index - Index of the target element.
     * @param { number } value - Expected value.
     * @param { number } [timeout] - Maximum wait time, in milliseconds. The default value is positive infinity.
     * @returns { 'ok' | 'not-equal' | 'timed-out' } Result of the wait operation.
     * @throws { BusinessError } 10200001 - The value of index is out of range.
     * @syscap SystemCapability.Utils.Lang
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 26.1.0 dynamiconly
     */
    static wait(typedArray: collections.Int32Array, index: number, value: number,
      timeout?: number): 'ok' | 'not-equal' | 'timed-out';
    /**
     * Notifies waiters on the selected Int32 element and returns the number notified.
     *
     * @param { collections.Int32Array } typedArray - Int32Array containing the target element.
     * @param { number } index - Index of the target element.
     * @param { number } [count] - Maximum number of waiters to notify. By default, all waiters are notified.
     * @returns { number } Number of waiters notified.
     * @throws { BusinessError } 10200001 - The value of index is out of range.
     * @syscap SystemCapability.Utils.Lang
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 26.1.0 dynamiconly
     */
    static notify(typedArray: collections.Int32Array, index: number, count?: number): number;
    /**
     * Atomically applies bitwise XOR and returns the previous value.
     *
     * @param { AtomicIntegerArray } typedArray - Integer typed array containing the target element.
     * @param { number } index - Index of the target element.
     * @param { number } value - Value used in the bitwise XOR operation.
     * @returns { number } Value of the element before the operation.
     * @throws { BusinessError } 10200001 - The value of index is out of range.
     * @syscap SystemCapability.Utils.Lang
     * @stagemodelonly
     * @crossplatform
     * @atomicservice
     * @since 26.1.0 dynamiconly
     */
    static xor(typedArray: AtomicIntegerArray, index: number, value: number): number;
  }
  /**
   * Asynchronous lock.
   *
   * @syscap SystemCapability.Utils.Lang
   * @crossplatform [since 18]
   * @atomicservice
   * @since 12 dynamiconly
   */
  namespace locks {
    /**
     * Type of callback for asyncLock operation.
     *
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 18]
     * @atomicservice
     * @since 12 dynamiconly
     */
    type AsyncLockCallback<T> = () => T | Promise<T>;

    /**
     * Class to execute an asynchronous operation under lock.
     *
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 18]
     * @atomicservice
     * @since 12 dynamiconly
     */
    @Sendable
    class AsyncLock {
      /**
       * Default constructor.
       *
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 18]
       * @atomicservice
       * @since 12 dynamiconly
       */
      constructor();
      /**
       * Find or create an instance of AsyncLock using the specified name.
       *
       * @param { string } name - name of the lock to find or create.
       * @returns { AsyncLock } Returns an instance of AsyncLock.
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 18]
       * @atomicservice
       * @since 12 dynamiconly
       */
      static request(name: string): AsyncLock;

      /**
       * Query information about the specified lock.
       *
       * @param { string } name - name of the lock.
       * @returns { AsyncLockState } Returns an instance of AsyncLockState.
       * @throws { BusinessError } 10200030 - The lock does not exist.
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 18]
       * @atomicservice
       * @since 12 dynamiconly
       */
      static query(name: string): AsyncLockState;

      /**
       * Query information about all locks.
       *
       * @returns { AsyncLockState[] } Returns an array of AsyncLockState.
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 18]
       * @atomicservice
       * @since 12 dynamiconly
       */
      static queryAll(): AsyncLockState[];

      /**
       * Perform an operation with the acquired lock exclusively.
       * The method acquires the lock first, then calls the callback, and then releases the lock.
       * The callback is called asynchronously in the same thread where lockAsync was called.
       *
       * @param { AsyncLockCallback<T> } callback - function to call when the lock gets acquired.
       * @returns { Promise<T> } Promise that will be resolved after the callback gets executed.
       * @throws { BusinessError } 10200030 - The lock does not exist.
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 18]
       * @atomicservice
       * @since 12 dynamiconly
       */
      lockAsync<T>(callback: AsyncLockCallback<T>): Promise<T>;

      /**
       * Perform an operation with the acquired lock.
       * The method acquires the lock first, then calls the callback, and then releases the lock.
       * The callback is called asynchronously in the same thread where lockAsync was called.
       *
       * @param { AsyncLockCallback<T> } callback - function to call when the lock gets acquired.
       * @param { AsyncLockMode } mode - mode of the lock operation.
       * @returns { Promise<T> } Promise that will be resolved after the callback gets executed or rejected.
       * @throws { BusinessError } 10200030 - The lock does not exist.
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 18]
       * @atomicservice
       * @since 12 dynamiconly
       */
      lockAsync<T>(callback: AsyncLockCallback<T>, mode: AsyncLockMode): Promise<T>;

      /**
       * Perform an operation with the acquired lock.
       * The method acquires the lock first, then calls the callback, and then releases the lock.
       * The callback is called asynchronously in the same thread where lockAsync was called.
       * An optional timeout value can be provided in {@link AsyncLockOptions}. In this case, lockAsync will reject the
       * resulting promise with a BusinessError instance if the lock is not acquired before timeout exceeds.
       * The error message, in this case, will contain the held and waited locks information and possible deadlock
       * warnings.
       * When isAvailable in {@link AsyncLockOptions} is true and the lock is already held by another task at the
       * time of the call, the request will not enter the waiting queue. Instead, lockAsync immediately returns a
       * rejected promise carrying the error message "The lock is acquired" (this behavior is independent of
       * whether a timeout value is set), rather than the BusinessError instance described above.
       *
       * @param { AsyncLockCallback<T> } callback - function to call when the lock gets acquired.
       * @param { AsyncLockMode } mode - mode of the lock operation.
       * @param { AsyncLockOptions<U> } options - lock operation options.
       * @returns { Promise<T | U> } Promise that will be resolved after the callback gets executed or rejected in case
       *     timeout exceeded.
       * @throws { BusinessError } 10200030 - The lock does not exist.
       * @throws { BusinessError } 10200031 - Timeout exceeded.
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 18]
       * @atomicservice
       * @since 12 dynamiconly
       */
      lockAsync<T, U>(callback: AsyncLockCallback<T>, mode: AsyncLockMode,
        options: AsyncLockOptions<U>): Promise<T | U>;

      /**
       * Name of the lock.
       *
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 18]
       * @atomicservice
       * @since 12 dynamiconly
       */
      readonly name: string;
    }

    /**
     * Mode of lock operations.
     *
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 18]
     * @atomicservice
     * @since 12 dynamiconly
     */
    enum AsyncLockMode {
      /**
       * Shared lock operation.
       * The operation could reenter if this mode is specified.
       *
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 18]
       * @atomicservice
       * @since 12 dynamiconly
       */
      SHARED = 1,
      /**
       * Exclusive lock operation.
       * If this mode is specified, the operation is executed only when the lock is acquired exclusively.
       *
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 18]
       * @atomicservice
       * @since 12 dynamiconly
       */
      EXCLUSIVE = 2
    }

    /**
     * Lock operation's options
     *
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 18]
     * @atomicservice
     * @since 12 dynamiconly
     */
    class AsyncLockOptions<T> {
      /**
       * Default constructor.
       *
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 18]
       * @atomicservice
       * @since 12 dynamiconly
       */
      constructor();

      /**
       * If the value is true and lockAsync cannot acquire the lock immediately, the operation is canceled.
       *
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 18]
       * @atomicservice
       * @since 12 dynamiconly
       */
      isAvailable: boolean;
      /**
       * The object used to abort the async operation. If signal.aborted is true, the callback will not be called.
       *
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 18]
       * @atomicservice
       * @since 12 dynamiconly
       */
      signal: AbortSignal<T> | null;
      /**
       * Lock operation timeout in milliseconds. If it is greater than zero, lockAsync will reject the resulting promise
       * when the timeout is exceeded.
       *
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 18]
       * @atomicservice
       * @since 12 dynamiconly
       */
      timeout: number;
    }

    /**
     * Information about all lock operations on the AsyncLock instance.
     *
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 18]
     * @atomicservice
     * @since 12 dynamiconly
     */
    class AsyncLockState {
      /**
       * Held locks information.
       *
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 18]
       * @atomicservice
       * @since 12 dynamiconly
       */
      held: AsyncLockInfo[];
      /**
       * Pending locks information.
       *
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 18]
       * @atomicservice
       * @since 12 dynamiconly
       */
      pending: AsyncLockInfo[];
    }

    /**
     * Information about a lock.
     *
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 18]
     * @atomicservice
     * @since 12 dynamiconly
     */
    class AsyncLockInfo {
      /**
       * Name of the lock.
       *
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 18]
       * @atomicservice
       * @since 12 dynamiconly
       */
      name: string;
      /**
       * Lock operation mode.
       *
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 18]
       * @atomicservice
       * @since 12 dynamiconly
       */
      mode: AsyncLockMode;
      /**
       * lockAsync caller's execution context identifier.
       *
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 18]
       * @atomicservice
       * @since 12 dynamiconly
       */
      contextId: number;
    }

    /**
     * Object used to abort an async operation.
     * An instance of this class must be accessed in the same thread where the instance is created.
     * Access to fields of this class from another thread is undefined behaviour.
     *
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 18]
     * @atomicservice
     * @since 12 dynamiconly
     */
    class AbortSignal<T> {
      /**
       * Set to true to abort an operation.
       *
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 18]
       * @atomicservice
       * @since 12 dynamiconly
       */
      aborted: boolean;

      /**
       * Reason for the abort. This value will be used to reject the promise returned from lockAsync.
       *
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 18]
       * @atomicservice
       * @since 12 dynamiconly
       */
      reason: T;
    }

    /**
     * Object used for thread synchronization.
     *
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 22]
     * @atomicservice
     * @since 18 dynamiconly
     */
    @Sendable
    class ConditionVariable {
      /**
       * Default constructor.
       *
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 22]
       * @atomicservice
       * @since 18 dynamiconly
       */
      constructor();
      /**
       * Find or create an instance of ConditionVariable using the specified name.
       *
       * @param { string } name - Name of the ConditionVariable to find or create.
       * @returns { ConditionVariable } Returns an instance of ConditionVariable.
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 22]
       * @atomicservice
       * @since 18 dynamiconly
       */
      static request(name: string): ConditionVariable;
      /**
       * Waits for the ConditionVariable to be notified.
       *
       * @returns { Promise<void> } A promise will be resolved once the ConditionVariable is notified..
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 22]
       * @atomicservice
       * @since 18 dynamiconly
       */
      wait(): Promise<void>;
      /**
       * Waits for the ConditionVariable to be notified, or until the specified time limit is reached.
       *
       * @param { number } timeout  - The maximum time to wait.
       *     The value should be a non-negative integer. If decimals are passed in, they will be
       *     truncated toward zero.
       *     <br>Unit: ms.
       *     The value range is [0, 2147483647]. If the value exceeds the int32 range, it overflows and wraps
       *     around. Negative inputs and values wrapped around to negative numbers are both converted to 0;
       *     if the wrapped value is non-negative, the wrapped value is used.
       * @returns { Promise<void> } A promise that will be resolved once the ConditionVariable is notified or
       *     the
       *     specified time limit is reached.
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 22]
       * @atomicservice
       * @since 18 dynamiconly
       */
      waitFor(timeout: number): Promise<void>;
      /**
       * Notify all waiting promise.
       *
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 22]
       * @atomicservice
       * @since 18 dynamiconly
       */
      notifyAll(): void;
      /**
       * Notify one waiting promise.
       *
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 22]
       * @atomicservice
       * @since 18 dynamiconly
       */
      notifyOne(): void;
    }
  }
  /**
   * ArkTS JSON utils.
   *
   * @syscap SystemCapability.Utils.Lang
   * @crossplatform [since 18]
   * @atomicservice
   * @since 12 dynamiconly
   */
  namespace ASON {
    /**
     * Redefines ISendable for convenience.
     *
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 18]
     * @atomicservice
     * @since 12 dynamiconly
     */
    type ISendable = lang.ISendable;
    /**
     * The type of conversion result function.
     *
     * @param { ISendable } this - The ISendable to which the parsed key value pair belongs.
     * @param { string } key - Attribute name.
     * @param { ISendable | undefined | null } value - The value of the parsed key value pair.
     * @returns { ISendable | undefined | null } Return the modified ISendable or undefined or null.
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 18]
     * @atomicservice
     * @since 12 dynamiconly
     */
    type Transformer = (this: ISendable, key: string,
      value: ISendable | undefined | null) => ISendable | undefined | null;
    /**
     * Converts a JavaScript Object Notation (JSON) string into an ArkTS Value.
     *
     * @param { string } text - A valid JSON string.
     * @param { Transformer } [reviver] - A function that transforms the results.
     * @param {ParseOptions} [options] - The config of parse.
     * @returns { ISendable | null } Return an ArkTS Value.
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 18]
     * @atomicservice
     * @since 12 dynamiconly
     */
    function parse(text: string, reviver?: Transformer, options?: ParseOptions): ISendable | null;
    /**
     * Converts an ArkTS value to a JavaScript Object Notation (JSON) string.
     * Extra supports Map and Set.
     *
     * @param { ISendable | null | undefined } value - The value to stringify. [since 12 - 17]
     * @param { Object | null | undefined } value - The value to stringify. [since 18]
     * @returns { string } The JSON string representation of the value.
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 18]
     * @atomicservice
     * @since 12 dynamiconly
     */
    function stringify(value: Object | null | undefined): string;

    /**
     * Enum defining modes for handling bigint.
     *
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 18]
     * @atomicservice
     * @since 12 dynamiconly
     */
    const enum BigIntMode {
      /**
       * BigInt is not supported.
       *
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 18]
       * @atomicservice
       * @since 12 dynamiconly
       */
      DEFAULT = 0,
      /**
       * Parse as BigInt when number less than -(2^53 �? 1) or greater than (2^53 �? 1).
       *
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 18]
       * @atomicservice
       * @since 12 dynamiconly
       */
      PARSE_AS_BIGINT = 1,
      /**
       * All numbers parse as BigInt.
       *
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 18]
       * @atomicservice
       * @since 12 dynamiconly
       */
      ALWAYS_PARSE_AS_BIGINT = 2
    }

    /**
     * The return types for parsing.
     *
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 18]
     * @atomicservice
     * @since 12 dynamiconly
     */
    const enum ParseReturnType {
      /**
       * Return type is object.
       *
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 18]
       * @atomicservice
       * @since 12 dynamiconly
       */
      OBJECT = 0,
      /**
       * Return type is map.
       *
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 18]
       * @atomicservice
       * @since 13 dynamiconly
       */
      MAP = 1
    }
    /**
     * Parse's options
     *
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 18]
     * @atomicservice
     * @since 12 dynamiconly
     */
    interface ParseOptions {
      /**
       * Enum defining modes for handling bigint.
       *
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 18]
       * @atomicservice
       * @since 12 dynamiconly
       */
      bigIntMode: BigIntMode;
      /**
       * The return types for parsing.
       *
       * @syscap SystemCapability.Utils.Lang
       * @crossplatform [since 18]
       * @atomicservice
       * @since 12 dynamiconly
       */
      parseReturnType: ParseReturnType;
    }
  }

  /**
   * Object used for store least recently used sendable Object.
   *
   * @syscap SystemCapability.Utils.Lang
   * @crossplatform [since 22]
   * @atomicservice
   * @since 18 dynamiconly
   */
  @Sendable
  class SendableLruCache<K, V> {
    /**
     * The length of the SendableLruCache.
     *
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 22]
     * @atomicservice
     * @since 18 dynamiconly
     */
    readonly length: number;
    /**
     * Default constructor.
     *
     * @param { number } [capacity] - The capacity of the SendableLruCache.
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 22]
     * @atomicservice
     * @since 18 dynamiconly
     */
    constructor(capacity?: number);
    /**
     * Update the capacity of the SendableLruCache.
     *
     * @param { number } newCapacity - The new capacity of the SendableLruCache.
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 22]
     * @atomicservice
     * @since 18 dynamiconly
     */
    updateCapacity(newCapacity: number): void;
    /**
     * Get the value associated with a specified key in the SendableLruCache.
     *
     * @param { K } key - The key to query.
     * @returns { V | undefined } The value associated with the key if the specified key is present;
     *     returns undefined otherwise.
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 22]
     * @atomicservice
     * @since 18 dynamiconly
     */
    get(key: K): V | undefined;
    /**
     * Adds a key-value pair to the SendableLruCache.
     *
     * @param { K } key - The key to add.
     * @param { V } value - The value associated with the key to add.
     * @returns { V } The value associated with the added key or the value passed in
     *     if the key to add already exists.
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 22]
     * @atomicservice
     * @since 18 dynamiconly
     */
    put(key: K, value: V): V;
    /**
     * Remove a specified key and its associated value from the SendableLruCache.
     *
     * @param { K } key - The key to delete.
     * @returns { V | undefined } The deleted value or undefined.
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 22]
     * @atomicservice
     * @since 18 dynamiconly
     */
    remove(key: K): V | undefined;
    /**
     * Check whether the given key exists in the SendableLruCache. If exists, returns true; otherwise, returns false.
     *
     * @param { K } key - The key to check.
     * @returns { boolean } The result of the checked.
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 22]
     * @atomicservice
     * @since 18 dynamiconly
     */
    contains(key: K): boolean;
    /**
     * Get the number of times createDefault in the SendableLruCache.
     *
     * @returns { number } The number of times createDefault.
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 22]
     * @atomicservice
     * @since 18 dynamiconly
     */
    getCreateCount(): number;
    /**
     * Get the number of times that the queried values are not matched in the SendableLruCache.
     *
     * @returns { number } The number of times that the queried values are unmatched.
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 22]
     * @atomicservice
     * @since 18 dynamiconly
     */
    getMissCount(): number;
    /**
     * Get the number of times that values are removed from the SendableLruCache.
     *
     * @returns { number } The number of times that values are removed.
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 22]
     * @atomicservice
     * @since 18 dynamiconly
     */
    getRemoveCount(): number;
    /**
     * Get the number of times that the queried values are matched in the SendableLruCache.
     *
     * @returns { number } The number of times that the queried values are matched.
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 22]
     * @atomicservice
     * @since 18 dynamiconly
     */
    getMatchCount(): number;
    /**
     * Get the number of times that values are added to SendableLruCache.
     *
     * @returns { number } The number of times that values are added.
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 22]
     * @atomicservice
     * @since 18 dynamiconly
     */
    getPutCount(): number;
    /**
     * Get the Capacity of the SendableLruCache.
     *
     * @returns { number } The Capacity of the SendableLruCache.
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 22]
     * @atomicservice
     * @since 18 dynamiconly
     */
    getCapacity(): number;
    /**
     * Clear all key-value pairs from the SendableLruCache.
     *
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 22]
     * @atomicservice
     * @since 18 dynamiconly
     */
    clear(): void;
    /**
     * Checks whether the SendableLruCache is empty.
     *
     * @returns { boolean } true if the SendableLruCache is empty, otherwise false.
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 22]
     * @atomicservice
     * @since 18 dynamiconly
     */
    isEmpty(): boolean;
    /**
     * Return the string representation of the object.
     * The returned string format is: SendableLruCache[ maxSize = (maxSize), hits = (hitCount),
     *                                misses = (missCount), hitRate = (hitRate) ].
     * (maxSize) represents the maximum size of the cache,
     * (hitCount) indicates the number of successful query matches,
     * (missCount) denotes the number of failed query matches,
     * (hitRate) signifies the query match  rate.
     *
     * @returns { string } A new string contains all elements.
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 22]
     * @atomicservice
     * @since 18 dynamiconly
     */
    toString(): string;
    /**
     * Returns a list of all values in the SendableLruCache.
     *
     * @returns { V[] } An array of all values.
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 22]
     * @atomicservice
     * @since 18 dynamiconly
     */
    values(): V[];
    /**
     * Returns a list of all keys in the SendableLruCache.
     *
     * @returns { K[] } An array of all keys.
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 22]
     * @atomicservice
     * @since 18 dynamiconly
     */
    keys(): K[];
    /**
     * Returns an iterable of key-value pairs for each element in the SendableLruCache.
     *
     * @returns { IterableIterator<[K, V]> } A new iterable iterator object.
     * @syscap SystemCapability.Utils.Lang
     * @crossplatform [since 22]
     * @atomicservice
     * @since 18 dynamiconly
     */
    entries(): IterableIterator<[K, V]>;
  }

  /**
   * Checks whether an ArkTS value is sendable.
   *
   * @param { Object | null | undefined } value - The value to check.
   * @returns { boolean } True if the value is sendable, false otherwise.
   * @syscap SystemCapability.Utils.Lang
   * @crossplatform [since 18]
   * @stagemodelonly
   * @atomicservice
   * @since 12 dynamiconly
   */
  function isSendable(value: Object | null | undefined): boolean;
}

export default utils;