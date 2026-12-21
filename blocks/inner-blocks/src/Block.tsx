import { useBlockSettings, useEditorState } from '@frontify/app-bridge';
import { type BlockProps } from '@frontify/guideline-blocks-settings';
import { useState, useMemo, type CSSProperties, type FC } from 'react';

import { ElementView } from './Elements';
import { ColumnEditor, ElementPanel, ElementToolbar, IconButton } from './Editors';
import { createColumn, createElement, duplicateElement, MAX_COLUMNS, parseSection, type BlockElement, type Column, type ColumnStyle } from './model';

import './block.css';

type BlockSettings = {
    content: string;
    sectionWidth: string;
    gap: string;
    background: string;
    padding: string;
};

const justifyByAlign: Record<ColumnStyle['verticalAlign'], CSSProperties['justifyContent']> = {
    top: 'flex-start',
    center: 'center',
    bottom: 'flex-end',
};

function columnStyle(style: ColumnStyle): CSSProperties {
    return {
        background: style.background || undefined,
        padding: style.padding || undefined,
        gap: style.elementGap || '12px',
        margin: style.margin || undefined,
        border: style.borderWidth || style.borderColor
            ? `${style.borderWidth || '1px'} solid ${style.borderColor || '#cccccc'}`
            : undefined,
        borderRadius: style.radius || undefined,
        justifyContent: justifyByAlign[style.verticalAlign],
        '--ib-mobile-order': style.mobileOrder || undefined,
    } as CSSProperties;
}

function visibilityClass(style: ColumnStyle, editMode: boolean): string {
    if (editMode) return '';
    return [
        style.hideOnDesktop && 'ib-hide-desktop',
        style.hideOnMobile && 'ib-hide-mobile',
    ].filter(Boolean).join(' ');
}

export const InnerBlocks: FC<BlockProps> = ({ appBridge }) => {
    const [settings, setSettings] = useBlockSettings<Partial<BlockSettings>>(appBridge);
    const section = useMemo(() => parseSection(settings.content), [settings.content]);
    const editMode = useEditorState(appBridge);
    const [openColumnId, setOpenColumnId] = useState<string | null>(null);
    const [openElementId, setOpenElementId] = useState<string | null>(null);
    const [copiedElement, setCopiedElement] = useState<BlockElement | null>(null);

    const save = (columns: Column[]) => setSettings({ content: JSON.stringify({ columns }) });

    const replaceColumn = (columnId: string, change: (column: Column) => Column) =>
        save(section.columns.map((column) => (column.id === columnId ? change(column) : column)));

    const limitWidth = settings.sectionWidth === 'max';
    const gap = settings.gap?.trim() || '16px';
    const totalWidth = section.columns.reduce((sum, column) => sum + column.width, 0) || 1;

    return (
        <div className="ib-root" style={{
            maxWidth: limitWidth ? '1200px' : undefined,
            margin: limitWidth ? '0 auto' : undefined,
            background: settings.background || undefined,
            padding: settings.padding || undefined,
        }}>
            {editMode && section.columns.length < MAX_COLUMNS && (
                <div className="ib-section-actions">
                    <IconButton
                        icon="columnAdd"
                        label="Añadir columna"
                        inverse
                        onClick={() => save([...section.columns, createColumn()])}
                    />
                </div>
            )}
            <div className="ib-section" style={{ gap }}>
                {section.columns.map((column) => (
                    <div
                        key={column.id}
                        className={['ib-column', visibilityClass(column.style, editMode)].filter(Boolean).join(' ')}
                        style={{
                            flex: `${column.width} 1 calc(${(column.width / totalWidth) * 100}% - ${gap})`,
                            ...columnStyle(column.style),
                        }}
                    >
                        {editMode && (
                            <div className="ib-column-tools">
                                {section.columns.length > 1 && (
                                    <IconButton
                                        icon="trash"
                                        label="Eliminar columna"
                                        onClick={() => save(section.columns.filter((item) => item.id !== column.id))}
                                    />
                                )}
                                <IconButton
                                    icon="column"
                                    label="Configurar columna"
                                    expanded={openColumnId === column.id}
                                    onClick={() => {
                                        setOpenElementId(null);
                                        setOpenColumnId(openColumnId === column.id ? null : column.id);
                                    }}
                                />
                            </div>
                        )}
                        {column.elements.map((element, index) => (
                            <div key={element.id} className="ib-element">
                                {editMode && (
                                    <ElementToolbar
                                        element={element}
                                        index={index}
                                        total={column.elements.length}
                                        open={openElementId === element.id}
                                        canPaste={copiedElement !== null}
                                        onToggle={() => {
                                            setOpenColumnId(null);
                                            setOpenElementId(openElementId === element.id ? null : element.id);
                                        }}
                                        onCopy={() => setCopiedElement(element)}
                                        onPaste={() => {
                                            if (!copiedElement) return;
                                            const pasted = duplicateElement(copiedElement);
                                            replaceColumn(column.id, (current) => {
                                                const elements = [...current.elements];
                                                const target = elements.findIndex((item) => item.id === element.id);
                                                elements.splice(target < 0 ? 0 : target, 0, pasted);
                                                return { ...current, elements };
                                            });
                                        }}
                                        onMove={(direction) => replaceColumn(column.id, (current) => {
                                            const elements = [...current.elements];
                                            const target = index + direction;
                                            [elements[index], elements[target]] = [elements[target], elements[index]];
                                            return { ...current, elements };
                                        })}
                                        onRemove={() => replaceColumn(column.id, (current) => ({
                                            ...current,
                                            elements: current.elements.filter((item) => item.id !== element.id),
                                        }))}
                                    />
                                )}
                                <div
                                    className="ib-element-body"
                                    style={element.type === 'accordion' || element.type === 'image' ? undefined : {
                                        background: element.background || undefined,
                                        padding: element.padding || undefined,
                                        borderRadius: element.radius || undefined,
                                        overflow: element.radius ? 'hidden' : undefined,
                                    }}
                                >
                                    <ElementView element={element} />
                                </div>
                                {editMode && openElementId === element.id && (
                                    <ElementPanel
                                        appBridge={appBridge}
                                        element={element}
                                        onClose={() => setOpenElementId(null)}
                                        onChange={(next) => replaceColumn(column.id, (current) => ({
                                            ...current,
                                            elements: current.elements.map((item) => (item.id === element.id ? next : item)),
                                        }))}
                                    />
                                )}
                            </div>
                        ))}
                        {editMode && openColumnId === column.id && (
                            <ColumnEditor
                                onClose={() => setOpenColumnId(null)}
                                width={column.width}
                                onWidthChange={(width) => replaceColumn(column.id, (current) => ({ ...current, width }))}
                                style={column.style}
                                onStyleChange={(change) => replaceColumn(column.id, (current) => ({
                                    ...current,
                                    style: { ...current.style, ...change },
                                }))}
                                onAddElement={(type) => {
                                    const element = createElement(type);
                                    setOpenColumnId(null);
                                    replaceColumn(column.id, (current) => ({
                                        ...current,
                                        elements: [...current.elements, element],
                                    }));
                                }}
                            />
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};
