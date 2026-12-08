'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown } from 'lucide-react';

export interface CustomSelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface CustomSelectProps {
  value: string;
  options: CustomSelectOption[];
  onChange: (value: string) => void;
  ariaLabel: string;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  menuMinWidth?: number;
}

interface MenuPosition { top: number; left: number; width: number; maxHeight: number; direction: 'rtl' | 'ltr'; }

export function CustomSelect({ value, options, onChange, ariaLabel, placeholder, disabled = false, className = '', menuMinWidth = 0 }: CustomSelectProps) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(Math.max(0, options.findIndex((option) => option.value === value)));
  const [menuPosition, setMenuPosition] = useState<MenuPosition | null>(null);
  const selected = options.find((option) => option.value === value);

  useEffect(() => {
    if (!open) return;
    const updatePosition = () => {
      const rect = triggerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const below = window.innerHeight - rect.bottom - 14;
      const openAbove = below < 170 && rect.top > 190;
      const maxHeight = Math.max(120, Math.min(280, openAbove ? rect.top - 18 : below));
      const direction = document.documentElement.dir === 'rtl' ? 'rtl' : 'ltr';
      const availableWidth = Math.max(0, window.innerWidth - 16);
      const width = Math.min(Math.max(rect.width, menuMinWidth), availableWidth);
      const preferredLeft = direction === 'rtl' ? rect.right - width : rect.left;
      setMenuPosition({
        top: openAbove ? Math.max(8, rect.top - maxHeight - 7) : rect.bottom + 7,
        left: Math.max(8, Math.min(preferredLeft, window.innerWidth - width - 8)),
        width,
        maxHeight,
        direction,
      });
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target) && !menuRef.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    updatePosition();
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('scroll', updatePosition, true);
    window.addEventListener('resize', updatePosition);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('scroll', updatePosition, true);
      window.removeEventListener('resize', updatePosition);
    };
  }, [open, menuMinWidth]);

  useEffect(() => {
    if (open) optionRefs.current[activeIndex]?.focus();
  }, [open, activeIndex, menuPosition]);

  const openAt = (index = Math.max(0, options.findIndex((option) => option.value === value))) => {
    setActiveIndex(index);
    setOpen(true);
  };
  const choose = (option: CustomSelectOption) => {
    if (option.disabled) return;
    onChange(option.value);
    setOpen(false);
    triggerRef.current?.focus();
  };
  const moveActive = (direction: 1 | -1) => {
    const enabled = options.map((option, index) => ({ option, index })).filter(({ option }) => !option.disabled).map(({ index }) => index);
    if (!enabled.length) return;
    const position = Math.max(0, enabled.indexOf(activeIndex));
    setActiveIndex(enabled[(position + direction + enabled.length) % enabled.length]);
  };
  const handleTriggerKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) openAt();
      else moveActive(event.key === 'ArrowDown' ? 1 : -1);
    } else if ((event.key === 'Enter' || event.key === ' ') && open) {
      event.preventDefault();
      const option = options[activeIndex];
      if (option) choose(option);
    } else if (event.key === 'Escape' && open) {
      event.preventDefault();
      setOpen(false);
    }
  };
  const handleListKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      moveActive(event.key === 'ArrowDown' ? 1 : -1);
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      const candidates = options.map((option, index) => ({ option, index })).filter(({ option }) => !option.disabled);
      const next = event.key === 'Home' ? candidates[0]?.index : candidates[candidates.length - 1]?.index;
      if (next !== undefined) setActiveIndex(next);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      const option = options[activeIndex];
      if (option) choose(option);
    }
  };

  return (
    <div ref={rootRef} className={`custom-select ${className}`.trim()}>
      <button ref={triggerRef} id={`${id}-trigger`} type="button" className="custom-select-trigger" role="combobox"
        aria-label={ariaLabel} aria-haspopup="listbox" aria-expanded={open} aria-controls={`${id}-listbox`}
        aria-activedescendant={open ? `${id}-option-${activeIndex}` : undefined} disabled={disabled}
        onClick={() => (open ? setOpen(false) : openAt())} onKeyDown={handleTriggerKeyDown}>
        <span className="custom-select-value">{selected?.label ?? placeholder ?? ''}</span>
        <ChevronDown className={`custom-select-chevron${open ? ' is-open' : ''}`} size={15} aria-hidden="true" />
      </button>
      {open && menuPosition && typeof document !== 'undefined' && createPortal(
        <div ref={menuRef} id={`${id}-listbox`} className="custom-select-menu" role="listbox" aria-labelledby={`${id}-trigger`}
          onKeyDown={handleListKeyDown} style={{ top: menuPosition.top, left: menuPosition.left, width: menuPosition.width, maxHeight: menuPosition.maxHeight, direction: menuPosition.direction }}>
          {options.map((option, index) => (
            <button ref={(node) => { optionRefs.current[index] = node; }} id={`${id}-option-${index}`} type="button" role="option"
              aria-selected={option.value === value} key={`${option.value}-${index}`}
              className={`custom-select-option${option.value === value ? ' is-selected' : ''}${activeIndex === index ? ' is-active' : ''}`}
              disabled={option.disabled} tabIndex={-1} onMouseEnter={() => setActiveIndex(index)} onClick={() => choose(option)}>
              <span>{option.label}</span>{option.value === value && <Check size={15} aria-hidden="true"/>}
            </button>
          ))}
        </div>, document.body
      )}
    </div>
  );
}
