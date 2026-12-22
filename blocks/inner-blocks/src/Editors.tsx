import { Fragment, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { AssetChooserObjectType, useAssetChooser } from '@frontify/app-bridge';
import type { BlockProps } from '@frontify/guideline-blocks-settings';

import { sanitizeHtml } from './Elements';
import {
    createId,
    elementTypes,
    iconLabels,
    iconNames,
    type Align,
    type BlockElement,
    type CardElement,
    type ColumnStyle,
    type ElementType,
    type ImageElement,
    type TableElement,
    type TabsElement,
} from './model';

type AppBridge = BlockProps['appBridge'];

const fieldStyle: CSSProperties = {
    font: 'inherit',
    fontSize: 10,
    padding: '7px 8px',
    minHeight: 32,
    border: '1px solid #cfcfcf',
    borderRadius: 5,
    minWidth: 0,
    boxSizing: 'border-box',
    width: '100%',
};

const panelStyle: CSSProperties = {
    display: 'grid',
    gap: 8,
    padding: 8,
    background: '#f5f5f5',
    borderRadius: 6,
    fontSize: 12,
};

const actionIconPaths = {
    settings: 'M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94L14.4 2.81c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41L9.25 5.35C8.66 5.59 8.12 5.92 7.63 6.29L5.24 5.33c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z',
    up: 'M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z',
    down: 'M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z',
    trash: 'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',
    close: 'M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
    plus: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
    copy: 'M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z',
    paste: 'M19 2h-4.18C14.4.84 13.3 0 12 0c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm7 18H5V4h2v3h10V4h2v16z',
    column: 'M3 3h18v18H3V3zm2 2v14h4V5H5zm6 0v14h2V5h-2zm4 0v14h4V5h-4z',
    columnAdd: 'M3 3h11v18H3V3zm2 2v14h3V5H5zm5 0v14h3V5h-3zM18 2h2v4h4v2h-4v4h-2V8h-4V6h4V2z',
} as const;

type ActionIconName = keyof typeof actionIconPaths;

function ActionIcon({ name }: { name: ActionIconName }) {
    return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true" focusable="false">
            <path d={actionIconPaths[name]} />
        </svg>
    );
}

export function IconButton({ icon, label, onClick, disabled = false, expanded, inverse = false, tooltip = true }: {
    icon: ActionIconName;
    label: string;
    onClick: () => void;
    disabled?: boolean;
    expanded?: boolean;
    inverse?: boolean;
    tooltip?: boolean;
}) {
    return (
        <button
            type="button"
            className={inverse ? 'ib-icon-button ib-icon-button--inverse' : 'ib-icon-button'}
            aria-label={label}
            data-tooltip={tooltip ? label : undefined}
            aria-expanded={expanded}
            disabled={disabled}
            onClick={onClick}
        >
            <ActionIcon name={icon} />
        </button>
    );
}

const richTextIconPaths = {
    bold: 'M15.6 10.79c.97-.67 1.65-1.77 1.65-2.79 0-2.26-1.75-4-4-4H7v14h7.04c2.09 0 3.71-1.7 3.71-3.79 0-1.52-.86-2.82-2.15-3.42zM10 6.5h3c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-3v-3zm3.5 9H10v-3h3.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5z',
    italic: 'M10 4v3h2.21l-3.42 8H6v3h8v-3h-2.21l3.42-8H18V4z',
    underline: 'M12 17c3.31 0 6-2.69 6-6V3h-2.5v8c0 1.93-1.57 3.5-3.5 3.5S8.5 12.93 8.5 11V3H6v8c0 3.31 2.69 6 6 6zm-7 2v2h14v-2H5z',
    bulletList: 'M4 10.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zm0-6c-.83 0-1.5.67-1.5 1.5S3.17 7.5 4 7.5 5.5 6.83 5.5 6 4.83 4.5 4 4.5zm0 12c-.83 0-1.5.68-1.5 1.5s.68 1.5 1.5 1.5 1.5-.68 1.5-1.5-.67-1.5-1.5-1.5zM7 19h14v-2H7v2zm0-6h14v-2H7v2zm0-8v2h14V5H7z',
    orderedList: 'M2 17h2v.5H3v1h1v.5H2v1h3v-4H2v1zm1-9h1V4H2v1h1v3zm-1 3h1.8L2 13.1v.9h3v-1H3.2L5 10.9V10H2v1zm5-6v2h14V5H7zm0 14h14v-2H7v2zm0-6h14v-2H7v2z',
    link: 'M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z',
    alignLeft: 'M15 15H3v2h12v-2zm0-8H3v2h12V7zM3 13h18v-2H3v2zm0 8h18v-2H3v2zM3 3v2h18V3H3z',
    alignCenter: 'M7 15v2h10v-2H7zm-4 6h18v-2H3v2zm0-8h18v-2H3v2zm4-6v2h10V7H7zM3 3v2h18V3H3z',
    alignRight: 'M3 21h18v-2H3v2zm6-4h12v-2H9v2zm-6-4h18v-2H3v2zm6-4h12V7H9v2zM3 3v2h18V3H3z',
    html: 'M9.4 16.6 4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0 4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z',
    check: 'M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
    close: 'M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
} as const;

type RichTextIconName = keyof typeof richTextIconPaths;

function RichTextIcon({ name }: { name: RichTextIconName }) {
    return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true" focusable="false">
            <path d={richTextIconPaths[name]} />
        </svg>
    );
}

const headingLevels = [1, 2, 3, 4, 5, 6].map((level) => ({ value: level as 1 | 2 | 3 | 4 | 5 | 6, label: `H${level}` }));
const alignments = [
    { value: 'left' as const, label: 'Left' },
    { value: 'center' as const, label: 'Center' },
    { value: 'right' as const, label: 'Right' },
];
const videoRatios = [
    { value: '16:9' as const, label: '16:9' },
    { value: '4:3' as const, label: '4:3' },
    { value: '1:1' as const, label: '1:1' },
];
const cardImagePositions = [
    { value: 'top' as const, label: 'Top' },
    { value: 'bottom' as const, label: 'Bottom' },
    { value: 'left' as const, label: 'Left' },
    { value: 'right' as const, label: 'Right' },
];
const cardImageSizes = [
    { value: '50%' as const, label: '50%' },
    { value: '25%' as const, label: '25%' },
];
const cardTitleLevels = [1, 2, 3, 4].map((level) => ({ value: level as 1 | 2 | 3 | 4, label: `H${level}` }));
const imageSizeModes = [
    { value: 'fixed' as const, label: 'Fixed' },
    { value: '100%' as const, label: '100%' },
    { value: 'cover' as const, label: 'Cover' },
];
const alignIcons: Record<Align, RichTextIconName> = {
    left: 'alignLeft',
    center: 'alignCenter',
    right: 'alignRight',
};

function AlignField({ label, value, onChange }: {
    label: string;
    value: Align;
    onChange: (value: Align) => void;
}) {
    return (
        <div className="ib-field ib-field--quarter" style={{ display: 'grid', gap: 3, minWidth: 96 }}>
            <span className="ib-field-label" title={label}>{label}</span>
            <div style={{ display: 'flex', gap: 4 }}>
                {alignments.map((option) => (
                    <button
                        key={option.value}
                        type="button"
                        className={option.value === value ? 'ib-rte-button ib-rte-button--active' : 'ib-rte-button'}
                        aria-label={`Align ${option.label.toLowerCase()}`}
                        data-tooltip={option.label}
                        onClick={() => onChange(option.value)}
                    >
                        <RichTextIcon name={alignIcons[option.value]} />
                    </button>
                ))}
            </div>
        </div>
    );
}

const verticalAligns = [
    { value: 'top' as const, label: 'Top' },
    { value: 'center' as const, label: 'Center' },
    { value: 'bottom' as const, label: 'Bottom' },
];
const variants = [
    { value: 'solid' as const, label: 'Solid' },
    { value: 'outline' as const, label: 'Outline' },
];
const richTextCommands: { command: string; icon: RichTextIconName; label: string }[] = [
    { command: 'bold', icon: 'bold', label: 'Bold' },
    { command: 'italic', icon: 'italic', label: 'Italic' },
    { command: 'underline', icon: 'underline', label: 'Underline' },
    { command: 'insertUnorderedList', icon: 'bulletList', label: 'Bullet list' },
    { command: 'insertOrderedList', icon: 'orderedList', label: 'Numbered list' },
    { command: 'createLink', icon: 'link', label: 'Link' },
];

function Field({ label, children, full, action, hideLabel = false, compact: compactField = false, className: extraClassName }: {
    label: string;
    children: ReactNode;
    full?: boolean;
    action?: ReactNode;
    hideLabel?: boolean;
    compact?: boolean;
    className?: string;
}) {
    const compact = compactField || /^(alignment|color|padding|radius)/i.test(label);
    const fullWidth = !compact && (full === true || (full === undefined && /^(title|link|button link)(\s|$)/i.test(label)));
    const baseClassName = fullWidth ? 'ib-field ib-field--full' : compact ? 'ib-field ib-field--quarter' : 'ib-field';
    const className = extraClassName ? `${baseClassName} ${extraClassName}` : baseClassName;
    return (
        <label className={className} style={{ display: 'grid', gap: 3, minWidth: 0, flex: fullWidth ? '0 0 100%' : undefined }}>
            {!hideLabel && (
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 4 }}>
                    <span className="ib-field-label" title={label}>{label}</span>
                    {action}
                </span>
            )}
            {children}
        </label>
    );
}

function TextField({ label, value, onChange, type = 'text', full, action, hideLabel, placeholder }: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    type?: string;
    full?: boolean;
    action?: ReactNode;
    hideLabel?: boolean;
    placeholder?: string;
}) {
    return (
        <Field label={label} full={full} action={action} hideLabel={hideLabel}>
            <input
                type={type}
                value={value}
                placeholder={placeholder}
                aria-label={hideLabel ? label : undefined}
                onChange={(event) => onChange(event.target.value)}
                style={{ ...fieldStyle, height: 32 }}
            />
        </Field>
    );
}

function toColorInputValue(value: string): string {
    const trimmed = value.trim();
    if (/^#[0-9a-f]{6}$/i.test(trimmed)) return trimmed;
    if (/^#[0-9a-f]{3}$/i.test(trimmed)) {
        return `#${trimmed[1]}${trimmed[1]}${trimmed[2]}${trimmed[2]}${trimmed[3]}${trimmed[3]}`;
    }
    return '#000000';
}

function contrastColor(value: string): string {
    const hex = toColorInputValue(value);
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return 0.299 * r + 0.587 * g + 0.114 * b > 160 ? '#111111' : '#ffffff';
}

type ColorFieldVariant = 'text' | 'background' | 'border' | 'icon';

function ColorField({ label, value, onChange, full, variant = 'background' }: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    full?: boolean;
    variant?: ColorFieldVariant;
}) {
    const filled = variant === 'background' || variant === 'border';
    const badge = variant === 'text'
        ? 'A'
        : variant === 'background'
            ? 'B'
            : variant === 'border'
                ? '-'
                : 'i';
    const swatchStyle = value
        ? (filled
            ? { background: value, color: contrastColor(value) }
            : { color: value })
        : undefined;
    return (
        <Field label={label} full={full} compact className="ib-field--color">
            <div className="ib-color-field">
                <span
                    className={[
                        'ib-color-swatch',
                        `ib-color-swatch--${variant}`,
                        !value && 'ib-color-swatch--empty',
                    ].filter(Boolean).join(' ')}
                    style={swatchStyle}
                    title={label}
                >
                    <input
                        type="color"
                        value={toColorInputValue(value)}
                        aria-label={label}
                        title={label}
                        onChange={(event) => onChange(event.target.value)}
                    />
                    <span aria-hidden="true">{badge}</span>
                </span>
                {value && (
                    <button
                        type="button"
                        className="ib-color-clear"
                        aria-label={`Clear ${label}`}
                        title={`Clear ${label}`}
                        onMouseDown={(event) => event.preventDefault()}
                        onClick={(event) => {
                            event.preventDefault();
                            onChange('');
                        }}
                    >
                        ×
                    </button>
                )}
            </div>
        </Field>
    );
}

function TextAreaField({ label, value, onChange }: {
    label: string;
    value: string;
    onChange: (value: string) => void;
}) {
    return (
        <Field label={label} full>
            <textarea value={value} rows={3} onChange={(event) => onChange(event.target.value)} style={fieldStyle} />
        </Field>
    );
}

function CheckboxField({ label, checked, onChange }: {
    label: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
}) {
    return (
        <label className="ib-field ib-field--checkbox" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} style={{ width: 12, height: 12 }} />
            <span className="ib-field-label" title={label}>{label}</span>
        </label>
    );
}

function SelectField<T extends string | number>({ label, value, options, onChange, full }: {
    label: string;
    value: T;
    options: readonly { value: T; label: string }[];
    onChange: (value: T) => void;
    full?: boolean;
}) {
    return (
        <Field label={label} full={full}>
            <select
                value={String(value)}
                onChange={(event) => {
                    const next = options.find((option) => String(option.value) === event.target.value);
                    if (next) onChange(next.value);
                }}
                style={{ ...fieldStyle, height: 32 }}
            >
                {options.map((option) => (
                    <option key={String(option.value)} value={String(option.value)}>{option.label}</option>
                ))}
            </select>
        </Field>
    );
}

const textSizes = [
    { value: '12px', label: '12' },
    { value: '14px', label: '14' },
    { value: '16px', label: '16' },
    { value: '18px', label: '18' },
    { value: '20px', label: '20' },
    { value: '24px', label: '24' },
    { value: '28px', label: '28' },
    { value: '32px', label: '32' },
    { value: '40px', label: '40' },
    { value: '48px', label: '48' },
];
const alignCommands: { command: string; icon: RichTextIconName; label: string }[] = [
    { command: 'justifyLeft', icon: 'alignLeft', label: 'Align left' },
    { command: 'justifyCenter', icon: 'alignCenter', label: 'Center' },
    { command: 'justifyRight', icon: 'alignRight', label: 'Align right' },
];

function RichTextField({ html, onChange }: { html: string; onChange: (html: string) => void }) {
    const editorRef = useRef<HTMLDivElement>(null);
    const savedRangeRef = useRef<Range | null>(null);
    const [initialHtml] = useState(() => sanitizeHtml(html));
    const [showHtml, setShowHtml] = useState(false);
    const [htmlDraft, setHtmlDraft] = useState(initialHtml);
    const [color, setColor] = useState('#000000');
    const [hasColor, setHasColor] = useState(false);
    const [fontSize, setFontSize] = useState('16px');

    const saveSelection = () => {
        const editor = editorRef.current;
        const selection = window.getSelection();
        if (!editor || !selection || selection.rangeCount === 0) return;
        try {
            const range = selection.getRangeAt(0);
            if (editor.contains(range.commonAncestorContainer)) savedRangeRef.current = range.cloneRange();
        } catch {
            // Selection can become invalid after replacing editor nodes.
        }
    };

    const restoreSelection = () => {
        const range = savedRangeRef.current;
        if (!range) return;
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
    };

    const withStyleCss = () => {
        document.execCommand('styleWithCSS', false, 'true');
    };

    const run = (command: string) => {
        restoreSelection();
        withStyleCss();
        if (command !== 'createLink') {
            document.execCommand(command);
            saveSelection();
            return;
        }
        const url = window.prompt('Link URL (https://...)');
        if (url) document.execCommand('createLink', false, url);
        saveSelection();
    };

    const applyColor = (nextColor: string) => {
        setColor(nextColor);
        setHasColor(true);
        restoreSelection();
        withStyleCss();
        document.execCommand('foreColor', false, nextColor);
        saveSelection();
    };

    const clearColor = () => {
        const editor = editorRef.current;
        if (!editor) return;
        restoreSelection();
        const selection = window.getSelection();
        if (!selection || selection.rangeCount === 0) return;
        const range = selection.getRangeAt(0);
        if (!editor.contains(range.commonAncestorContainer)) return;
        const removeColor = (element: HTMLElement) => {
            element.style.removeProperty('color');
            if (element.tagName === 'FONT') element.removeAttribute('color');
            if (element.getAttribute('style')?.trim() === '') element.removeAttribute('style');
            if (element.tagName === 'SPAN' && element.attributes.length === 0) {
                element.replaceWith(...Array.from(element.childNodes));
            }
        };
        if (range.collapsed) {
            let node = range.startContainer.nodeType === Node.ELEMENT_NODE
                ? range.startContainer as HTMLElement
                : range.startContainer.parentElement;
            while (node && node !== editor) {
                if (node.style.color || node.tagName === 'FONT') {
                    removeColor(node);
                    break;
                }
                node = node.parentElement;
            }
        } else {
            const styledElements = Array.from(editor.querySelectorAll<HTMLElement>('*')).filter((element) => (
                Boolean(element.style.color) || element.tagName === 'FONT'
            ));
            for (const element of styledElements) {
                try {
                    if (range.intersectsNode(element)) removeColor(element);
                } catch {
                    // Selection can become invalid after modifying nodes.
                }
            }
        }
        saveSelection();
        setHasColor(false);
        setColor('#000000');
    };

    const applyFontSize = (nextSize: string) => {
        setFontSize(nextSize);
        restoreSelection();
        document.execCommand('styleWithCSS', false, 'false');
        document.execCommand('fontSize', false, '7');
        const editor = editorRef.current;
        if (!editor) return;
        const spans: HTMLSpanElement[] = [];
        for (const font of Array.from(editor.querySelectorAll('font[size="7"]'))) {
            const span = document.createElement('span');
            span.style.fontSize = nextSize;
            while (font.firstChild) span.appendChild(font.firstChild);
            font.replaceWith(span);
            spans.push(span);
        }
        if (spans.length > 0) {
            const range = document.createRange();
            range.setStartBefore(spans[0]);
            range.setEndAfter(spans[spans.length - 1]);
            const selection = window.getSelection();
            selection?.removeAllRanges();
            selection?.addRange(range);
            savedRangeRef.current = range.cloneRange();
        } else {
            saveSelection();
        }
    };

    const commit = () => {
        if (!editorRef.current) return;
        const clean = sanitizeHtml(editorRef.current.innerHTML);
        onChange(clean);
        return clean;
    };

    const toggleHtml = () => {
        if (showHtml) {
            const clean = sanitizeHtml(htmlDraft);
            setHtmlDraft(clean);
            if (editorRef.current) editorRef.current.innerHTML = clean;
            onChange(clean);
            setShowHtml(false);
            return;
        }
        const current = commit() ?? sanitizeHtml(editorRef.current?.innerHTML ?? html);
        setHtmlDraft(current);
        setShowHtml(true);
    };

    return (
        <div className="ib-rte-field" style={{ display: 'grid', gap: 6, minWidth: 0, width: '100%', boxSizing: 'border-box' }}>
            <div style={{ display: showHtml ? 'none' : 'grid', gap: 6 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 4 }}>
                    {richTextCommands.map((item) => (
                        <button
                            key={item.command}
                            type="button"
                            className="ib-rte-button"
                            aria-label={item.label}
                            data-tooltip={item.label}
                            onMouseDown={(event) => event.preventDefault()}
                            onClick={() => run(item.command)}
                        >
                            <RichTextIcon name={item.icon} />
                        </button>
                    ))}
                    {alignCommands.map((item) => (
                        <button
                            key={item.command}
                            type="button"
                            className="ib-rte-button"
                            aria-label={item.label}
                            data-tooltip={item.label}
                            onMouseDown={(event) => event.preventDefault()}
                            onClick={() => run(item.command)}
                        >
                            <RichTextIcon name={item.icon} />
                        </button>
                    ))}
                    <span className="ib-rte-color-group">
                        <span
                            className={hasColor
                                ? 'ib-color-swatch ib-color-swatch--text'
                                : 'ib-color-swatch ib-color-swatch--text ib-color-swatch--empty'}
                            style={hasColor ? { color } : undefined}
                            title="Text color"
                        >
                            <input
                                type="color"
                                value={color}
                                aria-label="Text color"
                                title="Text color"
                                onMouseDown={saveSelection}
                                onChange={(event) => applyColor(event.target.value)}
                            />
                            <span aria-hidden="true">A</span>
                        </span>
                        {hasColor && (
                            <button
                                type="button"
                                className="ib-color-clear"
                                aria-label="Clear text color"
                                title="Clear text color"
                                onMouseDown={(event) => event.preventDefault()}
                                onClick={clearColor}
                            >
                                ×
                            </button>
                        )}
                    </span>
                    <select
                        value={fontSize}
                        aria-label="Font size"
                        title="Font size"
                        onMouseDown={saveSelection}
                        onChange={(event) => applyFontSize(event.target.value)}
                        style={{ ...fieldStyle, width: 60, flex: '0 0 60px', height: 28, minHeight: 0, padding: '0 4px', fontSize: 12, borderRadius: 6, lineHeight: 'normal' }}
                    >
                        {textSizes.map((size) => (
                            <option key={size.value} value={size.value}>{size.label}px</option>
                        ))}
                    </select>
                    <button
                        type="button"
                        className="ib-rte-button"
                        aria-label="Edit HTML"
                        data-tooltip="Edit HTML"
                        onMouseDown={(event) => event.preventDefault()}
                        onClick={toggleHtml}
                    >
                        <RichTextIcon name="html" />
                    </button>
                </div>
                <div
                    ref={editorRef}
                    contentEditable
                    suppressContentEditableWarning
                    dangerouslySetInnerHTML={{ __html: initialHtml }}
                    onMouseUp={saveSelection}
                    onKeyUp={saveSelection}
                    onBlur={() => {
                        saveSelection();
                        commit();
                    }}
                    style={{ minHeight: 60, padding: 8, background: '#fff', border: '1px solid #cfcfcf', borderRadius: 6 }}
                />
            </div>
            {showHtml && (
                <>
                    <textarea
                        value={htmlDraft}
                        rows={8}
                        spellCheck={false}
                        onChange={(event) => setHtmlDraft(event.target.value)}
                        style={{
                            ...fieldStyle,
                            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                            fontSize: 12,
                        }}
                    />
                    <div style={{ display: 'flex', gap: 4 }}>
                        <button
                            type="button"
                            className="ib-rte-button"
                            aria-label="Apply HTML"
                            data-tooltip="Apply HTML"
                            onMouseDown={(event) => event.preventDefault()}
                            onClick={toggleHtml}
                        >
                            <RichTextIcon name="check" />
                        </button>
                        <button
                            type="button"
                            className="ib-rte-button"
                            aria-label="Cancel"
                            data-tooltip="Cancel"
                            onMouseDown={(event) => event.preventDefault()}
                            onClick={() => {
                                setHtmlDraft(sanitizeHtml(editorRef.current?.innerHTML ?? html));
                                setShowHtml(false);
                            }}
                        >
                            <RichTextIcon name="close" />
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}

type ImageSource = {
    assetId: number | null;
    url: string;
    alt: string;
};

function ImageSourceFields({ appBridge, value, onChange }: {
    appBridge: AppBridge;
    value: ImageSource;
    onChange: (next: ImageSource) => void;
}) {
    const { openAssetChooser } = useAssetChooser(appBridge);

    const chooseAsset = () => openAssetChooser(([asset]) => {
        if (!asset) return;
        onChange({ assetId: asset.id, url: asset.previewUrl, alt: asset.alternativeText ?? asset.title });
    }, {
        objectTypes: [AssetChooserObjectType.ImageVideo],
        multiSelection: false,
        selectedValueId: value.assetId ?? undefined,
    });

    return (
        <>
            <button type="button" className="ib-add-element-button" onClick={chooseAsset}>Choose image from Frontify</button>
            <TextField label="Image URL" hideLabel placeholder="Image URL" value={value.url} onChange={(url) => onChange({ ...value, url, assetId: null })} />
            <TextField label="Alt text" value={value.alt} onChange={(alt) => onChange({ ...value, alt })} />
        </>
    );
}

function ImageFields({ appBridge, element, onChange }: {
    appBridge: AppBridge;
    element: ImageElement;
    onChange: (next: BlockElement) => void;
}) {
    return (
        <>
            <ImageSourceFields appBridge={appBridge} value={element} onChange={(source) => onChange({ ...element, ...source })} />
            <SelectField
                label="Image size"
                value={element.sizeMode}
                options={imageSizeModes}
                onChange={(sizeMode) => onChange({ ...element, sizeMode })}
            />
            {element.sizeMode === 'fixed' && (
                <>
                    <TextField
                        label="Image width"
                        value={element.imageWidth}
                        placeholder="auto or 200px"
                        onChange={(imageWidth) => onChange({ ...element, imageWidth })}
                    />
                    <TextField
                        label="Image height"
                        value={element.imageHeight}
                        placeholder="auto or 150px"
                        onChange={(imageHeight) => onChange({ ...element, imageHeight })}
                    />
                </>
            )}
            <TextField
                label="Container height"
                value={element.height}
                placeholder="auto or 300px"
                onChange={(height) => onChange({ ...element, height })}
            />
            <ColorField
                label="Border"
                variant="border"
                value={element.borderColor}
                onChange={(borderColor) => onChange({ ...element, borderColor })}
            />
            <TextField
                label="Border width"
                value={element.borderWidth}
                onChange={(borderWidth) => onChange({ ...element, borderWidth })}
            />
            <AlignField label="Horizontal alignment" value={element.align} onChange={(align) => onChange({ ...element, align })} />
            <SelectField
                label="Vertical alignment"
                value={element.verticalAlign}
                options={verticalAligns}
                onChange={(verticalAlign) => onChange({ ...element, verticalAlign })}
            />
        </>
    );
}

function CardFields({ appBridge, element, onChange }: {
    appBridge: AppBridge;
    element: CardElement;
    onChange: (next: BlockElement) => void;
}) {
    return (
        <>
            <CheckboxField label="Show image" checked={element.showImage} onChange={(showImage) => onChange({ ...element, showImage })} />
            {element.showImage && (
                <>
                    <ImageSourceFields appBridge={appBridge} value={element} onChange={(source) => onChange({ ...element, ...source })} />
                    <SelectField
                        label="Image position"
                        value={element.imagePosition}
                        options={cardImagePositions}
                        onChange={(imagePosition) => onChange({ ...element, imagePosition })}
                    />
                    {(element.imagePosition === 'left' || element.imagePosition === 'right') && (
                        <SelectField
                            label="Image width"
                            value={element.imageSize}
                            options={cardImageSizes}
                            onChange={(imageSize) => onChange({ ...element, imageSize })}
                        />
                    )}
                </>
            )}
            <div className="ib-card-title-row">
                <TextField label="Title" full={false} value={element.title} onChange={(title) => onChange({ ...element, title })} />
                <SelectField
                    label="Title size"
                    full={false}
                    value={element.titleLevel}
                    options={cardTitleLevels}
                    onChange={(titleLevel) => onChange({ ...element, titleLevel })}
                />
                <TextField
                    label="Card height"
                    value={element.height}
                    placeholder="auto or 300px"
                    onChange={(height) => onChange({ ...element, height })}
                />
                <AlignField label="Horizontal alignment" value={element.align} onChange={(align) => onChange({ ...element, align })} />
            </div>
            <RichTextField html={element.text} onChange={(text) => onChange({ ...element, text })} />
            <TextField label="Button text (empty = no button)" value={element.buttonLabel} onChange={(buttonLabel) => onChange({ ...element, buttonLabel })} />
            <TextField label="Button link" value={element.buttonUrl} onChange={(buttonUrl) => onChange({ ...element, buttonUrl })} />
            <TextField
                label="Button padding"
                value={element.buttonPadding}
                placeholder="12px 24px"
                onChange={(buttonPadding) => onChange({ ...element, buttonPadding })}
            />
            <TextField
                label="Button radius"
                value={element.buttonRadius}
                placeholder="4px"
                onChange={(buttonRadius) => onChange({ ...element, buttonRadius })}
            />
            <div className="ib-card-button-fields">
                <ColorField label="Button" variant="text" value={element.buttonTextColor} onChange={(buttonTextColor) => onChange({ ...element, buttonTextColor })} />
                <ColorField label="Button" variant="background" value={element.accentColor} onChange={(accentColor) => onChange({ ...element, accentColor })} />
                <ColorField
                    label="Button"
                    variant="border"
                    value={element.buttonBorderColor}
                    onChange={(buttonBorderColor) => onChange({ ...element, buttonBorderColor })}
                />
                <TextField
                    label="Button border width"
                    value={element.buttonBorderWidth}
                    placeholder="2px"
                    onChange={(buttonBorderWidth) => onChange({ ...element, buttonBorderWidth })}
                />
            </div>
        </>
    );
}

function TabsFields({ element, onChange }: {
    element: TabsElement;
    onChange: (next: BlockElement) => void;
}) {
    const update = (tabs: TabsElement['tabs']) => onChange({ ...element, tabs });

    return (
        <>
            <ColorField label="Tabs" variant="text" value={element.textColor} onChange={(textColor) => onChange({ ...element, textColor })} />
            <ColorField label="Line" variant="border" value={element.lineColor} onChange={(lineColor) => onChange({ ...element, lineColor })} />
            {element.tabs.map((tab, index) => (
                <div key={tab.id} style={{ ...panelStyle, background: '#ffffff', flex: '0 0 100%', minWidth: 0, boxSizing: 'border-box' }}>
                    <TextField
                        label={`Tab ${index + 1} title`}
                        value={tab.title}
                        full
                        action={element.tabs.length > 1 ? (
                            <IconButton icon="trash" label="Delete tab" onClick={() => update(element.tabs.filter((item) => item.id !== tab.id))} />
                        ) : undefined}
                        onChange={(title) => update(element.tabs.map((item) => (item.id === tab.id ? { ...item, title } : item)))}
                    />
                    <div className="ib-rte-group" style={{ display: 'grid', gap: 3, minWidth: 0 }}>
                        <span className="ib-field-label" title="Content">Content</span>
                        <RichTextField
                            html={tab.text}
                            onChange={(text) => update(element.tabs.map((item) => (item.id === tab.id ? { ...item, text } : item)))}
                        />
                    </div>
                </div>
            ))}
            {element.tabs.length < 6 && (
                <IconButton
                    icon="plus"
                    label="Add tab"
                    onClick={() => update([...element.tabs, { id: createId(), title: `Tab ${element.tabs.length + 1}`, text: '<p>Content.</p>' }])}
                />
            )}
        </>
    );
}

function TableFields({ element, onChange }: {
    element: TableElement;
    onChange: (next: BlockElement) => void;
}) {
    const columns = Math.max(1, ...element.rows.map((row) => row.length));
    const columnWidths = Array.from({ length: columns }, (_, index) => element.columnWidths?.[index] ?? '');
    const cellColors = element.rows.map((row, rowIndex) => Array.from(
        { length: columns },
        (_, columnIndex) => element.cellColors?.[rowIndex]?.[columnIndex] ?? '',
    ));
    const cellTextColors = element.rows.map((row, rowIndex) => Array.from(
        { length: columns },
        (_, columnIndex) => element.cellTextColors?.[rowIndex]?.[columnIndex] ?? '',
    ));
    const columnFontSizes = Array.from({ length: columns }, (_, index) => element.columnFontSizes?.[index] ?? '');

    const updateColumnWidth = (columnIndex: number, value: string) => {
        onChange({
            ...element,
            columnWidths: columnWidths.map((width, index) => (index === columnIndex ? value : width)),
        });
    };

    const updateCellColor = (rowIndex: number, columnIndex: number, color: string) => {
        onChange({
            ...element,
            cellColors: cellColors.map((row, r) => row.map((current, c) => (
                r === rowIndex && c === columnIndex ? color : current
            ))),
        });
    };

    const updateCellTextColor = (rowIndex: number, columnIndex: number, color: string) => {
        onChange({
            ...element,
            cellTextColors: cellTextColors.map((row, r) => row.map((current, c) => (
                r === rowIndex && c === columnIndex ? color : current
            ))),
        });
    };

    const updateColumnFontSize = (columnIndex: number, size: string) => {
        onChange({
            ...element,
            columnFontSizes: columnFontSizes.map((current, index) => (index === columnIndex ? size : current)),
        });
    };

    const updateCell = (rowIndex: number, columnIndex: number, value: string) => {
        onChange({
            ...element,
            rows: element.rows.map((row, r) => (r === rowIndex
                ? row.map((cell, c) => (c === columnIndex ? value : cell))
                : row)),
        });
    };

    const addRow = () => onChange({
        ...element,
        rows: [...element.rows, new Array(columns).fill('')],
        cellColors: [...cellColors, new Array(columns).fill('')],
        cellTextColors: [...cellTextColors, new Array(columns).fill('')],
    });

    const removeRow = (rowIndex: number) => {
        if (element.rows.length <= 1) return;
        onChange({
            ...element,
            rows: element.rows.filter((_, index) => index !== rowIndex),
            cellColors: cellColors.filter((_, index) => index !== rowIndex),
            cellTextColors: cellTextColors.filter((_, index) => index !== rowIndex),
        });
    };

    const addColumn = () => onChange({
        ...element,
        rows: element.rows.map((row) => [...row, '']),
        columnWidths: [...columnWidths, ''],
        columnFontSizes: [...columnFontSizes, ''],
        cellColors: cellColors.map((row) => [...row, '']),
        cellTextColors: cellTextColors.map((row) => [...row, '']),
    });

    const removeColumn = () => {
        if (columns <= 1) return;
        onChange({
            ...element,
            rows: element.rows.map((row) => row.slice(0, -1)),
            columnWidths: columnWidths.slice(0, -1),
            columnFontSizes: columnFontSizes.slice(0, -1),
            cellColors: cellColors.map((row) => row.slice(0, -1)),
            cellTextColors: cellTextColors.map((row) => row.slice(0, -1)),
        });
    };

    return (
        <>
            <div className="ib-table-fields">
                <TextField
                    label="Table width"
                    value={element.width}
                    placeholder="auto, 400px or 80%"
                    onChange={(width) => onChange({ ...element, width })}
                />
                <ColorField label="Border" variant="border" value={element.borderColor} onChange={(borderColor) => onChange({ ...element, borderColor })} />
                <TextField label="Border width" value={element.borderWidth} onChange={(borderWidth) => onChange({ ...element, borderWidth })} />
                <TextField label="Cell padding" value={element.cellPadding} onChange={(cellPadding) => onChange({ ...element, cellPadding })} />
            </div>
            <div style={{ display: 'grid', gap: 6, flex: '0 0 100%', minWidth: 0 }}>
                <span className="ib-field-label" title="Table content (HTML)">Table content (HTML)</span>
                <div style={{ overflowX: 'auto' }}>
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: `repeat(${columns}, minmax(120px, 1fr)) auto`,
                            gap: 4,
                            alignItems: 'center',
                        }}
                    >
                        {columnWidths.map((columnWidth, columnIndex) => (
                            <div key={`column-width-${columnIndex}`} style={{ display: 'flex', alignItems: 'center', gap: 4, minWidth: 0 }}>
                                <input
                                    type="text"
                                    value={columnWidth}
                                    placeholder="auto"
                                    title={`Column ${columnIndex + 1} width (px, % or auto)`}
                                    aria-label={`Column ${columnIndex + 1} width`}
                                    onChange={(event) => updateColumnWidth(columnIndex, event.target.value)}
                                    style={{ ...fieldStyle, flex: '1 1 auto', width: 'auto', minWidth: 0, minHeight: 0, height: 26, padding: '0 4px', fontSize: 10, textAlign: 'center' }}
                                />
                                <select
                                    className="ib-table-cell-size"
                                    value={columnFontSizes[columnIndex] ?? ''}
                                    aria-label={`Column ${columnIndex + 1} font size`}
                                    title="Column font size"
                                    onChange={(event) => updateColumnFontSize(columnIndex, event.target.value)}
                                >
                                    <option value="">Auto</option>
                                    {textSizes.map((size) => (
                                        <option key={size.value} value={size.value}>{size.label}px</option>
                                    ))}
                                </select>
                            </div>
                        ))}
                        <span />
                        {element.rows.map((row, rowIndex) => (
                            <Fragment key={rowIndex}>
                                {Array.from({ length: columns }, (_, columnIndex) => {
                                    const cellColor = cellColors[rowIndex]?.[columnIndex] ?? '';
                                    const cellTextColor = cellTextColors[rowIndex]?.[columnIndex] ?? '';
                                    return (
                                        <div key={columnIndex} style={{ display: 'flex', alignItems: 'center', gap: 4, minWidth: 0 }}>
                                            <textarea
                                                rows={2}
                                                spellCheck={false}
                                                value={row[columnIndex] ?? ''}
                                                aria-label={`Row ${rowIndex + 1}, column ${columnIndex + 1}`}
                                                onChange={(event) => updateCell(rowIndex, columnIndex, event.target.value)}
                                                style={{ ...fieldStyle, flex: '1 1 auto', minWidth: 0, minHeight: 0, lineHeight: 1.3, resize: 'vertical' }}
                                            />
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 2, flex: '0 0 auto' }}>
                                                <div className="ib-table-cell-color-group">
                                                    <label
                                                        className={cellColor ? 'ib-table-cell-color' : 'ib-table-cell-color ib-table-cell-color--empty'}
                                                        style={cellColor ? { background: cellColor, color: contrastColor(cellColor) } : undefined}
                                                        title="Cell background color (empty = no color)"
                                                    >
                                                        <input
                                                            type="color"
                                                            value={cellColor || '#000000'}
                                                            aria-label={`Row ${rowIndex + 1}, column ${columnIndex + 1} background color`}
                                                            onChange={(event) => updateCellColor(rowIndex, columnIndex, event.target.value)}
                                                        />
                                                        <span aria-hidden="true">B</span>
                                                    </label>
                                                    {cellColor && (
                                                        <button
                                                            type="button"
                                                            className="ib-color-clear"
                                                            aria-label={`Clear row ${rowIndex + 1}, column ${columnIndex + 1} background color`}
                                                            title="Clear background color"
                                                            onClick={() => updateCellColor(rowIndex, columnIndex, '')}
                                                        >
                                                            ×
                                                        </button>
                                                    )}
                                                </div>
                                                <div className="ib-table-cell-color-group">
                                                    <label
                                                        className={cellTextColor
                                                            ? 'ib-table-cell-color ib-table-cell-color--text'
                                                            : 'ib-table-cell-color ib-table-cell-color--text ib-table-cell-color--empty'}
                                                        style={{ color: cellTextColor || '#444444' }}
                                                        title="Cell text color (empty = no color)"
                                                    >
                                                        <input
                                                            type="color"
                                                            value={cellTextColor || '#000000'}
                                                            aria-label={`Row ${rowIndex + 1}, column ${columnIndex + 1} text color`}
                                                            onChange={(event) => updateCellTextColor(rowIndex, columnIndex, event.target.value)}
                                                        />
                                                        <span aria-hidden="true">A</span>
                                                    </label>
                                                    {cellTextColor && (
                                                        <button
                                                            type="button"
                                                            className="ib-color-clear"
                                                            aria-label={`Clear row ${rowIndex + 1}, column ${columnIndex + 1} text color`}
                                                            title="Clear text color"
                                                            onClick={() => updateCellTextColor(rowIndex, columnIndex, '')}
                                                        >
                                                            ×
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                                <IconButton
                                    icon="trash"
                                    label="Delete row"
                                    disabled={element.rows.length <= 1}
                                    onClick={() => removeRow(rowIndex)}
                                />
                            </Fragment>
                        ))}
                    </div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    <button type="button" className="ib-add-element-button" onClick={addRow}>Add row</button>
                    <button type="button" className="ib-add-element-button" onClick={addColumn}>Add column</button>
                    <button type="button" className="ib-add-element-button" disabled={columns <= 1} onClick={removeColumn}>Remove column</button>
                </div>
            </div>
        </>
    );
}

function ElementFields({ appBridge, element, onChange }: {
    appBridge: AppBridge;
    element: BlockElement;
    onChange: (next: BlockElement) => void;
}) {
    switch (element.type) {
        case 'heading':
            return (
                <>
                    <TextField label="Text" value={element.text} onChange={(text) => onChange({ ...element, text })} />
                    <div className="ib-heading-fields">
                        <SelectField label="Level" value={element.level} options={headingLevels} onChange={(level) => onChange({ ...element, level })} />
                        <AlignField label="Alignment" value={element.align} onChange={(align) => onChange({ ...element, align })} />
                        <ColorField label="Title" variant="text" value={element.color} onChange={(color) => onChange({ ...element, color })} />
                    </div>
                </>
            );
        case 'text':
            return (
                <>
                    <RichTextField html={element.html} onChange={(html) => onChange({ ...element, html })} />
                    <ColorField label="Content" variant="text" value={element.color} onChange={(color) => onChange({ ...element, color })} />
                </>
            );
        case 'image':
            return <ImageFields appBridge={appBridge} element={element} onChange={onChange} />;
        case 'button':
            return (
                <>
                    <TextField label="Text" value={element.label} onChange={(label) => onChange({ ...element, label })} />
                    <TextField label="Link" value={element.url} onChange={(url) => onChange({ ...element, url })} />
                    <AlignField label="Horizontal alignment" value={element.align} onChange={(align) => onChange({ ...element, align })} />
                    <SelectField label="Style" value={element.variant} options={variants} onChange={(variant) => onChange({ ...element, variant })} />
                    <ColorField label="Button" variant="background" value={element.color} onChange={(color) => onChange({ ...element, color })} />
                    <ColorField label="Button" variant="text" value={element.textColor} onChange={(textColor) => onChange({ ...element, textColor })} />
                </>
            );
        case 'divider':
            return (
                <>
                    <ColorField label="Line" variant="border" value={element.color} onChange={(color) => onChange({ ...element, color })} />
                    <TextField label="Thickness" value={element.thickness} onChange={(thickness) => onChange({ ...element, thickness })} />
                    <TextField label="Vertical spacing" value={element.spacing} onChange={(spacing) => onChange({ ...element, spacing })} />
                </>
            );
        case 'quote':
            return (
                <>
                    <TextField label="Quote" value={element.text} onChange={(text) => onChange({ ...element, text })} />
                    <TextField label="Author" value={element.author} onChange={(author) => onChange({ ...element, author })} />
                    <ColorField label="Quote" variant="text" value={element.color} onChange={(color) => onChange({ ...element, color })} />
                    <ColorField label="Bar" variant="border" value={element.borderColor} onChange={(borderColor) => onChange({ ...element, borderColor })} />
                </>
            );
        case 'video':
            return (
                <>
                    <TextField label="YouTube or Vimeo URL" value={element.url} onChange={(url) => onChange({ ...element, url })} />
                    <SelectField label="Aspect ratio" value={element.ratio} options={videoRatios} onChange={(ratio) => onChange({ ...element, ratio })} />
                </>
            );
        case 'accordion':
            return (
                <>
                    <TextField label="Title" value={element.title} onChange={(title) => onChange({ ...element, title })} />
                    <RichTextField html={element.text} onChange={(text) => onChange({ ...element, text })} />
                    <ColorField label="Header" variant="text" value={element.textColor} onChange={(textColor) => onChange({ ...element, textColor })} />
                    <CheckboxField label="Open by default" checked={element.open} onChange={(open) => onChange({ ...element, open })} />
                </>
            );
        case 'spacer':
            return <TextField label="Height" value={element.height} onChange={(height) => onChange({ ...element, height })} />;
        case 'table':
            return <TableFields element={element} onChange={onChange} />;
        case 'icon':
            return (
                <>
                    <div className="ib-icon-fields">
                        <SelectField
                            label="Icon"
                            value={element.name}
                            options={iconNames.map((name) => ({ value: name, label: iconLabels[name] }))}
                            onChange={(name) => onChange({ ...element, name })}
                        />
                        <TextField label="Size" value={element.size} onChange={(size) => onChange({ ...element, size })} />
                        <ColorField label="Icon" variant="icon" value={element.color} onChange={(color) => onChange({ ...element, color })} />
                        <ColorField label="Icon" variant="background" value={element.iconBackground} onChange={(iconBackground) => onChange({ ...element, iconBackground })} />
                        <TextField label="Icon radius" value={element.iconRadius} onChange={(iconRadius) => onChange({ ...element, iconRadius })} />
                    </div>
                    <CheckboxField label="Fill" checked={element.fill} onChange={(fill) => onChange({ ...element, fill })} />
                    <AlignField label="Horizontal alignment" value={element.align} onChange={(align) => onChange({ ...element, align })} />
                    <div className="ib-rte-group" style={{ display: 'grid', gap: 3, minWidth: 0 }}>
                        <span className="ib-field-label" title="Rich text">Rich text</span>
                        <RichTextField html={element.text} onChange={(text) => onChange({ ...element, text })} />
                    </div>
                    <SelectField
                        label="Vertical alignment between icon and text"
                        value={element.textVerticalAlign}
                        options={verticalAligns}
                        onChange={(textVerticalAlign) => onChange({ ...element, textVerticalAlign })}
                    />
                </>
            );
        case 'tabs':
            return <TabsFields element={element} onChange={onChange} />;
        case 'card':
            return <CardFields appBridge={appBridge} element={element} onChange={onChange} />;
    }
}

function elementLabel(element: BlockElement): string {
    return elementTypes.find((item) => item.value === element.type)?.label ?? element.type;
}

export function ElementToolbar({ element, index, total, open, canPaste, onToggle, onCopy, onPaste, onMove, onRemove }: {
    element: BlockElement;
    index: number;
    total: number;
    open: boolean;
    canPaste: boolean;
    onToggle: () => void;
    onCopy: () => void;
    onPaste: () => void;
    onMove: (direction: -1 | 1) => void;
    onRemove: () => void;
}) {
    return (
        <div className="ib-element-tools">
            <strong className="ib-element-tools-label">[{elementLabel(element)}]</strong>
            <span style={{ display: 'flex', gap: 4 }}>
                <IconButton icon="settings" label="Configure" expanded={open} onClick={onToggle} />
                <IconButton icon="copy" label="Copy element" onClick={onCopy} />
                {canPaste && <IconButton icon="paste" label="Paste above" onClick={onPaste} />}
                <IconButton icon="up" label="Move up" disabled={index === 0} onClick={() => onMove(-1)} />
                <IconButton icon="down" label="Move down" disabled={index === total - 1} onClick={() => onMove(1)} />
                <IconButton icon="trash" label="Delete" onClick={onRemove} />
            </span>
        </div>
    );
}

function usePanelDrag() {
    const [offset, setOffset] = useState({ x: 0, y: 0 });
    const [dragging, setDragging] = useState(false);
    const dragRef = useRef<{ pointerId: number; startX: number; startY: number; originX: number; originY: number } | null>(null);

    const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
        if ((event.target as HTMLElement).closest('button, input, select, textarea, a')) return;
        event.preventDefault();
        event.currentTarget.setPointerCapture(event.pointerId);
        dragRef.current = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            originX: offset.x,
            originY: offset.y,
        };
        setDragging(true);
    };

    const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
        const drag = dragRef.current;
        if (!drag || drag.pointerId !== event.pointerId) return;
        setOffset({
            x: drag.originX + event.clientX - drag.startX,
            y: drag.originY + event.clientY - drag.startY,
        });
    };

    const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
        if (!dragRef.current) return;
        dragRef.current = null;
        setDragging(false);
        try {
            event.currentTarget.releasePointerCapture(event.pointerId);
        } catch {
            // El puntero ya puede haberse liberado.
        }
    };

    return {
        dragging,
        style: { transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))` },
        handleProps: {
            onPointerDown,
            onPointerMove,
            onPointerUp: endDrag,
            onPointerCancel: endDrag,
        },
    };
}

export function ElementPanel({ appBridge, element, onChange, onClose }: {
    appBridge: AppBridge;
    element: BlockElement;
    onChange: (next: BlockElement) => void;
    onClose: () => void;
}) {
    const { dragging, style, handleProps } = usePanelDrag();

    return (
        <div
            className={dragging ? 'ib-element-panel ib-panel-dragging' : 'ib-element-panel'}
            style={style}
        >
            <div className="ib-panel-header" {...handleProps}>
                <strong>Configure {elementLabel(element).toLowerCase()}</strong>
                <IconButton icon="close" label="Close settings" tooltip={false} onClick={onClose} />
            </div>
            <ElementFields appBridge={appBridge} element={element} onChange={onChange} />
            <div className="ib-element-common-fields">
                <ColorField
                    label={element.type === 'accordion' ? 'Header' : 'Container'}
                    variant="background"
                    value={element.background}
                    onChange={(background) => onChange({ ...element, background })}
                />
                <TextField
                    label={element.type === 'accordion' ? 'Padding (header)' : 'Padding'}
                    value={element.padding}
                    onChange={(padding) => onChange({ ...element, padding })}
                />
                <TextField
                    label={element.type === 'accordion' ? 'Corner radius (header)' : 'Corner radius'}
                    value={element.radius}
                    onChange={(radius) => onChange({ ...element, radius })}
                />
            </div>
        </div>
    );
}

export function ColumnEditor({ width, style, onWidthChange, onStyleChange, onAddElement, onClose }: {
    width: number;
    style: ColumnStyle;
    onWidthChange: (width: number) => void;
    onStyleChange: (change: Partial<ColumnStyle>) => void;
    onAddElement: (type: ElementType) => void;
    onClose: () => void;
}) {
    const { dragging, style: dragStyle, handleProps } = usePanelDrag();

    return (
        <div
            className={dragging ? 'ib-column-panel ib-panel-dragging' : 'ib-column-panel'}
            style={dragStyle}
        >
            <div className="ib-panel-header" {...handleProps}>
                <strong>Column settings</strong>
                <IconButton icon="close" label="Close settings" tooltip={false} onClick={onClose} />
            </div>
            <TextField
                label="Aspect ratio"
                type="number"
                value={String(width)}
                onChange={(value) => {
                    const next = Number(value);
                    if (next > 0) onWidthChange(next);
                }}
            />
            <TextField label="Gap" value={style.elementGap} onChange={(elementGap) => onStyleChange({ elementGap })} />
            <TextField label="Margin" value={style.margin} onChange={(margin) => onStyleChange({ margin })} />
            <SelectField
                label="Vertical alignment"
                value={style.verticalAlign}
                options={verticalAligns}
                onChange={(verticalAlign) => onStyleChange({ verticalAlign })}
            />
            <TextField label="Mobile order" type="number" value={style.mobileOrder} onChange={(mobileOrder) => onStyleChange({ mobileOrder })} />
            <CheckboxField label="Hide on desktop" checked={style.hideOnDesktop} onChange={(hideOnDesktop) => onStyleChange({ hideOnDesktop })} />
            <CheckboxField label="Hide on mobile" checked={style.hideOnMobile} onChange={(hideOnMobile) => onStyleChange({ hideOnMobile })} />
            <div className="ib-add-element-section" style={{ display: 'grid', gap: 4 }}>
                <span>Add element</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                    {elementTypes.map((item) => (
                        <button
                            key={item.value}
                            type="button"
                            className="ib-add-element-button"
                            onClick={() => onAddElement(item.value)}
                        >
                            + {item.label}
                        </button>
                    ))}
                </div>
            </div>
            <div className="ib-column-common-fields">
                <ColorField label="Column" variant="background" value={style.background} onChange={(background) => onStyleChange({ background })} />
                <TextField label="Padding" value={style.padding} onChange={(padding) => onStyleChange({ padding })} />
                <ColorField label="Border" variant="border" value={style.borderColor} onChange={(borderColor) => onStyleChange({ borderColor })} />
                <TextField label="Border width" value={style.borderWidth} onChange={(borderWidth) => onStyleChange({ borderWidth })} />
                <TextField label="Corner radius" value={style.radius} onChange={(radius) => onStyleChange({ radius })} />
            </div>
        </div>
    );
}
