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
 * privateComputation的命名空间，提供隐私保护的计算能力。
 * 如隐私目标生成、隐私搜索、搜索结果检索等。
 *
 * @syscap SystemCapability.Security.Asset
 * @FaAndStageModel
 * @atomicservice
 * @since 26.0.1
 */
declare namespace privacyComputation {
  /**
   * 为给定元素生成隐私目标。隐私目标是加密的表示，可用于隐私搜索而不泄露原始数据。
   *
   * @param { TargetElement } targetElement - 要搜索的元素，包括其原始数据和可选的散列
   *     算法。
   * @param { PrivacyProtocol } privacyProtocol - 隐私协议配置，包括数据集大小和
   *     协议类型。
   * @returns { Promise<Uint8Array> } Promise对象，返回加密结果。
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
   * 执行隐私搜索。根据加密的隐私目标搜索给定的数据集元素，不向对方透露目标或数据集内容。
   *
   * @param { Uint8Array } privacyTarget - 用genPrivateTarget生成的加密隐私目标。
   * @param { Element[] } elements - 要搜索的数据集元素。
   * @param { PrivacyProtocol } privacyProtocol - 隐私协议配置，包括数据集大小和
   *     协议类型。
   * @returns { Promise<PrivacySearchResult> } Promise对象，返回隐私搜索结果。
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
   * 根据隐私搜索结果获取最终搜索结果。
   * 解密[privacySearch]{@link @ohos.security.privacyComputation:privacyComputation.privacySearch}
   * 返回的结果密文，获取最终匹配结果与可选的附加值。
   *
   * @param { PrivacySearchResult } privacySearchResult - 隐私搜索返回的结果。
   * @param { PrivacyProtocol } privacyProtocol - 隐私协议配置，包括数据集大小和
   *     协议类型。
   * @returns { Promise<SearchResult> } Promise对象，返回searchResult。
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
   * 定义用于隐私计算的哈希算法枚举。用于对目标元素或数据集元素计算哈希值。
   * 发起端目标元素与响应端数据集元素需使用相同的哈希算法，否则无法匹配。
   *
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @atomicservice
   * @since 26.0.1
   */
  enum HashAlg {
    /**
     * 没有哈希算法。未显式指定哈希算法时，默认为NONE。
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    NONE = 0,
    /**
     * SHA256哈希算法。
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    SHA256 = 1,
    /**
     * SHA384哈希算法。
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    SHA384 = 2,
    /**
     * SHA512哈希算法。
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    SHA512 = 3
  }

  /**
   * 枚举隐私协议支持的数据集大小。数据集大小定义单个结果密文可以包含的比较次数，
   * 生成的结果密文总数由⌈elements.size/dataSetSize⌉决定。
   *
   * 请根据隐私搜索中元素的数量与每个结果密文可接受的大小选择合适的取值。
   *
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @atomicservice
   * @since 26.0.1
   */
  enum DataSetSize {
    /**
     * 单个结果密文可以包含128次比较。
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    SIZE_128 = 0,
    /**
     * 单个结果密文可以包含256次比较。
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    SIZE_256 = 1,
    /**
     * 单个结果密文可以包含512次比较。
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    SIZE_512 = 2
  }

  /**
   * 隐私协议类型的枚举，决定了隐私搜索的算法。
   *
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @atomicservice
   * @since 26.0.1
   */
  enum ProtocolType {
    /**
     * PSI协议（隐私集合求交）。判断目标元素是否存在于数据集中，不泄露元素与数据集内容。
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    PSI_PROTOCOL = 0,
    /**
     * PIR协议（隐私信息检索）。检索数据集中与目标键匹配的附加值，不泄露键与检索到的值。
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    PIR_PROTOCOL = 1
  }

  /**
   * 定义隐私协议配置，包括数据集大小与协议类型。
   *
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @atomicservice
   * @since 26.0.1
   */
  interface PrivacyProtocol {
    /**
     * 隐私协议的数据集大小。
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    dataSetSize: DataSetSize;
    /**
     * 隐私计算的协议类型。
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    protocolType: ProtocolType;
  }

  /**
   * 定义隐私计算的目标元素，包括原始元素数据与可选的哈希算法。
   *
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @atomicservice
   * @since 26.0.1
   */
  interface TargetElement {
    /**
     * 要搜索的目标元素的原始数据。长度必须不大于1KB。
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    elemData: Uint8Array;
    /**
     * 用于对目标元素计算哈希值的哈希算法。未显式指定哈希算法时，默认为NONE。
     * 需与响应端数据集元素的哈希算法保持一致，否则无法匹配。
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    hashAlg?: HashAlg;
  }

  /**
   * 定义隐私搜索使用的数据集元素。每个元素包含一个用于匹配的键、可选的哈希算法，以及用于PIR协议检索的可选附加值。
   *
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @atomicservice
   * @since 26.0.1
   */
  interface Element {
    /**
     * 数据集元素的键，用于与隐私目标进行匹配。长度必须不大于1KB。
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    elemKey: Uint8Array;
    /**
     * 用于对元素键计算哈希值的哈希算法。未显式指定哈希算法时，默认为NONE。
     * 需与发起端目标元素的哈希算法保持一致，否则无法匹配。
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    hashAlg?: HashAlg;
    /**
     * 与元素键关联的附加值。<br>**说明：** <br>仅在PIR协议中使用，当找到匹配元素时检索该附加值。
     * <br>未指定时元素只支持键匹配，不支持值检索。
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    elemValue?: Uint8Array;
  }

  /**
   * 定义隐私搜索操作的结果，包含结果密文与可选的附加值密文。
   *
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @atomicservice
   * @since 26.0.1
   */
  interface PrivacySearchResult {
    /**
     * 隐私搜索生成的结果密文数组。
     * 可通过[getSearchResult]{@link @ohos.security.privacyComputation:privacyComputation.getSearchResult}进行解密。
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    resultCipherText: Uint8Array[];
    /**
     * 使用PIR协议进行隐私搜索时生成的附加值密文数组。这些密文包含与匹配元素相关的加密值。
     * <br>**说明：** 仅PIR协议下存在，PSI协议不读取该值。
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    valueCipherText?: Uint8Array[];
  }

  /**
   * 定义解密后的最终搜索结果，指示是否找到匹配元素，以及该匹配元素关联的可选附加值。
   *
   * @syscap SystemCapability.Security.Asset
   * @FaAndStageModel
   * @atomicservice
   * @since 26.0.1
   */
  interface SearchResult {
    /**
     * 指示是否在数据集中找到隐私目标。true表示找到匹配元素；false表示未匹配。
     *
     * @syscap SystemCapability.Security.Asset
     * @FaAndStageModel
     * @atomicservice
     * @since 26.0.1
     */
    matchedResult: boolean;
    /**
     * 与匹配元素关联的附加值。仅当使用PIR协议且匹配成功时返回；否则为undefined。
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