'use client';

import { useState, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { cleanText, type CleanOptions } from '@/lib/textCleaner';
import * as transform from '@/lib/textTransform';
import * as extract from '@/lib/textExtract';
import * as encode from '@/lib/textEncode';
import { Copy, RotateCcw, Sparkles, Check, Play } from 'lucide-react';
import { TextStats } from './TextStats';
import { ToolTabs, type ToolTab } from './ToolTabs';
import { CaseConverter } from './CaseConverter';
import { FindReplace } from './FindReplace';
import { PresetManager } from './PresetManager';

export function TextCleaner() {
  const t = useTranslations();
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<ToolTab>('basic');
  
  const [options, setOptions] = useState<CleanOptions>({
    removeExtraSpaces: true,
    removeHtmlTags: true,
    removeLineBreaks: false,
  });

  const displayText = useMemo(() => {
    return outputText || inputText;
  }, [outputText, inputText]);

  const handleApply = (result: string) => {
    setOutputText(result);
  };

  const handleClean = () => {
    const cleaned = cleanText(inputText, options);
    setOutputText(cleaned);
  };

  const handleCopy = async () => {
    const textToCopy = outputText || inputText;
    if (textToCopy) {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleReset = () => {
    setInputText('');
    setOutputText('');
  };

  const toggleOption = (key: keyof CleanOptions) => {
    setOptions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleLoadPreset = (presetOptions: Record<string, any>) => {
    if (presetOptions.cleanOptions) {
      setOptions(presetOptions.cleanOptions);
    }
    if (presetOptions.activeTab) {
      setActiveTab(presetOptions.activeTab);
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'basic':
        return (
          <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              {t('options.title')}
            </h2>
            <div className="flex flex-wrap gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={options.removeExtraSpaces}
                  onChange={() => toggleOption('removeExtraSpaces')}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {t('options.removeExtraSpaces')}
                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={options.removeHtmlTags}
                  onChange={() => toggleOption('removeHtmlTags')}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {t('options.removeHtmlTags')}
                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={options.removeLineBreaks}
                  onChange={() => toggleOption('removeLineBreaks')}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {t('options.removeLineBreaks')}
                </span>
              </label>
            </div>
            <button
              onClick={handleClean}
              disabled={!inputText}
              className="mt-4 flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Sparkles className="h-4 w-4" />
              {t('buttons.clean')}
            </button>
          </div>
        );

      case 'case':
        return (
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              {t('case.title')}
            </h2>
            <CaseConverter text={inputText} onApply={handleApply} />
          </div>
        );

      case 'advanced':
        return (
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              {t('advanced.title')}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              <ActionButton
                label={t('advanced.removeDuplicateLines')}
                onClick={() => handleApply(transform.removeDuplicateLines(inputText))}
                disabled={!inputText}
              />
              <ActionButton
                label={t('advanced.removeDuplicateWords')}
                onClick={() => handleApply(transform.removeConsecutiveDuplicateWords(inputText))}
                disabled={!inputText}
              />
              <ActionButton
                label={t('advanced.removeEmptyLines')}
                onClick={() => handleApply(transform.removeEmptyLines(inputText))}
                disabled={!inputText}
              />
              <ActionButton
                label={t('advanced.removeSpecialChars')}
                onClick={() => handleApply(transform.removeSpecialCharacters(inputText))}
                disabled={!inputText}
              />
              <ActionButton
                label={t('advanced.removeEmojis')}
                onClick={() => handleApply(transform.removeEmojis(inputText))}
                disabled={!inputText}
              />
              <ActionButton
                label={t('advanced.removePunctuation')}
                onClick={() => handleApply(transform.removePunctuation(inputText))}
                disabled={!inputText}
              />
              <ActionButton
                label={t('advanced.reverseText')}
                onClick={() => handleApply(transform.reverseText(inputText))}
                disabled={!inputText}
              />
              <ActionButton
                label={t('advanced.reverseLines')}
                onClick={() => handleApply(transform.reverseLines(inputText))}
                disabled={!inputText}
              />
              <ActionButton
                label={t('advanced.sortAZ')}
                onClick={() => handleApply(transform.sortLines(inputText, false))}
                disabled={!inputText}
              />
              <ActionButton
                label={t('advanced.sortZA')}
                onClick={() => handleApply(transform.sortLines(inputText, true))}
                disabled={!inputText}
              />
              <ActionButton
                label={t('advanced.shuffle')}
                onClick={() => handleApply(transform.shuffleLines(inputText))}
                disabled={!inputText}
              />
              <ActionButton
                label={t('advanced.removeMarkdown')}
                onClick={() => handleApply(transform.removeMarkdown(inputText))}
                disabled={!inputText}
              />
            </div>
          </div>
        );

      case 'extract':
        return (
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              {t('extract.title')}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              <ActionButton
                label={t('extract.emails')}
                onClick={() => handleApply(extract.formatExtractedItems(extract.extractEmails(inputText)))}
                disabled={!inputText}
              />
              <ActionButton
                label={t('extract.urls')}
                onClick={() => handleApply(extract.formatExtractedItems(extract.extractURLs(inputText)))}
                disabled={!inputText}
              />
              <ActionButton
                label={t('extract.phones')}
                onClick={() => handleApply(extract.formatExtractedItems(extract.extractPhoneNumbers(inputText)))}
                disabled={!inputText}
              />
              <ActionButton
                label={t('extract.numbers')}
                onClick={() => handleApply(extract.formatExtractedItems(extract.extractNumbersOnly(inputText)))}
                disabled={!inputText}
              />
              <ActionButton
                label={t('extract.hashtags')}
                onClick={() => handleApply(extract.formatExtractedItems(extract.extractHashtags(inputText)))}
                disabled={!inputText}
              />
              <ActionButton
                label={t('extract.mentions')}
                onClick={() => handleApply(extract.formatExtractedItems(extract.extractMentions(inputText)))}
                disabled={!inputText}
              />
            </div>
          </div>
        );

      case 'encode':
        return (
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              {t('encode.title')}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <ActionButton
                label={t('encode.base64Encode')}
                onClick={() => {
                  try {
                    handleApply(encode.encodeBase64(inputText));
                  } catch (error) {
                    alert('Encoding failed');
                  }
                }}
                disabled={!inputText}
              />
              <ActionButton
                label={t('encode.base64Decode')}
                onClick={() => {
                  try {
                    handleApply(encode.decodeBase64(inputText));
                  } catch (error) {
                    alert('Decoding failed');
                  }
                }}
                disabled={!inputText}
              />
              <ActionButton
                label={t('encode.urlEncode')}
                onClick={() => handleApply(encode.encodeURL(inputText))}
                disabled={!inputText}
              />
              <ActionButton
                label={t('encode.urlDecode')}
                onClick={() => handleApply(encode.decodeURL(inputText))}
                disabled={!inputText}
              />
              <ActionButton
                label={t('encode.htmlEncode')}
                onClick={() => handleApply(encode.encodeHTMLEntities(inputText))}
                disabled={!inputText}
              />
              <ActionButton
                label={t('encode.htmlDecode')}
                onClick={() => handleApply(encode.decodeHTMLEntities(inputText))}
                disabled={!inputText}
              />
              <ActionButton
                label={t('encode.unicodeEncode')}
                onClick={() => handleApply(encode.encodeUnicode(inputText))}
                disabled={!inputText}
              />
              <ActionButton
                label={t('encode.unicodeDecode')}
                onClick={() => handleApply(encode.decodeUnicode(inputText))}
                disabled={!inputText}
              />
            </div>
          </div>
        );

      case 'find':
        return (
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              {t('findReplace.title')}
            </h2>
            <FindReplace text={inputText} onApply={handleApply} />
          </div>
        );

      case 'presets':
        return (
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              {t('presets.title')}
            </h2>
            <PresetManager
              currentOptions={{ cleanOptions: options, activeTab }}
              onLoadPreset={handleLoadPreset}
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Tool Tabs */}
      <ToolTabs activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Tab Content */}
      {renderTabContent()}

      {/* Text Areas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {t('input.label')}
          </label>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={t('input.placeholder')}
            className="w-full h-[400px] px-4 py-3 text-gray-900 dark:text-white bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono text-sm"
          />
        </div>

        {/* Output */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {t('output.label')}
          </label>
          <textarea
            value={outputText}
            onChange={(e) => setOutputText(e.target.value)}
            placeholder={t('output.placeholder')}
            className="w-full h-[400px] px-4 py-3 text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono text-sm"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={handleCopy}
          disabled={!displayText}
          className="flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-medium rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" />
              {t('buttons.copied')}
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              {t('buttons.copy')}
            </>
          )}
        </button>
        <button
          onClick={handleReset}
          className="flex items-center gap-2 px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white font-medium rounded-lg transition-all"
        >
          <RotateCcw className="h-4 w-4" />
          {t('buttons.reset')}
        </button>
      </div>

      {/* Text Statistics */}
      <TextStats text={displayText} />
    </div>
  );
}

// Helper component for action buttons
function ActionButton({
  label,
  onClick,
  disabled,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="flex items-center justify-center gap-2 p-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg hover:border-blue-500 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium text-gray-700 dark:text-gray-300"
    >
      <Play className="h-3 w-3" />
      {label}
    </button>
  );
}
