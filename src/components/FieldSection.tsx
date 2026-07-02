import React from 'react';
import { Plus, Star, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { DateInput } from './DateInput';
import { AutocompleteInput } from './AutocompleteInput';

export interface FieldSectionProps {
  key?: React.Key;
  icon: React.ReactNode;
  title: string;
  fieldKey: string;
  data: any;
  isEditing: boolean;
  onUpdate: (k: string, i: number, f: string, v: string) => void;
  onAdd: (k: string) => void;
  onRemove: (k: string, i: number) => void;
  single?: boolean;
  isDate?: boolean;
  hasType?: boolean;
  hasPref?: boolean;
  isAddress?: boolean;
  selectOptions?: string[] | { label: string; value: string }[] | null;
  addLabel?: string;
  autocompleteOptions?: string[] | null;
  className?: string;
  isGrid?: boolean;
}

export function FieldSection({ 
  icon, 
  title, 
  fieldKey, 
  data, 
  isEditing, 
  onUpdate, 
  onAdd, 
  onRemove, 
  single = false, 
  isDate = false, 
  hasType = false, 
  hasPref = false, 
  isAddress = false, 
  selectOptions = null, 
  addLabel, 
  autocompleteOptions = null, 
  className, 
  isGrid = false
}: FieldSectionProps) {
  const items = data?.[fieldKey] || [];

  const COMMON_TYPES: Record<string, string[]> = {
    tel: ['home', 'work', 'cell', 'fax', 'pager', 'video', 'text', 'voice'],
    email: ['home', 'work'],
    adr: ['home', 'work'],
    impp: ['home', 'work'],
    url: ['home', 'work'],
    related: ['child', 'parent', 'sibling', 'spouse', 'kin', 'muse', 'crush', 'date', 'sweetheart', 'me', 'agent', 'emergency']
  };

  const getAddressPart = (itemValue: any, index: number) => {
    if (Array.isArray(itemValue)) return itemValue[index] || '';
    if (typeof itemValue === 'string') return itemValue.split(';')[index] || '';
    return '';
  };
  
  const updateAddressPart = (itemValue: any, index: number, newValue: string) => {
    let parts: string[] = [];
    if (Array.isArray(itemValue)) {
       parts = [...itemValue];
    } else if (typeof itemValue === 'string') {
       parts = itemValue.split(';');
    }
    while(parts.length < 7) parts.push('');
    parts[index] = newValue;
    return parts;
  };

  const types = COMMON_TYPES[fieldKey] || [];

  if (!isEditing && items.length === 0) return null;

  return (
    <div className={cn("mb-8 min-w-0", className)}>
      <div className="flex items-center space-x-2 mb-4 px-3 py-1.5 bg-tardis/5 dark:bg-tardis/20 rounded-lg border-l-4 border-tardis">
        {icon}
        <h3 className="text-sm font-bold text-tardis">{title}</h3>
      </div>
      
      <div className="pl-3">
        <div className={cn(isGrid && isEditing ? "grid grid-cols-1 sm:grid-cols-2 gap-3" : "space-y-3")}>
          {items.map((item: any, idx: number) => (
            <div key={idx} className="flex flex-col space-y-2 min-w-0 border-b border-tardis/10 pb-3 last:border-0 last:pb-0">
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-3 w-full min-w-0">
              {isEditing ? (
                <>
                  <div className="flex-1 w-full min-w-0 sm:min-w-[250px]">
                    {selectOptions ? (
                      <select
                        value={(() => {
                          const currentVal = item.value || '';
                          const matchedOpt = selectOptions.find(opt => {
                            const v = typeof opt === 'string' ? opt : opt.value;
                            return v.toLowerCase() === currentVal.toLowerCase();
                          });
                          return matchedOpt ? (typeof matchedOpt === 'string' ? matchedOpt : matchedOpt.value) : '';
                        })()}
                        onChange={(e) => onUpdate(fieldKey, idx, 'value', e.target.value)}
                        className="w-full px-3 py-2 bg-[var(--bg-color)] border border-[var(--border-color)] rounded-md focus:outline-none focus:ring-2 focus:ring-tardis"
                      >
                        <option value="">Not specified</option>
                        {selectOptions.map(opt => {
                          const val = typeof opt === 'string' ? opt : opt.value;
                          const label = typeof opt === 'string' ? opt.charAt(0).toUpperCase() + opt.slice(1) : opt.label;
                          return <option key={val} value={val}>{label}</option>;
                        })}
                      </select>
                    ) : isAddress ? (
                      <div className="flex flex-col space-y-2 w-full">
                        <input 
                          type="text" 
                          placeholder="Address"
                          value={getAddressPart(item.value, 2)} 
                          onChange={(e) => {
                            onUpdate(fieldKey, idx, 'value', updateAddressPart(item.value, 2, e.target.value) as any);
                          }}
                          className="w-full px-3 py-2 bg-[var(--bg-color)] border border-[var(--border-color)] rounded-md focus:outline-none focus:ring-2 focus:ring-tardis"
                        />
                        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                          <input 
                            type="text" 
                            placeholder="City"
                            value={getAddressPart(item.value, 3)} 
                            onChange={(e) => {
                              onUpdate(fieldKey, idx, 'value', updateAddressPart(item.value, 3, e.target.value) as any);
                            }}
                            className="w-full sm:flex-1 px-3 py-2 bg-[var(--bg-color)] border border-[var(--border-color)] rounded-md focus:outline-none focus:ring-2 focus:ring-tardis"
                          />
                          <input 
                            type="text" 
                            placeholder="Region"
                            value={getAddressPart(item.value, 4)} 
                            onChange={(e) => {
                              onUpdate(fieldKey, idx, 'value', updateAddressPart(item.value, 4, e.target.value) as any);
                            }}
                            className="w-full sm:flex-1 px-3 py-2 bg-[var(--bg-color)] border border-[var(--border-color)] rounded-md focus:outline-none focus:ring-2 focus:ring-tardis"
                          />
                        </div>
                        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                          <input 
                            type="text" 
                            placeholder="ZIP"
                            value={getAddressPart(item.value, 5)} 
                            onChange={(e) => {
                              onUpdate(fieldKey, idx, 'value', updateAddressPart(item.value, 5, e.target.value) as any);
                            }}
                            className="w-full sm:w-1/3 px-3 py-2 bg-[var(--bg-color)] border border-[var(--border-color)] rounded-md focus:outline-none focus:ring-2 focus:ring-tardis"
                          />
                          <input 
                            type="text" 
                            placeholder="Country"
                            value={getAddressPart(item.value, 6)} 
                            onChange={(e) => {
                              onUpdate(fieldKey, idx, 'value', updateAddressPart(item.value, 6, e.target.value) as any);
                            }}
                            className="w-full sm:flex-1 px-3 py-2 bg-[var(--bg-color)] border border-[var(--border-color)] rounded-md focus:outline-none focus:ring-2 focus:ring-tardis"
                          />
                        </div>
                      </div>
                    ) : autocompleteOptions ? (
                      <div className="w-full">
                        <AutocompleteInput 
                          value={item.value || ''}
                          onChange={(v) => onUpdate(fieldKey, idx, 'value', v)}
                          options={autocompleteOptions}
                        />
                      </div>
                    ) : isDate && (typeof item.params?.value === 'string' ? item.params.value.toLowerCase() !== 'text' : !(Array.isArray(item.params?.value) && item.params.value.some((x: string) => x.toLowerCase() === 'text'))) ? (
                      <div className="w-full">
                        <DateInput 
                          value={item.value || ''}
                          onChange={(v) => onUpdate(fieldKey, idx, 'value', v)}
                        />
                      </div>
                    ) : (
                      <input 
                        type="text" 
                        value={item.value || ''} 
                        onChange={(e) => onUpdate(fieldKey, idx, 'value', e.target.value)}
                        className="w-full px-3 py-2 bg-[var(--bg-color)] border border-[var(--border-color)] rounded-md focus:outline-none focus:ring-2 focus:ring-tardis"
                      />
                    )}
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-between sm:justify-start mt-1 sm:mt-0">
                    <div className="flex flex-wrap items-center gap-2 flex-1 sm:flex-none">
                      {hasPref && (
                        <div className="flex items-center space-x-1 pl-1">
                          <Star 
                            className={cn("w-5 h-5 cursor-pointer transition-colors shrink-0", item.pref ? "text-yellow-500 fill-yellow-500" : "text-gray-300 hover:text-yellow-400")} 
                            onClick={() => onUpdate(fieldKey, idx, 'pref', item.pref ? '' : '1')}
                            title="Mark as Preferred"
                          />
                          {item.pref && (
                            <input
                              type="number"
                              min="1"
                              max="100"
                              value={item.pref}
                              onChange={(e) => onUpdate(fieldKey, idx, 'pref', e.target.value)}
                              className="w-12 px-1 py-1 text-xs text-center bg-[var(--bg-color)] border border-[var(--border-color)] rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
                              title="Preference (1 = highest)"
                            />
                          )}
                        </div>
                      )}
                      {hasType && (
                        <div className="flex flex-wrap items-center gap-2">
                          <select
                            value={types.includes(item.type?.toLowerCase()) ? item.type?.toLowerCase() : (item.type ? 'other' : '')}
                            onChange={(e) => {
                              const val = e.target.value;
                              if (val === 'other') {
                                onUpdate(fieldKey, idx, 'type', 'custom');
                              } else {
                                onUpdate(fieldKey, idx, 'type', val);
                              }
                            }}
                            className="px-2 py-2 bg-[var(--bg-color)] border border-[var(--border-color)] rounded-md focus:outline-none focus:ring-2 focus:ring-tardis text-sm min-w-[90px] flex-1 sm:flex-none"
                          >
                            <option value="">No type</option>
                            {types.map(t => <option key={t} value={t}>{t.toUpperCase()}</option>)}
                            <option value="other">Other...</option>
                          </select>
                          
                          {(item.type && !types.includes(item.type?.toLowerCase())) && (
                            <input 
                              type="text"
                              placeholder="Custom type"
                              value={item.type === 'custom' ? '' : item.type}
                              onChange={(e) => onUpdate(fieldKey, idx, 'type', e.target.value)}
                              className="flex-1 w-full sm:w-32 px-2 py-2 bg-[var(--bg-color)] border border-[var(--border-color)] rounded-md focus:outline-none focus:ring-2 focus:ring-tardis text-sm"
                              autoFocus={item.type === 'custom'}
                            />
                          )}
                        </div>
                      )}
                    </div>
                    {!single && (
                      <button 
                        onClick={() => onRemove(fieldKey, idx)}
                        className="p-2 text-red-500 hover:bg-red-100 rounded-md transition-colors shrink-0"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                </>
              ) : (
                <div className="py-1 flex flex-wrap items-center gap-2 max-w-full">
                  <span className="font-medium break-all sm:break-words max-w-full">
                    {fieldKey === 'gender' 
                      ? (typeof item.value === 'string' && item.value.toUpperCase() === 'M' ? 'Male' : typeof item.value === 'string' && item.value.toUpperCase() === 'F' ? 'Female' : item.value)
                      : isAddress 
                        ? (Array.isArray(item.value) ? item.value : (item.value || '').split(';')).slice(2).filter(Boolean).join(', ')
                        : isDate && (typeof item.params?.value === 'string' ? item.params.value.toLowerCase() !== 'text' : !(Array.isArray(item.params?.value) && item.params.value.some((x: string) => x.toLowerCase() === 'text')))
                          ? (() => {
                              const v = item.value || '';
                              const d = typeof v === 'string' ? v.replace('T', '') : '';
                              if (/^\d{8}$/.test(d)) return `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}`;
                              if (/^--\d{4}$/.test(d)) return `--${d.slice(2, 4)}-${d.slice(4, 6)}`;
                              return d; 
                            })()
                          : Array.isArray(item.value) ? item.value.join(' ') : item.value}
                  </span>
                  {item.pref && (
                    <span 
                      className="flex items-center text-xs px-2 py-0.5 bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300 rounded-full font-bold ml-2"
                      title={`Preference Level: ${item.pref}`}
                    >
                      <Star className="w-3 h-3 mr-1 fill-current" />
                      PREF{item.pref !== '1' ? ` ${item.pref}` : ''}
                    </span>
                  )}
                  {item.type && (
                    <span className="text-xs px-2 py-0.5 bg-tardis/10 text-tardis rounded-full uppercase font-bold">
                      {item.type}
                    </span>
                  )}
                </div>
              )}
              </div>
            </div>
          ))}
        </div>
        
        {isEditing && (!single || items.length === 0) && (
          <button 
            onClick={() => onAdd(fieldKey)}
            className="flex items-center space-x-1 text-sm text-tardis hover:text-tardis-light font-medium mt-3"
          >
            <Plus className="w-4 h-4" />
            <span>{addLabel || `Add ${title}`}</span>
          </button>
        )}
      </div>
    </div>
  );
}
