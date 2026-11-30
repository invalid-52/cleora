import React, { useState, useEffect } from 'react';
import { CopyIcon, CheckIcon } from './Icons';
import { formatNumber } from '../utils';

export const OutputPanel = ({ text, stats, originalStats, isProcessing }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const hasContent = text.length > 0;
  
  // Calculate reduction
  const charsReduced = originalStats.characters - stats.characters;
  const showReduction = hasContent && charsReduced > 0;

  return (
    <div className={`panel output-panel ${isProcessing ? 'processing-glow' : ''}`}>
      <div className="panel-header">
        <div className="panel-title">
          <span className="label-text">CLEANED OUTPUT</span>
          {hasContent && (
            <span className="status-dot"></span>
          )}
        </div>
        <div className="panel-actions">
          <button
            className={`btn-primary ${copied ? 'copied' : ''} ${!hasContent ? 'hidden' : 'fade-in'}`}
            onClick={handleCopy}
            disabled={!hasContent}
            aria-label="Copy cleaned text"
          >
            {copied ? (
              <>
                <CheckIcon className="icon-sm" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <CopyIcon className="icon-sm" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>
      
      <div className="panel-body relative">
        {!hasContent && (
          <div className="empty-state">
            <div className="empty-state-content">
              <h3>Your polished text appears here</h3>
              <p>Cleaned output will update as you edit.</p>
            </div>
          </div>
        )}
        <div className={`sweep-overlay ${isProcessing ? 'active' : ''}`}></div>
        <textarea
          value={text}
          readOnly
          placeholder=""
          aria-label="Output text"
          className={!hasContent ? 'opacity-0' : ''}
        />
      </div>

      <div className="panel-footer">
        <div className="stats-pills">
          <div className="stat-item">
            <strong>{formatNumber(stats.characters)}</strong>
            <span>Characters</span>
          </div>
          <div className="stat-separator"></div>
          <div className="stat-item">
            <strong>{formatNumber(stats.words)}</strong>
            <span>Words</span>
          </div>
          <div className="stat-separator"></div>
          <div className="stat-item">
            <strong>{formatNumber(stats.lines)}</strong>
            <span>Lines</span>
          </div>
        </div>
        
        {showReduction && (
          <div className="reduction-summary fade-in">
            <span>Saved</span>
            <strong className="success-text">{charsReduced}</strong>
            <span>chars</span>
          </div>
        )}
      </div>
    </div>
  );
};
