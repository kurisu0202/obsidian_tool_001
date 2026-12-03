import { App, PluginSettingTab, Setting } from "obsidian";
import type ObsidianTool001 from "./main";

export interface PluginSettings {
  greeting: string;
}

export const DEFAULT_SETTINGS: PluginSettings = {
  greeting: "Hello from Obsidian Tool 001!",
};

export class SettingTab extends PluginSettingTab {
  plugin: ObsidianTool001;

  constructor(app: App, plugin: ObsidianTool001) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display(): void {
    const { containerEl } = this;
    containerEl.empty();

    new Setting(containerEl)
      .setName("Greeting")
      .setDesc("コマンド実行時に表示するメッセージ")
      .addText((text) =>
        text
          .setPlaceholder("Enter a message")
          .setValue(this.plugin.settings.greeting)
          .onChange(async (value) => {
            this.plugin.settings.greeting = value;
            await this.plugin.saveSettings();
          })
      );
  }
}
