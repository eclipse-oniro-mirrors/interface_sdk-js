/*
 * Copyright (c) 2025 Huawei Device Co., Ltd.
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

import { Plugins, PluginContext } from '../common/plugin-context';
import { GlobalObject, ProjectConfig } from './utils/api_check_plugin_typedef';
import { createOrCleanProjectConfig, readCardPageSet, readPermissions, readSyscapInfo, readSystemModules, creatApiCheckConfig } from './utils/api_check_plugin_utils';
import { ApiCheckWrapperServiceHost } from './api-check-wrapper';
import { getApiCheckWrapperServiceHost, clearJsDocNodeCheckConfigCache } from './src/api_check_config';
import { checkApiExpression, WrapperApi } from './api-check-wrapper/src/api_check_wrapper';
import { getGlobalMonitor, API_CHECK_PLUGIN_ENABLED } from './utils/performance_monitor';
import { PERF } from './utils/perf_constants';
import { availableNodeCheckConfigCache } from './utils/validators/available_decorator_utils';

export let externalApiCheckPlugin = new Map();
const externalCheckersByConfig = new WeakMap<ProjectConfig, typeof externalApiCheckPlugin>();
export let fileAvailableCheckCache: Map<string, boolean> = new Map<string, boolean>();
export let fileApiAvailableCheckCache: Map<string, boolean> = new Map<string, boolean>();
export let suppressWarningsCheckPlugin = new Map();

/**
 * 检测当前是否为LSP编辑态，LSP宿主通过isCoding()标识。
 */
function checkLspMode(context: PluginContext): void {
  const pluginContext = context as PluginContext & { isCoding?: () => boolean };
  if (typeof pluginContext.isCoding === 'function' && pluginContext.isCoding()) {
    availableNodeCheckConfigCache.clear();
    fileAvailableCheckCache.clear();
    fileApiAvailableCheckCache.clear();
    clearJsDocNodeCheckConfigCache();
    suppressWarningsCheckPlugin.clear();
    globalObject.isLspMode = true;
  } else {
    globalObject.isLspMode = false;
  }
}

/**
 * 导出projectConfig作为全局变量
 */
export const globalObject: GlobalObject = {
  projectConfig: createOrCleanProjectConfig(),
  isLspMode: false
}

/**
 * 入口方法
 *
 * @returns { Plugins }
 */
export function apiCheckPlugin(): Plugins {
  return {
    name: 'api-check-plugins',
    checked: apiCheckCallback,
    clean(): void {
      resetPlugins();
    }
  };
}

/**
 * 入口回调方法，调用ApiCheckWrapper启动插件校验功能。
 *
 * @param { PluginContext } this PluginContext对象
 */
function apiCheckCallback(this: PluginContext): void {
  if (!API_CHECK_PLUGIN_ENABLED) {
    return;
  }
  const monitor = getGlobalMonitor();
  monitor.startGlobal();
  monitor.start(PERF.CALLBACK);

  try {
    const currentProjectConfig: ProjectConfig | undefined = this.getProjectConfig() as ProjectConfig | undefined;
    if (currentProjectConfig) {
      monitor.start(PERF.INIT_CONFIG);
      initApiCheckConfig(currentProjectConfig);
      monitor.end(PERF.INIT_CONFIG);

      Object.assign(globalObject.projectConfig, currentProjectConfig);
      const ContextPtr = WrapperApi.arktsGlobal.compilerContext?.peer ?? this.getContextPtr();
      const apiCheckHost: ApiCheckWrapperServiceHost = getApiCheckWrapperServiceHost();
      checkLspMode(this);

      monitor.start(PERF.CHECK_EXPR);
      checkApiExpression(apiCheckHost, ContextPtr);
      monitor.end(PERF.CHECK_EXPR);
    }
    else {
      throw new Error('[API_CHECK_PLUGIN] Get ProjectConfig Fail');
    }
  }
  catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error(`[API_CHECK_PLUGIN] ${errorMessage}`);
  }
  finally {
    monitor.end(PERF.CALLBACK);
    monitor.endGlobal();
    monitor.report();
    monitor.reset();
  }
}

/**
 * 初始化projectConfig，通过调用各方法改装该对象，新增插件需要的各属性。
 *
 * @param { ProjectConfig } projectConfig 获取的系统配置信息
 */
export function initApiCheckConfig(projectConfig: ProjectConfig): void {
  if (projectConfig.initApiCheckTag) {
    externalApiCheckPlugin = externalCheckersByConfig.get(projectConfig) ?? new Map();
    return;
  }
  externalApiCheckPlugin = new Map();
  Object.assign(projectConfig, creatApiCheckConfig());
  readPermissions(projectConfig);
  readCardPageSet(projectConfig);
  readSystemModules(projectConfig);
  readSyscapInfo(projectConfig);
  externalCheckersByConfig.set(projectConfig, externalApiCheckPlugin);
  projectConfig.initApiCheckTag = true;
}

function resetPlugins(): void {
  clearJsDocNodeCheckConfigCache();
  externalApiCheckPlugin = new Map();
  fileAvailableCheckCache = new Map();
  fileApiAvailableCheckCache = new Map();
  suppressWarningsCheckPlugin = new Map();
  globalObject.isLspMode = false;
}
