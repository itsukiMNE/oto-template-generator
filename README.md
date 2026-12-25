# UTAU OTO Template Generator v0.12

by itsukiMNE

**推荐使用最新版网页版：** https://itsukimne.github.io/oto-template-generator/

可以直接在浏览器中使用，不必下载安装。需要离线使用时，可下载源码 ZIP，解压后将全部文件保留在同一文件夹，打开 `index.html`。所有文件均在浏览器本地处理。

## 配套工具（测试中）

以下工具均由 itsukiMNE 制作，可以配合本工具使用：

- [UTAU Reclist Generator](https://itsukimne.github.io/utau-reclist-generator/)：生成录音表 TXT。
- [UTAU BGM Generator](https://itsukimne.github.io/utau-bgm-generator/)：生成录音 BGM 和时间配置 TXT。

## 工具简介

根据 UTAU Reclist Generator 的录音表 TXT 与 OREMO BGM TXT 生成 `oto.ini` 初始模板；也可以导入已有的 `oto.ini`，在保留先行线绝对位置的情况下重新整理部分参数。本工具不会分析实际录音波形，导出的模板仍需使用 SetParam 等工具校对。

支持 CV（单独音）、连单风单独音、连单术、VCV（连续音）和 CVVC。Extra 特殊音素暂未支持。

## 使用方法

### Generate Template（生成模板）

1. 导入 Reclist TXT 和 BGM TXT。优先使用带 Metadata 的录音表；缺少 Metadata 时，可从部分文件名识别录音形式，也可手动选择。
2. 检查识别到的录音类型、BPM 与时间信息。
3. 根据录音形式选择 VC 音素、VCV 拨音、语尾及 Overlap 等选项，点击「生成预览」。
4. 查看 Alias、WAV 来源及警告，确认后复制或下载 `oto.ini`。

VC 音素每种 Alias 只切出一个，未录制的音素不会凭空生成。连单术与 VCV 可自行选择 VC 音素；CVVC 的高、中优先度 VC 固定生成（以实际存在的录音为前提），低优先度可按需勾选。普通音素的重复候选可选择保留 1 个、最多 2 个或不限。

### Adjust Existing OTO（整理已有 OTO）

1. 导入已有 `oto.ini`，选择录音形式并输入 BPM。
2. 选择要调整的音素类型（普通 CV、句首 - CV、VCV、VC、语尾 R，默认全选）、要重算的参数以及 Overlap 处理方式。
3. 预览后复制或下载结果。先行线及未勾选重算的切线保持在 WAV 中的绝对位置，必要时随 Offset 联动更新参数数值；未选中的音素不修改。支持识别带 `C4`、`_C4`、`F#4` 等常见音阶后缀的 Alias，导出时保留原别名。

## 注意事项

- BGM TXT 支持 `sec` 和 `msec`；可以识别常用的 OREMO 事件编号及部分文件名中的 BPM。无法识别时可手动输入。
- 初始模板只提供估计位置，不读取 WAV 实际长度；请检查录音末尾及特别音素的切线。
- 无法识别的音素会显示警告，不会自动猜测；`bX` 需在完成 `- X` 原音设定后另行生成。
- 下载不会主动覆盖本机文件；使用前建议备份既有的 `oto.ini`。
- 支持 UTF-8 和 CP932（日文 ANSI）输出；包含不支持 CP932 的字符时，请改用 UTF-8。

## v0.12 修订

- 统一八组拗音补助音的识别规则；VC 和 VCV 拨音缺失时，优先使用拗音行，必要时从对应普通行补充。
- 统一句首 - CV 的界面名称及简体中文录音表类型。
- 将输出编码移至导出区域，调整顶部说明的宽度和换行。
