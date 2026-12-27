import React from 'react';
import { Check, Plus, Search, X } from 'lucide-react';
import type { SelectOptionItem } from './selectHelpers';

export interface SelectPopoverPortalContentProps {
  popoverRef: React.RefObject<HTMLDivElement | null>;
  searchInputRef: React.RefObject<HTMLInputElement | null>;
  popoverPos: React.CSSProperties;
  optionsMaxHeight: number;
  searchable: boolean;
  searchPlaceholder: string;
  query: string;
  setQuery: (next: string) => void;
  value: string;
  filteredOptions: SelectOptionItem[];
  highlightedIndex: number;
  setHighlightedIndex: (idx: number) => void;
  onSelect: (opt: SelectOptionItem) => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  onCreateOption?: (query: string) => void;
  createOptionLabel?: (query: string) => React.ReactNode;
  onTriggerCreate?: (trimmed: string) => void;
  renderFooter?: React.ReactNode;
}

export const SelectPopoverPortalContent: React.FC<SelectPopoverPortalContentProps> = ({
  popoverRef,
  searchInputRef,
  popoverPos,
  optionsMaxHeight,
  searchable,
  searchPlaceholder,
  query,
  setQuery,
  value,
  filteredOptions,
  highlightedIndex,
  setHighlightedIndex,
  onSelect,
  onKeyDown,
  onCreateOption,
  createOptionLabel,
  onTriggerCreate,
  renderFooter,
}) => {
  const trimmedQuery = query.trim();

  return (
    <div
      ref={popoverRef}
      className="uxu-select-popover uxu-select-popover--portal"
      role="listbox"
      style={popoverPos}
      onKeyDown={onKeyDown}
    >
      {searchable && (
        <div className="uxu-select-search">
          <Search size={14} className="uxu-select-search__icon" />
          <input
            ref={searchInputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setHighlightedIndex(0);
            }}
            placeholder={searchPlaceholder}
            className="uxu-select-search__input"
          />
          {query && (
            <button
              type="button"
              className="uxu-select-search__clear"
              onClick={() => setQuery('')}
              aria-label="Aramayı temizle"
            >
              <X size={12} />
            </button>
          )}
        </div>
      )}

      <div className="uxu-select-options" style={{ maxHeight: optionsMaxHeight, overflowY: 'auto' }}>
        {filteredOptions.length === 0 ? (
          onCreateOption && trimmedQuery ? (
            <button
              type="button"
              className="uxu-select-option uxu-select-option--highlighted"
              onClick={() => onTriggerCreate?.(trimmedQuery)}
            >
              <div className="uxu-select-option__left">
                <span className="uxu-select-option__icon">
                  <Plus size={14} />
                </span>
                <span className="uxu-select-option__label">
                  {createOptionLabel ? createOptionLabel(trimmedQuery) : `"${trimmedQuery}" ekle`}
                </span>
              </div>
            </button>
          ) : (
            <div className="uxu-select-empty">Eşleşen sonuç bulunamadı.</div>
          )
        ) : (
          filteredOptions.map((opt, idx) => {
            const isSelected = opt.value === value;
            const isHighlighted = idx === highlightedIndex;
            const prevGroup = idx > 0 ? filteredOptions[idx - 1].group : undefined;
            const showGroupHeader = opt.group && opt.group !== prevGroup;

            return (
              <React.Fragment key={opt.value}>
                {showGroupHeader && <div className="uxu-select-group-header">{opt.group}</div>}
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  disabled={opt.disabled}
                  onMouseEnter={() => setHighlightedIndex(idx)}
                  onClick={() => onSelect(opt)}
                  className={[
                    'uxu-select-option',
                    isSelected ? 'uxu-select-option--selected' : '',
                    isHighlighted ? 'uxu-select-option--highlighted' : '',
                    opt.disabled ? 'uxu-select-option--disabled' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  <div className="uxu-select-option__left">
                    {opt.icon && <span className="uxu-select-option__icon">{opt.icon}</span>}
                    <div className="uxu-select-option__texts">
                      <span className="uxu-select-option__label">{opt.label}</span>
                      {opt.description && (
                        <span className="uxu-select-option__desc">{opt.description}</span>
                      )}
                    </div>
                  </div>

                  <div className="uxu-select-option__right">
                    {opt.badge && (
                      <span
                        className={`uxu-select-option__badge uxu-select-option__badge--${
                          opt.badgeTone ?? 'primary'
                        }`}
                      >
                        {opt.badge}
                      </span>
                    )}
                    {isSelected && <Check size={15} className="uxu-select-option__check" />}
                  </div>
                </button>
              </React.Fragment>
            );
          })
        )}
      </div>

      {renderFooter && <div className="uxu-select-footer">{renderFooter}</div>}
    </div>
  );
};
