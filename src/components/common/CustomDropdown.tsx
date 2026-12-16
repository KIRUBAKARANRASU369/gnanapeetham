import React, {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown, Filter, Search, X } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface DropdownOption<T extends string = string> {
  value: T;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  badge?: string;
  disabled?: boolean;
  group?: string;
}

export type DropdownSize = 'xs' | 'sm' | 'md';
export type DropdownVariant = 'standard' | 'searchable' | 'filter';

interface MenuCoords {
  top: number;
  left: number;
  width: number;
  maxHeight: number;
  placement: 'bottom' | 'top';
  ready: boolean;
}

function useDropdownPosition(
  open: boolean,
  triggerRef: React.RefObject<HTMLElement | null>,
  menuRef: React.RefObject<HTMLElement | null>,
  options: {
    align?: 'left' | 'right';
    matchTriggerWidth?: boolean;
    minWidth?: number;
    maxWidth?: number;
    maxMenuHeight?: number;
  },
  depsKey: unknown
) {
  const {
    align = 'left',
    matchTriggerWidth = true,
    minWidth = 180,
    maxWidth = 360,
    maxMenuHeight = 300,
  } = options;

  const [coords, setCoords] = useState<MenuCoords>({
    top: 0,
    left: 0,
    width: minWidth,
    maxHeight: maxMenuHeight,
    placement: 'bottom',
    ready: false,
  });

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    const menu = menuRef.current;
    if (!trigger) return;

    const rect = trigger.getBoundingClientRect();
    const viewportW = window.innerWidth;
    const viewportH = window.innerHeight;
    const margin = 8;
    const gap = 6;

    const availableWidth = Math.max(140, viewportW - margin * 2);
    const desiredWidth = matchTriggerWidth
      ? Math.max(rect.width, minWidth)
      : Math.max(menu?.getBoundingClientRect().width ?? minWidth, minWidth);
    const width = Math.min(desiredWidth, Math.max(rect.width, maxWidth), availableWidth);

    const spaceBelow = viewportH - rect.bottom - margin - gap;
    const spaceAbove = rect.top - margin - gap;
    const measuredHeight = menu?.scrollHeight ?? maxMenuHeight;
    const desiredHeight = Math.min(measuredHeight, maxMenuHeight);

    const placeTop = spaceBelow < Math.min(desiredHeight, 180) && spaceAbove > spaceBelow;
    const placement: 'bottom' | 'top' = placeTop ? 'top' : 'bottom';
    const availableSpace = Math.max(120, placeTop ? spaceAbove : spaceBelow);
    const maxHeight = Math.min(maxMenuHeight, availableSpace);
    const actualHeight = Math.min(measuredHeight, maxHeight);

    let top = placeTop ? rect.top - actualHeight - gap : rect.bottom + gap;
    if (top < margin) top = margin;
    if (top + actualHeight > viewportH - margin) {
      top = Math.max(margin, viewportH - actualHeight - margin);
    }

    let left = align === 'right' ? rect.right - width : rect.left;
    if (left + width > viewportW - margin) {
      left = viewportW - width - margin;
    }
    if (left < margin) {
      left = margin;
    }

    setCoords({ top, left, width, maxHeight, placement, ready: true });
  }, [align, matchTriggerWidth, maxMenuHeight, maxWidth, menuRef, minWidth, triggerRef]);

  useLayoutEffect(() => {
    if (!open) {
      setCoords((prev) => (prev.ready ? { ...prev, ready: false } : prev));
      return;
    }
    updatePosition();
  }, [open, updatePosition, depsKey]);

  return { coords, updatePosition };
}

function getTriggerSizeClasses(size: DropdownSize, isFullWidth: boolean): string {
  switch (size) {
    case 'xs':
      return cn(isFullWidth ? 'w-full' : 'w-auto', 'px-2.5 py-1 text-xs min-h-[30px]');
    case 'sm':
      return cn(isFullWidth ? 'w-full' : 'w-auto', 'px-3 py-1.5 text-xs min-h-[34px]');
    case 'md':
    default:
      return cn(isFullWidth ? 'w-full' : 'w-auto', 'px-3.5 py-2.5 text-sm min-h-[42px]');
  }
}

/* ============================================================================
 * 1. Single-Select CustomDropdown (Standard / Searchable / Filter / With Icons)
 * ============================================================================ */

export interface CustomDropdownProps<T extends string = string> {
  options: DropdownOption<T>[];
  value: T | '';
  onChange: (value: T) => void;
  placeholder?: string;
  variant?: DropdownVariant;
  size?: DropdownSize;
  searchable?: boolean;
  searchPlaceholder?: string;
  emptyMessage?: string;
  disabled?: boolean;
  error?: boolean;
  fullWidth?: boolean;
  clearable?: boolean;
  clearValue?: T | '';
  activeFilterValues?: boolean;
  leadingIcon?: React.ReactNode;
  showSelectedIcon?: boolean;
  align?: 'left' | 'right';
  minMenuWidth?: number;
  maxMenuWidth?: number;
  id?: string;
  name?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  className?: string;
  menuClassName?: string;
}

export function CustomDropdown<T extends string = string>({
  options,
  value,
  onChange,
  placeholder = 'Select an option...',
  variant = 'standard',
  size = 'md',
  searchable,
  searchPlaceholder = 'Search options...',
  emptyMessage = 'No matching options found.',
  disabled = false,
  error = false,
  fullWidth,
  clearable = false,
  clearValue = '',
  activeFilterValues,
  leadingIcon,
  showSelectedIcon = true,
  align = 'left',
  minMenuWidth,
  maxMenuWidth = 380,
  id,
  name,
  ariaLabel,
  ariaLabelledBy,
  className,
  menuClassName,
}: CustomDropdownProps<T>) {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const generatedId = useId();
  const listboxId = `${id || generatedId}-listbox`;

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const typeAheadRef = useRef<{ buffer: string; timer?: number }>({ buffer: '' });

  const isSearchable = searchable ?? variant === 'searchable';
  const isFilter = variant === 'filter';
  const isFullWidth = fullWidth ?? !isFilter;

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === value) ?? null,
    [options, value]
  );

  const isFilterActive = useMemo(() => {
    if (!isFilter) return false;
    if (typeof activeFilterValues === 'boolean') return activeFilterValues;
    return value !== '' && value !== 'ALL';
  }, [isFilter, activeFilterValues, value]);

  const filteredOptions = useMemo(() => {
    if (!isSearchable || !searchQuery.trim()) return options;
    const q = searchQuery.toLowerCase();
    return options.filter(
      (opt) =>
        opt.label.toLowerCase().includes(q) ||
        opt.description?.toLowerCase().includes(q) ||
        opt.badge?.toLowerCase().includes(q)
    );
  }, [options, isSearchable, searchQuery]);

  const { coords, updatePosition } = useDropdownPosition(
    open,
    triggerRef,
    menuRef,
    {
      align,
      matchTriggerWidth: true,
      minWidth: minMenuWidth ?? (isFilter ? 176 : 190),
      maxWidth: maxMenuWidth,
      maxMenuHeight: 300,
    },
    `${filteredOptions.length}:${searchQuery}:${open}`
  );

  const findNextEnabledIndex = useCallback(
    (startIndex: number, direction: 1 | -1): number => {
      if (filteredOptions.length === 0) return -1;
      let idx = startIndex;
      for (let i = 0; i < filteredOptions.length; i++) {
        idx = (idx + direction + filteredOptions.length) % filteredOptions.length;
        if (!filteredOptions[idx].disabled) return idx;
      }
      return -1;
    },
    [filteredOptions]
  );

  const openMenu = useCallback(() => {
    if (disabled) return;
    setSearchQuery('');
    const selectedIdx = options.findIndex((o) => o.value === value && !o.disabled);
    const firstEnabledIdx = options.findIndex((o) => !o.disabled);
    setHighlightedIndex(selectedIdx >= 0 ? selectedIdx : firstEnabledIdx);
    setOpen(true);
  }, [disabled, options, value]);

  const closeMenu = useCallback((restoreFocus = false) => {
    setOpen(false);
    setSearchQuery('');
    if (restoreFocus) {
      requestAnimationFrame(() => triggerRef.current?.focus());
    }
  }, []);

  const handleSelect = useCallback(
    (opt: DropdownOption<T>) => {
      if (opt.disabled) return;
      onChange(opt.value);
      closeMenu(true);
    },
    [closeMenu, onChange]
  );

  useEffect(() => {
    if (!open) return;
    if (isSearchable) {
      requestAnimationFrame(() => searchInputRef.current?.focus());
    }
  }, [open, isSearchable]);

  // Reset highlight when search filters change
  useEffect(() => {
    if (!open) return;
    const selectedIdx = filteredOptions.findIndex((o) => o.value === value && !o.disabled);
    const firstEnabled = filteredOptions.findIndex((o) => !o.disabled);
    setHighlightedIndex(selectedIdx >= 0 ? selectedIdx : firstEnabled);
  }, [filteredOptions, open, value]);

  // Scroll highlighted option into view
  useEffect(() => {
    if (!open || highlightedIndex < 0 || !listRef.current) return;
    const optionEl = listRef.current.querySelector<HTMLElement>(
      `[data-option-index="${highlightedIndex}"]`
    );
    optionEl?.scrollIntoView({ block: 'nearest' });
  }, [highlightedIndex, open]);

  useEffect(() => {
    if (!open) return;

    const handleOutside = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node | null;
      if (
        target &&
        !triggerRef.current?.contains(target) &&
        !menuRef.current?.contains(target)
      ) {
        closeMenu(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation?.();
        closeMenu(true);
        return;
      }

      if (e.key === 'Tab') {
        closeMenu(false);
        return;
      }

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setHighlightedIndex((prev) => findNextEnabledIndex(prev, 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setHighlightedIndex((prev) =>
          prev < 0 ? findNextEnabledIndex(0, -1) : findNextEnabledIndex(prev, -1)
        );
      } else if (e.key === 'Home') {
        if (isSearchable && document.activeElement === searchInputRef.current) return;
        e.preventDefault();
        setHighlightedIndex(filteredOptions.findIndex((o) => !o.disabled));
      } else if (e.key === 'End') {
        if (isSearchable && document.activeElement === searchInputRef.current) return;
        e.preventDefault();
        for (let i = filteredOptions.length - 1; i >= 0; i--) {
          if (!filteredOptions[i].disabled) {
            setHighlightedIndex(i);
            break;
          }
        }
      } else if (e.key === 'Enter') {
        if (highlightedIndex >= 0 && filteredOptions[highlightedIndex]) {
          e.preventDefault();
          handleSelect(filteredOptions[highlightedIndex]);
        }
      } else if (e.key === ' ' && !isSearchable) {
        e.preventDefault();
        if (highlightedIndex >= 0 && filteredOptions[highlightedIndex]) {
          handleSelect(filteredOptions[highlightedIndex]);
        }
      } else if (
        !isSearchable &&
        e.key.length === 1 &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey
      ) {
        window.clearTimeout(typeAheadRef.current.timer);
        typeAheadRef.current.buffer += e.key.toLowerCase();
        const query = typeAheadRef.current.buffer;
        const matchIdx = filteredOptions.findIndex(
          (o) => !o.disabled && o.label.toLowerCase().startsWith(query)
        );
        if (matchIdx >= 0) {
          setHighlightedIndex(matchIdx);
        }
        typeAheadRef.current.timer = window.setTimeout(() => {
          typeAheadRef.current.buffer = '';
        }, 500);
      }
    };

    let rafId = 0;
    const handleExternalScrollOrResize = (e: Event) => {
      if (e.type === 'scroll') {
        const target = e.target as Node | null;
        if (target && menuRef.current?.contains(target)) {
          return;
        }
      }
      const trigger = triggerRef.current;
      if (trigger) {
        const rect = trigger.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) {
          closeMenu(false);
          return;
        }
      }
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => updatePosition());
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('resize', handleExternalScrollOrResize);
    window.addEventListener('scroll', handleExternalScrollOrResize, true);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      window.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('resize', handleExternalScrollOrResize);
      window.removeEventListener('scroll', handleExternalScrollOrResize, true);
    };
  }, [
    closeMenu,
    filteredOptions,
    findNextEnabledIndex,
    handleSelect,
    highlightedIndex,
    isSearchable,
    open,
    updatePosition,
  ]);

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
      if (!open) {
        e.preventDefault();
        openMenu();
      }
    }
  };

  const resolvedLeadingIcon =
    leadingIcon ??
    (showSelectedIcon && selectedOption?.icon ? selectedOption.icon : null) ??
    (isFilter ? <Filter className="h-3.5 w-3.5 text-gold-700" /> : null);

  return (
    <div className={cn('relative inline-block', isFullWidth ? 'w-full' : 'w-auto', className)}>
      {name && <input type="hidden" name={name} value={value} />}
      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        aria-activedescendant={
          open && highlightedIndex >= 0
            ? `${listboxId}-opt-${highlightedIndex}`
            : undefined
        }
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        disabled={disabled}
        onClick={() => (open ? closeMenu(false) : openMenu())}
        onKeyDown={handleTriggerKeyDown}
        className={cn(
          'flex items-center justify-between gap-2 rounded-md border text-left transition-all duration-150 focus:outline-none',
          getTriggerSizeClasses(size, isFullWidth),
          error
            ? 'border-red-400 bg-white text-charcoal focus-visible:border-red-600 focus-visible:ring-2 focus-visible:ring-red-200'
            : isFilterActive
              ? 'border-gold/70 bg-gold-50/40 font-medium text-navy hover:border-gold focus-visible:border-navy focus-visible:ring-2 focus-visible:ring-gold/30'
              : 'border-navy/20 bg-white text-charcoal hover:border-navy/35 focus-visible:border-navy focus-visible:ring-2 focus-visible:ring-gold/30',
          open && !error && 'border-navy ring-2 ring-gold/30',
          disabled && 'cursor-not-allowed bg-ivory/60 opacity-60'
        )}
      >
        <span className="flex min-w-0 flex-1 items-center gap-2">
          {resolvedLeadingIcon && (
            <span className="shrink-0 text-gold-700">{resolvedLeadingIcon}</span>
          )}
          <span
            className={cn(
              'truncate',
              selectedOption ? 'text-charcoal' : 'text-charcoal-400',
              isFilterActive && 'text-navy'
            )}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </span>

        <span className="flex shrink-0 items-center gap-1">
          {clearable && value !== '' && value !== clearValue && !disabled && (
            <span
              role="button"
              tabIndex={-1}
              aria-label="Clear selection"
              onClick={(e) => {
                e.stopPropagation();
                onChange(clearValue as T);
              }}
              className="rounded p-0.5 text-charcoal-400 transition-colors hover:bg-ivory hover:text-navy"
            >
              <X className="h-3 w-3" />
            </span>
          )}
          <ChevronDown
            className={cn(
              'shrink-0 transition-transform duration-200',
              size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5',
              open ? 'rotate-180 text-navy' : 'text-charcoal-400'
            )}
          />
        </span>
      </button>

      {open &&
        createPortal(
          <div
            ref={menuRef}
            style={{
              position: 'fixed',
              top: coords.top,
              left: coords.left,
              width: coords.width,
              visibility: coords.ready ? 'visible' : 'hidden',
            }}
            className={cn(
              'z-[95] overflow-hidden rounded-lg border border-navy/15 bg-white shadow-elevated transition-[opacity,transform] duration-150 ease-out',
              Boolean(triggerRef.current?.closest('.srkm-portal, .srkm-portal-surface')) &&
                'srkm-portal-surface',
              coords.ready ? 'scale-100 opacity-100' : 'scale-[0.98] opacity-0',
              menuClassName
            )}
            onClick={(e) => e.stopPropagation()}
          >
            {isSearchable && (
              <div className="border-b border-navy/10 bg-ivory/50 p-2">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-charcoal-400" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={searchPlaceholder}
                    aria-label={searchPlaceholder}
                    className="w-full rounded-md border border-navy/20 bg-white py-1.5 pl-8 pr-7 text-xs text-charcoal placeholder:text-charcoal-400 focus:border-navy focus:outline-none focus:ring-2 focus:ring-gold/30"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear filter"
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-charcoal-400 hover:text-navy"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  )}
                </div>
              </div>
            )}

            <div
              ref={listRef}
              id={listboxId}
              role="listbox"
              aria-label={ariaLabel || placeholder}
              style={{ maxHeight: Math.max(120, coords.maxHeight - (isSearchable ? 50 : 0)) }}
              className="overflow-y-auto py-1"
            >
              {filteredOptions.length === 0 ? (
                <div className="px-3.5 py-4 text-center text-xs text-charcoal-400">
                  {emptyMessage}
                </div>
              ) : (
                filteredOptions.map((opt, idx) => {
                  const isSelected = opt.value === value;
                  const isHighlighted = idx === highlightedIndex;
                  const prevGroup = idx > 0 ? filteredOptions[idx - 1].group : undefined;
                  const showGroup = opt.group && opt.group !== prevGroup;

                  return (
                    <React.Fragment key={`${opt.value}-${idx}`}>
                      {showGroup && (
                        <div className="px-3.5 pb-1 pt-2 font-heading text-[10px] font-semibold uppercase tracking-wider text-charcoal-400">
                          {opt.group}
                        </div>
                      )}
                      <button
                        type="button"
                        id={`${listboxId}-opt-${idx}`}
                        data-option-index={idx}
                        role="option"
                        aria-selected={isSelected}
                        aria-disabled={opt.disabled}
                        disabled={opt.disabled}
                        onMouseEnter={() => {
                          if (!opt.disabled) setHighlightedIndex(idx);
                        }}
                        onClick={() => handleSelect(opt)}
                        className={cn(
                          'flex w-full items-center justify-between gap-2.5 px-3.5 py-2 text-left transition-colors',
                          size === 'md' ? 'text-sm' : 'text-xs',
                          opt.disabled && 'cursor-not-allowed opacity-45',
                          !opt.disabled && isSelected && 'bg-gold-50 font-semibold text-navy',
                          !opt.disabled && !isSelected && isHighlighted && 'bg-ivory text-navy',
                          !opt.disabled && !isSelected && !isHighlighted && 'text-charcoal hover:bg-ivory'
                        )}
                      >
                        <span className="flex min-w-0 flex-1 items-center gap-2.5">
                          {opt.icon && (
                            <span
                              className={cn(
                                'shrink-0',
                                isSelected ? 'text-gold-700' : 'text-navy/65'
                              )}
                            >
                              {opt.icon}
                            </span>
                          )}
                          <span className="min-w-0 flex-1">
                            <span className="block truncate">{opt.label}</span>
                            {opt.description && (
                              <span className="block truncate text-[11px] font-normal text-charcoal-400">
                                {opt.description}
                              </span>
                            )}
                          </span>
                        </span>
                        <span className="flex shrink-0 items-center gap-1.5">
                          {opt.badge && (
                            <span className="rounded-full bg-navy-50 px-2 py-0.5 font-heading text-[10px] font-semibold text-navy">
                              {opt.badge}
                            </span>
                          )}
                          {isSelected && <Check className="h-3.5 w-3.5 text-gold-700" />}
                        </span>
                      </button>
                    </React.Fragment>
                  );
                })
              )}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}

/* ============================================================================
 * 2. Multi-Select Custom Dropdown
 * ============================================================================ */

export interface MultiSelectDropdownProps<T extends string = string> {
  options: DropdownOption<T>[];
  value: T[];
  onChange: (value: T[]) => void;
  placeholder?: string;
  variant?: 'standard' | 'filter';
  size?: DropdownSize;
  searchable?: boolean;
  searchPlaceholder?: string;
  emptyMessage?: string;
  disabled?: boolean;
  error?: boolean;
  fullWidth?: boolean;
  leadingIcon?: React.ReactNode;
  maxSummaryItems?: number;
  align?: 'left' | 'right';
  minMenuWidth?: number;
  maxMenuWidth?: number;
  id?: string;
  ariaLabel?: string;
  className?: string;
}

export function MultiSelectDropdown<T extends string = string>({
  options,
  value,
  onChange,
  placeholder = 'Select options...',
  variant = 'standard',
  size = 'md',
  searchable = true,
  searchPlaceholder = 'Filter options...',
  emptyMessage = 'No matching options found.',
  disabled = false,
  error = false,
  fullWidth,
  leadingIcon,
  maxSummaryItems = 2,
  align = 'left',
  minMenuWidth,
  maxMenuWidth = 380,
  id,
  ariaLabel,
  className,
}: MultiSelectDropdownProps<T>) {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const generatedId = useId();
  const listboxId = `${id || generatedId}-multi-listbox`;

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  const isFilter = variant === 'filter';
  const isFullWidth = fullWidth ?? !isFilter;

  const filteredOptions = useMemo(() => {
    if (!searchable || !searchQuery.trim()) return options;
    const q = searchQuery.toLowerCase();
    return options.filter(
      (opt) =>
        opt.label.toLowerCase().includes(q) ||
        opt.description?.toLowerCase().includes(q)
    );
  }, [options, searchable, searchQuery]);

  const { coords, updatePosition } = useDropdownPosition(
    open,
    triggerRef,
    menuRef,
    {
      align,
      matchTriggerWidth: true,
      minWidth: minMenuWidth ?? 210,
      maxWidth: maxMenuWidth,
      maxMenuHeight: 320,
    },
    `${filteredOptions.length}:${searchQuery}:${open}`
  );

  const selectedOptions = useMemo(
    () => options.filter((o) => value.includes(o.value)),
    [options, value]
  );

  const closeMenu = useCallback((restoreFocus = false) => {
    setOpen(false);
    setSearchQuery('');
    if (restoreFocus) {
      requestAnimationFrame(() => triggerRef.current?.focus());
    }
  }, []);

  const toggleOption = useCallback(
    (opt: DropdownOption<T>) => {
      if (opt.disabled) return;
      if (value.includes(opt.value)) {
        onChange(value.filter((v) => v !== opt.value));
      } else {
        onChange([...value, opt.value]);
      }
    },
    [onChange, value]
  );

  const selectableFiltered = useMemo(
    () => filteredOptions.filter((o) => !o.disabled),
    [filteredOptions]
  );

  const allFilteredSelected =
    selectableFiltered.length > 0 &&
    selectableFiltered.every((o) => value.includes(o.value));

  const toggleAllFiltered = () => {
    if (allFilteredSelected) {
      const removeSet = new Set(selectableFiltered.map((o) => o.value));
      onChange(value.filter((v) => !removeSet.has(v)));
    } else {
      const merged = new Set(value);
      selectableFiltered.forEach((o) => merged.add(o.value));
      onChange(Array.from(merged));
    }
  };

  useEffect(() => {
    if (!open) return;
    if (searchable) {
      requestAnimationFrame(() => searchInputRef.current?.focus());
    }
  }, [open, searchable]);

  useEffect(() => {
    if (!open) return;

    const handleOutside = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node | null;
      if (
        target &&
        !triggerRef.current?.contains(target) &&
        !menuRef.current?.contains(target)
      ) {
        closeMenu(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation?.();
        closeMenu(true);
        return;
      }
      if (e.key === 'Tab') {
        closeMenu(false);
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setHighlightedIndex((prev) => {
          if (filteredOptions.length === 0) return -1;
          for (let i = 1; i <= filteredOptions.length; i++) {
            const idx = (prev + i) % filteredOptions.length;
            if (!filteredOptions[idx].disabled) return idx;
          }
          return -1;
        });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setHighlightedIndex((prev) => {
          if (filteredOptions.length === 0) return -1;
          for (let i = 1; i <= filteredOptions.length; i++) {
            const idx = (prev - i + filteredOptions.length) % filteredOptions.length;
            if (!filteredOptions[idx].disabled) return idx;
          }
          return -1;
        });
      } else if (e.key === 'Enter' && highlightedIndex >= 0 && filteredOptions[highlightedIndex]) {
        e.preventDefault();
        toggleOption(filteredOptions[highlightedIndex]);
      }
    };

    let rafId = 0;
    const handleExternalScrollOrResize = (e: Event) => {
      if (e.type === 'scroll') {
        const target = e.target as Node | null;
        if (target && menuRef.current?.contains(target)) return;
      }
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => updatePosition());
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('resize', handleExternalScrollOrResize);
    window.addEventListener('scroll', handleExternalScrollOrResize, true);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      window.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('resize', handleExternalScrollOrResize);
      window.removeEventListener('scroll', handleExternalScrollOrResize, true);
    };
  }, [closeMenu, filteredOptions, highlightedIndex, open, toggleOption, updatePosition]);

  const summaryText = useMemo(() => {
    if (selectedOptions.length === 0) return placeholder;
    if (selectedOptions.length <= maxSummaryItems) {
      return selectedOptions.map((o) => o.label).join(', ');
    }
    return `${selectedOptions.length} selected`;
  }, [maxSummaryItems, placeholder, selectedOptions]);

  const resolvedLeading =
    leadingIcon ?? (isFilter ? <Filter className="h-3.5 w-3.5 text-gold-700" /> : null);

  return (
    <div className={cn('relative inline-block', isFullWidth ? 'w-full' : 'w-auto', className)}>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        aria-label={ariaLabel}
        disabled={disabled}
        onClick={() => (open ? closeMenu(false) : setOpen(true))}
        className={cn(
          'flex items-center justify-between gap-2 rounded-md border text-left transition-all duration-150 focus:outline-none',
          getTriggerSizeClasses(size, isFullWidth),
          error
            ? 'border-red-400 bg-white text-charcoal'
            : isFilter && selectedOptions.length > 0
              ? 'border-gold/70 bg-gold-50/40 font-medium text-navy hover:border-gold focus-visible:border-navy focus-visible:ring-2 focus-visible:ring-gold/30'
              : 'border-navy/20 bg-white text-charcoal hover:border-navy/35 focus-visible:border-navy focus-visible:ring-2 focus-visible:ring-gold/30',
          open && !error && 'border-navy ring-2 ring-gold/30',
          disabled && 'cursor-not-allowed bg-ivory/60 opacity-60'
        )}
      >
        <span className="flex min-w-0 flex-1 items-center gap-2">
          {resolvedLeading && <span className="shrink-0 text-gold-700">{resolvedLeading}</span>}
          <span
            className={cn(
              'truncate',
              selectedOptions.length > 0 ? 'text-charcoal' : 'text-charcoal-400',
              isFilter && selectedOptions.length > 0 && 'text-navy'
            )}
          >
            {summaryText}
          </span>
        </span>

        <span className="flex shrink-0 items-center gap-1.5">
          {selectedOptions.length > 0 && (
            <span className="rounded-full bg-navy-50 px-1.5 py-0.5 font-heading text-[10px] font-semibold text-navy">
              {selectedOptions.length}
            </span>
          )}
          {selectedOptions.length > 0 && !disabled && (
            <span
              role="button"
              tabIndex={-1}
              aria-label="Clear selected options"
              onClick={(e) => {
                e.stopPropagation();
                onChange([]);
              }}
              className="rounded p-0.5 text-charcoal-400 transition-colors hover:bg-ivory hover:text-navy"
            >
              <X className="h-3 w-3" />
            </span>
          )}
          <ChevronDown
            className={cn(
              'shrink-0 transition-transform duration-200',
              size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5',
              open ? 'rotate-180 text-navy' : 'text-charcoal-400'
            )}
          />
        </span>
      </button>

      {open &&
        createPortal(
          <div
            ref={menuRef}
            style={{
              position: 'fixed',
              top: coords.top,
              left: coords.left,
              width: coords.width,
              visibility: coords.ready ? 'visible' : 'hidden',
            }}
            className={cn(
              'z-[95] overflow-hidden rounded-lg border border-navy/15 bg-white shadow-elevated transition-[opacity,transform] duration-150 ease-out',
              Boolean(triggerRef.current?.closest('.srkm-portal, .srkm-portal-surface')) &&
                'srkm-portal-surface',
              coords.ready ? 'scale-100 opacity-100' : 'scale-[0.98] opacity-0'
            )}
            onClick={(e) => e.stopPropagation()}
          >
            {searchable && (
              <div className="border-b border-navy/10 bg-ivory/50 p-2">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-charcoal-400" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={searchPlaceholder}
                    className="w-full rounded-md border border-navy/20 bg-white py-1.5 pl-8 pr-7 text-xs text-charcoal placeholder:text-charcoal-400 focus:border-navy focus:outline-none focus:ring-2 focus:ring-gold/30"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-charcoal-400 hover:text-navy"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  )}
                </div>
              </div>
            )}

            {selectableFiltered.length > 0 && (
              <div className="flex items-center justify-between border-b border-navy/10 bg-ivory/30 px-3.5 py-1.5 text-[11px]">
                <button
                  type="button"
                  onClick={toggleAllFiltered}
                  className="font-heading font-semibold text-navy hover:text-gold-700"
                >
                  {allFilteredSelected ? 'Deselect all' : 'Select all'}
                </button>
                {value.length > 0 && (
                  <button
                    type="button"
                    onClick={() => onChange([])}
                    className="font-heading font-medium text-charcoal-400 hover:text-red-600"
                  >
                    Clear ({value.length})
                  </button>
                )}
              </div>
            )}

            <div
              ref={listRef}
              id={listboxId}
              role="listbox"
              aria-multiselectable="true"
              aria-label={ariaLabel || placeholder}
              style={{ maxHeight: Math.max(120, coords.maxHeight - 86) }}
              className="overflow-y-auto py-1"
            >
              {filteredOptions.length === 0 ? (
                <div className="px-3.5 py-4 text-center text-xs text-charcoal-400">
                  {emptyMessage}
                </div>
              ) : (
                filteredOptions.map((opt, idx) => {
                  const isSelected = value.includes(opt.value);
                  const isHighlighted = idx === highlightedIndex;
                  return (
                    <button
                      key={`${opt.value}-${idx}`}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      aria-disabled={opt.disabled}
                      disabled={opt.disabled}
                      onMouseEnter={() => {
                        if (!opt.disabled) setHighlightedIndex(idx);
                      }}
                      onClick={() => toggleOption(opt)}
                      className={cn(
                        'flex w-full items-center justify-between gap-2.5 px-3.5 py-2 text-left transition-colors',
                        size === 'md' ? 'text-sm' : 'text-xs',
                        opt.disabled && 'cursor-not-allowed opacity-45',
                        !opt.disabled && isSelected && 'bg-gold-50/70 font-medium text-navy',
                        !opt.disabled && !isSelected && isHighlighted && 'bg-ivory text-navy',
                        !opt.disabled && !isSelected && !isHighlighted && 'text-charcoal hover:bg-ivory'
                      )}
                    >
                      <span className="flex min-w-0 flex-1 items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className={cn(
                            'flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors',
                            isSelected
                              ? 'border-navy bg-navy text-white'
                              : 'border-navy/30 bg-white'
                          )}
                        >
                          {isSelected && <Check className="h-3 w-3" />}
                        </span>
                        {opt.icon && (
                          <span className="shrink-0 text-gold-700">{opt.icon}</span>
                        )}
                        <span className="truncate">{opt.label}</span>
                      </span>
                      {opt.badge && (
                        <span className="shrink-0 rounded-full bg-navy-50 px-2 py-0.5 font-heading text-[10px] font-semibold text-navy">
                          {opt.badge}
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}

/* ============================================================================
 * 3. Action Dropdown (View / Edit / Change Status / Delete / Custom Actions)
 * ============================================================================ */

export interface ActionDropdownItem {
  id: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  onClick: () => void;
  variant?: 'default' | 'danger';
  disabled?: boolean;
  hidden?: boolean;
  dividerBefore?: boolean;
}

interface ActionDropdownProps {
  items: ActionDropdownItem[];
  label?: string;
  icon?: React.ReactNode;
  ariaLabel?: string;
  align?: 'left' | 'right';
  size?: DropdownSize;
  disabled?: boolean;
  triggerClassName?: string;
  renderTrigger?: (props: {
    open: boolean;
    toggle: () => void;
    ref: React.RefObject<HTMLButtonElement>;
  }) => React.ReactNode;
}

export const ActionDropdown: React.FC<ActionDropdownProps> = ({
  items,
  label = 'Actions',
  icon,
  ariaLabel,
  align = 'right',
  size = 'sm',
  disabled = false,
  triggerClassName,
  renderTrigger,
}) => {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const visibleItems = useMemo(() => items.filter((item) => !item.hidden), [items]);

  const { coords, updatePosition } = useDropdownPosition(
    open,
    triggerRef,
    menuRef,
    {
      align,
      matchTriggerWidth: false,
      minWidth: 196,
      maxWidth: 260,
      maxMenuHeight: 320,
    },
    visibleItems.length
  );

  useEffect(() => {
    if (!open) return;

    const handleOutside = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node | null;
      if (
        target &&
        !triggerRef.current?.contains(target) &&
        !menuRef.current?.contains(target)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation?.();
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (!menuRef.current) return;
      const buttons = Array.from(
        menuRef.current.querySelectorAll<HTMLButtonElement>('button[role="menuitem"]:not(:disabled)')
      );
      if (buttons.length === 0) return;

      const currentIdx = buttons.indexOf(document.activeElement as HTMLButtonElement);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        buttons[(currentIdx + 1) % buttons.length]?.focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        buttons[(currentIdx - 1 + buttons.length) % buttons.length]?.focus();
      } else if (e.key === 'Home') {
        e.preventDefault();
        buttons[0]?.focus();
      } else if (e.key === 'End') {
        e.preventDefault();
        buttons[buttons.length - 1]?.focus();
      }
    };

    let rafId = 0;
    const handleExternalScrollOrResize = (e: Event) => {
      if (e.type === 'scroll') {
        const target = e.target as Node | null;
        if (target && menuRef.current?.contains(target)) return;
      }
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => updatePosition());
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('resize', handleExternalScrollOrResize);
    window.addEventListener('scroll', handleExternalScrollOrResize, true);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      window.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('resize', handleExternalScrollOrResize);
      window.removeEventListener('scroll', handleExternalScrollOrResize, true);
    };
  }, [open, updatePosition]);

  if (visibleItems.length === 0) return null;

  const toggle = () => {
    if (disabled) return;
    setOpen((prev) => !prev);
  };

  return (
    <>
      {renderTrigger ? (
        renderTrigger({ open, toggle, ref: triggerRef })
      ) : (
        <button
          ref={triggerRef}
          type="button"
          disabled={disabled}
          aria-label={ariaLabel || label}
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={(e) => {
            e.stopPropagation();
            toggle();
          }}
          className={cn(
            'inline-flex items-center justify-center gap-1.5 rounded-md border border-navy/20 bg-white font-heading font-semibold text-navy transition-all duration-150 hover:border-gold hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/30 disabled:cursor-not-allowed disabled:opacity-50',
            size === 'xs' && 'px-2.5 py-1 text-xs',
            size === 'sm' && 'px-3 py-1.5 text-xs',
            size === 'md' && 'px-4 py-2 text-xs',
            open && 'border-navy ring-2 ring-gold/30',
            triggerClassName
          )}
        >
          {icon && <span className="shrink-0 text-gold-700">{icon}</span>}
          <span>{label}</span>
          <ChevronDown
            className={cn(
              'h-3.5 w-3.5 shrink-0 text-charcoal-400 transition-transform duration-200',
              open && 'rotate-180 text-navy'
            )}
          />
        </button>
      )}

      {open &&
        createPortal(
          <div
            ref={menuRef}
            role="menu"
            aria-label={ariaLabel || label}
            style={{
              position: 'fixed',
              top: coords.top,
              left: coords.left,
              minWidth: coords.width,
              maxHeight: coords.maxHeight,
              visibility: coords.ready ? 'visible' : 'hidden',
            }}
            className={cn(
              'z-[95] overflow-y-auto rounded-lg border border-navy/15 bg-white py-1.5 shadow-elevated transition-[opacity,transform] duration-150 ease-out',
              Boolean(triggerRef.current?.closest('.srkm-portal, .srkm-portal-surface')) &&
                'srkm-portal-surface',
              coords.ready ? 'scale-100 opacity-100' : 'scale-[0.98] opacity-0'
            )}
            onClick={(e) => e.stopPropagation()}
          >
            {visibleItems.map((item, idx) => (
              <React.Fragment key={item.id}>
                {item.dividerBefore && idx > 0 && (
                  <div className="my-1 border-t border-navy/10" role="separator" />
                )}
                <button
                  type="button"
                  role="menuitem"
                  disabled={item.disabled}
                  onClick={() => {
                    if (item.disabled) return;
                    setOpen(false);
                    item.onClick();
                  }}
                  className={cn(
                    'flex w-full items-center gap-2.5 px-3.5 py-2 text-left font-heading text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-45',
                    item.variant === 'danger'
                      ? 'text-red-700 hover:bg-red-50 focus:bg-red-50'
                      : 'text-navy hover:bg-ivory focus:bg-ivory'
                  )}
                >
                  {item.icon && (
                    <span
                      className={cn(
                        'shrink-0',
                        item.variant === 'danger' ? 'text-red-600' : 'text-gold-700'
                      )}
                    >
                      {item.icon}
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate">{item.label}</span>
                    {item.description && (
                      <span className="block truncate font-sans text-[11px] font-normal text-charcoal-400">
                        {item.description}
                      </span>
                    )}
                  </span>
                </button>
              </React.Fragment>
            ))}
          </div>,
          document.body
        )}
    </>
  );
};
