import type { ReactNode } from 'react';

function renderInline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(<strong key={`b-${key++}`}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(<code key={`c-${key++}`}>{token.slice(1, -1)}</code>);
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

export function SafeMarkdown({ content }: { content: string }) {
  const lines = content.split(/\r?\n/);
  const elements: ReactNode[] = [];
  let listItems: { ordered: boolean; text: string }[] = [];
  let quoteLines: string[] = [];
  let keyCounter = 0;

  const flushList = () => {
    if (listItems.length === 0) return;
    const ordered = listItems[0].ordered;
    const Tag = ordered ? 'ol' : 'ul';
    elements.push(
      <Tag key={`list-${keyCounter++}`}>
        {listItems.map((item, idx) => (
          <li key={idx}>{renderInline(item.text)}</li>
        ))}
      </Tag>
    );
    listItems = [];
  };

  const flushQuote = () => {
    if (quoteLines.length === 0) return;
    const paragraphs: string[] = [];
    let current: string[] = [];
    for (const qLine of quoteLines) {
      if (!qLine) {
        if (current.length > 0) {
          paragraphs.push(current.join(' '));
          current = [];
        }
      } else {
        current.push(qLine);
      }
    }
    if (current.length > 0) {
      paragraphs.push(current.join(' '));
    }
    elements.push(
      <blockquote key={`quote-${keyCounter++}`} className="md-quote">
        {paragraphs.length === 0
          ? ''
          : paragraphs.map((p, idx) => <p key={idx}>{renderInline(p)}</p>)}
      </blockquote>
    );
    quoteLines = [];
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (line.startsWith('>')) {
      flushList();
      quoteLines.push(line.replace(/^>\s?/, '').trim());
      continue;
    }

    flushQuote();

    if (!line) {
      flushList();
      continue;
    }

    if (/^[-*_]{3,}$/.test(line)) {
      flushList();
      elements.push(<hr key={`hr-${keyCounter++}`} className="md-hr" />);
      continue;
    }

    if (line.startsWith('### ')) {
      flushList();
      elements.push(<h4 key={`h4-${keyCounter++}`}>{renderInline(line.slice(4))}</h4>);
      continue;
    }
    if (line.startsWith('## ') || line.startsWith('# ')) {
      flushList();
      const text = line.replace(/^#{1,3}\s+/, '');
      elements.push(<h3 key={`h3-${keyCounter++}`}>{renderInline(text)}</h3>);
      continue;
    }

    const unorderedMatch = /^[-*•]\s+(.*)$/.exec(line);
    if (unorderedMatch) {
      if (listItems.length > 0 && listItems[0].ordered) flushList();
      listItems.push({ ordered: false, text: unorderedMatch[1] });
      continue;
    }

    const orderedMatch = /^\d+[.)]\s+(.*)$/.exec(line);
    if (orderedMatch) {
      if (listItems.length > 0 && !listItems[0].ordered) flushList();
      listItems.push({ ordered: true, text: orderedMatch[1] });
      continue;
    }

    flushList();
    elements.push(<p key={`p-${keyCounter++}`}>{renderInline(line)}</p>);
  }

  flushQuote();
  flushList();

  return <div className="md-body">{elements}</div>;
}
