import {
  BookOpen,
  Briefcase,
  Calculator,
  LayoutDashboard,
  MessageSquareText,
  Moon,
  Settings,
  Sun,
} from 'lucide-react';
import type { ReactNode } from 'react';
import type { LanguageMode, NavTab, ThemeMode } from '../types/finance';

interface AppShellProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  languageMode: LanguageMode;
  onLanguageChange: (mode: LanguageMode) => void;
  theme: ThemeMode;
  onThemeToggle: () => void;
  tutorOpen: boolean;
  onToggleTutor: () => void;
  onOpenSettings: () => void;
  completionPct: number;
  hasApiKey: boolean;
  children: ReactNode;
  tutorPanel: ReactNode;
}

const NAV_ITEMS: {
  id: NavTab;
  labelZh: string;
  mobileLabel: string;
  labelIt: string;
  icon: typeof LayoutDashboard;
}[] = [
  { id: 'overview', labelZh: '总览驾驶舱', mobileLabel: '总览', labelIt: 'Cruscotto', icon: LayoutDashboard },
  { id: 'curriculum', labelZh: '六阶实战课程', mobileLabel: '课程', labelIt: 'Percorso 6 Moduli', icon: BookOpen },
  { id: 'simulator', labelZh: '分录联动与测算', mobileLabel: '分录', labelIt: 'Simulatore SP/CE', icon: Calculator },
  { id: 'workbench', labelZh: '合规工作台', mobileLabel: '工作台', labelIt: 'Strumenti OIC/Tax', icon: Briefcase },
];

export function AppShell({
  activeTab,
  onTabChange,
  languageMode,
  onLanguageChange,
  theme,
  onThemeToggle,
  tutorOpen,
  onToggleTutor,
  onOpenSettings,
  completionPct,
  hasApiKey,
  children,
  tutorPanel,
}: AppShellProps) {
  return (
    <div className="app-shell">
      {/* Desktop Left Sidebar */}
      <aside className="nav-rail" aria-label="主导航">
        <div className="nav-rail-brand">
          <div className="brand-lockup">
            <img src="./favicon.svg" alt="" className="brand-mark" />
            <div>
              <div className="brand-title">Accademia CFO</div>
              <div className="brand-sub">Italia Pharma · SAP 0L/Z1</div>
            </div>
          </div>

          <div style={{ marginTop: 12 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 11.5,
                color: 'var(--ink-muted)',
                marginBottom: 4,
              }}
            >
              <span>学习进度</span>
              <span className="mono">{completionPct}%</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${completionPct}%` }} />
            </div>
          </div>
        </div>

        <nav className="nav-links">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                id={`nav-desktop-${item.id}`}
                className={`nav-link-item ${active ? 'active' : ''}`}
                onClick={() => onTabChange(item.id)}
              >
                <Icon size={17} />
                <div>
                  <div>{item.labelZh}</div>
                  <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--ink-muted)' }}>
                    {item.labelIt}
                  </div>
                </div>
              </button>
            );
          })}
        </nav>

        <div className="nav-rail-footer">
          <div>
            <div style={{ fontSize: 11, color: 'var(--ink-muted)', marginBottom: 5 }}>
              双语模式 / Lingua
            </div>
            <div className="lang-segmented" style={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)' }}>
              <button
                type="button"
                className={languageMode === 'bilingual' ? 'active' : ''}
                onClick={() => onLanguageChange('bilingual')}
              >
                双语
              </button>
              <button
                type="button"
                className={languageMode === 'zh' ? 'active' : ''}
                onClick={() => onLanguageChange('zh')}
              >
                中文
              </button>
              <button
                type="button"
                className={languageMode === 'it' ? 'active' : ''}
                onClick={() => onLanguageChange('it')}
              >
                Italiano
              </button>
            </div>
          </div>

          <button
            type="button"
            id="btn-toggle-tutor-desktop"
            className={`btn ${tutorOpen ? 'btn-primary' : 'btn-accent'}`}
            onClick={onToggleTutor}
            style={{ width: '100%', justifyContent: 'space-between' }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              <MessageSquareText size={16} />
              <span>Gemini 财税导师</span>
            </span>
            <span style={{ fontSize: 11, opacity: 0.9 }}>{tutorOpen ? '收起' : '提问'}</span>
          </button>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <button
              type="button"
              id="btn-theme-desktop"
              className="btn btn-sm"
              onClick={onThemeToggle}
              title="切换浅色/深色主题"
            >
              {theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
              <span>{theme === 'light' ? '深色' : '浅色'}</span>
            </button>
            <button
              type="button"
              id="btn-settings-desktop"
              className="btn btn-sm"
              onClick={onOpenSettings}
              title="Gemini API 与同步设置"
            >
              <Settings size={14} />
              <span>{hasApiKey ? '设置' : '配 Key'}</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Top Utility Bar */}
      <header className="mobile-topbar">
        <div className="brand-lockup">
          <img src="./favicon.svg" alt="" className="brand-mark" />
          <div className="brand-title">CFO Italia</div>
        </div>

        <div className="topbar-actions">
          <div className="lang-segmented" aria-label="切换语言">
            <button
              type="button"
              className={languageMode === 'bilingual' ? 'active' : ''}
              onClick={() => onLanguageChange('bilingual')}
            >
              双语
            </button>
            <button
              type="button"
              className={languageMode === 'zh' ? 'active' : ''}
              onClick={() => onLanguageChange('zh')}
            >
              中
            </button>
            <button
              type="button"
              className={languageMode === 'it' ? 'active' : ''}
              onClick={() => onLanguageChange('it')}
            >
              IT
            </button>
          </div>

          <button
            type="button"
            id="btn-theme-mobile"
            className="btn btn-sm"
            onClick={onThemeToggle}
            aria-label="切换主题"
          >
            {theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
          </button>

          <button
            type="button"
            id="btn-settings-mobile"
            className="btn btn-sm"
            onClick={onOpenSettings}
            aria-label="设置"
          >
            <Settings size={14} />
          </button>
        </div>
      </header>

      {/* Fluid Main Workspace */}
      <main className="main-workspace">
        <div className="workspace-inner">{children}</div>
      </main>

      {/* Persistent / Drawer Gemini Panel */}
      {tutorOpen && tutorPanel}

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-bottom-nav" aria-label="底部导航">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              id={`nav-mobile-${item.id}`}
              className={`mobile-nav-btn ${active ? 'active' : ''}`}
              onClick={() => onTabChange(item.id)}
            >
              <Icon size={18} />
              <span>{item.mobileLabel}</span>
            </button>
          );
        })}
        <button
          type="button"
          id="nav-mobile-tutor"
          className="mobile-nav-btn tutor-btn"
          onClick={onToggleTutor}
        >
          <MessageSquareText size={18} />
          <span>问 Gemini</span>
        </button>
      </nav>
    </div>
  );
}
