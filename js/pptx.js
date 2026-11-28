/* 无依赖 PPTX 解析：ZIP 中央目录 + 原生 Deflate + OOXML DOM。 */
(() => {
  'use strict';

  const MAX_FILE_SIZE = 50 * 1024 * 1024;
  const MAX_SLIDES = 300;
  const MAX_ENTRY_SIZE = 128 * 1024 * 1024;
  const MAX_TOTAL_SIZE = 512 * 1024 * 1024;
  const RELATIONSHIP_NAMESPACE = /relationships/i;

  class PptxParseError extends Error {}

  function fail(message) {
    throw new PptxParseError(message);
  }

  function localName(node) {
    const name = node.localName || node.nodeName || '';
    return name.slice(name.lastIndexOf(':') + 1).toLowerCase();
  }

  function children(element, name) {
    if (!element) return [];
    const result = [];
    for (let node = element.firstChild; node; node = node.nextSibling) {
      if (node.nodeType === 1 && (!name || localName(node) === name.toLowerCase())) {
        result.push(node);
      }
    }
    return result;
  }

  function firstChild(element, name) {
    return children(element, name)[0] || null;
  }

  function descendants(element, name) {
    if (!element) return [];
    const expected = name.toLowerCase();
    return Array.from(element.getElementsByTagName('*')).filter(node => localName(node) === expected);
  }

  function firstDescendant(element, name) {
    return descendants(element, name)[0] || null;
  }

  function relationshipAttribute(element, name) {
    if (!element) return null;
    for (const attribute of Array.from(element.attributes || [])) {
      if (localName(attribute) !== name.toLowerCase()) continue;
      if (attribute.prefix === 'r' || RELATIONSHIP_NAMESPACE.test(attribute.namespaceURI || '')) {
        return attribute.value;
      }
    }
    return null;
  }

  function numberAttribute(element, name) {
    if (!element) return null;
    const raw = element.getAttribute(name);
    if (raw === null || raw.trim() === '') return null;
    const value = Number(raw);
    if (!Number.isFinite(value) || !Number.isSafeInteger(Math.round(value))) return null;
    return Math.round(value);
  }

  function normalizePath(path) {
    const parts = [];
    for (const part of path.replace(/\\/g, '/').split('/')) {
      if (!part || part === '.') continue;
      if (part === '..') {
        if (!parts.length) return null;
        parts.pop();
      } else {
        parts.push(part);
      }
    }
    return parts.join('/');
  }

  function resolveTarget(basePath, target) {
    if (!target) return null;
    let value = target.replace(/\\/g, '/').split('#')[0].split('?')[0];
    try {
      value = decodeURIComponent(value);
    } catch (_) {
      fail('PPTX 关系目标包含无法解码的路径');
    }
    if (/^[a-z][a-z\d+.-]*:/i.test(value) || value.startsWith('//')) return null;
    const slash = basePath.lastIndexOf('/');
    const baseDirectory = slash < 0 ? '' : basePath.slice(0, slash + 1);
    return normalizePath(value.startsWith('/') ? value.slice(1) : baseDirectory + value);
  }

  function crc32(bytes) {
    if (!crc32.table) {
      crc32.table = new Uint32Array(256);
      for (let n = 0; n < 256; n += 1) {
        let c = n;
        for (let k = 0; k < 8; k += 1) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
        crc32.table[n] = c >>> 0;
      }
    }
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i += 1) {
      crc = crc32.table[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  function createZip(bytes) {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const u16 = offset => {
      if (offset < 0 || offset + 2 > bytes.length) fail('PPTX 的 ZIP 目录已损坏');
      return view.getUint16(offset, true);
    };
    const u32 = offset => {
      if (offset < 0 || offset + 4 > bytes.length) fail('PPTX 的 ZIP 目录已损坏');
      return view.getUint32(offset, true);
    };

    let eocd = -1;
    const earliest = Math.max(0, bytes.length - 22 - 65535);
    for (let offset = bytes.length - 22; offset >= earliest; offset -= 1) {
      if (u32(offset) !== 0x06054b50) continue;
      if (offset + 22 + u16(offset + 20) === bytes.length) {
        eocd = offset;
        break;
      }
    }
    if (eocd < 0) fail('PPTX 文件损坏：未找到 ZIP 结尾目录');

    const disk = u16(eocd + 4);
    const centralDisk = u16(eocd + 6);
    const diskEntries = u16(eocd + 8);
    const totalEntries = u16(eocd + 10);
    const centralSize = u32(eocd + 12);
    const centralOffset = u32(eocd + 16);
    if (disk === 0xffff || centralDisk === 0xffff || diskEntries === 0xffff ||
        totalEntries === 0xffff || centralSize === 0xffffffff || centralOffset === 0xffffffff) {
      fail('暂不支持 ZIP64 格式的 PPTX 文件');
    }
    if (disk !== 0 || centralDisk !== 0 || diskEntries !== totalEntries) {
      fail('暂不支持跨多个磁盘的 ZIP/PPTX 文件');
    }
    if (!totalEntries || centralOffset + centralSize > eocd) {
      fail('PPTX 的 ZIP 中央目录为空或越界');
    }

    const entries = new Map();
    const nameDecoder = new TextDecoder('utf-8');
    let position = centralOffset;
    let declaredTotalSize = 0;
    const centralEnd = centralOffset + centralSize;
    for (let index = 0; index < totalEntries; index += 1) {
      if (position + 46 > centralEnd || u32(position) !== 0x02014b50) {
        fail('PPTX 的 ZIP 中央目录项已损坏');
      }
      const versionNeeded = u16(position + 6);
      const flags = u16(position + 8);
      const method = u16(position + 10);
      const crc = u32(position + 16);
      const compressedSize = u32(position + 20);
      const size = u32(position + 24);
      const nameLength = u16(position + 28);
      const extraLength = u16(position + 30);
      const commentLength = u16(position + 32);
      const diskStart = u16(position + 34);
      const localOffset = u32(position + 42);
      const next = position + 46 + nameLength + extraLength + commentLength;
      if (next > centralEnd) fail('PPTX 的 ZIP 中央目录项长度越界');
      if (versionNeeded === 45 || compressedSize === 0xffffffff || size === 0xffffffff ||
          localOffset === 0xffffffff || diskStart === 0xffff) {
        fail('暂不支持 ZIP64 格式的 PPTX 文件');
      }
      if (diskStart !== 0) fail('暂不支持跨多个磁盘的 ZIP/PPTX 文件');
      if ((flags & 0x0001) || (flags & 0x0040) || (flags & 0x2000)) {
        fail('暂不支持加密的 ZIP/PPTX 文件');
      }
      if (method !== 0 && method !== 8) {
        fail(`暂不支持 ZIP 压缩方式 ${method}，仅支持存储和 Deflate`);
      }

      const rawName = nameDecoder.decode(bytes.subarray(position + 46, position + 46 + nameLength));
      position = next;
      if (rawName.endsWith('/') || rawName.endsWith('\\')) continue;
      const name = normalizePath(rawName);
      if (!name) fail('PPTX 的 ZIP 中包含非法文件路径');
      if (entries.has(name)) fail(`PPTX 的 ZIP 中存在重复文件：${name}`);
      if (size > MAX_ENTRY_SIZE) fail(`PPTX 条目解压后过大：${name}`);
      declaredTotalSize += size;
      if (declaredTotalSize > MAX_TOTAL_SIZE) fail('PPTX 解压后的总大小超过 512MB 安全限制');
      entries.set(name, { name, flags, method, crc, compressedSize, size, localOffset });
    }

    async function read(entryOrPath) {
      const entry = typeof entryOrPath === 'string' ? entries.get(entryOrPath) : entryOrPath;
      if (!entry) fail('PPTX 文件损坏：缺少所需的 ZIP 条目');
      const offset = entry.localOffset;
      if (offset + 30 > centralOffset || u32(offset) !== 0x04034b50) {
        fail(`PPTX 的本地文件头已损坏：${entry.name}`);
      }
      const localFlags = u16(offset + 6);
      const localMethod = u16(offset + 8);
      if ((localFlags & 0x0001) || (localFlags & 0x0040) || (localFlags & 0x2000)) {
        fail('暂不支持加密的 ZIP/PPTX 文件');
      }
      if (localMethod !== entry.method) fail(`PPTX 压缩信息不一致：${entry.name}`);
      const dataOffset = offset + 30 + u16(offset + 26) + u16(offset + 28);
      const dataEnd = dataOffset + entry.compressedSize;
      if (dataOffset > centralOffset || dataEnd > centralOffset || dataEnd > bytes.length) {
        fail(`PPTX 条目数据越界：${entry.name}`);
      }
      if (entry.method === 0 && entry.compressedSize !== entry.size) {
        fail(`PPTX 未压缩条目的大小不一致：${entry.name}`);
      }
      const compressed = bytes.subarray(dataOffset, dataEnd);
      let output;
      if (entry.method === 0) {
        output = compressed.slice();
      } else {
        if (typeof DecompressionStream !== 'function') {
          fail('当前浏览器不支持 Deflate 解压，无法解析该 PPTX');
        }
        try {
          const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
          const reader = stream.getReader();
          const chunks = [];
          let length = 0;
          while (true) {
            const item = await reader.read();
            if (item.done) break;
            const chunk = item.value;
            length += chunk.length;
            if (length > entry.size || length > MAX_ENTRY_SIZE) {
              fail(`PPTX 条目解压后大小异常：${entry.name}`);
            }
            chunks.push(chunk);
          }
          output = new Uint8Array(length);
          let writeOffset = 0;
          for (const chunk of chunks) {
            output.set(chunk, writeOffset);
            writeOffset += chunk.length;
          }
        } catch (error) {
          if (error instanceof PptxParseError) throw error;
          fail(`PPTX 条目解压失败，文件可能损坏：${entry.name}`);
        }
      }
      if (output.length !== entry.size) fail(`PPTX 条目解压大小不符：${entry.name}`);
      if (crc32(output) !== entry.crc) fail(`PPTX 条目校验失败，文件已损坏：${entry.name}`);
      return output;
    }

    return { entries, read };
  }

  function parseXml(text, path) {
    if (typeof DOMParser !== 'function') fail('当前浏览器不支持 XML 解析，无法解析 PPTX');
    let document;
    try {
      document = new DOMParser().parseFromString(text, 'application/xml');
    } catch (_) {
      fail(`PPTX 的 XML 文件无法解析：${path}`);
    }
    if (!document.documentElement || localName(document.documentElement) === 'parsererror' ||
        firstDescendant(document, 'parsererror')) {
      fail(`PPTX 的 XML 文件已损坏：${path}`);
    }
    return document;
  }

  async function readXml(zip, path, required = true) {
    const entry = zip.entries.get(path);
    if (!entry) {
      if (required) fail(`PPTX 文件损坏：缺少 ${path}`);
      return null;
    }
    const bytes = await zip.read(entry);
    let text;
    try {
      text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    } catch (_) {
      fail(`PPTX 的 XML 不是有效的 UTF-8 文本：${path}`);
    }
    return parseXml(text, path);
  }

  async function readRelationships(zip, path, required = true) {
    const document = await readXml(zip, path, required);
    const relationships = new Map();
    if (!document) return relationships;
    for (const element of descendants(document, 'Relationship')) {
      const id = element.getAttribute('Id');
      const target = element.getAttribute('Target');
      if (!id || !target) continue;
      relationships.set(id, {
        target,
        type: element.getAttribute('Type') || '',
        external: (element.getAttribute('TargetMode') || '').toLowerCase() === 'external'
      });
    }
    return relationships;
  }

  function colorOf(styles) {
    const schemeColors = {
      tx1: '000000', dk1: '000000', bg1: 'FFFFFF', lt1: 'FFFFFF',
      tx2: '404040', dk2: '404040', bg2: 'FFFFFF', lt2: 'FFFFFF',
      accent1: '4472C4', accent2: 'ED7D31', accent3: 'A5A5A5',
      accent4: 'FFC000', accent5: '5B9BD5', accent6: '70AD47'
    };
    for (const style of styles) {
      const fill = firstChild(style, 'solidFill');
      if (!fill) continue;
      const rgb = firstChild(fill, 'srgbClr');
      const value = rgb && rgb.getAttribute('val');
      if (value && /^[0-9a-f]{6}$/i.test(value)) return value.toUpperCase();
      const scheme = firstChild(fill, 'schemeClr');
      const schemeValue = scheme && scheme.getAttribute('val');
      if (schemeValue && schemeColors[schemeValue]) return schemeColors[schemeValue];
    }
    return '000000';
  }

  function textStyle(txBody, paragraph) {
    const runProperties = firstDescendant(paragraph, 'rPr');
    const paragraphProperties = firstChild(paragraph, 'pPr');
    const defaultProperties = firstChild(paragraphProperties, 'defRPr');
    let level = paragraphProperties ? Number(paragraphProperties.getAttribute('lvl') || 0) : 0;
    if (!Number.isInteger(level) || level < 0 || level > 8) level = 0;
    const listStyle = firstChild(txBody, 'lstStyle');
    const listParagraphProperties = firstChild(listStyle, `lvl${level + 1}pPr`);
    const listDefaultProperties = firstChild(listParagraphProperties, 'defRPr');
    const styles = [runProperties, defaultProperties, listDefaultProperties].filter(Boolean);

    let fontSize = 18;
    for (const style of styles) {
      const size = Number(style.getAttribute('sz'));
      if (Number.isFinite(size) && size > 0) {
        fontSize = size / 100;
        break;
      }
    }

    let bold = false;
    for (const style of styles) {
      const value = style.getAttribute('b');
      if (value === null) continue;
      bold = value === '1' || value.toLowerCase() === 'true' || value.toLowerCase() === 'on';
      break;
    }

    let align = 'l';
    const alignments = { l: 'l', ctr: 'ctr', r: 'r', just: 'just', dist: 'just' };
    for (const properties of [paragraphProperties, listParagraphProperties]) {
      const value = properties && properties.getAttribute('algn');
      if (value && alignments[value]) {
        align = alignments[value];
        break;
      }
    }

    const bodyProperties = firstChild(txBody, 'bodyPr');
    const anchor = bodyProperties && bodyProperties.getAttribute('anchor');
    const valign = anchor === 'ctr' ? 'ctr' : (anchor === 'b' ? 'b' : 't');
    return { fontSize, bold, color: colorOf(styles), align, valign };
  }

  function transformOf(shape) {
    const shapeProperties = firstChild(shape, 'spPr');
    const transform = firstChild(shapeProperties, 'xfrm') || firstDescendant(shapeProperties, 'xfrm');
    const offset = firstChild(transform, 'off');
    const extent = firstChild(transform, 'ext');
    const x = numberAttribute(offset, 'x');
    const y = numberAttribute(offset, 'y');
    const cx = numberAttribute(extent, 'cx');
    const cy = numberAttribute(extent, 'cy');
    return {
      x, y,
      cx: cx !== null && cx >= 0 ? cx : null,
      cy: cy !== null && cy >= 0 ? cy : null
    };
  }

  function applyTransform(shape, kind, flow, text, fontSize) {
    const transform = transformOf(shape);
    const lineCount = kind === 'text' ? Math.max(1, text.split('\n').length) : 1;
    const defaultHeight = kind === 'text'
      ? Math.max(flow.height * 0.08, lineCount * fontSize * 12700 * 1.35 + 182880)
      : flow.height * 0.36;
    const defaultWidth = kind === 'text' ? flow.textWidth : flow.width * 0.5;
    const x = transform.x !== null ? transform.x : flow.x;
    const y = transform.y !== null ? transform.y : flow.y;
    const cx = transform.cx !== null ? transform.cx : Math.round(defaultWidth);
    const cy = transform.cy !== null ? transform.cy : Math.round(defaultHeight);
    if (transform.y === null) flow.y = y + cy + flow.gap;
    return { x, y, cx, cy };
  }

  function parseVectorShape(shape, flow) {
    const shapeProperties = firstChild(shape, 'spPr');
    const fill = firstChild(shapeProperties, 'solidFill');
    if (!fill) return null;
    const geometry = firstChild(shapeProperties, 'prstGeom');
    const preset = geometry ? (geometry.getAttribute('prst') || 'rect') : 'rect';
    const box = applyTransform(shape, 'image', flow, '', 18);
    return {
      type: 'shape', shape: preset === 'ellipse' ? 'ellipse' : (preset === 'roundRect' ? 'roundRect' : 'rect'),
      fill: colorOf([shapeProperties]),
      x: box.x, y: box.y, cx: box.cx, cy: box.cy
    };
  }

  function parseText(shape, flow) {
    const txBody = firstChild(shape, 'txBody');
    if (!txBody) return null;
    const paragraphs = children(txBody, 'p');
    const texts = paragraphs.map(paragraph =>
      descendants(paragraph, 't').map(node => node.textContent || '').join('')
    );
    if (!texts.some(text => text.length > 0)) return null;
    const text = texts.join('\n');
    const styleParagraph = paragraphs[texts.findIndex(value => value.length > 0)] || paragraphs[0];
    const style = textStyle(txBody, styleParagraph);
    const box = applyTransform(shape, 'text', flow, text, style.fontSize);
    return {
      type: 'text', text,
      x: box.x, y: box.y, cx: box.cx, cy: box.cy,
      fontSize: style.fontSize, bold: style.bold, color: style.color,
      align: style.align, valign: style.valign
    };
  }

  function imageMime(bytes) {
    if (bytes.length >= 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e &&
        bytes[3] === 0x47 && bytes[4] === 0x0d && bytes[5] === 0x0a && bytes[6] === 0x1a && bytes[7] === 0x0a) {
      return 'image/png';
    }
    if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
      return 'image/jpeg';
    }
    return null;
  }

  async function parseImage(picture, flow, relationships, slidePath, context) {
    const blip = firstDescendant(picture, 'blip');
    const embed = relationshipAttribute(blip, 'embed');
    if (!blip || !embed) return null;
    const relationship = relationships.get(embed);
    if (!relationship || relationship.external) {
      context.unsupported.push(`第 ${context.page} 页的外部或失效图片关系已忽略`);
      return null;
    }
    const mediaPath = resolveTarget(slidePath, relationship.target);
    if (!mediaPath || !zipHas(context.zip, mediaPath)) {
      context.unsupported.push(`第 ${context.page} 页缺少图片资源：${mediaPath || relationship.target}`);
      return null;
    }

    let assetId = context.assetPaths.get(mediaPath);
    if (!assetId) {
      const bytes = await context.zip.read(mediaPath);
      const mime = imageMime(bytes);
      if (!mime) {
        context.unsupported.push(`第 ${context.page} 页的图片格式不受支持：${mediaPath}`);
        return null;
      }
      assetId = `asset${++context.assetCounter}`;
      context.assetPaths.set(mediaPath, assetId);
      context.assets[assetId] = new Blob([bytes], { type: mime });
    }
    const box = applyTransform(picture, 'image', flow, '', 18);
    return { type: 'image', assetId, x: box.x, y: box.y, cx: box.cx, cy: box.cy };
  }

  function zipHas(zip, path) {
    return zip.entries.has(path);
  }

  async function parseSlide(zip, slidePath, width, height, context) {
    const document = await readXml(zip, slidePath);
    const slash = slidePath.lastIndexOf('/');
    const fileName = slidePath.slice(slash + 1);
    const relationshipPath = `${slidePath.slice(0, slash + 1)}_rels/${fileName}.rels`;
    const relationships = await readRelationships(zip, relationshipPath, false);
    const elements = [];
    const flow = {
      width, height,
      x: Math.round(width * 0.06),
      y: Math.round(height * 0.08),
      textWidth: Math.round(width * 0.88),
      gap: Math.round(height * 0.025)
    };
    const shapeTree = firstDescendant(document, 'spTree');
    const shapes = shapeTree ? Array.from(shapeTree.getElementsByTagName('*')).filter(node => {
      const name = localName(node);
      return name === 'sp' || name === 'pic';
    }) : [];
    for (const shape of shapes) {
      if (localName(shape) === 'sp') {
        const vector = parseVectorShape(shape, flow);
        if (vector) elements.push(vector);
        const text = parseText(shape, flow);
        if (text) elements.push(text);
      } else {
        const image = await parseImage(shape, flow, relationships, slidePath, context);
        if (image) elements.push(image);
      }
    }
    return { elements };
  }

  async function parse(file, onProgress) {
    if (!file || !/\.pptx$/i.test(file.name || '')) fail('仅支持扩展名为 .pptx 的文件');
    if (typeof file.arrayBuffer !== 'function') fail('当前浏览器无法读取所选文件');
    if (typeof file.size === 'number' && file.size > MAX_FILE_SIZE) fail('PPTX 文件不能超过 50MB');
    if (typeof TextDecoder !== 'function' || typeof Blob !== 'function') {
      fail('当前浏览器缺少解析 PPTX 所需的文本或 Blob 能力');
    }
    const progress = (phase, current, total) => {
      if (typeof onProgress === 'function') onProgress({ phase, current, total });
    };

    progress('read', 0, 1);
    let buffer;
    try {
      buffer = await file.arrayBuffer();
    } catch (_) {
      fail('读取 PPTX 文件失败，请重新选择文件');
    }
    if (buffer.byteLength > MAX_FILE_SIZE) fail('PPTX 文件不能超过 50MB');
    const bytes = new Uint8Array(buffer);
    if (bytes.length >= 8 && bytes[0] === 0xd0 && bytes[1] === 0xcf && bytes[2] === 0x11 &&
        bytes[3] === 0xe0 && bytes[4] === 0xa1 && bytes[5] === 0xb1 && bytes[6] === 0x1a && bytes[7] === 0xe1) {
      fail('暂不支持加密的 PPTX 文件');
    }
    progress('read', 1, 1);

    const zip = createZip(bytes);
    progress('zip', 1, 1);
    const presentationPath = 'ppt/presentation.xml';
    const presentation = await readXml(zip, presentationPath);
    const presentationRelationships = await readRelationships(zip, 'ppt/_rels/presentation.xml.rels');
    const sizeElement = firstDescendant(presentation, 'sldSz');
    const width = numberAttribute(sizeElement, 'cx');
    const height = numberAttribute(sizeElement, 'cy');
    if (width === null || height === null || width <= 0 || height <= 0) {
      fail('PPTX 缺少有效的幻灯片尺寸');
    }

    const slideList = firstDescendant(presentation, 'sldIdLst');
    const slideIds = children(slideList, 'sldId');
    if (!slideIds.length) fail('PPTX 中未找到幻灯片');
    if (slideIds.length > MAX_SLIDES) fail('PPTX 幻灯片不能超过 300 页');
    const slidePaths = slideIds.map((slideId, index) => {
      const id = relationshipAttribute(slideId, 'id');
      const relationship = id && presentationRelationships.get(id);
      if (!relationship || relationship.external || !/\/slide$/i.test(relationship.type)) {
        fail(`第 ${index + 1} 页的幻灯片关系缺失或无效`);
      }
      const path = resolveTarget(presentationPath, relationship.target);
      if (!path || !zip.entries.has(path)) fail(`第 ${index + 1} 页对应的幻灯片文件缺失`);
      return path;
    });

    const deck = { width, height, slides: [], assets: {}, unsupported: [] };
    const context = {
      zip, page: 0, assets: deck.assets, unsupported: deck.unsupported,
      assetPaths: new Map(), assetCounter: 0
    };
    progress('slides', 0, slidePaths.length);
    for (let index = 0; index < slidePaths.length; index += 1) {
      context.page = index + 1;
      deck.slides.push(await parseSlide(zip, slidePaths[index], width, height, context));
      progress('slides', index + 1, slidePaths.length);
    }
    progress('done', 1, 1);
    return deck;
  }

  globalThis.pptxParseFile = async function pptxParseFile(file, onProgress) {
    try {
      return await parse(file, onProgress);
    } catch (error) {
      if (error instanceof PptxParseError) throw error;
      const detail = error && error.message ? `：${error.message}` : '';
      throw new PptxParseError(`解析 PPTX 失败${detail}`);
    }
  };
})();
