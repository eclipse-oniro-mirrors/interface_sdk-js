/*
 * Copyright (c) 2026 Huawei Device Co., Ltd.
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
 * @file Declares the APIs for privacy-preserving computation, including privacy target generation,
 *        privacy search, and search result retrieval.
 * @kit DataProtectionKit
 */

/**
 * Namespace of privateComputation, which provides computing capabilities for privacy protection. such as privacy target
 * generation, privacy search, and search result retrieval.
 *
 * @syscap SystemCapability.Security.Asset
 * @FaAndStageModel
 * @atomicservice
 * @since 26.0.1
 */
declare namespace privacyComputation {
  /**
   * Generates a privacy target for the given element. Privacy targets are encrypted representations that can be used
   * for private searches without divulging raw data.
   *
   * @param { TargetElement } targetElement - The element to search for, including its raw data and an optional
   *     hashing algorithm.
   * @param { PrivacyProtocol } privacyProtocol - Privacy protocol configuration, including the data set size and
   *     protocol type.
   * @returns { Promise<Uint8Array> }Promise object, which returns the encryption result.
   * @throws { BusinessError } 24000001 - The service is unavailable.
   * @throws { BusinessError } 24000006 - Insufficient memory.
   * @throws { BusinessError } 24000009 - The cryptography operation failed.
   * @throws { BusinessError } 24000017 - The capability is not supported.
   * @throws { BusinessError } 24000018 - Parameter verification failed.
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @atomicservice
   * @since 26.0.1
   */
  function genPrivacyTarget(targetElement: TargetElement, privacyProtocol: PrivacyProtocol): Promise<Uint8Array>;

  /**
   * Perform a privacy search. Searches for a given dataset element based on an encrypted privacy target, without
   * revealing the target or dataset content to the other party.
   *
   * @param { Uint8Array } privacyTarget - Encrypted privacy target generated with genPrivateTarget.
   * @param { Element[] } elements - The dataset element to search for.
   * @param { PrivacyProtocol } privacyProtocol - Privacy protocol configuration, including the data set size and
   *     protocol type.
   * @returns { Promise<PrivacySearchResult> }Promise object, which returns the privacy search result.
   * @throws { BusinessError } 24000001 - The service is unavailable.
   * @throws { BusinessError } 24000006 - Insufficient memory.
   * @throws { BusinessError } 24000009 - The cryptography operation failed.
   * @throws { BusinessError } 24000017 - The capability is not supported.
   * @throws { BusinessError } 24000018 - Parameter verification failed.
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @atomicservice
   * @since 26.0.1
   */
  function privacySearch(privacyTarget: Uint8Array, elements: Element[], privacyProtocol: PrivacyProtocol):
        Promise<PrivacySearchResult>;
  /**
   * Obtain the final search result based on the private search result. Decrypt the result ciphertext returned by
   * [privacySearch]{@link @ohos.security.privacyComputation:privacyComputation.privacySearch} to obtain the final
   * matching result and optional additional values.
   *
   * @param { PrivacySearchResult } privacySearchResult - The results returned by the privacy search.
   * @param { PrivacyProtocol } privacyProtocol - Privacy protocol configuration, including the data set size and
   *     protocol type.
   * @returns { Promise<SearchResult> }Promise object, which returns searchResult.
   * @throws { BusinessError } 24000001 - The service is unavailable.
   * @throws { BusinessError } 24000006 - Insufficient memory.
   * @throws { BusinessError } 24000009 - The cryptography operation failed.
   * @throws { BusinessError } 24000017 - The capability is not supported.
   * @throws { BusinessError } 24000018 - Parameter verification failed.
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @atomicservice
   * @since 26.0.1
   */
  function getSearchResult(privacySearchResult: PrivacySearchResult, privacyProtocol: PrivacyProtocol):
        Promise<SearchResult>;
  /**
   * Defines the hash algorithm enumeration used for privacy calculation. Used to calculate a hash value for a target
   * element or dataset element. The initiator target element and responder dataset element must use the same hash
   * algorithm. Otherwise, they cannot be matched.
   *
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @atomicservice
   * @since 26.0.1
   */
  enum HashAlg {
    /**
     * There is no hash algorithm. If no hash algorithm is explicitly specified, the default value is NONE.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    NONE = 0,
    /**
     * SHA256 hash algorithm.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    SHA256 = 1,
    /**
     * SHA384 hash algorithm.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    SHA384 = 2,
    /**
     * SHA512 hash algorithm.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    SHA512 = 3
  }

  /**
   * Enumerates the data set sizes supported by the privacy protocol. The dataset size defines the number of
   * comparisons that can be contained in a single result ciphertext. The total number of generated result ciphertexts
   * is determined by elements.size/dataSetSize. Select an appropriate value based on the number of elements in the
   * privacy search and the acceptable size of each result ciphertext.
   *
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @atomicservice
   * @since 26.0.1
   */
  enum DataSetSize {
    /**
     * A single result ciphertext can contain 128 comparisons.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    SIZE_128 = 0,
    /**
     * A single result ciphertext can contain 256 comparisons.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    SIZE_256 = 1,
    /**
     * A single result ciphertext can contain 512 comparisons.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    SIZE_512 = 2
  }

  /**
   * Enumeration of the privacy protocol type, which determines the privacy search algorithm.
   *
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @atomicservice
   * @since 26.0.1
   */
  enum ProtocolType {
    /**
     * PSI protocol(privacy set intersection). Determine whether the target element exists in the data set without
     * disclosing the element and data set content.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    PSI_PROTOCOL = 0,
    /**
     * PIR protocol(privacy information retrieval). Retrieves the additional value that matches the target key in the
     * data set without divulging the key and the retrieved value.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    PIR_PROTOCOL = 1
  }

  /**
   * Defines the privacy protocol configuration, including the data set size and protocol type.
   *
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @atomicservice
   * @since 26.0.1
   */
  interface PrivacyProtocol {
    /**
     * Data set size of the privacy protocol.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    dataSetSize: DataSetSize;
    /**
     * Protocol type of privacy computing.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    protocolType: ProtocolType;
  }

  /**
   * Defines the target elements of the privacy calculation, including the original element data and the optional hash
   * algorithm.
   *
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @atomicservice
   * @since 26.0.1
   */
  interface TargetElement {
    /**
     * The raw data of the target element to search for. The length must be less than or equal to 1 KB.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    elemData: Uint8Array;
    /**
     * The hash algorithm used to compute the hash value on the target element. If no hash algorithm is explicitly
     * specified, the default value is NONE. The value must be the same as the hash algorithm of the responder data
     * set element. Otherwise, the data set element cannot be matched.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    hashAlg?: HashAlg;
  }

  /**
   * Defines the dataset elements used by the privacy search. Each element contains a key for matching, an optional
   * hash algorithm, and an optional additional value for PIR protocol retrieval.
   *
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @atomicservice
   * @since 26.0.1
   */
  interface Element {
    /**
     * The key of the dataset element, which is used to match the privacy target. The length must be less than or
     * equal to 1 KB.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    elemKey: Uint8Array;
    /**
     * The hash algorithm used to compute the hash value on the element key. If no hash algorithm is explicitly
     * specified, the default value is NONE. The hash algorithm must be the same as that of the target element on the
     * initiator. Otherwise, the hash algorithm cannot be matched.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    hashAlg?: HashAlg;
    /**
     * Additional value associated with the element key. <br>**Note: ** <br>Used only in the PIR protocol, this
     * additional value is retrieved when a matching element is found.
     * <br>If this parameter is not specified, only key matching is supported. Value retrieval is not supported.
     *
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    elemValue?: Uint8Array;
  }

  /**
   * Defines the result of the privacy search operation, including the result ciphertext and optional additional value
   * ciphertext.
   *
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @atomicservice
   * @since 26.0.1
   */
  interface PrivacySearchResult {
    /**
     * Ciphertext array of privacy search results.
     * [getSearchResult]{@link @ohos.security.privacyComputation:privacyComputation.getSearchResult} can be used for
     * decryption.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    resultCipherText: Uint8Array[];
    /**
     * ciphertext array of additional values generated when the PIR protocol is used for privacy search. These
     * ciphertexts contain encrypted values associated with the matching elements.
     * <br>**Note: ** This parameter is available only for the PIR protocol. The PSI protocol does not read this
     * parameter.
     *
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    valueCipherText?: Uint8Array[];
  }

  /**
   * Defines the final search result after decryption, indicating whether a matching element was found, and the
   * optional additional value associated with the matching element.
   *
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @atomicservice
   * @since 26.0.1
   */
  interface SearchResult {
    /**
     * Indicates whether the privacy target is found in the dataset. true indicates that a matching element is found.
     * false: no match.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    matchedResult: boolean;
    /**
     * The additional value associated with the matching element. This parameter is returned only when the PIR
     * protocol is used and the matching is successful. Otherwise, the value is undefined.
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    attachedValues?: Uint8Array[];
  }
}

export default privacyComputation;