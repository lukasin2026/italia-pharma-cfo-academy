export type LanguageMode = 'bilingual' | 'zh' | 'it';
export type ThemeMode = 'light' | 'dark';
export type NavTab = 'overview' | 'curriculum' | 'simulator' | 'workbench';
export type WorkbenchTab = 'gaap' | 'calendar' | 'close' | 'glossary';

export interface BilingualText {
  zh: string;
  it: string;
}

export interface LessonSection {
  heading: BilingualText;
  lawTag?: string;
  body: BilingualText;
  exampleFormula?: BilingualText;
}

export interface PhraseCard {
  situationZh: string;
  situationIt: string;
  phraseIt: string;
  meaningZh: string;
}

export interface QuizQuestion {
  id: string;
  prompt: BilingualText;
  options: BilingualText[];
  correctIndex: number;
  explanation: BilingualText;
}

export interface LessonData {
  id: string;
  code: string;
  durationMin: number;
  title: BilingualText;
  summary: BilingualText;
  sapFocusTag: string;
  sections: LessonSection[];
  redFlag: BilingualText;
  phrases: PhraseCard[];
  quizzes: QuizQuestion[];
  suggestedQuestions: string[];
}

export interface ModuleData {
  id: string;
  code: string;
  badge: string;
  title: BilingualText;
  subtitle: BilingualText;
  lessons: LessonData[];
}

export interface StatementLine {
  id: string;
  statement: 'SP' | 'CE';
  section: string;
  code: string;
  itName: string;
  zhName: string;
  sapGroupMap: string;
  isSubtotal?: boolean;
}

export interface JournalLine {
  id: string;
  side: 'DARE' | 'AVERE';
  ledger: '0L+Z1' | '0L' | 'Z1';
  accountCode: string;
  accountNameZh: string;
  accountNameIt: string;
  amountEur: number;
  taxCode: string;
  mappedStatementIds: string[];
  impactSign: '+' | '-';
  noteZh: string;
  noteIt: string;
}

export interface BusinessScenario {
  id: string;
  code: string;
  category: 'procurement' | 'dpc' | 'retail' | 'pharma_tax' | 'close_tp';
  categoryLabel: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  sapTcodes: string[];
  flowSteps: BilingualText[];
  journalLines: JournalLine[];
  oicRule: BilingualText;
  taxRule: BilingualText;
  ifrsRule: BilingualText;
  auditRedFlag: BilingualText;
  suggestedQuestions: string[];
}

export interface GaapDiffItem {
  id: string;
  category: 'revenue' | 'inventory' | 'assets' | 'provisions' | 'tax_fx' | 'related';
  categoryLabel: BilingualText;
  topic: BilingualText;
  oic0L: BilingualText;
  taxRule: BilingualText;
  ifrsZ1: BilingualText;
  dtaImpact: string;
  sapConfigTip: string;
  parallelRunRisk: BilingualText;
}

export interface TaxDeadlineItem {
  id: string;
  month: number; // 1..12
  recurringMonthly?: boolean;
  dayLabel: string;
  category: 'IVA' | 'IRES_IRAP' | 'WHT_PAYROLL' | 'BILANCIO_AIFA' | 'TP_BOOKS';
  title: BilingualText;
  frequency: BilingualText;
  f24Code: string;
  legalBasis: string;
  pharmaNote: BilingualText;
  riskLevel: 'high' | 'medium';
}

export interface CloseTaskItem {
  id: string;
  daySlot: string;
  title: BilingualText;
  owner: string;
  sapCheck: string;
}

export interface CloseAccountItem {
  id: string;
  ceeCode: string;
  accountTitle: BilingualText;
  sapRange: string;
  normalPattern: BilingualText;
  redFlagTrigger: BilingualText;
  diagnosticMethod: BilingualText;
}

export interface AnomalyCase {
  id: string;
  title: BilingualText;
  symptom: BilingualText;
  metricsSnippet: { label: string; prior: string; current: string }[];
  options: BilingualText[];
  correctIndex: number;
  cfoWalkthrough: BilingualText;
}

export interface GlossaryTerm {
  id: string;
  category: 'Accounting' | 'Tax' | 'Pharma' | 'SAP' | 'Audit';
  itTerm: string;
  zhTerm: string;
  explanationZh: string;
  explanationIt: string;
}

export interface CommScript {
  id: string;
  recipient: string;
  title: BilingualText;
  contextZh: string;
  italianBody: string;
}

export interface GeminiMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  createdAt: string;
  contextLabel?: string;
}

export interface SavedNote {
  id: string;
  title: string;
  question: string;
  answer: string;
  contextLabel: string;
  createdAt: string;
}

export type GeminiConnectionMode = 'direct' | 'gas' | 'external';

export type LearningEventType =
  | 'login'
  | 'lesson_complete'
  | 'lesson_uncomplete'
  | 'quiz_answer'
  | 'close_task'
  | 'anomaly_solved'
  | 'note_saved'
  | 'note_deleted'
  | 'progress_reset'
  | 'manual_sync';

export interface LearningActivityEvent {
  id: string;
  timestamp: string;
  type: LearningEventType;
  detail: string;
  device: string;
  completionPct: number;
}

export type SyncStateCode = 'unconfigured' | 'idle' | 'syncing' | 'synced' | 'pending' | 'error';

export interface SyncRuntimeStatus {
  code: SyncStateCode;
  message: string;
  lastSyncedAt?: string;
  pendingCount: number;
}

export interface GeminiSettings {
  mode: GeminiConnectionMode;
  apiKey: string;
  model: string;
  customModel: string;
  thinkingLevel?: 'LOW' | 'MEDIUM' | 'HIGH';
  answerLang: 'bilingual' | 'zh' | 'it';
  gasUrl: string;
  gasToken: string;
  profileKey: string;
  autoSyncEnabled?: boolean;
}

export interface UserState {
  completedLessonIds: string[];
  quizAnswers: Record<string, number>;
  checkedCloseTasks: string[];
  solvedAnomalies: Record<string, number>;
  savedNotes: SavedNote[];
  chatHistory: GeminiMessage[];
  theme: ThemeMode;
  languageMode: LanguageMode;
  geminiSettings: GeminiSettings;
  authPin?: string;
  activityLog?: LearningActivityEvent[];
  updatedAt?: string;
  lastSyncedAt?: string;
}
