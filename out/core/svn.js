"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SVNEngine = void 0;
const path_1 = require("path");
const vscode_1 = require("vscode");
const errors_1 = require("./errors");
const const_1 = require("./const");
const asyncProcess_1 = require("./asyncProcess");
const transformer_1 = require("./transformer");
class SVNEngine {
    logger;
    constructor(logger) {
        this.logger = logger;
    }
    async command(command, { cwd, fileName }) {
        try {
            let { svnExecutablePath } = vscode_1.workspace.getConfiguration(const_1.EXTENSION_CONFIGURATION);
            if (!svnExecutablePath) {
                svnExecutablePath = 'svn';
                // throw new ConfigurationError(
                //     `${EXTENSION_CONFIGURATION}.svnExecutablePath`,
                //     svnExecutablePath,
                // );
            }
            return await (0, asyncProcess_1.asyncProcess)(`${svnExecutablePath} ${command}`, { cwd });
        }
        catch (err) {
            if (typeof err === "string") {
                if (err.includes("E155007")) {
                    this.logger.warn("File is not a working copy, cannot complete action");
                    throw new errors_1.NotWorkingCopyError(fileName);
                }
                throw new Error(err);
            }
            throw err;
        }
    }
    async getHistory(fileName, start) {
        this.logger.debug("Running history child process");
        try {
            const dir = (0, path_1.dirname)(fileName);
            const file = (0, path_1.basename)(fileName);
            const startRev = start || "HEAD";
            const cmdString = `log -r ${startRev}:0 -l 1000 --xml ${file}`;
            this.logger.info('Call Command: ', cmdString);
            const data = await this.command(cmdString, {
                cwd: dir,
                fileName,
            });
            this.logger.debug("History child process successful");
            return (0, transformer_1.toHistoryModels)(data);
        }
        catch (err) {
            this.logger.error("Failed to get history file", { err: err?.toString() });
            throw err;
        }
    }
}
exports.SVNEngine = SVNEngine;
//# sourceMappingURL=svn.js.map