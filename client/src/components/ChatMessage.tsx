import { motion } from "framer-motion";
import { Copy, ExternalLink, FileText, Check } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface LinkData {
  url?: string;
  caseNumber?: string;
  filename?: string;
  page?: string;
  displayName?: string;
}

interface ChatMessageProps {
  content: string;
  isUser: boolean;
  timestamp: string;
  links?: Record<string, LinkData[]>;
}

export function ChatMessage({ content, isUser, timestamp, links }: ChatMessageProps) {
  // Parse content to handle [source - ...] blocks manually or clean them for display
  // The backend might return raw text including source markers. 
  // We'll clean the text for the bubble and render sources separately below.
  
  // Basic logic: Remove lines starting with [source -] as we render them using the 'links' prop
  const cleanContent = content
    .split('\n')
    .filter(line => !line.trim().startsWith('[source -'))
    .join('\n')
    .trim();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={cn(
        "flex w-full mb-6",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      <div className={cn(
        "flex max-w-[85%] md:max-w-[75%] lg:max-w-[65%] gap-3",
        isUser ? "flex-row-reverse" : "flex-row"
      )}>
        {/* Avatar */}
<div className={cn(
  "w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm mt-1",
  isUser
    ? "bg-gradient-to-br from-[#d9a66a] to-[#c28a4a] text-white ring-2 ring-white/70"
    : "bg-white border border-neutral-200 text-neutral-700 shadow-md"
)}>

{isUser ? (
  <span className="text-xl leading-none select-none translate-y-[1px]">👤</span>
) : (
  <span className="text-xl leading-none select-none translate-y-[1px]">🤖</span>
)}
        </div>

        <div className="flex flex-col gap-2">
          {/* Message Bubble */}
          <div className={cn(
            "p-4 rounded-2xl shadow-sm text-sm md:text-base leading-relaxed break-words",
            isUser 
              ? "bg-gradient-to-r from-[#d4a574] to-[#b88a5c] text-white font-medium border border-[#b88a5c] rounded-tr-none shadow-md" 
              : "bg-white border border-neutral-100 text-neutral-800 rounded-tl-none shadow-md"
          )}>
            <div
  className={cn(
    "prose prose-sm max-w-none prose-p:my-1 prose-ul:my-1 prose-li:my-0",
    isUser && "prose-invert text-white"
  )}
>
  <ReactMarkdown>{cleanContent}</ReactMarkdown>
</div>

          </div>

          {/* Sources Section (Assistant Only) */}
          {!isUser && links && (Object.keys(links).length > 0) && (
            <div className="flex flex-col gap-2 mt-1">
              <span className="text-xs font-semibold text-neutral-800 uppercase tracking-wider ml-1">Sources</span>
              <div className="flex flex-wrap gap-2">
                {/* Salesforce Links */}
                {links.salesforce?.map((link, idx) => (
                  <SourceChip 
                    key={`sf-${idx}`}
                    type="salesforce"
                    label={`Case ${link.caseNumber}`}
                    copyValue={link.caseNumber}
                    url={link.url}
                  />
                ))}
                {/* PDF Links */}
{links.pdf?.map((link, idx) => {
  const fileLabel = (link.filename || link.displayName || "Document").replace(/\.pdf$/i, "");
  return (
    <SourceChip 
      key={`pdf-${idx}`}
      type="pdf"
      label={`${fileLabel}${link.page ? ` (Pg ${link.page})` : ""}`}
      copyValue={fileLabel}
      url={link.url}
    />
  );
})}
              </div>
            </div>
          )}

          {/* Timestamp */}
<span className={cn(
  "text-[11px] text-neutral-700 font-medium",
  isUser ? "text-right mr-1" : "ml-1"
)}>
            {timestamp}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

function SourceChip({ type, label, copyValue, url }: { type: 'salesforce' | 'pdf', label: string, copyValue?: string, url?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!copyValue) return;
    navigator.clipboard.writeText(copyValue.replace(/\.pdf$/i, ''));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="group flex items-center bg-white border border-border rounded-lg shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-200 overflow-hidden">
      <a 
        href={url} 
        target="_blank" 
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-neutral-800 hover:bg-neutral-50 transition-colors border-r border-border"
        title={type === 'salesforce' ? "Open Salesforce Case" : "Open PDF Document"}
      >
        {type === 'salesforce' ? (
          <ExternalLink className="w-3 h-3 text-blue-500" />
        ) : (
          <FileText className="w-3 h-3 text-red-500" />
        )}
        {label}
      </a>
      <button 
        onClick={handleCopy}
        className="p-1.5 hover:bg-neutral-100 text-muted-foreground hover:text-foreground transition-colors"
        title="Copy ID"
      >
        {copied ? (
          <Check className="w-3 h-3 text-green-500" />
        ) : (
          <Copy className="w-3 h-3" />
        )}
      </button>
    </div>
  );
}
