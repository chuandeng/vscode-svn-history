"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SvnHistory = void 0;
const vscode_1 = require("vscode");
const svn_1 = require("./svn");
const utils_1 = require("./utils");
class SvnHistory {
    svnEngine;
    logger;
    constructor(logger) {
        this.svnEngine = new svn_1.SVNEngine(logger);
        this.logger = logger;
    }
    async getActiveFileHistory() {
        const textEditor = vscode_1.window.activeTextEditor;
        const fileName = await (0, utils_1.getFileNameFromTextEditor)(textEditor);
        if (!fileName) {
            return;
        }
        this.logger.debug(fileName);
        const historys = await this.svnEngine.getHistory(fileName);
        this.logger.info(historys.length.toString());
    }
}
exports.SvnHistory = SvnHistory;
//# sourceMappingURL=svnHistory.js.map