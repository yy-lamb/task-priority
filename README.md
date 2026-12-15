# 任务优先级 / Task Priority

**任务多，不知道先做哪个？** 按重要性和紧急程度把任务放进九宫格，先看左上角。Windows 版平时收在屏幕顶部，鼠标移上去就展开。可以标记完成、记录兴趣，也能导入和导出任务备份。

**Not sure what to do first?** Sort tasks into a 3×3 grid by importance and urgency, then start in the top-left corner. On Windows, hover over the bar at the top of the screen to open it. Mark tasks complete, rate your interest, and import or export a backup.

源码版支持跨格拖动、Remember 提醒、明暗主题和字号调节。Windows 悬挂条和面板可一起调节透明度，退出前会要求确认。已发布的便携包功能以对应版本说明为准。

The source version adds drag-and-drop prioritization, Remember notes, light and dark themes, and text sizing. On Windows, opacity applies to both the tab and panel. Quitting requires confirmation. Portable builds may differ by release.

### 界面预览 / Preview

收起：顶部只留一条。 / Collapsed: just a bar at the top.

![收起后的顶部任务条 / Collapsed task bar](task-priority-collapsed.png)

展开：九宫格一眼看清先做什么。下图使用虚构任务。 / Expanded: see what to do first. The tasks shown are examples.

![展开后的九宫格任务矩阵 / Expanded 3×3 task matrix](task-priority-expanded.png)

[中文安装](#中文安装) · [English setup](#english-setup)

## 中文安装

**Windows 顶部下拉版（推荐）**：打开 [Releases](https://github.com/yy-lamb/task-priority/releases/latest)，下载 Assets 下的 Windows x64 便携 ZIP。完整解压到可写文件夹，双击 `TaskPriority.exe`。不用安装 Node.js。已装好桌面版的话，继续用原快捷方式即可。

**网页版**：在仓库首页点 **Code → Download ZIP**，解压后双击 `task-priority.html`。网页版没有顶部下拉面板。

从源码运行桌面版：安装 [Node.js LTS](https://nodejs.org/)，在包含 `package.json` 的文件夹打开命令提示符，运行：

```cmd
npm install
npm start
```

下次只需 `npm start`。便携版首次打开是空列表，数据保存在解压目录的 `data` 文件夹，不会读取既有安装的任务。

## English setup

**Windows desktop dock (recommended):** Open [Releases](https://github.com/yy-lamb/task-priority/releases/latest) and download the Windows x64 portable ZIP under Assets. Extract the entire archive to a writable folder and double-click `TaskPriority.exe`. No Node.js required. If you already have the app, keep using your existing shortcut.

**Browser version:** On the repository page, click **Code → Download ZIP**. Extract it and double-click `task-priority.html`. The browser version has no desktop dock.

To run the dock from source, install [Node.js LTS](https://nodejs.org/), open Command Prompt in the folder containing `package.json`, and run:

```cmd
npm install
npm start
```

After setup, run `npm start` to reopen it. The portable version starts with an empty task list, stores data in the extracted folder’s `data` directory, and does not import existing tasks.
