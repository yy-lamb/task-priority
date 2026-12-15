# 任务优先级 / Task Priority

**任务多，不知道先做哪个？** 按重要性和紧急程度把任务放进九宫格，先看左上角。Windows 版平时收在屏幕顶部，鼠标移上去就展开。可以标记完成、记录兴趣，也能导入和导出任务备份。

**Not sure what to do first?** Sort tasks into a 3×3 grid by importance and urgency, then start in the top-left corner. On Windows, hover over the bar at the top of the screen to open it. Mark tasks complete, rate your interest, and import or export a backup.

[**下载 Windows x64 便携版 v1.0.0**](https://github.com/yy-lamb/task-priority/releases/download/v1.0.0/TaskPriority-v1.0.0-Windows-x64.zip) · [Release notes](https://github.com/yy-lamb/task-priority/releases/tag/v1.0.0)

拖动任务到另一个格子，重要性和紧急程度会自动更新。底部的 Remember 可以记录常用提醒。点击日月图标切换主题，在「···」里调节字号和窗口透明度。

Drag a task to a new cell to change its importance and urgency. Keep reminders in Remember, switch themes with the sun or moon, and adjust text size and window transparency under **···**.

### 界面预览 / Preview

收起：顶部只留一条。 / Collapsed: just a bar at the top.

![收起后的顶部任务条 / Collapsed task bar](task-priority-collapsed.png)

明亮模式 · 示例任务 / Light mode · Sample tasks

![展开后的九宫格任务矩阵 / Expanded 3×3 task matrix](task-priority-expanded.png)

<details>
<summary>查看暗色模式 / Dark mode</summary>

![暗色模式下的任务矩阵与 Remember / Dark mode with Remember](task-priority-dark.png)

</details>

[中文安装](#中文安装) · [English setup](#english-setup)

## 中文安装

**Windows 顶部下拉版（推荐）**：打开 [Releases](https://github.com/yy-lamb/task-priority/releases/latest)，下载 Assets 下的 Windows x64 便携 ZIP。完整解压到可写文件夹，双击 `TaskPriority.exe`。不用安装 Node.js。

**从旧版升级**  版本号从 v1.0.0 重新开始，本版发布于 v4.0.0 之后。退出旧版，保留原文件夹。首次启动新版前，把旧版的 `data` 文件夹复制到新版 `TaskPriority.exe` 旁边。请勿覆盖已有数据。

**网页版**：在仓库首页点 **Code → Download ZIP**，解压后双击 `task-priority.html`。网页版没有顶部下拉面板。

从源码运行桌面版：安装 [Node.js LTS](https://nodejs.org/)，在包含 `package.json` 的文件夹打开命令提示符，运行：

```cmd
npm install
npm start
```

下次只需 `npm start`。便携版首次打开是空列表，数据保存在解压目录的 `data` 文件夹，不会读取既有安装的任务。

## English setup

**Windows desktop dock (recommended):** Open [Releases](https://github.com/yy-lamb/task-priority/releases/latest) and download the Windows x64 portable ZIP under Assets. Extract the entire archive to a writable folder and double-click `TaskPriority.exe`. No Node.js required. If you already have the app, keep using your existing shortcut.

**Upgrading from v4.0.0**  Version numbering restarted at v1.0.0. Quit the older build and keep its folder. Before first launch, copy its `data` folder next to the new `TaskPriority.exe`. Do not overwrite existing data.

**Browser version:** On the repository page, click **Code → Download ZIP**. Extract it and double-click `task-priority.html`. The browser version has no desktop dock.

To run the dock from source, install [Node.js LTS](https://nodejs.org/), open Command Prompt in the folder containing `package.json`, and run:

```cmd
npm install
npm start
```

After setup, run `npm start` to reopen it. The portable version starts with an empty task list, stores data in the extracted folder’s `data` directory, and does not import existing tasks.
