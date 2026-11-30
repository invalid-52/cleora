import React from 'react';
import { SparklesIcon } from './Icons';

export const Controls = ({ options, updateOption, setOptions }) => {
  const PRESETS = {
    clean_all: {
      trimLines: true,
      removeExtraSpaces: true,
      removeEmptyLines: true,
      removeLineBreaks: true,
      caseTransform: 'none',
    },
    professional: {
      trimLines: true,
      removeExtraSpaces: true,
      removeEmptyLines: true,
      removeLineBreaks: false,
      caseTransform: 'sentence',
    },
    paragraph: {
      trimLines: true,
      removeExtraSpaces: true,
      removeEmptyLines: false,
      removeLineBreaks: true,
      caseTransform: 'none',
    },
    minimal: {
      trimLines: true,
      removeExtraSpaces: false,
      removeEmptyLines: false,
      removeLineBreaks: false,
      caseTransform: 'none',
    }
  };

  const applyPreset = (presetKey) => {
    setOptions(PRESETS[presetKey]);
  };

  const Toggle = ({ checked, onChange, label }) => (
    <label className={`premium-toggle ${checked ? 'active' : ''}`}>
      <span className="toggle-label">{label}</span>
      <div className="toggle-track">
        <div className="toggle-indicator"></div>
      </div>
      <input
        type="checkbox"
        className="sr-only"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
    </label>
  );

  return (
    <div className="controls-container">
      
      <div className="controls-section presets-section">
        <div className="section-header">
          <SparklesIcon className="icon-sm text-accent" />
          <span className="section-title">SMART PRESETS</span>
        </div>
        <div className="presets-row">
          <button className="preset-pill" onClick={() => applyPreset('clean_all')}>Clean Everything</button>
          <button className="preset-pill" onClick={() => applyPreset('professional')}>Professional</button>
          <button className="preset-pill" onClick={() => applyPreset('paragraph')}>Paragraph Mode</button>
          <button className="preset-pill" onClick={() => applyPreset('minimal')}>Minimal</button>
        </div>
      </div>

      <div className="controls-section toggles-section">
        <div className="section-header">
          <span className="section-title">CLEANING RULES</span>
        </div>
        <div className="toggles-grid">
          <Toggle
            checked={options.trimLines}
            onChange={(val) => updateOption('trimLines', val)}
            label="Trim lines"
          />
          <Toggle
            checked={options.removeExtraSpaces}
            onChange={(val) => updateOption('removeExtraSpaces', val)}
            label="Extra spaces"
          />
          <Toggle
            checked={options.removeEmptyLines}
            onChange={(val) => updateOption('removeEmptyLines', val)}
            label="Empty lines"
          />
          <Toggle
            checked={options.removeLineBreaks}
            onChange={(val) => updateOption('removeLineBreaks', val)}
            label="Line breaks"
          />
        </div>
      </div>

      <div className="controls-section case-section">
        <div className="section-header">
          <span className="section-title">CASE TRANSFORM</span>
        </div>
        <div className="segmented-control-premium">
          {[
            { value: 'none', label: 'NONE' },
            { value: 'lower', label: 'lowercase' },
            { value: 'upper', label: 'UPPERCASE' },
            { value: 'title', label: 'Title Case' },
            { value: 'sentence', label: 'Sentence case' },
          ].map((opt) => (
            <button
              key={opt.value}
              className={`segment-tab ${options.caseTransform === opt.value ? 'active' : ''}`}
              onClick={() => updateOption('caseTransform', opt.value)}
              aria-label={`Transform to ${opt.label}`}
              aria-pressed={options.caseTransform === opt.value}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

    </div>
  );
};
