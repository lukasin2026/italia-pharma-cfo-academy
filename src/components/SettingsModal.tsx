import {
  Activity,
  Check,
  CloudDownload,
  CloudUpload,
  Copy,
  Download,
  Eye,
  EyeOff,
  Link2,
  Lock,
  RefreshCw,
  Trash2,
  Upload,
  Wifi,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { buildPairingLink, pingDriveSync } from '../services/driveSyncService';
import {
  GEMINI_MODEL_OPTIONS,
  resolveModelId,
  testGeminiConnection,
} from '../services/geminiService';
import { exportSafeBackupJson, mergeImportedBackup, verifyAuthPin } from '../services/storageService';
import type { GeminiSettings, SyncRuntimeStatus, UserState } from '../types/finance';

export type SettingsTab = 'gemini' | 'sync' | 'notes';

interface SettingsModalProps {
  open: boolean;
  initialTab?: SettingsTab;
  onClose: () => void;
  userState: UserState;
  syncStatus: SyncRuntimeStatus;
  onUpdateSettings: (patch: Partial<GeminiSettings>) => void;
  onReplaceUserState: (next: UserState) => void;
  onTriggerSyncPush: () => Promise<void>;
  onTriggerSyncPull: () => Promise<void>;
  onUpdatePin: (newPin: string) => void;
  onLockApp: () => void;
  onDeleteNote: (noteId: string) => void;
  onResetProgress: () => void;
}

const EVENT_TYPE_LABELS: Record<string, string> = {
  login: '登录同步',
  lesson_complete: '课程打卡',
  lesson_uncomplete: '取消打卡',
  quiz_answer: '自测作答',
  close_task: '月结核对',
  anomaly_solved: '异动破案',
  note_saved: '收藏笔记',
  note_deleted: '删除笔记',
  progress_reset: '重置进度',
  manual_sync: '手动同步',
};

export function SettingsModal({
  open,
  initialTab = 'gemini',
  onClose,
  userState,
  syncStatus,
  onUpdateSettings,
  onReplaceUserState,
  onTriggerSyncPush,
  onTriggerSyncPull,
  onUpdatePin,
  onLockApp,
  onDeleteNote,
  onResetProgress,
}: SettingsModalProps) {
  const [tab, setTab] = useState<SettingsTab>(initialTab);
  const [showKey, setShowKey] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<string | null>(null);
  const [pingLoading, setPingLoading] = useState(false);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);
  const [copiedPairLink, setCopiedPairLink] = useState(false);
  const [copiedNoteId, setCopiedNoteId] = useState<string | null>(null);

  const [currentPinInput, setCurrentPinInput] = useState('');
  const [newPinInput, setNewPinInput] = useState('');
  const [pinMsg, setPinMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const { geminiSettings } = userState;
  const activityLog = userState.activityLog || [];

  const handleTestGemini = async () => {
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

  const handlePingDrive = async () => {
    setPingLoading(true);
    setSyncMessage('正在测试 Google Apps Script 与云盘文件夹连接...');
    try {
      const res = await pingDriveSync(geminiSettings);
      setSyncMessage(
        `连接正常！已锁定云盘文件夹「${res.folderName || 'Linda 学习计划'}」`
      );
    } catch (err) {
      setSyncMessage(`连接失败：${err instanceof Error ? err.message : '未知错误'}`);
    } finally {
      setPingLoading(false);
    }
  };

  const handleGasPush = async () => {
    setSyncMessage('正在上传最新学习进度与活动轨迹到 Google Drive...');
    try {
      await onTriggerSyncPush();
      setSyncMessage('实时上传成功！已同步至 Linda 学习计划 Sheet 与 JSON 快照。');
    } catch (err) {
      setSyncMessage(`上传失败：${err instanceof Error ? err.message : '网络错误'}`);
    }
  };

  const handleGasPull = async () => {
    setSyncMessage('正在从 Google Drive 拉取并智能合并云端学习进度...');
    try {
      await onTriggerSyncPull();
      setSyncMessage('拉取合并成功！已保留两端最新打卡与笔记记录。');
    } catch (err) {
      setSyncMessage(`拉取失败：${err instanceof Error ? err.message : '网络错误'}`);
    }
  };

  const handleCopyPairingLink = () => {
    try {
      const link = buildPairingLink(geminiSettings);
      navigator.clipboard?.writeText(link).catch(() => undefined);
      setCopiedPairLink(true);
      setSyncMessage('已复制跨端一键配对链接！发送到手机浏览器打开并输入登录密码，即可自动接通实时云同步。');
      window.setTimeout(() => setCopiedPairLink(false), 2600);
    } catch (err) {
      setSyncMessage(err instanceof Error ? err.message : '生成配对链接失败');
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
        setSyncMessage('学习进度与笔记已成功恢复！');
      } catch (err) {
        setSyncMessage(`导入失败：${err instanceof Error ? err.message : '文件格式错误'}`);
      }
    };
    reader.readAsText(file);
  };

  const handleChangePin = () => {
    if (!verifyAuthPin(currentPinInput, userState.authPin)) {
      setPinMsg('当前密码不正确，请核对后重试。');
      return;
    }
    const cleanNew = newPinInput.trim();
    if (cleanNew.length < 4) {
      setPinMsg('新密码长度至少需要 4 位字符或数字。');
      return;
    }
    onUpdatePin(cleanNew);
    setCurrentPinInput('');
    setNewPinInput('');
    setPinMsg('登录密码已更新，下次解锁请使用新密码！');
  };

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="系统与 Gemini 设置"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <h2 style={{ fontSize: 18 }}>Gemini AI · 登录密码与 Google Drive 实时同步</h2>
          <button
            type="button"
            id="btn-close-settings"
            className="btn btn-sm btn-ghost"
            onClick={onClose}
            aria-label="关闭"
          >
            <X size={17} />
          </button>
        </div>

        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="subtabs" style={{ marginBottom: 0 }}>
            <button
              type="button"
              id="settings-tab-gemini"
              className={`subtab-btn ${tab === 'gemini' ? 'active' : ''}`}
              onClick={() => setTab('gemini')}
            >
              Gemini API 配置
            </button>
            <button
              type="button"
              id="settings-tab-sync"
              className={`subtab-btn ${tab === 'sync' ? 'active' : ''}`}
              onClick={() => setTab('sync')}
            >
              云盘同步与访问密码
            </button>
            <button
              type="button"
              id="settings-tab-notes"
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
                    onClick={() => void handleTestGemini()}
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
              {/* Real-time Cloud Sync Setup Card */}
              <div className="card-subtle" style={{ padding: 13, fontSize: 12.5 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <strong>Google Drive 实时进度同步（Linda 学习计划）</strong>
                  <span className={`tag mono ${syncStatus.code === 'synced' ? 'tag-credit' : syncStatus.code === 'error' ? 'tag-debit' : 'tag-navy'}`}>
                    {syncStatus.message}
                  </span>
                </div>
                <p style={{ marginTop: 6, color: 'var(--ink-secondary)', lineHeight: 1.55 }}>
                  部署本网盘目录 <code>04_应用源码与云同步部署包/Code.template.gs</code> 到您的{' '}
                  <a href="https://script.google.com/" target="_blank" rel="noreferrer">
                    Google Apps Script
                  </a>{' '}
                  并运行一次 <code>setupDatabase</code>，系统就会在「Linda 学习计划」云盘内自动创建{' '}
                  <code>Linda_学习进度与同步数据库</code>（4 张明细表 + 实时 JSON 快照），每次登录与学习打卡均会自动触发实时同步！
                </p>

                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    marginTop: 10,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  <input
                    id="checkbox-auto-sync"
                    type="checkbox"
                    checked={geminiSettings.autoSyncEnabled !== false}
                    onChange={(e) => onUpdateSettings({ autoSyncEnabled: e.target.checked })}
                  />
                  <span>登录解锁、课程打卡、自测作答与月结勾选后自动实时保存至云盘</span>
                </label>
              </div>

              <label style={{ fontSize: 12.5 }}>
                <span style={{ fontWeight: 700, display: 'block', marginBottom: 4 }}>
                  GAS Web App URL
                </span>
                <input
                  id="input-gas-url"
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
                    id="input-gas-token"
                    type="password"
                    className="input mono"
                    placeholder="与 GAS 脚本属性一致"
                    value={geminiSettings.gasToken}
                    onChange={(e) => onUpdateSettings({ gasToken: e.target.value })}
                  />
                </label>
                <label style={{ fontSize: 12.5 }}>
                  <span style={{ fontWeight: 700, display: 'block', marginBottom: 4 }}>
                    学习档案标识 (ProfileKey)
                  </span>
                  <input
                    id="input-profile-key"
                    type="text"
                    className="input mono"
                    value={geminiSettings.profileKey}
                    onChange={(e) => onUpdateSettings({ profileKey: e.target.value })}
                  />
                </label>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <button
                  type="button"
                  id="btn-ping-drive"
                  className="btn btn-sm"
                  disabled={pingLoading}
                  onClick={() => void handlePingDrive()}
                >
                  <Wifi size={14} />
                  <span>{pingLoading ? '测试中...' : '测试云盘连接 (Ping)'}</span>
                </button>
                <button
                  type="button"
                  id="btn-push-drive"
                  className="btn btn-primary btn-sm"
                  onClick={() => void handleGasPush()}
                >
                  <CloudUpload size={14} />
                  <span>立即上传同步</span>
                </button>
                <button
                  type="button"
                  id="btn-pull-drive"
                  className="btn btn-sm"
                  onClick={() => void handleGasPull()}
                >
                  <CloudDownload size={14} />
                  <span>从云盘拉取合并</span>
                </button>
                {geminiSettings.gasUrl.trim() && (
                  <button
                    type="button"
                    id="btn-copy-pairing-link"
                    className="btn btn-accent btn-sm"
                    onClick={handleCopyPairingLink}
                  >
                    {copiedPairLink ? <Check size={14} /> : <Link2 size={14} />}
                    <span>{copiedPairLink ? '已复制配对链接' : '复制手机一键配对链接'}</span>
                  </button>
                )}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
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

              {syncMessage && (
                <div className="callout callout-info" style={{ fontSize: 12.5, padding: '8px 11px' }}>
                  {syncMessage}
                </div>
              )}

              {/* Activity & Trigger Audit Log Preview */}
              <div className="card-subtle" style={{ padding: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700 }}>
                    <Activity size={14} color="var(--accent-navy-ink)" />
                    <span>最近登录与学习进度触发流水（共 {activityLog.length} 条）</span>
                  </span>
                  {syncStatus.lastSyncedAt && (
                    <span className="mono" style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
                      最近同步：{new Date(syncStatus.lastSyncedAt).toLocaleTimeString()}
                    </span>
                  )}
                </div>

                {activityLog.length === 0 ? (
                  <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                    暂无操作流水；登录后或勾选课程进度将实时在此生成追踪事件。
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 5, maxHeight: 150, overflowY: 'auto' }}>
                    {activityLog.slice(0, 8).map((ev) => (
                      <div
                        key={ev.id}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: 8,
                          fontSize: 12,
                          padding: '5px 8px',
                          background: 'var(--bg-surface)',
                          borderRadius: 5,
                          border: '1px solid var(--border-hairline)',
                        }}
                      >
                        <div style={{ minWidth: 0 }}>
                          <span className="tag tag-navy" style={{ marginRight: 6, fontSize: 10.5 }}>
                            {EVENT_TYPE_LABELS[ev.type] || ev.type}
                          </span>
                          <span>{ev.detail}</span>
                        </div>
                        <span className="mono" style={{ fontSize: 11, color: 'var(--ink-muted)', whiteSpace: 'nowrap', flexShrink: 0 }}>
                          {ev.completionPct}% · {new Date(ev.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Password Management Section */}
              <div
                style={{
                  borderTop: '1px solid var(--border-hairline)',
                  paddingTop: 12,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                  <strong style={{ fontSize: 13 }}>网站登录密码与锁屏保护</strong>
                  <button
                    type="button"
                    id="btn-lock-from-settings"
                    className="btn btn-sm"
                    onClick={() => {
                      onClose();
                      onLockApp();
                    }}
                  >
                    <Lock size={13} />
                    <span>立即锁定屏幕</span>
                  </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: 8, alignItems: 'end' }}>
                  <label style={{ fontSize: 12 }}>
                    <span style={{ display: 'block', marginBottom: 3, color: 'var(--ink-secondary)' }}>
                      当前密码
                    </span>
                    <input
                      id="input-current-pin"
                      type="password"
                      inputMode="numeric"
                      className="input mono"
                      placeholder="输入当前密码"
                      value={currentPinInput}
                      onChange={(e) => setCurrentPinInput(e.target.value)}
                    />
                  </label>
                  <label style={{ fontSize: 12 }}>
                    <span style={{ display: 'block', marginBottom: 3, color: 'var(--ink-secondary)' }}>
                      设置新密码 (4位+)
                    </span>
                    <input
                      id="input-new-pin"
                      type="password"
                      inputMode="numeric"
                      className="input mono"
                      placeholder="新密码"
                      value={newPinInput}
                      onChange={(e) => setNewPinInput(e.target.value)}
                    />
                  </label>
                  <button type="button" id="btn-update-pin" className="btn btn-sm" onClick={handleChangePin}>
                    <RefreshCw size={13} />
                    <span>修改密码</span>
                  </button>
                </div>
                {pinMsg && <div style={{ fontSize: 12, color: 'var(--accent-navy-ink)' }}>{pinMsg}</div>}
              </div>

              <div style={{ borderTop: '1px solid var(--border-hairline)', paddingTop: 12 }}>
                <button
                  type="button"
                  className="btn btn-sm"
                  style={{ color: 'var(--accent-debit)', borderColor: 'var(--accent-debit)' }}
                  onClick={() => {
                    onResetProgress();
                    setSyncMessage('学习打卡与自测记录已重置（保留 API 与云同步配置）。');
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
