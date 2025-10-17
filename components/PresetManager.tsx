'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import {
  getPresets,
  savePreset,
  deletePreset,
  type Preset,
} from '@/lib/presets';
import { Save, Trash2, Download, Upload, Plus } from 'lucide-react';

interface PresetManagerProps {
  currentOptions: Record<string, any>;
  onLoadPreset: (options: Record<string, any>) => void;
}

export function PresetManager({
  currentOptions,
  onLoadPreset,
}: PresetManagerProps) {
  const t = useTranslations('presets');
  const [presets, setPresets] = useState<Preset[]>([]);
  const [presetName, setPresetName] = useState('');
  const [presetDescription, setPresetDescription] = useState('');
  const [showSaveForm, setShowSaveForm] = useState(false);

  useEffect(() => {
    loadPresets();
  }, []);

  const loadPresets = () => {
    setPresets(getPresets());
  };

  const handleSave = () => {
    if (!presetName.trim()) return;

    try {
      savePreset({
        name: presetName,
        description: presetDescription,
        options: currentOptions,
      });
      setPresetName('');
      setPresetDescription('');
      setShowSaveForm(false);
      loadPresets();
    } catch (error) {
      console.error('Failed to save preset:', error);
    }
  };

  const handleDelete = (id: string) => {
    if (confirm(t('confirmDelete'))) {
      deletePreset(id);
      loadPresets();
    }
  };

  const handleLoad = (preset: Preset) => {
    onLoadPreset(preset.options);
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(presets, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'text-cleaner-presets.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target?.result as string);
        localStorage.setItem('text-cleaner-presets', JSON.stringify(imported));
        loadPresets();
      } catch (error) {
        console.error('Failed to import presets:', error);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        <button
          onClick={() => setShowSaveForm(!showSaveForm)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition-colors"
        >
          <Plus className="h-4 w-4" />
          {t('saveNew')}
        </button>
        <button
          onClick={handleExport}
          disabled={presets.length === 0}
          className="flex items-center gap-2 px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Download className="h-4 w-4" />
          {t('export')}
        </button>
        <label className="flex items-center gap-2 px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white font-medium rounded-lg transition-colors cursor-pointer">
          <Upload className="h-4 w-4" />
          {t('import')}
          <input
            type="file"
            accept=".json"
            onChange={handleImport}
            className="hidden"
          />
        </label>
      </div>

      {showSaveForm && (
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-4 space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {t('nameLabel')}
            </label>
            <input
              type="text"
              value={presetName}
              onChange={(e) => setPresetName(e.target.value)}
              placeholder={t('namePlaceholder')}
              className="w-full px-4 py-2 border border-gray-200 dark:border-gray-800 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {t('descriptionLabel')}
            </label>
            <input
              type="text"
              value={presetDescription}
              onChange={(e) => setPresetDescription(e.target.value)}
              placeholder={t('descriptionPlaceholder')}
              className="w-full px-4 py-2 border border-gray-200 dark:border-gray-800 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button
            onClick={handleSave}
            disabled={!presetName.trim()}
            className="w-full px-4 py-2 bg-green-500 hover:bg-green-600 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="h-4 w-4 inline mr-2" />
            {t('save')}
          </button>
        </div>
      )}

      {presets.length === 0 ? (
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          {t('noPresets')}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {presets.map((preset) => (
            <div
              key={preset.id}
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-4 hover:border-blue-500 transition-colors"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">
                    {preset.name}
                  </h4>
                  {preset.description && (
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      {preset.description}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => handleDelete(preset.id)}
                  className="text-red-500 hover:text-red-600 p-1"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <button
                onClick={() => handleLoad(preset)}
                className="w-full px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-lg transition-colors"
              >
                {t('load')}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

