"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("ant-design-vue/dist/reset.css");
require("./assets/vscode.css");
const vue_1 = require("vue");
const App_vue_1 = __importDefault(require("./ui/App.vue"));
const app = (0, vue_1.createApp)(App_vue_1.default);
app.mount('#app');
//# sourceMappingURL=main.js.map