import type { BilingualText, LanguageMode } from '../types/finance';
import { renderFormattedText } from '../utils/formatText';

interface BilingualBlockProps {
  text: BilingualText;
  mode: LanguageMode;
  className?: string;
  zhClassName?: string;
}

export function BilingualBlock({ text, mode, className = '', zhClassName = '' }: BilingualBlockProps) {
  if (mode === 'zh') {
    return (
      <div className={className}>
        <p className={zhClassName} style={{ whiteSpace: 'pre-line' }}>
          {renderFormattedText(text.zh)}
        </p>
      </div>
    );
  }

  if (mode === 'it') {
    return (
      <div className={className}>
        <p style={{ whiteSpace: 'pre-line' }}>{renderFormattedText(text.it)}</p>
      </div>
    );
  }

  return (
    <div className={className}>
      <p className={zhClassName} style={{ whiteSpace: 'pre-line' }}>
        {renderFormattedText(text.zh)}
      </p>
      <p className="bilingual-it" style={{ whiteSpace: 'pre-line' }}>
        {renderFormattedText(text.it)}
      </p>
    </div>
  );
}
