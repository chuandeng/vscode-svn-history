import { LogOutputChannel, window } from "vscode";
import { SVNEngine } from "./svn";
import { getFileNameFromTextEditor } from "./utils";

export class SvnHistory {
	private svnEngine: SVNEngine;
	private logger: LogOutputChannel;
	constructor( logger: LogOutputChannel) {
		this.svnEngine = new SVNEngine(logger);
		this.logger = logger;
	}
	async getActiveFileHistory() {
		const textEditor = window.activeTextEditor;
        const fileName = await getFileNameFromTextEditor(textEditor);
		if (!fileName) {
			return;
		}
		this.logger.debug(fileName)
		const historys= await this.svnEngine.getHistory(fileName);
		this.logger.info(historys.length.toString());
	}
}