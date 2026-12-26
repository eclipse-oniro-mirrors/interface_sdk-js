/*
 * Copyright (c) 2025 Huawei Device Co., Ltd.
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

const ts = require('typescript');
const fs = require('fs');
const path = require('path');
const commander = require('commander');

const typeArray = ['long', 'double', 'int'];
// 并发处理时单次执行文件数量
const SPLIT_LENGTH = 100;

let inputDir = '';
let outputDir = '';
let index = '';
let jsDocContent = '';
let tagDataList = [];
const apiTransformPath = '\\APITransformOutPath';
const apiRemovalPath = '\\APIduplicateRemovalOutPath';
const jsDocTransformPath = '\\jsDocTransformOutPath';

function main() {
  const program = new commander.Command();
  program
    .name('intToNumber')
    .version('0.0.1');
  program
    .option('--path <string>', 'input path')
    .option('--output <string>', 'output path')
    .option('--index <string>', 'split index')
    .action((opts) => {
      if (!opts.path || !opts.output) {
        console.error('Error: Must provide --path and --output parameters');
        process.exit(1);
      }

      // 将相对路径解析为绝对路径
      inputDir = path.resolve(opts.path);
      outputDir = path.resolve(opts.output);
      index = opts.index;

      // 检查输入目录是否存在
      if (!fs.existsSync(inputDir)) {
        console.error(`Error: Input directory does not exist: ${inputDir}`);
        process.exit(1);
      }

      let apiUtFiles1 = [];
      readFile(inputDir + '/api', apiUtFiles1);
      readFile(inputDir + '/arkts', apiUtFiles1);
      apiUtFiles1 = splitEntryArray(apiUtFiles1);
      tsTransform(inputDir, apiTransformPath, apiUtFiles1, recursionAstCallback);

      tsTransform(inputDir + apiTransformPath, apiRemovalPath, apiUtFiles1, recursionAstCallback2);

      tsTransform(inputDir + apiRemovalPath, jsDocTransformPath, apiUtFiles1, parseJSDocCallback);

      tsTransform(inputDir + jsDocTransformPath, outputDir, apiUtFiles1, parseJSDocCallback2);
    });
  program.parse(process.argv);
}

/**
 * 按 index 参数对文件列表分片，用于并发处理
 * @param {Array<string>} files 文件相对路径列表
 * @returns {Array<string>} 分片后的文件列表
 */
function splitEntryArray(files) {
  // 需要并发执行
  if (index && index !== '') {
    const splitNumber = Number.parseInt(index, 10);
    if (splitNumber < 9) {
      files = files.splice(splitNumber * SPLIT_LENGTH, SPLIT_LENGTH);
    } else {
      files = files.splice(splitNumber * SPLIT_LENGTH, files.length - splitNumber * SPLIT_LENGTH);
    }
  }
  return files;
}

/**
 * 读取目录下所有文件
 * @param {string} dir 文件目录
 * @param {Array} utFiles 所有文件
 */
function readFile(dir, utFiles) {
  if (!fs.existsSync(dir)) {
    return;
  }
  try {
    const files = fs.readdirSync(dir);
    files.forEach((element) => {
      if (element === 'build-tools') {
        return;
      }
      const filePath = path.join(dir, element);
      const status = fs.statSync(filePath);
      if (status.isDirectory()) {
        readFile(filePath, utFiles);
      } else {
        utFiles.push(filePath.replace(inputDir, ''));
      }
    });
  } catch (e) {
    console.error('Error reading files: ' + e.message);
  }
}

/**
 * 遍历所有文件进行处理
 * @param {string} inputurl 输入目录
 * @param {string} outputPath 输出目录
 * @param {Array} utFiles 所有文件
 * @param {recursionAstCallback} callback 回调函数
 */
function tsTransform(inputurl, outputPath, utFiles, callback) {
  utFiles.forEach((url) => {
    const apiBaseName = path.basename(url);
    tagDataList = [];
    if (/\.d\.ts/.test(apiBaseName) || /\.d\.ets/.test(apiBaseName)) {
      let content = fs.readFileSync(inputurl + url, 'utf-8');
      jsDocContent = content;
      const fileName = processFileName(inputurl + url);
      ts.transpileModule(content, {
        compilerOptions: {
          target: ts.ScriptTarget.ES2017,
          etsAnnotationsEnable: true
        },
        fileName: fileName,
        transformers: { before: [callback(inputurl + url, outputPath)] }
      });
    } else {
      let content = fs.readFileSync(inputDir + url, 'utf-8');
      const fileOutputPath = replaceInputDirWithOutputDir(inputDir + url, inputDir, outputDir);
      ensureDirectoryExists(fileOutputPath);
      fs.writeFileSync(fileOutputPath, content);
    }
  });
}

/**
 * 统一处理文件名称，修改后缀等
 * @param {string} filePath 文件路径
 * @returns {string} filename 文件名称
 */
function processFileName(filePath) {
  return path
    .basename(filePath)
    .replace(/\.d\.ts$/g, '.ts')
    .replace(/\.d\.ets$/g, '.ets');
}

/**
 * 每个文件处理签回调函数第一个
 * @callback recursionAstCallback
 * @param {string} url 文件路径
 * @param {string} outDirSuffix 输出目录相对输入目录的后缀
 * @returns {Function}
 */
function recursionAstCallback(url, outDirSuffix) {
  return (context) => {
    return (sourceFile) => {
      const node = processVisitEachChild1(context, sourceFile);
      const printer = ts.createPrinter({ newLine: ts.NewLineKind.LineFeed });
      const result = printer.printNode(ts.EmitHint.Unspecified, node, sourceFile);
      const outputPath = url.replace(inputDir, inputDir + outDirSuffix);
      ensureDirectoryExists(outputPath);
      fs.writeFileSync(outputPath, result);
      return ts.factory.createSourceFile([], ts.SyntaxKind.EndOfFileToken, ts.NodeFlags.None);
    };
  };
}

/**
 * 每个文件处理签回调函数第一个
 * @callback recursionAstCallback
 * @param {string} url 文件路径
 * @param {string} outDirSuffix 输出目录相对输入目录的后缀
 * @returns {Function}
 */
function recursionAstCallback2(url, outDirSuffix) {
  return (context) => {
    return (sourceFile) => {
      const node = processVisitEachChild2(context, sourceFile);
      const printer = ts.createPrinter({ newLine: ts.NewLineKind.LineFeed });
      const result = printer.printNode(ts.EmitHint.Unspecified, node, sourceFile);
      const outputPath = url.replace(inputDir + apiTransformPath, inputDir + outDirSuffix);
      ensureDirectoryExists(outputPath);
      fs.writeFileSync(outputPath, result);
      return ts.factory.createSourceFile([], ts.SyntaxKind.EndOfFileToken, ts.NodeFlags.None);
    };
  };
}

/**
 * 每个文件处理签回调函数第一个
 * @callback parseJSDocCallback
 * @param {string} url 文件路径
 * @param {string} outDirSuffix 输出目录相对输入目录的后缀
 * @returns {Function}
 */
function parseJSDocCallback(url, outDirSuffix) {
  return (context) => {
    return (sourceFile) => {
      const node = parseJSDocVisitEachChild1(context, sourceFile);
      changeContent(tagDataList);
      const outputPath = url.replace(inputDir + apiRemovalPath, inputDir + outDirSuffix);
      ensureDirectoryExists(outputPath);
      fs.writeFileSync(outputPath, jsDocContent);
      return ts.factory.createSourceFile([], ts.SyntaxKind.EndOfFileToken, ts.NodeFlags.None);
    };
  };
}

/**
 * 每个文件处理签回调函数第一个
 * @callback parseJSDocCallback
 * @param {string} url 文件路径
 * @returns {Function}
 */
function parseJSDocCallback2(url) {
  return (context) => {
    return (sourceFile) => {
      const node = parseJSDocVisitEachChild2(context, sourceFile);
      changeContent(tagDataList);
      const outputPath = replaceInputDirWithOutputDir(url, inputDir + jsDocTransformPath, outputDir);
      ensureDirectoryExists(outputPath);
      fs.writeFileSync(outputPath, jsDocContent);
      return ts.factory.createSourceFile([], ts.SyntaxKind.EndOfFileToken, ts.NodeFlags.None);
    };
  };
}

/**
 * 遍历处理tsnode节点
 * @param {ts.TransformationContext} context 遍历转换上下文
 * @param {ts.Node} node 待处理的节点
 * @returns {ts.Node} 处理后的节点
 */
function parseJSDocVisitEachChild1(context, node) {
  return ts.visitEachChild(node, processAllNodes, context);
  function processAllNodes(currentNode) {
    if (currentNode.jsDoc) {
      processAllNodesJSDoc(currentNode.jsDoc);
    }
    return ts.visitEachChild(currentNode, processAllNodes, context);
  }
  function processAllNodesJSDoc(jsDocNode) {
    jsDocNode.forEach(doc => {
      if (/(long|double|int)/.test(doc.getText())) {
        jsDocNodeForeach(doc.tags || [], doc);
      }
    });
  }
  function jsDocNodeForeach(tags, doc) {
    tags.forEach(tag => {
      const tagName = tag.tagName ? tag.tagName.getText() : '';
      if (tagName === 'useinstead') {
        handleUseinsteadTag(tag);
        return;
      }
      if (!tag.typeExpression) {
        return;
      }
      const typeExpr = tag.typeExpression;
      const newTypeExpr = parseTypeExpr(typeExpr);
      applJSDocTransformations(typeExpr.type, newTypeExpr, tagDataList, true);
    });
    const commentText = doc.getText();
    const globalPosStart = doc.pos;
    const regex = /\{@link\s+([\s\S]*?)\}/gi;
    for (let match = regex.exec(commentText); match !== null; match = regex.exec(commentText)) {
      handleLinkMatch(match, globalPosStart);
    }
  }

  function parseTypeExpr(typeExpr) {
    let newTypeExpr = typeExpr;
    if (typeExpr.type.kind === ts.SyntaxKind.JSDocNullableType) {
      newTypeExpr = judgeKind(typeExpr.type);
    } else {
      newTypeExpr = parseTypeExpression(typeExpr.type);
    }
    return newTypeExpr;
  }
  function judgeKind(typeExprType) {
    if (typeExprType.type.kind && typeExprType.type.kind === ts.SyntaxKind.ParenthesizedType) {
      return parseTypeExpression(typeExprType.type.type);
    } else {
      return parseTypeExpression(typeExprType.type);
    }
  }
  function parseTypeExpression(currentNode) {
    if (ts.isTypeReferenceNode(currentNode) && ts.isIdentifier(currentNode.typeName) && typeArray.includes(currentNode.typeName.getText())) {
      currentNode = ts.factory.createKeywordTypeNode(ts.SyntaxKind.NumberKeyword);
    }
    return ts.visitEachChild(currentNode, parseTypeExpression, context);
  }
}

/**
 * 处理单个 {@link} 匹配项，仅处理带函数签名 () 的场景
 * 严格保留原始文本格式，不修改空格、换行、缩进
 * @param {Array} match - 正则匹配结果
 * @param {number} globalPosStart - 全局起始偏移位置
 */
function handleLinkMatch(match, globalPosStart) {
  const fullMatch = match[0];
  const linkContent = match[1];
  let convertedText = fullMatch;
  if (!/\([\s\S]*\)/.test(linkContent)) {
    return;
  }
  const processedContent = processSignatureContent(linkContent);
  convertedText = fullMatch.replace(linkContent, processedContent);
  if (convertedText !== fullMatch) {
    tagDataList.push({
      pos: globalPosStart + match.index,
      end: globalPosStart + match.index + fullMatch.length,
      convertedText: convertedText
    });
  }
}

/**
 * 处理 @useinstead 标签签名，正则替换 int/long/double
 * 注意：值为 @ 前缀（如 @ohos.xxx:yyy）时，TS 会将其拆为两个 tag，
 * useinstead 节点的 getFullText() 只含 "@useinstead "，真正的值落在后一个 tag，
 * 因此从 tag 起始位置取到整条 JSDoc 注释末尾（tag.parent.getFullText()），
 * 以 @useinstead 为首正则匹配完整值，无需依赖全局 jsDocContent。
 * @param {ts.JSDocTag} tag 标签节点
 */
function handleUseinsteadTag(tag) {
  const doc = tag.parent;
  const docStart = doc.getFullStart();
  const tagStart = tag.getFullStart();
  const text = doc.getFullText().substring(tagStart - docStart);
  const regex = /@useinstead\s+((?:(?!\n\s*\*\s*@)[\s\S])*?)(?=\n\s*\*\s*@|\n\s*\*\/|$)/;
  const match = regex.exec(text);
  if (!match) {
    return;
  }
  const value = match[1];
  if (!/\b(int|long|double)\b/.test(value)) {
    return;
  }
  const converted = value.replace(/\b(int|long|double)\b/g, 'number');
  const start = tagStart + match.index + match[0].indexOf(value);
  const end = start + value.length;
  tagDataList.push({ pos: start, end: end, convertedText: converted });
}

/**
 * 处理函数签名内容，替换类型并合并number
 * 【核心：不修改原始空格、换行、缩进、括号格式】
 * @param {string} content - 原始 {@link} 内部内容
 * @returns {string} 处理后内容，格式完全保留
 */
function processSignatureContent(content) {
  let result = content.replace(/\b(int|long|double)\b/g, 'number');
  return result.replace(/(\()([\s\S]*?)(\))/g, (originalMatch, openBracket, paramStr, closeBracket) => {
    const params = paramStr.split(',');
    const processedParams = params.map(param => processSingleParameter(param));
    return openBracket + processedParams.join(',') + closeBracket;
  });
}

/**
 * 处理单个参数，合并number，保留原始空格/换行
 * @param {string} param - 原始单个参数字符串（含空白符）
 * @returns {string} 处理后参数，格式不变
 */
function processSingleParameter(param) {
  if (!param.includes(':')) {
    return param;
  }
  const colonIndex = param.indexOf(':');
  const paramNamePart = param.substring(0, colonIndex);
  const typePart = param.substring(colonIndex + 1);
  const typeItems = typePart.split(/\s*\|\s*/);
  const newTypeItems = [];
  const numberTypes = new Set();
  for (const type of typeItems) {
    const trimmedType = type.trim();
    if (trimmedType.startsWith('number')) {
      if (!numberTypes.has(trimmedType)) {
        newTypeItems.push(type);
        numberTypes.add(trimmedType);
      }
    } else {
      newTypeItems.push(type);
    }
  }
  return paramNamePart + ':' + newTypeItems.join(' | ');
}

/**
 * 将转换后的类型打印为文本并记录到待替换列表
 * @param {ts.TypeNode} typeExpr 原始类型节点
 * @param {ts.TypeNode} newTypeExpr 转换后的类型节点
 * @param {Array} dataList 待替换数据列表
 * @param {boolean} isChange 是否在转换阶段（round3）
 */
function applJSDocTransformations(typeExpr, newTypeExpr, dataList, isChange) {
  if (!typeExpr && !newTypeExpr) {
    return;
  }
  const printer = ts.createPrinter({ newLine: ts.NewLineKind.LineFeed });
  const finalContent = printer.printNode(ts.EmitHint.Unspecified, newTypeExpr)
    //去除注释内容中空格，换行，分号等异常字符
    .replace(/\s*;\s*/g, ', ')
    .replace(/,\s*}$/, ' }')
    .replace(/\s+/g, ' ')
    .replace(/, \}/g, '}');
  if (finalContent.includes('number') && typeExpr.kind === ts.SyntaxKind.JSDocNullableType && !finalContent.includes('?number') && isChange) {
    if (typeExpr.type.type && typeExpr.type.type.kind === ts.SyntaxKind.UnionType) {
      const data = {
        pos: typeExpr.pos,
        end: typeExpr.end,
        convertedText: '?' + `(${finalContent})`
      };
      dataList.push(data);
    } else {
      const data = {
        pos: typeExpr.pos,
        end: typeExpr.end,
        convertedText: '?' + finalContent
      };
      dataList.push(data);
    }
  } else if (finalContent.includes('number')) {
    const data = {
      pos: typeExpr.pos,
      end: typeExpr.end,
      convertedText: finalContent
    };
    dataList.push(data);
  }
}

/**
 * 按位置从后向前应用待替换数据，写回 jsDocContent
 * @param {Array} dataList 待替换数据列表
 */
function changeContent(dataList) {
  dataList.sort((a, b) => b.pos - a.pos);
  for (const data of dataList) {
    const before = jsDocContent.substring(0, data.pos);
    const after = jsDocContent.substring(data.end);
    // 保证转换后注释空格和源码文件空格一致
    if (jsDocContent.substring(data.pos, data.pos + 1) === ' ') {
      jsDocContent = before + ` ${data.convertedText}` + after;
    } else {
      jsDocContent = before + `${data.convertedText}` + after;
    }
  }
}

/**
 * 遍历处理tsnode节点
 * @param {ts.TransformationContext} context 遍历转换上下文
 * @param {ts.Node} node 待处理的节点
 * @returns {ts.Node} 处理后的节点
 */
function parseJSDocVisitEachChild2(context, node) {
  return ts.visitEachChild(node, processAllNodes, context);
  function processAllNodes(currentNode) {
    if (currentNode.jsDoc) {
      removeChangeData(currentNode.jsDoc);
    }
    return ts.visitEachChild(currentNode, processAllNodes, context);
  }
  function jsDocNodeForeach(tags) {
    tags.forEach(tag => {
      if (!tag.typeExpression) {
        return;
      }
      writeDataToFile(tag);
    });
  }
  function removeChangeData(jsDocNodes) {
    jsDocNodes.forEach(doc => {
      if (!doc.tags) {
        return;
      }
      jsDocNodeForeach(doc.tags);
    });
  }
  function writeDataToFile(tag) {
    const typeExpr = tag.typeExpression;
    if (ts.isJSDocNullableType(typeExpr.type) && typeExpr.type.type) {
      const newTypeExpr = parseTypeExpression(typeExpr.type.type);
      applJSDocTransformations(typeExpr.type.type, newTypeExpr, tagDataList, false);
    } else {
      const newTypeExpr = parseTypeExpression(typeExpr.type);
      applJSDocTransformations(typeExpr.type, newTypeExpr, tagDataList, false);
    }
  }
  function parseTypeExpression(currentNode) {
    if (ts.isUnionTypeNode(currentNode)) {
      const types = currentNode.types;
      const newTypes1 = [];
      let newTypes2 = [];
      types.forEach(type => {
        newTypes1.push(collectNewTypes(type));
      });
      newTypes2 = duplicateRemoval(newTypes1);
      currentNode = ts.factory.updateUnionTypeNode(currentNode, newTypes2);
    }
    return ts.visitEachChild(currentNode, parseTypeExpression, context);
  }
}

/**
 * 将 int/long/double 类型引用节点转换为 number，其余原样返回
 * @param {ts.TypeNode} type 需要去重的节点
 * @returns {ts.TypeNode} 转换后的类型节点
 */
function collectNewTypes(type) {
  if (ts.isTypeReferenceNode(type) && ts.isIdentifier(type.typeName) && typeArray.includes(type.typeName.getText())) {
    return ts.factory.createKeywordTypeNode(ts.SyntaxKind.NumberKeyword);
  } else {
    return type;
  }
}

/**
 * 按类型文本对节点数组去重
 * @param {Array<ts.TypeNode>} newTypesArr 解析过后的节点数组
 * @returns {Array<ts.TypeNode>} 去重后的节点数组
 */
function duplicateRemoval(newTypesArr) {
  let newTypesNodeArr = [];
  let newTypesTextArr = [];
  newTypesArr.forEach(type => {
    if (!newTypesTextArr.includes(type.getText())) {
      newTypesNodeArr.push(type);
      newTypesTextArr.push(type.getText());
    }
  });

  return newTypesNodeArr;
}

/**
 * 遍历处理tsnode节点
 * @param {ts.TransformationContext} context 遍历转换上下文
 * @param {ts.Node} node 待处理的节点
 * @returns {ts.Node} 处理后的节点
 */
function processVisitEachChild1(context, node) {
  return ts.visitEachChild(node, processAllNodes, context);
  function processAllNodes(currentNode) {
    if (ts.isTypeReferenceNode(currentNode) && ts.isIdentifier(currentNode.typeName) && typeArray.includes(currentNode.typeName.getText())) {
      currentNode = ts.factory.createKeywordTypeNode(ts.SyntaxKind.NumberKeyword);
    }
    if (ts.isStructDeclaration(currentNode)) {
      currentNode = processStructDeclaration(currentNode);
    }
    return ts.visitEachChild(currentNode, processAllNodes, context);
  };
}

/**
 * 处理 struct 声明节点，去除首个成员
 * @param {ts.StructDeclaration} node struct 声明节点
 * @returns {ts.StructDeclaration} 处理后的节点
 */
function processStructDeclaration(node) {
  const newMembers = [];
  node.members.forEach((member, memberIndex) => {
    if (memberIndex >= 1) {
      newMembers.push(member);
    }
  });
  node = ts.factory.updateStructDeclaration(
    node,
    node.modifiers,
    node.name,
    node.typeParameters,
    node.heritageClauses,
    newMembers
  );
  return node;
}

/**
 * 遍历处理tsnode节点去重
 * @param {ts.TransformationContext} context 遍历转换上下文
 * @param {ts.Node} node 待处理的节点
 * @returns {ts.Node} 处理后的节点
 */
function processVisitEachChild2(context, node) {
  const printer = ts.createPrinter({ newLine: ts.NewLineKind.LineFeed });
  return ts.visitEachChild(node, processAllNodes, context);
  function processAllNodes(currentNode) {
    if (ts.isUnionTypeNode(currentNode)) {
      currentNode = apiDuplicateRemoval(currentNode);
    }
    if (ts.isStructDeclaration(currentNode)) {
      currentNode = processStructDeclaration(currentNode);
    }
    return ts.visitEachChild(currentNode, processAllNodes, context);
  };

  function apiDuplicateRemoval(currentNode) {
    const types = currentNode.types;
    const newTypes = [];
    const newTypesText = new Set([]);
    types.forEach(type => {
      const text = printer.printNode(ts.EmitHint.Unspecified, type);
      if (!newTypesText.has(text)) {
        newTypes.push(type);
        newTypesText.add(text);
      }
    });
    currentNode = ts.factory.updateUnionTypeNode(currentNode, newTypes);
    return currentNode;
  }
}

/**
 * 将输入路径替换为输出路径
 * @param {string} inputFilePath 输入文件的绝对路径
 * @param {string} srcDir 输入目录的绝对路径
 * @param {string} destDir 输出目录的绝对路径
 * @returns {string} 输出文件的绝对路径
 */
function replaceInputDirWithOutputDir(inputFilePath, srcDir, destDir) {
  return inputFilePath.replace(srcDir, destDir);
}

/**
 * 确保目录结构存在，如果不存在则创建
 * @param {string} filePath 文件路径
 */
function ensureDirectoryExists(filePath) {
  try {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  } catch (error) {
    console.error(`Error creating directory: ${error.message}`);
  }
}

main();