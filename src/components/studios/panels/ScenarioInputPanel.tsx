interface ScenarioPreset {
  id: string
  label: string
  description: string
}

export interface ScenarioInputPanelProps {
  title: string
  presetLabel?: string
  inputLabel: string
  inputPlaceholder: string
  presets: ScenarioPreset[]
  selectedPresetId: string
  selectedDescription?: string
  inputValue: string
  inputError?: string | null
  onSelectPreset: (presetId: string) => void
  onInputChange: (value: string) => void
  onApply: () => void
  applyLabel?: string
}

export function ScenarioInputPanel({
  title,
  presetLabel = 'Examples',
  inputLabel,
  inputPlaceholder,
  presets,
  selectedPresetId,
  selectedDescription,
  inputValue,
  inputError,
  onSelectPreset,
  onInputChange,
  onApply,
  applyLabel = 'Run',
}: ScenarioInputPanelProps) {
  return (
    <section className="panel studio__scenario">
      <div className="panel__header">
        <div>
          <p className="panel__eyebrow">{presetLabel}</p>
          <h3>{title}</h3>
        </div>
        <span className="status-pill">{presets.length} presets</span>
      </div>

      <div className="preset-row">
        {presets.map((preset) => (
          <button
            className={
              selectedPresetId === preset.id ? 'preset-chip preset-chip--active' : 'preset-chip'
            }
            key={preset.id}
            onClick={() => onSelectPreset(preset.id)}
            type="button"
          >
            {preset.label}
          </button>
        ))}
      </div>

      {selectedDescription ? <p className="helper-text">{selectedDescription}</p> : null}

      <div className="input-row">
        <label className="field">
          <span>{inputLabel}</span>
          <input
            className="input"
            onChange={(event) => onInputChange(event.target.value)}
            placeholder={inputPlaceholder}
            value={inputValue}
          />
        </label>
        <div className="input-row__actions">
          <button className="button" onClick={onApply} type="button">
            {applyLabel}
          </button>
        </div>
      </div>

      {inputError ? <p className="alert">{inputError}</p> : null}
    </section>
  )
}
