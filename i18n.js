// v0.11: Presentation-only translations; engine messages and OTO data remain unchanged.
const OTOI18n=(()=>{
"use strict";
const dict={
  "Reclist TXT":["録音リスト TXT","Reclist TXT"],
  "Made with UTAU OTO Template Generator ·":["UTAU OTO Template Generator ·","Made with UTAU OTO Template Generator ·"],
  "通过 Reclist 与 BGM 的时间信息创建 oto.ini 模板，或在保留先行线位置的前提下整理已有原音设定。": [
    "Reclist と BGM の時間情報から oto.ini テンプレートを作成したり、先行発声の位置を維持したまま既存の原音設定を調整したりできます。",
    "Create an oto.ini template from a reclist and BGM timing information, or adjust an existing OTO while preserving pre-utterance positions."
  ],
  "所有处理均在本地浏览器进行。": [
    "すべての処理はブラウザ内で行われます。",
    "All processing takes place locally in your browser."
  ],
  "Generate Template": [
    "テンプレート生成",
    "Generate Template"
  ],
  "Adjust Existing OTO": [
    "既存の原音設定を調整",
    "Adjust Existing OTO"
  ],
  "输入文件": [
    "入力ファイル",
    "Input Files"
  ],
  "支持 UTF-8 和 CP932（Shift_JIS）": [
    "UTF-8 と CP932（Shift_JIS）に対応",
    "Supports UTF-8 and CP932 (Shift_JIS)"
  ],
  "选择录音表": [
    "録音リストを選択",
    "Select a reclist"
  ],
  "选择 BGM 配置": [
    "BGM 設定ファイルを選択",
    "Select a BGM configuration"
  ],
  "BPM（无法自动识别时填写）": [
    "BPM（自動認識できない場合に入力）",
    "BPM (enter if not detected)"
  ],
  "自动识别": [
    "自動認識",
    "Auto-detect"
  ],
  "配套工具（测试中）：": [
    "連携ツール（テスト中）：",
    "Companion tools (in testing): "
  ],
  "（录音表 TXT） ·": [
    "（録音リスト TXT） ·",
    " (Reclist TXT) · "
  ],
  "（BGM 及配置 TXT）。均由 itsukiMNE 制作，可配合本工具使用。": [
    "（BGM と設定 TXT）。どちらも itsukiMNE が制作したツールで、本ツールと併用できます。",
    " (BGM and configuration TXT). Both tools are developed by itsukiMNE and can be used alongside this tool."
  ],
  "选择已有原音设定": [
    "既存の原音設定を選択",
    "Select an existing OTO"
  ],
  "录音表类型": [
    "録音リスト形式",
    "Reclist Type"
  ],
  "自动识别 Metadata / 文件名": [
    "メタデータ・ファイル名から自動認識",
    "Auto-detect from metadata / filename"
  ],
  "CV（单独音）": [
    "単独音（CV）",
    "CV"
  ],
  "连单风单独音": [
    "れんたん風単独音",
    "RenTanFu"
  ],
  "连单术": [
    "れんたんじゅつ",
    "RenTanJutsu"
  ],
  "VCV（连续音）": [
    "連続音（VCV）",
    "VCV"
  ],
  "输出编码": [
    "出力文字コード",
    "Output Encoding"
  ],
  "CP932（日本语 ANSI）": [
    "CP932（日本語 ANSI）",
    "CP932 (Japanese ANSI)"
  ],
  "等待导入文件。": [
    "ファイルの読み込み待ちです。",
    "Waiting for files."
  ],
  "生成设置": [
    "生成設定",
    "Generation Settings"
  ],
  "仅调整模板，后续仍需在 SetParam 中校对": [
    "初期値の設定のみ行います。setParam などで調整してください。",
    "Only initial parameters are set. Review and adjust them in setParam afterwards."
  ],
  "重复 CV / VCV Alias": [
    "重複する CV / VCV エイリアス",
    "Duplicate CV / VCV Aliases"
  ],
  "保留 1 个（默认）": [
    "1 件のみ（既定）",
    "Keep 1 (default)"
  ],
  "最多 2 个": [
    "最大 2 件",
    "Keep up to 2"
  ],
  "不限（追加编号）": [
    "無制限（連番を追加）",
    "Unlimited (append numbers)"
  ],
  "Overlap": [
    "オーバーラップ",
    "Overlap"
  ],
  "按音素自动计算": [
    "音素ごとに自動計算",
    "Auto-calculate by phoneme"
  ],
  "放在 WAV 开头": [
    "WAV の先頭に配置",
    "At the start of the WAV"
  ],
  "Overlap = 0": [
    "オーバーラップ = 0",
    "Overlap = 0"
  ],
  "生成普通语尾 R": [
    "通常の語尾 R を生成",
    "Generate ending R"
  ],
  "从「つ」生成 u R2": [
    "「つ」から u R2 を生成",
    "Generate u R2 from つ"
  ],
  "VC 音素选择": [
    "VC 音素の選択",
    "VC Phoneme Selection"
  ],
  "连单术和 VCV 可选择 VC 音素；CVVC 的高、中优先度固定生成，低优先度可选择。每种 VC Alias 仅切出一个。": [
    "れんたんじゅつ・連続音では VC 音素を選択できます。CVVC では優先度の高・中は必ず生成され、低は選択できます。各 VC エイリアスは 1 件のみ生成します。",
    "VC phonemes can be selected for RenTanJutsu and VCV. For CVVC, high- and medium-priority groups are always generated and the low-priority group is optional. Only one entry per VC alias is generated."
  ],
  "VCV 拨音别名": [
    "連続音の撥音エイリアス",
    "VCV Nasal Aliases"
  ],
  "普通 `a ん` 与母音行 `a ん2` 必须生成。其余标记可分别启用。": [
    "通常の `a ん` と母音行の `a ん2` は必ず生成されます。他のエイリアスは個別に選択できます。",
    "Standard `a ん` and `a ん2` from vowel rows are always generated. Other aliases can be enabled individually."
  ],
  "优先度排列参考《朝日新闻》语料的出现频率（Tamaoka & Makioka, 2004）及发音特征，部分组合为估计，仅供参考。": [
    "優先度は朝日新聞のコーパスにおける出現頻度（Tamaoka & Makioka, 2004）と発音の特徴を参考にしています。一部の組み合わせは推定値に基づいており、あくまで目安です。",
    "Priorities are based on occurrence frequencies in the Asahi Shimbun corpus (Tamaoka & Makioka, 2004) and phonetic characteristics. Some combinations are estimated; use as a guide only."
  ],
  "每条 OTO 的先行线绝对位置（Offset + Preutterance）保持不变。未勾选重算的切线保持绝对位置。": [
    "各原音設定の先行発声の絶対位置（左ブランク + 先行発声）を維持します。再計算の対象外のパラメータも絶対位置を維持します。",
    "The absolute pre-utterance position (Left Blank + Pre-utterance) of each OTO entry is preserved. Unselected timing boundaries also retain their absolute positions."
  ],
  "调整对象": [
    "調整対象",
    "Adjustment Scope"
  ],
  "普通 CV": [
    "通常の CV",
    "Regular CV"
  ],
  "句首 - CV": [
    "語頭 - CV",
    "Initial CV"
  ],
  "语尾 R": [
    "語尾 R",
    "Ending R"
  ],
  "全选 / 全不选": [
    "全選択 / 全解除",
    "Select / Deselect All"
  ],
  "重新计算 Offset": [
    "左ブランクを再計算",
    "Recalculate Left Blank"
  ],
  "重新计算子音线": [
    "固定範囲を再計算",
    "Recalculate Consonant"
  ],
  "重新计算右线": [
    "右ブランクを再計算",
    "Recalculate Right Blank"
  ],
  "重新计算 Overlap": [
    "オーバーラップを再計算",
    "Recalculate Overlap"
  ],
  "重算 Overlap 时使用": [
    "オーバーラップの再計算方法",
    "Overlap Recalculation Method"
  ],
  "自动分类": [
    "自動分類",
    "Auto-classify"
  ],
  "生成预览": [
    "プレビューを生成",
    "Generate Preview"
  ],
  "重置设置": [
    "設定をリセット",
    "Reset Settings"
  ],
  "生成结果": [
    "生成結果",
    "Results"
  ],
  "先检查别名、来源 WAV 与时间参数，再导出": [
    "エイリアス・元の WAV・時間パラメータを確認してから出力してください",
    "Review aliases, source WAVs and timing parameters before exporting"
  ],
  "筛选": [
    "絞り込み",
    "Filter"
  ],
  "全部": [
    "すべて",
    "All"
  ],
  "搜索 Alias": [
    "エイリアス検索",
    "Search Alias"
  ],
  "例如 a k": [
    "例：a k",
    "e.g. a k"
  ],
  "Alias": [
    "エイリアス",
    "Alias"
  ],
  "Offset": [
    "左ブランク",
    "Left Blank"
  ],
  "Consonant": [
    "固定範囲",
    "Consonant"
  ],
  "Cutoff": [
    "右ブランク",
    "Right Blank"
  ],
  "Pre": [
    "先行発声",
    "Pre-utterance"
  ],
  "请先导入文件并生成。": [
    "ファイルを読み込んで生成してください。",
    "Import files and generate a preview first."
  ],
  "下载 oto.ini": [
    "oto.ini をダウンロード",
    "Download oto.ini"
  ],
  "复制完整 OTO": [
    "原音設定をすべてコピー",
    "Copy Entire OTO"
  ],
  "模板不分析声音波形，所有参数均为可手动调整的初始值。": [
    "音声波形の解析は行いません。すべてのパラメータは手動調整用の初期値です。",
    "The template does not analyze audio waveforms. All parameters are initial values for manual adjustment."
  ],
  "高优先度": [
    "優先度：高",
    "High Priority"
  ],
  "中优先度": [
    "優先度：中",
    "Medium Priority"
  ],
  "低优先度": [
    "優先度：低",
    "Low Priority"
  ],
  "高优先度（固定生成）": [
    "優先度：高（必ず生成）",
    "High Priority (Required)"
  ],
  "中优先度（固定生成）": [
    "優先度：中（必ず生成）",
    "Medium Priority (Required)"
  ],
  "低优先度（可选）": [
    "優先度：低（任意）",
    "Low Priority (Optional)"
  ],
  "高优先度拨音": [
    "優先度の高い撥音",
    "High-priority Nasal Aliases"
  ],
  "中优先度拨音": [
    "優先度が中程度の撥音",
    "Medium-priority Nasal Aliases"
  ],
  "低优先度拨音": [
    "優先度の低い撥音",
    "Low-priority Nasal Aliases"
  ],
  "全选 / 取消": [
    "全選択 / 全解除",
    "Select / Deselect All"
  ],
  "暂无对应条目。": [
    "該当する項目がありません。",
    "No matching entries."
  ],
  "已复制": [
    "コピーしました",
    "Copied"
  ],
  "复制失败，请使用下载功能。": [
    "コピーできませんでした。ダウンロード機能をご利用ください。",
    "Copy failed. Please use the download button."
  ],
  "存在 CP932 不支持的字符，请检查别名或改用 UTF-8。": [
    "CP932 で扱えない文字があります。エイリアスを確認するか UTF-8 を選択してください。",
    "Some characters cannot be encoded in CP932. Check the aliases or use UTF-8."
  ],
  "未识别，请手动填写": [
    "認識できませんでした。手動で入力してください",
    "Not detected. Enter manually"
  ],
  "请先导入 Reclist TXT 和 BGM TXT": [
    "録音リスト TXT と BGM TXT を読み込んでください",
    "Import the reclist TXT and BGM TXT first"
  ],
  "请先导入已有 oto.ini": [
    "既存の oto.ini を読み込んでください",
    "Import an existing oto.ini first"
  ],
  "BPM 必须大于零": [
    "BPM は 0 より大きい値にしてください",
    "BPM must be greater than zero"
  ],
  "Reclist Metadata JSON 无法解析": [
    "録音リストのメタデータ JSON を解析できません",
    "Unable to parse reclist metadata JSON"
  ],
  "请选择录音表类型，或导入包含 Metadata 的 TXT": [
    "録音リスト形式を選択するか、メタデータ付き TXT を読み込んでください",
    "Select a reclist type or import a TXT containing metadata"
  ],
  "没有识别到录音项目。请检查 TXT 内容或录音表类型。": [
    "録音項目を認識できませんでした。TXT の内容または録音リスト形式を確認してください。",
    "No recording entries recognized. Check the TXT content or reclist type."
  ],
  "无法识别 BGM 时间单位：需要 sec 或 msec": [
    "BGM の時間単位を認識できません。sec または msec が必要です",
    "Unrecognized BGM time unit: sec or msec is required"
  ],
  "无法识别 BPM：请在 BGM TXT 注释、文件名中提供 BPM，或手动填写": [
    "BPM を認識できません。BGM TXT のコメントやファイル名に BPM を記載するか、手動で入力してください",
    "Unable to detect BPM. Include BPM in a BGM TXT comment or filename, or enter it manually"
  ],
  "BGM TXT 需要编号 2（Recording Start）与 3（Vocal Start）的有效时间": [
    "BGM TXT には番号 2（録音開始）と 3（発声開始）の有効な時間が必要です",
    "BGM TXT requires valid times for event 2 (Recording Start) and event 3 (Vocal Start)"
  ]
};
let lang='zh';
try{const saved=localStorage.getItem('utau_oto_template_lang');if(['zh','ja','en'].includes(saved))lang=saved;}catch(_){}
const zhLabels={'Generate Template':'生成模板','Adjust Existing OTO':'整理已有 OTO','Offset':'左线','Consonant':'子音线','Cutoff':'右线','Pre':'先行发声'};
const t=(source)=>lang==='zh'?(Object.hasOwn(zhLabels,source)?zhLabels[source]:source):(Object.hasOwn(dict,source)?dict[source][lang==='ja'?0:1]:source);
const pair=(ja,en)=>lang==='ja'?ja:en;
const type=(value)=>t(({CV:'CV（单独音）',RENTAN_FU:'连单风单独音',RENTAN_JUTSU:'连单术',VCV:'VCV（连续音）'})[value]||value);
const stat=(key)=>({cv:t('普通 CV'),start:t('句首 - CV'),vcv:'VCV',vc:'VC',r:t('语尾 R'),bx:'bX',total:lang==='zh'?'合计':pair('合計','Total')})[key]||key;
// Translate only known engine/UI message patterns, never alias or WAV contents.
function message(source){
 // v0.12: Localize the detected type in Chinese as well as Japanese and English.
 let m;
 if(m=source.match(/^Reclist: (\S+) · (\d+) 个 WAV 项目$/))return lang==='zh'?`Reclist: ${type(m[1])} · ${m[2]} 个 WAV 项目`:pair(`録音リスト: ${type(m[1])} · WAV ${m[2]} 件`,`Reclist: ${type(m[1])} · ${m[2]} WAV entries`);
 if(lang==='zh')return source;
 if(Object.hasOwn(dict,source))return t(source);
 if(m=source.match(/^BGM BPM: (.*)$/))return 'BGM BPM: '+t(m[1]);
 if(m=source.match(/^BGM: (.*?) · Recording Start (.*?)s · Vocal Start (.*?)s · WAV 内首音 (.*?)ms$/))return pair(`BGM: ${m[1]} · 録音開始 ${m[2]}s · 発声開始 ${m[3]}s · WAV 内の最初の音 ${m[4]}ms`,`BGM: ${m[1]} · Recording Start ${m[2]}s · Vocal Start ${m[3]}s · First sound in WAV ${m[4]}ms`);
 if(m=source.match(/^已有 OTO · (\d+) 条 · 保留每条先行线绝对位置。$/))return pair(`既存の原音設定 · ${m[1]} 件 · 各先行発声の絶対位置を維持します。`,`Existing OTO · ${m[1]} entries · Absolute pre-utterance positions are preserved.`);
 if(m=source.match(/^(Reclist|BGM): (.*)$/))return (m[1]==='Reclist'?pair('録音リスト','Reclist'):m[1])+': '+message(m[2]);
 if(m=source.match(/^读取失败：(.*)$/))return pair('読み込み失敗：','Read failed: ')+message(m[1]);
 if(m=source.match(/^请检查输入：(.*)$/))return pair('入力を確認してください：','Check the input: ')+message(m[1]);
 if(m=source.match(/^无法生成：(.*)$/))return pair('生成できませんでした：','Generation failed: ')+message(m[1]);
 if(m=source.match(/^未知假名：(.*?)（来源 (.*)）$/))return pair(`不明な仮名：${m[1]}（元の録音：${m[2]}）`,`Unknown kana: ${m[1]} (source: ${m[2]})`);
 if(m=source.match(/^不支持的 Metadata 版本：(.*)$/))return pair('対応していないメタデータバージョン：','Unsupported metadata version: ')+m[1];
 if(m=source.match(/^重复别名冲突：(.*)$/))return pair('エイリアスの重複：','Duplicate alias conflict: ')+m[1];
 if(m=source.match(/^未知音素：(.*)$/))return pair('不明な音素：','Unknown phoneme: ')+m[1];
 if(m=source.match(/^(.*): Offset 位于 WAV 开始之前 \((.*)\)$/))return pair(`${m[1]}：左ブランクが WAV の開始より前にあります（${m[2]}）`,`${m[1]}: Left Blank is before the start of the WAV (${m[2]})`);
 if(m=source.match(/^(.*): Preutterance 为负数$/))return pair(`${m[1]}：先行発声が負の値です`,`${m[1]}: Pre-utterance is negative`);
 if(m=source.match(/^跳过 bX：(.*)（请使用 bX 派生功能）$/))return pair(`bX をスキップ：${m[1]}（bX 派生機能を使用してください）`,`Skipped bX: ${m[1]} (use the bX derivation feature)`);
 if(m=source.match(/^无法判断 (.*)，保持原参数$/))return pair(`${m[1]} を判別できないため元のパラメータを維持します`,`Unable to classify ${m[1]}; keeping original parameters`);
 if(m=source.match(/^跳过 (.*)：新 Offset 到达或超过保留的右线$/))return pair(`${m[1]} をスキップ：新しい左ブランクが維持する右ブランクの位置以上です`,`Skipped ${m[1]}: new Left Blank reaches or exceeds the preserved Right Blank boundary`);
 return source;
}
function shown(n,total,all){return lang==='zh'?`显示 ${n} / ${total} 条筛选结果（完整导出 ${all} 条）`:pair(`${total} 件中 ${n} 件を表示（全 ${all} 件を出力）`,`Showing ${n} / ${total} filtered entries (export: all ${all} entries)`);}
function warningTitle(n){return lang==='zh'?`发现 ${n} 条提示：`:pair(`${n} 件の注意事項：`,`${n} notice(s):`);}
// Register original static text once; keep DOM nodes and all form values intact.
const staticNodes=[],placeholders=[];
const excluded=new Set(['reclistName','bgmName','otoName','fileInfo','previewRows','copy','stats','warnings','shownCount']);
function capture(){
 const walker=document.createTreeWalker(document.querySelector('main'),NodeFilter.SHOW_TEXT);
 let node;
 while(node=walker.nextNode()){
  const source=node.nodeValue.trim();
  if(!Object.hasOwn(dict,source)||excluded.has(node.parentElement.id)||node.parentElement.closest('#previewRows'))continue;
  staticNodes.push({node,source,before:node.nodeValue.match(/^\s*/)[0],after:node.nodeValue.match(/\s*$/)[0]});
 }
 for(const el of document.querySelectorAll('[placeholder]'))placeholders.push({el,source:el.placeholder});
}
function apply(){
 document.documentElement.lang=lang==='zh'?'zh-CN':lang;
 for(const {node,source,before,after} of staticNodes)node.nodeValue=before+t(source)+after;
 for(const {el,source} of placeholders)el.placeholder=t(source);
 for(const el of document.querySelectorAll('[data-i18n]'))el.textContent=t(el.dataset.i18n);
 for(const el of document.querySelectorAll('input[name="language"]'))el.checked=el.value===lang;
}
function setLanguage(value){if(!['zh','ja','en'].includes(value))return;lang=value;try{localStorage.setItem('utau_oto_template_lang',lang);}catch(_){}apply();}
capture();
return {t,message,stat,shown,warningTitle,apply,setLanguage};
})();
