"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toHistoryModels = toHistoryModels;
const xml_js_1 = require("xml-js");
function toHistoryModels(data) {
    const json = (0, xml_js_1.xml2js)(data, {
        attributesKey: "attributes",
        compact: true,
        textKey: "text",
        trim: true,
    });
    const logentries = json.log?.logentry;
    if (!logentries)
        return [];
    const entries = Array.isArray(logentries)
        ? logentries
        : [logentries];
    return entries.map((entry) => {
        const comment = entry.msg?.text ?? "";
        const rawDate = entry.date?.text ?? "";
        return {
            revision: String(entry.attributes?.revision ?? ""),
            creator: entry.author?.text ?? "",
            date: rawDate ? new Date(rawDate).toISOString() : "",
            comment,
            summary: comment.split("\n")[0] ?? "",
            rawComment: comment,
            commentLineCount: comment ? comment.split("\n").length : 0,
            isMerge: /merge/i.test(comment),
        };
    });
}
//# sourceMappingURL=transformer.js.map