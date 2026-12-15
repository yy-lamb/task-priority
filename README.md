# 任务优先级 / Task Priority

[中文](#中文) · [English](#english)

## 中文

**Windows 顶部下拉版（推荐）**：打开 [Releases](https://github.com/yy-lamb/task-priority/releases/latest)，下载 Assets 下的 Windows x64 便携 ZIP。完整解压到可写文件夹，双击 `TaskPriority.exe`。不用安装 Node.js。已经装好桌面版的话，继续用原快捷方式即可。

**网页版**：在仓库首页点 **Code → Download ZIP**，解压后双击 `task-priority.html`。网页版没有顶部下拉面板。

**从源码运行桌面版**：安装 [Node.js LTS](https://nodejs.org/)，在包含 `package.json` 的文件夹打开命令提示符，运行：

```cmd
npm install
npm start
```

下次只需 `npm start`。便携版首次打开是空列表，数据保存在解压目录的 `data` 文件夹，不会读取既有安装的任务。

## English

**Windows desktop dock (recommended):** Open [Releases](https://github.com/yy-lamb/task-priority/releases/latest) and download the Windows x64 portable ZIP under Assets. Extract the entire archive to a writable folder and double-click `TaskPriority.exe`. No Node.js required. If you already have the app, keep using your existing shortcut.

**Browser version:** On the repository page, click **Code → Download ZIP**. Extract it and double-click `task-priority.html`. The browser version has no desktop dock.

**Run the dock from source:** Install [Node.js LTS](https://nodejs.org/), open Command Prompt in the folder containing `package.json`, and run:

```cmd
npm install
npm start
```

After setup, run `npm start` to reopen it. The portable version starts with an empty task list, stores data in the extracted folder’s `data` directory, and does not import existing tasks.
