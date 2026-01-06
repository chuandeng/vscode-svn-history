import { basename, dirname } from "path";
import { LogOutputChannel, workspace } from "vscode";
import { ConfigurationError, NotWorkingCopyError } from "./errors";
import { EXTENSION_CONFIGURATION } from "./const";
import { asyncProcess } from "./asyncProcess";
import { HistoryModel } from "../types";
import { toHistoryModels } from "./transformer";


export class SVNEngine {
    constructor(private logger: LogOutputChannel) {}

    private async command(
        command: string,
        { cwd, fileName }: { cwd: string; fileName: string },
    ): Promise<string> {
        try {
            let { svnExecutablePath } = workspace.getConfiguration(EXTENSION_CONFIGURATION);

            if (!svnExecutablePath) {
                svnExecutablePath = 'svn';
                // throw new ConfigurationError(
                //     `${EXTENSION_CONFIGURATION}.svnExecutablePath`,
                //     svnExecutablePath,
                // );
            }

            return await asyncProcess(`${svnExecutablePath} ${command}`, { cwd });
        } catch (err: any) {
            if (typeof err === "string") {
                if (err.includes("E155007")) {
                    this.logger.warn("File is not a working copy, cannot complete action");
                    throw new NotWorkingCopyError(fileName);
                }

                throw new Error(err);
            }

            throw err;
        }
    }
	async getHistory(fileName: string, start?: string): Promise<HistoryModel[]> {
        this.logger.debug("Running history child process");
        try {
            const dir = dirname(fileName);
            const file = basename(fileName);
			const startRev = start || "HEAD";
            const cmdString = `log -r ${startRev}:0 -l 1000 --xml ${file}`;
            this.logger.info('Call Command: ',cmdString);
            const data = await this.command(cmdString, {
                cwd: dir,
                fileName,
            });

            this.logger.debug("History child process successful");

            return toHistoryModels(data);
        } catch (err: any) {
            this.logger.error("Failed to get history file", { err: err?.toString() });	
            throw err;
        }
    }
}