"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.asyncProcess = void 0;
const node_child_process_1 = require("node:child_process");
const asyncProcess = (script, options) => {
    return new Promise((resolve, reject) => {
        const child = (0, node_child_process_1.spawn)(script, { ...options, shell: true });
        let data = "";
        let err = "";
        child.stdout.on("data", (chunk) => {
            data += chunk.toString();
        });
        child.stderr.on("data", (chunk) => {
            err += chunk.toString();
        });
        child.stdout.on("close", (code) => {
            if (err || code) {
                reject(err);
            }
            else {
                resolve(data);
            }
        });
    });
};
exports.asyncProcess = asyncProcess;
//# sourceMappingURL=asyncProcess.js.map