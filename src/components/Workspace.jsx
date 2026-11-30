import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { InputPanel } from './InputPanel';
import { OutputPanel } from './OutputPanel';
import { Controls } from './Controls';

const EXAMPLE_TEXT = `   Hello   World!

This   text   has   extra    spaces.


It also has    empty lines above.

   And some lines have leading/trailing spaces.

SOME TEXT IS IN ALL CAPS
some text is in all lowercase
some Text has Mixed Case   `;

export const Workspace = () => {
  const [text, setText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [options, setOptions] = useState({
    trimLines: true,
    removeExtraSpaces: true,
    removeEmptyLines: false,
    removeLineBreaks: false,
    caseTransform: 'none',
  });

  const updateOption = (key, value) => {
    setOptions(prev => ({ ...prev, [key]: value }));
  };

  const cleanText = useCallback((input) => {
    if (!input) return '';

    let result = input;

    if (options.trimLines) {
      result = result.split('\n').map(line => line.trim()).join('\n');
    }

    if (options.removeExtraSpaces) {
      result = result.replace(/[ \t]+/g, ' ');
    }

    if (options.removeEmptyLines) {
      result = result.split('\n').filter(line => line.trim() !== '').join('\n');
    }

    if (options.removeLineBreaks) {
      result = result.replace(/\n+/g, ' ').trim();
    }

    switch (options.caseTransform) {
      case 'lower':
        result = result.toLowerCase();
        break;
      case 'upper':
        result = result.toUpperCase();
        break;
      case 'title':
        result = result.replace(/\w\S*/g, (txt) =>
          txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
        );
        break;
      case 'sentence':
        result = result.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase());
        break;
      default:
        break;
    }

    return result;
  }, [options]);

  const cleanedText = useMemo(() => cleanText(text), [text, cleanText]);

  // Trigger processing animation
  useEffect(() => {
    if (text) {
      setIsProcessing(true);
      const timer = setTimeout(() => setIsProcessing(false), 600);
      return () => clearTimeout(timer);
    }
  }, [text, options]);

  const inputStats = useMemo(() => ({
    characters: text.length,
    words: text.trim() ? text.trim().split(/\s+/).length : 0,
    lines: text ? text.split('\n').length : 0,
  }), [text]);

  const outputStats = useMemo(() => ({
    characters: cleanedText.length,
    words: cleanedText.trim() ? cleanedText.trim().split(/\s+/).length : 0,
    lines: cleanedText ? cleanedText.split('\n').length : 0,
  }), [cleanedText]);

  const handleClear = () => {
    setText('');
  };

  const handleLoadExample = () => {
    setText(EXAMPLE_TEXT);
  };

  return (
    <main className="workspace">
      <div className="workspace-editors">
        <InputPanel 
          text={text} 
          setText={setText} 
          stats={inputStats} 
          onClear={handleClear} 
          onLoadExample={handleLoadExample} 
        />
        
        <div className="visual-connector">
          <div className="connector-track">
            <div className={`connector-beam ${isProcessing ? 'fire' : ''}`}></div>
          </div>
          <div className={`connector-node ${isProcessing ? 'pulse' : ''}`}>✦</div>
          <div className="connector-track">
            <div className={`connector-beam delay-1 ${isProcessing ? 'fire' : ''}`}></div>
          </div>
        </div>
        
        <OutputPanel 
          text={cleanedText} 
          stats={outputStats}
          originalStats={inputStats}
          isProcessing={isProcessing}
        />
      </div>

      <div className="workspace-controls-wrapper">
        <Controls 
          options={options} 
          updateOption={updateOption} 
          setOptions={setOptions} 
        />
      </div>
    </main>
  );
};
