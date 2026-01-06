# SVN History VS Code Extension

## Overview

This project provides a convenient way to browse and search SVN commit history directly within VS Code.
It allows users to quickly locate specific check-ins using keyword search, and refine results by check-in user, task ID, or other conditions.

The extension is designed to improve daily SVN workflows by making log inspection faster and more intuitive.
More advanced features such as viewing detailed check-in information and comparing different revisions are planned and will be added in future releases.

## Features

- ✅ Quick keyword search in SVN log
- ✅ Filter by check-in user, task ID, and other criteria
- ⏳ View detailed information and file list of a specific check-in (Coming soon)
- ⏳ Version comparison support (Coming soon)


## Tech Stack

- **Extension Framework**: VS Code Extension API
- **Frontend Framework**: Vue 3
- **Build Tools**: Vite
- **Language**: TypeScript
- **UI Components**: Ant Design Vue
- **SVN Integration**: Direct SVN command execution

## Installation

1. Clone or download this repository
2. Open the project in VS Code
3. Install dependencies:
   ```bash
   pnpm install
   ```

## Development

### Build Commands

- **Compile**: `pnpm compile` - Builds both the extension and webview components
- **Watch**: `pnpm watch` - Watches for changes and rebuilds automatically
- **Build ui**: `pnpm build` - Builds only the webview component
- **Build Plugin**: `pnpm build:plugin` - Builds only the extension component

### Debugging

1. Run `pnpm run watch` in the terminal
2. Press `F5` to start debugging
3. The extension will load in a new VS Code window

## Usage

### Commands

This extension provides the following commands:

- **SVN History: Start SVN history session**: Creates and displays the SVN History webview panel

To run a command:
1. Press `Ctrl+Shift+P` (Windows/Linux) or `Cmd+Shift+P` (Mac)
2. Type `SVN History: Search in SVN log`
3. Select the command from the list

## Extension Architecture

### VS Code API Usage

- **`window.createWebviewPanel`**: Creates and manages the webview panel
- **`window.registerWebviewPanelSerializer`**: Handles state persistence across sessions
- **`vscode.env.asExternalUri`**: Creates safe external URIs for webview resources

### Project Structure

```
src/
├── core/           # Core SVN functionality
│   ├── svn.ts      # SVN command execution
│   ├── svnHistory.ts # SVN history processing
│   └── asyncProcess.ts # Async process handling
├── ui/             # Webview UI components
│   ├── App.vue     # Main Vue component
│   └── main.ts     # Vue entry point
└── extension.ts    # Extension main entry point
```

## Configuration

### Extension Settings

- **`svnHistory.enableLogs`**: Enable/disable popup revision log data (default: true)
- **`svnHistory.svnExecutablePath`**: Path to SVN executable (default: "svn")

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License - see LICENSE file for details