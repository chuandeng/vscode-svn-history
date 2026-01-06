import { TextEditor, workspace, ExtensionContext, Webview, Uri } from "vscode";
import * as path from 'path';
import * as fs from 'fs';
export const getFileNameFromTextEditor = async (textEditor?: TextEditor) => {
    const { fileName, isUntitled, uri } = textEditor?.document || {};

    if (!fileName || isUntitled || !uri) {
        return undefined;
    }

    try {
        await workspace.fs.stat(uri);
    } catch {
        return undefined;
    }

    return fileName;
};
export function loadHtmlToWebView(
  extensionUri: Uri
) {
  const htmlUri = Uri.joinPath(
    extensionUri,
    'media',
    'index.html'
  );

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
    html = html.replace(
      /<head>/i,
      `<head>${csp}`
    );
  }
  return html;
}