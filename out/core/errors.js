"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConfigurationError = exports.NotWorkingCopyError = void 0;
class NotWorkingCopyError extends Error {
    fileName;
    constructor(fileName) {
        super("File is not a working copy");
        this.fileName = fileName;
    }
}
exports.NotWorkingCopyError = NotWorkingCopyError;
class ConfigurationError extends Error {
    property;
    value;
    constructor(property, value) {
        super(`Setting: ${property} is not configured correctly. Value is "${value}"`);
        this.property = property;
        this.value = value;
    }
}
exports.ConfigurationError = ConfigurationError;
//# sourceMappingURL=errors.js.map