import {
  Check,
  CloudDownload,
  CloudUpload,
  Copy,
  Download,
  Eye,
  EyeOff,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useState } from 'react';
import {
  GEMINI_MODEL_OPTIONS,
  resolveModelId,
  testGeminiConnection,
} from '../services/geminiService';
import {
  exportSafeBackupJson,
  mergeImportedBackup,
  syncPullFromGas,
  syncPushToGas,
} from '../services/storageService';
import type { GeminiSettings, UserState } from '../types/finance';

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  userState: UserState;
  onUpdateSettings: (patch: Partial<GeminiSettings>) => void;
  onReplaceUserState: (next: UserState) => void;
  onDeleteNote: (noteId: string) => void;
  onResetProgress: () => void;
}

type SettingsTab = 'gemini' | 'sync' | 'notes';

export function SettingsModal({
  open,
  onClose,
  userState,
  onUpdateSettings,
  onReplaceUserState,
  onDeleteNote,
  onResetProgress,
}: SettingsModalProps) {
  const [tab, setTab] = useState<SettingsTab>('gemini');
  const [showKey, setShowKey] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<string | null>(null);
  const [syncStatus, setSyncStatus] = useState<string | null>(null);
  const [copiedNoteId, setCopiedNoteId] = useState<string | null>(null);

  if (!open) return null;

  const { geminiSettings } = userState;

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);
    try {
      const reply = await testGeminiConnection(geminiSettings);
      setTestResult(`测试通过：${reply}`);
    } catch (err) {
      setTestResult(`连接失败：${err instanceof Error ? err.message : '未知错误'}`);
    } finally {
      setTesting(false);
    }
  };

  const handleExportJson = () => {
    const content = exportSafeBackupJson(userState);
    const blob = new Blob([content], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `italia-cfo-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const merged = mergeImportedBackup(userState, String(reader.result || '{}'));
        onReplaceUserState(merged);
        setSyncStatus('学习进度与笔记已成功恢复！');
      } catch (err) {
        setSyncStatus(`导入失败：${err instanceof Error ? err.message : '文件格式错误'}`);
      }
    };
    reader.readAsText(file);
  };

  const handleGasPush = async () => {
    setSyncStatus('正在上传学习进度到 Google Sheets...');
    try {
      const updatedAt = await syncPushToGas(userState);
      onReplaceUserState({ ...userState, lastSyncedAt: updatedAt });
      setSyncStatus(`上传成功（${new Date(updatedAt).toLocaleString()}）`);
    } catch (err) {
      setSyncStatus(`上传失败：${err instanceof Error ? err.message : '网络错误'}`);
    }
  };

  const handleGasPull = async () => {
    setSyncStatus('正在从 Google Sheets 拉取进度...');
    try {
      const next = await syncPullFromGas(userState);
      onReplaceUserState(next);
      setSyncStatus(`拉取合并成功（云端时间戳：${next.lastSyncedAt || ''}）`);
    } catch (err) {
      setSyncStatus(`拉取失败：${err instanceof Error ? err.message : '网络错误'}`);
    }
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="系统与 Gemini 设置">
      <div className="modal-panel">
        <div className="modal-header">
          <h2 style={{ fontSize: 18 }}>Gemini AI 与跨端同步设置</h2>
          <button type="button" className="btn btn-sm btn-ghost" onClick={onClose} aria-label="关闭">
            <X size={17} />
          </button>
        </div>

        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="subtabs" style={{ marginBottom: 0 }}>
            <button
              type="button"
              className={`subtab-btn ${tab === 'gemini' ? 'active' : ''}`}
              onClick={() => setTab('gemini')}
            >
              Gemini API 配置
            </button>
            <button
              type="button"
              className={`subtab-btn ${tab === 'sync' ? 'active' : ''}`}
              onClick={() => setTab('sync')}
            >
              手机/电脑云同步与备份
            </button>
            <button
              type="button"
              className={`subtab-btn ${tab === 'notes' ? 'active' : ''}`}
              onClick={() => setTab('notes')}
            >
              已收藏财税笔记 ({userState.savedNotes.length})
            </button>
          </div>

          {tab === 'gemini' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="callout callout-info" style={{ fontSize: 12.5 }}>
                <strong>关于 Google 账号与免费额度（意大利/欧盟用户必读）：</strong>
                <ul style={{ margin: '6px 0 0', paddingLeft: 18 }}>
                  <li>
                    用普通 Google 账号登录{' '}
                    <a href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer">
                      Google AI Studio (aistudio.google.com)
                    </a>{' '}
                    点 <strong>Get API Key</strong> 即可领免费 Key，无需购买 Gemini 会员。
                  </li>
                  <li>
                    <strong>隐私与地区提醒：</strong>免费层（Free Tier）提问内容可能被 Google 用于产品改进且欧盟受特定服务条款约束——<strong>请勿输入贵司真实合同/税号/薪资等敏感机密数据</strong>。如需最高隐私（不用于训练）且无限制调用，可在 AI Studio 预充最低 <strong>$5</strong>（按量计费，非月租，个人学习可使用极久）。
                  </li>
                  <li>
                    如果暂时不想申请 Key，在提问框点击 <strong>“免 Key 去 Gemini 网页版”</strong>，可一键打包上下文并用您浏览器登录的 Google 账号直接提问。
                  </li>
                </ul>
              </div>

              <div>
                <label style={{ fontSize: 13, fontWeight: 700, display: 'block', marginBottom: 6 }}>
                  连接方式
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {[
                    { id: 'direct', label: '浏览器直连 (个人 API Key)' },
                    { id: 'gas', label: 'Google Apps Script 代理模式' },
                    { id: 'external', label: '纯免 Key 跳转 Gemini 网页版' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      className={`btn btn-sm ${geminiSettings.mode === m.id ? 'btn-primary' : ''}`}
                      onClick={() =>
                        onUpdateSettings({ mode: m.id as GeminiSettings['mode'] })
                      }
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              {geminiSettings.mode === 'direct' && (
                <div>
                  <label style={{ fontSize: 13, fontWeight: 700, display: 'block', marginBottom: 5 }}>
                    Google AI Studio API Key（仅保存在当前设备 localStorage）
                  </label>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <input
                      id="input-gemini-apikey"
                      type={showKey ? 'text' : 'password'}
                      className="input mono"
                      placeholder="AIzaSy..."
                      value={geminiSettings.apiKey}
                      onChange={(e) => onUpdateSettings({ apiKey: e.target.value })}
                    />
                    <button
                      type="button"
                      className="btn"
                      onClick={() => setShowKey((s) => !s)}
                      aria-label="显示或隐藏 API Key"
                    >
                      {showKey ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="select-gemini-model"
                  style={{ fontSize: 13, fontWeight: 700, display: 'block', marginBottom: 5 }}
                >
                  模型选择
                </label>
                <select
                  id="select-gemini-model"
                  className="select"
                  value={geminiSettings.model}
                  onChange={(e) => onUpdateSettings({ model: e.target.value })}
                >
                  {GEMINI_MODEL_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>

                <div style={{ marginTop: 10 }}>
                  <label
                    htmlFor="input-custom-model-id"
                    style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 4 }}
                  >
                    自定义模型 ID（可选，填写后将优先覆盖上方下拉选项）
                  </label>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <input
                      id="input-custom-model-id"
                      type="text"
                      className="input mono"
                      placeholder="留空使用上方预设；可手动输入新模型 ID，如 gemini-4-carbon"
                      value={geminiSettings.customModel}
                      onChange={(e) => onUpdateSettings({ customModel: e.target.value })}
                    />
                    {geminiSettings.customModel.trim() && (
                      <button
                        type="button"
                        className="btn btn-sm"
                        style={{ whiteSpace: 'nowrap', flexShrink: 0 }}
                        onClick={() => onUpdateSettings({ customModel: '' })}
                      >
                        清空
                      </button>
                    )}
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--ink-muted)', marginTop: 5 }}>
                    当前生效模型：<code className="mono">{resolveModelId(geminiSettings)}</code>
                  </div>
                </div>

                <div style={{ marginTop: 10 }}>
                  <label
                    htmlFor="select-thinking-level"
                    style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 4 }}
                  >
                    思考深度（仅对 Gemini 4 系列模型生效）
                  </label>
                  <select
                    id="select-thinking-level"
                    className="select"
                    value={geminiSettings.thinkingLevel || 'LOW'}
                    onChange={(e) =>
                      onUpdateSettings({
                        thinkingLevel: e.target.value as GeminiSettings['thinkingLevel'],
                      })
                    }
                  >
                    <option value="LOW">LOW · 极速响应（推荐，日常问答秒级出字）</option>
                    <option value="MEDIUM">MEDIUM · 均衡推演（适合复杂税法分析）</option>
                    <option value="HIGH">HIGH · 深度推演（耗时较长）</option>
                  </select>
                </div>
              </div>

              {geminiSettings.mode !== 'external' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn btn-primary"
                    disabled={testing}
                    onClick={() => void handleTest()}
                  >
                    {testing ? '测试中...' : '测试连接'}
                  </button>
                  {testResult && (
                    <span style={{ fontSize: 12.5, color: 'var(--ink-secondary)' }}>{testResult}</span>
                  )}
                </div>
              )}
            </div>
          )}

          {tab === 'sync' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="card-subtle" style={{ padding: 12, fontSize: 12.5 }}>
                <strong>手机与电脑跨端同步方案：</strong>
                <br />
                1) <strong>轻量离线备份</strong>：直接导出 JSON 文件传给手机导入。
                <br />
                2) <strong>Google Apps Script 云端同步/代理</strong>：将本仓库中{' '}
                <code>google-apps-script/Code.template.gs</code> 部署到您个人的 Google Apps Script，在下方填入 Web App URL，即可把学习进度、笔记与 API Key 代理无缝打通手机与桌面。
              </div>

              <label style={{ fontSize: 12.5 }}>
                <span style={{ fontWeight: 700, display: 'block', marginBottom: 4 }}>
                  GAS Web App URL
                </span>
                <input
                  type="url"
                  className="input mono"
                  placeholder="https://script.google.com/macros/s/.../exec"
                  value={geminiSettings.gasUrl}
                  onChange={(e) => onUpdateSettings({ gasUrl: e.target.value })}
                />
              </label>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <label style={{ fontSize: 12.5 }}>
                  <span style={{ fontWeight: 700, display: 'block', marginBottom: 4 }}>
                    SYNC_TOKEN 口令
                  </span>
                  <input
                    type="password"
                    className="input mono"
                    placeholder="与 GAS 脚本属性一致"
                    value={geminiSettings.gasToken}
                    onChange={(e) => onUpdateSettings({ gasToken: e.target.value })}
                  />
                </label>
                <label style={{ fontSize: 12.5 }}>
                  <span style={{ fontWeight: 700, display: 'block', marginBottom: 4 }}>
                    档案名 (ProfileKey)
                  </span>
                  <input
                    type="text"
                    className="input mono"
                    value={geminiSettings.profileKey}
                    onChange={(e) => onUpdateSettings({ profileKey: e.target.value })}
                  />
                </label>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <button type="button" className="btn btn-primary btn-sm" onClick={() => void handleGasPush()}>
                  <CloudUpload size={14} />
                  <span>上传进度到云端</span>
                </button>
                <button type="button" className="btn btn-sm" onClick={() => void handleGasPull()}>
                  <CloudDownload size={14} />
                  <span>从云端拉取覆盖</span>
                </button>
                <button type="button" className="btn btn-sm" onClick={handleExportJson}>
                  <Download size={14} />
                  <span>导出进度 JSON</span>
                </button>
                <label className="btn btn-sm" style={{ cursor: 'pointer' }}>
                  <Upload size={14} />
                  <span>导入恢复 JSON</span>
                  <input
                    type="file"
                    accept=".json,application/json"
                    style={{ display: 'none' }}
                    onChange={(e) => handleImportJson(e.target.files?.[0])}
                  />
                </label>
              </div>

              {syncStatus && (
                <div style={{ fontSize: 12.5, color: 'var(--accent-navy-ink)' }}>{syncStatus}</div>
              )}

              <div style={{ borderTop: '1px solid var(--border-hairline)', paddingTop: 12 }}>
                <button
                  type="button"
                  className="btn btn-sm"
                  style={{ color: 'var(--accent-debit)', borderColor: 'var(--accent-debit)' }}
                  onClick={() => {
                    onResetProgress();
                    setSyncStatus('学习打卡与自测记录已重置（保留 API 配置）。');
                  }}
                >
                  重置全部学习进度与测验记录
                </button>
              </div>
            </div>
          )}

          {tab === 'notes' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {userState.savedNotes.length === 0 ? (
                <div className="card-subtle" style={{ padding: 16, fontSize: 13, color: 'var(--ink-secondary)' }}>
                  尚未收藏任何问答笔记。在右侧 Gemini 导师回答下方点击「收藏笔记」，即可随时把重难点法规解答归档到这里。
                </div>
              ) : (
                userState.savedNotes.map((note) => (
                  <div key={note.id} className="card-subtle" style={{ padding: 13 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <span className="tag tag-navy">{note.contextLabel}</span>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button
                          type="button"
                          className="btn btn-sm"
                          onClick={() => {
                            navigator.clipboard
                              ?.writeText(`问题：${note.question}\n\n回答：\n${note.answer}`)
                              .catch(() => undefined);
                            setCopiedNoteId(note.id);
                            window.setTimeout(() => setCopiedNoteId(null), 1600);
                          }}
                        >
                          {copiedNoteId === note.id ? <Check size={13} /> : <Copy size={13} />}
                          <span>{copiedNoteId === note.id ? '已复制' : '复制'}</span>
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm"
                          onClick={() => onDeleteNote(note.id)}
                          aria-label="删除笔记"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: 13.5, marginTop: 7 }}>
                      问：{note.question}
                    </div>
                    <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)', marginTop: 6, whiteSpace: 'pre-wrap' }}>
                      {note.answer}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
