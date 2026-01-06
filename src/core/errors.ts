export class NotWorkingCopyError extends Error {
    constructor(public fileName: string) {
        super("File is not a working copy");
    }
}
export class ConfigurationError extends Error {
    constructor(
        public property: string,
        public value: string,
    ) {
        super(`Setting: ${property} is not configured correctly. Value is "${value}"`);
    }
}