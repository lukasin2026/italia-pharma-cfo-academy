import { Eye, EyeOff, Lock, Moon, ShieldCheck, Sun } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import type { ThemeMode } from '../types/finance';

interface LoginGateProps {
  theme: ThemeMode;
  onThemeToggle: () => void;
  pairingApplied: boolean;
  hasDriveSyncConfigured: boolean;
  onUnlock: (pinInput: string, rememberDevice: boolean) => boolean;
}

export function LoginGate({
  theme,
  onThemeToggle,
  pairingApplied,
  hasDriveSyncConfigured,
  onUnlock,
}: LoginGateProps) {
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!pin.trim()) {
      setErrorMsg('请输入登录密码');
      return;
    }
    const ok = onUnlock(pin, rememberDevice);
    if (!ok) {
      setErrorMsg('登录密码不正确，请核对后重试');
      setPin('');
    } else {
      setErrorMsg(null);
    }
  };

  return (
    <div className="login-gate-shell">
      <div style={{ position: 'absolute', top: 18, right: 18 }}>
        <button
          type="button"
          id="btn-login-theme-toggle"
          className="btn btn-sm"
          onClick={onThemeToggle}
          title="切换浅色/深色主题"
        >
          {theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
          <span>{theme === 'light' ? '深色' : '浅色'}</span>
        </button>
      </div>

      <div className="card login-gate-card">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            paddingBottom: 16,
            borderBottom: '1px solid var(--border-hairline)',
          }}
        >
          <img src="./favicon.svg" alt="" className="brand-mark" style={{ width: 42, height: 42 }} />
          <div>
            <h1 style={{ fontSize: 22, lineHeight: 1.2 }}>Accademia CFO Italia</h1>
            <p style={{ fontSize: 13, color: 'var(--ink-secondary)', marginTop: 3 }}>
              中资医药意大利财经负责人实战平台 · SAP 0L/Z1
            </p>
          </div>
        </div>

        {pairingApplied && (
          <div className="callout callout-info" style={{ fontSize: 12.5 }}>
            <strong>已自动载入云盘同步配置</strong>：输入登录密码解锁后，系统将立即触发 Cloud Sync 并拉取您的最新学习进度。
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label
              htmlFor="input-login-pin"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 13,
                fontWeight: 700,
                marginBottom: 6,
              }}
            >
              <Lock size={14} color="var(--accent-navy-ink)" />
              <span>访问密码 · Password di Accesso</span>
            </label>
            <div style={{ display: 'flex', gap: 6 }}>
              <input
                id="input-login-pin"
                type={showPin ? 'text' : 'password'}
                inputMode="numeric"
                autoComplete="current-password"
                autoFocus
                className="input mono"
                placeholder="请输入 4 位以上访问密码"
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
              />
              <button
                type="button"
                className="btn"
                onClick={() => setShowPin((s) => !s)}
                aria-label="显示或隐藏密码"
              >
                {showPin ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          {errorMsg && (
            <div
              id="login-error-msg"
              className="callout callout-warn"
              style={{ padding: '9px 12px', fontSize: 12.5, color: 'var(--accent-debit)', fontWeight: 600 }}
            >
              {errorMsg}
            </div>
          )}

          <label
            htmlFor="checkbox-remember-device"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontSize: 12.5,
              color: 'var(--ink-secondary)',
              cursor: 'pointer',
              userSelect: 'none',
            }}
          >
            <input
              id="checkbox-remember-device"
              type="checkbox"
              checked={rememberDevice}
              onChange={(e) => setRememberDevice(e.target.checked)}
            />
            <span>本设备 7 天内免密保持登录（可随时在右上角手动锁定）</span>
          </label>

          <button
            type="submit"
            id="btn-login-submit"
            className="btn btn-primary"
            style={{ width: '100%', padding: '11px 16px', fontSize: 14 }}
          >
            <ShieldCheck size={16} />
            <span>解锁并触发学习进度同步</span>
          </button>
        </form>

        <div
          style={{
            fontSize: 12,
            color: 'var(--ink-muted)',
            borderTop: '1px solid var(--border-hairline)',
            paddingTop: 12,
            lineHeight: 1.55,
          }}
        >
          {hasDriveSyncConfigured
            ? '云端同步已就绪：登录后将自动拉取合并 Google Drive（Linda 学习计划）进度并记录本次登录触发日志。'
            : '本地追踪已就绪：登录后将自动记录学习轨迹；进入设置绑定 GAS Web App URL 即可实时写入 Google Drive。'}
        </div>
      </div>
    </div>
  );
}
