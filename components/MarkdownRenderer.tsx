import React from 'react';
import ReactMarkdown from 'react-markdown';

interface MarkdownRendererProps {
  content: string;
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  return (
    <div className="prose prose-slate max-w-none prose-headings:text-indigo-900 prose-headings:font-bold prose-a:text-indigo-600 hover:prose-a:text-indigo-500 prose-strong:text-slate-900">
      <ReactMarkdown
        components={{
          h1: ({node, ...props}) => <h1 className="text-3xl border-b pb-2 border-slate-200 mb-6 mt-8" {...props} />,
          h2: ({node, ...props}) => <h2 className="text-2xl bg-slate-100 p-2 rounded-md border-l-4 border-indigo-500 mt-8 mb-4" {...props} />,
          h3: ({node, ...props}) => <h3 className="text-xl text-indigo-800 mt-6 mb-3" {...props} />,
          ul: ({node, ...props}) => <ul className="list-disc list-outside ml-6 space-y-1 mb-4" {...props} />,
          li: ({node, ...props}) => <li className="text-slate-700" {...props} />,
          p: ({node, ...props}) => <p className="text-slate-700 leading-7 mb-4 text-justify" {...props} />,
          strong: ({node, ...props}) => <strong className="font-semibold text-indigo-900" {...props} />,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};