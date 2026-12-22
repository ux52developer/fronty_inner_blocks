import { createElement, useState, type CSSProperties } from 'react';

import type { BlockElement, CardElement, IconName, TabItem } from './model';

const iconPaths: Record<IconName, string> = {
    check: 'M5 12.5 9.5 17 19 7',
    star: 'm12 3.5 2.6 5.4 6 .9-4.3 4.2 1 6-5.3-2.8-5.3 2.8 1-6-4.3-4.2 6-.9L12 3.5z',
    heart: 'M20.2 8.8c0 5-8.2 9.8-8.2 9.8S3.8 13.8 3.8 8.8c0-2.5 1.6-4.3 3.9-4.3 1.8 0 3.4 1.1 4.3 2.5 1-1.4 2.6-2.5 4.4-2.5 2.3 0 3.8 1.8 3.8 4.3z',
    arrow: 'M4 12h15m-6-6 6 6-6 6',
    info: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z M12 11v5 M12 8h.01',
    alert: 'M18.5 9a6.5 6.5 0 0 0-13 0c0 7-2.5 7-2.5 9h18c0-2-2.5-2-2.5-9z M10 21a2 2 0 0 0 4 0',
    question: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z M9.5 9a2.5 2.5 0 1 1 4 2c-1 .7-1.5 1.2-1.5 2.5 M12 16.5h.01',
    lightbulb: 'M9 17.5c-.5-.8-1.2-1.6-1.8-2.4a7 7 0 1 1 9.6 0c-.6.8-1.3 1.6-1.8 2.4z M9.5 17.5h5 M10 20h4 M10.8 22h2.4 M10 14v-2l-1.5-2 M14 14v-2l1.5-2',
    danger: 'M12 3 3.5 19.5h17L12 3z M12 9v4 M12 16.5h.01',
    error: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z M9 9l6 6 M15 9l-6 6',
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
    const hasImage = card.showImage && Boolean(card.url);
    const image = hasImage ? (
        <div className="ib-card-image">
            <img src={card.url} alt={card.alt} />
        </div>
    ) : null;
    const content = (
        <div className="ib-card-content" style={{ display: 'grid', gap: 8, padding: 16, textAlign: card.align }}>
            {card.title && createElement(`h${card.titleLevel ?? 3}`, { style: { margin: 0 } }, card.title)}
            {card.text && (
                <div
                    style={{ margin: 0 }}
                    dangerouslySetInnerHTML={{ __html: sanitizeHtml(card.text) }}
                />
            )}
            {card.buttonLabel && (
                <a
                    href={card.buttonUrl || undefined}
                    style={{
                        ...buttonStyle({
                            variant: 'solid',
                            color: card.accentColor,
                            textColor: card.buttonTextColor,
                            radius: card.buttonRadius?.trim() || '0px',
                        }),
                        padding: card.buttonPadding || 0,
                        border: `${card.buttonBorderWidth?.trim() || '0px'} solid ${card.buttonBorderColor?.trim() || card.accentColor}`,
                        justifySelf: card.align === 'center' ? 'center' : card.align === 'right' ? 'end' : 'start',
                    }}
                >
                    {card.buttonLabel}
                </a>
            )}
        </div>
    );
    const isSideLayout = hasImage && (card.imagePosition === 'left' || card.imagePosition === 'right');

    return (
        <div
            className={`ib-card${isSideLayout ? ' ib-card--side' : ''}`}
            style={{
                background: card.background || undefined,
                borderRadius: card.radius,
                height: card.height?.trim() || undefined,
                overflow: 'hidden',
                '--ib-card-image-size': card.imageSize,
            } as CSSProperties}
        >
            {isSideLayout
                ? card.imagePosition === 'left' ? <>{image}{content}</> : <>{content}{image}</>
                : card.imagePosition === 'top' ? <>{image}{content}</> : <>{content}{image}</>}
        </div>
    );
}

function validWidth(value: string | undefined): string {
    const trimmed = value?.trim() ?? '';
    if (!trimmed) return '';
    if (trimmed.toLowerCase() === 'auto') return 'auto';
    return /^\d+(\.\d+)?(px|%)$/.test(trimmed) ? trimmed : '';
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
        case 'image': {
            if (!element.url) return null;
            const justify = element.align === 'center' ? 'center' : element.align === 'right' ? 'flex-end' : 'flex-start';
            const alignItems = element.verticalAlign === 'top' ? 'flex-start' : element.verticalAlign === 'bottom' ? 'flex-end' : 'center';
            const objectX = element.align === 'center' ? '50%' : element.align === 'right' ? '100%' : '0%';
            const objectY = element.verticalAlign === 'center' ? '50%' : element.verticalAlign === 'bottom' ? '100%' : '0%';
            const hasContainerHeight = Boolean(element.height?.trim());
            const widthValue = validWidth(element.imageWidth);
            const heightValue = validWidth(element.imageHeight);
            const imageStyle: CSSProperties = element.sizeMode === 'cover'
                ? {
                    display: 'block',
                    width: '100%',
                    height: hasContainerHeight ? '100%' : 'auto',
                    maxWidth: '100%',
                    objectFit: 'cover',
                    objectPosition: `${objectX} ${objectY}`,
                }
                : element.sizeMode === 'fixed'
                    ? {
                        display: 'block',
                        width: widthValue || 'auto',
                        height: heightValue || 'auto',
                        maxWidth: '100%',
                    }
                    : {
                        display: 'block',
                        width: '100%',
                        height: 'auto',
                        maxWidth: '100%',
                    };
            const border = element.borderWidth?.trim() || element.borderColor?.trim()
                ? `${element.borderWidth?.trim() || '1px'} solid ${element.borderColor?.trim() || '#cccccc'}`
                : undefined;
            return (
                <div
                    className="ib-image-container"
                    style={{
                        display: 'flex',
                        justifyContent: justify,
                        alignItems,
                        width: '100%',
                        height: element.height?.trim() || undefined,
                        boxSizing: 'border-box',
                        overflow: 'hidden',
                        background: element.background || undefined,
                        padding: element.padding || undefined,
                        borderRadius: element.radius || undefined,
                        border,
                    }}
                >
                    <img src={element.url} alt={element.alt} style={imageStyle} />
                </div>
            );
        }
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
                <details className="ib-accordion" open={element.open}>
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
                            className="ib-accordion-chevron"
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
            const columns = Math.max(1, ...element.rows.map((row) => row.length));
            const columnWidths = Array.from({ length: columns }, (_, index) => validWidth(element.columnWidths?.[index]));
            const hasExplicitColumnWidth = columnWidths.some((width) => width && width !== 'auto');
            const tableWidth = validWidth(element.width);
            const resolvedWidth = tableWidth || 'calc(100% - 16px)';
            const cellBase = {
                padding: element.cellPadding || '8px',
                textAlign: 'left' as const,
                verticalAlign: 'top' as const,
                whiteSpace: 'pre-wrap' as const,
                overflowWrap: 'anywhere' as const,
                boxSizing: 'border-box' as const,
            };
            return (
                <div
                    style={{
                        width: resolvedWidth,
                        maxWidth: '100%',
                        boxSizing: 'border-box',
                        overflow: 'hidden',
                        border,
                        borderRadius: element.radius || undefined,
                    }}
                >
                    <table
                        style={{
                            width: '100%',
                            maxWidth: '100%',
                            tableLayout: 'fixed',
                            borderCollapse: 'separate',
                            borderSpacing: 0,
                            boxSizing: 'border-box',
                            color: element.textColor || undefined,
                        }}
                    >
                        <colgroup>
                            {columnWidths.map((columnWidth, index) => (
                                <col
                                    key={index}
                                    style={columnWidth && columnWidth !== 'auto'
                                        ? { width: columnWidth }
                                        : !hasExplicitColumnWidth ? { width: `${100 / columns}%` } : undefined}
                                />
                            ))}
                        </colgroup>
                        <tbody>
                            {element.rows.map((row, rowIndex) => (
                                <tr key={rowIndex}>
                                    {row.map((cell, columnIndex) => {
                                        const isHeader = element.header && rowIndex === 0;
                                        const cellColor = element.cellColors?.[rowIndex]?.[columnIndex]?.trim();
                                        const cellTextColor = element.cellTextColors?.[rowIndex]?.[columnIndex]?.trim();
                                        const cellFontSize = element.columnFontSizes?.[columnIndex]?.trim();
                                        const style = {
                                            ...cellBase,
                                            background: cellColor || undefined,
                                            color: cellTextColor || undefined,
                                            fontSize: cellFontSize || undefined,
                                            fontWeight: isHeader ? 600 : 400,
                                            borderRight: columnIndex < columns - 1 ? border : undefined,
                                            borderBottom: rowIndex < element.rows.length - 1 ? border : undefined,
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
                            alignItems: element.textVerticalAlign === 'top'
                                ? 'flex-start'
                                : element.textVerticalAlign === 'bottom' ? 'flex-end' : 'center',
                            gap: element.text ? 8 : 0,
                            minWidth: 0,
                            maxWidth: '100%',
                        }}
                    >
                        <div
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxSizing: 'border-box',
                                width: element.fill ? element.size : undefined,
                                height: element.fill ? element.size : undefined,
                                padding: element.fill ? 4 : 0,
                                flexShrink: 0,
                                background: element.fill ? (element.iconBackground || undefined) : undefined,
                                borderRadius: element.fill ? (element.iconRadius || undefined) : undefined,
                            }}
                        >
                            <svg
                                viewBox="0 0 24 24"
                                width={element.fill ? '100%' : element.size}
                                height={element.fill ? '100%' : element.size}
                                preserveAspectRatio="xMidYMid meet"
                                fill="none"
                                stroke={element.color || 'currentColor'}
                                strokeWidth={1.6}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                                style={{
                                    display: 'block',
                                    width: element.fill ? '100%' : element.size,
                                    height: element.fill ? '100%' : element.size,
                                    aspectRatio: '1 / 1',
                                    flexShrink: 0,
                                }}
                            >
                                <path d={iconPaths[element.name]} />
                            </svg>
                        </div>
                        {element.text && (
                            <div
                                className="ib-icon-text"
                                style={{ minWidth: 0 }}
                                dangerouslySetInnerHTML={{ __html: sanitizeHtml(element.text) }}
                            />
                        )}
                    </div>
                </div>
            );
        case 'tabs':
            return <TabsView tabs={element.tabs} textColor={element.textColor} lineColor={element.lineColor} />;
        case 'card':
            return <CardView card={element} />;
    }
}
