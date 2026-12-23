/*
 * Copyright (c) 2021-2024 Huawei Device Co., Ltd.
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
 * @file 杈撳叆娉曟湇鍔?
 * @kit IMEKit
 */
import type { AsyncCallback, BusinessError, Callback } from './@ohos.base';
import type { KeyEvent as InputKeyEvent } from './@ohos.multimodalInput.keyEvent';
import InputMethodSubtype from './@ohos.InputMethodSubtype';
import BaseContext from './application/BaseContext';
import window from './@ohos.window';
/*** if arkts static */
import { LocalStorage } from '@ohos.arkui.stateManagement';
/*** endif */

import { InputMethodExtraConfig } from './@ohos.inputMethod.ExtraConfig';
/**
 * @ohos.inputMethodEngine妯″潡鏄潰鍚戣緭鍏ユ硶搴旂敤锛堝寘鎷郴缁熻緭鍏ユ硶鍜岀涓夋柟杈撳叆娉曪級鐨勬湇鍔＄API妯″潡锛屾彁渚涗簡杈撳叆娉曞簲鐢ㄤ笌绯荤粺杈撳叆娉曟鏋朵箣闂寸殑浜や簰鑳藉姏銆?
 * <br>
 * <br>鏈ā鍧楁槸杈撳叆娉曞簲鐢ㄧ殑鏈嶅姟绔帴鍙ｏ紝瀹氫箟浜嗚緭鍏ユ硶搴旂敤鍦ㄨ繍琛屾湡闂存墍闇€鐨勫叏閮ㄥ紑鏀捐兘鍔涳紝鍖呮嫭杈撳叆娉曠敓鍛藉懆鏈熺鐞嗐€佽蒋閿洏闈㈡澘鐨勫垱寤轰笌鎺у埗銆佹枃鏈紪杈戞搷浣滐紙鎻掑叆銆佸垹闄ゃ€侀€変腑鏂囨湰锛夈€佸厜鏍囨帶鍒躲€佺墿鐞嗛敭鐩樹簨浠剁洃鍚€佸畨鍏ㄦā寮忕鐞嗐€佺鏈夋暟鎹€氫俊绛夈€?
 * <br>
 * <br>杈撳叆娉曞簲鐢ㄩ€氳繃鏈ā鍧楀彲浠ワ細1锛夎闃呰緭鍏ユ硶缁戝畾/瑙ｇ粦浜嬩欢锛屾劅鐭ョ紪杈戞鐨勮繛鎺ヤ笌鏂紑锛?锛夊垱寤哄拰绠＄悊杞敭鐩橀潰鏉匡紙鍥哄畾鎬併€佹偓娴€併€佸€欓€夋€侊級鍙婄姸鎬佹爮闈㈡澘锛屾帶鍒堕潰鏉跨殑鏄剧ず銆侀殣钘忋€佸ぇ灏忚皟鏁淬€佷綅缃Щ鍔ㄣ€佹矇娴告ā寮忕瓑锛?锛夐€氳繃InputClient瀵圭紪杈?
 * 妗嗚繘琛屾枃鏈彃鍏ャ€佸垹闄ゃ€侀€変腑鏂囨湰銆佺Щ鍔ㄥ厜鏍囥€佸彂閫佸姛鑳介敭鍜屾墿灞曠紪杈戝姩浣滅瓑鎿嶄綔锛?锛夐€氳繃KeyboardDelegate鐩戝惉鐗╃悊閿洏鎸夐敭浜嬩欢銆佸厜鏍囦綅缃彉鍖栥€佹枃鏈€夋嫨鍙樺寲銆佹枃鏈唴瀹瑰彉鍖栥€佺紪杈戞灞炴€у彉鍖栫瓑锛?锛夌鐞嗗畨鍏ㄦā寮忥紙鍩虹妯″紡/瀹屽叏璁块棶妯?
 * 寮忥級锛屾敮鎸侀殣绉侀潰鏉胯缃紱6锛変笌缂栬緫妗嗗簲鐢ㄨ繘琛岀鏈夋暟鎹€氫俊鍜岃嚜瀹氫箟娑堟伅閫氫俊銆?
 * <br>
 * <br>褰撳紑鍙戣緭鍏ユ硶搴旂敤鏃朵娇鐢ㄦ湰妯″潡銆傛湰妯″潡闇€鍦↖nputMethodExtensionAbility涓娇鐢紝閫傜敤浜庣郴缁熻緭鍏ユ硶寮€鍙戙€佺涓夋柟杈撳叆娉曞紑鍙戙€佽嚜瀹氫箟閿洏甯冨眬绛夊満鏅€?
 * <br>
 * <br>鏈ā鍧楃殑鏍稿績寮€鏀捐兘鍔涚敱浠ヤ笅鍏抽敭Interface鎵胯浇锛?
 * <br>
 * | Interface/Class | 璇存槑 |
 * |---|---|
 * | InputMethodAbility | 杈撳叆娉曡兘鍔涘璞★紝鏄緭鍏ユ硶搴旂敤鐨勬牳蹇冨叆鍙ｃ€傛彁渚涜緭鍏ユ硶鐢熷懡鍛ㄦ湡浜嬩欢璁㈤槄锛堢粦瀹?瑙ｇ粦/閿洏鏄剧ず闅愯棌/瀛愮被鍨嬪垏鎹?瀹夊叏妯″紡鍙樺寲绛夛級銆侀潰鏉垮垱寤轰笌閿€姣併€佸畨鍏ㄦā寮忚幏鍙栫瓑鑳藉姏銆?
 * 閫氳繃[getInputMethodAbility()]{@link inputMethodEngine.getInputMethodAbility}鑾峰彇瀹炰緥銆?|
 * | KeyboardDelegate | 閿洏浠ｇ悊瀵硅薄锛屾彁渚涚墿鐞嗛敭鐩樻寜閿簨浠剁洃鍚€佸厜鏍囦綅缃彉鍖栫洃鍚€佹枃鏈€夋嫨鍙樺寲鐩戝惉銆佹枃鏈唴瀹瑰彉鍖栫洃鍚€佺紪杈戞灞炴€у彉鍖栫洃鍚瓑鑳藉姏銆傞€氳繃[getKeyboardDelegate()]{@link inputMethodEngine.getKeyboardDelegate}鑾峰彇瀹炰緥銆?|
 * | InputClient | 杈撳叆瀹㈡埛绔璞★紝鎻愪緵瀵圭紪杈戞鐨勬枃鏈搷浣滆兘鍔涳紝鍖呮嫭鎻掑叆鏂囨湰銆佸垹闄ゆ枃鏈紙鍓嶅垹/鍚庡垹锛夈€佽幏鍙栧厜鏍囧墠鍚庢枃鏈€佺Щ鍔ㄥ厜鏍囥€侀€変腑鏂囨湰銆佸彂閫佸姛鑳介敭鍜屾墿灞曠紪杈戝姩浣溿€佽缃瑙堟枃鏈€佸彂閫佺鏈夋暟鎹€佽嚜瀹氫箟娑堟伅閫氫俊绛夈€?
 * 閫氳繃璁㈤槄`inputStart`浜嬩欢鍦ㄥ洖璋冧腑鑾峰彇瀹炰緥銆?|
 * | KeyboardController | 閿洏鎺у埗鍣ㄥ璞★紝鎻愪緵闅愯棌閿洏銆侀€€鍑哄綋鍓嶈緭鍏ョ被鍨嬬瓑鑳藉姏銆傞€氳繃璁㈤槄`inputStart`浜嬩欢鍦ㄥ洖璋冧腑鑾峰彇瀹炰緥銆?|
 * | Panel | 杈撳叆娉曢潰鏉垮璞★紝鎻愪緵闈㈡澘椤甸潰鍐呭鍔犺浇銆佸ぇ灏忚皟鏁淬€佷綅缃Щ鍔ㄣ€佹樉绀?闅愯棌銆侀潰鏉跨姸鎬佸垏鎹€侀殣绉佹ā寮忚缃€佹矇娴告ā寮忎笌鏁堟灉璁剧疆銆侀潰鏉跨煩褰㈠尯鍩熼璁剧疆銆佺儹鍖烘洿鏂扮瓑鑳藉姏銆傞€氳繃[createPanel()]{@link InputMethodAbility.createPanel}鑾峰彇瀹炰緥銆?|
 * | MessageHandler | 鑷畾涔夐€氫俊瀵硅薄锛岀敤浜庢帴鏀剁紪杈戞搴旂敤鍙戦€佺殑鑷畾涔夐€氫俊鏁版嵁锛屽苟鎻愪緵缁堟閫氱煡鍥炶皟銆傞€氳繃`InputClient.recvMessage()`娉ㄥ唽銆?|
 * <br>
 * <br>杈撳叆娉曞簲鐢ㄧ殑鍏稿瀷浣跨敤娴佺▼娑夊強澶氫釜API鐨勭粍鍚堣皟鐢紝鏍稿績娴佺▼涓猴細鑾峰彇InputMethodAbility瀹炰緥 -> 璁㈤槄inputStart浜嬩欢 -> 鍦ㄥ洖璋冧腑鑾峰彇KeyboardController鍜孖nputClient -> 鍒涘缓
 * Panel -> 鍔犺浇闈㈡澘椤甸潰鍐呭 -> 閫氳繃InputClient鎿嶄綔缂栬緫妗嗘枃鏈?-> 閫氳繃KeyboardController鎺у埗閿洏鏄鹃殣銆?
 * <br>
 * <br>```javascript
 * <br>浠ヤ笅涓洪槓杩拌皟鐢ㄩ€昏緫鐨勪吉浠ｇ爜
 * <br>
 * <br>// 1. 鑾峰彇杈撳叆娉曡兘鍔涘璞?
 * <br>let inputMethodAbility = inputMethodEngine.getInputMethodAbility();
 * <br>
 * <br>// 2. 鑾峰彇閿洏浠ｇ悊瀵硅薄锛岀洃鍚墿鐞嗛敭鐩樺拰缂栬緫妗嗗彉鍖栦簨浠?
 * <br>let keyboardDelegate = inputMethodEngine.getKeyboardDelegate();
 * <br>keyboardDelegate.on('keyDown', (event) => {
 * <br>  return true;
 * <br>});
 * <br>keyboardDelegate.on('cursorContextChange', (x, y, height) => {
 * <br>  // do something
 * <br>});
 * <br>keyboardDelegate.on('selectionChange', (oldBegin, oldEnd, newBegin, newEnd) => {
 * <br>  // do something
 * <br>});
 * <br>
 * <br>// 3. 璁㈤槄杈撳叆娉曠粦瀹氫簨浠讹紝鑾峰彇KeyboardController鍜孖nputClient
 * <br>inputMethodAbility.on('inputStart', (kbController, inputClient) => {
 * <br>
 * <br>  // 4. 鍒涘缓杈撳叆娉曢潰鏉?
 * <br>  let panelInfo = { type: inputMethodEngine.PanelType.SOFT_KEYBOARD, flag: inputMethodEngine.PanelFlag.FLG_FIXED };
 * <br>  let panel = inputMethodAbility.createPanel(context, panelInfo);
 * <br>
 * <br>  // 5. 鍔犺浇闈㈡澘椤甸潰鍐呭
 * <br>  panel.setUiContent('pages/Index');
 * <br>
 * <br>  // 6. 鏄剧ず闈㈡澘
 * <br>  panel.show();
 * <br>
 * <br>  // 7. 閫氳繃InputClient鎿嶄綔缂栬緫妗?
 * <br>  inputClient.insertText('Hello');
 * <br>  inputClient.deleteForward(1);
 * <br>  inputClient.moveCursor(inputMethodEngine.CURSOR_RIGHT);
 * <br>
 * <br>  // 8. 閫氳繃KeyboardController闅愯棌閿洏
 * <br>  kbController.hide();
 * <br>});
 * <br>
 * <br>// 9. 璁㈤槄杈撳叆娉曡В缁戜簨浠?
 * <br>inputMethodAbility.on('inputStop', () => {
 * <br>  // 閿€姣侀潰鏉?
 * <br>  inputMethodAbility.destroyPanel(panel);
 * <br>});
 * <br>```
 * <br> 
 * <br> ## 瀵煎叆妯″潡
 * <br>
 * <br>```ts
 * <br>import { inputMethodEngine } from '@kit.IMEKit';
 * <br>``` 
 * <br> 
 * <br> ## 甯搁噺
 * <br>
 * <br>鍔熻兘閿父閲忓€笺€佺紪杈戞甯搁噺鍊煎強鍏夋爣甯搁噺鍊硷紝鐢ㄤ簬杈撳叆娉曞簲鐢ㄨ瘑鍒紪杈戞绫诲瀷銆佸洖杞﹂敭鍔熻兘銆佸厜鏍囩Щ鍔ㄦ柟鍚戠瓑灞炴€с€傝緭鍏ユ硶搴旂敤鍙牴鎹繖浜涘父閲忓€艰皟鏁撮敭鐩樺竷灞€鍜岃緭鍏ヨ涓猴紝渚嬪锛氭牴鎹紪杈戞绫诲瀷锛圥ATTERN_TEXT/PATTERN_NUMBER绛夛級鍒囨崲涓嶅悓鐨勯敭鐩樺竷灞€锛屾牴鎹洖杞﹂敭鍔熻兘锛圗NTER_KEY_TYPE_SEARCH/ENTER_KEY_TYPE_SEND绛夛級璋冩暣鍥炶溅閿殑鏄剧ず鏂囨湰鍜屽浘鏍囥€?
 * <br>
 * <br>浠ヤ笅甯搁噺鎸夊姛鑳藉垎涓轰笁绫伙細
 * <br>
 * <br>- 鍔熻兘閿父閲忥紙ENTER_KEY_TYPE绯诲垪锛夛細瀹氫箟缂栬緫妗嗗洖杞﹂敭鐨勫姛鑳界被鍨嬶紝杈撳叆娉曞簲鐢ㄥ彲鏍规嵁鍔熻兘閿被鍨嬪湪杞敭鐩樹笂鏄剧ず瀵瑰簲鐨勬寜閿爣绛撅紙濡?鎼滅储""鍙戦€?绛夛級銆?
 * <br>- 缂栬緫妗嗗父閲忥紙PATTERN/OPTION/FLAG/DISPLAY_MODE绯诲垪锛夛細瀹氫箟缂栬緫妗嗙殑杈撳叆绫诲瀷銆佽緭鍏ュ睘鎬с€佺姸鎬佹爣璇嗗拰鏄剧ず妯″紡锛岃緭鍏ユ硶搴旂敤鎹璋冩暣閿洏甯冨眬鍜岃緭鍏ョ瓥鐣ャ€?
 * <br>- 鍏夋爣甯搁噺锛圕URSOR绯诲垪锛夛細瀹氫箟鍏夋爣绉诲姩鏂瑰悜锛岀敤浜嶽moveCursor](#movecursor9)鍜孾moveCursorSync](#movecursorsync10)鎺ュ彛鎸囧畾鍏夋爣绉诲姩鏂瑰悜銆?
 *
 * @syscap SystemCapability.MiscServices.InputMethodFramework
 * @since 8 dynamic
 * @since 23 static
 */
declare namespace inputMethodEngine {
  /**
   * 鏃犲姛鑳介敭銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamic
   * @since 23 static
   */
  const ENTER_KEY_TYPE_UNSPECIFIED: int;

  /**
   * Enter閿病鏈夌壒瀹氱殑琛屼负銆傚浐瀹氫负1銆?
   * 鍙栧€奸檺瀹氫负鏁存暟銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  const ENTER_KEY_TYPE_NONE: int;

  /**
   * 鈥滃墠寰€鈥濆姛鑳介敭銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamic
   * @since 23 static
   */
  const ENTER_KEY_TYPE_GO: int;

  /**
   * 鈥滄悳绱⑩€濆姛鑳介敭銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamic
   * @since 23 static
   */
  const ENTER_KEY_TYPE_SEARCH: int;

  /**
   * 鈥滃彂閫佲€濆姛鑳介敭銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamic
   * @since 23 static
   */
  const ENTER_KEY_TYPE_SEND: int;

  /**
   * 鈥滀笅涓€涓€濆姛鑳介敭銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamic
   * @since 23 static
   */
  const ENTER_KEY_TYPE_NEXT: int;

  /**
   * 鈥滃洖杞︹€濆姛鑳介敭銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamic
   * @since 23 static
   */
  const ENTER_KEY_TYPE_DONE: int;

  /**
   * 鈥滃墠涓€涓€濆姛鑳介敭銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamic
   * @since 23 static
   */
  const ENTER_KEY_TYPE_PREVIOUS: int;

  /**
   * 鈥滄崲琛屸€濆姛鑳介敭銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 12 dynamic
   * @since 23 static
   */
  const ENTER_KEY_TYPE_NEWLINE: int;

  /**
   * 鏃犵壒娈婃€х紪杈戞銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamic
   * @since 23 static
   */
  const PATTERN_NULL: int;

  /**
   * 鏂囨湰缂栬緫妗嗐€?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamic
   * @since 23 static
   */
  const PATTERN_TEXT: int;

  /**
   * 澶氳缂栬緫妗嗐€傚浐瀹氫负1銆?
   * 鍙栧€奸檺瀹氫负鏁存暟銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  const PATTERN_MULTILINE: int;

  /**
   * 鏁板瓧缂栬緫妗嗐€?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamic
   * @since 23 static
   */
  const PATTERN_NUMBER: int;

  /**
   * 鐢佃瘽鍙风爜缂栬緫妗嗐€?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamic
   * @since 23 static
   */
  const PATTERN_PHONE: int;

  /**
   * 鏃ユ湡缂栬緫妗嗐€?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamic
   * @since 23 static
   */
  const PATTERN_DATETIME: int;

  /**
   * 閭欢缂栬緫妗嗐€?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamic
   * @since 23 static
   */
  const PATTERN_EMAIL: int;

  /**
   * 瓒呴摼鎺ョ紪杈戞銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamic
   * @since 23 static
   */
  const PATTERN_URI: int;

  /**
   * 瀵嗙爜缂栬緫妗嗐€?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamic
   * @since 23 static
   */
  const PATTERN_PASSWORD: int;

  /**
   * 閿佸睆瀵嗙爜缂栬緫妗嗐€?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 11 dynamic
   * @since 23 static
   */
  const PATTERN_PASSWORD_SCREEN_LOCK: int;

  /**
   * 鏁板瓧瀵嗙爜缂栬緫妗嗐€?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 11 dynamic
   * @since 23 static
   */
  const PATTERN_PASSWORD_NUMBER: int;

  /**
   * 鐢ㄦ埛鍚嶇紪杈戞銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @stagemodelonly
   * @since 20 dynamic
   * @since 23 static
   */
  const PATTERN_USER_NAME: int;

  /**
   * 鏂板瘑鐮佺紪杈戞銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @stagemodelonly
   * @since 20 dynamic
   * @since 23 static
   */
  const PATTERN_NEW_PASSWORD: int;

  /**
   * 甯﹀皬鏁扮偣鐨勬暟瀛楃紪杈戞銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @stagemodelonly
   * @since 20 dynamic
   * @since 23 static
   */
  const PATTERN_NUMBER_DECIMAL: int;

  /**
   * 楠岃瘉鐮佺紪杈戞銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @stagemodelonly
   * @since 20 dynamic
   * @since 23 static
   */
  const PATTERN_ONE_TIME_CODE: int;

  /**
   * 鏁板瓧楠岃瘉鐮佺紪杈戞銆傚浐瀹氫负15銆?
   * 鍙栧€奸檺瀹氫负鏁存暟銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @stagemodelonly
   * @since 26.0.1 dynamic&static
   */
  const PATTERN_ONE_TIME_CODE_NUMBER: int;
  
  /**
   * 缂栬緫妗嗗浜庨€夋嫨鐘舵€併€?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamic
   * @since 23 static
   */
  const FLAG_SELECTING: int;

  /**
   * 缂栬緫妗嗕负鍗曡銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamic
   * @since 23 static
   */
  const FLAG_SINGLE_LINE: int;

  /**
   * 缂栬緫妗嗘樉绀轰负鍗婂睆銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamic
   * @since 23 static
   */
  const DISPLAY_MODE_PART: int;

  /**
   * 缂栬緫妗嗘樉绀轰负鍏ㄥ睆銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamic
   * @since 23 static
   */
  const DISPLAY_MODE_FULL: int;

  /**
   * 鍏佽杈撳叆ASCII鍊笺€?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamic
   * @since 23 static
   */
  const OPTION_ASCII: int;

  /**
   * 涓嶆寚瀹氱紪杈戞杈撳叆灞炴€с€?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamic
   * @since 23 static
   */
  const OPTION_NONE: int;

  /**
   * 鑷姩灏嗗瓧绗﹂瀛楁瘝澶у啓銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamic
   * @since 23 static
   */
  const OPTION_AUTO_CAP_CHARACTERS: int;

  /**
   * 鑷姩灏嗗彞瀛愰瀛楁瘝澶у啓銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamic
   * @since 23 static
   */
  const OPTION_AUTO_CAP_SENTENCES: int;

  /**
   * 鍏佽杈撳叆鍗曡瘝銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamic
   * @since 23 static
   */
  const OPTION_AUTO_WORDS: int;

  /**
   * 鍏佽杈撳叆澶氳銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamic
   * @since 23 static
   */
  const OPTION_MULTI_LINE: int;

  /**
   * 鍗婂睆鏍峰紡銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamic
   * @since 23 static
   */
  const OPTION_NO_FULLSCREEN: int;

  /**
   * 鍏夋爣涓婄Щ銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 9 dynamic
   * @since 23 static
   */
  const CURSOR_UP: int;

  /**
   * 鍏夋爣涓嬬Щ銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 9 dynamic
   * @since 23 static
   */
  const CURSOR_DOWN: int;

  /**
   * 鍏夋爣宸︾Щ銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 9 dynamic
   * @since 23 static
   */
  const CURSOR_LEFT: int;

  /**
   * 鍏夋爣鍙崇Щ銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 9 dynamic
   * @since 23 static
   */
  const CURSOR_RIGHT: int;

  /**
   * 杈撳叆娉曞簲鐢ㄧ獥鍙ｉ鏍兼爣璇嗐€?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 9 dynamic
   * @since 23 static
   */
  const WINDOW_TYPE_INPUT_METHOD_FLOAT: int;

  /**
   * 鑾峰彇杈撳叆娉曡兘鍔涘璞″疄渚媅InputMethodAbility]{@link inputMethodEngine.InputMethodAbility}锛屼粎鏀寔杈撳叆娉曞簲鐢ㄨ皟鐢ㄣ€?
   * <br>
   * <br>杈撳叆娉曞簲鐢ㄨ幏鍙栬瀹炰緥鍚庯紝鍙闃呰蒋閿洏鏄剧ず/闅愯棌璇锋眰浜嬩欢銆佸垱寤?閿€姣佽緭鍏ユ硶闈㈡澘绛夈€?
   *
   * @returns { InputMethodAbility } 杈撳叆娉曡兘鍔涘璞°€?
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 9 dynamic
   */
  function getInputMethodAbility(): InputMethodAbility;

  /**
   * 鑾峰彇杈撳叆娉曡兘鍔涘璞″疄渚媅InputMethodAbility]{@link inputMethodEngine.InputMethodAbility}锛屼粎鏀寔杈撳叆娉曞簲鐢ㄨ皟鐢ㄣ€?
   * <br>
   * <br>杈撳叆娉曞簲鐢ㄨ幏鍙栬瀹炰緥鍚庯紝鍙闃呰蒋閿洏鏄剧ず/闅愯棌璇锋眰浜嬩欢銆佸垱寤?閿€姣佽緭鍏ユ硶闈㈡澘绛夈€?
   *
   * @returns { InputMethodAbility | null } 杈撳叆娉曡兘鍔涘璞°€?
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 23 static
   */
  function getInputMethodAbility(): InputMethodAbility | null;

  /**
   * 鑾峰彇杈撳叆娉曞簲鐢ㄥ鎴风瀹炰緥[InputMethodEngine]{@link inputMethodEngine.InputMethodEngine}锛堣緭鍏ユ硶寮曟搸锛夈€?
   * <br>
   * <br>杈撳叆娉曞簲鐢ㄨ幏鍙栬瀹炰緥鍚庯紝鍙闃呰蒋閿洏鏄剧ず/闅愯棌璇锋眰浜嬩欢绛夈€?
   * <br>
   * <br> > **璇存槑锛?*
   * <br> >
   * <br> > 浠?API version 8寮€濮嬫敮鎸侊紝浠嶢PI version 9寮€濮嬪簾寮冦€?
   *
   * @returns { InputMethodEngine } 杈撳叆娉曞簲鐢ㄥ鎴风銆?
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamiconly
   * @deprecated since 9
   * @useinstead inputMethodEngine.getInputMethodAbility()
   */
  function getInputMethodEngine(): InputMethodEngine;

  /**
   * 鑾峰彇瀹㈡埛绔紪杈戜簨浠剁洃鍚唬鐞嗗疄渚媅KeyboardDelegate]{@link inputMethodEngine.KeyboardDelegate}锛堥敭鐩樹唬鐞嗗璞★級銆?
   * <br>
   * <br>杈撳叆娉曞簲鐢ㄨ幏鍙栬瀹炰緥鍚庯紝鍙闃呯墿鐞嗛敭鐩樻寜閿簨浠躲€侀€変腑鏂囨湰鍙樺寲浜嬩欢绛夈€?
   *
   * @returns { KeyboardDelegate } 瀹㈡埛绔紪杈戜簨浠剁洃鍚唬鐞嗐€?
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 9 dynamic
   */
  function getKeyboardDelegate(): KeyboardDelegate;

  /**
   * 鑾峰彇瀹㈡埛绔紪杈戜簨浠剁洃鍚唬鐞嗗疄渚媅KeyboardDelegate]{@link inputMethodEngine.KeyboardDelegate}锛堥敭鐩樹唬鐞嗗璞★級銆?
   * <br>
   * <br>杈撳叆娉曞簲鐢ㄨ幏鍙栬瀹炰緥鍚庯紝鍙闃呯墿鐞嗛敭鐩樻寜閿簨浠躲€侀€変腑鏂囨湰鍙樺寲浜嬩欢绛夈€?
   *
   * @returns { KeyboardDelegate | null } 瀹㈡埛绔紪杈戜簨浠剁洃鍚唬鐞嗐€?
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 23 static
   */
  function getKeyboardDelegate(): KeyboardDelegate | null;

  /**
   * 鑾峰彇瀹㈡埛绔紪杈戜簨浠剁洃鍚唬鐞嗗疄渚媅KeyboardDelegate]{@link inputMethodEngine.KeyboardDelegate}銆傝緭鍏ユ硶搴旂敤鑾峰彇璇ュ疄渚嬪悗锛屽彲璁㈤槄鐗╃悊閿洏鎸夐敭浜嬩欢銆侀€変腑鏂囨湰鍙樺寲浜嬩欢绛夈€?
   * <br>
   * <br> > **璇存槑锛?*
   * <br> >
   * <br> > 浠?API version 8寮€濮嬫敮鎸侊紝浠嶢PI version 9寮€濮嬪簾寮冦€?
   * 
   * @returns { KeyboardDelegate } 瀹㈡埛绔紪杈戜簨浠剁洃鍚唬鐞嗐€?
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamiconly
   * @deprecated since 9
   * @useinstead inputMethodEngine.getKeyboardDelegate()
   */
  function createKeyboardDelegate(): KeyboardDelegate;

  /**
   * 琛ㄧず绉佹湁鏁版嵁绫诲瀷锛屾帴鍙ｅ弬鏁板叿浣撶被鍨嬫牴鎹叾鍔熻兘鑰屽畾銆?
   *
   * @unionmember { int } 琛ㄧず鍊肩被鍨嬩负鏁板瓧銆?
   * @unionmember { string } 琛ㄧず鍊肩被鍨嬩负瀛楃涓层€?
   * @unionmember { boolean } 琛ㄧず鍊肩被鍨嬩负甯冨皵鍊笺€?
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 12 dynamic
   * @since 23 static
   */
  type CommandDataType = int | string | boolean;

  /**
   * 杈撳叆娉曠粦瀹氭垚鍔熶簨浠剁殑鍥炶皟鍑芥暟绫诲瀷锛岀敤浜庡畾涔塱nputStart浜嬩欢瑙﹀彂鏃舵墽琛岀殑鍥炶皟鍑芥暟鏍煎紡銆?
   *
   * @param { KeyboardController } kbController - 鍥炶皟鍑芥暟锛岃繑鍥炶緭鍏ユ硶鎿嶄綔鐩稿叧瀹炰緥銆?
   * @param { InputClient } inputClient - 杈撳叆娉曟搷浣滅浉鍏冲疄渚嬨€?
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @stagemodelonly
   * @since 23 static
   */
  export type IMAInputStartCallback = (kbController: KeyboardController, inputClient: InputClient) => void;

  /**
   * 鎸夐敭鎸変笅锛坘eyDown锛夋垨鎸夐敭鎶捣锛坘eyUp锛変簨浠剁殑鍥炶皟鍑芥暟绫诲瀷锛岀敤浜庡畾涔夎繖涓ょ被鎸夐敭浜嬩欢瑙﹀彂鏃舵墽琛岀殑鍥炶皟鍑芥暟鏍煎紡銆?
   *
   * @param { KeyEvent } event - 鎸夐敭浜嬩欢瀵硅薄锛屽寘鍚寜閿爜銆佹寜閿被鍨嬨€佷簨浠舵椂闂寸瓑鎸夐敭鐩稿叧淇℃伅銆?
   * @returns { boolean } 鏄惁娑堣垂璇ユ寜閿簨浠讹細杩斿洖true琛ㄧず娑堣垂锛岀郴缁熶笉鍐嶅悜涓嬩紶閫掕浜嬩欢锛涜繑鍥瀎alse琛ㄧず涓嶆秷璐癸紝绯荤粺缁х画澶勭悊璇ヤ簨浠躲€?
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 23 static
   */
  export type KeyEventCallback = (event: KeyEvent) => boolean;

  /**
   * 鎸夐敭浜嬩欢锛坘eyEvent锛夌殑鍥炶皟鍑芥暟绫诲瀷锛岀敤浜庡畾涔塳eyEvent浜嬩欢瑙﹀彂鏃舵墽琛岀殑鍥炶皟鍑芥暟鏍煎紡銆?
   *
   * @param { InputKeyEvent } event - 杈撳叆鎸夐敭浜嬩欢瀵硅薄锛屽寘鍚寜閿紪鐮併€佷簨浠剁被鍨嬨€佽Е鍙戞椂闂寸瓑鎸夐敭浜嬩欢鐩稿叧淇℃伅銆?
   * @returns { boolean } 鏄惁娑堣垂璇ユ寜閿簨浠讹細杩斿洖true琛ㄧず娑堣垂姝や簨浠讹紝绯荤粺涓嶅啀鍚戜笅浼犻€掕浜嬩欢锛涜繑鍥瀎alse琛ㄧず涓嶆秷璐规浜嬩欢锛岀郴缁熷皢缁х画澶勭悊璇ヤ簨浠躲€?
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 23 static
   * @since 26.1.0 dynamic
   */
  export type InputKeyEventCallback = (event: InputKeyEvent) => boolean;

  /**
   * 鍏夋爣涓婁笅鏂囧彉鍖栵紙cursorContextChange锛変簨浠剁殑鍥炶皟鍑芥暟绫诲瀷锛岀敤浜庡畾涔夎浜嬩欢瑙﹀彂鏃舵墽琛岀殑鍥炶皟鍑芥暟鏍煎紡銆?
   *
   * @param { double } x - x涓哄厜鏍囦笂绔殑x鍧愭爣鍊硷紝鍗曚綅涓簆x銆?
   * @param { double } y - y涓哄厜鏍囦笂绔殑y鍧愭爣鍊硷紝鍗曚綅涓簆x銆?
   * @param { double } height - height涓哄厜鏍囩殑楂樺害鍊硷紝鍗曚綅涓簆x銆?
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 23 static
   * @since 26.1.0 dynamic
   */
  export type CursorContextChangeCallback = (x: double, y: double, height: double) => void;

  /**
   * 鏂囨湰閫夋嫨鑼冨洿鍙樺寲锛坰electionChange锛変簨浠剁殑鍥炶皟鍑芥暟绫诲瀷锛岀敤浜庡畾涔夎浜嬩欢瑙﹀彂鏃舵墽琛岀殑鍥炶皟鍑芥暟鏍煎紡銆?
   *
   * @param { int } oldBegin - oldBegin涓哄彉鍖栧墠琚€変腑鏂囨湰鐨勮捣濮嬩笅鏍囥€?
   * @param { int } oldEnd - oldEnd涓哄彉鍖栧墠琚€変腑鏂囨湰鐨勭粓姝笅鏍囥€?
   * @param { int } newBegin - newBegin涓哄彉鍖栧悗琚€変腑鏂囨湰鐨勮捣濮嬩笅鏍囥€?
   * @param { int } newEnd - newEnd涓哄彉鍖栧悗琚€変腑鏂囨湰鐨勭粓姝笅鏍囥€?
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 23 static
   * @since 26.1.0 dynamic
   */
  export type SelectionChangeCallback = (oldBegin: int, oldEnd: int, newBegin: int, newEnd: int) => void;

  /**
   * 褰撹緭鍏ユ硶闈㈡澘澶у皬鍙樺寲鏃惰Е鍙戠殑鍥炶皟銆?
   *
   * @param { window.Size } size - 褰撳墠闈㈡澘澶у皬锛屽寘鍚搴﹀拰楂樺害銆?
   * @param { KeyboardArea } keyboardArea - 褰撳墠闈㈡澘鐨勯敭鐩樺尯鍩熷ぇ灏忋€?
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @systemapi
   * @since 14 dynamic
   * @since 23 static
   */
  export type SizeUpdateCallback = (size: window.Size, keyboardArea: KeyboardArea) => void;

  /**
   * 褰撹緭鍏ユ硶闈㈡澘澶у皬鍙樺寲鏃惰Е鍙戠殑鍥炶皟銆?
   *
   * @param { window.Size } size - 褰撳墠闈㈡澘澶у皬銆?
   * @param { KeyboardArea } [keyboardArea] - 褰撳墠闈㈡澘涓彲浣滀负閿洏鍖哄煙鐨勫ぇ灏忋€傚綋闇€瑕佽幏鍙栨垨鐩戝惉閿洏鍖哄煙鍙樺寲鏃朵紶鍏ユ鍙傛暟锛屼笉浼犲叆鏃堕粯璁や负undefined锛堜笉杩斿洖閿洏鍖哄煙淇℃伅锛夈€?
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 15 dynamic
   * @since 23 static
   */
  export type SizeChangeCallback = (size: window.Size, keyboardArea?: KeyboardArea) => void;

  /**
   * 涓嬪垪API鍧囬渶浣跨敤
   * [on('inputStart')]{@link inputMethodEngine.InputMethodAbility.on(type: 'inputStart', callback: (kbController: KeyboardController, inputClient: InputClient) => void)}
   * 鑾峰彇鍒癒eyboardController瀹炰緥鍚庯紝閫氳繃瀹炰緥璋冪敤銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamic
   * @since 23 static
   */
  interface KeyboardController {
    /**
     * 闅愯棌杈撳叆娉曘€備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { AsyncCallback<void> } callback - 鍥炶皟鍑芥暟銆傚綋杈撳叆娉曢殣钘忔垚鍔燂紝err涓簎ndefined锛屽惁鍒欎负閿欒瀵硅薄銆?
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 9 dynamic
     * @since 23 static
     */
    hide(callback: AsyncCallback<void>): void;

    /**
     * 闅愯棌杈撳叆娉曘€備娇鐢╬romise寮傛鍥炶皟銆?
     *
     * @returns { Promise<void> } Promise瀵硅薄锛屾棤杩斿洖缁撴灉銆?
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 9 dynamic
     * @since 23 static
     */
    hide(): Promise<void>;

    /**
     * 闅愯棌杈撳叆娉曘€備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 浠?API version 8寮€濮嬫敮鎸侊紝浠嶢PI version 9寮€濮嬪簾寮冦€?
     *
     * @param { AsyncCallback<void> } callback - 鍥炶皟鍑芥暟銆傚綋杈撳叆娉曢殣钘忔垚鍔燂紝err涓簎ndefined锛屽惁鍒欎负閿欒瀵硅薄銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead inputMethodEngine.KeyboardController.hide(callback: AsyncCallback<void>)
     */
    hideKeyboard(callback: AsyncCallback<void>): void;

    /**
     * 闅愯棌杈撳叆娉曘€備娇鐢╬romise寮傛鍥炶皟銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 浠?API version 8寮€濮嬫敮鎸侊紝浠嶢PI version 9寮€濮嬪簾寮冦€?
     *
     * @returns { Promise<void> } Promise瀵硅薄锛屾棤杩斿洖缁撴灉銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead inputMethodEngine.KeyboardController.hide()
     */
    hideKeyboard(): Promise<void>;

    /**
     * 閫€鍑哄綋鍓嶈緭鍏ョ被鍨嬶紝浠呮敮鎸佺郴缁熼厤缃殑榛樿杈撳叆娉曞簲鐢ㄨ皟鐢ㄣ€備粠API鐗堟湰26.0.1寮€濮嬶紝鏀寔鎻愪緵绯荤粺绾ц緭鍏ヨ兘鍔涚殑杈撳叆娉曞簲鐢ㄨ皟鐢ㄣ€備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { AsyncCallback<void> } callback - 鍥炶皟鍑芥暟銆傚綋閫€鍑哄綋鍓嶈緭鍏ョ被鍨嬫垚鍔燂紝err涓簎ndefined锛屽惁鍒欎负閿欒瀵硅薄銆?
     * @throws { BusinessError } 12800008 - input method manager service error. Possible cause:
     *     a system error, such as null pointer, IPC exception.
     * @throws { BusinessError } 12800010 - not the preconfigured default input method.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 11 dynamic
     * @since 23 static
     */
    exitCurrentInputType(callback: AsyncCallback<void>): void;

    /**
     * 閫€鍑哄綋鍓嶈緭鍏ョ被鍨嬶紝浠呮敮鎸佺郴缁熼厤缃殑榛樿杈撳叆娉曞簲鐢ㄨ皟鐢ㄣ€備粠API鐗堟湰26.0.1寮€濮嬶紝鏀寔鎻愪緵绯荤粺绾ц緭鍏ヨ兘鍔涚殑杈撳叆娉曞簲鐢ㄨ皟鐢ㄣ€備娇鐢╬romise寮傛鍥炶皟銆?
     *
     * @returns { Promise<void> } Promise瀵硅薄锛屾棤杩斿洖缁撴灉銆?
     * @throws { BusinessError } 12800008 - input method manager service error. Possible cause:
     *     a system error, such as null pointer, IPC exception.
     * @throws { BusinessError } 12800010 - not the preconfigured default input method.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 11 dynamic
     * @since 23 static
     */
    exitCurrentInputType(): Promise<void>;
  }

  /**
   * > **璇存槑锛?*
   * <br> >
   * <br> > 浠?API version 8寮€濮嬫敮鎸侊紝浠嶢PI version 23寮€濮嬪簾寮冦€?
   * <br> > 涓嬪垪API鍧囬渶浣跨敤[getInputMethodEngine]{@link inputMethodEngine.getInputMethodEngine}鑾峰彇鍒癐nputMethodEngine瀹炰緥鍚庯紝閫氳繃瀹炰緥璋冪敤銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamiconly
   * @deprecated since 23
   * @useinstead inputMethodEngine.InputMethodAbility
   */
  interface InputMethodEngine {
    /**
     * 璁㈤槄杈撳叆娉曠粦瀹氭垚鍔熶簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 浠嶢PI version 8寮€濮嬫敮鎸侊紝API version 23寮€濮嬪簾寮冦€?
     *
     * @param { 'inputStart' } type - 璁剧疆鐩戝惉绫诲瀷锛屽浐瀹氬彇鍊间负'inputStart'銆?
     * @param { function } callback - 鍥炶皟鍑芥暟锛岃繑鍥炶闃呰緭鍏ユ硶鐨凨eyboardController鍜孴extInputClient瀹炰緥銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamiconly
     * @deprecated since 23
     * @useinstead inputMethodEngine.InputMethodAbility.on(type: 'inputStart', callback: (kbController: KeyboardController, inputClient: InputClient) => void)
     */
    on(
      type: 'inputStart',
      callback: (kbController: KeyboardController, textInputClient: TextInputClient) => void
    ): void;

    /**
     * 鍙栨秷璁㈤槄杈撳叆娉曠粦瀹氭垚鍔熶簨浠躲€?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 浠嶢PI version 8寮€濮嬫敮鎸侊紝API version 23寮€濮嬪簾寮冦€?
     *
     * @param { 'inputStart' } type - 璁剧疆鐩戝惉绫诲瀷锛屽浐瀹氬彇鍊间负'inputStart'銆?
     * @param { function } callback - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamiconly
     * @deprecated since 23
     * @useinstead inputMethodEngine.InputMethodAbility.off(type: 'inputStart', callback?: (kbController: KeyboardController, inputClient: InputClient) => void)
     */
    off(
      type: 'inputStart',
      callback?: (kbController: KeyboardController, textInputClient: TextInputClient) => void
    ): void;

    /**
     * 璁㈤槄杈撳叆娉曡蒋閿洏鏄剧ず鎴栭殣钘忎簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 浠嶢PI version 8寮€濮嬫敮鎸侊紝API version 23寮€濮嬪簾寮冦€?
     *
     * @param { 'keyboardShow' | 'keyboardHide' } type - 璁剧疆鐩戝惉绫诲瀷銆?br/>-'keyboardShow'琛ㄧず鏄剧ず杈撳叆娉曡蒋閿洏銆?br/>-'keyboardHide'琛ㄧず闅愯棌杈?
     *     鍏ユ硶杞敭鐩樸€?
     * @param { function } callback - 鍥炶皟鍑芥暟銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamiconly
     * @deprecated since 23
     * @useinstead inputMethodEngine.InputMethodAbility.on(type: 'keyboardShow' | 'keyboardHide', callback: () => void)
     */
    on(type: 'keyboardShow' | 'keyboardHide', callback: () => void): void;

    /**
     * 鍙栨秷璁㈤槄杈撳叆娉曡蒋閿洏鏄剧ず鎴栭殣钘忎簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 浠嶢PI version 8寮€濮嬫敮鎸侊紝API version 23寮€濮嬪簾寮冦€?
     *
     * @param { 'keyboardShow' | 'keyboardHide' } type - 瑕佸彇娑堢洃鍚殑杈撳叆娉曡蒋閿洏浜嬩欢绫诲瀷銆?br/>-'keyboardShow'琛ㄧず鏄剧ず杈撳叆娉曡蒋閿洏銆?br/>-'
     *     keyboardHide'琛ㄧず闅愯棌杈撳叆娉曡蒋閿洏銆?
     * @param { function } [callback] - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamiconly
     * @deprecated since 23
     * @useinstead inputMethodEngine.InputMethodAbility.off(type: 'keyboardShow' | 'keyboardHide', callback?: () => void)
     */
    off(type: 'keyboardShow' | 'keyboardHide', callback?: () => void): void;
  }

  /**
   * InputMethodAbility鏄緭鍏ユ硶搴旂敤鐨勬牳蹇冭兘鍔涘璞★紝鎻愪緵杈撳叆娉曠敓鍛藉懆鏈熺鐞嗐€侀潰鏉垮垱寤轰笌閿€姣併€佷簨浠惰闃呯瓑鍔熻兘銆傝緭鍏ユ硶搴旂敤閫氳繃
   * [getInputMethodAbility]{@link inputMethodEngine.getInputMethodAbility}鑾峰彇璇ュ疄渚嬨€?
   * <br>
   * <br>鏍稿績鍔熻兘姒傝堪锛?
   * <br>
   * <br>- 鐢熷懡鍛ㄦ湡浜嬩欢璁㈤槄锛氶€氳繃on('inputStart')璁㈤槄杈撳叆娉曠粦瀹氫簨浠惰幏鍙朳KeyboardController]{@link inputMethodEngine.KeyboardController}鍜?
   * [InputClient]{@link inputMethodEngine.InputClient}瀹炰緥锛岄€氳繃on('inputStop')璁㈤槄杈撳叆娉曡В缁戜簨浠讹紝閫氳繃on('keyboardShow'|'keyboardHide')
   * 璁㈤槄杞敭鐩樻樉绀?闅愯棌浜嬩欢銆?
   * <br>- 闈㈡澘绠＄悊锛氶€氳繃
   * [createPanel]{@link inputMethodEngine.InputMethodAbility.createPanel(ctx: BaseContext, info: PanelInfo, callback: AsyncCallback<Panel>)}
   * 鍒涘缓杈撳叆娉曢潰鏉匡紝閫氳繃
   * [destroyPanel]{@link inputMethodEngine.InputMethodAbility.destroyPanel(panel: Panel, callback: AsyncCallback<void>)}
   * 閿€姣侀潰鏉裤€俢reatePanel涓巇estroyPanel闇€閰嶅璋冪敤锛岄槻姝㈣祫婧愭硠婕忋€?
   * <br>- 瀛愮被鍨嬩笌瀹夊叏妯″紡锛氶€氳繃on('setSubtype')璁㈤槄杈撳叆娉曞瓙绫诲瀷鍙樺寲浜嬩欢锛岄€氳繃on('securityModeChange')璁㈤槄瀹夊叏妯″紡鍙樺寲浜嬩欢锛岄€氳繃
   * [getSecurityMode]{@link inputMethodEngine.InputMethodAbility.getSecurityMode}鑾峰彇褰撳墠瀹夊叏妯″紡銆?
   * <br>- 绉佹湁閫氫俊锛氶€氳繃on('privateCommand')璁㈤槄搴旂敤绉佹湁鏁版嵁浜嬩欢锛岀敤浜庤緭鍏ユ硶搴旂敤涓庣粦瀹氬簲鐢ㄤ箣闂寸殑绉佹湁鏁版嵁浜や簰銆?
   * <br>- 灞忓箷涓庣獥鍙ｄ俊鎭細閫氳繃on('setCallingWindow')璁㈤槄璋冪敤鏂圭獥鍙ｅ彉鍖栦簨浠讹紝閫氳繃on('callingDisplayDidChange')璁㈤槄灞忓箷ID鍙樺寲浜嬩欢锛岄€氳繃on('discardTypingText')璁㈤槄
   * 涓㈠純鏂囨湰浜嬩欢銆?
   * <br>
   * <br>鍏稿瀷璋冪敤椤哄簭锛?
   * <br>
   * <br>1. 杈撳叆娉曞簲鐢ㄥ湪[InputMethodExtensionAbility]{@link @ohos.InputMethodExtensionAbility:InputMethodExtensionAbility}鐨刼nCreate鐢熷懡鍛ㄦ湡涓皟鐢╣etInputMethodAbility()鑾峰彇瀹炰緥銆?
   * <br>2. 璁㈤槄on('inputStart')浜嬩欢锛屽湪鍥炶皟涓幏鍙朘eyboardController鍜孖nputClient瀹炰緥銆?
   * <br>3. 鍦╫n('inputStart')鍥炶皟涓皟鐢╟reatePanel()鍒涘缓闈㈡澘锛屽苟璋冪敤panel.setUiContent()鍔犺浇閿洏椤甸潰銆?
   * <br>4. 璁㈤槄on('keyboardShow'|'keyboardHide')浜嬩欢锛屽湪鍥炶皟涓皟鐢╬anel.show()/panel.hide()鏄剧ず/闅愯棌闈㈡澘銆?
   * <br>5. 鍦↖nputMethodExtensionAbility鐨刼nDestroy鐢熷懡鍛ㄦ湡涓皟鐢╠estroyPanel()閿€姣侀潰鏉匡紝鍙栨秷鎵€鏈変簨浠惰闃呫€?
   * 
   * 涓嬪垪API鍧囬渶浣跨敤[getInputMethodAbility]{@link inputMethodEngine.getInputMethodAbility}鑾峰彇鍒癐nputMethodAbility瀹炰緥鍚庯紝閫氳繃瀹炰緥璋冪敤銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 9 dynamic
   * @since 23 static
   */
  interface InputMethodAbility {
    /**
     * 璁㈤槄杈撳叆娉曠粦瀹氭垚鍔熶簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br>浣跨敤鍦烘櫙锛氳緭鍏ユ硶搴旂敤闇€瑕佸湪缂栬緫妗嗚幏寰楃劍鐐瑰苟缁戝畾杈撳叆娉曟椂锛岃幏鍙朘eyboardController鍜孖nputClient瀹炰緥浠ヨ繘琛屽悗缁殑閿洏鎿嶄綔鍜屾枃鏈氦浜掋€?
     * <br>
     * <br>浣跨敤鍚庢晥鏋滐細褰撶紪杈戞缁戝畾鍒拌緭鍏ユ硶搴旂敤鏃讹紝瑙﹀彂鍥炶皟骞惰繑鍥濳eyboardController鍜孖nputClient瀹炰緥銆傝緭鍏ユ硶搴旂敤鍙湪鍥炶皟涓垱寤洪潰鏉裤€佸姞杞介敭鐩橀〉闈€佽闃匥eyboardDelegate浜嬩欢绛夈€?
     *
     * @param { 'inputStart' } type - 璁剧疆鐩戝惉绫诲瀷锛屽浐瀹氬彇鍊间负'inputStart'銆?
     * @param { function } callback - 鍥炶皟鍑芥暟锛岃繑鍥炶緭鍏ユ硶鎿嶄綔鐩稿叧瀹炰緥銆俴bController涓洪敭鐩樻帶鍒跺櫒瀹炰緥锛岀敤浜庢帶鍒堕敭鐩樻樉绀?闅愯棌锛沬nputClient涓鸿緭鍏ュ鎴风瀹炰緥锛岀敤浜庝笌缂栬緫妗嗚繘琛屾枃鏈氦
     *     浜掋€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 9 dynamic
     */
    on(type: 'inputStart', callback: (kbController: KeyboardController, inputClient: InputClient) => void): void;

    /**
     * 鍙栨秷璁㈤槄杈撳叆娉曠粦瀹氭垚鍔熶簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { 'inputStart' } type - 璁剧疆鐩戝惉绫诲瀷锛屽浐瀹氬彇鍊间负'inputStart'銆?
     * @param { function } [callback] - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 9 dynamic
     */
    off(type: 'inputStart', callback?: (kbController: KeyboardController, inputClient: InputClient) => void): void;

    /**
     * 璁㈤槄鍋滄杈撳叆娉曞簲鐢ㄤ簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br>浣跨敤鍦烘櫙锛氳緭鍏ユ硶搴旂敤闇€瑕佸湪缂栬緫妗嗗け鍘荤劍鐐规垨鐢ㄦ埛鍒囨崲杈撳叆娉曟椂锛屾墽琛屾竻鐞嗘搷浣滐紙濡傞殣钘忛潰鏉裤€侀噴鏀捐祫婧愶級銆?
     * <br>
     * <br>浣跨敤鍚庢晥鏋滐細褰撹緭鍏ユ硶搴旂敤琚仠姝㈢粦瀹氭椂瑙﹀彂鍥炶皟銆傝緭鍏ユ硶搴旂敤搴斿湪鍥炶皟涓殣钘忛潰鏉裤€佸彇娑堜簨浠惰闃呫€侀噴鏀綢nputClient鐩稿叧璧勬簮銆?
     *
     * @param { 'inputStop' } type - 璁剧疆鐩戝惉绫诲瀷锛屽浐瀹氬彇鍊间负'inputStop'銆?
     * @param { function } callback - 鍥炶皟鍑芥暟锛屾棤杩斿洖鍙傛暟銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 9 dynamic
     */
    on(type: 'inputStop', callback: () => void): void;

    /**
     * 鍙栨秷璁㈤槄鍋滄杈撳叆娉曞簲鐢ㄤ簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { 'inputStop' } type - 璁剧疆鐩戝惉绫诲瀷锛屽浐瀹氬彇鍊间负'inputStop'銆?
     * @param { function } callback - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 9 dynamic
     */
    off(type: 'inputStop', callback: () => void): void;

    /**
     * 璁㈤槄璁剧疆璋冪敤绐楀彛浜嬩欢銆備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br>浣跨敤鍦烘櫙锛氳緭鍏ユ硶搴旂敤闇€瑕佸湪缁戝畾搴旂敤鐨勭獥鍙ｅ彂鐢熷彉鍖栨椂锛堝搴旂敤鍒囨崲绐楀彛銆佸绐楀彛鍦烘櫙锛夛紝璋冩暣闈㈡澘浣嶇疆鎴栭噸鏂板畾浣嶃€?
     * <br>
     * <br>浣跨敤鍚庢晥鏋滐細褰撹皟鐢ㄦ柟绐楀彛鍙戠敓鍙樺寲鏃惰Е鍙戝洖璋冿紝杩斿洖鏂扮殑绐楀彛ID銆傝緭鍏ユ硶搴旂敤鍙牴鎹獥鍙D璋冩暣闈㈡澘浣嶇疆銆?
     *
     * @param { 'setCallingWindow' } type - 璁剧疆鐩戝惉绫诲瀷锛屽浐瀹氬彇鍊间负'setCallingWindow'銆?
     * @param { function } callback - 鍥炶皟鍑芥暟锛屽弬鏁颁负璋冪敤鏂圭獥鍙ｇ殑Id銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 9 dynamic
     */
    on(type: 'setCallingWindow', callback: (wid: number) => void): void;

    /**
     * 鍙栨秷璁㈤槄璁剧疆璋冪敤绐楀彛浜嬩欢銆備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { 'setCallingWindow' } type - 璁剧疆鐩戝惉绫诲瀷锛屽浐瀹氬彇鍊间负'setCallingWindow'銆?
     * @param { function } callback - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 9 dynamic
     */
    off(type: 'setCallingWindow', callback: (wid: number) => void): void;

    /**
     * 璁㈤槄杈撳叆娉曡蒋閿洏鏄剧ず鎴栭殣钘忎簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br>浣跨敤鍦烘櫙锛氳緭鍏ユ硶搴旂敤闇€瑕佸湪杞敭鐩樻樉绀?闅愯棌鏃讹紝鎵ц鐩稿簲鐨勭晫闈㈡洿鏂版搷浣滐紙濡傝皟鏁撮潰鏉垮竷灞€銆佹洿鏂板€欓€夎瘝鍖哄煙锛夈€?
     * <br>
     * <br>浣跨敤鍚庢晥鏋滐細褰撹蒋閿洏鏄剧ず璇锋眰瑙﹀彂鏃讹紝'keyboardShow'鍥炶皟琚皟鐢紝杈撳叆娉曞簲鐢ㄥ簲鍦ㄥ洖璋冧腑璋冪敤panel.show()鏄剧ず闈㈡澘锛涘綋杞敭鐩橀殣钘忚姹傝Е鍙戞椂锛?keyboardHide'鍥炶皟琚皟鐢紝杈撳叆娉曞簲鐢ㄥ簲鍦ㄥ洖璋冧腑璋冪敤
     * panel.hide()闅愯棌闈㈡澘銆?
     *
     * @param { 'keyboardShow' | 'keyboardHide' } type - 璁剧疆鐩戝惉绫诲瀷銆?br/>- 'keyboardShow'琛ㄧず鏄剧ず杈撳叆娉曡蒋閿洏銆?br/>- 'keyboardHide'琛ㄧず闅?
     *     钘忚緭鍏ユ硶杞敭鐩樸€?
     * @param { function } callback - 鍥炶皟鍑芥暟銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 9 dynamic
     */
    on(type: 'keyboardShow' | 'keyboardHide', callback: () => void): void;

    /**
     * 鍙栨秷璁㈤槄杈撳叆娉曡蒋閿洏鏄剧ず鎴栭殣钘忎簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { 'keyboardShow' | 'keyboardHide' } type - 璁剧疆鐩戝惉绫诲瀷銆?br/>- 'keyboardShow'琛ㄧず鏄剧ず杈撳叆娉曡蒋閿洏銆?br/>- 'keyboardHide'琛ㄧず闅?
     *     钘忚緭鍏ユ硶杞敭鐩樸€?
     * @param { function } [callback] - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 9 dynamic
     */
    off(type: 'keyboardShow' | 'keyboardHide', callback?: () => void): void;

    /**
     * 璁㈤槄璁剧疆杈撳叆娉曞瓙绫诲瀷浜嬩欢銆備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br>浣跨敤鍦烘櫙锛氳緭鍏ユ硶搴旂敤闇€瑕佸湪瀛愮被鍨嬶紙濡傝瑷€銆佽緭鍏ユā寮忥級鍙戠敓鍙樺寲鏃讹紝鍒囨崲鍒板搴旂殑閿洏甯冨眬鎴栬緭鍏ラ€昏緫銆?
     * <br>
     * <br>浣跨敤鍚庢晥鏋滐細褰撹緭鍏ユ硶瀛愮被鍨嬪彉鍖栨椂瑙﹀彂鍥炶皟锛岃繑鍥炴柊鐨勮緭鍏ユ硶瀛愮被鍨嬩俊鎭€?
     *
     * @param { 'setSubtype' } type - 璁剧疆鐩戝惉绫诲瀷锛屽浐瀹氬彇鍊间负'setSubtype'銆?
     * @param { function } callback - 鍥炶皟鍑芥暟锛岃繑鍥炶缃殑杈撳叆娉曞瓙绫诲瀷锛圛nputMethodSubtype锛岃緭鍏ユ硶瀛愮被鍨嬶級銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 9 dynamic
     */
    on(type: 'setSubtype', callback: (inputMethodSubtype: InputMethodSubtype) => void): void;

    /**
     * 鍙栨秷璁㈤槄璁剧疆杈撳叆娉曞瓙绫诲瀷浜嬩欢銆備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { 'setSubtype' } type - 璁剧疆鐩戝惉绫诲瀷锛屽浐瀹氬彇鍊间负'setSubtype'銆?
     * @param { function } [callback] - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 9 dynamic
     */
    off(type: 'setSubtype', callback?: (inputMethodSubtype: InputMethodSubtype) => void): void;

    /**
     * 璁㈤槄杈撳叆娉曞畨鍏ㄦā寮忔敼鍙樼被鍨嬩簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br>浣跨敤鍦烘櫙锛氳緭鍏ユ硶搴旂敤闇€瑕佸湪瀹夊叏妯″紡鍙戠敓鍙樺寲鏃讹紙濡傜紪杈戞鍒囨崲鍒板瘑鐮佽緭鍏ユā寮忋€侀殣绉佹ā寮忕瓑锛夛紝璋冩暣閿洏琛屼负锛堝绂佹鎴浘銆佸垏鎹㈠埌瀹夊叏閿洏甯冨眬绛夛級銆?
     * <br>
     * <br>浣跨敤鍚庢晥鏋滐細褰撳畨鍏ㄦā寮忓彉鍖栨椂瑙﹀彂鍥炶皟锛岃繑鍥炲綋鍓嶇殑瀹夊叏妯″紡鍊笺€?
     *
     * @param { 'securityModeChange' } type - 璁剧疆鐩戝惉绫诲瀷锛屽浐瀹氬彇鍊间负'securityModeChange'銆?
     * @param { Callback<SecurityMode> } callback - 鍥炶皟鍑芥暟锛岃繑鍥炲綋鍓嶈緭鍏ユ硶搴旂敤鐨勫畨鍏ㄦā寮忋€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 11 dynamic
     */
    on(type: 'securityModeChange', callback: Callback<SecurityMode>): void;

    /**
     * 鍙栨秷璁㈤槄杈撳叆娉曞畨鍏ㄦā寮忔敼鍙樼被鍨嬩簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { 'securityModeChange' } type - 璁剧疆鐩戝惉绫诲瀷锛屽浐瀹氬彇鍊间负'securityModeChange'銆?
     * @param { Callback<SecurityMode> } [callback] - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 11 dynamic
     */
    off(type: 'securityModeChange', callback?: Callback<SecurityMode>): void;

    /**
     * 璁㈤槄杈撳叆娉曠鏈夋暟鎹簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br>浣跨敤鍦烘櫙锛氬簲鐢ㄤ笌杈撳叆娉曚箣闂撮渶瑕佷紶閫掔鏈夋暟鎹紙濡傝嚜瀹氫箟鍛戒护銆侀厤缃俊鎭瓑锛夋椂浣跨敤銆備粎绯荤粺榛樿杈撳叆娉曞簲鐢ㄥ彲璁㈤槄姝や簨浠躲€?
     * <br>
     * <br>浣跨敤鍚庢晥鏋滐細褰撶粦瀹氬簲鐢ㄥ悜杈撳叆娉曞彂閫佺鏈夋暟鎹椂瑙﹀彂鍥炶皟锛岃繑鍥炵鏈夋暟鎹褰曘€?
     *
     * @param { 'privateCommand' } type - 璁剧疆鐩戝惉绫诲瀷锛屽浐瀹氬彇鍊间负'privateCommand'銆?
     * @param { Callback<Record<string, CommandDataType>> } callback - 鍥炶皟鍑芥暟锛岃繑鍥炲悜杈撳叆娉曞簲鐢ㄥ彂閫佺殑绉佹湁鏁版嵁銆?
     * @throws { BusinessError } 12800010 - not the preconfigured default input method.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 12 dynamic
     */
    on(type: 'privateCommand', callback: Callback<Record<string, CommandDataType>>): void;

    /**
     * 鍙栨秷璁㈤槄杈撳叆娉曠鏈夋暟鎹簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { 'privateCommand' } type - 璁剧疆鐩戝惉绫诲瀷锛屽浐瀹氬彇鍊间负'privateCommand'銆?
     * @param { Callback<Record<string, CommandDataType>> } [callback] - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @throws { BusinessError } 12800010 - not the preconfigured default input method.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 12 dynamic
     */
    off(type: 'privateCommand', callback?: Callback<Record<string, CommandDataType>>): void;

    /**
     * 璁㈤槄缂栬緫妗嗗搴旂獥鍙ｆ墍鍦ㄥ睆骞旾D鍙樺寲浜嬩欢銆備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br>浣跨敤鍦烘櫙锛氬灞忓箷璁惧鍦烘櫙涓嬶紝缂栬緫妗嗗湪涓嶅悓灞忓箷闂村垏鎹㈡椂锛岃緭鍏ユ硶搴旂敤闇€鏍规嵁鏂扮殑灞忓箷ID璋冩暣闈㈡澘浣嶇疆鍜屽ぇ灏忋€?
     * <br>
     * <br>浣跨敤鍚庢晥鏋滐細褰撶紪杈戞鎵€鍦ㄥ睆骞旾D鍙戠敓鍙樺寲鏃惰Е鍙戝洖璋冿紝杩斿洖鏂扮殑灞忓箷ID銆?
     *
     * @param { 'callingDisplayDidChange' } type - 璁剧疆鐩戝惉绫诲瀷锛屽浐瀹氬彇鍊间负'callingDisplayDidChange'銆?
     * @param { Callback<number> } callback - 鍥炶皟鍑芥暟锛岃繑鍥炵紪杈戞璁剧疆瀵瑰簲绐楀彛灞忓箷ID銆?
     * @throws { BusinessError } 801 - Capability not supported. Possible causes: 1. The hardware does not support the capability;
     * 2. The chip does not support the capability; 3. A dependent service feature is not supported.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 18 dynamic
     */
    on(type: 'callingDisplayDidChange', callback: Callback<number>): void;

    /**
     * 鍙栨秷璁㈤槄缂栬緫妗嗗搴旂獥鍙ｆ墍鍦ㄥ睆骞旾D鍙樺寲浜嬩欢銆備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { 'callingDisplayDidChange' } type - 璁剧疆鐩戝惉绫诲瀷锛屽浐瀹氬彇鍊间负'callingDisplayDidChange'銆?
     * @param { Callback<number> } [callback] - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 18 dynamic
     */
    off(type: 'callingDisplayDidChange', callback?: Callback<number>): void;

    /**
     * 璁㈤槄缂栬緫妗嗗簲鐢ㄥ彂閫乗u201c娓呯┖鍊欓€夎瘝\u201d浜嬩欢鍒拌緭鍏ユ硶銆備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br>浣跨敤鍦烘櫙锛氱紪杈戞搴旂敤闇€瑕侀€氱煡杈撳叆娉曟竻绌哄綋鍓嶅€欓€夎瘝鍒楄〃鏃朵娇鐢紙濡傜敤鎴峰垏鎹㈣緭鍏ユ銆佹彁浜よ〃鍗曞悗绛夊満鏅級銆?
     * <br>
     * <br>浣跨敤鍚庢晥鏋滐細褰撶紪杈戞搴旂敤鍙戦€佹竻绌哄€欓€夎瘝璇锋眰鏃惰Е鍙戝洖璋冿紝杈撳叆娉曞簲鐢ㄥ簲鍦ㄥ洖璋冧腑娓呯┖鍊欓€夎瘝鍒楄〃鍜岄杈撳叆鏂囨湰銆?
     *
     * @param { 'discardTypingText' } type - 璁剧疆鐩戝惉绫诲瀷锛屽浐瀹氬彇鍊间负'discardTypingText'銆?br/> - 'discardTypingText'锛氳〃绀鸿闃呯紪杈戞搴旂敤鍙戦€佲€滄竻绌哄€?
     *     閫夎瘝鈥濅簨浠跺埌杈撳叆娉曘€?
     * @param { Callback<void> } callback - 鍥炶皟鍑芥暟銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 20 dynamic
     */
    on(type: 'discardTypingText', callback: Callback<void>): void;

    /**
     * 鍙栨秷璁㈤槄缂栬緫妗嗗簲鐢ㄥ彂閫乗u201c娓呯┖鍊欓€夎瘝\u201d浜嬩欢鍒拌緭鍏ユ硶銆備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br>浣跨敤鍦烘櫙锛氱紪杈戞搴旂敤闇€瑕侀€氱煡杈撳叆娉曟竻绌哄綋鍓嶅€欓€夎瘝鍒楄〃鏃朵娇鐢紙濡傜敤鎴峰垏鎹㈣緭鍏ユ銆佹彁浜よ〃鍗曞悗绛夊満鏅級銆?
     * <br>
     * <br>浣跨敤鍚庢晥鏋滐細褰撶紪杈戞搴旂敤鍙戦€佹竻绌哄€欓€夎瘝璇锋眰鏃惰Е鍙戝洖璋冿紝杈撳叆娉曞簲鐢ㄥ簲鍦ㄥ洖璋冧腑娓呯┖鍊欓€夎瘝鍒楄〃鍜岄杈撳叆鏂囨湰銆?
     *
     * @param { 'discardTypingText' } type - 璁剧疆鐩戝惉绫诲瀷锛屽浐瀹氬彇鍊间负'discardTypingText'銆?br/> - 'discardTypingText'锛氳〃绀哄彇娑堣闃呯紪杈戞搴旂敤鍙戦€佲€滄竻
     *     绌哄€欓€夎瘝鈥濅簨浠跺埌杈撳叆娉曘€?
     * @param { Callback<void> } [callback] - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 20 dynamic
     */
    off(type: 'discardTypingText', callback?: Callback<void>): void;

    /**
     * 鑾峰彇杈撳叆娉曞簲鐢ㄧ殑褰撳墠瀹夊叏妯″紡銆?
     *
     * @returns { SecurityMode } 瀹夊叏妯″紡銆?
     * @throws { BusinessError } 12800004 - not an input method application.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 11 dynamic
     * @since 23 static
     */
    getSecurityMode(): SecurityMode;

    /**
     * 鍒涘缓杈撳叆娉曢潰鏉匡紝浠呮敮鎸佽緭鍏ユ硶搴旂敤鍦?
     * [InputMethodExtensionAbility]{@link @ohos.InputMethodExtensionAbility:InputMethodExtensionAbility}锛堣緭鍏ユ硶鎵╁睍鑳藉姏锛夌被涓皟鐢ㄣ€備娇
     * 鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br>閰嶅璋冪敤锛?
     * <br>
     * <br>- 璋冪敤createPanel()鍒涘缓闈㈡澘鍚庯紝蹇呴』鍦ㄤ娇鐢ㄥ畬姣曞悗璋冪敤
     * [destroyPanel]{@link inputMethodEngine.InputMethodAbility.destroyPanel(panel: Panel, callback: AsyncCallback<void>)}
     * 閿€姣侀潰鏉夸互閲婃斁璧勬簮銆?
     * <br>- 鏈皟鐢╠estroyPanel()浼氬鑷撮潰鏉胯祫婧愭硠婕忥紝褰卞搷绯荤粺璧勬簮浣跨敤銆?
     * <br>- 鍗曚釜杈撳叆娉曞簲鐢ㄤ粎鍏佽鍒涘缓涓€涓蒋閿洏绫诲瀷鍜屼竴涓姸鎬佹爮绫诲瀷鐨勯潰鏉裤€?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 鍗曚釜杈撳叆娉曞簲鐢ㄤ粎鍏佽鍒涘缓涓€涓猍杞敭鐩樼被鍨媇{@link inputMethodEngine.PanelType}鍜屼竴涓猍鐘舵€佹爮绫诲瀷]{@link inputMethodEngine.PanelType}鐨勯潰鏉裤€?
     * <br> > 涓嶅厑璁搁噸澶嶅垱寤哄悓绫诲瀷闈㈡澘锛屽簲澶嶇敤宸叉湁闈㈡澘锛屾垨鍏堥攢姣佸凡鏈夐潰鏉垮啀鍒涘缓鍚岀被鍨嬮潰鏉裤€?
     * <br> > 闈㈡澘鍒涘缓澶辫触鏃讹紝鍔ㄦ€佸疄鐜版部鐢ㄥ巻鍙查敊璇爜1锛岄潤鎬佸疄鐜版部鐢ㄩ敊璇爜12800004銆傚疄闄呭け璐ュ師鍥犺缁撳悎閿欒淇℃伅鍙婂師鐢熸棩蹇楁帓鏌ャ€?
     * <br> >
     * <br> > 杈撳叆娉曢潰鏉夸笉鏀寔鍒涘缓瀛愮獥鍙ｃ€備緥濡傦細涓嶆敮鎸佷娇鐢╳indow.createWindow[璁剧疆搴旂敤瀛愮獥鍙(docroot://windowmanager/application-window-fa.md#璁剧疆搴旂敤瀛愮獥鍙?銆?
     * <br> > [bindContextMenu]{@link CommonMethod#bindContextMenu(content: CustomBuilder, responseType: ResponseType, options?: ContextMenuOptions)}
     * <br> > 銆乕CustomDialog]{@link CustomDialogController}绛夋帴鍙ｅ垱寤哄瓙绐楀彛寮圭獥銆傚缓璁紑鍙戣€呴噰鐢ㄩ潪瀛愮獥鐨勬浛浠ｆ柟妗堬紝濡?
     * <br> > [寮瑰嚭妗哴{@link @ohos.arkui.advanced.Dialog}銆?
     * <br> > [bindMenu]{@link CommonMethod#bindMenu(content: Array<MenuElement> | CustomBuilder, options?: MenuOptions)}鎴栬缃?
     * <br> > showInSubwindow涓篺alse銆?
     *
     * @param { BaseContext } ctx - 褰撳墠杈撳叆娉曞簲鐢ㄤ笂涓嬫枃淇℃伅銆?
     * @param { PanelInfo } info - 杈撳叆娉曢潰鏉夸俊鎭€?
     * @param { AsyncCallback<Panel> } callback - 鍥炶皟鍑芥暟銆傚綋杈撳叆娉曢潰鏉垮垱寤烘垚鍔燂紝err涓簎ndefined锛宒ata涓鸿幏鍙栧埌鐨凱anel瀵硅薄;鍚﹀垯涓洪敊璇璞°€?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types.
     * @throws { BusinessError } 12800004 - not an input method application.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    createPanel(ctx: BaseContext, info: PanelInfo, callback: AsyncCallback<Panel>): void;

    /**
     * 鍒涘缓杈撳叆娉曢潰鏉匡紝浠呮敮鎸佽緭鍏ユ硶搴旂敤鍦?
     * [InputMethodExtensionAbility]{@link @ohos.InputMethodExtensionAbility:InputMethodExtensionAbility}绫讳腑璋冪敤銆備娇鐢╬romise寮?
     * 姝ュ洖璋冦€?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 鍗曚釜杈撳叆娉曞簲鐢ㄤ粎鍏佽鍒涘缓涓€涓猍杞敭鐩樼被鍨媇{@link inputMethodEngine.PanelType}鍜屼竴涓猍鐘舵€佹爮绫诲瀷]{@link inputMethodEngine.PanelType}鐨勯潰鏉裤€?
     * <br> > 涓嶅厑璁搁噸澶嶅垱寤哄悓绫诲瀷闈㈡澘锛屽簲澶嶇敤宸叉湁闈㈡澘锛屾垨鍏堥攢姣佸凡鏈夐潰鏉垮啀鍒涘缓鍚岀被鍨嬮潰鏉裤€?
     * <br> > 闈㈡澘鍒涘缓澶辫触鏃讹紝鍔ㄦ€佸疄鐜版部鐢ㄥ巻鍙查敊璇爜1锛岄潤鎬佸疄鐜版部鐢ㄩ敊璇爜12800004銆傚疄闄呭け璐ュ師鍥犺缁撳悎閿欒淇℃伅鍙婂師鐢熸棩蹇楁帓鏌ャ€?
     * <br> >
     * <br> > 杈撳叆娉曢潰鏉夸笉鏀寔鍒涘缓瀛愮獥鍙ｃ€備緥濡傦細涓嶆敮鎸佷娇鐢╳indow.createWindow[璁剧疆搴旂敤瀛愮獥鍙(docroot://windowmanager/application-window-fa.md#璁剧疆搴旂敤瀛愮獥鍙?銆?
     * <br> > [bindContextMenu]{@link CommonMethod#bindContextMenu(content: CustomBuilder, responseType: ResponseType, options?: ContextMenuOptions)}
     * <br> > 銆乕CustomDialog]{@link CustomDialogController}绛夋帴鍙ｅ垱寤哄瓙绐楀彛寮圭獥銆傚缓璁紑鍙戣€呴噰鐢ㄩ潪瀛愮獥鐨勬浛浠ｆ柟妗堬紝濡?
     * <br> > [寮瑰嚭妗哴{@link @ohos.arkui.advanced.Dialog}銆?
     * <br> > [bindMenu]{@link CommonMethod#bindMenu(content: Array<MenuElement> | CustomBuilder, options?: MenuOptions)}鎴栬缃?
     * <br> > showInSubwindow涓篺alse銆?
     *
     * @param { BaseContext } ctx - 褰撳墠杈撳叆娉曞簲鐢ㄤ笂涓嬫枃淇℃伅銆?
     * @param { PanelInfo } info - 杈撳叆娉曢潰鏉夸俊鎭€?
     * @returns { Promise<Panel> } Promise瀵硅薄锛岃繑鍥濸anel瀵硅薄銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types.
     * @throws { BusinessError } 12800004 - not an input method application.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    createPanel(ctx: BaseContext, info: PanelInfo): Promise<Panel>;

    /**
     * 閿€姣佽緭鍏ユ硶闈㈡澘銆傞渶鍏堥€氳繃 
     * [createPanel]{@link inputMethodEngine.InputMethodAbility.createPanel(ctx: BaseContext, info: PanelInfo, callback: AsyncCallback<Panel>)}
     * 鍒涘缓闈㈡澘鍚庤皟鐢ㄣ€備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br>閰嶅璋冪敤锛?
     * <br>
     * <br>- 蹇呴』涓?
     * [createPanel]{@link inputMethodEngine.InputMethodAbility.createPanel(ctx: BaseContext, info: PanelInfo, callback: AsyncCallback<Panel>)}
     * 鏂规硶閰嶅悎浣跨敤锛岀敤浜庨攢姣佺敱createPanel()鍒涘缓鐨勮緭鍏ユ硶闈㈡澘銆?
     * <br>- 閿€姣佺殑闈㈡澘蹇呴』鏄凡鎴愬姛鍒涘缓鐨勯潰鏉垮璞°€?
     * <br>- 鏈纭攢姣侀潰鏉夸細瀵艰嚧璧勬簮娉勬紡锛屽缓璁湪闈㈡澘浣跨敤瀹屾瘯鍚庡強鏃惰皟鐢╠estroyPanel()閲婃斁璧勬簮銆?
     *
     * 閿€姣佹垚鍔熷悗锛岄潰鏉垮疄渚嬪け鏁堬紝涓嶅緱澶嶇敤銆傞攢姣佹棫瀹炰緥涓嶄細绉婚櫎鍚岀被鍨嬫柊闈㈡澘鐨勬敞鍐屼俊鎭€?
     * 鍘熺敓灞傞攢姣佸け璐ユ椂锛屼笉浼氫娇浠嶆湁鏁堢殑灏佽瀵硅薄澶辨晥锛屼篃涓嶄細绉婚櫎鍏舵敞鍐屼俊鎭紝鍙厛澶勭悊閿欒鍐嶉噸璇曘€?
     * 绐楀彛閿€姣佸け璐ユ部鐢ㄧ幇鏈夐潰鏉挎搷浣滅殑閿欒鐮佹槧灏勶紝杩斿洖閿欒鐮?銆?
     *
     * @param { Panel } panel - 瑕侀攢姣佺殑闈㈡澘瀵硅薄銆?
     * @param { AsyncCallback<void> } callback - 鍥炶皟鍑芥暟銆傚綋杈撳叆娉曢潰鏉块攢姣佹垚鍔燂紝err涓簎ndefined锛屽惁鍒欎负閿欒瀵硅薄銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types; 3.Parameter verification failed.
     * @throws { BusinessError } 12800008 - Failed to initialize or submit the asynchronous operation.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    destroyPanel(panel: Panel, callback: AsyncCallback<void>): void;

    /**
     * 閿€姣佽緭鍏ユ硶闈㈡澘銆備娇鐢╬romise寮傛鍥炶皟銆?
     * <br>
     * <br>閰嶅璋冪敤锛?
     * <br>
     * <br>- 蹇呴』涓?
     * [createPanel]{@link inputMethodEngine.InputMethodAbility.createPanel(ctx: BaseContext, info: PanelInfo, callback: AsyncCallback<Panel>)}
     * 鏂规硶閰嶅悎浣跨敤锛岀敤浜庨攢姣佺敱createPanel()鍒涘缓鐨勮緭鍏ユ硶闈㈡澘銆?
     * <br>- 閿€姣佺殑闈㈡澘蹇呴』鏄凡鎴愬姛鍒涘缓鐨勯潰鏉垮璞°€?
     * <br>- 鏈纭攢姣侀潰鏉夸細瀵艰嚧璧勬簮娉勬紡锛屽缓璁湪闈㈡澘浣跨敤瀹屾瘯鍚庡強鏃惰皟鐢╠estroyPanel()閲婃斁璧勬簮銆?
     *
     * 閿€姣佹垚鍔熷悗锛岄潰鏉垮疄渚嬪け鏁堬紝涓嶅緱澶嶇敤銆傞攢姣佹棫瀹炰緥涓嶄細绉婚櫎鍚岀被鍨嬫柊闈㈡澘鐨勬敞鍐屼俊鎭€?
     * 鍘熺敓灞傞攢姣佸け璐ユ椂锛屼笉浼氫娇浠嶆湁鏁堢殑灏佽瀵硅薄澶辨晥锛屼篃涓嶄細绉婚櫎鍏舵敞鍐屼俊鎭紝鍙厛澶勭悊閿欒鍐嶉噸璇曘€?
     * 绐楀彛閿€姣佸け璐ユ部鐢ㄧ幇鏈夐潰鏉挎搷浣滅殑閿欒鐮佹槧灏勶紝杩斿洖閿欒鐮?銆?
     *
     * @param { Panel } panel - 瑕侀攢姣佺殑闈㈡澘瀵硅薄銆?
     * @returns { Promise<void> } Promise瀵硅薄锛屾棤杩斿洖缁撴灉銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types; 3.Parameter verification failed.
     * @throws { BusinessError } 12800008 - Failed to initialize or submit the asynchronous operation.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    destroyPanel(panel: Panel): Promise<void>;

    /**
     * 璁㈤槄杈撳叆娉曠粦瀹氭垚鍔熶簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { IMAInputStartCallback } callback - 鍥炶皟鍑芥暟锛岃繑鍥炶闃呰緭鍏ユ硶鐨凨eyboardController鍜孴extInputClient瀹炰緥銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    onInputStart(callback: IMAInputStartCallback): void;
    /**
     * 鍙栨秷璁㈤槄杈撳叆娉曠粦瀹氭垚鍔熶簨浠躲€?
     *
     * @param { IMAInputStartCallback } [callback] - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    offInputStart(callback?: IMAInputStartCallback): void;

    /**
     * 璁㈤槄鍋滄杈撳叆娉曞簲鐢ㄤ簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { Callback<void> } callback - 绯荤粺瑕佹眰杈撳叆娉曠粓姝㈣緭鍏ユ祦绋嬫椂瑙﹀彂鐨勫洖璋冨嚱鏁帮紝鏃犲叆鍙傦紝鐢ㄤ簬鎵ц杈撳叆鍋滄鍚庣殑娓呯悊閫昏緫锛堝闅愯棌閿洏銆侀噴鏀捐祫婧愮瓑锛夈€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    onInputStop(callback: Callback<void>): void;
    /**
     * 鍙栨秷璁㈤槄杈撳叆娉曡緭鍏ュ仠姝紙[inputStop]{@link inputMethodEngine.InputMethodAbility.onInputStop(callback: Callback<void>)}锛変簨浠讹紝鍋滄鐩戝惉
     * 绯荤粺瑕佹眰杈撳叆娉曠粓姝㈣緭鍏ユ祦绋嬬殑瑙﹀彂鍔ㄤ綔銆?
     *
     * @param { Callback<void> } callback - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    offInputStop(callback: Callback<void>): void;

    /**
     * 璁㈤槄璁剧疆璋冪敤绐楀彛浜嬩欢銆備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { Callback<int> } callback - 鍥炶皟鍑芥暟锛岃繑鍥炶皟鐢ㄦ柟绐楀彛鐨処d銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    onSetCallingWindow(callback: Callback<int>): void;
    /**
     * 鍙栨秷璁㈤槄缂栬緫妗嗚缃皟鐢ㄧ獥鍙?ID锛?
     * [setCallingWindow]{@link inputMethodEngine.InputMethodAbility.onSetCallingWindow(callback: Callback<int>)}锛変簨浠讹紝鍋滄鐩?
     * 鍚紪杈戞璁剧疆璋冪敤绐楀彛鏍囪瘑鐨勮Е鍙戝姩浣溿€?
     *
     * @param { Callback<int> } callback - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    offSetCallingWindow(callback: Callback<int>): void;

    /**
     * 璁㈤槄杈撳叆娉曡蒋閿洏鏄剧ず鎴栭殣钘忎簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { Callback<void> } callback - 鍥炶皟鍑芥暟銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    onKeyboardShow(callback: Callback<void>): void;
    /**
     * 鍙栨秷璁㈤槄杈撳叆娉曚簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { Callback<void> } [callback] - 鍥炶皟鍑芥暟銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    offKeyboardShow(callback?: Callback<void>): void;

    /**
     * 璁㈤槄杈撳叆娉曡蒋閿洏鏄剧ず鎴栭殣钘忎簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { Callback<void> } callback - 鍥炶皟鍑芥暟銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    onKeyboardHide(callback: Callback<void>): void;
    /**
     * 鍙栨秷璁㈤槄杈撳叆娉曢敭鐩橀殣钘忥紙[keyboardHide]{@link inputMethodEngine.InputMethodAbility.onKeyboardHide(callback: Callback<void>)}锛変簨
     * 浠讹紝鍋滄鐩戝惉杈撳叆娉曢敭鐩橀殣钘忕殑瑙﹀彂鍔ㄤ綔銆?
     *
     * @param { Callback<void> } [callback] - 绯荤粺閫氱煡鍒囨崲杈撳叆瀛愮被鍨嬫椂瑙﹀彂鐨勭壒瀹氬洖璋冨嚱鏁般€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    offKeyboardHide(callback?: Callback<void>): void;

    /**
     * 璁㈤槄璁剧疆杈撳叆娉曞瓙绫诲瀷浜嬩欢銆備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { Callback<InputMethodSubtype> } callback - 鍥炶皟鍑芥暟锛岃繑鍥炶缃殑杈撳叆娉曞瓙绫诲瀷銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    onSetSubtype(callback: Callback<InputMethodSubtype>): void;
    /**
     * 鍙栨秷璁㈤槄杈撳叆娉曡蒋閿洏鏄剧ず鎴栭殣钘忎簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { Callback<InputMethodSubtype> } [callback] - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    offSetSubtype(callback?: Callback<InputMethodSubtype>): void;

    /**
     * 璁㈤槄杈撳叆娉曞畨鍏ㄦā寮忔敼鍙樼被鍨嬩簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { Callback<SecurityMode> } callback - 鍥炶皟鍑芥暟锛岃繑鍥炲綋鍓嶈緭鍏ユ硶搴旂敤鐨勫畨鍏ㄦā寮忋€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    onSecurityModeChange(callback: Callback<SecurityMode>): void;
    /**
     * 鍙栨秷璁㈤槄杈撳叆娉曞畨鍏ㄦā寮忔敼鍙樼被鍨嬩簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { Callback<SecurityMode> } [callback] - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    offSecurityModeChange(callback?: Callback<SecurityMode>): void;

    /**
     * 璁㈤槄杈撳叆娉曠鏈夋暟鎹簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { Callback<Record<string, CommandDataType>> } callback - 鍥炶皟鍑芥暟锛岃繑鍥炲悜杈撳叆娉曞簲鐢ㄥ彂閫佺殑绉佹湁鏁版嵁銆?
     * @throws { BusinessError } 12800010 - not the preconfigured default input method.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    onPrivateCommand(callback: Callback<Record<string, CommandDataType>>): void;
    /**
     * 鍙栨秷璁㈤槄杈撳叆娉曠鏈夋暟鎹簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { Callback<Record<string, CommandDataType>> } [callback] - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @throws { BusinessError } 12800010 - not the preconfigured default input method.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    offPrivateCommand(callback?: Callback<Record<string, CommandDataType>>): void;

    /**
     * 璁㈤槄缂栬緫妗嗗搴旂獥鍙ｆ墍鍦ㄥ睆骞旾D鍙樺寲銆備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { Callback<int> } callback - 鍥炶皟鍑芥暟锛岃繑鍥炵紪杈戞璁剧疆瀵瑰簲绐楀彛灞忓箷ID銆?
     * @throws { BusinessError } 801 - Capability not supported. Possible causes: 1. The hardware does not support the capability;
     * 2. The chip does not support the capability; 3. A dependent service feature is not supported.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    onCallingDisplayDidChange(callback: Callback<int>): void;
    /**
     * 鍙栨秷缂栬緫妗嗗搴旂獥鍙ｆ墍鍦ㄥ睆骞旾D鍙樺寲銆備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { Callback<int> } [callback] - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    offCallingDisplayDidChange(callback?: Callback<int>): void;

    /**
     * 璁㈤槄缂栬緫妗嗗簲鐢ㄥ彂閫佲€滄竻绌哄€欓€夎瘝鈥濅簨浠跺埌杈撳叆娉曘€備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { Callback<void> } callback - 鍥炶皟鍑芥暟銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    onDiscardTypingText(callback: Callback<void>): void;
    /**
     * 鍙栨秷璁㈤槄缂栬緫妗嗗簲鐢ㄥ彂閫佲€滄竻绌哄€欓€夎瘝鈥濅簨浠跺埌杈撳叆娉曘€備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { Callback<void> } [callback] - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    offDiscardTypingText(callback?: Callback<void>): void;
  }

  /**
   * 涓嬪垪API绀轰緥涓兘闇€浣跨敤
   * [on('inputStart')]{@link inputMethodEngine.InputMethodEngine.on( type: 'inputStart', callback: (kbController: KeyboardController, textInputClient: TextInputClient) => void )}
   * 鍥炶皟鑾峰彇鍒癟extInputClient瀹炰緥锛屽啀閫氳繃姝ゅ疄渚嬭皟鐢ㄥ搴旀柟娉曘€?
   * <br>
   * <br> > **璇存槑锛?*
   * <br> >
   * <br> > 浠?API version 8寮€濮嬫敮鎸侊紝浠嶢PI version 9寮€濮嬪簾寮冦€?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamiconly
   * @deprecated since 9
   * @useinstead inputMethodEngine.InputClient
   */
  interface TextInputClient {
    /**
     * 鍙戦€佸姛鑳介敭銆備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 浠?API version 8寮€濮嬫敮鎸侊紝浠嶢PI version 9寮€濮嬪簾寮冦€?
     *
     * @param { number } action - 鍔熻兘閿敭鍊笺€?br/>- 褰撳€间负0鏃讹紝琛ㄧず鏃犳晥鎸夐敭锛?br/>- 褰撳€间负1鏃讹紝琛ㄧず纭閿紙鍗冲洖杞﹂敭锛夈€?
     * @param { AsyncCallback<boolean> } callback - 鍥炶皟鍑芥暟銆傚綋鍔熻兘閿彂閫佹垚鍔燂紝err涓簎ndefined锛宒ata涓簍rue锛涘綋鍔熻兘閿彂閫佸け璐ワ紝err涓簎ndefined锛宒ata涓?
     *     false锛涘惁鍒欎负閿欒瀵硅薄銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead inputMethodEngine.InputClient.sendKeyFunction(action: int, callback: AsyncCallback<boolean>)
     */
    sendKeyFunction(action: number, callback: AsyncCallback<boolean>): void;

    /**
     * 鍙戦€佸姛鑳介敭銆備娇鐢╬romise寮傛鍥炶皟銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 浠?API version 8寮€濮嬫敮鎸侊紝浠嶢PI version 9寮€濮嬪簾寮冦€?
     *
     * @param { number } action - 鍔熻兘閿敭鍊笺€?br/>褰撳€间负0鏃讹紝琛ㄧず鏃犳晥鎸夐敭锛?br/>褰撳€间负1鏃讹紝琛ㄧず纭閿紙鍗冲洖杞﹂敭锛夈€?
     * @returns { Promise<boolean> } Promise瀵硅薄銆傝繑鍥瀟rue琛ㄧず鍙戦€佸姛鑳介敭鎴愬姛锛涜繑鍥瀎alse琛ㄧず鍙戦€佸姛鑳介敭澶辫触銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead inputMethodEngine.InputClient.sendKeyFunction(action: int): Promise<boolean>
     */
    sendKeyFunction(action: number): Promise<boolean>;

    /**
     * 鍒犻櫎鍏夋爣鍓嶅浐瀹氶暱搴︾殑鏂囨湰銆備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br>浣跨敤鍦烘櫙锛氬疄鐜伴€€鏍奸敭鍔熻兘銆侀€愬瓧鍒犻櫎杈撳叆銆佸垹闄ら敊璇殑杈撳叆銆佸疄鐜拌嚜瀹氫箟鍒犻櫎閫昏緫绛夈€?
     * <br>
     * <br> 浣跨敤鍚庢晥鏋滐細鎴愬姛鏃惰繑鍥瀟rue锛岀紪杈戞涓厜鏍囧墠鎸囧畾闀垮害鐨勬枃鏈鍒犻櫎銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 浠?API version 8寮€濮嬫敮鎸侊紝浠嶢PI version 9寮€濮嬪簾寮冦€?
     *
     * @param { number } length - 鏂囨湰闀垮害銆備笉鑳藉皬浜?銆?
     * @param { AsyncCallback<boolean> } callback - 鍥炶皟鍑芥暟銆傚綋鍏夋爣鍓嶅浐瀹氶暱搴︾殑鏂囨湰鍒犻櫎鎴愬姛锛宔rr涓簎ndefined锛宒ata涓簍rue锛涘綋鍏夋爣鍓嶅浐瀹氶暱搴︾殑鏂囨湰鍒犻櫎澶辫触锛宔rr涓?
     *     undefined锛宒ata涓篺alse锛涘惁鍒欎负閿欒瀵硅薄銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead inputMethodEngine.InputClient.deleteForward(length: int, callback: AsyncCallback<boolean>)
     */
    deleteForward(length: number, callback: AsyncCallback<boolean>): void;

    /**
     * 鍒犻櫎鍏夋爣鍓嶅浐瀹氶暱搴︾殑鏂囨湰銆備娇鐢╬romise寮傛鍥炶皟銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 浠?API version 8寮€濮嬫敮鎸侊紝浠嶢PI version 9寮€濮嬪簾寮冦€?
     *
     * @param { number } length - 鏂囨湰闀垮害銆備笉鑳藉皬浜?銆?
     * @returns { Promise<boolean> } Promise瀵硅薄銆俽esolve杩斿洖true琛ㄧず鍒犻櫎鍏夋爣鍓嶅浐瀹氶暱搴︾殑鏂囨湰鎴愬姛锛況esolve杩斿洖false琛ㄧず鍒犻櫎鍏夋爣鍓嶅浐瀹氶暱搴︾殑鏂囨湰澶辫触锛況eject鏃舵姏鍑洪敊璇
     *     璞★紝琛ㄧず鎵ц杩囩▼涓彂鐢熼敊璇€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead inputMethodEngine.InputClient.deleteForward(length: int): Promise<boolean>
     */
    deleteForward(length: number): Promise<boolean>;

    /**
     * 鍒犻櫎鍏夋爣鍚庡浐瀹氶暱搴︾殑鏂囨湰銆備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br>浣跨敤鍦烘櫙锛氬疄鐜板垹闄ら敭鍔熻兘銆佸垹闄ゅ厜鏍囧悗鐨勫瓧绗︺€佸揩閫熶慨姝ｈ緭鍏ャ€佸疄鐜拌嚜瀹氫箟鍒犻櫎閫昏緫绛夈€?
     * <br>
     * <br>浣跨敤鍚庢晥鏋滐細鎴愬姛鏃惰繑鍥瀟rue锛岀紪杈戞涓厜鏍囧悗鎸囧畾闀垮害鐨勬枃鏈鍒犻櫎銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 浠?API version 8寮€濮嬫敮鎸侊紝浠嶢PI version 9寮€濮嬪簾寮冦€?
     *
     * @param { number } length - 鏂囨湰闀垮害銆備笉鑳藉皬浜?銆?
     * @param { AsyncCallback<boolean> } callback - 鍥炶皟鍑芥暟銆傚綋鍏夋爣鍚庡浐瀹氶暱搴︾殑鏂囨湰鍒犻櫎鎴愬姛锛宔rr涓簎ndefined锛宒ata涓簍rue锛涘惁鍒欎负閿欒瀵硅薄銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead inputMethodEngine.InputClient.deleteBackward(length: int, callback: AsyncCallback<boolean>)
     */
    deleteBackward(length: number, callback: AsyncCallback<boolean>): void;

    /**
     * 鍒犻櫎鍏夋爣鍚庡浐瀹氶暱搴︾殑鏂囨湰銆備娇鐢╬romise寮傛鍥炶皟銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 浠?API version 8寮€濮嬫敮鎸侊紝浠嶢PI version 9寮€濮嬪簾寮冦€?
     *
     * @param { number } length - 鏂囨湰闀垮害銆備笉鑳藉皬浜?銆?
     * @returns { Promise<boolean> } Promise瀵硅薄銆傝繑鍥瀟rue琛ㄧず鍒犻櫎鍏夋爣鍚庡浐瀹氶暱搴︾殑鏂囨湰鎴愬姛锛涜繑鍥瀎alse琛ㄧず鍒犻櫎鍏夋爣鍚庡浐瀹氶暱搴︾殑鏂囨湰澶辫触銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead inputMethodEngine.InputClient.deleteBackward(length: int): Promise<boolean>
     */
    deleteBackward(length: number): Promise<boolean>;

    /**
     * 鎻掑叆鏂囨湰銆備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br>浣跨敤鍦烘櫙锛氭彃鍏ュ€欓€夎瘝銆佹彃鍏ョ壒娈婄鍙枫€佸疄鐜版枃鏈嚜鍔ㄨˉ鍏ㄣ€佸揩閫熸彃鍏ュ父鐢ㄧ煭璇瓑銆?
     * <br>
     * <br>浣跨敤鍚庢晥鏋滐細鎴愬姛鏃惰繑鍥瀟rue锛屾枃鏈凡鎻掑叆鍒扮紪杈戞鍏夋爣浣嶇疆銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 浠?API version 8寮€濮嬫敮鎸侊紝浠嶢PI version 9寮€濮嬪簾寮冦€?
     *
     * @param { string } text - 鏂囨湰銆?
     * @param { AsyncCallback<boolean> } callback - 鍥炶皟鍑芥暟銆傚綋鏂囨湰鎻掑叆鎴愬姛锛宔rr涓簎ndefined锛宒ata涓簍rue锛涘惁鍒欎负閿欒瀵硅薄銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead inputMethodEngine.InputClient.insertText(text: string, callback: AsyncCallback<boolean>)
     */
    insertText(text: string, callback: AsyncCallback<boolean>): void;

    /**
     * 鎻掑叆鏂囨湰銆備娇鐢╬romise寮傛鍥炶皟銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 浠?API version 8寮€濮嬫敮鎸侊紝浠嶢PI version 9寮€濮嬪簾寮冦€?
     *
     * @param { string } text - 鏂囨湰銆?
     * @returns { Promise<boolean> } Promise瀵硅薄銆傝繑鍥瀟rue琛ㄧず鎻掑叆鏂囨湰鎴愬姛锛涜繑鍥瀎alse琛ㄧず鎻掑叆鏂囨湰澶辫触銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead inputMethodEngine.InputClient.insertText(text: string): Promise<boolean>
     */
    insertText(text: string): Promise<boolean>;

    /**
     * 鑾峰彇鍏夋爣鍓嶅浐瀹氶暱搴︾殑鏂囨湰銆備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br>浣跨敤鍦烘櫙锛氬垎鏋愬凡杈撳叆鏂囨湰鍐呭浠ユ彁渚涙櫤鑳借ˉ鍏ㄥ缓璁€佹鏌ユ枃鏈牸寮忋€佸疄鐜版枃鏈娴嬪姛鑳姐€佸疄鐜版枃鏈涔夊垎鏋愮瓑銆?
     * <br>
     * <br>浣跨敤鍚庢晥鏋滐細鎴愬姛鏃惰繑鍥炲厜鏍囧墠鎸囧畾闀垮害鐨勬枃鏈瓧绗︿覆锛岃緭鍏ユ硶搴旂敤鍙嵁姝ゆ洿鏂板€欓€夎瘝鎴栬緭鍏ュ缓璁€?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 浠?API version 8寮€濮嬫敮鎸侊紝浠嶢PI version 9寮€濮嬪簾寮冦€?
     *
     * @param { number } length - 鏂囨湰闀垮害銆備笉鑳藉皬浜?銆?
     * @param { AsyncCallback<string> } callback - 鍥炶皟鍑芥暟銆傚綋鍏夋爣鍓嶅浐瀹氶暱搴︾殑鏂囨湰鑾峰彇鎴愬姛锛宔rr涓簎ndefined锛宒ata涓鸿幏鍙栧埌鐨勬枃鏈紱鍚﹀垯涓洪敊璇璞°€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead inputMethodEngine.InputClient.getForward(length: int, callback: AsyncCallback<string>)
     */
    getForward(length: number, callback: AsyncCallback<string>): void;

    /**
     * 鑾峰彇鍏夋爣鍓嶅浐瀹氶暱搴︾殑鏂囨湰銆備娇鐢╬romise寮傛鍥炶皟銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 浠?API version 8寮€濮嬫敮鎸侊紝浠嶢PI version 9寮€濮嬪簾寮冦€?
     *
     * @param { number } length - 鏂囨湰闀垮害銆備笉鑳藉皬浜?銆?
     * @returns { Promise<string> } Promise瀵硅薄锛岃繑鍥炲厜鏍囧墠鍥哄畾闀垮害鐨勬枃鏈€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead inputMethodEngine.InputClient.getForward(length: int): Promise<string>
     */
    getForward(length: number): Promise<string>;

    /**
     * 鑾峰彇鍏夋爣鍚庡浐瀹氶暱搴︾殑鏂囨湰銆備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 浠?API version 8寮€濮嬫敮鎸侊紝浠嶢PI version 9寮€濮嬪簾寮冦€?
     *
     * @param { number } length - 鏂囨湰闀垮害銆備笉鑳藉皬浜?銆?
     * @param { AsyncCallback<string> } callback - 鍥炶皟鍑芥暟銆傚綋鍏夋爣鍚庡浐瀹氶暱搴︾殑鏂囨湰鑾峰彇鎴愬姛锛宔rr涓簎ndefined锛宒ata涓鸿幏鍙栧埌鐨勬枃鏈紱鍚﹀垯涓洪敊璇璞°€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead inputMethodEngine.InputClient.getBackward(length: int, callback: AsyncCallback<string>)
     */
    getBackward(length: number, callback: AsyncCallback<string>): void;

    /**
     * 鑾峰彇鍏夋爣鍚庡浐瀹氶暱搴︾殑鏂囨湰銆備娇鐢╬romise寮傛鍥炶皟銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 浠?API version 8寮€濮嬫敮鎸侊紝浠嶢PI version 9寮€濮嬪簾寮冦€?
     *
     * @param { number } length - 鏂囨湰闀垮害銆備笉鑳藉皬浜?銆?
     * @returns { Promise<string> } Promise瀵硅薄锛岃繑鍥炲厜鏍囧悗鍥哄畾闀垮害鐨勬枃鏈€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead inputMethodEngine.InputClient.getBackward(length: int): Promise<string>
     */
    getBackward(length: number): Promise<string>;

    /**
     * 鑾峰彇缂栬緫妗嗗睘鎬у€笺€備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br>浣跨敤鍦烘櫙锛氭牴鎹紪杈戞绫诲瀷璋冩暣杈撳叆娉曠晫闈€佹牴鎹紪杈戞閰嶇疆鎻愪緵涓嶅悓鐨勮緭鍏ュ缓璁€佸疄鐜扮壒瀹氳緭鍏ラ€昏緫銆侀€傞厤涓嶅悓绫诲瀷鐨勮緭鍏ユ绛夈€?
     * <br>
     * <br>浣跨敤鍚庢晥鏋滐細杩斿洖缂栬緫妗嗗睘鎬т俊鎭紙鍖呮嫭inputPattern杈撳叆绫诲瀷鍜宔nterKeyType鍥炶溅閿被鍨嬶級锛岃緭鍏ユ硶搴旂敤鎹璋冩暣閿洏甯冨眬銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 浠?API version 8寮€濮嬫敮鎸侊紝浠嶢PI version 9寮€濮嬪簾寮冦€?
     *
     * @param { AsyncCallback<EditorAttribute> } callback - 鍥炶皟鍑芥暟銆傚綋缂栬緫妗嗙殑灞炴€у€艰幏鍙栨垚鍔燂紝err涓簎ndefined锛宒ata涓虹紪杈戞灞炴€у€硷紱鍚﹀垯涓洪敊璇璞°€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead inputMethodEngine.InputClient.getEditorAttribute(callback: AsyncCallback<EditorAttribute>)
     */
    getEditorAttribute(callback: AsyncCallback<EditorAttribute>): void;

    /**
     * 鑾峰彇缂栬緫妗嗗睘鎬у€笺€備娇鐢╬romise寮傛鍥炶皟銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 浠?API version 8寮€濮嬫敮鎸侊紝浠嶢PI version 9寮€濮嬪簾寮冦€?
     *
     * @returns { Promise<EditorAttribute> } Promise瀵硅薄锛岃繑鍥炵紪杈戞灞炴€у€笺€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamiconly
     * @deprecated since 9
     * @useinstead inputMethodEngine.InputClient.getEditorAttribute(callback: AsyncCallback<EditorAttribute>)
     */
    getEditorAttribute(): Promise<EditorAttribute>;
  }

  /**
   * InputClient鏄緭鍏ユ硶瀹㈡埛绔璞★紝浠ｈ〃褰撳墠缁戝畾鍒拌緭鍏ユ硶搴旂敤鐨勭紪杈戞瀹㈡埛绔€侷nputClient瀹炰緥閫氳繃InputMethodAbility鐨?
   * [on('inputStart')]{@link inputMethodEngine.InputMethodAbility.on(type: 'inputStart', callback: (kbController: KeyboardController, inputClient: InputClient) => void)}
   * 浜嬩欢鍥炶皟鑾峰彇锛屾瘡涓粦瀹氫簨浠跺搴斾竴涓狪nputClient瀹炰緥锛岃緭鍏ユ硶搴旂敤閫氳繃璇ュ疄渚嬩笌缂栬緫妗嗚繘琛屾枃鏈氦浜掋€?
   * <br>
   * <br>鏍稿績鍔熻兘姒傝堪锛?
   * <br>
   * <br>- 鏂囨湰鑾峰彇锛氶€氳繃[getForward]{@link inputMethodEngine.InputClient.getForward(length: int, callback: AsyncCallback<string>)}
   * /[getForwardSync]{@link inputMethodEngine.InputClient.getForwardSync}鑾峰彇鍏夋爣鍓嶇殑鏂囨湰锛岄€氳繃
   * [getBackward]{@link inputMethodEngine.InputClient.getBackward(length: int, callback: AsyncCallback<string>)}/
   * [getBackwardSync]{@link inputMethodEngine.InputClient.getBackwardSync}鑾峰彇鍏夋爣鍚庣殑鏂囨湰锛岀敤浜庡垎鏋愬凡杈撳叆鍐呭骞舵彁渚涙櫤鑳借ˉ鍏ㄣ€?
   * <br>- 鏂囨湰缂栬緫锛氶€氳繃
   * [insertText]{@link inputMethodEngine.InputClient.insertText(text: string, callback: AsyncCallback<boolean>)}/
   * [insertTextSync]{@link inputMethodEngine.InputClient.insertTextSync}鎻掑叆鏂囨湰锛岄€氳繃
   * [deleteForward]{@link inputMethodEngine.InputClient.deleteForward(length: int, callback: AsyncCallback<boolean>)}/
   * [deleteForwardSync]{@link inputMethodEngine.InputClient.deleteForwardSync}鍒犻櫎鍏夋爣鍓嶇殑鏂囨湰锛岄€氳繃
   * [deleteBackward]{@link inputMethodEngine.InputClient.deleteBackward(length: int, callback: AsyncCallback<boolean>)}
   * /[deleteBackwardSync]{@link inputMethodEngine.InputClient.deleteBackwardSync}鍒犻櫎鍏夋爣鍚庣殑鏂囨湰銆?
   * <br>- 鍔熻兘閿笌鍏夋爣锛氶€氳繃
   * [sendKeyFunction]{@link inputMethodEngine.InputClient.sendKeyFunction(action: int, callback: AsyncCallback<boolean>)}
   * 鍙戦€佸姛鑳介敭锛堝鍥炶溅閿級锛岄€氳繃
   * [moveCursor]{@link inputMethodEngine.InputClient.moveCursor(direction: int, callback: AsyncCallback<void>)}/
   * [moveCursorSync]{@link inputMethodEngine.InputClient.moveCursorSync}绉诲姩鍏夋爣銆?
   * <br>- 閫夊尯鎿嶄綔锛氶€氳繃
   * [selectByRange]{@link inputMethodEngine.InputClient.selectByRange(range: Range, callback: AsyncCallback<void>)}/
   * [selectByRangeSync]{@link inputMethodEngine.InputClient.selectByRangeSync}鎸夎寖鍥撮€変腑鏂囨湰锛岄€氳繃
   * [selectByMovement]{@link inputMethodEngine.InputClient.selectByMovement(movement: Movement, callback: AsyncCallback<void>)}
   * /[selectByMovementSync]{@link inputMethodEngine.InputClient.selectByMovementSync}鎸夋柟鍚戦€変腑鏂囨湰銆?
   * <br>- 缂栬緫妗嗗睘鎬э細閫氳繃
   * [getEditorAttribute]{@link inputMethodEngine.InputClient.getEditorAttribute(callback: AsyncCallback<EditorAttribute>)}
   * /[getEditorAttributeSync]{@link inputMethodEngine.InputClient.getEditorAttributeSync()}鑾峰彇缂栬緫妗嗗睘鎬т俊鎭紙杈撳叆绫诲瀷銆佸洖杞﹂敭绫诲瀷绛夛級锛屾嵁姝よ皟鏁撮敭
   * 鐩樺竷灞€銆?
   * <br>- 鏂囨湰棰勮锛氶€氳繃[setPreviewText]{@link inputMethodEngine.InputClient.setPreviewText}/
   * [setPreviewTextSync]{@link inputMethodEngine.InputClient.setPreviewTextSync}璁剧疆棰勮鏂囨湰锛岄€氳繃
   * [finishTextPreview]{@link inputMethodEngine.InputClient.finishTextPreview}/
   * [finishTextPreviewSync]{@link inputMethodEngine.InputClient.finishTextPreviewSync}缁撴潫鏂囨湰棰勮銆?
   * <br>- 绉佹湁閫氫俊锛氶€氳繃[sendPrivateCommand]{@link inputMethodEngine.InputClient.sendPrivateCommand}鍚戝簲鐢ㄥ彂閫佺鏈夊懡浠わ紝閫氳繃
   * [sendMessage]{@link inputMethodEngine.InputClient.sendMessage}/
   * [recvMessage]{@link inputMethodEngine.InputClient.recvMessage}杩涜娑堟伅閫氫俊銆?
   * <br>
   * <br>娉ㄦ剰浜嬮」锛?
   * <br>
   * <br>- InputClient瀹炰緥涓庡綋鍓嶇粦瀹氱殑缂栬緫妗嗗叧鑱旓紝褰撶紪杈戞澶卞幓鐒︾偣鎴栬緭鍏ユ硶瑙ｇ粦鏃讹紝璇ュ疄渚嬪彲鑳藉け鏁堛€?
   * <br>- 鍚屽悕Sync鍚庣紑鎺ュ彛涓哄悓姝ユ帴鍙ｏ紝闃诲涓荤嚎绋嬶紝瀹规槗褰卞搷UI浜や簰锛岄渶璋ㄦ厧浣跨敤銆?
   * <br>
   * <br>涓嬪垪API鍧囬渶浣跨敤
   * [on('inputStart')]{@link inputMethodEngine.InputMethodAbility.on(type: 'inputStart', callback: (kbController: KeyboardController, inputClient: InputClient) => void)}
   * 鑾峰彇鍒癐nputClient瀹炰緥鍚庯紝閫氳繃瀹炰緥璋冪敤銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 9 dynamic
   * @since 23 static
   */
  interface InputClient {
    /**
     * 鍙戦€佸姛鑳介敭銆備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { int } action - 鍔熻兘閿敭鍊笺€?br/>- 褰撳€间负0鏃讹紝琛ㄧず鏃犳晥鎸夐敭銆?br/>- 褰撳€间负1鏃讹紝琛ㄧず纭閿紙鍗冲洖杞﹂敭锛夈€?
     * @param { AsyncCallback<boolean> } callback - 鍥炶皟鍑芥暟銆傚綋鍔熻兘閿彂閫佹垚鍔燂紝err涓簎ndefined锛宒ata涓簍rue锛涘綋鍔熻兘閿彂閫佸け璐ワ紝err涓簎ndefined锛宒ata涓?
     *     false锛涘惁鍒欎负閿欒瀵硅薄銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 9 dynamic
     * @since 23 static
     */
    sendKeyFunction(action: int, callback: AsyncCallback<boolean>): void;

    /**
     * 鍙戦€佸姛鑳介敭銆備娇鐢╬romise寮傛鍥炶皟銆?
     *
     * @param { int } action - 鍔熻兘閿敭鍊笺€?br/>褰撳€间负0鏃讹紝琛ㄧず鏃犳晥鎸夐敭锛?br/>褰撳€间负1鏃讹紝琛ㄧず纭閿紙鍗冲洖杞﹂敭锛夈€?
     * @returns { Promise<boolean> } Promise瀵硅薄銆俽esolve杩斿洖true琛ㄧず鍔熻兘閿彂閫佹垚鍔燂紱resolve杩斿洖false琛ㄧず鍔熻兘閿彂閫佸け璐ワ紱reject鏃舵姏鍑洪敊璇璞★紝琛ㄧず鎵ц杩囩▼涓彂鐢熼敊璇€?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 9 dynamic
     * @since 23 static
     */
    sendKeyFunction(action: int): Promise<boolean>;

    /**
     * 鍒犻櫎鍏夋爣鍓嶅浐瀹氶暱搴︾殑鏂囨湰銆備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br>浣跨敤鍦烘櫙锛氬疄鐜伴€€鏍奸敭鍔熻兘銆侀€愬瓧鍒犻櫎杈撳叆銆佸垹闄ら敊璇殑杈撳叆銆佸疄鐜拌嚜瀹氫箟鍒犻櫎閫昏緫绛夈€?
     * <br>
     * <br>浣跨敤鍚庢晥鏋滐細鎴愬姛鏃惰繑鍥瀟rue锛岀紪杈戞涓厜鏍囧墠鎸囧畾闀垮害鐨勬枃鏈鍒犻櫎銆?
     *
     * @param { int } length - 鏂囨湰闀垮害銆備笉鑳藉皬浜?銆?
     * @param { AsyncCallback<boolean> } callback - 鍥炶皟鍑芥暟銆傚綋鍏夋爣鍓嶅浐瀹氶暱搴︾殑鏂囨湰鍒犻櫎鎴愬姛锛宔rr涓簎ndefined锛宒ata涓簍rue锛涘綋鍏夋爣鍓嶅浐瀹氶暱搴︾殑鏂囨湰鍒犻櫎澶辫触锛宔rr涓?
     *     undefined锛宒ata涓篺alse锛涘惁鍒欎负閿欒瀵硅薄銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types.
     * @throws { BusinessError } 12800002 - input method engine error. Possible causes:
     *     1.input method panel not created. 2.the input method application does not subscribe to related events.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 9 dynamic
     * @since 23 static
     */
    deleteForward(length: int, callback: AsyncCallback<boolean>): void;

    /**
     * 鍒犻櫎鍏夋爣鍓嶅浐瀹氶暱搴︾殑鏂囨湰銆備娇鐢╬romise寮傛鍥炶皟銆?
     *
     * @param { int } length - 鏂囨湰闀垮害銆備笉鑳藉皬浜?銆?
     * @returns { Promise<boolean> } Promise瀵硅薄銆俽esolve杩斿洖true琛ㄧず鍒犻櫎鍏夋爣鍓嶅浐瀹氶暱搴︾殑鏂囨湰鎴愬姛锛況esolve杩斿洖false琛ㄧず鍒犻櫎鍏夋爣鍓嶅浐瀹氶暱搴︾殑鏂囨湰澶辫触锛況eject鏃舵姏鍑洪敊璇
     *     璞★紝琛ㄧず鎵ц杩囩▼涓彂鐢熼敊璇€?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types.
     * @throws { BusinessError } 12800002 - input method engine error. Possible causes:
     *     1.input method panel not created. 2.the input method application does not subscribe to related events.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 9 dynamic
     * @since 23 static
     */
    deleteForward(length: int): Promise<boolean>;

    /**
     * 鍒犻櫎鍏夋爣鍓嶅浐瀹氶暱搴︾殑鏂囨湰銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 鍚屾鎺ュ彛闃诲涓荤嚎绋嬶紝瀹规槗褰卞搷UI浜や簰锛岄渶璋ㄦ厧浣跨敤銆傚缓璁紭鍏堜娇鐢ㄥ搴旂殑寮傛鎺ュ彛
     * <br> > [deleteForward]{@link inputMethodEngine.InputClient.deleteForward(length: int, callback: AsyncCallback<boolean>)}
     * <br> > 銆?
     *
     * @param { int } length - 鏂囨湰闀垮害銆備笉鑳藉皬浜?銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types; 3.Parameter verification failed.
     * @throws { BusinessError } 12800002 - input method engine error. Possible causes:
     *     1.input method panel not created. 2.the input method application does not subscribe to related events.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    deleteForwardSync(length: int): void;

    /**
     * 鍒犻櫎鍏夋爣鍚庡浐瀹氶暱搴︾殑鏂囨湰銆備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br>浣跨敤鍦烘櫙锛氬疄鐜板垹闄ら敭鍔熻兘銆佸垹闄ゅ厜鏍囧悗鐨勫瓧绗︺€佸揩閫熶慨姝ｈ緭鍏ャ€佸疄鐜拌嚜瀹氫箟鍒犻櫎閫昏緫绛夈€?
     * <br>
     * <br>浣跨敤鍚庢晥鏋滐細鎴愬姛鏃惰繑鍥瀟rue锛岀紪杈戞涓厜鏍囧悗鎸囧畾闀垮害鐨勬枃鏈鍒犻櫎銆?
     *
     * @param { int } length - 鏂囨湰闀垮害銆備笉鑳藉皬浜?銆?
     * @param { AsyncCallback<boolean> } callback - 鍥炶皟鍑芥暟銆傚綋鍏夋爣鍚庡浐瀹氶暱搴︾殑鏂囨湰鍒犻櫎鎴愬姛锛宔rr涓簎ndefined锛宒ata涓簍rue锛涘惁鍒欎负閿欒瀵硅薄銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types.
     * @throws { BusinessError } 12800002 - input method engine error. Possible causes:
     *     1.input method panel not created. 2.the input method application does not subscribe to related events.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 9 dynamic
     * @since 23 static
     */
    deleteBackward(length: int, callback: AsyncCallback<boolean>): void;

    /**
     * 鍒犻櫎鍏夋爣鍚庡浐瀹氶暱搴︾殑鏂囨湰銆備娇鐢╬romise寮傛鍥炶皟銆?
     *
     * @param { int } length - 鏂囨湰闀垮害銆備笉鑳藉皬浜?銆?
     * @returns { Promise<boolean> } Promise瀵硅薄銆俽esolve杩斿洖true琛ㄧず鍒犻櫎鍏夋爣鍚庡浐瀹氶暱搴︾殑鏂囨湰鎴愬姛锛況esolve杩斿洖false琛ㄧず鍒犻櫎鍏夋爣鍚庡浐瀹氶暱搴︾殑鏂囨湰澶辫触锛況eject鏃舵姏鍑洪敊璇
     *     璞★紝琛ㄧず鎵ц杩囩▼涓彂鐢熼敊璇€?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types.
     * @throws { BusinessError } 12800002 - input method engine error. Possible causes:
     *     1.input method panel not created. 2.the input method application does not subscribe to related events.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 9 dynamic
     * @since 23 static
     */
    deleteBackward(length: int): Promise<boolean>;

    /**
     * 鍒犻櫎鍏夋爣鍚庡浐瀹氶暱搴︾殑鏂囨湰銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 鍚屾鎺ュ彛闃诲涓荤嚎绋嬶紝瀹规槗褰卞搷UI浜や簰锛岄渶璋ㄦ厧浣跨敤銆傚缓璁紭鍏堜娇鐢ㄥ搴旂殑寮傛鎺ュ彛
     * <br> > [deleteBackward]{@link inputMethodEngine.InputClient.deleteBackward(length: int)}銆?
     *
     * @param { int } length - 鏂囨湰闀垮害銆備笉鑳藉皬浜?銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types; 3.Parameter verification failed.
     * @throws { BusinessError } 12800002 - input method engine error. Possible causes:
     *     1.input method panel not created. 2.the input method application does not subscribe to related events.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    deleteBackwardSync(length: int): void;

    /**
     * 鎻掑叆鏂囨湰銆備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br>浣跨敤鍦烘櫙锛氭彃鍏ュ€欓€夎瘝銆佹彃鍏ョ壒娈婄鍙枫€佸疄鐜版枃鏈嚜鍔ㄨˉ鍏ㄣ€佸揩閫熸彃鍏ュ父鐢ㄧ煭璇瓑銆?
     * <br>
     * <br>浣跨敤鍚庢晥鏋滐細鎴愬姛鏃惰繑鍥瀟rue锛屾枃鏈凡鎻掑叆鍒扮紪杈戞鍏夋爣浣嶇疆銆?
     *
     * @param { string } text - 鏂囨湰鍐呭銆?
     * @param { AsyncCallback<boolean> } callback - 鍥炶皟鍑芥暟銆傚綋鏂囨湰鎻掑叆鎴愬姛锛宔rr涓簎ndefined锛宒ata涓簍rue锛涘惁鍒欎负閿欒瀵硅薄銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types.
     * @throws { BusinessError } 12800002 - input method engine error. Possible causes:
     *     1.input method panel not created. 2.the input method application does not subscribe to related events.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 9 dynamic
     * @since 23 static
     */
    insertText(text: string, callback: AsyncCallback<boolean>): void;

    /**
     * 鎻掑叆鏂囨湰銆備娇鐢╬romise寮傛鍥炶皟銆?
     *
     * @param { string } text - 鏂囨湰銆?
     * @returns { Promise<boolean> } Promise瀵硅薄銆俽esolve杩斿洖true琛ㄧず鎻掑叆鏂囨湰鎴愬姛锛況esolve杩斿洖false琛ㄧず鎻掑叆鏂囨湰澶辫触锛況eject鏃舵姏鍑洪敊璇璞★紝琛ㄧず鎵ц杩囩▼涓彂鐢熼敊璇€?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types.
     * @throws { BusinessError } 12800002 - input method engine error. Possible causes:
     *     1.input method panel not created. 2.the input method application does not subscribe to related events.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 9 dynamic
     * @since 23 static
     */
    insertText(text: string): Promise<boolean>;

    /**
     * 鎻掑叆鏂囨湰銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 鍚屾鎺ュ彛闃诲涓荤嚎绋嬶紝瀹规槗褰卞搷UI浜や簰锛岄渶璋ㄦ厧浣跨敤銆傚缓璁紭鍏堜娇鐢ㄥ搴旂殑寮傛鎺ュ彛
     * <br> > [insertText]{@link inputMethodEngine.InputClient.insertText(text: string)}銆?
     *
     * @param { string } text - 鏂囨湰鍐呭銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types.
     * @throws { BusinessError } 12800002 - input method engine error. Possible causes:
     *     1.input method panel not created. 2.the input method application does not subscribe to related events.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    insertTextSync(text: string): void;

    /**
     * 鑾峰彇鍏夋爣鍓嶅浐瀹氶暱搴︾殑鏂囨湰銆備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br>浣跨敤鍦烘櫙锛氬垎鏋愬凡杈撳叆鏂囨湰鍐呭浠ユ彁渚涙櫤鑳借ˉ鍏ㄥ缓璁€佹鏌ユ枃鏈牸寮忋€佸疄鐜版枃鏈娴嬪姛鑳姐€佸疄鐜版枃鏈涔夊垎鏋愮瓑銆?
     * 浣跨敤鍚庢晥鏋滐細鎴愬姛鏃惰繑鍥炲厜鏍囧墠鎸囧畾闀垮害鐨勬枃鏈瓧绗︿覆锛岃緭鍏ユ硶搴旂敤鍙嵁姝ゆ洿鏂板€欓€夎瘝鎴栬緭鍏ュ缓璁€?
     *
     * @param { int } length - 鏂囨湰闀垮害銆備笉鑳藉皬浜?銆?
     * @param { AsyncCallback<string> } callback - 鍥炶皟鍑芥暟銆傚綋鍏夋爣鍓嶅浐瀹氶暱搴︾殑鏂囨湰鑾峰彇鎴愬姛锛宔rr涓簎ndefined锛宒ata涓鸿幏鍙栧埌鐨勬枃鏈紱鍚﹀垯涓洪敊璇璞°€?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800006 - input method controller error. Possible cause:
     *     create InputMethodController object failed.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 9 dynamic
     * @since 23 static
     */
    getForward(length: int, callback: AsyncCallback<string>): void;

    /**
     * 鑾峰彇鍏夋爣鍓嶅浐瀹氶暱搴︾殑鏂囨湰銆備娇鐢╬romise寮傛鍥炶皟銆?
     *
     * @param { int } length - 鏂囨湰闀垮害銆備笉鑳藉皬浜?
     * @returns { Promise<string> } Promise瀵硅薄锛岃繑鍥炲厜鏍囧墠鍥哄畾闀垮害鐨勬枃鏈€?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800006 - input method controller error. Possible cause:
     *     create InputMethodController object failed.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 9 dynamic
     * @since 23 static
     */
    getForward(length: int): Promise<string>;

    /**
     * 鑾峰彇鍏夋爣鍓嶅浐瀹氶暱搴︾殑鏂囨湰銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 鍚屾鎺ュ彛闃诲涓荤嚎绋嬶紝瀹规槗褰卞搷UI浜や簰锛岄渶璋ㄦ厧浣跨敤銆傚缓璁紭鍏堜娇鐢ㄥ搴旂殑寮傛鎺ュ彛[getForward]{@link inputMethodEngine.InputClient.getForward(length: int)}
     * <br> > 銆?
     *
     * @param { int } length - 鏂囨湰闀垮害銆備笉鑳藉皬浜?銆?
     * @returns { string } 杩斿洖鍏夋爣鍓嶅浐瀹氶暱搴︾殑鏂囨湰銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types; 3.Parameter verification failed.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800006 - input method controller error. Possible cause:
     *     create InputMethodController object failed.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    getForwardSync(length: int): string;

    /**
     * 鑾峰彇鍏夋爣鍚庡浐瀹氶暱搴︾殑鏂囨湰銆備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { int } length - 鏂囨湰闀垮害銆備笉鑳藉皬浜?銆?
     * @param { AsyncCallback<string> } callback - 鍥炶皟鍑芥暟銆傚綋鍏夋爣鍚庡浐瀹氶暱搴︾殑鏂囨湰鑾峰彇鎴愬姛锛宔rr涓簎ndefined锛宒ata涓鸿幏鍙栧埌鐨勬枃鏈紱鍚﹀垯涓洪敊璇璞°€?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800006 - input method controller error. Possible cause:
     *     create InputMethodController object failed.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 9 dynamic
     * @since 23 static
     */
    getBackward(length: int, callback: AsyncCallback<string>): void;

    /**
     * 鑾峰彇鍏夋爣鍚庡浐瀹氶暱搴︾殑鏂囨湰銆備娇鐢╬romise寮傛鍥炶皟銆?
     *
     * @param { int } length - 鏂囨湰闀垮害銆備笉鑳藉皬浜?銆?
     * @returns { Promise<string> } Promise瀵硅薄锛岃繑鍥炲厜鏍囧悗鍥哄畾闀垮害鐨勬枃鏈€?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800006 - input method controller error. Possible cause:
     *     create InputMethodController object failed.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 9 dynamic
     * @since 23 static
     */
    getBackward(length: int): Promise<string>;

    /**
     * 鑾峰彇鍏夋爣鍚庡浐瀹氶暱搴︾殑鏂囨湰銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 鍚屾鎺ュ彛闃诲涓荤嚎绋嬶紝瀹规槗褰卞搷UI浜や簰锛岄渶璋ㄦ厧浣跨敤銆傚缓璁紭鍏堜娇鐢ㄥ搴旂殑寮傛鎺ュ彛
     * <br> > [getBackward]{@link inputMethodEngine.InputClient.getBackward(length: int, callback: AsyncCallback<string>)}銆?
     *
     * @param { int } length - 鏂囨湰闀垮害銆備笉鑳藉皬浜?銆?
     * @returns { string } 杩斿洖鍏夋爣鍚庡浐瀹氶暱搴︾殑鏂囨湰銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types; 3.Parameter verification failed.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800006 - input method controller error. Possible cause:
     *     create InputMethodController object failed.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    getBackwardSync(length: int): string;

    /**
     * 鑾峰彇缂栬緫妗嗗睘鎬у€笺€備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br>浣跨敤鍦烘櫙锛氭牴鎹紪杈戞绫诲瀷璋冩暣杈撳叆娉曠晫闈€佹牴鎹紪杈戞閰嶇疆鎻愪緵涓嶅悓鐨勮緭鍏ュ缓璁€佸疄鐜扮壒瀹氳緭鍏ラ€昏緫銆侀€傞厤涓嶅悓绫诲瀷鐨勮緭鍏ユ绛夈€?
     * <br>
     * <br>浣跨敤鍚庢晥鏋滐細杩斿洖缂栬緫妗嗗睘鎬т俊鎭紙鍖呮嫭inputPattern杈撳叆绫诲瀷鍜宔nterKeyType鍥炶溅閿被鍨嬶級锛岃緭鍏ユ硶搴旂敤鎹璋冩暣閿洏甯冨眬銆?
     *
     * @param { AsyncCallback<EditorAttribute> } callback - 鍥炶皟鍑芥暟銆傚綋缂栬緫妗嗗睘鎬у€艰幏鍙栨垚鍔燂紝err涓簎ndefined锛宒ata涓虹紪杈戞灞炴€у€硷紱鍚﹀垯涓洪敊璇璞°€?
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 9 dynamic
     */
    getEditorAttribute(callback: AsyncCallback<EditorAttribute>): void;

    /**
     * 鑾峰彇缂栬緫妗嗗睘鎬у€笺€備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br>浣跨敤鍦烘櫙锛氭牴鎹紪杈戞绫诲瀷璋冩暣杈撳叆娉曠晫闈€佹牴鎹紪杈戞閰嶇疆鎻愪緵涓嶅悓鐨勮緭鍏ュ缓璁€佸疄鐜扮壒瀹氳緭鍏ラ€昏緫銆侀€傞厤涓嶅悓绫诲瀷鐨勮緭鍏ユ绛夈€?
     * <br>
     * <br>浣跨敤鍚庢晥鏋滐細杩斿洖缂栬緫妗嗗睘鎬т俊鎭紙鍖呮嫭inputPattern杈撳叆绫诲瀷鍜宔nterKeyType鍥炶溅閿被鍨嬶級锛岃緭鍏ユ硶搴旂敤鎹璋冩暣閿洏甯冨眬銆?
     *
     * @param { AsyncCallback<EditorAttribute | null> } callback - 鍥炶皟鍑芥暟銆傚綋缂栬緫妗嗗睘鎬у€艰幏鍙栨垚鍔燂紝err涓簎ndefined锛宒ata涓虹紪杈戞灞炴€у€硷紱鍚﹀垯涓洪敊璇璞°€?
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    getEditorAttribute(callback: AsyncCallback<EditorAttribute | null>): void;

    /**
     * 鑾峰彇缂栬緫妗嗗睘鎬у€笺€備娇鐢╬romise寮傛鍥炶皟銆?
     *
     * @returns { Promise<EditorAttribute> } Promise瀵硅薄锛岃繑鍥炵紪杈戞灞炴€у€笺€?
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 9 dynamic
     */
    getEditorAttribute(): Promise<EditorAttribute>;

    /**
     * 鑾峰彇缂栬緫妗嗗睘鎬у€笺€備娇鐢╬romise寮傛鍥炶皟銆?
     *
     * @returns { Promise<EditorAttribute | null> } Promise瀵硅薄锛岃繑鍥炵紪杈戞灞炴€у€笺€?
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    getEditorAttribute(): Promise<EditorAttribute | null>;

    /**
     * 鑾峰彇缂栬緫妗嗗睘鎬у€笺€?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 鍚屾鎺ュ彛闃诲涓荤嚎绋嬶紝瀹规槗褰卞搷UI浜や簰锛岄渶璋ㄦ厧浣跨敤銆傚缓璁紭鍏堜娇鐢ㄥ搴旂殑寮傛鎺ュ彛
     * <br> > [getEditorAttribute]{@link inputMethodEngine.InputClient.getEditorAttribute(callback: AsyncCallback<EditorAttribute>)}
     * <br> > 銆?
     *
     * @returns { EditorAttribute } 缂栬緫妗嗗睘鎬у璞°€?
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     */
    getEditorAttributeSync(): EditorAttribute;

    /**
     * 鑾峰彇缂栬緫妗嗗睘鎬у€笺€?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 鍚屾鎺ュ彛闃诲涓荤嚎绋嬶紝瀹规槗褰卞搷UI浜や簰锛岄渶璋ㄦ厧浣跨敤銆傚缓璁紭鍏堜娇鐢ㄥ搴旂殑寮傛鎺ュ彛
     * <br> > [getEditorAttribute]{@link inputMethodEngine.InputClient.getEditorAttribute(callback: AsyncCallback<EditorAttribute>)}
     * <br> > 銆?
     *
     * @returns { EditorAttribute | null } 缂栬緫妗嗗睘鎬у璞°€?
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    getEditorAttributeSync(): EditorAttribute | null;

    /**
     * 绉诲姩鍏夋爣銆備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br>浣跨敤鍦烘櫙锛氬疄鐜板厜鏍囩Щ鍔ㄥ埌鐗瑰畾浣嶇疆銆佸疄鐜颁笂涓嬪乏鍙崇Щ鍔ㄥ厜鏍囧姛鑳姐€佸疄鐜板揩閫熷畾浣嶃€佸疄鐜拌嚜瀹氫箟鍏夋爣鎺у埗绛夈€?
     * <br>
     * <br>浣跨敤鍚庢晥鏋滐細鎴愬姛鏃剁紪杈戞涓殑鍏夋爣鎸夋寚瀹氭柟鍚戠Щ鍔ㄤ竴姝ャ€俤irection鍙栧€硷紝1涓轰笂绉伙紝2涓轰笅绉伙紝3涓哄乏绉伙紝4涓哄彸绉汇€?
     *
     * @param { int } direction - 鍏夋爣绉诲姩鏂瑰悜銆?br/>- 褰撳€间负1鏃讹紝琛ㄧず鍚戜笂銆?br/>- 褰撳€间负2鏃讹紝琛ㄧず鍚戜笅銆?br/>- 褰撳€间负3鏃讹紝琛ㄧず鍚戝乏銆?br/>- 褰撳€间负4鏃讹紝琛ㄧず鍚戝彸銆備笉鑳藉皬浜?銆?
     * @param { AsyncCallback<void> } callback - 鍥炶皟鍑芥暟銆傚綋鍏夋爣绉诲姩鎴愬姛锛宔rr涓簎ndefined锛屽惁鍒欎负閿欒瀵硅薄銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types; 3.Parameter verification failed.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 9 dynamic
     * @since 23 static
     */
    moveCursor(direction: int, callback: AsyncCallback<void>): void;

    /**
     * 绉诲姩鍏夋爣銆備娇鐢╬romise寮傛鍥炶皟銆?
     *
     * @param { int } direction - 鍏夋爣绉诲姩鏂瑰悜銆?br/>- 褰撳€间负1鏃讹紝琛ㄧず鍚戜笂銆?br/>- 褰撳€间负2鏃讹紝琛ㄧず鍚戜笅銆?br/>- 褰撳€间负3鏃讹紝琛ㄧず鍚戝乏銆?br/>- 褰撳€间负4鏃讹紝琛ㄧず鍚戝彸銆備笉鑳藉皬浜?銆?
     * @returns { Promise<void> } Promise瀵硅薄锛屾棤杩斿洖缁撴灉銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types; 3.Parameter verification failed.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 9 dynamic
     * @since 23 static
     */
    moveCursor(direction: int): Promise<void>;

    /**
     * 绉诲姩鍏夋爣銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 鍚屾鎺ュ彛闃诲涓荤嚎绋嬶紝瀹规槗褰卞搷UI浜や簰锛岄渶璋ㄦ厧浣跨敤銆傚缓璁紭鍏堜娇鐢ㄥ搴旂殑寮傛鎺ュ彛
     * <br> > [moveCursor]{@link inputMethodEngine.InputClient.moveCursor(direction: int, callback: AsyncCallback<void>)}銆?
     *
     * @param { int } direction - 鍏夋爣绉诲姩鏂瑰悜銆?br/>- 褰撳€间负1鏃讹紝琛ㄧず鍚戜笂銆?br/>- 褰撳€间负2鏃讹紝琛ㄧず鍚戜笅銆?br/>- 褰撳€间负3鏃讹紝琛ㄧず鍚戝乏銆?br/>- 褰撳€间负4鏃讹紝琛ㄧず鍚戝彸銆備笉鑳藉皬浜?銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types; 3.Parameter verification failed.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    moveCursorSync(direction: int): void;

    /**
     * 鏍规嵁绱㈠紩鑼冨洿閫変腑鏂囨湰銆備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { Range } range - 閫変腑鏂囨湰鐨勮寖鍥淬€?
     * @param { AsyncCallback<void> } callback - 鍥炶皟鍑芥暟銆傚綋鎴愬姛鍙戦€侀€変腑浜嬩欢鍚庯紝err涓簎ndefined锛屽惁鍒欎负閿欒瀵硅薄銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types; 3.Parameter verification failed.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    selectByRange(range: Range, callback: AsyncCallback<void>): void;

    /**
     * 鏍规嵁绱㈠紩鑼冨洿閫変腑鏂囨湰銆備娇鐢╬romise寮傛鍥炶皟銆?
     *
     * @param { Range } range - 閫変腑鏂囨湰鐨勮寖鍥淬€?
     * @returns { Promise<void> } Promise瀵硅薄锛屾棤杩斿洖缁撴灉銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types; 3.Parameter verification failed.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    selectByRange(range: Range): Promise<void>;

    /**
     * 鏍规嵁绱㈠紩鑼冨洿閫変腑鏂囨湰銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 鍚屾鎺ュ彛闃诲涓荤嚎绋嬶紝瀹规槗褰卞搷UI浜や簰锛岄渶璋ㄦ厧浣跨敤銆傚缓璁紭鍏堜娇鐢ㄥ搴旂殑寮傛鎺ュ彛
     * <br> > [selectByRange]{@link inputMethodEngine.InputClient.selectByRange(range: Range, callback: AsyncCallback<void>)}
     * <br> > 銆?
     *
     * @param { Range } range - 閫変腑鏂囨湰鐨勮寖鍥淬€?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types; 3.Parameter verification failed.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    selectByRangeSync(range: Range): void;

    /**
     * 鏍规嵁鍏夋爣绉诲姩鏂瑰悜閫変腑鏂囨湰銆備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { Movement } movement - 閫変腑鏃跺厜鏍囩Щ鍔ㄧ殑鏂瑰悜銆?
     * @param { AsyncCallback<void> } callback - 鍥炶皟鍑芥暟銆傚綋鎴愬姛鍙戦€侀€変腑浜嬩欢鍚庯紝err涓簎ndefined锛屽惁鍒欎负閿欒瀵硅薄銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types; 3.Parameter verification failed.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    selectByMovement(movement: Movement, callback: AsyncCallback<void>): void;

    /**
     * 鏍规嵁鍏夋爣绉诲姩鏂瑰悜閫変腑鏂囨湰銆備娇鐢╬romise寮傛鍥炶皟銆?
     *
     * @param { Movement } movement - 閫変腑鏃跺厜鏍囩Щ鍔ㄧ殑鏂瑰悜銆?
     * @returns { Promise<void> } Promise瀵硅薄锛屾棤杩斿洖缁撴灉銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types; 3.Parameter verification failed.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    selectByMovement(movement: Movement): Promise<void>;

    /**
     * 鏍规嵁鍏夋爣绉诲姩鏂瑰悜閫変腑鏂囨湰銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 鍚屾鎺ュ彛闃诲涓荤嚎绋嬶紝瀹规槗褰卞搷UI浜や簰锛岄渶璋ㄦ厧浣跨敤銆傚缓璁紭鍏堜娇鐢ㄥ搴旂殑寮傛鎺ュ彛
     * <br> > [selectByMovement]{@link inputMethodEngine.InputClient.selectByMovement(movement: Movement)}銆?
     *
     * @param { Movement } movement - 閫変腑鏃跺厜鏍囩Щ鍔ㄧ殑鏂瑰悜銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    selectByMovementSync(movement: Movement): void;

    /**
     * 鑾峰彇鍏夋爣鎵€鍦ㄥ鐨勬枃鏈储寮曘€備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { AsyncCallback<int> } callback - 鍥炶皟鍑芥暟銆傚綋鏂囨湰绱㈠紩鑾峰彇鎴愬姛锛宔rr涓簎ndefined锛宨ndex涓哄厜鏍囨墍鍦ㄥ鐨勬枃鏈储寮曪紱鍚﹀垯err涓洪敊璇璞★紝index涓?
     *     undefined銆?
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800006 - input method controller error. Possible cause:
     *     create InputMethodController object failed.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    getTextIndexAtCursor(callback: AsyncCallback<int>): void;

    /**
     * 鑾峰彇鍏夋爣鎵€鍦ㄥ鐨勬枃鏈储寮曘€備娇鐢╬romise寮傛鍥炶皟銆?
     *
     * @returns { Promise<int> } Promise瀵硅薄锛岃繑鍥炲厜鏍囨墍鍦ㄥ鐨勬枃鏈储寮曘€?
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800006 - input method controller error. Possible cause:
     *     create InputMethodController object failed.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    getTextIndexAtCursor(): Promise<int>;

    /**
     * 鑾峰彇鍏夋爣鎵€鍦ㄥ鐨勬枃鏈储寮曘€?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 鍚屾鎺ュ彛闃诲涓荤嚎绋嬶紝瀹规槗褰卞搷UI浜や簰锛岄渶璋ㄦ厧浣跨敤銆傚缓璁紭鍏堜娇鐢ㄥ搴旂殑寮傛鎺ュ彛
     * <br> > [getTextIndexAtCursor]{@link inputMethodEngine.InputClient.getTextIndexAtCursor(callback: AsyncCallback<int>)}銆?
     *
     * @returns { int } 杩斿洖鍏夋爣鎵€鍦ㄥ鐨勬枃鏈储寮曘€?
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800006 - input method controller error. Possible cause:
     *     create InputMethodController object failed.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    getTextIndexAtCursorSync(): int;

    /**
     * 鍙戦€佹墿灞曠紪杈戞搷浣溿€備娇鐢╟allback寮傛鍥炶皟銆?
     *  <br>
     * <br>浣跨敤鍦烘櫙锛氳緭鍏ユ硶搴旂敤闇€瑕佽Е鍙戠紪杈戞鐨勬墿灞曠紪杈戝姛鑳姐€備緥濡傦細鐢ㄦ埛鐐瑰嚮閿洏涓婄殑鍓垏鎸夐挳鏃跺彂閫丆UT鎿嶄綔锛涚敤鎴风偣鍑诲鍒舵寜閽椂鍙戦€丆OPY鎿嶄綔锛涚敤鎴风偣鍑荤矘璐存寜閽椂鍙戦€丳ASTE鎿嶄綔锛涚敤鎴风偣鍑诲叏閫夋寜閽椂鍙戦€丼ELECT_ALL鎿嶄綔锛涜嚜瀹氫箟
     * <br>
     * <br>宸ュ叿鏍忎腑闆嗘垚缂栬緫蹇嵎鎿嶄綔銆?
     * <br>
     * <br> > **璇存槑**
     * <br> >
     * <br> > 杈撳叆娉曞簲鐢ㄨ皟鐢ㄨ鎺ュ彛鍚戠紪杈戞鍙戦€佹墿灞曠紪杈戞搷浣滐紝缂栬緫妗嗙洃鍚浉搴斾簨浠?
     * <br> > [on('handleExtendAction')]{@link @ohos.inputMethod:inputMethod.InputMethodController.on(type: 'handleExtendAction', callback: (action: ExtendAction) => void)}
     * <br> > 锛屼粠鑰岃繘涓€姝ュ仛鍑哄鐞嗐€?
     * <br> >
     * <br> > 缂栬緫妗嗗搷搴擺ExtendAction]{@link inputMethodEngine.ExtendAction}鐨凱ASTE鍛戒护鏃讹紝闇€瑕佺紪杈戞搴旂敤鐢宠
     * <br> > [ohos.permission.READ_PASTEBOARD](docroot://security/AccessToken/restricted-permissions.md#ohospermissionread_pasteboard)
     * <br> > 鏉冮檺銆?
     *
     * @param { ExtendAction } action - 瑕佸彂閫佺殑鎵╁睍鎿嶄綔銆?
     * @param { AsyncCallback<void> } callback - 鍥炶皟鍑芥暟銆傚彂閫佹垚鍔燂紝err涓簎ndefined锛屽惁鍒欎负閿欒瀵硅薄銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800006 - input method controller error. Possible cause:
     *     create InputMethodController object failed.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    sendExtendAction(action: ExtendAction, callback: AsyncCallback<void>): void;

    /**
     * 鍙戦€佹墿灞曠紪杈戞搷浣溿€備娇鐢╬romise寮傛鍥炶皟銆?
     * <br>
     * <br> > **璇存槑**
     * <br> >
     * <br> > 杈撳叆娉曞簲鐢ㄨ皟鐢ㄨ鎺ュ彛鍚戠紪杈戞鍙戦€佹墿灞曠紪杈戞搷浣滐紝缂栬緫妗嗙洃鍚浉搴斾簨浠?
     * <br> > [on('handleExtendAction')]{@link @ohos.inputMethod:inputMethod.InputMethodController.on(type: 'handleExtendAction', callback: (action: ExtendAction) => void)}
     * <br> > 锛屼粠鑰岃繘涓€姝ュ仛鍑哄鐞嗐€?
     * <br> >
     * <br> > 缂栬緫妗嗗搷搴擺ExtendAction]{@link inputMethodEngine.ExtendAction}鐨凱ASTE鍛戒护鏃讹紝闇€瑕佺紪杈戞搴旂敤鐢宠
     * <br> > [ohos.permission.READ_PASTEBOARD](docroot://security/AccessToken/restricted-permissions.md#ohospermissionread_pasteboard)
     * <br> > 鏉冮檺銆?
     *
     * @param { ExtendAction } action - 瑕佸彂閫佺殑鎵╁睍鎿嶄綔銆?
     * @returns { Promise<void> } Promise瀵硅薄锛屾棤杩斿洖缁撴灉銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800006 - input method controller error. Possible cause:
     *     create InputMethodController object failed.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    sendExtendAction(action: ExtendAction): Promise<void>;

    /**
     * 鍙戦€佺鏈夋暟鎹嚦闇€瑕佷笌杈撳叆娉曞簲鐢ㄩ€氫俊鐨勭郴缁熷叾浠栭儴鍒嗐€備娇鐢╬romise寮傛鍥炶皟銆?
     * <br>
     * <br> > **璇存槑:**
     * <br> >
     * <br> > - 绉佹湁鏁版嵁閫氶亾鏄郴缁熼缃緭鍏ユ硶搴旂敤涓庣郴缁熺壒瀹氱粍浠讹紙濡傛枃鏈銆佹闈㈠簲鐢ㄧ瓑锛夌殑閫氫俊鏈哄埗锛屽父鐢ㄤ簬璁惧绾у巶鍟嗗湪鐗瑰畾璁惧涓婂疄鐜拌嚜瀹氫箟鐨勮緭鍏ユ硶鍔熻兘銆?
     * <br> >
     * <br> > - 绉佹湁鏁版嵁瑙勬牸闄愬埗锛氭€诲ぇ灏?2KB锛屾暟閲忛檺鍒?鏉°€?
     * <br> >
     * <br> > - 绉佹湁鏁版嵁榛樿鍙戦€佺粰鏂囨湰妗嗭紝濡傛灉闇€瑕佸彂閫佺粰妗岄潰搴旂敤锛岃鍦ㄧ鏈夋暟鎹腑鎼哄甫涓€鏉{'sys_cmd':1}`鏁版嵁銆?
     *
     * @param { Record<string, CommandDataType> } commandData - 绉佹湁鏁版嵁銆?
     * @returns { Promise<void> } Promise瀵硅薄锛屾棤杩斿洖缁撴灉銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types; 3.Parameter verification failed.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800010 - not the preconfigured default input method.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 12 dynamic
     * @since 23 static
     */
    sendPrivateCommand(commandData: Record<string, CommandDataType>): Promise<void>;

    /**
     * 鑾峰彇褰撳墠鎷夎捣杈撳叆娉曠殑杈撳叆妗嗘墍鍦ㄥ簲鐢ㄧ獥鍙ｄ俊鎭€備娇鐢╬romise寮傛鍥炶皟銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 鏈帴鍙ｄ粎閫傜敤浜庨€傞厤浣跨敤[Panel]{@link inputMethodEngine.Panel}浣滀负杞敭鐩樼獥鍙ｇ殑杈撳叆娉曞簲鐢ㄣ€?
     *
     * @returns { Promise<WindowInfo> } Promise瀵硅薄锛岃繑鍥炴媺璧疯緭鍏ユ硶鐨勮緭鍏ユ鎵€鍦ㄥ簲鐢ㄧ獥鍙ｄ俊鎭€?
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800012 - the input method panel does not exist.
     * @throws { BusinessError } 12800013 - window manager service error.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 12 dynamic
     */
    getCallingWindowInfo(): Promise<WindowInfo>;

    /**
     * 鑾峰彇褰撳墠鎷夎捣杈撳叆娉曠殑杈撳叆妗嗘墍鍦ㄥ簲鐢ㄧ獥鍙ｄ俊鎭€備娇鐢╬romise寮傛鍥炶皟銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 鏈帴鍙ｄ粎閫傜敤浜庨€傞厤浣跨敤[Panel]{@link inputMethodEngine.Panel}浣滀负杞敭鐩樼獥鍙ｇ殑杈撳叆娉曞簲鐢ㄣ€?
     *
     * @returns { Promise<WindowInfo | null> } Promise瀵硅薄锛岃繑鍥炴媺璧疯緭鍏ユ硶鐨勮緭鍏ユ鎵€鍦ㄥ簲鐢ㄧ獥鍙ｄ俊鎭€?
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800012 - the input method panel does not exist.
     * @throws { BusinessError } 12800013 - window manager service error.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    getCallingWindowInfo(): Promise<WindowInfo | null>;

    /**
     * 璁剧疆棰勪笂灞忔枃鏈€備娇鐢╬romise寮傛鍥炶皟銆?
     *
     * @param { string } text - 棰勪笂灞忕殑鏂囨湰銆?
     * @param { Range } range - 鏇挎崲鐨勬枃鏈寖鍥淬€?br/>- 褰撳€间负{ start: -1, end: -1 }鏃讹紝榛樿灏嗗弬鏁皌ext鏇挎崲褰撳墠棰勪笂灞忓尯鍩熷叏閮ㄦ枃鏈€?br/>- 褰搒tart绛変簬end锛岄粯璁ゅ皢鍙?
     *     鏁皌ext鎻掑叆start瀵瑰簲鐨勫厜鏍囦綅缃€?br/>- 褰搒tart涓嶇瓑浜巈nd锛屽皢鍙傛暟text鏇挎崲range瀵瑰簲鍖哄煙鐨勬枃鏈€?br/>- 褰搒tart涓巈nd涓哄叾浠栧惈鏈夎礋鏁板€肩殑缁勫悎锛屾寜鐓у弬鏁伴敊璇繑鍥炪€?br/>- 褰撹緭
     *     鍏ユ宸叉湁棰勪笂灞忔枃鏈紝鍙傛暟range涓嶅緱瓒呰繃棰勪笂灞忔枃鏈寖鍥达紝鍚﹀垯鎸夌収鍙傛暟閿欒杩斿洖銆?br/>- 褰撹緭鍏ユ鏃犻涓婂睆鏂囨湰锛屽弬鏁皉ange涓嶅緱瓒呰繃杈撳叆妗嗘枃鏈寖鍥达紝鍚﹀垯鎸夌収鍙傛暟閿欒杩斿洖銆?
     * @returns { Promise<void> } Promise瀵硅薄锛屾棤杩斿洖缁撴灉銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types; 3.Parameter verification failed.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800011 - text preview not supported.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 12 dynamic
     * @since 23 static
     */
    setPreviewText(text: string, range: Range): Promise<void>;

    /**
     * 璁剧疆棰勪笂灞忔枃鏈€?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 鍚屾鎺ュ彛闃诲涓荤嚎绋嬶紝瀹规槗褰卞搷UI浜や簰锛岄渶璋ㄦ厧浣跨敤銆傚缓璁紭鍏堜娇鐢ㄥ搴旂殑寮傛鎺ュ彛[setPreviewText]{@link inputMethodEngine.InputClient.setPreviewText}銆?
     *
     * @param { string } text - 棰勪笂灞忕殑鏂囨湰銆?
     * @param { Range } range - 鏇挎崲鐨勬枃鏈寖鍥淬€?br/>- 褰撳€间负{ start: -1, end: -1 }鏃讹紝榛樿灏嗗弬鏁皌ext鏇挎崲褰撳墠棰勪笂灞忓尯鍩熷叏閮ㄦ枃鏈€?br/>- 褰搒tart绛変簬end锛岄粯璁ゅ皢鍙?
     *     鏁皌ext鎻掑叆start瀵瑰簲鐨勫厜鏍囦綅缃€?br/>- 褰搒tart涓嶇瓑浜巈nd锛屽皢鍙傛暟text鏇挎崲range瀵瑰簲鍖哄煙鐨勬枃鏈€?br/>- 褰搒tart涓巈nd涓哄叾浠栧惈鏈夎礋鏁板€肩殑缁勫悎锛屾寜鐓у弬鏁伴敊璇繑鍥炪€?br/>- 褰撹緭
     *     鍏ユ宸叉湁棰勪笂灞忔枃鏈紝鍙傛暟range涓嶅緱瓒呰繃棰勪笂灞忔枃鏈寖鍥达紝鍚﹀垯鎸夌収鍙傛暟閿欒杩斿洖銆?br/>- 褰撹緭鍏ユ鏃犻涓婂睆鏂囨湰锛屽弬鏁皉ange涓嶅緱瓒呰繃杈撳叆妗嗘枃鏈寖鍥达紝鍚﹀垯鎸夌収鍙傛暟閿欒杩斿洖銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types; 3.Parameter verification failed.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800011 - text preview not supported.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 12 dynamic
     * @since 23 static
     */
    setPreviewTextSync(text: string, range: Range): void;

    /**
     * 璁剧疆甯︽牱寮忕殑棰勪笂灞忔枃鏈€備娇鐢╬romise寮傛鍥炶皟銆?
     *
     * @param { string } text - 棰勪笂灞忔枃鏈€?
     * @param { Range } range - 棰勪笂灞忔枃鏈寖鍥淬€?
     * @param { PreviewTextStyle } style - 棰勪笂灞忔枃鏈殑鏍峰紡銆?
     * @returns { Promise<void> } Promise瀵硅薄锛屾棤杩斿洖缁撴灉銆?
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     * 1.the edit box is not focused. 2.no edit box is bound to current input method application.
     * 3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800011 - text preview not supported.
     * @throws { BusinessError } 12800016 - 杈撳叆娉曞鎴风涓嶅彲缂栬緫銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    setPreviewTextWithStyle(text: string, range: Range, style: PreviewTextStyle): Promise<void>;

    /**
     * 璁剧疆甯︽牱寮忕殑棰勪笂灞忔枃鏈€?
     *
     * @param { string } text - 棰勪笂灞忔枃鏈€?
     * @param { Range } range - 棰勪笂灞忔枃鏈寖鍥淬€?
     * @param { PreviewTextStyle } style - 棰勪笂灞忔枃鏈殑鏍峰紡銆?
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     * 1.the edit box is not focused. 2.no edit box is bound to current input method application.
     * 3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800011 - text preview not supported.
     * @throws { BusinessError } 12800016 - 杈撳叆娉曞鎴风涓嶅彲缂栬緫銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    setPreviewTextWithStyleSync(text: string, range: Range, style: PreviewTextStyle): void;

    /**
     * 缁撴潫棰勪笂灞忋€備娇鐢╬romise寮傛鍥炶皟銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 鑻ュ綋鍓嶈緭鍏ユ宸叉湁棰勪笂灞忕姸鎬佹枃鏈紝璋冪敤姝ゆ帴鍙ｅ悗锛岄涓婂睆鍐呭灏嗚绯荤粺姝ｅ紡涓婂睆銆?
     *
     * @returns { Promise<void> } Promise瀵硅薄锛屾棤杩斿洖缁撴灉銆?
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800011 - text preview not supported.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 12 dynamic
     * @since 23 static
     */
    finishTextPreview(): Promise<void>;

    /**
     * 缁撴潫棰勪笂灞忋€?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 鍚屾鎺ュ彛闃诲涓荤嚎绋嬶紝瀹规槗褰卞搷UI浜や簰锛岄渶璋ㄦ厧浣跨敤銆傚缓璁紭鍏堜娇鐢ㄥ搴旂殑寮傛鎺ュ彛
     * <br> > [finishTextPreview]{@link inputMethodEngine.InputClient.finishTextPreview}銆?
     * <br> >
     * <br> > 鑻ュ綋鍓嶈緭鍏ユ宸叉湁棰勪笂灞忕姸鎬佹枃鏈紝璋冪敤姝ゆ帴鍙ｅ悗锛岄涓婂睆鍐呭灏嗚绯荤粺姝ｅ紡涓婂睆銆?
     *
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800011 - text preview not supported.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 12 dynamic
     * @since 23 static
     */
    finishTextPreviewSync(): void;

    /**
     * 鍙戦€佽嚜瀹氫箟閫氫俊鑷冲凡缁戝畾褰撳墠杈撳叆娉曞簲鐢ㄧ殑缂栬緫妗嗗簲鐢ㄣ€備娇鐢≒romise寮傛鍥炶皟銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 璇ユ帴鍙ｉ渶瑕佺紪杈戞涓庤緭鍏ユ硶缁戝畾骞惰繘鍏ョ紪杈戠姸鎬侊紝涓旇緭鍏ユ硶搴旂敤澶勪簬瀹屾暣浣撻獙妯″紡鏃舵墠鑳借皟鐢ㄣ€?
     * <br> >
     * <br> > msgId鏈€澶ч檺鍒?56B锛宮sgParam鏈€澶ч檺鍒?28KB銆?
     *
     * 鍦ˋrkTS鍔ㄦ€佽皟鐢ㄤ腑锛屾搷浣滈槦鍒楀凡婊℃垨鎺掗槦绛夊緟瓒呮椂鏃讹紝灏嗕腑姝㈡湰娆℃秷鎭彂閫侊紝骞堕€氳繃Promise鎷掔粷杩斿洖BusinessError 12800003銆?
     * 璇风瓑寰呮搷浣滃畬鎴愬悗鍐嶅彂璧峰叾浠栬姹傘€?
     * 寮傛浠诲姟鍒涘缓澶辫触鎴栨鏋舵姤鍛婄殑浠诲姟鎻愪氦澶辫触浣跨敤BusinessError 12800008锛涘彇娑堟搷浣滄椂锛岃嫢娌℃湁璇ユ搷浣滅殑涓撶敤閿欒鐮侊紝涔熶娇鐢ㄦ閿欒鐮併€?
     * 濡傛灉鏃犳硶鍑嗗寮傛杈撳叆鎴栫粨鏋滆繑鍥為€氶亾锛屼笖褰撳墠娌℃湁寰呭鐞嗙殑寮傚父锛屽垯鍚屾鎶涘嚭BusinessError 12800008銆?
     *
     * @param { string } msgId - 闇€瑕佸彂閫佽嚦宸茬粦瀹氬綋鍓嶈緭鍏ユ硶搴旂敤鐨勭紪杈戞搴旂敤鐨勮嚜瀹氫箟鏁版嵁鐨勬爣璇嗙銆傛渶澶ч暱搴?56瀛楄妭銆傝秴鍑鸿寖鍥存椂杩斿洖閿欒鐮?01銆?
     * @param { ArrayBuffer } [msgParam] - 闇€瑕佸彂閫佽嚦宸茬粦瀹氬綋鍓嶈緭鍏ユ硶搴旂敤鐨勭紪杈戞搴旂敤鐨勮嚜瀹氫箟鏁版嵁鐨勬秷鎭綋銆傛渶澶уぇ灏?28KB銆傝秴鍑鸿寖鍥存椂杩斿洖閿欒鐮?01銆?
     * @returns { Promise<void> } Promise瀵硅薄锛屾棤杩斿洖缁撴灉銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1. Incorrect parameter types. 2. Incorrect parameter length.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to current input method application.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800008 - input method manager service error. Possible cause:
     * a system error, such as null pointer, IPC exception.
     * @throws { BusinessError } 12800009 - input method client detached.
     * @throws { BusinessError } 12800014 - the input method is in basic mode.
     * @throws { BusinessError } 12800015 - the other side does not accept the request.
     * @throws { BusinessError } 12800016 - input method client is not editable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 15 dynamic
     * @since 23 static
     */
    sendMessage(msgId: string, msgParam?: ArrayBuffer): Promise<void>;

    /**
     * 娉ㄥ唽鎴栧彇娑堟敞鍐孧essagehandler銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > [MessageHandler]{@link inputMethodEngine.MessageHandler}瀵硅薄鍏ㄥ眬鍞竴锛屽娆℃敞鍐屼粎淇濈暀鏈€鍚庝竴娆℃敞鍐岀殑瀵硅薄鍙婃湁鏁堟€э紝骞惰Е鍙戜笂涓€涓凡娉ㄥ唽瀵硅薄鐨?
     * <br> > [onTerminated]{@link inputMethodEngine.MessageHandler.onTerminated()}鍥炶皟鍑芥暟銆?
     * <br> >
     * <br> > 鏈～鍐欏弬鏁帮紝鍒欏彇娑堝叏灞€宸叉敞鍐岀殑[MessageHandler]{@link inputMethodEngine.MessageHandler}锛屽苟浼氳Е鍙戣鍙栨秷娉ㄥ唽瀵硅薄涓?
     * <br> > [onTerminated]{@link inputMethodEngine.MessageHandler.onTerminated()}鍥炶皟鍑芥暟銆?
     *
     * @param { MessageHandler } [msgHandler] - 璇ュ璞″皢閫氳繃
     *     [onMessage]{@link inputMethodEngine.MessageHandler.onMessage(msgId: string, msgParam?: ArrayBuffer)}鎺ユ敹鏉ヨ嚜宸茬粦瀹氬綋鍓?
     *     杈撳叆娉曞簲鐢ㄧ殑缂栬緫妗嗗簲鐢ㄦ墍鍙戦€佺殑鑷畾涔夐€氫俊鏁版嵁锛屽苟閫氳繃[onTerminated]{@link inputMethodEngine.MessageHandler.onTerminated()}鎺ユ敹缁堟姝ゅ璞¤闃呯殑娑堟伅銆?
     *     <br>鑻ヤ笉濉啓姝ゅ弬鏁帮紝鍒欏彇娑堝叏灞€宸叉敞鍐岀殑[MessageHandler]{@link inputMethodEngine.MessageHandler}瀵硅薄锛屽悓鏃惰Е鍙戝叾
     *     [onTerminated]{@link inputMethodEngine.MessageHandler.onTerminated()}鍥炶皟鍑芥暟銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes: 1. Incorrect parameter types.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 15 dynamic
     * @since 23 static
     */
    recvMessage(msgHandler?: MessageHandler): void;
    /**
     * 鑾峰彇缁戝畾杈撳叆娉曟椂鐨勯檮鍔犻€夐」銆?
     *
     * @returns { AttachOptions } 杩斿洖缁戝畾杈撳叆娉曟椂鐨勯檮鍔犻€夐」鍐呭銆?
     * @throws { BusinessError } 801 - Capability not supported. Possible causes: 1. The hardware does not support the capability;
     * 2. The chip does not support the capability; 3. A dependent service feature is not supported. [since 19 - 19]
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 19 dynamic
     */
    getAttachOptions(): AttachOptions;

    /**
     * 鑾峰彇缁戝畾杈撳叆娉曟椂鐨勯檮鍔犻€夐」銆?
     *
     * @returns { AttachOptions | null } 杩斿洖缁戝畾杈撳叆娉曟椂鐨勯檮鍔犻€夐」鍐呭銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    getAttachOptions(): AttachOptions | null;

    /**
     * 璁㈤槄缁戝畾杈撳叆娉曟椂鐨勯檮鍔犻€夐」鍙樻洿浜嬩欢銆備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { 'attachOptionsDidChange' } type - 缁戝畾杈撳叆娉曟椂鐨勯檮鍔犻€夐」鍙樻洿浜嬩欢锛屽浐瀹氬彇鍊间负'attachOptionsDidChange'銆?
     * @param { Callback<AttachOptions> } callback - 鍥炶皟鍑芥暟锛岃繑鍥炵粦瀹氳緭鍏ユ硶鏃剁殑闄勫姞閫夐」銆?
     * @throws { BusinessError } 801 - Capability not supported. Possible causes: 1. The hardware does not support the capability;
     * 2. The chip does not support the capability; 3. A dependent service feature is not supported. [since 19 - 19]
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 19 dynamic
     */
    on(type: 'attachOptionsDidChange', callback: Callback<AttachOptions>): void;
    /**
     * 鍙栨秷璁㈤槄缁戝畾杈撳叆娉曟椂鐨勯檮鍔犻€夐」鍙樻洿浜嬩欢銆備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { 'attachOptionsDidChange' } type - 缁戝畾杈撳叆娉曟椂鐨勯檮鍔犻€夐」鍙樻洿浜嬩欢锛屽浐瀹氬彇鍊间负'attachOptionsDidChange'銆?
     * @param { Callback<AttachOptions> } [callback] - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝榛樿鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 19 dynamic
     */
    off(type: 'attachOptionsDidChange', callback?: Callback<AttachOptions>): void;

    /**
     * 璁㈤槄缁戝畾杈撳叆娉曟椂鐨勯檮鍔犻€夐」鍙樻洿浜嬩欢銆備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { Callback<AttachOptions> } callback - 鍥炶皟鍑芥暟锛岃繑鍥炵粦瀹氳緭鍏ユ硶鏃剁殑闄勫姞閫夐」銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    onAttachOptionsDidChange(callback: Callback<AttachOptions>): void;
    /**
     * 鍙栨秷璁㈤槄闄勫姞閫夐」鍙樻洿锛坅ttachOptionsDidChange锛変簨浠讹紝鍋滄鐩戝惉杈撳叆娉曢檮鍔犻厤缃」鐨勫彉鏇村姩浣溿€?
     *
     * @param { Callback<AttachOptions> } [callback] - 鍙€夊弬鏁帮紝闇€鍙栨秷鐨勭洰鏍囧洖璋冨嚱鏁帮細浼犲叆鎸囧畾鍥炶皟鍑芥暟瀹炰緥鏃讹紝浠呭彇娑堣鍥炶皟鐨勮闃咃紱涓嶄紶鍏ユ椂锛屽彇娑堟墍鏈?
     *     attachOptionsDidChange浜嬩欢鐨勮闃呫€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    offAttachOptionsDidChange(callback?: Callback<AttachOptions>): void;

    /**
     * 鑾峰彇鍏夋爣鍓嶆寚瀹氶暱搴︾殑瀵屾枃鏈€傝鎺ュ彛浣跨敤promise杩斿洖缁撴灉銆?
     * <br>
     * <br> > **娉ㄦ剰**
     * <br>
     * <br> >濡傛灉杈撳叆娉曞簲鐢ㄥ綋鍓嶇粦瀹氱殑缂栬緫妗嗘槸ArkUI瀵屾枃鏈粍浠讹紝鍒欏瘜鏂囨湰杩斿洖鍐呭銆傚鏋滅粦瀹氱殑缁勪欢涓嶆槸ArkUI瀵屾枃鏈粍浠讹紝鍒欎細妗ユ帴鍒版枃鏈疄鐜般€?
     * <br>
     * <br> >鏈€澶у彲鑾峰彇鐨勫瘜鏂囨湰鎬婚暱搴︿负128KB锛岃秴杩囪繖涓檺鍒跺皢璇锋眰澶辫触銆?
     *
     * @param { int } length - 鏂囨湰闀垮害锛屼笉鑳藉皬浜?銆?
     *     <br>鍙栧€煎簲涓篬0,4096]鍐呯殑鏁存暟銆?
     * @returns { Promise<InputMethodRichText> } Promise鐢ㄤ簬杩斿洖鎸囧畾闀垮害鐨勫厜鏍囧墠瀵屾枃鏈€?
     * @throws { BusinessError } 12800003 - 杈撳叆娉曞鎴风閿欒銆傚彲鑳藉師鍥狅細
     *     1.缂栬緫妗嗘病鏈夌劍鐐广€?.褰撳墠杈撳叆娉曞簲鐢ㄦ病鏈夌粦瀹氱紪杈戞銆?
     *     3.ipc鐢变簬浼犺緭鏁版嵁閲忚繃澶ф垨鍏朵粬鍘熷洜瀵艰嚧澶辫触銆?
     * @throws { BusinessError } 12800016 - 杈撳叆娉曞鎴风涓嶅彲缂栬緫銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    getLeftRichText(length: int): Promise<InputMethodRichText>;

    /**
     * 鑾峰彇鍏夋爣鍓嶆寚瀹氶暱搴︾殑瀵屾枃鏈€?
     * <br>
     * <br> > **娉ㄦ剰**
     * <br>
     * <br> >濡傛灉杈撳叆娉曞簲鐢ㄥ綋鍓嶇粦瀹氱殑缂栬緫妗嗘槸ArkUI瀵屾枃鏈粍浠讹紝鍒欏瘜鏂囨湰杩斿洖鍐呭銆傚鏋滅粦瀹氱殑缁勪欢涓嶆槸ArkUI瀵屾枃鏈粍浠讹紝鍒欎細妗ユ帴鍒版枃鏈疄鐜般€?
     * <br>
     * <br> >鏈€澶у彲鑾峰彇鐨勫瘜鏂囨湰鎬婚暱搴︿负128KB锛岃秴杩囪繖涓檺鍒跺皢璇锋眰澶辫触銆?
     *
     * @param { int } length - 鏂囨湰闀垮害锛屼笉鑳藉皬浜?銆?
     *     <br>鍙栧€煎簲涓篬0,4096]鍐呯殑鏁存暟銆?
     * @returns { InputMethodRichText } 鍏夋爣鍓嶆寚瀹氶暱搴︾殑瀵屾枃鏈€?
     * @throws { BusinessError } 12800003 - 杈撳叆娉曞鎴风閿欒銆傚彲鑳藉師鍥狅細
     *     1.缂栬緫妗嗘病鏈夌劍鐐广€?.褰撳墠杈撳叆娉曞簲鐢ㄦ病鏈夌粦瀹氱紪杈戞銆?
     *     3.ipc鐢变簬浼犺緭鏁版嵁閲忚繃澶ф垨鍏朵粬鍘熷洜瀵艰嚧澶辫触銆?
     * @throws { BusinessError } 12800016 - 杈撳叆娉曞鎴风涓嶅彲缂栬緫銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    getLeftRichTextSync(length: int): InputMethodRichText;

    /**
     * 鑾峰彇鍏夋爣鍚庢寚瀹氶暱搴︾殑瀵屾枃鏈€傝鎺ュ彛浣跨敤promise杩斿洖缁撴灉銆?
     * <br>
     * <br> > **娉ㄦ剰**
     * <br>
     * <br> >濡傛灉杈撳叆娉曞簲鐢ㄥ綋鍓嶇粦瀹氱殑缂栬緫妗嗘槸ArkUI瀵屾枃鏈粍浠讹紝鍒欏瘜鏂囨湰杩斿洖鍐呭銆傚鏋滅粦瀹氱殑缁勪欢涓嶆槸ArkUI瀵屾枃鏈粍浠讹紝鍒欎細妗ユ帴鍒版枃鏈疄鐜般€?
     * <br>
     * <br> >鏈€澶у彲鑾峰彇鐨勫瘜鏂囨湰鎬婚暱搴︿负128KB锛岃秴杩囪繖涓檺鍒跺皢璇锋眰澶辫触銆?
     *
     * @param { int } length - 鏂囨湰闀垮害锛屼笉鑳藉皬浜?銆?
     *     <br>鍙栧€煎簲涓篬0,4096]鍐呯殑鏁存暟銆?
     * @returns { Promise<InputMethodRichText> } Promise鐢ㄤ簬杩斿洖鎸囧畾闀垮害鐨勫厜鏍囧悗瀵屾枃鏈€?
     * @throws { BusinessError } 12800003 - 杈撳叆娉曞鎴风閿欒銆傚彲鑳藉師鍥狅細
     *     1.缂栬緫妗嗘病鏈夌劍鐐广€?.褰撳墠杈撳叆娉曞簲鐢ㄦ病鏈夌粦瀹氱紪杈戞銆?
     *     3.ipc鐢变簬浼犺緭鏁版嵁閲忚繃澶ф垨鍏朵粬鍘熷洜瀵艰嚧澶辫触銆?
     * @throws { BusinessError } 12800016 - 杈撳叆娉曞鎴风涓嶅彲缂栬緫銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    getRightRichText(length: int): Promise<InputMethodRichText>;

    /**
     * 鑾峰彇鍏夋爣鍚庢寚瀹氶暱搴︾殑瀵屾枃鏈€?
     * <br>
     * <br> > **娉ㄦ剰**
     * <br>
     * <br> >濡傛灉杈撳叆娉曞簲鐢ㄥ綋鍓嶇粦瀹氱殑缂栬緫妗嗘槸ArkUI瀵屾枃鏈粍浠讹紝鍒欏瘜鏂囨湰杩斿洖鍐呭銆傚鏋滅粦瀹氱殑缁勪欢涓嶆槸ArkUI瀵屾枃鏈粍浠讹紝鍒欎細妗ユ帴鍒版枃鏈疄鐜般€?
     * <br>
     * <br> >鏈€澶у彲鑾峰彇鐨勫瘜鏂囨湰鎬婚暱搴︿负128KB锛岃秴杩囪繖涓檺鍒跺皢璇锋眰澶辫触銆?
     *
     * @param { int } length - 鏂囨湰闀垮害锛屼笉鑳藉皬浜?銆?
     *     <br>鍙栧€煎簲涓篬0,4096]鍐呯殑鏁存暟銆?
     * @returns { InputMethodRichText } 鍏夋爣鍚庢寚瀹氶暱搴︾殑瀵屾枃鏈€?
     * @throws { BusinessError } 12800003 - 杈撳叆娉曞鎴风閿欒銆傚彲鑳藉師鍥狅細
     *     1.缂栬緫妗嗘病鏈夌劍鐐广€?.褰撳墠杈撳叆娉曞簲鐢ㄦ病鏈夌粦瀹氱紪杈戞銆?
     *     3.ipc鐢变簬浼犺緭鏁版嵁閲忚繃澶ф垨鍏朵粬鍘熷洜瀵艰嚧澶辫触銆?
     * @throws { BusinessError } 12800016 - 杈撳叆娉曞鎴风涓嶅彲缂栬緫銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    getRightRichTextSync(length: int): InputMethodRichText;
  }

  /**
   * KeyboardDelegate鏄敭鐩樹簨浠剁洃鍚唬鐞嗗璞★紝鐢ㄤ簬杈撳叆娉曞簲鐢ㄧ洃鍚墿鐞嗛敭鐩樻寜閿簨浠跺拰缂栬緫妗嗘枃鏈?鍏夋爣/閫夊尯鍙樺寲浜嬩欢銆傝緭鍏ユ硶搴旂敤閫氳繃
   * [getKeyboardDelegate]{@link inputMethodEngine.getKeyboardDelegate}鑾峰彇璇ュ疄渚嬨€?
   * <br>鏍稿績鍔熻兘姒傝堪锛?
   * <br>
   * <br>- 鐗╃悊閿洏鎸夐敭浜嬩欢锛氶€氳繃on('keyDown'|'keyUp')璁㈤槄鐗╃悊鎸夐敭鐨勬寜涓?鎶捣浜嬩欢锛岄€氳繃on('keyEvent')璁㈤槄鏇村畬鏁寸殑鎸夐敭浜嬩欢锛堝惈缁勫悎閿俊鎭級銆俢allback杩斿洖true琛ㄧず鎸夐敭浜嬩欢琚秷璐癸紝杩斿洖false
   * 琛ㄧず涓嶆秷璐广€?
   * <br>- 鍏夋爣涓庨€夊尯鍙樺寲浜嬩欢锛氶€氳繃on('cursorContextChange')璁㈤槄鍏夋爣浣嶇疆鍙樺寲浜嬩欢锛岄€氳繃on('selectionChange')璁㈤槄鏂囨湰閫夊尯鍙樺寲浜嬩欢銆傝緭鍏ユ硶搴旂敤鍙牴鎹繖浜涗簨浠惰皟鏁村€欓€夎瘝浣嶇疆鎴栬緭鍏ョ瓥鐣ャ€?
   * <br>- 鏂囨湰鍙樺寲浜嬩欢锛氶€氳繃on('textChange')璁㈤槄缂栬緫妗嗘枃鏈唴瀹瑰彉鍖栦簨浠讹紝杈撳叆娉曞簲鐢ㄥ彲鎹鏇存柊鍊欓€夎瘝鎴栬緭鍏ュ缓璁€?
   * <br>- 缂栬緫妗嗗睘鎬у彉鍖栦簨浠讹細閫氳繃on('editorAttributeChanged')璁㈤槄缂栬緫妗嗗睘鎬у彉鍖栦簨浠讹紝杈撳叆娉曞簲鐢ㄥ彲鏍规嵁缂栬緫妗嗗睘鎬у彉鍖栧姩鎬佽皟鏁撮敭鐩樺竷灞€銆?
   * <br>
   * <br>浣跨敤鍦烘櫙锛?
   * <br>
   * <br>- 寮€鍙戠墿鐞嗛敭鐩樺揩鎹烽敭澶勭悊鍔熻兘鏃讹紝璁㈤槄on('keyDown'|'keyUp')鎴杘n('keyEvent')浜嬩欢鎷︽埅鐗瑰畾鎸夐敭銆?
   * <br>- 闇€瑕佹牴鎹紪杈戞瀹炴椂鐘舵€侊紙鍏夋爣銆侀€夊尯銆佹枃鏈€佸睘鎬э級璋冩暣杈撳叆娉曡涓烘椂锛岃闃呭搴旂殑on浜嬩欢銆?
   * <br>
   * <br>涓嬪垪API鍧囬渶浣跨敤[getKeyboardDelegate]{@link inputMethodEngine.getKeyboardDelegate}鑾峰彇鍒癒eyboardDelegate瀹炰緥鍚庯紝閫氳繃瀹炰緥璋冪敤銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamic
   * @since 23 static
   */
  interface KeyboardDelegate {
    /**
     * 璁㈤槄纭敭鐩橈紙鍗崇墿鐞嗛敭鐩橈級涓婄墿鐞嗘寜閿殑鎸変笅鎴栨姮璧蜂簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br>浣跨敤鍦烘櫙锛氬疄鐜板揩鎹烽敭鍔熻兘銆佹嫤鎴壒娈婃寜閿€佸鐞嗗姛鑳介敭锛堝鍒犻櫎銆佸洖杞︾瓑锛夌瓑銆?
     * <br>
     * <br>浣跨敤鍚庢晥鏋滐細褰撶墿鐞嗘寜閿寜涓?鎶捣鏃惰Е鍙戝洖璋冿紝鍥炶皟鍑芥暟杩斿洖鎸夐敭淇℃伅銆傝嫢鎸夐敭浜嬩欢琚簨浠惰闃呰€呮秷璐癸紝鍒檆allback搴旇繑鍥瀟rue锛屽惁鍒欒繑鍥瀎alse銆傝繑鍥瀟rue鏃舵寜閿簨浠朵笉鍐嶅悜缂栬緫妗嗕紶閫掞紝杩斿洖false鏃舵寜閿簨浠剁户缁悜缂栬緫妗嗕紶
     * 閫掋€?
     *
     * @param { 'keyDown' | 'keyUp' } type - 璁剧疆鐩戝惉绫诲瀷銆?br/>- 'keyDown'琛ㄧず閿洏鎸変笅銆?br/>- 'keyUp'琛ㄧず閿洏鎶捣銆?
     * @param { function } callback - 鍥炶皟鍑芥暟锛岃繑鍥炴寜閿俊鎭€?鑻ユ寜閿簨浠惰浜嬩欢璁㈤槄鑰呮秷璐癸紝鍒檆allback搴旇繑鍥瀟rue锛屽惁鍒欒繑鍥瀎alse銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamic
     */
    on(type: 'keyDown' | 'keyUp', callback: (event: KeyEvent) => boolean): void;

    /**
     * 鍙栨秷璁㈤槄纭敭鐩橈紙鍗崇墿鐞嗛敭鐩橈級涓婄墿鐞嗘寜閿殑鎸変笅鎴栨姮璧蜂簨浠躲€?
     *
     * @param { 'keyDown' | 'keyUp' } type - 璁剧疆鐩戝惉绫诲瀷銆?br/>- 'keyDown'琛ㄧず閿洏鎸変笅銆?br/>- 'keyUp'琛ㄧず閿洏鎶捣銆?
     * @param { function } [callback] - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁帮紝鐢ㄤ簬鍙栨秷鐗瑰畾鐨勯敭鐩樻寜閿簨浠惰闃呫€備紶鍏allback鏃跺彇娑堟寚瀹氬洖璋冪殑璁㈤槄锛屽弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamic
     */
    off(type: 'keyDown' | 'keyUp', callback?: (event: KeyEvent) => boolean): void;

    /**
     * 璁㈤槄纭敭鐩橈紙鍗崇墿鐞嗛敭鐩橈級浜嬩欢銆備娇鐢╟allback寮傛鍥炶皟銆備笌on('keyDown'|'keyUp')鐩告瘮锛宱n('keyEvent')鎻愪緵鏇村畬鏁寸殑鎸夐敭浜嬩欢淇℃伅锛堝寘鍚粍鍚堥敭Ctrl/Shift/Alt鐘舵€併€?
     * unicodeChar绛夛級锛岄€傜敤浜庨渶瑕佸鐞嗙粍鍚堥敭鎴栬幏鍙栨洿涓板瘜鎸夐敭淇℃伅鐨勫満鏅€?
     * <br>
     * <br>浣跨敤鍦烘櫙锛氶渶瑕佸鐞嗙粍鍚堥敭锛堝Ctrl+C銆丼hift+Enter绛夛級鎴栬幏鍙栨洿瀹屾暣鎸夐敭淇℃伅锛堝unicodeChar銆乧trlKey绛夛級鐨勫満鏅€?
     * <br>
     * <br>浣跨敤鍚庢晥鏋滐細褰撶墿鐞嗘寜閿簨浠惰Е鍙戞椂鍥炶皟琚皟鐢ㄣ€傝嫢鎸夐敭浜嬩欢琚簨浠惰闃呰€呮秷璐癸紝鍒檆allback搴旇繑鍥瀟rue锛屽惁鍒欒繑鍥瀎alse銆?
     *
     * @param { 'keyEvent' } type - 璁剧疆鐩戝惉绫诲瀷锛屽浐瀹氬彇鍊间负'keyEvent'銆?
     * @param { function } callback - 鍥炶皟鍑芥暟锛屽叆鍙備负鎸夐敭浜嬩欢淇℃伅锛岃繑鍥炲€肩被鍨嬩负甯冨皵绫诲瀷銆?br/>-聽鍏ュ弬鎸夐敭浜嬩欢淇℃伅鐨勬暟鎹被鍨嬩负
     *     [InputKeyEvent]{@link @ohos.multimodalInput.keyEvent:KeyEvent}銆?br/>-聽鑻ユ寜閿簨浠惰浜嬩欢璁㈤槄鑰呮秷璐癸紝鍒檆allback搴旇繑鍥瀟rue锛屽惁鍒欒繑鍥?
     *     false銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     */
    on(type: 'keyEvent', callback: (event: InputKeyEvent) => boolean): void;

    /**
     * 鍙栨秷璁㈤槄纭敭鐩橈紙鍗崇墿鐞嗛敭鐩橈級浜嬩欢銆備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { 'keyEvent' } type - 璁剧疆鐩戝惉绫诲瀷锛屽浐瀹氬彇鍊间负'keyEvent'銆?
     * @param { function } [callback] - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁帮紝鐢ㄤ簬鍙栨秷鐗瑰畾鐨勯敭鐩樹簨浠惰闃呫€備紶鍏allback鏃跺彇娑堟寚瀹氬洖璋冪殑璁㈤槄锛屽弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     */
    off(type: 'keyEvent', callback?: (event: InputKeyEvent) => boolean): void;

    /**
     * 璁㈤槄鍏夋爣鍙樺寲浜嬩欢銆備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br>浣跨敤鍦烘櫙锛氬疄鏃舵洿鏂板€欓€夎瘝鏄剧ず浣嶇疆銆佹牴鎹厜鏍囦綅缃皟鏁磋緭鍏ユ硶鐣岄潰銆佸疄鐜拌窡闅忓厜鏍囩殑娴姩鑿滃崟绛夈€?
     * <br>
     * <br>浣跨敤鍚庢晥鏋滐細褰撶紪杈戞鍏夋爣浣嶇疆鍙戠敓鍙樺寲鏃惰Е鍙戝洖璋冿紝杩斿洖鍏夋爣鐨剎鍧愭爣銆亂鍧愭爣鍜岄珮搴︿俊鎭紝杈撳叆娉曞簲鐢ㄥ彲鎹璋冩暣鍊欓€夎瘝绐楀彛鎴栭潰鏉跨殑瀹氫綅銆?
     *
     * @param { 'cursorContextChange' } type - 鍏夋爣鍙樺寲浜嬩欢锛屽浐瀹氬彇鍊间负'cursorContextChange'銆?
     * @param { function } callback - 鍥炶皟鍑芥暟锛岃繑鍥炲厜鏍囦俊鎭€?br/>- x涓哄厜鏍囦笂绔殑x鍧愭爣鍊硷紝鍗曚綅锛歱x锛寉涓哄厜鏍囦笂绔殑y鍧愭爣鍊硷紝鍗曚綅锛歱x锛宧eight涓哄厜鏍囩殑楂樺害鍊硷紝鍗曚綅锛歱x銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamic
     */
    on(type: 'cursorContextChange', callback: (x: number, y: number, height: number) => void): void;

    /**
     * 鍙栨秷璁㈤槄鍏夋爣鍙樺寲浜嬩欢銆?
     *
     * @param { 'cursorContextChange' } type - 鍏夋爣鍙樺寲浜嬩欢锛屽浐瀹氬彇鍊间负'cursorContextChange'銆?
     * @param { function } [callback] - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamic
     */
    off(type: 'cursorContextChange', callback?: (x: number, y: number, height: number) => void): void;

    /**
     * 璁㈤槄鏂囨湰閫夋嫨鑼冨洿鍙樺寲浜嬩欢銆備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br>浣跨敤鍦烘櫙锛氱洃鍚敤鎴烽€変腑鏂囨湰浠ユ彁渚涘壀鍒囥€佸鍒躲€佺矘璐寸瓑蹇嵎鎿嶄綔銆佹牴鎹€夋嫨鏂囨湰鏄剧ず鐩稿叧寤鸿銆佸疄鐜版枃鏈紪杈戣緟鍔╁姛鑳界瓑銆?
     * <br>
     * <br>浣跨敤鍚庢晥鏋滐細褰撶紪杈戞涓枃鏈€夋嫨鑼冨洿鍙戠敓鍙樺寲鏃惰Е鍙戝洖璋冿紝杩斿洖鍙樺寲鍓嶅悗鐨勯€夊尯璧峰鍜岀粓姝笅鏍囥€?
     *
     * @param { 'selectionChange' } type - 鏂囨湰閫夋嫨鍙樺寲浜嬩欢锛屽浐瀹氬彇鍊间负'selectionChange'銆?
     * @param { function } callback - 鍥炶皟鍑芥暟锛岃繑鍥炴枃鏈€夋嫨淇℃伅銆?br/>- oldBegin涓哄彉鍖栧墠琚€変腑鏂囨湰鐨勮捣濮嬩笅鏍囷紝oldEnd涓哄彉鍖栧墠琚€変腑鏂囨湰鐨勭粓姝笅鏍囥€?br/>- newBegin涓哄彉
     *     鍖栧悗琚€変腑鏂囨湰鐨勮捣濮嬩笅鏍囷紝newEnd涓哄彉鍖栧悗琚€変腑鏂囨湰鐨勭粓姝笅鏍囥€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamic
     */
    on(
      type: 'selectionChange',
      callback: (oldBegin: number, oldEnd: number, newBegin: number, newEnd: number) => void
    ): void;

    /**
     * 鍙栨秷璁㈤槄鏂囨湰閫夋嫨鑼冨洿鍙樺寲浜嬩欢銆?
     *
     * @param { 'selectionChange' } type - 鏂囨湰閫夋嫨鍙樺寲浜嬩欢锛屽浐瀹氬彇鍊间负'selectionChange'銆?
     * @param { function } [callback] - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamic
     */
    off(
      type: 'selectionChange',
      callback?: (oldBegin: number, oldEnd: number, newBegin: number, newEnd: number) => void
    ): void;

    /**
     * 璁㈤槄鏂囨湰鍐呭鍙樺寲浜嬩欢銆備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br>浣跨敤鍦烘櫙锛氳緭鍏ユ硶搴旂敤闇€瑕佹牴鎹紪杈戞鏂囨湰鍐呭鍙樺寲鏇存柊鍊欓€夎瘝銆佹彁渚涙櫤鑳借緭鍏ュ缓璁€佸疄鐜拌仈鎯宠緭鍏ョ瓑銆?
     * <br>
     * <br>浣跨敤鍚庢晥鏋滐細褰撶紪杈戞鏂囨湰鍐呭鍙戠敓鍙樺寲鏃惰Е鍙戝洖璋冿紝杩斿洖褰撳墠缂栬緫妗嗙殑瀹屾暣鏂囨湰鍐呭銆?
     *
     * @param { 'textChange' } type - 鏂囨湰鍙樺寲浜嬩欢锛屽浐瀹氬彇鍊间负'textChange'銆?
     * @param { function } callback - 鍥炶皟鍑芥暟锛岃繑鍥炶闃呯殑鏂囨湰鍐呭銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamic
     */
    on(type: 'textChange', callback: (text: string) => void): void;

    /**
     * 鍙栨秷璁㈤槄鏂囨湰鍐呭鍙樺寲浜嬩欢銆備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { 'textChange' } type - 鏂囨湰鍙樺寲浜嬩欢锛屽浐瀹氬彇鍊间负'textChange'銆?
     * @param { function } [callback] - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamic
     */
    off(type: 'textChange', callback?: (text: string) => void): void;

    /**
     * 璁㈤槄缂栬緫妗嗗睘鎬у彉鍖栦簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br>浣跨敤鍦烘櫙锛氳緭鍏ユ硶搴旂敤闇€瑕佹牴鎹紪杈戞灞炴€у彉鍖栵紙濡傝緭鍏ョ被鍨嬩粠鏂囨湰鍒囨崲鍒版暟瀛椼€佸洖杞﹂敭绫诲瀷浠?鎼滅储"鍒囨崲鍒?鍙戦€?绛夛級鍔ㄦ€佽皟鏁撮敭鐩樺竷灞€銆?
     * <br>
     * <br>浣跨敤鍚庢晥鏋滐細褰撶紪杈戞灞炴€у彂鐢熷彉鍖栨椂瑙﹀彂鍥炶皟锛岃繑鍥炲彉鍖栧悗鐨勭紪杈戞灞炴€т俊鎭紙鍖呮嫭inputPattern鍜宔nterKeyType锛夛紝杈撳叆娉曞簲鐢ㄥ彲鎹閲嶆柊璋冩暣閿洏甯冨眬銆?
     *
     * @param { 'editorAttributeChanged' } type - 缂栬緫妗嗗睘鎬у彉鍖栦簨浠讹紝鍥哄畾鍙栧€间负'editorAttributeChanged'銆?
     * @param { function } callback - 鍥炶皟鍑芥暟锛岃繑鍥炲彉鍖栫殑缂栬緫妗嗗睘鎬с€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     */
    on(type: 'editorAttributeChanged', callback: (attr: EditorAttribute) => void): void;

    /**
     * 鍙栨秷璁㈤槄缂栬緫妗嗗睘鎬у彉鍖栦簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { 'editorAttributeChanged' } type - 缂栬緫妗嗗睘鎬у彉鍖栦簨浠讹紝鍥哄畾鍙栧€间负'editorAttributeChanged'銆?
     * @param { function } [callback] - 鎵€瑕佸彇娑堣闃呯殑鍥炶皟澶勭悊鍑芥暟銆傚弬鏁颁笉濉啓鏃讹紝榛樿鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     */
    off(type: 'editorAttributeChanged', callback?: (attr: EditorAttribute) => void): void;

    /**
     * 璁㈤槄纭敭鐩橈紙鍗崇墿鐞嗛敭鐩橈級涓婄墿鐞嗘寜閿殑鎸変笅鎴栨姮璧蜂簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { KeyEventCallback } callback - 鍥炶皟鍑芥暟锛岃繑鍥炴寜閿俊鎭€?鑻ユ寜閿簨浠惰浜嬩欢璁㈤槄鑰呮秷璐癸紝鍒檆allback搴旇繑鍥瀟rue锛屽惁鍒欒繑鍥瀎alse銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    onKeyDown(callback: KeyEventCallback): void;
    /**
     * 鍙栨秷璁㈤槄纭敭鐩橈紙鍗崇墿鐞嗛敭鐩橈級涓婄墿鐞嗘寜閿殑鎸変笅鎴栨姮璧蜂簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { KeyEventCallback } [callback] - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    offKeyDown(callback?: KeyEventCallback): void;

    /**
     * 璁㈤槄纭敭鐩橈紙鍗崇墿鐞嗛敭鐩橈級涓婄墿鐞嗘寜閿殑鎸変笅鎴栨姮璧蜂簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { KeyEventCallback } callback - 鍥炶皟鍑芥暟锛岃繑鍥炴寜閿俊鎭€?鑻ユ寜閿簨浠惰浜嬩欢璁㈤槄鑰呮秷璐癸紝鍒檆allback搴旇繑鍥瀟rue锛屽惁鍒欒繑鍥瀎alse銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    onKeyUp(callback: KeyEventCallback): void;
    /**
     * 鍙栨秷璁㈤槄纭敭鐩橈紙鍗崇墿鐞嗛敭鐩橈級涓婄墿鐞嗘寜閿殑鎸変笅鎴栨姮璧蜂簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { KeyEventCallback } [callback] - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    offKeyUp(callback?: KeyEventCallback): void;

    /**
     * 璁㈤槄纭敭鐩橈紙鍗崇墿鐞嗛敭鐩橈級浜嬩欢銆備娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * | 鍙傛暟鍚?  | 绫诲瀷   | 蹇呭～ | 璇存槑                                                         |
     * | -------- | ------ | ---- | ------------------------------------------------------------ |
     * | callback | 
     * [InputKeyEventCallback](docroot://reference/apis-ime-kit/js-apis-inputmethodengine.md#inputkeyeventcallback23) | 
     * 鏄?| 鍥炶皟鍑芥暟锛屽叆鍙備负鎸夐敭浜嬩欢淇℃伅锛岃繑鍥炲€肩被鍨嬩负甯冨皵绫诲瀷銆?
     * -&nbsp;鍏ュ弬鎸夐敭浜嬩欢淇℃伅鐨勬暟鎹被鍨嬩负[InputKeyEvent]{@link @ohos.multimodalInput.keyEvent:KeyEvent}銆?
     * -&nbsp;鑻ユ寜閿簨浠惰浜嬩欢璁㈤槄鑰呮秷璐癸紝鍒檆allback搴旇繑鍥瀟rue锛屽惁鍒欒繑鍥瀎alse銆?|
     *
     * @param { InputKeyEventCallback } callback -鍥炶皟鍑芥暟锛屽叆鍙備负鎸夐敭浜嬩欢淇℃伅锛岃繑鍥炲€肩被鍨嬩负甯冨皵绫诲瀷銆?
     * <br>- 鍏ュ弬鎸夐敭浜嬩欢淇℃伅鐨勬暟鎹被鍨嬩负InputKeyEvent銆?
     * <br>- 鑻ユ寜閿簨浠惰浜嬩欢璁㈤槄鑰呮秷璐癸紝鍒檆allback搴旇繑鍥瀟rue锛屽惁鍒欒繑鍥瀎alse銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    onKeyEvent(callback: InputKeyEventCallback): void;
    /**
     * 鍙栨秷璁㈤槄纭敭鐩橈紙鍗崇墿鐞嗛敭鐩橈級浜嬩欢銆備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { InputKeyEventCallback } [callback] - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    offKeyEvent(callback?: InputKeyEventCallback): void;

    /**
     * 璁㈤槄鍏夋爣鍙樺寲浜嬩欢銆備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { CursorContextChangeCallback } callback - 鍥炶皟鍑芥暟锛岃繑鍥炲厜鏍囦俊鎭€?br/>-x涓哄厜鏍囦笂绔殑鐨剎鍧愭爣鍊硷紝鍗曚綅涓簆x銆倅涓哄厜鏍囦笂绔殑y鍧愭爣鍊硷紝鍗曚綅涓簆x銆俬eight涓哄厜
     *     鏍囩殑楂樺害鍊硷紝鍗曚綅涓簆x銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    onCursorContextChange(callback: CursorContextChangeCallback): void;
    /**
     * 鍙栨秷璁㈤槄鍏夋爣涓婁笅鏂囧彉鏇?
     * [cursorcontextchange]{@link inputMethodEngine.KeyboardDelegate.onCursorContextChange(callback: CursorContextChangeCallback)}
     * 浜嬩欢锛屽仠姝㈢洃鍚紪杈戞涓厜鏍囦綅缃強涓婁笅鏂囨枃鏈殑鍙樻洿鍔ㄤ綔銆?
     *
     * @param { CursorContextChangeCallback } [callback] - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    offCursorContextChange(callback?: CursorContextChangeCallback): void;

    /**
     * 璁㈤槄鏂囨湰閫夋嫨鑼冨洿鍙樺寲浜嬩欢銆備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { SelectionChangeCallback } callback - 鍥炶皟鍑芥暟锛岃繑鍥炴枃鏈€夋嫨淇℃伅銆?br/>- oldBegin涓哄彉鍖栧墠琚€変腑鏂囨湰鐨勮捣濮嬩笅鏍囷紝oldEnd涓哄彉鍖栧墠琚€変腑鏂囨湰鐨勭粓姝笅鏍囥€?
     *     br/>- newBegin涓哄彉鍖栧悗琚€変腑鏂囨湰鐨勮捣濮嬩笅鏍囷紝newEnd涓哄彉鍖栧悗琚€変腑鏂囨湰鐨勭粓姝笅鏍囥€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    onSelectionChange(callback: SelectionChangeCallback): void;
    /**
     * 鍙栨秷璁㈤槄鏂囨湰閫夋嫨鑼冨洿鍙樺寲浜嬩欢銆備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { SelectionChangeCallback } [callback] - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    offSelectionChange(callback?: SelectionChangeCallback): void;

    /**
     * 璁㈤槄鏂囨湰鍐呭鍙樺寲浜嬩欢銆備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { Callback<string> } callback - 鍥炶皟鍑芥暟锛岃繑鍥炶闃呯殑鏂囨湰鍐呭銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    onTextChange(callback: Callback<string>): void;
    /**
     * 鍙栨秷璁㈤槄鏂囨湰鍐呭鍙樺寲浜嬩欢銆備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { Callback<string> } [callback] - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    offTextChange(callback?: Callback<string>): void;

    /**
     * 璁㈤槄缂栬緫妗嗗睘鎬у彉鍖栦簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { Callback<EditorAttribute> } callback - 鍥炶皟鍑芥暟锛岃繑鍥炲彉鍖栫殑缂栬緫妗嗗睘鎬с€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    onEditorAttributeChanged(callback: Callback<EditorAttribute>): void;
    /**
     * 鍙栨秷璁㈤槄缂栬緫妗嗗睘鎬у彉鍖栦簨浠躲€備娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { Callback<EditorAttribute> } [callback] - 鎵€瑕佸彇娑堣闃呯殑鍥炶皟澶勭悊鍑芥暟銆傚弬鏁颁笉濉啓鏃讹紝榛樿鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    offEditorAttributeChanged(callback?: Callback<EditorAttribute>): void;
  }

  /**
   * 鏋氫妇锛岃緭鍏ユ硶娌夋蹈妯″紡銆?
   * <br>
   * | 鍚嶇О         | 鍊?| 璇存槑               |
   * | ------------ | -- | ------------------ |
   * | NONE_IMMERSIVE | 0 | 涓嶄娇鐢ㄦ矇娴告ā寮忋€?|
   * | IMMERSIVE      | 1 | 娌夋蹈妯″紡锛岀敱杈撳叆娉曞簲鐢ㄧ‘瀹氭矇娴告ā寮忕被鍨嬨€?|
   * | LIGHT_IMMERSIVE  | 2 | 娴呰壊娌夋蹈妯″紡銆?|
   * | DARK_IMMERSIVE   | 3 | 娣辫壊娌夋蹈妯″紡銆?|
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 15 dynamic
   * @since 23 static
   */
  export enum ImmersiveMode {
    /**
     * 涓嶄娇鐢ㄦ矇娴告ā寮忋€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 15 dynamic
     * @since 23 static
     */
    NONE_IMMERSIVE = 0,

    /**
     * 娌夋蹈妯″紡锛岀敱杈撳叆娉曞簲鐢ㄧ‘瀹氭矇娴告ā寮忕被鍨嬨€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 15 dynamic
     * @since 23 static
     */
    IMMERSIVE,

    /**
     * 娴呰壊娌夋蹈妯″紡銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 15 dynamic
     * @since 23 static
     */
    LIGHT_IMMERSIVE,

    /**
     * 娣辫壊娌夋蹈妯″紡銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 15 dynamic
     * @since 23 static
     */
    DARK_IMMERSIVE
  }

  /**
   * 鏋氫妇锛岃緭鍏ユ硶娓愬彉妯″紡銆?
   * <br>
   * | 鍚嶇О         | 鍊?| 璇存槑               |
   * | ------------ | -- | ------------------ |
   * | NONE | 0 | 涓嶄娇鐢ㄦ笎鍙樻ā寮忋€?|
   * | LINEAR_GRADIENT | 1 | 绾挎€ф笎鍙樸€?|
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 20 dynamic
   * @since 23 static
   */
  export enum GradientMode {
    /**
     * 涓嶄娇鐢ㄦ笎鍙樻ā寮忋€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 20 dynamic
     * @since 23 static
     */
    NONE = 0,
    /**
     * 绾挎€ф笎鍙樸€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 20 dynamic
     * @since 23 static
     */
    LINEAR_GRADIENT = 1,
  }

  /**
   * 鏋氫妇锛岃緭鍏ユ硶娴佸厜妯″紡銆?
   * <br>
   * | 鍚嶇О         | 鍊?| 璇存槑               |
   * | ------------ | -- | ------------------ |
   * | NONE | 0 | 涓嶄娇鐢ㄦ祦鍏夋ā寮忋€?|
   * | BACKGROUND_FLUID_LIGHT  | 1 | 寮€鍚儗鏅祦鍏夋ā寮忋€傜郴缁熼潰鏉垮彉涓洪€忔槑锛屾祦鍏夋晥鏋滅敱缂栬緫妗嗗涓诲簲鐢ㄥ疄鐜般€?|
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @systemapi
   * @since 20 dynamic
   * @since 23 static
   */
  export enum FluidLightMode {
    /**
     * 涓嶄娇鐢ㄦ祦鍏夋ā寮忋€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    NONE = 0,

    /**
     * 寮€鍚儗鏅祦鍏夋ā寮忋€傜郴缁熼潰鏉垮彉涓洪€忔槑锛屾祦鍏夋晥鏋滅敱缂栬緫妗嗗涓诲簲鐢ㄥ疄鐜般€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    BACKGROUND_FLUID_LIGHT = 1,
  }

  /**
   * 娌夋蹈鏁堟灉銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 20 dynamic
   * @since 23 static
   */
  interface ImmersiveEffect {

    /**
     * 娓愬彉楂樺害锛屼笉鑳借秴杩囧睆骞曢珮搴︾殑15%銆傚崟浣嶏細px銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 20 dynamic
     * @since 23 static
     */
    gradientHeight: int;

    /**
     * 娓愬彉妯″紡銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 20 dynamic
     * @since 23 static
     */
    gradientMode: GradientMode;

    /**
     * 娴佸厜妯″紡锛屾湭濉厖鏃堕粯璁や负NONE銆?
     * 
     * 璇ュ睘鎬т粎绯荤粺搴旂敤鍙互浣跨敤銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    fluidLightMode?: FluidLightMode;
  }

  /**
   * 鏋氫妇锛岃姹傞敭鐩樿緭鍏ョ殑鍘熷洜銆?
   * <br>
   * | 鍚嶇О         | 鍊?| 璇存槑               |
   * | ------------ | -- | ------------------ |
   * | NONE  | 0 | 琛ㄧず娌℃湁鐗瑰畾鐨勫師鍥犺Е鍙戦敭鐩樿姹傘€?|
   * | MOUSE | 1 | 琛ㄧず閿洏璇锋眰鏄敱榧犳爣鎿嶄綔瑙﹀彂鐨勩€?|
   * | TOUCH | 2 | 琛ㄧず閿洏璇锋眰鏄敱瑙︽懜鎿嶄綔瑙﹀彂鐨勩€?|
   * | OTHER | 20 | 琛ㄧず閿洏璇锋眰鏄敱鍏朵粬鍘熷洜瑙﹀彂鐨勩€?|
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 19 dynamic
   * @since 23 static
   */
  export enum RequestKeyboardReason {
    /**
     * 琛ㄧず娌℃湁鐗瑰畾鐨勫師鍥犺Е鍙戦敭鐩樿姹傘€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 19 dynamic
     * @since 23 static
     */
    NONE = 0,
    /**
     * 琛ㄧず閿洏璇锋眰鏄敱榧犳爣鎿嶄綔瑙﹀彂鐨勩€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 19 dynamic
     * @since 23 static
     */
    MOUSE = 1,
    /**
     * 琛ㄧず閿洏璇锋眰鏄敱瑙︽懜鎿嶄綔瑙﹀彂鐨勩€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 19 dynamic
     * @since 23 static
     */
    TOUCH = 2,
    /**
     * 琛ㄧず閿洏璇锋眰鏄敱鍏朵粬鍘熷洜瑙﹀彂鐨勩€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 19 dynamic
     * @since 23 static
     */
    OTHER = 20
  }

  /**
   * Panel鏄緭鍏ユ硶闈㈡澘瀵硅薄锛屾彁渚涢潰鏉块〉闈㈠姞杞姐€佹樉绀?闅愯棌銆佸昂瀵歌皟鏁淬€佷綅缃Щ鍔ㄣ€佹ā寮忓垏鎹㈢瓑鍔熻兘銆侾anel瀹炰緥閫氳繃InputMethodAbility鐨?
   * [createPanel]{@link inputMethodEngine.InputMethodAbility.createPanel(ctx: BaseContext, info: PanelInfo, callback: AsyncCallback<Panel>)}
   * 鎺ュ彛鑾峰彇锛屼娇鐢ㄥ畬姣曞悗闇€璋冪敤
   * [destroyPanel]{@link inputMethodEngine.InputMethodAbility.destroyPanel(panel: Panel, callback: AsyncCallback<void>)}
   * 閿€姣佷互閲婃斁璧勬簮銆俢reatePanel涓巇estroyPanel蹇呴』閰嶅璋冪敤銆?
   * <br>
   * <br>鏍稿績鍔熻兘姒傝堪锛?
   * <br>
   * <br>- 椤甸潰鍔犺浇锛氶€氳繃[setUiContent]{@link inputMethodEngine.Panel.setUiContent(path: string, callback: AsyncCallback<void>)}涓洪潰鏉?
   * 鍔犺浇閿洏椤甸潰鍐呭锛屾敮鎸佸姞杞芥櫘閫氶〉闈㈠拰涓嶭ocalStorage鍏宠仈鐨勯〉闈€?
   * <br>- 鏄剧ず涓庨殣钘忥細閫氳繃[show]{@link inputMethodEngine.Panel.show(callback: AsyncCallback<void>)}鏄剧ず闈㈡澘锛岄€氳繃
   * [hide]{@link inputMethodEngine.Panel.hide(callback: AsyncCallback<void>)}闅愯棌闈㈡澘銆傞潰鏉跨殑鏄剧ず/闅愯棌涔熷彲閫氳繃璁㈤槄on('show')/on('hide')浜嬩欢
   * 鐩戝惉鐘舵€佸彉鍖栥€?
   * <br>- 灏哄涓庝綅缃皟鏁达細閫氳繃
   * [resize]{@link inputMethodEngine.Panel.resize(width: long, height: long, callback: AsyncCallback<void>)}璋冩暣闈㈡澘灏哄锛岄€氳繃
   * [moveTo]{@link inputMethodEngine.Panel.moveTo(x: int, y: int, callback: AsyncCallback<void>)}绉诲姩闈㈡澘浣嶇疆锛岄€氳繃
   * [startMoving]{@link inputMethodEngine.Panel.startMoving}鎷栨嫿绉诲姩闈㈡澘锛岄€氳繃
   * [adjustPanelRect]{@link inputMethodEngine.Panel.adjustPanelRect(flag: PanelFlag, rect: PanelRect)}/
   * [updatePanelRect]{@link inputMethodEngine.Panel.updatePanelRect(flag: PanelFlag, rect: PanelRect)}/
   * [updateRegion]{@link inputMethodEngine.Panel.updateRegion}璋冩暣闈㈡澘鍖哄煙銆?
   * <br>- 妯″紡璁剧疆锛氶€氳繃[changeFlag]{@link inputMethodEngine.Panel.changeFlag}鍒囨崲闈㈡澘鍥哄畾鎬?娴姩鎬侊紝閫氳繃
   * [setPrivacyMode]{@link inputMethodEngine.Panel.setPrivacyMode}璁剧疆闅愮妯″紡锛岄€氳繃
   * [setImmersiveMode]{@link inputMethodEngine.Panel.setImmersiveMode}/
   * [getImmersiveMode]{@link inputMethodEngine.Panel.getImmersiveMode}璁剧疆/鑾峰彇娌夋蹈妯″紡銆?
   * <br>- 浜嬩欢鐩戝惉锛氶€氳繃on('show')/on('hide')/on('sizeChange')鐩戝惉闈㈡澘鐘舵€佸彉鍖栦簨浠躲€?
   * <br>
   * <br>闈㈡澘鐢熷懡鍛ㄦ湡锛?
   * <br> 
   * <br>1. 鍦↖nputMethodAbility鐨刐createPanel]{@link inputMethodEngine.InputMethodAbility.createPanel(ctx: BaseContext, info: PanelInfo, callback: AsyncCallback<Panel>)}涓垱寤篜anel瀹炰緥骞舵寚瀹氶潰鏉跨被鍨嬪拰鏍囧織浣嶃€?
   * <br>2. 璋冪敤[setUiContent]{@link inputMethodEngine.Panel.setUiContent(path: string, callback: AsyncCallback<void>)}鍔犺浇閿洏椤甸潰鍐呭銆?
   * <br>3. 璋冪敤[show]{@link inputMethodEngine.Panel.show(callback: AsyncCallback<void>)}鏄剧ず闈㈡澘锛岀敤鎴峰彲浜や簰銆?
   * <br>4. 鏍规嵁闇€瑕佽皟鐢╮esize()銆乵oveTo()銆乧hangeFlag()绛夋帴鍙ｅ姩鎬佽皟鏁撮潰鏉裤€?
   * <br>5. 浣跨敤瀹屾瘯鍚庤皟鐢╗destroyPanel]{@link inputMethodEngine.InputMethodAbility.destroyPanel(panel: Panel, callback: AsyncCallback<void>)}閿€姣侀潰鏉匡紝閲婃斁璧勬簮銆?
   * <br>
   * <br>涓嬪垪API鍧囬渶浣跨敤
   * [createPanel]{@link inputMethodEngine.InputMethodAbility.createPanel(ctx: BaseContext, info: PanelInfo, callback: AsyncCallback<Panel>)}
   * 鑾峰彇鍒癙anel瀹炰緥鍚庯紝閫氳繃瀹炰緥璋冪敤銆?
   * destroyPanel鎴愬姛閿€姣佸悗锛屼笉寰楀鐢ㄨ瀹炰緥锛屽簲鍒涘缓骞朵娇鐢ㄦ柊鐨勯潰鏉裤€?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 10 dynamic
   * @since 23 static
   */
  interface Panel {
    /**
     * 涓哄綋鍓嶇殑杈撳叆娉曢潰鏉垮姞杞藉叿浣撻〉闈㈠唴瀹癸紝浣跨敤callback寮傛鍥炶皟銆?
     *
     * @description 鍦ˋrkTS闈欐€佽皟鐢ㄤ腑锛岄潰鏉夸换鍔￠槦鍒楀凡婊℃垨绛夊緟鎸夊簭鎵ц瓒呮椂鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 璇风瓑寰呭厛鍓嶆搷浣滃畬鎴愬悗鍐嶉噸璇曘€?
     * @description 鍦ˋrkTS鍔ㄦ€佽皟鐢ㄤ腑锛屾棤娉曡幏寰楅潰鏉挎搷浣滅殑鎵ц椤哄簭鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 鍚屾璋冪敤鏃讹紝鑻ュ厛鍓嶆帓闃熺殑鎿嶄綔灏氭湭瀹屾垚锛屽垯绔嬪嵆澶辫触锛屼笉浼氶樆濉濲S绾跨▼绛夊緟锛涜绛夊緟鍏堝墠鎿嶄綔瀹屾垚鍚庡啀閲嶈瘯銆?
     * @param { string } path - 鍏蜂綋椤甸潰鐨勮矾寰勩€傝矾寰勯暱搴﹀缓璁笉瓒呰繃1024瀛楃銆?
     * @param { AsyncCallback<void> } callback - 鍥炶皟鍑芥暟銆傚綋闈㈡澘椤甸潰鍐呭鍔犺浇鎴愬姛锛宔rr涓簎ndefined锛屽惁鍒檈rr涓洪敊璇璞°€?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types; 3.Parameter verification failed.
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @throws { BusinessError } 12800013 - window manager service error.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    setUiContent(path: string, callback: AsyncCallback<void>): void;

    /**
     * 涓哄綋鍓嶇殑杈撳叆娉曢潰鏉垮姞杞藉叿浣撻〉闈㈠唴瀹癸紝浣跨敤Promise寮傛鍥炶皟銆?
     *
     * @description 鍦ˋrkTS闈欐€佽皟鐢ㄤ腑锛岄潰鏉夸换鍔￠槦鍒楀凡婊℃垨绛夊緟鎸夊簭鎵ц瓒呮椂鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 璇风瓑寰呭厛鍓嶆搷浣滃畬鎴愬悗鍐嶉噸璇曘€?
     * @description 鍦ˋrkTS鍔ㄦ€佽皟鐢ㄤ腑锛屾棤娉曡幏寰楅潰鏉挎搷浣滅殑鎵ц椤哄簭鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 鍚屾璋冪敤鏃讹紝鑻ュ厛鍓嶆帓闃熺殑鎿嶄綔灏氭湭瀹屾垚锛屽垯绔嬪嵆澶辫触锛屼笉浼氶樆濉濲S绾跨▼绛夊緟锛涜绛夊緟鍏堝墠鎿嶄綔瀹屾垚鍚庡啀閲嶈瘯銆?
     * @param { string } path - 鍏蜂綋椤甸潰鐨勮矾寰勩€傝矾寰勯暱搴﹀缓璁笉瓒呰繃1024瀛楃銆?
     * @returns { Promise<void> } Promise瀵硅薄锛屾棤杩斿洖缁撴灉銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types; 3.Parameter verification failed.
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @throws { BusinessError } 12800013 - window manager service error.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    setUiContent(path: string): Promise<void>;

    /**
     * 涓哄綋鍓嶇殑杈撳叆娉曢潰鏉垮姞杞戒笌LocalStorage鐩稿叧鑱旂殑鍏蜂綋椤甸潰鍐呭锛屼娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @description 鍦ˋrkTS闈欐€佽皟鐢ㄤ腑锛岄潰鏉夸换鍔￠槦鍒楀凡婊℃垨绛夊緟鎸夊簭鎵ц瓒呮椂鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 璇风瓑寰呭厛鍓嶆搷浣滃畬鎴愬悗鍐嶉噸璇曘€?
     * @description 鍦ˋrkTS鍔ㄦ€佽皟鐢ㄤ腑锛屾棤娉曡幏寰楅潰鏉挎搷浣滅殑鎵ц椤哄簭鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 鍚屾璋冪敤鏃讹紝鑻ュ厛鍓嶆帓闃熺殑鎿嶄綔灏氭湭瀹屾垚锛屽垯绔嬪嵆澶辫触锛屼笉浼氶樆濉濲S绾跨▼绛夊緟锛涜绛夊緟鍏堝墠鎿嶄綔瀹屾垚鍚庡啀閲嶈瘯銆?
     * @param { string } path - LocalStorage鐩稿叧鑱旂殑鍏蜂綋椤甸潰鐨勮矾寰勩€傝矾寰勯暱搴﹀缓璁笉瓒呰繃1024瀛楃銆?
     * @param { LocalStorage } storage - 瀛樺偍鍗曞厓锛屼负搴旂敤绋嬪簭鑼冨洿鍐呯殑鍙彉鐘舵€佸睘鎬у拰涓嶅彲鍙樼姸鎬佸睘鎬ф彁渚涘瓨鍌ㄣ€?
     * @param { AsyncCallback<void> } callback - 鍥炶皟鍑芥暟銆傚綋闈㈡澘椤甸潰鍐呭鍔犺浇鎴愬姛锛宔rr涓簎ndefined锛屽惁鍒檈rr涓洪敊璇璞°€?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types; 3.Parameter verification failed.
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @throws { BusinessError } 12800013 - window manager service error.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    setUiContent(path: string, storage: LocalStorage, callback: AsyncCallback<void>): void;

    /**
     * 涓哄綋鍓嶉潰鏉垮姞杞戒笌LocalStorage鐩稿叧鑱旂殑鍏蜂綋椤甸潰鍐呭锛屼娇鐢≒romise寮傛鍥炶皟銆?
     *
     * @description 鍦ˋrkTS闈欐€佽皟鐢ㄤ腑锛岄潰鏉夸换鍔￠槦鍒楀凡婊℃垨绛夊緟鎸夊簭鎵ц瓒呮椂鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 璇风瓑寰呭厛鍓嶆搷浣滃畬鎴愬悗鍐嶉噸璇曘€?
     * @description 鍦ˋrkTS鍔ㄦ€佽皟鐢ㄤ腑锛屾棤娉曡幏寰楅潰鏉挎搷浣滅殑鎵ц椤哄簭鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 鍚屾璋冪敤鏃讹紝鑻ュ厛鍓嶆帓闃熺殑鎿嶄綔灏氭湭瀹屾垚锛屽垯绔嬪嵆澶辫触锛屼笉浼氶樆濉濲S绾跨▼绛夊緟锛涜绛夊緟鍏堝墠鎿嶄綔瀹屾垚鍚庡啀閲嶈瘯銆?
     * @param { string } path - 鍏蜂綋椤甸潰鐨勮矾寰勩€傝矾寰勯暱搴﹀缓璁笉瓒呰繃1024瀛楃銆?
     * @param { LocalStorage } storage - 瀛樺偍鍗曞厓锛屼负搴旂敤绋嬪簭鑼冨洿鍐呯殑鍙彉鐘舵€佸睘鎬у拰闈炲彲鍙樼姸鎬佸睘鎬ф彁渚涘瓨鍌ㄣ€?
     * @returns { Promise<void> } Promise瀵硅薄锛屾棤杩斿洖缁撴灉銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types; 3.Parameter verification failed.
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @throws { BusinessError } 12800013 - window manager service error.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    setUiContent(path: string, storage: LocalStorage): Promise<void>;

    /**
     * 鏀瑰彉褰撳墠杈撳叆娉曢潰鏉跨殑澶у皬锛屼娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br> > **璇存槑**
     * <br> >
     * <br> > 闈㈡澘瀹藉害涓嶈秴鍑哄睆骞曞搴︼紝闈㈡澘楂樺害涓嶉珮浜庡睆骞曢珮搴︾殑0.7鍊嶃€?
     * <br> >
     * <br> > 鎵嬫満鐨凱anelFlag鏄疐LG_FLOATING涓旈潰鏉垮搴﹀湪0~288vp涔嬮棿鏃讹紝闈㈡澘搴曢儴鍔熻兘閿皢闅忛潰鏉垮搴﹀姩鎬佽皟鏁村ぇ灏忥紝涓轰簡淇濊瘉鏈€浣崇敤鎴蜂綋楠岋紝寤鸿闈㈡澘瀹藉害涓嶅皬浜?0vp銆?
     *
     * @description 鍦ˋrkTS闈欐€佽皟鐢ㄤ腑锛岄潰鏉夸换鍔￠槦鍒楀凡婊℃垨绛夊緟鎸夊簭鎵ц瓒呮椂鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 璇风瓑寰呭厛鍓嶆搷浣滃畬鎴愬悗鍐嶉噸璇曘€?
     * @description 鍦ˋrkTS鍔ㄦ€佽皟鐢ㄤ腑锛屾棤娉曡幏寰楅潰鏉挎搷浣滅殑鎵ц椤哄簭鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 鍚屾璋冪敤鏃讹紝鑻ュ厛鍓嶆帓闃熺殑鎿嶄綔灏氭湭瀹屾垚锛屽垯绔嬪嵆澶辫触锛屼笉浼氶樆濉濲S绾跨▼绛夊緟锛涜绛夊緟鍏堝墠鎿嶄綔瀹屾垚鍚庡啀閲嶈瘯銆?
     * @param { long } width - 鐩爣闈㈡澘鐨勫搴︼紝鍗曚綅涓簆x銆傝鍙傛暟搴斾负澶т簬鎴栫瓑浜?鐨勬暣鏁帮紝涓嶈秴鍑哄睆骞曞搴︺€傝秴鍑鸿寖鍥存椂杩斿洖閿欒鐮?01銆?
     * @param { long } height - 鐩爣闈㈡澘鐨勯珮搴︼紝鍗曚綅涓簆x銆傝鍙傛暟搴斾负澶т簬鎴栫瓑浜?鐨勬暣鏁帮紝涓嶉珮浜庡睆骞曢珮搴︾殑0.7鍊嶃€傝秴鍑鸿寖鍥存椂杩斿洖閿欒鐮?01銆?
     * @param { AsyncCallback<void> } callback - 鍥炶皟鍑芥暟銆傚綋闈㈡澘澶у皬鏀瑰彉鎴愬姛锛宔rr涓簎ndefined锛屽惁鍒檈rr涓洪敊璇璞°€?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types; 3.Parameter verification failed.
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @throws { BusinessError } 12800013 - window manager service error.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    resize(width: long, height: long, callback: AsyncCallback<void>): void;

    /**
     * 鏀瑰彉褰撳墠杈撳叆娉曢潰鏉跨殑澶у皬锛屼娇鐢≒romise寮傛鍥炶皟銆?
     * <br>
     * <br> > **璇存槑**
     * <br> >
     * <br> > 闈㈡澘瀹藉害涓嶈秴鍑哄睆骞曞搴︼紝闈㈡澘楂樺害涓嶉珮浜庡睆骞曢珮搴︾殑0.7鍊嶃€?
     * <br> >
     * <br> > 鎵嬫満鐨凱anelFlag鏄疐LG_FLOATING涓旈潰鏉垮搴﹀湪0~288vp涔嬮棿鏃讹紝闈㈡澘搴曢儴鍔熻兘閿皢闅忛潰鏉垮搴﹀姩鎬佽皟鏁村ぇ灏忥紝涓轰簡淇濊瘉鏈€浣崇敤鎴蜂綋楠岋紝寤鸿闈㈡澘瀹藉害涓嶅皬浜?0vp銆?
     *
     * @description 鍦ˋrkTS闈欐€佽皟鐢ㄤ腑锛岄潰鏉夸换鍔￠槦鍒楀凡婊℃垨绛夊緟鎸夊簭鎵ц瓒呮椂鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 璇风瓑寰呭厛鍓嶆搷浣滃畬鎴愬悗鍐嶉噸璇曘€?
     * @description 鍦ˋrkTS鍔ㄦ€佽皟鐢ㄤ腑锛屾棤娉曡幏寰楅潰鏉挎搷浣滅殑鎵ц椤哄簭鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 鍚屾璋冪敤鏃讹紝鑻ュ厛鍓嶆帓闃熺殑鎿嶄綔灏氭湭瀹屾垚锛屽垯绔嬪嵆澶辫触锛屼笉浼氶樆濉濲S绾跨▼绛夊緟锛涜绛夊緟鍏堝墠鎿嶄綔瀹屾垚鍚庡啀閲嶈瘯銆?
     * @param { long } width - 鐩爣闈㈡澘鐨勫搴︼紝鍗曚綅涓簆x銆傝鍙傛暟搴斾负澶т簬鎴栫瓑浜?鐨勬暣鏁帮紝涓嶈秴鍑哄睆骞曞搴︺€傝秴鍑鸿寖鍥存椂杩斿洖閿欒鐮?01銆?
     * @param { long } height - 鐩爣闈㈡澘鐨勯珮搴︼紝鍗曚綅涓簆x銆傝鍙傛暟搴斾负澶т簬鎴栫瓑浜?鐨勬暣鏁帮紝涓嶉珮浜庡睆骞曢珮搴︾殑0.7鍊嶃€傝秴鍑鸿寖鍥存椂杩斿洖閿欒鐮?01銆?
     * @returns { Promise<void> } Promise瀵硅薄锛屾棤杩斿洖缁撴灉銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types; 3.Parameter verification failed.
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @throws { BusinessError } 12800013 - window manager service error.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    resize(width: long, height: long): Promise<void>;

    /**
     * 绉诲姩闈㈡澘浣嶇疆锛屼娇鐢╟allback寮傛鍥炶皟銆俒闈㈡澘鐘舵€乚{@link inputMethodEngine.PanelFlag}涓哄浐瀹氭€佹椂锛屼笉浜х敓瀹為檯绉诲姩鏁堟灉銆?
     *
     * @description 鍦ˋrkTS闈欐€佽皟鐢ㄤ腑锛岄潰鏉夸换鍔￠槦鍒楀凡婊℃垨绛夊緟鎸夊簭鎵ц瓒呮椂鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 璇风瓑寰呭厛鍓嶆搷浣滃畬鎴愬悗鍐嶉噸璇曘€?
     * @description 鍦ˋrkTS鍔ㄦ€佽皟鐢ㄤ腑锛屾棤娉曡幏寰楅潰鏉挎搷浣滅殑鎵ц椤哄簭鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 鍚屾璋冪敤鏃讹紝鑻ュ厛鍓嶆帓闃熺殑鎿嶄綔灏氭湭瀹屾垚锛屽垯绔嬪嵆澶辫触锛屼笉浼氶樆濉濲S绾跨▼绛夊緟锛涜绛夊緟鍏堝墠鎿嶄綔瀹屾垚鍚庡啀閲嶈瘯銆?
     * @param { int } x - 妯酱鏂瑰悜绉诲姩鐨勫€硷紝鍗曚綅涓簆x銆傝鍙傛暟搴斾负鏁存暟銆傚€煎ぇ浜?琛ㄧず鍙崇Щ锛屽皬浜?琛ㄧず宸︾Щ銆傝秴鍑哄睆骞曡寖鍥存椂杩斿洖閿欒鐮?01銆?
     * @param { int } y - 绾佃酱鏂瑰悜绉诲姩鐨勫€硷紝鍗曚綅涓簆x銆傝鍙傛暟搴斾负鏁存暟銆傚€煎ぇ浜?琛ㄧず涓嬬Щ锛屽皬浜?琛ㄧず涓婄Щ銆傝秴鍑哄睆骞曡寖鍥存椂杩斿洖閿欒鐮?01銆?
     * @param { AsyncCallback<void> } callback - 鍥炶皟鍑芥暟銆傚綋闈㈡澘浣嶇疆绉诲姩鎴愬姛锛宔rr涓簎ndefined锛屽惁鍒檈rr涓洪敊璇璞°€?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types.
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @throws { BusinessError } 12800013 - window manager service error.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    moveTo(x: int, y: int, callback: AsyncCallback<void>): void;

    /**
     * 绉诲姩闈㈡澘浣嶇疆锛屼娇鐢╬romise寮傛鍥炶皟銆俒闈㈡澘鐘舵€乚{@link inputMethodEngine.PanelFlag}涓哄浐瀹氭€佹椂锛屼笉浜х敓瀹為檯绉诲姩鏁堟灉銆?
     *
     * @description 鍦ˋrkTS闈欐€佽皟鐢ㄤ腑锛岄潰鏉夸换鍔￠槦鍒楀凡婊℃垨绛夊緟鎸夊簭鎵ц瓒呮椂鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 璇风瓑寰呭厛鍓嶆搷浣滃畬鎴愬悗鍐嶉噸璇曘€?
     * @description 鍦ˋrkTS鍔ㄦ€佽皟鐢ㄤ腑锛屾棤娉曡幏寰楅潰鏉挎搷浣滅殑鎵ц椤哄簭鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 鍚屾璋冪敤鏃讹紝鑻ュ厛鍓嶆帓闃熺殑鎿嶄綔灏氭湭瀹屾垚锛屽垯绔嬪嵆澶辫触锛屼笉浼氶樆濉濲S绾跨▼绛夊緟锛涜绛夊緟鍏堝墠鎿嶄綔瀹屾垚鍚庡啀閲嶈瘯銆?
     * @param { int } x - 妯酱鏂瑰悜绉诲姩鐨勫€硷紝鍊煎ぇ浜?琛ㄧず鍙崇Щ锛屽崟浣嶄负px銆傝鍙傛暟搴斾负鏁存暟銆?
     * @param { int } y - 绾佃酱鏂瑰悜绉诲姩鐨勫€硷紝鍊煎ぇ浜?琛ㄧず涓嬬Щ锛屽崟浣嶄负px銆傝鍙傛暟搴斾负鏁存暟銆?
     * @returns { Promise<void> } Promise瀵硅薄锛屾棤杩斿洖缁撴灉銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types.
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @throws { BusinessError } 12800013 - window manager service error.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    moveTo(x: int, y: int): Promise<void>;

    /**
     * 鍙戦€佺Щ鍔ㄥ懡浠ょ粰绐楀彛锛屼娇闈㈡澘杩涘叆鍙嫋鍔ㄧ姸鎬併€備笉浜х敓瀹為檯绉诲姩鏁堟灉锛屼粎鍦ㄧ敤鎴烽€氳繃榧犳爣鎷栧姩闈㈡澘鏃舵墠浼氱Щ鍔ㄣ€?
     *
     * @throws { BusinessError } 12800002 - input method engine error. Possible causes:
     *     1.input method panel not created. 2.the input method application does not subscribe to related events.
     * @throws { BusinessError } 12800013 - window manager service error.
     * @throws { BusinessError } 12800017 - invalid panel type or panel flag.
     * @throws { BusinessError } 801 - Capability not supported. Possible causes: 1. The hardware does not support the capability;
     * 2. The chip does not support the capability; 3. A dependent service feature is not supported. [since 18]
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 15 dynamic
     * @since 23 static
     */
    startMoving(): void;

    /**
     * 鑾峰彇褰撳墠绐楀彛鐨刣isplayId锛屼娇鐢≒romise寮傛鍥炶皟銆?
     *
     * @description 鍦ˋrkTS闈欐€佽皟鐢ㄤ腑锛岄潰鏉夸换鍔￠槦鍒楀凡婊℃垨绛夊緟鎸夊簭鎵ц瓒呮椂鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 璇风瓑寰呭厛鍓嶆搷浣滃畬鎴愬悗鍐嶉噸璇曘€?
     * @description 鍦ˋrkTS鍔ㄦ€佽皟鐢ㄤ腑锛屾棤娉曡幏寰楅潰鏉挎搷浣滅殑鎵ц椤哄簭鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 鍚屾璋冪敤鏃讹紝鑻ュ厛鍓嶆帓闃熺殑鎿嶄綔灏氭湭瀹屾垚锛屽垯绔嬪嵆澶辫触锛屼笉浼氶樆濉濲S绾跨▼绛夊緟锛涜绛夊緟鍏堝墠鎿嶄綔瀹屾垚鍚庡啀閲嶈瘯銆?
     * @returns { Promise<long> } Promise瀵硅薄銆傝繑鍥炵獥鍙ｇ殑displayId銆?
     * @throws { BusinessError } 12800002 - input method engine error. Possible causes:
     *     1.input method panel not created. 2.the input method application does not subscribe to related events.
     * @throws { BusinessError } 12800013 - window manager service error.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 15 dynamic
     * @since 23 static
     */
    getDisplayId(): Promise<long>;

    /**
     * 鏄剧ず褰撳墠杈撳叆娉曢潰鏉匡紝浣跨敤callback寮傛鍥炶皟銆傝緭鍏ユ硶搴旂敤涓庣紪杈戞缁戝畾鎴愬姛鍚庡彲姝ｅ父璋冪敤銆?
     *
     * @description 鍦ˋrkTS闈欐€佽皟鐢ㄤ腑锛岄潰鏉夸换鍔￠槦鍒楀凡婊℃垨绛夊緟鎸夊簭鎵ц瓒呮椂鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 璇风瓑寰呭厛鍓嶆搷浣滃畬鎴愬悗鍐嶉噸璇曘€?
     * @description 鍦ˋrkTS鍔ㄦ€佽皟鐢ㄤ腑锛屾棤娉曡幏寰楅潰鏉挎搷浣滅殑鎵ц椤哄簭鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 鍚屾璋冪敤鏃讹紝鑻ュ厛鍓嶆帓闃熺殑鎿嶄綔灏氭湭瀹屾垚锛屽垯绔嬪嵆澶辫触锛屼笉浼氶樆濉濲S绾跨▼绛夊緟锛涜绛夊緟鍏堝墠鎿嶄綔瀹屾垚鍚庡啀閲嶈瘯銆?
     * @param { AsyncCallback<void> } callback - 鍥炶皟鍑芥暟銆傚綋闈㈡澘鏄剧ず鎴愬姛锛宔rr涓簎ndefined锛屽惁鍒檈rr涓洪敊璇璞°€?
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to the proxy input method.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800013 - window manager service error.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    show(callback: AsyncCallback<void>): void;

    /**
     * 鏄剧ず褰撳墠杈撳叆娉曢潰鏉匡紝浣跨敤promise寮傛鍥炶皟銆傝緭鍏ユ硶搴旂敤涓庣紪杈戞缁戝畾鎴愬姛鍚庡彲姝ｅ父璋冪敤銆?
     *
     * @description 鍦ˋrkTS闈欐€佽皟鐢ㄤ腑锛岄潰鏉夸换鍔￠槦鍒楀凡婊℃垨绛夊緟鎸夊簭鎵ц瓒呮椂鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 璇风瓑寰呭厛鍓嶆搷浣滃畬鎴愬悗鍐嶉噸璇曘€?
     * @description 鍦ˋrkTS鍔ㄦ€佽皟鐢ㄤ腑锛屾棤娉曡幏寰楅潰鏉挎搷浣滅殑鎵ц椤哄簭鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 鍚屾璋冪敤鏃讹紝鑻ュ厛鍓嶆帓闃熺殑鎿嶄綔灏氭湭瀹屾垚锛屽垯绔嬪嵆澶辫触锛屼笉浼氶樆濉濲S绾跨▼绛夊緟锛涜绛夊緟鍏堝墠鎿嶄綔瀹屾垚鍚庡啀閲嶈瘯銆?
     * @returns { Promise<void> } Promise瀵硅薄锛屾棤杩斿洖缁撴灉銆?
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to the proxy input method.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800013 - window manager service error.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    show(): Promise<void>;

    /**
     * 闅愯棌褰撳墠杈撳叆娉曢潰鏉匡紝浣跨敤callback寮傛鍥炶皟銆?
     *
     * @description 鍦ˋrkTS闈欐€佽皟鐢ㄤ腑锛岄潰鏉夸换鍔￠槦鍒楀凡婊℃垨绛夊緟鎸夊簭鎵ц瓒呮椂鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 璇风瓑寰呭厛鍓嶆搷浣滃畬鎴愬悗鍐嶉噸璇曘€?
     * @description 鍦ˋrkTS鍔ㄦ€佽皟鐢ㄤ腑锛屾棤娉曡幏寰楅潰鏉挎搷浣滅殑鎵ц椤哄簭鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 鍚屾璋冪敤鏃讹紝鑻ュ厛鍓嶆帓闃熺殑鎿嶄綔灏氭湭瀹屾垚锛屽垯绔嬪嵆澶辫触锛屼笉浼氶樆濉濲S绾跨▼绛夊緟锛涜绛夊緟鍏堝墠鎿嶄綔瀹屾垚鍚庡啀閲嶈瘯銆?
     * @param { AsyncCallback<void> } callback - 鍥炶皟鍑芥暟銆傚綋闈㈡澘闅愯棌鎴愬姛锛宔rr涓簎ndefined锛屽惁鍒檈rr涓洪敊璇璞°€?
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @throws { BusinessError } 12800013 - window manager service error.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    hide(callback: AsyncCallback<void>): void;

    /**
     * 闅愯棌褰撳墠杈撳叆娉曢潰鏉匡紝浣跨敤promise寮傛鍥炶皟銆?
     *
     * @description 鍦ˋrkTS闈欐€佽皟鐢ㄤ腑锛岄潰鏉夸换鍔￠槦鍒楀凡婊℃垨绛夊緟鎸夊簭鎵ц瓒呮椂鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 璇风瓑寰呭厛鍓嶆搷浣滃畬鎴愬悗鍐嶉噸璇曘€?
     * @description 鍦ˋrkTS鍔ㄦ€佽皟鐢ㄤ腑锛屾棤娉曡幏寰楅潰鏉挎搷浣滅殑鎵ц椤哄簭鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 鍚屾璋冪敤鏃讹紝鑻ュ厛鍓嶆帓闃熺殑鎿嶄綔灏氭湭瀹屾垚锛屽垯绔嬪嵆澶辫触锛屼笉浼氶樆濉濲S绾跨▼绛夊緟锛涜绛夊緟鍏堝墠鎿嶄綔瀹屾垚鍚庡啀閲嶈瘯銆?
     * @returns { Promise<void> } Promise瀵硅薄锛屾棤杩斿洖缁撴灉銆?
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @throws { BusinessError } 12800013 - window manager service error.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    hide(): Promise<void>;

    /**
     * 鐩戝惉褰撳墠闈㈡澘鏄剧ず鐘舵€侊紝浣跨敤 callback 寮傛鍥炶皟銆?
     *
     * @param { 'show' } type - 鐩戝惉褰撳墠闈㈡澘鐨勭姸鎬佺被鍨嬶紝鍥哄畾鍙栧€间负'show'銆?
     * @param { function } callback - 鍥炶皟鍑芥暟銆?
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     */
    on(type: 'show', callback: () => void): void;

    /**
     * 鍙栨秷鐩戝惉褰撳墠闈㈡澘鐨勬樉绀虹姸鎬侊紝浣跨敤callback寮傛鍥炶皟銆?
     *
     * @param { 'show' } type - 鍙栨秷鐩戝惉褰撳墠闈㈡澘鐨勭姸鎬佺被鍨嬶紝鍥哄畾鍙栧€间负'show'銆?
     * @param { function } [callback] - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types; 3.Parameter verification failed.
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     */
    off(type: 'show', callback?: () => void): void;

    /**
     * 鐩戝惉褰撳墠闈㈡澘闅愯棌鐘舵€侊紝浣跨敤callback寮傛鍥炶皟銆?
     *
     * @param { 'hide' } type - 鐩戝惉褰撳墠闈㈡澘鐨勭姸鎬佺被鍨嬶紝鍥哄畾鍙栧€间负'hide'銆?
     * @param { function } callback - 鍥炶皟鍑芥暟銆?
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     */
    on(type: 'hide', callback: () => void): void;

    /**
     * 鍙栨秷鐩戝惉褰撳墠闈㈡澘鐨勯殣钘忕姸鎬侊紝浣跨敤callback寮傛鍥炶皟銆?
     *
     * @param { 'hide' } type - 瑕佸彇娑堢洃鍚殑褰撳墠闈㈡澘鐘舵€佺被鍨嬶紝鍥哄畾鍙栧€间负'hide'銆?
     * @param { function } [callback] - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types; 3.Parameter verification failed.
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     */
    off(type: 'hide', callback?: () => void): void;

    /**
     * 灏嗚緭鍏ユ硶搴旂敤鐨勯潰鏉跨姸鎬佹敼鍙樹负鍏朵粬[PanelFlag]{@link inputMethodEngine.PanelFlag}褰㈡€侊紝浠呭
     * [SOFT_KEYBOARD]{@link inputMethodEngine.PanelType}鐢熸晥銆?
     * <br>
     * <br> > **娉ㄦ剰**
     * <br> >
     * <br> > 褰撶洰鏍噁lag涓?6.1.0鐗堟湰鏂板鐨凢LAG_DETACHED鏃讹紝浠呴檺SOFT_KEYBOARD绫诲瀷闈㈡澘璋冪敤锛屽叾浠栫被鍨嬮潰鏉胯皟鐢ㄦ椂灏嗚繑鍥為敊璇爜12800027銆?
     *
     * @description 鍦ˋrkTS鍔ㄦ€佽皟鐢ㄤ腑锛屾棤娉曡幏寰楅潰鏉挎搷浣滅殑鎵ц椤哄簭鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     *     鍚屾璋冪敤鏃讹紝鑻ュ厛鍓嶆帓闃熺殑鎿嶄綔灏氭湭瀹屾垚锛屽垯绔嬪嵆澶辫触锛屼笉浼氶樆濉濲S绾跨▼绛夊緟锛涜绛夊緟鍏堝墠鎿嶄綔瀹屾垚鍚庡啀閲嶈瘯銆?@dynamiconly
     * @param { PanelFlag } flag - 鐩爣闈㈡澘鐘舵€佺被鍨嬨€?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types; 3.Parameter verification failed.
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @throws { BusinessError } 12800013 - window manager service error.
     * @throws { BusinessError } 12800017 - invalid panel type or panel flag. Possible causes:
     *     <br>1. Panel's type is not SOFT_KEYBOARD and the target flag is FLAG_DETACHED. [since 26.1.0]
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    changeFlag(flag: PanelFlag): void;

    /**
     * 灏嗚緭鍏ユ硶搴旂敤鐨勯潰鏉胯缃负闅愮妯″紡锛岄殣绉佹ā寮忎笉鍙褰曞睆銆佹埅灞忋€?
     *
     * @permission ohos.permission.PRIVACY_WINDOW
     * @param { boolean } isPrivacyMode - 鏄惁璁剧疆闅愮妯″紡銆?br/>- 鍊间负true锛岃〃绀哄皢璁剧疆涓洪殣绉佹ā寮忋€?br/>- 鍊间负false锛岃〃绀哄皢璁剧疆涓洪潪闅愮妯″紡銆?
     * @throws { BusinessError } 201 - Permission verification failed. The application does not have the permission required to call the API.
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types.
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @throws { BusinessError } 12800013 - window manager service error.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 11 dynamic
     * @since 23 static
     */
    setPrivacyMode(isPrivacyMode: boolean): void;

    /**
     * 棰勮缃緭鍏ユ硶搴旂敤妯珫灞忓ぇ灏忋€傛帴鍙ｈ皟鐢ㄥ畬姣曡〃绀篴djust璇锋眰宸叉彁浜ゅ埌杈撳叆娉曟鏋讹紝涓嶈〃绀烘墽琛屽畬姣曘€?
     * <br>
     * <br> > **璇存槑:**
     * <br> >
     * <br> > 浠呯敤浜嶴OFT_KEYBOARD绫诲瀷锛岀姸鎬佷负FLG_FIXED銆丗LG_FLOATING鎴朏LAG_DETACHED鐨勯潰鏉裤€?
     * <br> >
     * <br> > 姝ゆ帴鍙ｄ负鍚屾鎺ュ彛锛屾帴鍙ｈ繑鍥炴垚鍔熶粎浠ｈ〃绯荤粺渚ф敹鍒拌缃殑璇锋眰锛屼笉浠ｈ〃璁剧疆瀹屾垚銆傚鏋滈渶瑕佹劅鐭ユ墽琛岃繃绋嬩腑鐨勫紓甯革紝寤鸿浣跨敤
     * <br> > [updatePanelRect]{@link inputMethodEngine.Panel.updatePanelRect(flag: PanelFlag, rect: PanelRect)}鎴?
     * <br> > [updatePanelRectSync]{@link inputMethodEngine.Panel.updatePanelRectSync(flag: PanelFlag, rect: PanelRect)}銆?
     * <br> >
     * <br> > 鎵嬫満鐨凱anelFlag鏄疐LG_FLOATING涓旈潰鏉垮搴﹀湪0~288vp涔嬮棿鏃讹紝闈㈡澘搴曢儴鍔熻兘閿皢闅忛潰鏉垮搴﹀姩鎬佽皟鏁村ぇ灏忥紝涓轰簡淇濊瘉鏈€浣崇敤鎴蜂綋楠岋紝寤鸿闈㈡澘瀹藉害涓嶅皬浜?0vp銆?
     *
     * @description 鍦ˋrkTS闈欐€佽皟鐢ㄤ腑锛岄潰鏉夸换鍔￠槦鍒楀凡婊℃垨绛夊緟鎸夊簭鎵ц瓒呮椂鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 璇风瓑寰呭厛鍓嶆搷浣滃畬鎴愬悗鍐嶉噸璇曘€?
     * @description 鍦ˋrkTS鍔ㄦ€佽皟鐢ㄤ腑锛屾棤娉曡幏寰楅潰鏉挎搷浣滅殑鎵ц椤哄簭鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 鍚屾璋冪敤鏃讹紝鑻ュ厛鍓嶆帓闃熺殑鎿嶄綔灏氭湭瀹屾垚锛屽垯绔嬪嵆澶辫触锛屼笉浼氶樆濉濲S绾跨▼绛夊緟锛涜绛夊緟鍏堝墠鎿嶄綔瀹屾垚鍚庡啀閲嶈瘯銆?
     * @param { PanelFlag } flag - 鐩爣闈㈡澘鐘舵€佺被鍨嬨€傜被鍨嬩负FLG_FIXED鎴朏LG_FLOATING銆?
     * @param { PanelRect } rect - 鐩爣闈㈡澘妯睆鐘舵€佸強绔栧睆鐘舵€佺殑妯潗鏍囷紝绾靛潗鏍囷紝瀹藉害浠ュ強楂樺害銆傚浐瀹氭€侊細楂樺害涓嶈兘瓒呰繃灞忓箷楂樺害鐨?0%锛屽搴︿笉鑳借秴杩囧睆骞曞搴︼紱鎮诞鎬侊細楂樺害涓嶈兘瓒呰繃灞忓箷楂樺害锛屽搴︿笉鑳借秴杩囧睆骞曞搴︺€?
     *     瓒呭嚭鑼冨洿鏃惰繑鍥為敊璇爜401銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types; 3.Parameter verification failed.
     * @throws { BusinessError } 12800013 - window manager service error.
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 12 dynamic
     * @since 23 static
     */
    adjustPanelRect(flag: PanelFlag, rect: PanelRect): void;

    /**
     * 棰勮缃緭鍏ユ硶搴旂敤妯珫灞忓ぇ灏忋€佷綅缃€佽嚜瀹氫箟閬胯鍖哄煙浠ュ強鐑尯銆?
     * <br>
     * <br> > **璇存槑:**
     * <br> >
     * <br> > 浠呯敤浜嶴OFT_KEYBOARD绫诲瀷锛岀姸鎬佷负FLG_FIXED銆丗LG_FLOATING鎴朏LAG_DETACHED鐨勯潰鏉裤€傛鎺ュ彛鍏煎
     * <br> > [adjustPanelRect]{@link inputMethodEngine.Panel.adjustPanelRect(flag: PanelFlag, rect: PanelRect)}鐨勮皟鐢ㄦ柟娉曪紝鑻ュ叆鍙俽ect
     * <br> > 浠呭～鍐欏睘鎬andscapeRect鍜宲ortraitRect锛屽垯榛樿璋冪敤
     * <br> > [adjustPanelRect]{@link inputMethodEngine.Panel.adjustPanelRect(flag: PanelFlag, rect: PanelRect)}銆?
     * <br> >
     * <br> > 姝ゆ帴鍙ｄ负鍚屾鎺ュ彛锛屾帴鍙ｈ繑鍥炴垚鍔熶粎浠ｈ〃绯荤粺渚ф敹鍒拌缃殑璇锋眰锛屼笉浠ｈ〃璁剧疆瀹屾垚銆傚鏋滈渶瑕佹劅鐭ユ墽琛岃繃绋嬩腑鐨勫紓甯革紝寤鸿浣跨敤
     * <br> > [updatePanelRect]{@link inputMethodEngine.Panel.updatePanelRect(flag: PanelFlag, rect: EnhancedPanelRect)}鎴?
     * <br> > [updatePanelRectSync]{@link inputMethodEngine.Panel.updatePanelRectSync(flag: PanelFlag, rect: EnhancedPanelRect)}
     * <br> > 銆?
     * <br> >
     * <br> > 鎵嬫満鐨凱anelFlag鏄疐LG_FLOATING涓旈潰鏉垮搴﹀湪0~288vp涔嬮棿鏃讹紝闈㈡澘搴曢儴鍔熻兘閿皢闅忛潰鏉垮搴﹀姩鎬佽皟鏁村ぇ灏忥紝涓轰簡淇濊瘉鏈€浣崇敤鎴蜂綋楠岋紝寤鸿闈㈡澘瀹藉害涓嶅皬浜?0vp銆?
     * <br> >
     * <br> > 褰揷om.ohos.sceneboard杩涚▼涓嶅瓨鍦ㄦ椂锛岃緭鍏ユ硶鐑尯鐢熸晥鑼冨洿淇濇寔鍜岃蒋閿洏鍖哄煙涓€鑷淬€?
     *
     * @description 鍦ˋrkTS闈欐€佽皟鐢ㄤ腑锛岄潰鏉夸换鍔￠槦鍒楀凡婊℃垨绛夊緟鎸夊簭鎵ц瓒呮椂鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 璇风瓑寰呭厛鍓嶆搷浣滃畬鎴愬悗鍐嶉噸璇曘€?
     * @description 鍦ˋrkTS鍔ㄦ€佽皟鐢ㄤ腑锛屾棤娉曡幏寰楅潰鏉挎搷浣滅殑鎵ц椤哄簭鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 鍚屾璋冪敤鏃讹紝鑻ュ厛鍓嶆帓闃熺殑鎿嶄綔灏氭湭瀹屾垚锛屽垯绔嬪嵆澶辫触锛屼笉浼氶樆濉濲S绾跨▼绛夊緟锛涜绛夊緟鍏堝墠鎿嶄綔瀹屾垚鍚庡啀閲嶈瘯銆?
     * @param { PanelFlag } flag - 鐩爣闈㈡澘鐘舵€佺被鍨嬨€傜被鍨嬩负FLG_FIXED鎴朏LG_FLOATING銆?
     * @param { EnhancedPanelRect } rect - 鐩爣闈㈡澘妯睆鐘舵€佸強绔栧睆鐘舵€佺殑浣嶇疆銆佸ぇ灏忋€侀伩璁╁尯鍩熶互鍙婄儹鍖恒€?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types; 3.Parameter verification failed.
     * @throws { BusinessError } 12800013 - window manager service error.
     * @throws { BusinessError } 12800017 - invalid panel type or panel flag.
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 15 dynamic
     * @since 23 static
     */
    adjustPanelRect(flag: PanelFlag, rect: EnhancedPanelRect): void;

    /**
     * 棰勮缃緭鍏ユ硶搴旂敤妯珫灞忓ぇ灏忋€備娇鐢≒romise寮傛鍥炶皟銆?
     * <br>
     * <br> > **璇存槑:**
     * <br> >
     * <br> > 浠呯敤浜嶴OFT_KEYBOARD绫诲瀷锛岀姸鎬佷负FLG_FIXED銆丗LG_FLOATING鎴朏LAG_DETACHED鐨勯潰鏉裤€?
     * <br> >
     * <br> > 姝ゆ帴鍙ｄ负寮傛鎺ュ彛锛屾帴鍙ｈ繑鍥炰粎浠ｈ〃绯荤粺渚ф敹鍒拌缃殑璇锋眰锛屼笉浠ｈ〃宸插畬鎴愯缃€?
     * <br> >
     * <br> > 鎵嬫満鐨凱anelFlag鏄疐LG_FLOATING涓旈潰鏉垮搴﹀湪0~288vp涔嬮棿鏃讹紝闈㈡澘搴曢儴鍔熻兘閿皢闅忛潰鏉垮搴﹀姩鎬佽皟鏁村ぇ灏忥紝涓轰簡淇濊瘉鏈€浣崇敤鎴蜂綋楠岋紝寤鸿闈㈡澘瀹藉害涓嶅皬浜?0vp銆?
     *
     * @description 鍦ˋrkTS闈欐€佽皟鐢ㄤ腑锛岄潰鏉夸换鍔￠槦鍒楀凡婊℃垨绛夊緟鎸夊簭鎵ц瓒呮椂鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 璇风瓑寰呭厛鍓嶆搷浣滃畬鎴愬悗鍐嶉噸璇曘€?
     * @description 鍦ˋrkTS鍔ㄦ€佽皟鐢ㄤ腑锛屾棤娉曡幏寰楅潰鏉挎搷浣滅殑鎵ц椤哄簭鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 鍚屾璋冪敤鏃讹紝鑻ュ厛鍓嶆帓闃熺殑鎿嶄綔灏氭湭瀹屾垚锛屽垯绔嬪嵆澶辫触锛屼笉浼氶樆濉濲S绾跨▼绛夊緟锛涜绛夊緟鍏堝墠鎿嶄綔瀹屾垚鍚庡啀閲嶈瘯銆?
     * @param { PanelFlag } flag - 鐩爣闈㈡澘鐘舵€佺被鍨嬨€傜被鍨嬩负FLG_FIXED鎴朏LG_FLOATING銆?
     * @param { PanelRect } rect - 鐩爣闈㈡澘妯睆鐘舵€佸強绔栧睆鐘舵€佺殑妯潗鏍囷紝绾靛潗鏍囷紝瀹藉害浠ュ強楂樺害銆傚浐瀹氭€侊細楂樺害涓嶈兘瓒呰繃灞忓箷楂樺害鐨?0%锛屽搴︿笉鑳借秴杩囧睆骞曞搴︼紱鎮诞鎬侊細楂樺害涓嶈兘瓒呰繃灞忓箷楂樺害锛屽搴︿笉鑳借秴杩囧睆骞曞搴︺€?
     *     瓒呭嚭鑼冨洿鏃惰繑鍥為敊璇爜401銆?
     * @returns { Promise<void> } Promise瀵硅薄锛屾棤杩斿洖缁撴灉銆?
     * @throws { BusinessError } 12800013 - window manager service error.
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.0.0 dynamic&static
     */
    updatePanelRect(flag: PanelFlag, rect: PanelRect): Promise<void>;

    /**
     * 棰勮缃緭鍏ユ硶搴旂敤妯珫灞忓ぇ灏忋€佷綅缃€佽嚜瀹氫箟閬胯鍖哄煙浠ュ強鐑尯銆備娇鐢≒romise寮傛鍥炶皟銆?
     * <br>
     * <br> > **璇存槑:**
     * <br> >
     * <br> > 浠呯敤浜嶴OFT_KEYBOARD绫诲瀷锛岀姸鎬佷负FLG_FIXED銆丗LG_FLOATING鎴朏LAG_DETACHED鐨勯潰鏉裤€傛鎺ュ彛鍏煎
     * <br> > [adjustPanelRect]{@link inputMethodEngine.Panel.adjustPanelRect(flag: PanelFlag, rect: PanelRect)}鐨勮皟鐢ㄦ柟娉曪紝鑻ュ叆鍙俽ect
     * <br> > 浠呭～鍐欏睘鎬andscapeRect鍜宲ortraitRect锛屽垯榛樿璋冪敤
     * <br> > [adjustPanelRect]{@link inputMethodEngine.Panel.adjustPanelRect(flag: PanelFlag, rect: PanelRect)}銆?
     * <br> >
     * <br> > 姝ゆ帴鍙ｄ负寮傛鎺ュ彛锛屾帴鍙ｈ繑鍥炰粎浠ｈ〃绯荤粺渚ф敹鍒拌缃殑璇锋眰锛屼笉浠ｈ〃宸插畬鎴愯缃€?
     * <br> >
     * <br> > 鎵嬫満鐨凱anelFlag鏄疐LG_FLOATING涓旈潰鏉垮搴﹀湪0~288vp涔嬮棿鏃讹紝闈㈡澘搴曢儴鍔熻兘閿皢闅忛潰鏉垮搴﹀姩鎬佽皟鏁村ぇ灏忥紝涓轰簡淇濊瘉鏈€浣崇敤鎴蜂綋楠岋紝寤鸿闈㈡澘瀹藉害涓嶅皬浜?0vp銆?
     * <br> >
     * <br> > 褰揷om.ohos.sceneboard杩涚▼涓嶅瓨鍦ㄦ椂锛岃緭鍏ユ硶鐑尯鐢熸晥鑼冨洿淇濇寔鍜岃蒋閿洏鍖哄煙涓€鑷淬€?
     *
     * @description 鍦ˋrkTS闈欐€佽皟鐢ㄤ腑锛岄潰鏉夸换鍔￠槦鍒楀凡婊℃垨绛夊緟鎸夊簭鎵ц瓒呮椂鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 璇风瓑寰呭厛鍓嶆搷浣滃畬鎴愬悗鍐嶉噸璇曘€?
     * @description 鍦ˋrkTS鍔ㄦ€佽皟鐢ㄤ腑锛屾棤娉曡幏寰楅潰鏉挎搷浣滅殑鎵ц椤哄簭鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 鍚屾璋冪敤鏃讹紝鑻ュ厛鍓嶆帓闃熺殑鎿嶄綔灏氭湭瀹屾垚锛屽垯绔嬪嵆澶辫触锛屼笉浼氶樆濉濲S绾跨▼绛夊緟锛涜绛夊緟鍏堝墠鎿嶄綔瀹屾垚鍚庡啀閲嶈瘯銆?
     * @param { PanelFlag } flag - 鐩爣闈㈡澘鐘舵€佺被鍨嬨€傜被鍨嬩负FLG_FIXED鎴朏LG_FLOATING銆?
     * @param { EnhancedPanelRect } rect - 鐩爣闈㈡澘妯睆鐘舵€佸強绔栧睆鐘舵€佺殑浣嶇疆銆佸ぇ灏忋€侀伩璁╁尯鍩熶互鍙婄儹鍖恒€?
     * @returns { Promise<void> } Promise瀵硅薄锛屾棤杩斿洖缁撴灉銆?
     * @throws { BusinessError } 12800013 - window manager service error.
     * @throws { BusinessError } 12800017 - invalid panel type or panel flag.
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.0.0 dynamic&static
     */
    updatePanelRect(flag: PanelFlag, rect: EnhancedPanelRect): Promise<void>;

    /**
     * 棰勮缃緭鍏ユ硶搴旂敤妯珫灞忓ぇ灏忋€?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 鍚屾鎺ュ彛闃诲涓荤嚎绋嬶紝瀹规槗褰卞搷UI浜や簰锛岄渶璋ㄦ厧浣跨敤銆傚缓璁紭鍏堜娇鐢ㄥ搴旂殑寮傛鎺ュ彛
     * <br> > [updatePanelRect]{@link inputMethodEngine.Panel.updatePanelRect(flag: PanelFlag, rect: PanelRect)}銆?
     * <br> >
     * <br> > 浠呯敤浜嶴OFT_KEYBOARD绫诲瀷锛岀姸鎬佷负FLG_FIXED銆丗LG_FLOATING鎴朏LAG_DETACHED鐨勯潰鏉裤€?
     * <br> >
     * <br> > 姝ゆ帴鍙ｄ负鍚屾鎺ュ彛锛屾帴鍙ｈ繑鍥炰唬琛ㄧ郴缁熶晶鏀跺埌璁剧疆鐨勮姹傦紝骞跺凡瀹屾垚璁剧疆銆?
     * <br> >
     * <br> > 鎵嬫満鐨凱anelFlag鏄疐LG_FLOATING涓旈潰鏉垮搴﹀湪0~288vp涔嬮棿鏃讹紝闈㈡澘搴曢儴鍔熻兘閿皢闅忛潰鏉垮搴﹀姩鎬佽皟鏁村ぇ灏忥紝涓轰簡淇濊瘉鏈€浣崇敤鎴蜂綋楠岋紝寤鸿闈㈡澘瀹藉害涓嶅皬浜?0vp銆?
     *
     * @description 鍦ˋrkTS闈欐€佽皟鐢ㄤ腑锛岄潰鏉夸换鍔￠槦鍒楀凡婊℃垨绛夊緟鎸夊簭鎵ц瓒呮椂鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 璇风瓑寰呭厛鍓嶆搷浣滃畬鎴愬悗鍐嶉噸璇曘€?
     * @description 鍦ˋrkTS鍔ㄦ€佽皟鐢ㄤ腑锛屾棤娉曡幏寰楅潰鏉挎搷浣滅殑鎵ц椤哄簭鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 鍚屾璋冪敤鏃讹紝鑻ュ厛鍓嶆帓闃熺殑鎿嶄綔灏氭湭瀹屾垚锛屽垯绔嬪嵆澶辫触锛屼笉浼氶樆濉濲S绾跨▼绛夊緟锛涜绛夊緟鍏堝墠鎿嶄綔瀹屾垚鍚庡啀閲嶈瘯銆?
     * @param { PanelFlag } flag - 鐩爣闈㈡澘鐘舵€佺被鍨嬨€傜被鍨嬩负FLG_FIXED鎴朏LG_FLOATING銆?
     * @param { PanelRect } rect - 鐩爣闈㈡澘妯睆鐘舵€佸強绔栧睆鐘舵€佺殑妯潗鏍囷紝绾靛潗鏍囷紝瀹藉害浠ュ強楂樺害銆傚浐瀹氭€侊細楂樺害涓嶈兘瓒呰繃灞忓箷楂樺害鐨?0%锛屽搴︿笉鑳借秴杩囧睆骞曞搴︼紱鎮诞鎬侊細楂樺害涓嶈兘瓒呰繃灞忓箷楂樺害锛屽搴︿笉鑳借秴杩囧睆骞曞搴︺€?
     *     瓒呭嚭鑼冨洿鏃惰繑鍥為敊璇爜401銆?
     * @throws { BusinessError } 12800013 - window manager service error.
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.0.0 dynamic&static
     */
    updatePanelRectSync(flag: PanelFlag, rect: PanelRect): void;

    /**
     * 棰勮缃緭鍏ユ硶搴旂敤妯珫灞忓ぇ灏忋€佷綅缃€佽嚜瀹氫箟閬胯鍖哄煙浠ュ強鐑尯銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 鍚屾鎺ュ彛闃诲涓荤嚎绋嬶紝瀹规槗褰卞搷UI浜や簰锛岄渶璋ㄦ厧浣跨敤銆傚缓璁紭鍏堜娇鐢ㄥ搴旂殑寮傛鎺ュ彛
     * <br> > [updatePanelRect]{@link inputMethodEngine.Panel.updatePanelRect(flag: PanelFlag, rect: PanelRect)}銆?
     * <br> >
     * <br> > 浠呯敤浜嶴OFT_KEYBOARD绫诲瀷锛岀姸鎬佷负FLG_FIXED銆丗LG_FLOATING鎴朏LAG_DETACHED鐨勯潰鏉裤€傛鎺ュ彛鍏煎
     * <br> > [adjustPanelRect]{@link inputMethodEngine.Panel.adjustPanelRect(flag: PanelFlag, rect: PanelRect)}鐨勮皟鐢ㄦ柟娉曪紝鑻ュ叆鍙俽ect
     * <br> > 浠呭～鍐欏睘鎬andscapeRect鍜宲ortraitRect锛屽垯榛樿璋冪敤
     * <br> > [adjustPanelRect]{@link inputMethodEngine.Panel.adjustPanelRect(flag: PanelFlag, rect: PanelRect)}銆?
     * <br> >
     * <br> > 姝ゆ帴鍙ｄ负鍚屾鎺ュ彛锛屾帴鍙ｈ繑鍥炰唬琛ㄧ郴缁熶晶鏀跺埌璁剧疆鐨勮姹傦紝骞跺凡瀹屾垚璁剧疆銆?
     * <br> >
     * <br> > 鎵嬫満鐨凱anelFlag鏄疐LG_FLOATING涓旈潰鏉垮搴﹀湪0~288vp涔嬮棿鏃讹紝闈㈡澘搴曢儴鍔熻兘閿皢闅忛潰鏉垮搴﹀姩鎬佽皟鏁村ぇ灏忥紝涓轰簡淇濊瘉鏈€浣崇敤鎴蜂綋楠岋紝寤鸿闈㈡澘瀹藉害涓嶅皬浜?0vp銆?
     * <br> >
     * <br> > 褰揷om.ohos.sceneboard杩涚▼涓嶅瓨鍦ㄦ椂锛岃緭鍏ユ硶鐑尯鐢熸晥鑼冨洿淇濇寔鍜岃蒋閿洏鍖哄煙涓€鑷淬€?
     *
     * @description 鍦ˋrkTS闈欐€佽皟鐢ㄤ腑锛岄潰鏉夸换鍔￠槦鍒楀凡婊℃垨绛夊緟鎸夊簭鎵ц瓒呮椂鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 璇风瓑寰呭厛鍓嶆搷浣滃畬鎴愬悗鍐嶉噸璇曘€?
     * @description 鍦ˋrkTS鍔ㄦ€佽皟鐢ㄤ腑锛屾棤娉曡幏寰楅潰鏉挎搷浣滅殑鎵ц椤哄簭鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 鍚屾璋冪敤鏃讹紝鑻ュ厛鍓嶆帓闃熺殑鎿嶄綔灏氭湭瀹屾垚锛屽垯绔嬪嵆澶辫触锛屼笉浼氶樆濉濲S绾跨▼绛夊緟锛涜绛夊緟鍏堝墠鎿嶄綔瀹屾垚鍚庡啀閲嶈瘯銆?
     * @param { PanelFlag } flag - 鐩爣闈㈡澘鐘舵€佺被鍨嬨€傜被鍨嬩负FLG_FIXED鎴朏LG_FLOATING銆?
     * @param { EnhancedPanelRect } rect - 鐩爣闈㈡澘妯睆鐘舵€佸強绔栧睆鐘舵€佺殑浣嶇疆銆佸ぇ灏忋€侀伩璁╁尯鍩熶互鍙婄儹鍖恒€?
     * @throws { BusinessError } 12800013 - window manager service error.
     * @throws { BusinessError } 12800017 - invalid panel type or panel flag.
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.0.0 dynamic&static
     */
    updatePanelRectSync(flag: PanelFlag, rect: EnhancedPanelRect): void;

    /**
     * 鏇存柊褰撳墠鐘舵€佷笅杈撳叆娉曢潰鏉垮唴鐨勭儹鍖恒€?
     * <br>
     * <br> > **璇存槑:**
     * <br> >
     * <br> > 浠呯敤浜嶴OFT_KEYBOARD绫诲瀷锛岀姸鎬佷负FLG_FIXED銆丗LG_FLOATING鎴朏LAG_DETACHED鐨勯潰鏉裤€?
     * <br> >
     * <br> > 姝ゆ帴鍙ｄ负鍚屾鎺ュ彛锛屾帴鍙ｈ繑鍥炰粎浠ｈ〃绯荤粺渚ф敹鍒版洿鏂扮儹鍖虹殑璇锋眰锛屼笉浠ｈ〃宸插畬鎴愮儹鍖烘洿鏂般€?
     * <br> >
     * <br> > 褰揷om.ohos.sceneboard杩涚▼涓嶅瓨鍦ㄦ椂锛岃緭鍏ユ硶鐑尯鐢熸晥鑼冨洿淇濇寔鍜岃蒋閿洏鍖哄煙涓€鑷淬€?
     *
     * @description 鍦ˋrkTS闈欐€佽皟鐢ㄤ腑锛岄潰鏉夸换鍔￠槦鍒楀凡婊℃垨绛夊緟鎸夊簭鎵ц瓒呮椂鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 璇风瓑寰呭厛鍓嶆搷浣滃畬鎴愬悗鍐嶉噸璇曘€?
     * @description 鍦ˋrkTS鍔ㄦ€佽皟鐢ㄤ腑锛屾棤娉曡幏寰楅潰鏉挎搷浣滅殑鎵ц椤哄簭鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 鍚屾璋冪敤鏃讹紝鑻ュ厛鍓嶆帓闃熺殑鎿嶄綔灏氭湭瀹屾垚锛屽垯绔嬪嵆澶辫触锛屼笉浼氶樆濉濲S绾跨▼绛夊緟锛涜绛夊緟鍏堝墠鎿嶄綔瀹屾垚鍚庡啀閲嶈瘯銆?
     * @param { Array<window.Rect> } inputRegion - 闈㈡澘鍐呮帴鏀惰緭鍏ヤ簨浠剁殑鍖哄煙銆?br/>- 鏁扮粍澶у皬闄愬埗涓篬1, 4]銆?br/>- 浼犲叆鐨勭儹鍖轰綅缃槸鐩稿浜庤緭鍏ユ硶闈㈡澘绐楀彛宸﹂《鐐圭殑浣嶇疆銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Mandatory parameters are left unspecified; 2.Incorrect parameter types; 3.Parameter verification failed.
     * @throws { BusinessError } 12800013 - window manager service error.
     * @throws { BusinessError } 12800017 - invalid panel type or panel flag.
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 15 dynamic
     * @since 23 static
     */
    updateRegion(inputRegion: Array<window.Rect>): void;

    /**
     * 鐩戝惉褰撳墠闈㈡澘澶у皬鍙樺寲锛屼娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br> > **璇存槑:**
     * <br> >
     * <br> > 浠呯敤浜嶴OFT_KEYBOARD绫诲瀷锛岀姸鎬佷负FLG_FIXED銆丗LG_FLOATING鎴朏LAG_DETACHED鐨勯潰鏉裤€傝緭鍏ユ硶閫氳繃adjustPanelRect()绛夋帴鍙ｅ闈㈡澘澶у皬杩涜璋冭妭鏃讹紝绯荤粺浼氭牴鎹竴瀹氳鍒欐牎楠岃绠楀嚭鏈€缁堢殑鏁板€硷紙渚嬪瓒呭嚭灞忓箷绛夊満鏅?
     * <br> > 锛夛紝杈撳叆娉曞簲鐢ㄥ彲閫氳繃璇ュ洖璋冭幏鍙栫殑鐪熷疄闈㈡澘澶у皬锛屽畬鎴愭渶缁堢殑闈㈡澘甯冨眬鍒锋柊銆?
     * <br> >
     * <br> > -  浠嶢PI version 12-14寮€濮嬫敮鎸侊紝姝ゆ帴鍙ｅ洖璋冨嚱鏁颁腑浠呭寘鍚玔window.Size]{@link @ohos.window:window.Size}绫诲瀷鐨勫繀閫夊弬鏁般€?
     * <br> >
     * <br> > -  浠嶢PI version 15璧凤紝璋冪敤
     * <br> > [adjustPanelRect]{@link inputMethodEngine.Panel.adjustPanelRect(flag: PanelFlag, rect: EnhancedPanelRect)}鎺ュ彛鍚庯紝姝?
     * <br> > 鎺ュ彛鍥炶皟鍑芥暟澧炲姞[KeyboardArea]{@link inputMethodEngine.KeyboardArea}绫诲瀷鐨勫彲閫夊弬鏁般€?
     *
     * @param { 'sizeChange' } type - 鐩戝惉褰撳墠闈㈡澘鐨勫ぇ灏忔槸鍚︿骇鐢熷彉鍖栵紝鍥哄畾鍊间负'sizeChange'銆?
     * @param { Callback<window.Size> } callback - 鍥炶皟鍑芥暟銆傝繑鍥炲綋鍓嶈蒋閿洏闈㈡澘鐨勫ぇ灏忥紝鍖呭惈瀹藉害鍜岄珮搴﹀€笺€?[since 12 - 14]
     * @param { SizeChangeCallback } callback - 鍥炶皟鍑芥暟銆傝繑鍥炲綋鍓嶈蒋閿洏闈㈡澘鐨勫ぇ灏忥紝鍖呭惈瀹藉害鍜岄珮搴﹀€笺€?[since 15]
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 12 dynamic
     */
    on(type: 'sizeChange', callback: SizeChangeCallback): void;

    /**
     * 鍙栨秷鐩戝惉褰撳墠闈㈡澘澶у皬鍙樺寲锛屼娇鐢╟allback寮傛鍥炶皟銆?
     * <br>
     * <br> > **璇存槑:**
     * <br> >
     * <br> > 浠呯敤浜嶴OFT_KEYBOARD绫诲瀷锛岀姸鎬佷负FLG_FIXED銆丗LG_FLOATING鎴朏LAG_DETACHED鐨勯潰鏉裤€傝緭鍏ユ硶閫氳繃adjustPanelRect()绛夋帴鍙ｅ闈㈡澘澶у皬杩涜璋冭妭鏃讹紝绯荤粺浼氭牴鎹竴瀹氳鍒欐牎楠岃绠楀嚭鏈€缁堢殑鏁板€硷紙渚嬪瓒呭嚭灞忓箷绛夊満鏅?
     * <br> > 锛夛紝杈撳叆娉曞簲鐢ㄥ彲閫氳繃璇ュ洖璋冭幏鍙栫殑鐪熷疄闈㈡澘澶у皬锛屽畬鎴愭渶缁堢殑闈㈡澘甯冨眬鍒锋柊銆?
     * <br> >
     * <br> > -  浠嶢PI version 12-14寮€濮嬫敮鎸侊紝姝ゆ帴鍙ｅ洖璋冨嚱鏁颁腑浠呭寘鍚玔window.Size]{@link @ohos.window:window.Size}绫诲瀷鐨勫繀閫夊弬鏁般€?
     * <br> >
     * <br> > -  浠嶢PI version 15璧凤紝璋冪敤
     * <br> > [adjustPanelRect]{@link inputMethodEngine.Panel.adjustPanelRect(flag: PanelFlag, rect: EnhancedPanelRect)}鎺ュ彛鍚庯紝姝?
     * <br> > 鎺ュ彛鍥炶皟鍑芥暟澧炲姞[KeyboardArea]{@link inputMethodEngine.KeyboardArea}绫诲瀷鐨勫彲閫夊弬鏁般€?
     *
     * @param { 'sizeChange' } type - 鐩戝惉褰撳墠闈㈡澘鐨勫ぇ灏忔槸鍚︿骇鐢熷彉鍖栵紝鍥哄畾鍙栧€间负'sizeChange'銆?
     * @param { ?Callback<window.Size> } [callback] - 鍥炶皟鍑芥暟銆傝繑鍥炲綋鍓嶈蒋閿洏闈㈡澘鐨勫ぇ灏忥紝鍖呭惈瀹藉害鍜岄珮搴﹀€笺€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨
     *     浠躲€?[since 12 - 14]
     * @param { ?SizeChangeCallback } [callback] - 鍥炶皟鍑芥暟銆傝繑鍥炲綋鍓嶈蒋閿洏闈㈡澘鐨勫ぇ灏忥紝鍖呭惈瀹藉害鍜岄珮搴﹀€笺€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?[since 15]
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 12 dynamic
     */
    off(type: 'sizeChange', callback?: SizeChangeCallback): void;

    /**
     * 閫氳繃Panel瀹炰緥鐩戝惉褰撳墠闈㈡澘澶у皬鍙樺寲锛屽湪鍙樺寲鍙戠敓鏃堕€氳繃callback寮傛鍥炶皟銆?
     * <br>
     * <br> > **璇存槑:**
     * <br> >
     * <br> > 浠呯敤浜嶴OFT_KEYBOARD绫诲瀷锛岀姸鎬佷负FLG_FIXED銆丗LG_FLOATING鎴朏LAG_DETACHED鐨勯潰鏉裤€?
     * 杈撳叆娉曢€氳繃[adjustPanelRect](./js-apis-inputmethodengine.md#adjustpanelrect15)绛夋帴鍙ｅ闈㈡澘澶у皬杩涜璋冭妭鏃?
     * 绯荤粺浼氭牴鎹竴瀹氳鍒欐牎楠岃绠楀嚭鏈€缁堢殑鏁板€硷紙渚嬪锛氳秴鍑哄睆骞曠瓑鍦烘櫙锛夈€傝緭鍏ユ硶搴旂敤鍙€氳繃璇ュ洖璋冭幏鍙栨渶缁堢殑闈㈡澘澶у皬锛屽畬鎴愭渶缁堢殑闈㈡澘甯冨眬鍒锋柊銆?
     *
     * @param { 'sizeUpdate' } type - 鐩戝惉褰撳墠闈㈡澘鐨勫ぇ灏忔槸鍚︿骇鐢熷彉鍖栵紝鍥哄畾鍙栧€间负'sizeUpdate'銆?
     * @param { SizeUpdateCallback } callback - 闈㈡澘澶у皬鍙樺寲鏃剁殑鍥炶皟锛屽弬鏁板寘鍚綋鍓嶈蒋閿洏闈㈡澘鐨勫搴﹀拰楂樺害銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @systemapi
     * @since 14 dynamic
     */
    on(type: 'sizeUpdate', callback: SizeUpdateCallback): void;

    /**
     * 閫氳繃Panel瀹炰緥鍙栨秷鐩戝惉褰撳墠闈㈡澘澶у皬鍙樺寲锛屽仠姝allback寮傛鍥炶皟銆?
     * <br>
     * <br> > **璇存槑:**
     * <br> >
     * <br> > 浠呯敤浜嶴OFT_KEYBOARD绫诲瀷锛岀姸鎬佷负FLG_FIXED銆丗LG_FLOATING鎴朏LAG_DETACHED鐨勯潰鏉裤€?
     *
     * @param { 'sizeUpdate' } type - 鍙栨秷鐩戝惉褰撳墠闈㈡澘鐨勫ぇ灏忔槸鍚︿骇鐢熷彉鍖栵紝鍥哄畾鍊间负'sizeUpdate'銆?
     * @param { ?SizeUpdateCallback } [callback] - 鍥炶皟鍑芥暟銆傜敤浜庢寚瀹氳鍙栨秷鐩戝惉鐨勫洖璋冨嚱鏁帮紝濡傛灉涓嶅～鍒欏彇娑堟墍鏈塻izeUpdate鐩戝惉銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @systemapi
     * @since 14 dynamic
     */
    off(type: 'sizeUpdate', callback?: SizeUpdateCallback): void;

    /**
     * 璁剧疆杈撳叆娉曞簲鐢ㄧ殑娌夋蹈妯″紡銆傚彧鑳借缃负涓嶄娇鐢ㄦ矇娴告ā寮?NONE_IMMERSIVE)銆佹祬鑹叉矇娴告ā寮?LIGHT_IMMERSIVE)鎴栨繁鑹叉矇娴告ā寮?DARK_IMMERSIVE)銆?
     *
     * @description 鍦ˋrkTS闈欐€佽皟鐢ㄤ腑锛岄潰鏉夸换鍔￠槦鍒楀凡婊℃垨绛夊緟鎸夊簭鎵ц瓒呮椂鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 璇风瓑寰呭厛鍓嶆搷浣滃畬鎴愬悗鍐嶉噸璇曘€?
     * @description 鍦ˋrkTS鍔ㄦ€佽皟鐢ㄤ腑锛屾棤娉曡幏寰楅潰鏉挎搷浣滅殑鎵ц椤哄簭鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 鍚屾璋冪敤鏃讹紝鑻ュ厛鍓嶆帓闃熺殑鎿嶄綔灏氭湭瀹屾垚锛屽垯绔嬪嵆澶辫触锛屼笉浼氶樆濉濲S绾跨▼绛夊緟锛涜绛夊緟鍏堝墠鎿嶄綔瀹屾垚鍚庡啀閲嶈瘯銆?
     * @param { ImmersiveMode } mode - 娌夋蹈妯″紡銆?
     * @throws { BusinessError } 401 - Parameter error. Possible causes:
     *     1.Incorrect parameter types; 2.Parameter verification failed.
     * @throws { BusinessError } 12800002 - input method engine error. Possible causes:
     *     1.input method panel not created. 2.the input method application does not subscribe to related events.
     * @throws { BusinessError } 12800013 - window manager service error.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 15 dynamic
     * @since 23 static
     */
    setImmersiveMode(mode: ImmersiveMode): void;

    /**
     * 鑾峰彇杈撳叆娉曞簲鐢ㄧ殑娌夋蹈妯″紡銆?
     *
     * @description 鍦ˋrkTS闈欐€佽皟鐢ㄤ腑锛岄潰鏉夸换鍔￠槦鍒楀凡婊℃垨绛夊緟鎸夊簭鎵ц瓒呮椂鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 璇风瓑寰呭厛鍓嶆搷浣滃畬鎴愬悗鍐嶉噸璇曘€?
     * @description 鍦ˋrkTS鍔ㄦ€佽皟鐢ㄤ腑锛屾棤娉曡幏寰楅潰鏉挎搷浣滅殑鎵ц椤哄簭鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 鍚屾璋冪敤鏃讹紝鑻ュ厛鍓嶆帓闃熺殑鎿嶄綔灏氭湭瀹屾垚锛屽垯绔嬪嵆澶辫触锛屼笉浼氶樆濉濲S绾跨▼绛夊緟锛涜绛夊緟鍏堝墠鎿嶄綔瀹屾垚鍚庡啀閲嶈瘯銆?
     * @returns { ImmersiveMode } 娌夋蹈妯″紡銆?
     * @throws { BusinessError } 12800013 - window manager service error.
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 15 dynamic
     * @since 23 static
     */
    getImmersiveMode(): ImmersiveMode;

    /**
     * 璁剧疆杈撳叆娉曞簲鐢ㄧ殑娌夋蹈鏁堟灉銆?
     * <br>
     * <br>- 鍙湁鍦╗鍚敤娌夋蹈寮忔ā寮廬{@link inputMethodEngine.Panel.setImmersiveMode}鏃讹紝鎵嶈兘浣跨敤娓愬彉妯″紡鍜屾祦鍏夋ā寮忋€?
     * <br>- 鍙湁鍦ㄥ惎鐢ㄦ笎鍙樻ā寮忔椂锛屾墠鑳戒娇鐢ㄦ祦鍏夋ā寮忋€?
     * <br>- 鏈惎鐢ㄦ笎鍙樻ā寮忔椂锛屾笎鍙橀珮搴﹀繀椤讳负0px銆?
     * <br>- 鍙湁绯荤粺搴旂敤鎵嶈兘璁剧疆娴佸厜妯″紡銆?
     * <br>- 蹇呴』鍏堣皟鐢ㄤ互涓嬩换涓€鎺ュ彛锛屾墠鑳借皟鐢ㄥ綋鍓嶆帴鍙ｏ細
     * <br> - [adjustPanelRect]{@link inputMethodEngine.Panel.adjustPanelRect(flag: PanelFlag, rect: PanelRect)}(鏀寔API 
     * version 12)
     * <br> - [adjustPanelRect]{@link inputMethodEngine.Panel.adjustPanelRect(flag: PanelFlag, rect: EnhancedPanelRect)}(鏀寔
     * API version 15)
     * <br> - [resize]{@link inputMethodEngine.Panel.resize(width: long, height: long, callback: AsyncCallback<void>)}(鏀寔API
     * version 10)
     *
     * @description 鍦ˋrkTS闈欐€佽皟鐢ㄤ腑锛岄潰鏉夸换鍔￠槦鍒楀凡婊℃垨绛夊緟鎸夊簭鎵ц瓒呮椂鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 璇风瓑寰呭厛鍓嶆搷浣滃畬鎴愬悗鍐嶉噸璇曘€?
     * @description 鍦ˋrkTS鍔ㄦ€佽皟鐢ㄤ腑锛屾棤娉曡幏寰楅潰鏉挎搷浣滅殑鎵ц椤哄簭鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 鍚屾璋冪敤鏃讹紝鑻ュ厛鍓嶆帓闃熺殑鎿嶄綔灏氭湭瀹屾垚锛屽垯绔嬪嵆澶辫触锛屼笉浼氶樆濉濲S绾跨▼绛夊緟锛涜绛夊緟鍏堝墠鎿嶄綔瀹屾垚鍚庡啀閲嶈瘯銆?
     * @param { ImmersiveEffect } effect - 娌夋蹈鏁堟灉銆?
     * @throws { BusinessError } 801 - Capability not supported. Possible causes: 1. The hardware does not support the capability;
     * 2. The chip does not support the capability; 3. A dependent service feature is not supported.
     * @throws { BusinessError } 12800002 - input method engine error. Possible causes:
     *     1. input method panel not created. 2. the input method application does not subscribe to related events.
     * @throws { BusinessError } 12800013 - window manager service error.
     * @throws { BusinessError } 12800020 - invalid immersive effect.
     *     1. The gradient mode and the fluid light mode can only be used when the immersive mode is enabled.
     *     2. The fluid light mode can only be used when the gradient mode is enabled.
     *     3. When the gradient mode is not enabled, the gradient height can only be 0.
     * @throws { BusinessError } 12800021 - this operation is allowed only after adjustPanelRect or resize is called.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 20 dynamic
     * @since 23 static
     */
    setImmersiveEffect(effect: ImmersiveEffect): void;
    /**
     * 璁剧疆灞忓箷甯镐寒銆備娇鐢≒romise寮傛鍥炶皟銆?
     * <br>
     * <br> > **璇存槑:**
     * <br> >
     * <br> > - 褰撻敭鐩樻媺璧锋椂璁剧疆甯镐寒鐢熸晥锛岄敭鐩樺叧闂垯鑷姩澶辨晥銆?
     * <br> >
     * <br> > - 瑙勮寖浣跨敤璇ユ帴鍙ｏ細蹇呰鍦烘櫙锛堜緥濡傦細璇煶杈撳叆锛変笅锛岃缃灞炴€т负true锛涢€€鍑哄繀瑕佸満鏅悗锛岄噸缃灞炴€т负false锛涘叾浠栧満鏅笅锛屼笉浣跨敤璇ユ帴鍙ｃ€?
     *
     * @param { boolean } isKeepScreenOn - 鏄惁璁剧疆灞忓箷甯镐寒銆倀rue琛ㄧず鎵撳紑灞忓箷甯镐寒锛宖alse琛ㄧず鍏抽棴灞忓箷甯镐寒銆?
     * @returns { Promise<void> } Promise瀵硅薄锛屾棤杩斿洖缁撴灉銆?
     * @throws { BusinessError } 12800013 - window manager service error.
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 20 dynamic
     * @since 23 static
     */
    setKeepScreenOn(isKeepScreenOn: boolean): Promise<void>;

    /**
     * 鑾峰彇鎸囧畾灞忓箷褰撳墠鐘舵€侊紙渚嬪锛氭姌鍙犳垨灞曞紑锛変笅锛屽綋鍓嶈緭鍏ユ硶閿洏鐘舵€侊紙渚嬪锛氭偓娴€佸浐瀹氭垨鍒嗙鎬侊級涓嬭緭鍏ユ硶杞敭鐩樼浉瀵圭郴缁熼潰鏉跨殑鍋忕Щ鍖哄煙銆備娇鐢≒romise寮傛鍥炶皟銆?
     *
     * @description 鍦ˋrkTS闈欐€佽皟鐢ㄤ腑锛岄潰鏉夸换鍔￠槦鍒楀凡婊℃垨绛夊緟鎸夊簭鎵ц瓒呮椂鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     *     璇风瓑寰呭厛鍓嶆搷浣滃畬鎴愬悗鍐嶉噸璇曘€?@staticonly
     * @description 鍦ˋrkTS鍔ㄦ€佽皟鐢ㄤ腑锛屾棤娉曡幏寰楅潰鏉挎搷浣滅殑鎵ц椤哄簭鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     *     鍚屾璋冪敤鏃讹紝鑻ュ厛鍓嶆帓闃熺殑鎿嶄綔灏氭湭瀹屾垚锛屽垯绔嬪嵆澶辫触锛屼笉浼氶樆濉濲S绾跨▼绛夊緟锛涜绛夊緟鍏堝墠鎿嶄綔瀹屾垚鍚庡啀閲嶈瘯銆?@dynamiconly
     * @param { number } displayId - 杈撳叆娉曢敭鐩樻墍鍦ㄥ睆骞曠殑displayId锛屽彲閫氳繃[getDisplayId]{@link inputMethodEngine.Panel.getDisplayId}鑾峰彇
     * @returns { Promise<SystemPanelInsets> } Promise瀵硅薄銆傝緭鍏ユ硶閿洏涓庣郴缁熼潰鏉跨殑鍋忕Щ鍖哄煙銆?
     * @throws { BusinessError } 12800013 - window manager service error.
     * @throws { BusinessError } 12800017 - invalid panel type or panel flag. Possible causes:
     *     1. Current panel's type is not SOFT_KEYBOARD.  2. Panel's flag is not FLG_FIXED, FLG_FLOATING or FLAG_DETACHED.
     * @throws { BusinessError } 12800022 - invalid displayId.
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 21 dynamic
     */
    getSystemPanelCurrentInsets(displayId: number): Promise<SystemPanelInsets>;

    /**
     * 鑾峰彇鎸囧畾灞忓箷褰撳墠鐘舵€侊紙渚嬪锛氭姌鍙犳垨灞曞紑锛変笅锛屽綋鍓嶈緭鍏ユ硶閿洏鐘舵€侊紙渚嬪锛氭偓娴€佸浐瀹氭垨鍒嗙鎬侊級涓嬭緭鍏ユ硶杞敭鐩樼浉瀵圭郴缁熼潰鏉跨殑鍋忕Щ鍖哄煙銆備娇鐢≒romise寮傛鍥炶皟銆?
     *
     * @description 鍦ˋrkTS闈欐€佽皟鐢ㄤ腑锛岄潰鏉夸换鍔￠槦鍒楀凡婊℃垨绛夊緟鎸夊簭鎵ц瓒呮椂鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     *     璇风瓑寰呭厛鍓嶆搷浣滃畬鎴愬悗鍐嶉噸璇曘€?@staticonly
     * @description 鍦ˋrkTS鍔ㄦ€佽皟鐢ㄤ腑锛屾棤娉曡幏寰楅潰鏉挎搷浣滅殑鎵ц椤哄簭鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     *     鍚屾璋冪敤鏃讹紝鑻ュ厛鍓嶆帓闃熺殑鎿嶄綔灏氭湭瀹屾垚锛屽垯绔嬪嵆澶辫触锛屼笉浼氶樆濉濲S绾跨▼绛夊緟锛涜绛夊緟鍏堝墠鎿嶄綔瀹屾垚鍚庡啀閲嶈瘯銆?@dynamiconly
     * @param { long } displayId - 杈撳叆娉曢敭鐩樻墍鍦ㄥ睆骞曠殑displayId锛屽彲閫氳繃[getDisplayId]{@link inputMethodEngine.Panel.getDisplayId}鑾峰彇
     * @returns { Promise<SystemPanelInsets | null> } Promise瀵硅薄銆傝緭鍏ユ硶閿洏涓庣郴缁熼潰鏉跨殑鍋忕Щ鍖哄煙銆?
     * @throws { BusinessError } 12800013 - window manager service error.
     * @throws { BusinessError } 12800017 - invalid panel type or panel flag. Possible causes:
     *     1. Current panel's type is not SOFT_KEYBOARD.  2. Panel's flag is not FLG_FIXED, FLG_FLOATING or FLAG_DETACHED.
     * @throws { BusinessError } 12800022 - invalid displayId.
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    getSystemPanelCurrentInsets(displayId: long): Promise<SystemPanelInsets | null>;

    /**
     * 閫氳繃Panel瀹炰緥璁剧疆杈撳叆娉曠獥鍙ｉ槾褰辨晥鏋溿€?
     * <br>
     * <br> > **璇存槑:**
     * <br> >
     * <br> > 涓嶆敮鎸乕PanelType](./js-apis-inputmethodengine.md#paneltype10)涓篠OFT_KEYBOARD绫诲瀷涓?
     * [PanelFlag](./js-apis-inputmethodengine.md#panelflag10)鐘舵€佷负FLG_FIXED鐨勯潰鏉裤€?
     *
     * @param { double } radius - 绐楀彛杈圭紭闃村奖鐨勬ā绯婂崐寰勶紝鍗曚綅px锛屽彇鍊艰寖鍥碵0.0, +鈭?锛?.0鏃跺叧闂獥鍙ｈ竟缂橀槾褰便€?
     * @param { string } color - 绐楀彛杈圭紭闃村奖鐨勯鑹诧紝鍗佸叚杩涘埗RGB鎴朅RGB鏍煎紡锛屼笉鍖哄垎澶у皬鍐欙紝渚嬪`#000000`鎴朻#FF000000`銆?
     * @param { double } offsetX - 绐楀彛杈圭紭闃村奖X杞寸殑鍋忕Щ閲忥紝鍗曚綅px銆傛鍊煎悜鍙冲亸绉伙紝璐熷€煎悜宸﹀亸绉汇€?
     * @param { double } offsetY - 绐楀彛杈圭紭闃村奖Y杞寸殑鍋忕Щ閲忥紝鍗曚綅px銆傛鍊煎悜涓嬪亸绉伙紝璐熷€煎悜涓婂亸绉汇€?
     * @throws { BusinessError } 202 - Permission verification failed. A non-system application calls a system API.
     * @throws { BusinessError } 12800013 - window manager service error.
     * @throws { BusinessError } 12800017 - invalid panel type or panel flag.
     *     Possible causes: Panel's flag is FLG_FIXED.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @systemapi
     * @since 22 dynamic
     * @since 23 static
     */
    setShadow(radius: double, color: string, offsetX: double, offsetY: double): void;

    /**
     * 璁剧疆褰撳墠闈㈡澘鍔熻兘閿鑹插拰鍔熻兘閿殑鑳屾櫙棰滆壊銆備娇鐢≒romise寮傛鍥炶皟銆?
     *
     * @description 鍦ˋrkTS闈欐€佽皟鐢ㄤ腑锛岄潰鏉夸换鍔￠槦鍒楀凡婊℃垨绛夊緟鎸夊簭鎵ц瓒呮椂鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 璇风瓑寰呭厛鍓嶆搷浣滃畬鎴愬悗鍐嶉噸璇曘€?
     * @description 鍦ˋrkTS鍔ㄦ€佽皟鐢ㄤ腑锛屾棤娉曡幏寰楅潰鏉挎搷浣滅殑鎵ц椤哄簭鏃讹紝灏嗕腑姝㈡搷浣滃苟杩斿洖BusinessError 12800013銆?
     * 鍚屾璋冪敤鏃讹紝鑻ュ厛鍓嶆帓闃熺殑鎿嶄綔灏氭湭瀹屾垚锛屽垯绔嬪嵆澶辫触锛屼笉浼氶樆濉濲S绾跨▼绛夊緟锛涜绛夊緟鍏堝墠鎿嶄綔瀹屾垚鍚庡啀閲嶈瘯銆?
     * @param { string | undefined } fillColor - 鍔熻兘閿殑棰滆壊锛屽彇鍊艰寖鍥翠负[#01000000, #FFFFFFFF] 鎴?[#000000, #FFFFFF]锛屼笉鏀寔鍏锋湁瀹屽叏閫忔槑Alpha閫?
     *     閬擄紙#00xxxxxx锛夌殑鍊笺€?
     * @param { string | undefined } backgroundColor - 鍔熻兘閿殑鑳屾櫙棰滆壊锛屽彇鍊艰寖鍥翠负[#01000000, #FFFFFFFF] 鎴?[#000000, #FFFFFF]锛屼笉鏀寔鍏锋湁瀹屽叏
     *     閫忔槑Alpha閫氶亾锛?00xxxxxx锛夌殑鍊笺€?
     * @returns { Promise<void> } Promise瀵硅薄銆傛棤杩斿洖缁撴灉銆?
     * @throws { BusinessError } 12800013 - window manager service error.
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 22 dynamic
     * @since 23 static
     */
    setSystemPanelButtonColor(fillColor: string | undefined, backgroundColor: string | undefined): Promise<void>;

    /**
     * 鐩戝惉褰撳墠闈㈡澘鏄剧ず鐘舵€侊紝浣跨敤callback寮傛鍥炶皟銆?
     *
     * @param { Callback<void> } callback - 鍥炶皟鍑芥暟銆?
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    onShow(callback: Callback<void>): void;
    /**
     * 鍙栨秷鐩戝惉褰撳墠杈撳叆娉曢潰鏉跨殑闅愯棌鐘舵€侊紝浣跨敤callback寮傛鍥炶皟銆?
     *
     * @param { Callback<void> } [callback] - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    offShow(callback?: Callback<void>): void;

    /**
     * 鐩戝惉褰撳墠闈㈡澘闅愯棌鐘舵€侊紝浣跨敤callback寮傛鍥炶皟銆?
     *
     * @param { Callback<void> } callback - 鍥炶皟鍑芥暟銆?
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    onHide(callback: Callback<void>): void;
    /**
     * 鍙栨秷鐩戝惉褰撳墠闈㈡澘闅愯棌鐘舵€侊紝浣跨敤callback寮傛鍥炶皟銆?
     *
     * @param { Callback<void> } [callback] - 鍙栨秷璁㈤槄鐨勫洖璋冨嚱鏁般€傚弬鏁颁笉濉啓鏃讹紝鍙栨秷璁㈤槄type瀵瑰簲鐨勬墍鏈夊洖璋冧簨浠躲€?
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    offHide(callback?: Callback<void>): void;

    /**
     * 璁㈤槄闈㈡澘灏哄鏇存柊锛坰izeUpdate锛変簨浠讹紝褰撹緭鍏ユ硶闈㈡澘灏哄鍙戠敓鍙樻洿鏃惰Е鍙戣浜嬩欢锛屽苟鎵ц鎸囧畾鐨勫洖璋冨嚱鏁? 浣跨敤callback寮傛鍥炶皟銆?
     *
     * @param { SizeUpdateCallback } callback - 闈㈡澘灏哄鏇存柊鏃惰Е鍙戠殑鍥炶皟鍑芥暟锛屽叆鍙備负闈㈡澘灏哄淇℃伅瀵硅薄銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @systemapi
     * @since 23 static
     */
    onSizeUpdate(callback: SizeUpdateCallback): void;
    /**
     * 鍙栨秷璁㈤槄闈㈡澘灏哄鏇存柊锛坰izeUpdate锛変簨浠讹紝鍋滄鐩戝惉杈撳叆娉曢潰鏉垮昂瀵哥殑鍙樻洿鍔ㄤ綔, 浣跨敤callback寮傛鍥炶皟銆?
     *
     * @param { SizeUpdateCallback } [callback] - 鍙€夊弬鏁帮紝闇€鍙栨秷鐨勭洰鏍囧洖璋冨嚱鏁帮細浼犲叆鎸囧畾鍥炶皟鍑芥暟瀹炰緥鏃讹紝浠呭彇娑堣鍥炶皟鐨勮闃咃紱涓嶄紶鍏ユ椂锛屽彇娑堟墍鏈塻izeUpdate浜嬩欢鐨勮闃呫€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @systemapi
     * @since 23 static
     */
    offSizeUpdate(callback?: SizeUpdateCallback): void;

    /**
     * 鐩戝惉褰撳墠闈㈡澘澶у皬鍙樺寲锛屼娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { SizeChangeCallback } callback - 鍥炶皟鍑芥暟銆傝繑鍥炲綋鍓嶈蒋閿洏闈㈡澘鐨勫ぇ灏忥紝鍖呭惈瀹藉害鍜岄珮搴﹀€笺€?
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    onSizeChange(callback: SizeChangeCallback): void;
    /**
     * 鍙栨秷鐩戝惉褰撳墠闈㈡澘澶у皬鍙樺寲锛屼娇鐢╟allback寮傛鍥炶皟銆?
     *
     * @param { SizeChangeCallback } [callback] - 鍥炶皟鍑芥暟銆傝繑鍥炲綋鍓嶈蒋閿洏闈㈡澘鐨勫ぇ灏忥紝鍖呭惈瀹藉害鍜岄珮搴﹀€笺€?
     * @throws { BusinessError } 12800002 - input method engine error. The panel has been destroyed or is unavailable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    offSizeChange(callback?: SizeChangeCallback): void;
  }

  /**
   * 杈撳叆娉曡蒋閿洏鐩稿绯荤粺闈㈡澘鐨勫亸绉诲尯鍩熴€?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 21 dynamic
   * @since 23 static
   */
  interface SystemPanelInsets {
    /**
     * 閿洏鍖哄煙鐨勫乏杈圭晫鍒扮郴缁熼潰鏉垮尯鍩熷乏杈圭晫鐨勮窛绂伙紝鍗曚綅涓簆x锛岃鍙傛暟涓烘暣鏁般€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 21 dynamic
     * @since 23 static
     */
    readonly left: int;
    /**
     * 閿洏鍖哄煙鐨勫彸杈圭晫鍒扮郴缁熼潰鏉垮尯鍩熷彸杈圭晫鐨勮窛绂伙紝鍗曚綅涓簆x锛岃鍙傛暟涓烘暣鏁般€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 21 dynamic
     * @since 23 static
     */
    readonly right: int;
    /**
     * 閿洏鍖哄煙鐨勪笅杈圭晫鍒扮郴缁熼潰鏉垮尯鍩熶笅杈圭晫鐨勮窛绂伙紝鍗曚綅涓簆x锛岃鍙傛暟涓烘暣鏁般€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 21 dynamic
     * @since 23 static
     */
    readonly bottom: int;
  }

  /**
   * 缂栬緫妗嗗睘鎬у€笺€?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamic
   * @since 23 static
   */
  interface EditorAttribute {
    /**
     * 缂栬緫妗嗙殑鏂囨湰灞炴€с€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamic
     * @since 23 static
     */
    readonly inputPattern: int;

    /**
     * 缂栬緫妗嗙殑鍔熻兘灞炴€с€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamic
     * @since 23 static
     */
    readonly enterKeyType: int;

    /**
     * 缂栬緫妗嗘槸鍚︽敮鎸侀涓婂睆銆?
     * <br>
     * <br>- 鍊间负true锛岃〃绀烘敮鎸併€?
     * <br>- 鍊间负false锛岃〃绀轰笉鏀寔銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 12 dynamic
     * @since 23 static
     */
    isTextPreviewSupported: boolean;

    /**
     * 缂栬緫妗嗘墍灞炲簲鐢ㄥ寘鍚嶏紱璇ュ€煎彲鑳戒负""锛屼娇鐢ㄨ灞炴€ф椂闇€瑕佽€冭檻涓?"鐨勫満鏅€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 14 dynamic
     * @since 23 static
     */
    readonly bundleName?: string;

    /**
     * 杈撳叆娉曟矇娴告ā寮忋€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 15 dynamic
     * @since 23 static
     */
    readonly immersiveMode?: ImmersiveMode;

    /**
     * 缂栬緫妗嗚缃墍灞炵獥鍙D銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 18 dynamic
     * @since 23 static
     */
    readonly windowId?: int;

    /**
     * 缂栬緫妗嗚缃獥鍙ｅ搴旂殑灞忓箷ID銆傚鏋滄病鏈夎缃畐indowId锛屽彇褰撳墠鐒︾偣绐楀彛灞忓箷ID銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 18 dynamic
     * @since 23 static
     */
    readonly displayId?: long;

    /**
     * 缂栬緫妗嗚缃殑鍗犱綅绗︿俊鎭€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 20 dynamic
     * @since 23 static
     */
    readonly placeholder?: string;

    /**
     * 缂栬緫妗嗚缃殑ability鍚嶇О銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 20 dynamic
     * @since 23 static
     */
    readonly abilityName?: string;

    /**
     * 缂栬緫妗嗚缃ぇ灏忓啓妯″紡銆傚鏋滄病鏈夎缃垨璁剧疆闈炴硶鍊硷紝榛樿涓嶈繘琛屼换浣曢瀛楁瘝澶у啓澶勭悊銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 20 dynamic
     * @since 23 static
     */
    readonly capitalizeMode?: CapitalizeMode;

    /**
     * 娓愬彉妯″紡銆傚鏋滄病鏈夎缃垨璁剧疆闈炴硶鍊硷紝榛樿涓嶄娇鐢ㄦ笎鍙樻ā寮忋€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 20 dynamic
     * @since 23 static
     */
    readonly gradientMode?: GradientMode;

    /**
     * 娴佸厜妯″紡銆傛湭璁剧疆鎴栬缃潪娉曞€兼椂锛岄粯璁や笉浣跨敤娴佸厜妯″紡銆?
     * <br>
     * <br>璇ュ睘鎬т粎绯荤粺搴旂敤鍙互浣跨敤銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @systemapi
     * @since 20 dynamic
     * @since 23 static
     */
    readonly fluidLightMode?: FluidLightMode;

    /**
     * 杈撳叆娉曟墿灞曚俊鎭€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 22 dynamic
     * @since 23 static
     */
    readonly extraConfig?: InputMethodExtraConfig;

    /**
     * 缂栬緫妗嗘槸鍚﹀叿鏈夊畬鏁村鐞嗗瓧姣嶃€佸瓧绗︺€佸姛鑳界瓑鎸夐敭鐨勮兘鍔涖€?
     * <br>
     * <br>- 鍊间负true锛岃〃绀哄叿澶囨鑳藉姏銆?
     * <br>- 鍊间负false锛岃〃绀轰笉鍏峰姝よ兘鍔涖€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.0.0 dynamic&static
     */
    readonly consumeKeyEvents?: boolean;
  }

  /**
   * 鎸夐敭灞炴€у€笺€?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 8 dynamic
   * @since 23 static
   */
  interface KeyEvent {
    /**
     * 鎸夐敭鐨勯敭鍊笺€傞敭鐮佸€艰鏄庡弬鑰僛KeyCode]{@link @ohos.multimodalInput.keyCode:KeyCode}銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamic
     * @since 23 static
     */
    readonly keyCode: int;

    /**
     * 鎸夐敭浜嬩欢绫诲瀷銆?
     * <br>
     * <br>- 褰撳€间负2鏃讹紝琛ㄧず鎸変笅浜嬩欢锛?
     * <br>- 褰撳€间负3鏃讹紝琛ㄧず鎶捣浜嬩欢銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 8 dynamic
     * @since 23 static
     */
    readonly keyAction: int;
  }

  /**
   * 杈撳叆娉曢潰鏉跨姸鎬佺被鍨嬫灇涓俱€?
   * <br>
   * | 鍚嶇О         | 鍊?| 璇存槑               |
   * | ------------ | -- | ------------------ |
   * | FLG_FIXED  | 0 | 鍥哄畾鎬侀潰鏉跨被鍨嬨€?|
   * | FLG_FLOATING | 1 | 鎮诞鎬侀潰鏉跨被鍨嬨€?|
   * | FLAG_CANDIDATE<sup>15+</sup> | 2 | 鍊欓€夎瘝鎬侀潰鏉跨被鍨嬨€?|
   * | FLAG_DETACHED<sup>26.1.0+</sup> | 3 | 鍒嗙鎬侀潰鏉跨被鍨嬨€?|
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 10 dynamic
   * @since 23 static
   */
  export enum PanelFlag {
    /**
     * 鍥哄畾鎬侀潰鏉跨被鍨嬨€?
     * <br>
     * <br><p>鎻愪緵缁?SOFT_KEYBOARD 绫诲瀷鐨勯潰鏉裤€傚綋璇ユ爣蹇楄璁剧疆鏃讹紝杞敭鐩樺皢鍥哄畾鍦ㄥ睆骞曞簳閮ㄣ€?/p>
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    FLG_FIXED = 0,

    /**
     * 鎮诞鎬侀潰鏉跨被鍨嬨€?
     * <br>
     * <br><p>鎻愪緵缁?SOFT_KEYBOARD 绫诲瀷鐨勯潰鏉裤€傚綋璇ユ爣蹇楄璁剧疆鏃讹紝杞敭鐩樺浜庢诞鍔ㄧ姸鎬併€?/p>
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    FLG_FLOATING,

    /**
     * 鍊欓€夎瘝鎬侀潰鏉跨被鍨嬨€?
     * <br>
     * <br><p>鎻愪緵缁?SOFT_KEYBOARD 绫诲瀷鐨勯潰鏉裤€傚綋璇ユ爣蹇楄璁剧疆鏃讹紝杞敭鐩樹负鍊欓€夌獥鍙ｏ紝鍦ㄧ敤鎴疯緭鍏ョ紪鐮佹椂鏄剧ず鍙兘鐨勫€欓€夊瓧绗︺€?
     * 鍊欓€夋牱寮忕殑闈㈡澘涓嶄細琚緭鍏ユ硶鏈嶅姟鑷姩鏄剧ず鎴栭殣钘忋€傝緭鍏ユ硶搴旂敤寮€鍙戣€呴渶瑕佽嚜琛屾帶鍒堕潰鏉跨殑鏄剧ず鐘舵€併€?/p>
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 15 dynamic
     * @since 23 static
     */
    FLAG_CANDIDATE,

    /**
     * 鍒嗙鎬侀潰鏉跨被鍨嬨€?
     * <br>
     * <br><p>鎻愪緵缁?SOFT_KEYBOARD 绫诲瀷鐨勯潰鏉裤€傞潰鏉垮搴︾瓑浜庡睆骞曞搴︼紝闈㈡澘浠呭彲绾靛悜绉诲姩銆?/p>
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 26.1.0 dynamic&static
     */
    FLAG_DETACHED
  }

  /**
   * 杈撳叆娉曢潰鏉跨被鍨嬫灇涓俱€?
   * <br>
   * | 鍚嶇О         | 鍊?| 璇存槑               |
   * | ------------ | -- | ------------------ |
   * | SOFT_KEYBOARD | 0 | 杞敭鐩樼被鍨嬨€?|
   * | STATUS_BAR   | 1 | 鐘舵€佹爮绫诲瀷銆?|
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 10 dynamic
   * @since 23 static
   */
  export enum PanelType {
    /**
     * 杞敭鐩樼被鍨嬨€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    SOFT_KEYBOARD = 0,

    /**
     * 鐘舵€佹爮绫诲瀷銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    STATUS_BAR
  }

  /**
   * 杈撳叆娉曢潰鏉垮睘鎬с€?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 10 dynamic
   * @since 23 static
   */
  export interface PanelInfo {
    /**
     * 闈㈡澘鐨勭被鍨嬨€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    type: PanelType;

    /**
     * 闈㈡澘鐨勭姸鎬佺被鍨嬨€?
     *
     * @default FLG_FIXED
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    flag?: PanelFlag;
  }

  /**
   * 鍏夋爣鐨勭Щ鍔ㄦ柟鍚戙€?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 10 dynamic
   * @since 23 static
   */
  export enum Direction {
    /**
     * 鍚戜笂銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    CURSOR_UP = 1,

    /**
     * 鍚戜笅銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    CURSOR_DOWN,

    /**
     * 鍚戝乏銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    CURSOR_LEFT,

    /**
     * 鍚戝彸銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    CURSOR_RIGHT
  }

  /**
   * 杈撳叆娉曠殑瀹夊叏妯″紡锛屽BASIC鎴朏ULL銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 11 dynamic
   * @since 23 static
   */
  export enum SecurityMode {
    /**
     * 鍩虹璁块棶妯″紡锛屽熀纭€鎵撳瓧妯″紡锛屼細闄愬埗缃戠粶璁块棶銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 11 dynamic
     * @since 23 static
     */
    BASIC = 0,
    /**
     * 瀹屽叏璁块棶妯″紡锛屼笉鍋氶檺鍒讹紝鍙互璁块棶缃戠粶銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 11 dynamic
     * @since 23 static
     */
    FULL
  }

  /**
   * 閫変腑鐨勬枃鏈寖鍥淬€?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 10 dynamic
   * @since 23 static
   */
  export interface Range {
    /**
     * 閫変腑鏂囨湰鐨勯瀛楃鍦ㄧ紪杈戞鐨勭储寮曞€笺€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    start: int;

    /**
     * 閫変腑鏂囨湰鐨勬湯瀛楃鍦ㄧ紪杈戞鐨勭储寮曞€笺€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    end: int;
  }

  /**
   * 閫変腑鏂囨湰鏃讹紝鍏夋爣绉诲姩鐨勬柟鍚?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 10 dynamic
   * @since 23 static
   */
  export interface Movement {
    /**
     * 閫変腑鏂囨湰鏃讹紝鍏夋爣鐨勭Щ鍔ㄦ柟鍚戙€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    direction: Direction;
  }

  /**
   * 缂栬緫妗嗕腑鏂囨湰鐨勬墿灞曠紪杈戞搷浣滅被鍨嬶紝濡傚壀鍒囥€佸鍒剁瓑銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 10 dynamic
   * @since 23 static
   */
  export enum ExtendAction {
    /**
     * 鍏ㄩ€夈€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    SELECT_ALL = 0,

    /**
     * 鍓垏銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    CUT = 3,

    /**
     * 澶嶅埗銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    COPY = 4,

    /**
     * 绮樿创銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 10 dynamic
     * @since 23 static
     */
    PASTE = 5
  }

  /**
   * 绐楀彛淇℃伅銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 12 dynamic
   * @since 23 static
   */
  export interface WindowInfo {
    /**
     * 绐楀彛鐭╁舰鍖哄煙銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 12 dynamic
     * @since 23 static
     */
    rect: window.Rect;

    /**
     * 绐楀彛妯″紡绫诲瀷銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 12 dynamic
     * @since 23 static
     */
    status: window.WindowStatusType;
  }

  /**
   * 杈撳叆娉曢潰鏉夸綅缃ぇ灏忎俊鎭€?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 12 dynamic
   * @since 23 static
   */
  export interface PanelRect {
    /**
     * 妯睆鐘舵€佹椂杈撳叆娉曢潰鏉跨獥鍙ｇ殑浣嶇疆澶у皬銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 12 dynamic
     * @since 23 static
     */
    landscapeRect: window.Rect;

    /**
     * 绔栧睆鐘舵€佹椂杈撳叆娉曢潰鏉跨獥鍙ｇ殑浣嶇疆澶у皬銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 12 dynamic
     * @since 23 static
     */
    portraitRect: window.Rect;
  }

  /**
   * 褰撹緭鍏ユ硶妗嗘灦闇€瑕佹樉绀洪瑙堟枃鏈椂瑙﹀彂鐨勫洖璋冦€?
   *
   * @param { string } msgId - 鎺ユ敹鍒扮殑鑷畾涔夐€氫俊鏁版嵁鐨勬爣璇嗙銆?
   * @param { ArrayBuffer } [msgParam] - 鎺ユ敹鍒扮殑鑷畾涔夐€氫俊鏁版嵁鐨勬秷鎭綋銆?
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 23 static
   */
  type OnMessageCallback = (msgId: string, msgParam?: ArrayBuffer) => void;

  /**
   * 鑷畾涔夐€氫俊瀵硅薄銆?
   * <br>
   * <br> > **璇存槑锛?*
   * <br> >
   * <br> > 寮€鍙戣€呭彲閫氳繃娉ㄥ唽姝ゅ璞℃潵鎺ユ敹宸茬粦瀹氬綋鍓嶈緭鍏ユ硶搴旂敤鐨勭紪杈戞搴旂敤鎵€鍙戦€佺殑鑷畾涔夐€氫俊鏁版嵁锛屾帴鏀跺埌鑷畾涔夐€氫俊鏁版嵁鏃朵細瑙﹀彂姝ゅ璞′腑
   * <br> > [onMessage]{@link inputMethodEngine.MessageHandler.onMessage(msgId: string, msgParam?: ArrayBuffer)}鍥炶皟鍑芥暟銆?
   * <br> >
   * <br> > 姝ゅ璞″叏灞€鍞竴锛屽娆℃敞鍐屼粎淇濈暀鏈€鍚庝竴娆℃敞鍐岀殑瀵硅薄鍙婃湁鏁堟€э紝骞惰Е鍙戜笂涓€涓凡娉ㄥ唽瀵硅薄鐨刐onTerminated]{@link inputMethodEngine.MessageHandler.onTerminated()}鍥炶皟鍑?
   * <br> > 鏁般€?
   * <br> >
   * <br> > 鑻ュ彇娑堟敞鍐屽叏灞€宸叉敞鍐岀殑瀵硅薄鏃讹紝浼氳Е鍙戣鍙栨秷瀵硅薄涓璠onTerminated]{@link inputMethodEngine.MessageHandler.onTerminated()}鍥炶皟鍑芥暟銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 15 dynamic
   * @since 23 static
   */
  interface MessageHandler {
    /**
     * 鎺ユ敹宸茬粦瀹氬綋鍓嶈緭鍏ユ硶搴旂敤鐨勭紪杈戞搴旂敤鍙戦€佺殑鑷畾涔夋暟鎹洖璋冨嚱鏁般€?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 褰撳凡娉ㄥ唽鐨刐MessageHandler]{@link inputMethodEngine.MessageHandler}鎺ユ敹鍒版潵鑷凡缁戝畾褰撳墠杈撳叆娉曞簲鐢ㄧ殑缂栬緫妗嗗簲鐢ㄦ墍鍙戦€佺殑鑷畾涔夐€氫俊鏁版嵁鏃讹紝浼氳Е鍙戣鍥炶皟鍑芥暟銆?
     * <br> >
     * <br> > msgId涓哄繀閫夊弬鏁帮紝msgParam涓哄彲閫夊弬鏁般€傚瓨鍦ㄦ敹鍒颁粎鏈塵sgId鑷畾涔夋暟鎹殑鍙兘锛岄渶涓庢暟鎹彂閫佹柟纭鑷畾涔夋暟鎹€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    onMessage: OnMessageCallback;
    /**
     * 鐩戝惉瀵硅薄缁堟鍥炶皟鍑芥暟銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 褰撳簲鐢ㄦ敞鍐屾柊鐨刐MessageHandler]{@link inputMethodEngine.MessageHandler}瀵硅薄鏃讹紝浼氳Е鍙戜笂涓€涓凡娉ㄥ唽
     * <br> > [MessageHandler]{@link inputMethodEngine.MessageHandler}瀵硅薄鐨?
     * <br> > [onTerminated]{@link inputMethodEngine.MessageHandler.onTerminated()}鍥炶皟鍑芥暟銆?
     * <br> >
     * <br> > 褰撳簲鐢ㄥ彇娑堟敞鍐屾椂锛屼細瑙﹀彂褰撳墠宸叉敞鍐孾MessageHandler]{@link inputMethodEngine.MessageHandler}瀵硅薄鐨?
     * <br> > [onTerminated]{@link inputMethodEngine.MessageHandler.onTerminated()}鍥炶皟鍑芥暟銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 23 static
     */
    onTerminated: Callback<void>;

    /**
     * 鎺ユ敹宸茬粦瀹氬綋鍓嶈緭鍏ユ硶搴旂敤鐨勭紪杈戞搴旂敤鍙戦€佺殑鑷畾涔夋暟鎹洖璋冨嚱鏁般€?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 褰撳凡娉ㄥ唽鐨刐MessageHandler](#messagehandler15)鎺ユ敹鍒版潵鑷凡缁戝畾褰撳墠杈撳叆娉曞簲鐢ㄧ殑缂栬緫妗嗗簲鐢ㄦ墍鍙戦€佺殑鑷畾涔夐€氫俊鏁版嵁鏃讹紝浼氳Е鍙戣鍥炶皟鍑芥暟銆?
     * <br> >
     * <br> > msgId涓哄繀閫夊弬鏁帮紝msgParam涓哄彲閫夊弬鏁般€傚瓨鍦ㄦ敹鍒颁粎鏈塵sgId鑷畾涔夋暟鎹殑鍙兘锛岄渶涓庢暟鎹彂閫佹柟纭鑷畾涔夋暟鎹€?
     *
     * @param { string } msgId - 鎺ユ敹鍒扮殑鑷畾涔夐€氫俊鏁版嵁鐨勬爣璇嗙銆?
     * @param { ArrayBuffer } [msgParam] - 鎺ユ敹鍒扮殑鑷畾涔夐€氫俊鏁版嵁鐨勬秷鎭綋銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 15 dynamic
     */
    onMessage(msgId: string, msgParam?: ArrayBuffer): void;

    /**
     * 鐩戝惉瀵硅薄缁堟鍥炶皟鍑芥暟銆?
     * <br>
     * <br> > **璇存槑锛?*
     * <br> >
     * <br> > 褰撳簲鐢ㄦ敞鍐屾柊鐨刐MessageHandler](#messagehandler15)瀵硅薄鏃讹紝浼氳Е鍙戜笂涓€涓凡娉ㄥ唽[MessageHandler](#messagehandler15)瀵硅薄鐨刐onTerminated](#onterminated15)鍥炶皟鍑芥暟銆?
     * <br> >
     * <br> > 褰撳簲鐢ㄥ彇娑堟敞鍐屾椂锛屼細瑙﹀彂褰撳墠宸叉敞鍐孾MessageHandler](#messagehandler15)瀵硅薄鐨刐onTerminated](#onterminated15)鍥炶皟鍑芥暟銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 15 dynamic
     */
    onTerminated(): void;
  }

  /**
   * 澧炲己鐨勮緭鍏ユ硶闈㈡澘浣嶇疆銆佸ぇ灏忎俊鎭紝鍖呭惈鑷畾涔夐伩璁╁尯鍩熴€佽嚜瀹氫箟鐑尯銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 15 dynamic
   * @since 23 static
   */
  export interface EnhancedPanelRect {
    /**
     * 妯睆鐘舵€佹椂杈撳叆娉曢潰鏉跨獥鍙ｇ殑浣嶇疆澶у皬銆?
     * <br>
     * <br>- 褰揻ullScreenMode涓嶅～鍐欐垨鍊间负false鏃讹紝姝ゅ睘鎬т负蹇呴€夈€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 15 dynamic
     * @since 23 static
     */
    landscapeRect?: window.Rect;
    /**
     * 绔栧睆鐘舵€佹椂锛岃緭鍏ユ硶闈㈡澘绐楀彛鐨勪綅缃ぇ灏忋€?
     * <br>
     * <br>- 褰揻ullScreenMode涓嶅～鍐欐垨鍊间负false鏃讹紝姝ゅ睘鎬т负蹇呴€夈€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 15 dynamic
     * @since 23 static
     */
    portraitRect?: window.Rect;
    /**
     * 妯睆鐘舵€佹椂锛岄潰鏉夸腑鐨勯伩璁╃嚎璺濈闈㈡澘椤堕儴鐨勮窛绂伙紝鍗曚綅px銆傞粯璁ゅ€间负0銆?
     * <br>
     * <br>- 搴旂敤鍐呭叾浠栫郴缁熺粍浠朵細瀵归伩璁╃嚎浠ヤ笅鐨勮緭鍏ユ硶闈㈡澘鍖哄煙杩涜閬胯銆?
     * <br>- 闈㈡澘涓哄浐瀹氭€佹椂锛岄伩璁╃嚎鍒板睆骞曞簳閮ㄧ殑楂樺害涓嶈兘瓒呰繃灞忓箷楂樺害鐨?0%銆傚綋闈㈡澘楂樺害澶т簬灞忓箷楂樺害70%鏃讹紝鍙栭粯璁ゅ€?灏嗘棤娉曢€氳繃姝ゆ牎楠岋紝闇€瑕佸紑鍙戣€呮墜鍔ㄨ缃紝浣垮緱閬胯绾垮埌灞忓箷搴曢儴鐨勯珮搴︿笉瓒呰繃灞忓箷楂樺害鐨?0%銆?
     *
     * @default 0
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 15 dynamic
     * @since 23 static
     */
    landscapeAvoidY?: int;
    /**
     * 妯睆鐘舵€佹椂锛岄潰鏉挎帴鏀惰緭鍏ヤ簨浠剁殑鍖哄煙銆?
     * <br>
     * <br>- 鏁扮粍澶у皬闄愬埗涓篬1, 4]銆傞粯璁ゅ€间负妯睆鏃剁殑闈㈡澘澶у皬銆?
     * <br>- 浼犲叆鐨勭儹鍖轰綅缃槸鐩稿浜庤緭鍏ユ硶闈㈡澘绐楀彛宸﹂《鐐圭殑浣嶇疆銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 15 dynamic
     * @since 23 static
     */
    landscapeInputRegion?: Array<window.Rect>;
    /**
     * 绔栧睆鐘舵€佹椂锛岄潰鏉夸腑鐨勯伩璁╃嚎璺濈闈㈡澘椤堕儴鐨勮窛绂伙紝鍗曚綅px銆傞粯璁ゅ€间负0銆?
     * <br>
     * <br>- 搴旂敤鍐呭叾浠栫郴缁熺粍浠朵細瀵归伩璁╃嚎浠ヤ笅鐨勮緭鍏ユ硶闈㈡澘鍖哄煙杩涜閬胯銆?
     * <br>- 闈㈡澘涓哄浐瀹氭€佹椂锛岄伩璁╃嚎鍒板睆骞曞簳閮ㄧ殑楂樺害涓嶈兘瓒呰繃灞忓箷楂樺害鐨?0%銆傚綋闈㈡澘楂樺害澶т簬灞忓箷楂樺害70%鏃讹紝鍙栭粯璁ゅ€?灏嗘棤娉曢€氳繃姝ゆ牎楠岋紝闇€瑕佸紑鍙戣€呮墜鍔ㄨ缃紝浣垮緱閬胯绾垮埌灞忓箷搴曢儴鐨勯珮搴︿笉瓒呰繃灞忓箷楂樺害鐨?0%銆?
     *
     * @default 0
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 15 dynamic
     * @since 23 static
     */
    portraitAvoidY?: int;
    /**
     * 绔栧睆鐘舵€佹椂锛岄潰鏉挎帴鏀惰緭鍏ヤ簨浠剁殑鍖哄煙銆?
     * <br>
     * <br>- 鏁扮粍澶у皬闄愬埗涓篬1, 4]銆傞粯璁ゅ€间负绔栧睆鏃剁殑闈㈡澘澶у皬銆?
     * <br>- 浼犲叆鐨勭儹鍖轰綅缃槸鐩稿浜庤緭鍏ユ硶闈㈡澘绐楀彛宸﹂《鐐圭殑浣嶇疆銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 15 dynamic
     * @since 23 static
     */
    portraitInputRegion?: Array<window.Rect>;
    /**
     * 鏄惁寮€鍚叏灞忔ā寮忋€傞粯璁ゅ€间负false銆?
     * <br>
     * <br>- 鍊间负true锛宭andscapeRect鍜宲ortraitRect鍙笉濉啓銆?
     * <br>- 鍊间负false锛宭andscapeRect鍜宲ortraitRect涓哄繀閫夊睘鎬с€?
     *
     * @default false
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 15 dynamic
     * @since 23 static
     */
    fullScreenMode?: boolean;
  }

  /**
   * 闈㈡澘涓殑閿洏鍖哄煙銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 15 dynamic
   * @since 23 static
   */
  export interface KeyboardArea {
    /**
     * 閿洏鍖哄煙鐨勪笂杈圭晫鍒伴潰鏉垮尯鍩熶笂杈圭晫鐨勮窛绂伙紝鍗曚綅涓簆x锛岃鍙傛暟涓烘暣鏁般€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 15 dynamic
     * @since 23 static
     */
    top: int;
    /**
     * 閿洏鍖哄煙鐨勪笅杈圭晫鍒伴潰鏉垮尯鍩熶笅杈圭晫鐨勮窛绂伙紝鍗曚綅涓簆x锛岃鍙傛暟涓烘暣鏁般€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 15 dynamic
     * @since 23 static
     */
    bottom: int;
    /**
     * 閿洏鍖哄煙鐨勫乏杈圭晫鍒伴潰鏉垮尯鍩熷乏杈圭晫鐨勮窛绂伙紝鍗曚綅涓簆x锛岃鍙傛暟涓烘暣鏁般€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 15 dynamic
     * @since 23 static
     */
    left: int;
    /**
     * 閿洏鍖哄煙鐨勫彸杈圭晫鍒伴潰鏉垮尯鍩熷彸杈圭晫鐨勮窛绂伙紝鍗曚綅涓簆x锛岃鍙傛暟涓烘暣鏁般€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 15 dynamic
     * @since 23 static
     */
    right: int;
  }
  /**
   * 缁戝畾杈撳叆娉曟椂鐨勯檮鍔犻€夐」銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 19 dynamic
   * @since 23 static
   */
  export interface AttachOptions {
    /**
     * 璇ュ睘鎬х敱缂栬緫妗嗗簲鐢ㄨ缃紝濡傛灉娌℃湁璁剧疆鎴栬缃潪娉曞€硷紝鍒欓粯璁ゆ病鏈夌壒瀹氱殑鍘熷洜瑙﹀彂閿洏璇锋眰銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 19 dynamic
     * @since 23 static
     */
    requestKeyboardReason?: RequestKeyboardReason;

    /**
     * 鏄惁浣胯兘绠€鍗曢敭鐩橈紝璇ュ睘鎬х敱缂栬緫妗嗗簲鐢ㄨ缃紝true琛ㄧず浣胯兘绠€鍗曢敭鐩橈紝false琛ㄧず涓嶄娇鑳界畝鍗曢敭鐩樸€?
     * <br>
     * <br>濡傛灉娌℃湁璁剧疆鎴栬缃潪娉曞€硷紝鍒欓粯璁や笉浣胯兘绠€鍗曢敭鐩樸€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 20 dynamic
     * @since 23 static
     */
    isSimpleKeyboardEnabled?: boolean;
  }

  /**
   * 鏋氫妇锛屽畾涔変簡鏂囨湰棣栧瓧姣嶅ぇ鍐欑殑涓嶅悓妯″紡銆?
   * <br>
   * | 鍚嶇О | 鍊?| 璇存槑 |
   * | -------- | -- | -------- |
   * | NONE | 0 | 涓嶈繘琛屼换浣曢瀛楁瘝澶у啓澶勭悊銆倈
   * | SENTENCES | 1 | 姣忎釜鍙ュ瓙鐨勯瀛楁瘝澶у啓銆倈
   * | WORDS | 2 | 姣忎釜鍗曡瘝鐨勯瀛楁瘝澶у啓銆倈
   * | CHARACTERS | 3 | 姣忎釜瀛楁瘝閮藉ぇ鍐欍€倈
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @since 20 dynamic
   * @since 23 static
   */
  export enum CapitalizeMode {
    /**
     * 涓嶈繘琛屼换浣曢瀛楁瘝澶у啓澶勭悊銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 20 dynamic
     * @since 23 static
     */
    NONE = 0,

    /**
     * 姣忎釜鍙ュ瓙鐨勯瀛楁瘝澶у啓銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 20 dynamic
     * @since 23 static
     */
    SENTENCES,

    /**
     * 姣忎釜鍗曡瘝鐨勯瀛楁瘝澶у啓銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 20 dynamic
     * @since 23 static
     */
    WORDS,

    /**
     * 姣忎釜瀛楁瘝閮藉ぇ鍐欍€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @since 20 dynamic
     * @since 23 static
     */
    CHARACTERS
  }

  /**
   * 瀹氫箟瀵屾枃鏈€?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export interface InputMethodRichText {
    /**
     * 浠庡瘜鏂囨湰涓彁鍙栫函鏂囨湰銆?
     *
     * @returns { string } 浠庡瘜鏂囨湰涓彁鍙栫殑绾枃鏈€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    getString(): string;

    /**
     * 鑾峰彇缁勬垚瀵屾枃鏈殑span銆?
     *
     * @returns { Array<RichTextSpan> } 缁勬垚瀵屾枃鏈殑span鏁扮粍銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    getSpans(): Array<RichTextSpan>;
  }

  /**
   * 瀹氫箟瀵屾枃鏈腑鐨勮法搴︺€?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export interface RichTextSpan {
    /**
     * 鑾峰彇span鐨勭被鍨嬨€?
     *
     * @returns { SpanType } span鐨勭被鍨嬨€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    getType(): SpanType;

    /**
     * 鑾峰彇span鐨勫唴瀹广€?
     * <br>
     * <br> > **娉ㄦ剰**
     * <br>
     * <br> >濡傛灉span绫诲瀷涓哄浘鐗囷紝鍒欏唴瀹逛负鍥剧墖鎻掑叆ArkUI瀵屾枃鏈粍浠舵椂鎼哄甫鐨勬爣绛句俊鎭€?
     *
     * @returns { string } span鐨勫唴瀹广€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    getContent(): string;

    /**
     * 鑾峰彇瀵屾枃鏈腑span鐨勮寖鍥淬€?
     *
     * @returns { Range } 瀵屾枃鏈腑span鐨勮寖鍥达紝鐢卞紑濮嬪拰缁撴潫浣嶇疆琛ㄧず銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    getRange(): Range;
  }

  /**
   * 鏋氫妇锛屽瘜鏂囨湰涓璼pan鐨勭被鍨嬨€?br>
   * <br>
   * |鍚嶇О|鍊紎鎻忚堪|
   * | -------- | -- | -------- |
   * | TEXT | 0 |绾枃鏈€倈
   * |鍥惧儚|1|鍥惧儚.|
   * |绗﹀彿|2|绗﹀彿.|
   * |鑷畾涔墊3|鑷畾涔?|
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export enum SpanType {
    /**
     * 绾枃鏈€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    TEXT = 0,

    /**
     * 鍥剧墖銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    IMAGE = 1,

    /**
     * 绗﹀彿銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    SYMBOL = 2,

    /**
     * 鑷畾涔夈€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    CUSTOM = 3
  }

  /**
   * 瀹氫箟浠ｇ悊杈撳叆娉曟敞鍐岄€夐」銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  interface RegisterOptions {
    /**
     * 瑕佷唬鐞嗙殑缂栬緫妗嗘ā寮忚寖鍥淬€傛瘡涓厓绱犲繀椤绘槸 PATTERN_* 甯搁噺涔嬩竴锛屼緥濡?[PATTERN_TEXT]{@link inputMethodEngine.PATTERN_TEXT} 鎴?
     * [PATTERN_NUMBER]{@link inputMethodEngine.PATTERN_NUMBER}銆傚鏋滄湭鎸囧畾姝ゅ弬鏁帮紝鍒欐墍鏈夌紪杈戞妯″紡閮戒細琚唬鐞嗐€傛鍙傛暟涓嶈兘涓虹┖鏁扮粍銆傚鏋滀换浣曞厓绱犱笉鏄湁鏁堢殑
     * PATTERN_* 甯搁噺锛屽皢鎶涘嚭 401 鍙傛暟閿欒銆?
     * 榛樿鍊硷細缂虹渷琛屼负锛氫唬鐞嗘墍鏈夌被鍨嬬殑缂栬緫妗嗐€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    inputPatternTypes?: Array<int>;
  }

  /**
   * 娉ㄥ唽浠ｇ悊杈撳叆娉曘€傚綋鍚岃繘绋嬪唴鐨勭紪杈戞鑾风劍銆佽Е鍙戣緭鍏ユ硶缁戝畾锛屼笖鍖归厤**RegisterOptions**涓寚瀹氱殑閫夐」鏃讹紝璇ヤ唬鐞嗚緭鍏ユ硶婵€娲汇€?
   *
   * @param { RegisterOptions } [options] - 娉ㄥ唽浠ｇ悊杈撳叆鏂规硶鐨勯€夐」銆?
   *     濡傛灉鏈寚瀹氾紝鍒欎唬鐞嗘墍鏈夌紪杈戞妯″紡銆?
   *     濡傛灉鍐嶆璋冪敤骞朵紶鍏ヤ笉鍚岀殑閫夐」锛屾柊閫夐」灏嗙敓鏁堬紙鍚庤缃殑瑕嗙洊鍏堣缃殑锛夈€?
   *     <br>榛樿鍊硷細缂虹渷琛屼负锛氫唬鐞嗘墍鏈夌紪杈戞銆?
   * @returns { Promise<void> } 杩斿洖鏃犲€肩殑 Promise
   * @throws { BusinessError } 12800008 - input method manager service error. Possible cause:
   * a system error, such as null pointer, IPC exception.
   * @throws { BusinessError } 12800027 - The caller is not a focused application.
   * @throws { BusinessError } 12800028 - The input method extension is not allowed.
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
    function registerInAppProxyIme(options?: RegisterOptions): Promise<void>;

  /**
   * 鍙栨秷鐢?[registerInAppProxyIme]{@link inputMethodEngine.registerInAppProxyIme} 娉ㄥ唽鐨勪唬鐞嗚緭鍏ユ硶銆傛 API 鍏锋湁骞傜瓑鎬э細鍗充娇鏈敞鍐屼换浣曚唬鐞嗭紝瀹冧篃浼氳繑鍥?
   * 鎴愬姛銆?
   *
   * @returns { Promise<void> } 杩斿洖鏃犲€肩殑 Promise銆?
   * @throws { BusinessError } 12800008 - input method manager service error. Possible cause:
   * a system error, such as null pointer, IPC exception.
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
    function unregisterInAppProxyIme(): Promise<void>;

  /**
   * 鑾峰彇涓€涓猍ProxyInputMethodAbility]{@link inputMethodEngine.ProxyInputMethodAbility}瀹炰緥銆?
   * 璋冪敤鑰呬笉鑳芥槸杈撳叆娉曟墿灞曪紱
   * <br>
   * <br>浣滀负浠ｇ悊杈撳叆娉曠殑璋冪敤鑰呭彲浠ヤ娇鐢ㄨ幏寰楃殑瀹炰緥璁㈤槄杈撳叆寮€濮嬩簨浠剁瓑銆?
   *
   * @returns { ProxyInputMethodAbility | null } **ProxyInputMethodAbility**瀹炰緥銆?
   * @throws { BusinessError } 12800028 - The input method extension is not allowed.
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function getProxyInputMethodAbility(): ProxyInputMethodAbility | null;

  /**
   * 鑾峰彇涓€涓猍ProxyKeyboardDelegate]{@link inputMethodEngine.ProxyKeyboardDelegate}瀹炰緥銆?
   * 璋冪敤鑰呬笉鑳芥槸杈撳叆娉曟墿灞曪紱
   * <br>
   * <br>浣滀负浠ｇ悊杈撳叆娉曠殑璋冪敤鑰呭彲浠ヤ娇鐢ㄥ疄渚嬭闃呬竴涓墿鐞嗛敭鐩樹簨浠讹紝鏂囨湰閫夋嫨鏀瑰彉浜嬩欢锛屼互鍙婃洿澶氥€?
   *
   * @returns { ProxyKeyboardDelegate | null } **ProxyKeyboardDelegate**瀹炰緥銆?
   * @throws { BusinessError } 12800028 - The input method extension is not allowed.
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  function getProxyKeyboardDelegate(): ProxyKeyboardDelegate | null;

  /**
   * 涓轰唬鐞嗚緭鍏ユ硶鎻愪緵鈥渋nputStart鈥濈殑鍥炶皟銆?
   *
   * @param { ProxyTextInputClient } inputClient - 浠ｇ悊鏂囨湰杈撳叆瀹㈡埛绔€?
   * @param { ProxyKeyboardController } keyboardController - 浠ｇ悊閿洏鎺у埗鍣ㄣ€?
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export type ProxyInputStartCallback = (inputClient: ProxyTextInputClient, keyboardController: ProxyKeyboardController) => void;

  /**
   * 鍦ㄤ互涓婣PI绀轰緥涓紝鎮ㄥ繀椤婚鍏堜娇鐢╗onInputStart]{@link inputMethodEngine.ProxyInputMethodAbility.onInputStart}鑾峰彇
   * **ProxyTextInputClient**瀹炰緥锛岀劧鍚庝娇鐢ㄨ幏鍙栫殑瀹炰緥璋冪敤API銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  interface ProxyTextInputClient {
    /**
     * 鍙戦€佸姛鑳介敭銆傝鎺ュ彛浣跨敤promise杩斿洖缁撴灉銆?
     *
     * @param { int } action - 鍔熻兘閿姩浣溿€?
     *     <br>鍙栧€奸檺瀹氫负鏁存暟銆?
     * @returns { Promise<void> } 涓嶈繑鍥炰换浣曞€肩殑Promise銆?
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to the proxy input method.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800016 - input method client is not editable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    sendKeyFunction(action: int): Promise<void>;

    /**
     * 鍒犻櫎鍏夋爣鍓嶇殑瀹氶暱鏂囨湰銆傝鎺ュ彛浣跨敤promise杩斿洖缁撴灉銆?
     *
     * @param { int } length - 鏂囨湰闀垮害锛屼笉鑳藉皬浜?銆?
     *     <br>鍙栧€奸檺瀹氫负鏁存暟銆?
     * @returns { Promise<void> } 涓嶈繑鍥炰换浣曞€肩殑Promise銆?
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to the proxy input method.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800016 - input method client is not editable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    deleteForward(length: int): Promise<void>;

    /**
     * 鍒犻櫎鍏夋爣鍚庣殑瀹氶暱鏂囨湰銆傝鎺ュ彛浣跨敤promise杩斿洖缁撴灉銆?
     *
     * @param { int } length - 鏂囨湰闀垮害锛屼笉鑳藉皬浜?銆?
     *     <br>鍙栧€奸檺瀹氫负鏁存暟銆?
     * @returns { Promise<void> } 涓嶈繑鍥炰换浣曞€肩殑Promise銆?
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to the proxy input method.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800016 - input method client is not editable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    deleteBackward(length: int): Promise<void>;

    /**
     * 鎻掑叆鏂囨湰銆傝鎺ュ彛浣跨敤promise杩斿洖缁撴灉銆?
     *
     * @param { string } text - 瑕佹彃鍏ョ殑鏂囨湰銆?
     * @returns { Promise<void> } 涓嶈繑鍥炰换浣曞€肩殑Promise銆?
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to the proxy input method.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800016 - input method client is not editable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    insertText(text: string): Promise<void>;

    /**
     * 鑾峰彇鍏夋爣鍓嶇壒瀹氶暱搴︾殑鏂囨湰銆傝鎺ュ彛浣跨敤promise杩斿洖缁撴灉銆?
     *
     * @param { int } length - 鏂囨湰闀垮害锛屼笉鑳藉皬浜?銆?
     *     <br>鍙栧€奸檺瀹氫负鏁存暟銆?
     * @returns { Promise<string> } Promise鐢ㄤ簬杩斿洖鍏夋爣鍓嶆寚瀹氶暱搴︾殑鏂囨湰銆?
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to the proxy input method.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800016 - input method client is not editable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    getForward(length: int): Promise<string>;

    /**
     * 鑾峰彇鍏夋爣鍚庣壒瀹氶暱搴︾殑鏂囨湰銆傝鎺ュ彛浣跨敤promise杩斿洖缁撴灉銆?
     *
     * @param { int } length - 鏂囨湰闀垮害锛屼笉鑳藉皬浜?銆?
     *     <br>鍙栧€奸檺瀹氫负鏁存暟銆?
     * @returns { Promise<string> } Promise鐢ㄤ簬杩斿洖鍏夋爣鍚庣壒瀹氶暱搴︾殑鏂囨湰銆?
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to the proxy input method.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800016 - input method client is not editable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    getBackward(length: int): Promise<string>;

    /**
     * 鑾峰彇缂栬緫妗嗙殑灞炴€с€傝鎺ュ彛浣跨敤promise杩斿洖缁撴灉銆?
     *
     * @returns { Promise<EditorAttribute> } Promise鐢ㄤ簬杩斿洖缂栬緫妗嗙殑灞炴€с€?
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to the proxy input method.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    getEditorAttribute(): Promise<EditorAttribute>;

    /**
     * 绉诲姩鍏夋爣銆傝鎺ュ彛浣跨敤promise杩斿洖缁撴灉銆?
     *
     * @param { Direction } direction - 鍏夋爣绉诲姩鐨勬柟鍚戙€?
     * @returns { Promise<void> } 涓嶈繑鍥炰换浣曞€肩殑Promise銆?
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to the proxy input method.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800016 - input method client is not editable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    moveCursor(direction: Direction): Promise<void>;

    /**
     * 鏍规嵁鎸囧畾鐨勮寖鍥撮€夋嫨鏂囨湰銆傝鎺ュ彛浣跨敤promise杩斿洖缁撴灉銆?
     *
     * @param { Range } range - 鎵€閫夋枃鏈殑鑼冨洿銆?
     * @returns { Promise<void> } 涓嶈繑鍥炰换浣曞€肩殑Promise銆?
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to the proxy input method.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    selectByRange(range: Range): Promise<void>;

    /**
     * 鏍规嵁鍏夋爣绉诲姩鏂瑰悜閫夋嫨鏂囨湰銆傝鎺ュ彛浣跨敤promise杩斿洖缁撴灉銆?
     *
     * @param { Movement } movement - 閫変腑鏂囨湰鏃跺厜鏍囩Щ鍔ㄧ殑鏂瑰悜銆?
     * @returns { Promise<void> } 涓嶈繑鍥炰换浣曞€肩殑Promise銆?
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to the proxy input method.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    selectByMovement(movement: Movement): Promise<void>;

    /**
     * 鑾峰彇鍏夋爣鎵€鍦ㄦ枃鏈殑绱㈠紩銆傝鎺ュ彛浣跨敤promise杩斿洖缁撴灉銆?
     *
     * @returns { Promise<int> } Promise鐢ㄤ簬杩斿洖缁撴灉銆?
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to the proxy input method.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800016 - input method client is not editable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    getTextIndexAtCursor(): Promise<int>;

    /**
     * 鍙戦€佹墿灞曠紪杈戞搷浣溿€傝鎺ュ彛浣跨敤promise杩斿洖缁撴灉銆?
     *
     * @param { ExtendAction } action - 瑕佸彂閫佺殑鎵╁睍缂栬緫鎿嶄綔銆?
     * @returns { Promise<void> } 涓嶈繑鍥炰换浣曞€肩殑Promise銆?
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to the proxy input method.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @throws { BusinessError } 12800016 - input method client is not editable.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    sendExtendAction(action: ExtendAction): Promise<void>;
  }

  /**
   * 鎮ㄥ繀椤婚鍏堜娇鐢╗onInputStart]{@link inputMethodEngine.ProxyInputMethodAbility.onInputStart}鑾峰彇涓€涓?
   * **ProxyKeyboardController**瀹炰緥锛岀劧鍚庝娇鐢ㄨ瀹炰緥璋冪敤浠ヤ笅鎺ュ彛銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  interface ProxyKeyboardController {
    /**
     * 閫氱煡妗嗘灦鑷畾涔夐敭鐩樺凡琚殣钘忋€傚綋鐢ㄦ埛鐐瑰嚮涓婄殑闅愯棌鎸夐挳鏃?
     * 鑷畾涔夐敭鐩樻椂锛屽簲鐢ㄧ▼搴忚皟鐢ㄦ鎺ュ彛閫氱煡缂栬緫妗嗚嚜瀹氫箟閿洏宸查殣钘忋€?
     *
     * @returns { Promise<void> } 涓嶈繑鍥炰换浣曞€肩殑Promise銆?
     * @throws { BusinessError } 12800003 - input method client error. Possible causes:
     *     1.the edit box is not focused. 2.no edit box is bound to the proxy input method.
     *     3.ipc failed due to the large amount of data transferred or other reasons.
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    hideSelf(): Promise<void>;
  }

  /**
   * 鍦ㄤ互涓婣PI绀轰緥涓紝鎮ㄥ繀椤婚鍏堜娇鐢╗getProxyInputMethodAbility]{@link inputMethodEngine.getProxyInputMethodAbility}鏉ヨ幏鍙栦竴涓?
   * **ProxyInputMethodAbility**瀹炰緥锛岀劧鍚庝娇鐢ㄨ幏鍙栧埌鐨勫疄渚嬭皟鐢ㄦ帴鍙ｃ€?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  interface ProxyInputMethodAbility {
    /**
     * 璁㈤槄鈥渋nputStart鈥濅簨浠躲€?
     *
     * @param { ProxyInputStartCallback } callback - 褰撶紪杈戞璇锋眰浠ｇ悊杈撳叆鏃惰皟鐢ㄧ殑鍥炶皟鏂规硶銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    onInputStart(callback: ProxyInputStartCallback): void;

    /**
     * 鍙栨秷璁㈤槄鈥渋nputStart鈥濅簨浠躲€?
     *
     * @param { ProxyInputStartCallback } [callback] - 鍙€夛紝褰撶紪杈戞璇锋眰
     *     浠ｇ悊杈撳叆娉曘€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    offInputStart(callback?: ProxyInputStartCallback): void;

    /**
     * 璁㈤槄'閿洏鏄剧ず'浜嬩欢銆?
     *
     * @param { Callback<void> } callback - 鏄剧ず浠ｇ悊閿洏鏃惰皟鐢ㄧ殑鍥炶皟銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    onKeyboardShow(callback: Callback<void>): void;

    /**
     * 鍙栨秷璁㈤槄'閿洏鏄剧ず'浜嬩欢銆?
     *
     * @param { Callback<void> } [callback] - 鍙€夛紝褰撴樉绀轰唬鐞嗛敭鐩樻椂璋冪敤鐨勫洖璋冦€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    offKeyboardShow(callback?: Callback<void>): void;

    /**
     * 璁㈤槄鈥滈敭鐩橀殣钘忊€濅簨浠躲€?
     *
     * @param { Callback<void> } callback - 闅愯棌浠ｇ悊閿洏鏃惰皟鐢ㄧ殑鍥炶皟銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    onKeyboardHide(callback: Callback<void>): void;

    /**
     * 鍙栨秷璁㈤槄鈥滈敭鐩橀殣钘忊€濅簨浠躲€?
     *
     * @param { Callback<void> } [callback] - 鍙€夛紝褰撲唬鐞嗛敭鐩橀殣钘忔椂璋冪敤鐨勫洖璋冦€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    offKeyboardHide(callback?: Callback<void>): void;

    /**
     * 璁㈤槄鈥渦nregister鈥濅簨浠躲€傚綋妗嗘灦琚姩鍦板彇娑堟敞鍐屼唬鐞嗚緭鍏ユ硶锛堜緥濡傦紝褰撹秴杩囨敞鍐岄檺鍒舵椂锛夈€?
     * 鏀跺埌姝ゅ洖璋冨悗锛屽鏋滃簲鐢ㄥ綋鍓嶅浜庣劍鐐圭姸鎬侊紝闇€瑕佺户缁娇鐢ㄤ唬鐞嗚緭鍏ユ硶锛屽畠搴旇绔嬪嵆鍐嶆璋冪敤registerInAppProxyIme()锛?
     * 濡傛灉娌℃湁鑱氱劍锛屽畠搴旇鍦ㄩ噸鏂拌幏寰楄仛鐒︽椂閲嶆柊娉ㄥ唽銆?
     *
     * @param { Callback<void> } callback - 浠ｇ悊杈撳叆娉曡鍔ㄦ敞閿€鏃惰皟鐢ㄧ殑鍥炶皟銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    onUnregister(callback: Callback<void>): void;

    /**
     * 鍙栨秷璁㈤槄鈥渦nregister鈥濅簨浠躲€?
     *
     * @param { Callback<void> } [callback] - 鍙€夛紝浠ｇ悊杈撳叆娉曡鍔ㄦ敞閿€鏃惰皟鐢ㄧ殑鍥炶皟銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    offUnregister(callback?: Callback<void>): void;
  }

  /**
   * 鍦ㄤ互涓婣PI绀轰緥涓紝鎮ㄥ繀椤婚鍏堜娇鐢╗getProxyKeyboardDelegate]{@link inputMethodEngine.getProxyKeyboardDelegate}鑾峰彇涓€涓?
   * **ProxyKeyboardDelegate**瀹炰緥锛岀劧鍚庝娇鐢ㄨ幏鍙栧埌鐨勫疄渚嬭皟鐢ㄦ帴鍙ｃ€?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  interface ProxyKeyboardDelegate {
    /**
     * 璁㈤槄鍏抽敭浜嬩欢銆?
     *
     * @param { InputKeyEventCallback } callback - 褰撳叧閿簨浠跺彂鐢熸椂璋冪敤鐨勫洖璋冦€?
     *     濡傛灉key鏄簨浠惰闃呰€呭鐞嗙殑锛岄偅涔堝洖璋冨簲璇ユ槸return true锛屽惁鍒欒繑鍥瀎alse銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    onKeyEvent(callback: InputKeyEventCallback): void;
    /**
     * 鍙栨秷璁㈤槄鍏抽敭浜嬩欢銆?
     *
     * @param { InputKeyEventCallback } [callback] - 鍙€夛紝褰撳叧閿簨浠跺彂鐢熸椂璋冪敤鐨勫洖璋冦€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    offKeyEvent(callback?: InputKeyEventCallback): void;

    /**
     * 璁㈤槄娓告爣涓婁笅鏂囨洿鏀广€?
     *
     * @param { CursorContextChangeCallback } callback - 褰撴父鏍囦俊鎭彂鐢熷彉鍖栨椂璋冪敤鐨勫洖璋冦€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    onCursorContextChange(callback: CursorContextChangeCallback): void;
    /**
     * 鍙栨秷璁㈤槄娓告爣涓婁笅鏂囨洿鏀广€?
     *
     * @param { CursorContextChangeCallback } [callback] - 鍙€夛紝褰撴父鏍囦俊鎭椂璋冪敤鐨勫洖璋?
     *     鏀瑰彉銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    offCursorContextChange(callback?: CursorContextChangeCallback): void;

    /**
     * 璁㈤槄閫夋嫨鏇存敼銆?
     *
     * @param { SelectionChangeCallback } callback - 鏂囨湰閫夋嫨鏇存敼鏃惰皟鐢ㄧ殑鍥炶皟銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    onSelectionChange(callback: SelectionChangeCallback): void;
    /**
     * 鍙栨秷璁㈤槄閫夋嫨鏇存敼銆?
     *
     * @param { SelectionChangeCallback } [callback] - 鍙€夛紝褰撴枃鏈€夋嫨鏇存敼鏃惰皟鐢ㄧ殑鍥炶皟銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    offSelectionChange(callback?: SelectionChangeCallback): void;

    /**
     * 璁㈤槄鏂囨湰鏇存敼銆?
     *
     * @param { Callback<string> } callback - 鏂囨湰鏇存敼鏃惰皟鐢ㄧ殑鍥炶皟銆?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    onTextChange(callback: Callback<string>): void;
    /**
     * 鍙栨秷璁㈤槄鏂囨湰鏇存敼銆?
     *
     * @param { Callback<string> } [callback] - 鍙€夛紝褰撴枃鏈洿鏀规椂璋冪敤鐨勫洖璋冦€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    offTextChange(callback?: Callback<string>): void;

    /**
     * 璁㈤槄杈撳叆鏂囨湰灞炴€ф洿鏀广€?
     *
     * @param { Callback<EditorAttribute> } callback - 缂栬緫鍣ㄥ睘鎬ф洿鏀规椂璋冪敤鐨勫洖璋冦€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    onEditorAttributeChanged(callback: Callback<EditorAttribute>): void;
    /**
     * 鍙栨秷璁㈤槄杈撳叆鏂囨湰灞炴€ф洿鏀广€?
     *
     * @param { Callback<EditorAttribute> } [callback] - 鍙€夛紝褰撶紪杈戝櫒鐨勫睘鎬ф洿鏀规椂璋冪敤鐨勫洖璋冦€?
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    offEditorAttributeChanged(callback?: Callback<EditorAttribute>): void;
  }

  /**
   * 鏋氫妇棰勪笂灞忔枃鏈殑涓嬪垝绾挎牱寮忋€?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export enum UnderlineStyle {
    /**
     * 鏃犱笅鍒掔嚎銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    NONE = 0,
    /**
     * 瀹炵嚎涓嬪垝绾裤€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    SOLID = 1,
    /**
     * 娉㈡氮绾夸笅鍒掔嚎銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    WAVY = 2,
    /**
     * 铏氱嚎涓嬪垝绾裤€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    DASHED = 3
  }

  /**
   * 棰勪笂灞忔枃鏈殑鏍峰紡銆?
   *
   * @syscap SystemCapability.MiscServices.InputMethodFramework
   * @stagemodelonly
   * @since 26.1.0 dynamic&static
   */
  export interface PreviewTextStyle {
    /**
     * 涓嬪垝绾挎牱寮忋€?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    underlineStyle: UnderlineStyle;
    /**
     * 涓嬪垝绾块鑹诧紝鏍煎紡涓?xRRGGBB銆傚彲閫夊弬鏁帮紝涓嶄紶鏃朵笅鍒掔嚎棰滆壊搴旈伒寰簲鐢ㄤ富棰橀鑹层€傝嫢鎼哄甫閫忔槑搴︼紝閫忔槑搴︽棤鏁堬紝灏嗚缂栬緫鍣ㄥ拷鐣ャ€?
     * 鍙栧€奸檺瀹氫负鏁存暟銆傞粯璁ゅ€硷細缂虹渷琛屼负锛氫笉浼犻€掗鑹茬粰缂栬緫妗嗭紝鐢辩紪杈戞澶勭悊锛岄粯璁よ窡闅忓厜鏍囪壊銆?
     *
     * @syscap SystemCapability.MiscServices.InputMethodFramework
     * @stagemodelonly
     * @since 26.1.0 dynamic&static
     */
    underlineColor?: int;
  }
}

export default inputMethodEngine;
