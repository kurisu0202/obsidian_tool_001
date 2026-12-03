import { Editor, MarkdownView, Notice, Plugin } from "obsidian";
import { DEFAULT_SETTINGS, PluginSettings, SettingTab } from "./settings";

export default class ObsidianTool001 extends Plugin {
  settings: PluginSettings;

  async onload() {
    await this.loadSettings();

    // リボンアイコン
    this.addRibbonIcon("sparkles", "Obsidian Tool 001", () => {
      new Notice(this.settings.greeting);
    });

    // コマンドパレット: 通知を表示
    this.addCommand({
      id: "show-greeting",
      name: "Show greeting",
      callback: () => new Notice(this.settings.greeting),
    });

    // コマンドパレット: カーソル位置に現在日時を挿入
    this.addCommand({
      id: "insert-timestamp",
      name: "Insert timestamp at cursor",
      editorCallback: (editor: Editor, _view: MarkdownView) => {
        editor.replaceSelection(window.moment().format("YYYY-MM-DD HH:mm"));
      },
    });

    this.addSettingTab(new SettingTab(this.app, this));
  }

  onunload() {}

  async loadSettings() {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
  }

  async saveSettings() {
    await this.saveData(this.settings);
  }
}
