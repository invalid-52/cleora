import React from 'react';
import { TrashIcon, SparklesIcon } from './Icons';
import { formatNumber } from '../utils';

export const InputPanel = ({ text, setText, stats, onClear, onLoadExample }) => {
  const hasContent = text.length > 0;

  return (
    <div className="panel input-panel">
      <div className="panel-header">
        <div className="panel-title">
          <span className="label-text">INPUT</span>
        </div>
        <div className="panel-actions">
          <button 
            className="btn-ghost btn-icon" 
            onClick={onLoadExample}
            aria-label="Load example text"
            title="Load Example"
          >
            <SparklesIcon />
            <span>Example</span>
          </button>
          {hasContent && (
            <button 
              className="btn-ghost btn-icon fade-in" 
              onClick={onClear}
              aria-label="Clear all"
              title="Clear"
            >
              <TrashIcon />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>
      
      <div className="panel-body">
        {!hasContent && (
          <div className="empty-state">
            <div className="empty-state-content">
              <h3>Start with your text</h3>
              <p>Paste anything here and CLEORA will clean it instantly.</p>
            </div>
          </div>
        )}
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder=""
          spellCheck={false}
          aria-label="Input text"
          className={!hasContent ? 'bg-transparent' : ''}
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
      </div>
    </div>
  );
};
