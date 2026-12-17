import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

interface TextSegment {
  type: 'text' | 'inline' | 'display';
  content: string;
}

function splitLatexSegments(input: string): TextSegment[] {
  const segments: TextSegment[] = [];
  let i = 0;
  let buffer = '';

  const flushText = () => {
    if (buffer) {
      segments.push({ type: 'text', content: buffer });
      buffer = '';
    }
  };

  while (i < input.length) {
    if (input[i] === '$' && input[i + 1] === '$') {
      const end = input.indexOf('$$', i + 2);
      if (end !== -1) {
        flushText();
        segments.push({ type: 'display', content: input.slice(i + 2, end).trim() });
        i = end + 2;
        continue;
      }
    }

    if (input[i] === '$') {
      const end = input.indexOf('$', i + 1);
      if (end !== -1) {
        flushText();
        segments.push({ type: 'inline', content: input.slice(i + 1, end).trim() });
        i = end + 1;
        continue;
      }
    }

    buffer += input[i];
    i += 1;
  }

  flushText();
  return segments;
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const rendered = useMemo(() => {
    const segments = splitLatexSegments(text);
    return segments.map((seg, idx) => {
      if (seg.type === 'text') {
        const lines = seg.content.split('\n');
        return (
          <React.Fragment key={idx}>
            {lines.map((line, lIdx) => (
              <React.Fragment key={lIdx}>
                {line}
                {lIdx < lines.length - 1 && <br />}
              </React.Fragment>
            ))}
          </React.Fragment>
        );
      }

      const html = katex.renderToString(seg.content, {
        displayMode: seg.type === 'display',
        throwOnError: false,
        strict: false,
      });

      if (seg.type === 'display') {
        return (
          <span
            key={idx}
            className="block my-2 overflow-x-auto"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      }

      return (
        <span
          key={idx}
          className="inline-block align-middle"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    });
  }, [text]);

  return <span className={className}>{rendered}</span>;
};

function renderInlineFormatting(line: string): React.ReactNode {
  // Handle **bold** spans safely while still passing inner math to MathText
  const parts = line.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[var(--ink)]">
          <MathText text={part.slice(2, -2)} />
        </strong>
      );
    }
    return <MathText key={idx} text={part} />;
  });
}

export const SolutionMarkdownMath: React.FC<{ content: string }> = ({ content }) => {
  const blocks = useMemo(() => {
    const lines = content.split('\n');
    const elements: React.ReactNode[] = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();

      // Multi-line $$ ... $$ block
      if (trimmed.startsWith('$$') && !trimmed.endsWith('$$')) {
        const mathLines = [trimmed.slice(2)];
        i += 1;
        while (i < lines.length && !lines[i].trim().endsWith('$$')) {
          mathLines.push(lines[i]);
          i += 1;
        }
        if (i < lines.length) {
          const endLine = lines[i].trim();
          mathLines.push(endLine.slice(0, endLine.length - 2));
        }
        const latex = mathLines.join('\n').trim();
        elements.push(
          <div key={`math-${i}`} className="my-2 overflow-x-auto">
            <MathText text={`$$${latex}$$`} />
          </div>
        );
        i += 1;
        continue;
      }

      if (!trimmed) {
        elements.push(<div key={`sp-${i}`} className="h-2" />);
        i += 1;
        continue;
      }

      if (trimmed.startsWith('### ')) {
        elements.push(
          <h4
            key={`h4-${i}`}
            className="mt-4 mb-1.5 text-sm font-semibold text-[var(--ink)]"
          >
            {renderInlineFormatting(trimmed.slice(4))}
          </h4>
        );
        i += 1;
        continue;
      }

      if (trimmed.startsWith('## ') || trimmed.startsWith('# ')) {
        const title = trimmed.replace(/^#+\s+/, '');
        elements.push(
          <h3
            key={`h3-${i}`}
            className="mt-5 mb-2 pb-1 border-b border-[var(--border)] text-base font-bold text-[var(--ink)]"
          >
            {renderInlineFormatting(title)}
          </h3>
        );
        i += 1;
        continue;
      }

      if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
        elements.push(
          <div key={`li-${i}`} className="flex items-start gap-2.5 my-1 pl-1">
            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0" />
            <div className="text-[15px] leading-relaxed text-[var(--ink)] flex-1 min-w-0">
              {renderInlineFormatting(trimmed.slice(2))}
            </div>
          </div>
        );
        i += 1;
        continue;
      }

      elements.push(
        <p key={`p-${i}`} className="my-1.5 text-[15px] leading-relaxed text-[var(--ink)]">
          {renderInlineFormatting(trimmed)}
        </p>
      );
      i += 1;
    }

    return elements;
  }, [content]);

  return <div className="space-y-0.5">{blocks}</div>;
};
