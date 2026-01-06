"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.getFileNameFromTextEditor = void 0;
exports.loadHtmlToWebView = loadHtmlToWebView;
const vscode_1 = require("vscode");
const fs = __importStar(require("fs"));
const getFileNameFromTextEditor = async (textEditor) => {
    const { fileName, isUntitled, uri } = textEditor?.document || {};
    if (!fileName || isUntitled || !uri) {
        return undefined;
    }
    try {
        await vscode_1.workspace.fs.stat(uri);
    }
    catch {
        return undefined;
    }
    return fileName;
};
exports.getFileNameFromTextEditor = getFileNameFromTextEditor;
function loadHtmlToWebView(extensionUri) {
    const htmlUri = vscode_1.Uri.joinPath(extensionUri, 'media', 'index.html');
    let html = fs.readFileSync(htmlUri.fsPath, 'utf8');
    // 可选：加一层 CSP（即使 inline，也推荐）
    const csp = `
    <meta
      http-equiv="Content-Security-Policy"
      content="
        default-src 'none';
        style-src 'unsafe-inline';
        script-src 'unsafe-inline';
      "
    />
  `;
    // 插入 CSP（如果 html 里还没有）
    if (!html.includes('Content-Security-Policy')) {
        html = html.replace(/<head>/i, `<head>${csp}`);
    }
    return html;
}
//# sourceMappingURL=utils.js.map