import { createElement, useState, type CSSProperties } from 'react';

import type { BlockElement, CardElement, IconName, TabItem } from './model';

const iconPaths: Record<IconName, string> = {
    check: 'M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
    star: 'M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z',
    heart: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
    arrow: 'M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z',
    info: 'M11 7h2v2h-2zm0 4h2v6h-2zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z',
};

function TabsView({ tabs, textColor, lineColor }: { tabs: TabItem[]; textColor?: string; lineColor?: string }) {
    const [active, setActive] = useState(0);
    const current = tabs[Math.min(active, tabs.length - 1)];
    const accent = lineColor || '#7059d7';

    return (
        <div style={{ color: textColor || undefined }}>
            <div
                role="tablist"
                style={{
                    display: 'flex',
                    flexWrap: 'nowrap',
                    overflowX: 'auto',
                    borderBottom: '1px solid #dddddd',
                }}
            >
                {tabs.map((tab, index) => (
                    <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={index === active}
                        onClick={() => setActive(index)}
                        style={{
                            flex: '0 0 auto',
                            whiteSpace: 'nowrap',
                            padding: '8px 12px',
                            border: 0,
                            borderBottom: index === active ? `2px solid ${accent}` : '2px solid transparent',
                            background: 'none',
                            color: 'inherit',
                            cursor: 'pointer',
                            fontWeight: index === active ? 600 : 400,
                        }}
                    >
                        {tab.title}
                    </button>
                ))}
            </div>
            <div
                role="tabpanel"
                style={{ marginTop: 12 }}
                dangerouslySetInnerHTML={{ __html: sanitizeHtml(current?.text ?? '') }}
            />
        </div>
    );
}

const allowedTags = new Set([
    'P', 'BR', 'B', 'STRONG', 'I', 'EM', 'U', 'S', 'UL', 'OL', 'LI', 'A', 'DIV', 'SPAN',
    'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'BLOCKQUOTE', 'CODE', 'PRE', 'SMALL', 'SUB', 'SUP',
]);
const allowedStyleProperties = new Set([
    'color', 'background', 'background-color',
    'font-size', 'font-weight', 'font-style', 'font-family', 'line-height', 'letter-spacing',
    'text-align', 'text-decoration', 'text-decoration-color', 'text-decoration-line', 'text-transform',
    'white-space', 'word-spacing', 'vertical-align',
    'padding', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left',
    'margin', 'margin-top', 'margin-right', 'margin-bottom', 'margin-left',
    'border', 'border-width', 'border-style', 'border-color', 'border-radius',
    'border-top', 'border-right', 'border-bottom', 'border-left',
    'border-top-width', 'border-right-width', 'border-bottom-width', 'border-left-width',
    'border-top-style', 'border-right-style', 'border-bottom-style', 'border-left-style',
    'border-top-color', 'border-right-color', 'border-bottom-color', 'border-left-color',
    'border-top-left-radius', 'border-top-right-radius', 'border-bottom-left-radius', 'border-bottom-right-radius',
    'display', 'opacity', 'box-shadow', 'width', 'max-width', 'min-width', 'height', 'max-height', 'min-height',
]);
const blockedTags = new Set(['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT']);
const unsafeCssValue = /url\s*\(|expression\s*\(|javascript:|@import|var\s*\(|behavior\s*:|-moz-binding/i;

function sanitizeStyle(style: CSSStyleDeclaration): Array<[string, string]> {
    const clean: Array<[string, string]> = [];
    for (const property of Array.from(style)) {
        if (!allowedStyleProperties.has(property)) continue;
        const value = style.getPropertyValue(property).trim();
        if (!value || unsafeCssValue.test(value) || !CSS.supports(property, value)) continue;
        clean.push([property, value]);
    }
    return clean;
}

function cleanNode(parent: Node): void {
    for (const child of Array.from(parent.childNodes)) {
        if (child.nodeType === Node.TEXT_NODE) continue;
        if (!(child instanceof HTMLElement) || blockedTags.has(child.tagName)) {
            child.remove();
            continue;
        }
        if (!allowedTags.has(child.tagName)) {
            cleanNode(child);
            child.replaceWith(...Array.from(child.childNodes));
            continue;
        }
        const isLink = child.tagName === 'A';
        const styles = sanitizeStyle(child.style);
        for (const attribute of Array.from(child.attributes)) {
            if (isLink && attribute.name === 'href') continue;
            child.removeAttribute(attribute.name);
        }
        if (isLink) {
            const href = (child.getAttribute('href') ?? '').trim();
            const compact = href.replace(/\s+/g, '');
            if (!href || /^(javascript|vbscript|data):/i.test(compact)) {
                child.removeAttribute('href');
            } else {
                child.setAttribute('href', href);
                child.setAttribute('target', '_blank');
                child.setAttribute('rel', 'noopener noreferrer');
            }
        }
        for (const [property, value] of styles) {
            child.style.setProperty(property, value);
        }
        cleanNode(child);
    }
}

export function sanitizeHtml(html: string): string {
    const template = document.createElement('template');
    template.innerHTML = html;
    cleanNode(template.content);
    return template.innerHTML;
}

function buttonStyle(element: { variant: 'solid' | 'outline'; color: string; textColor: string; radius: string }): CSSProperties {
    const solid = element.variant === 'solid';
    return {
        display: 'inline-block',
        padding: '12px 24px',
        borderRadius: element.radius,
        border: `2px solid ${element.color}`,
        background: solid ? element.color : 'transparent',
        color: solid ? element.textColor : element.color,
        textDecoration: 'none',
        fontWeight: 600,
    };
}

function CardView({ card }: { card: CardElement }) {
    return (
        <div style={{ background: card.background || undefined, borderRadius: card.radius, overflow: 'hidden' }}>
            {card.showImage && card.url && (
                <img src={card.url} alt={card.alt} style={{ display: 'block', width: '100%', height: 'auto' }} />
            )}
            <div style={{ display: 'grid', gap: 8, padding: 16, textAlign: card.align }}>
                {card.title && <h3 style={{ margin: 0 }}>{card.title}</h3>}
                {card.text && <p style={{ margin: 0 }}>{card.text}</p>}
                {card.buttonLabel && (
                    <a
                        href={card.buttonUrl || undefined}
                        style={{
                            ...buttonStyle({ variant: 'solid', color: card.accentColor, textColor: card.buttonTextColor, radius: '4px' }),
                            justifySelf: card.align === 'center' ? 'center' : card.align === 'right' ? 'end' : 'start',
                        }}
                    >
                        {card.buttonLabel}
                    </a>
                )}
            </div>
        </div>
    );
}

export function videoEmbedUrl(url: string): string | null {
    const value = url.trim();
    const youtube = /^https?:\/\/(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{6,20})/.exec(value);
    if (youtube) return `https://www.youtube.com/embed/${youtube[1]}`;
    const vimeo = /^https?:\/\/(?:www\.)?vimeo\.com\/(\d+)/.exec(value);
    if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`;
    return null;
}

export function ElementView({ element }: { element: BlockElement }) {
    switch (element.type) {
        case 'heading':
            return createElement(
                `h${element.level}`,
                { style: { margin: 0, color: element.color || undefined, textAlign: element.align } },
                element.text,
            );
        case 'text':
            return (
                <div
                    style={{ color: element.color || undefined }}
                    dangerouslySetInnerHTML={{ __html: sanitizeHtml(element.html) }}
                />
            );
        case 'image':
            if (!element.url) return null;
            return (
                <img
                    src={element.url}
                    alt={element.alt}
                    style={{ display: 'block', width: '100%', height: 'auto', borderRadius: element.radius }}
                />
            );
        case 'button':
            return (
                <div style={{ textAlign: element.align }}>
                    <a href={element.url || undefined} style={buttonStyle(element)}>
                        {element.label}
                    </a>
                </div>
            );
        case 'divider':
            return (
                <hr
                    style={{
                        border: 0,
                        borderTop: `${element.thickness} solid ${element.color}`,
                        margin: `${element.spacing} 0`,
                    }}
                />
            );
        case 'quote':
            return (
                <blockquote
                    style={{
                        margin: 0,
                        padding: '8px 0 8px 16px',
                        borderLeft: `4px solid ${element.borderColor}`,
                        color: element.color || undefined,
                    }}
                >
                    <p style={{ margin: 0, fontStyle: 'italic' }}>{element.text}</p>
                    {element.author && <footer style={{ marginTop: 8, fontSize: '0.9em' }}>— {element.author}</footer>}
                </blockquote>
            );
        case 'video': {
            const src = videoEmbedUrl(element.url);
            if (!src) return null;
            return (
                <div style={{ aspectRatio: element.ratio.replace(':', ' / '), borderRadius: element.radius, overflow: 'hidden' }}>
                    <iframe
                        src={src}
                        title="Vídeo"
                        allow="accelerometer; encrypted-media; picture-in-picture"
                        allowFullScreen
                        style={{ width: '100%', height: '100%', border: 0 }}
                    />
                </div>
            );
        }
        case 'accordion':
            return (
                <details className="csb-accordion" open={element.open}>
                    <summary
                        style={{
                            cursor: 'pointer',
                            fontWeight: 600,
                            background: element.background || undefined,
                            color: element.textColor || undefined,
                            padding: element.padding || undefined,
                            borderRadius: element.radius || undefined,
                        }}
                    >
                        <span>{element.title}</span>
                        <svg
                            className="csb-accordion-chevron"
                            viewBox="0 0 24 24"
                            width="18"
                            height="18"
                            fill="currentColor"
                            aria-hidden="true"
                            focusable="false"
                        >
                            <path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z" />
                        </svg>
                    </summary>
                    <div
                        style={{ marginTop: 8 }}
                        dangerouslySetInnerHTML={{ __html: sanitizeHtml(element.text) }}
                    />
                </details>
            );
        case 'spacer':
            return <div style={{ height: element.height }} />;
        case 'table': {
            const border = `${element.borderWidth || '1px'} solid ${element.borderColor || '#dddddd'}`;
            const cellBase = {
                border,
                padding: element.cellPadding || '8px',
                textAlign: 'left' as const,
                verticalAlign: 'top' as const,
                whiteSpace: 'pre-wrap' as const,
            };
            return (
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', color: element.textColor || undefined }}>
                        <tbody>
                            {element.rows.map((row, rowIndex) => (
                                <tr key={rowIndex}>
                                    {row.map((cell, columnIndex) => {
                                        const isHeader = element.header && rowIndex === 0;
                                        const style = {
                                            ...cellBase,
                                            background: isHeader ? (element.headerBackground || undefined) : undefined,
                                            color: isHeader ? (element.headerTextColor || undefined) : undefined,
                                            fontWeight: isHeader ? 600 : 400,
                                        };
                                        return isHeader
                                            ? <th key={columnIndex} style={style} dangerouslySetInnerHTML={{ __html: sanitizeHtml(cell) }} />
                                            : <td key={columnIndex} style={style} dangerouslySetInnerHTML={{ __html: sanitizeHtml(cell) }} />;
                                    })}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            );
        }
        case 'icon':
            return (
                <div
                    style={{
                        display: 'flex',
                        justifyContent: element.align === 'center' ? 'center' : element.align === 'right' ? 'flex-end' : 'flex-start',
                    }}
                >
                    <div
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxSizing: 'border-box',
                            background: element.fill ? (element.iconBackground || undefined) : undefined,
                            borderRadius: element.fill ? (element.iconRadius || undefined) : undefined,
                        }}
                    >
                        <svg
                            viewBox="0 0 24 24"
                            width={element.size}
                            height={element.size}
                            preserveAspectRatio="xMidYMid meet"
                            fill={element.color || 'currentColor'}
                            aria-hidden="true"
                            style={{
                                display: 'block',
                                width: element.size,
                                height: element.size,
                                aspectRatio: '1 / 1',
                                flexShrink: 0,
                            }}
                        >
                            <path d={iconPaths[element.name]} />
                        </svg>
                    </div>
                </div>
            );
        case 'tabs':
            return <TabsView tabs={element.tabs} textColor={element.textColor} lineColor={element.lineColor} />;
        case 'card':
            return <CardView card={element} />;
    }
}
