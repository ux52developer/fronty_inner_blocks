export type Align = 'left' | 'center' | 'right';

export type HeadingElement = {
    id: string;
    type: 'heading';
    text: string;
    level: 1 | 2 | 3 | 4 | 5 | 6;
    color: string;
    align: Align;
    background: string;
    radius: string;
    padding: string;
};

export type TextElement = {
    id: string;
    type: 'text';
    html: string;
    color: string;
    background: string;
    radius: string;
    padding: string;
};

export type ImageElement = {
    id: string;
    type: 'image';
    assetId: number | null;
    url: string;
    alt: string;
    height: string;
    borderColor: string;
    borderWidth: string;
    align: Align;
    verticalAlign: VerticalAlign;
    sizeMode: 'fixed' | '100%' | 'cover';
    imageWidth: string;
    imageHeight: string;
    radius: string;
    background: string;
    padding: string;
};

export type ButtonElement = {
    id: string;
    type: 'button';
    label: string;
    url: string;
    variant: 'solid' | 'outline';
    align: Align;
    color: string;
    textColor: string;
    radius: string;
    background: string;
    padding: string;
};

export type DividerElement = {
    id: string;
    type: 'divider';
    color: string;
    thickness: string;
    spacing: string;
    background: string;
    radius: string;
    padding: string;
};

export type QuoteElement = {
    id: string;
    type: 'quote';
    text: string;
    author: string;
    color: string;
    borderColor: string;
    background: string;
    radius: string;
    padding: string;
};

export type VideoElement = {
    id: string;
    type: 'video';
    url: string;
    ratio: '16:9' | '4:3' | '1:1';
    radius: string;
    background: string;
    padding: string;
};

export type AccordionElement = {
    id: string;
    type: 'accordion';
    title: string;
    text: string;
    open: boolean;
    textColor: string;
    background: string;
    radius: string;
    padding: string;
};

export type SpacerElement = {
    id: string;
    type: 'spacer';
    height: string;
    background: string;
    radius: string;
    padding: string;
};

export const iconNames = ['check', 'star', 'heart', 'arrow', 'info', 'alert', 'question', 'lightbulb', 'danger', 'error'] as const;
export type IconName = typeof iconNames[number];

export const iconLabels: Record<IconName, string> = {
    check: 'Check',
    star: 'Estrella',
    heart: 'Corazón',
    arrow: 'Flecha',
    info: 'Información',
    alert: 'Alerta',
    question: 'Interrogación',
    lightbulb: 'Bombilla',
    danger: 'Peligro',
    error: 'Error',
};

export type TableElement = {
    id: string;
    type: 'table';
    rows: string[][];
    width: string;
    columnWidths: string[];
    cellColors: string[][];
    cellTextColors: string[][];
    columnFontSizes: string[];
    header: boolean;
    borderColor: string;
    borderWidth: string;
    cellPadding: string;
    textColor: string;
    background: string;
    radius: string;
    padding: string;
};

export type IconElement = {
    id: string;
    type: 'icon';
    name: IconName;
    size: string;
    color: string;
    align: Align;
    text: string;
    textVerticalAlign: VerticalAlign;
    fill: boolean;
    iconBackground: string;
    iconRadius: string;
    background: string;
    radius: string;
    padding: string;
};

export type TabItem = {
    id: string;
    title: string;
    text: string;
};

export type TabsElement = {
    id: string;
    type: 'tabs';
    tabs: TabItem[];
    textColor: string;
    lineColor: string;
    background: string;
    radius: string;
    padding: string;
};

export type CardElement = {
    id: string;
    type: 'card';
    showImage: boolean;
    imagePosition: 'top' | 'bottom' | 'left' | 'right';
    imageSize: '50%' | '25%';
    assetId: number | null;
    url: string;
    alt: string;
    title: string;
    text: string;
    buttonLabel: string;
    buttonUrl: string;
    align: Align;
    background: string;
    accentColor: string;
    buttonTextColor: string;
    titleLevel: 1 | 2 | 3 | 4;
    height: string;
    buttonPadding: string;
    buttonBorderWidth: string;
    buttonBorderColor: string;
    buttonRadius: string;
    radius: string;
    padding: string;
};

export type BlockElement =
    | CardElement
    | HeadingElement
    | TextElement
    | ImageElement
    | ButtonElement
    | DividerElement
    | QuoteElement
    | VideoElement
    | AccordionElement
    | SpacerElement
    | TableElement
    | IconElement
    | TabsElement;
export type ElementType = BlockElement['type'];

export type VerticalAlign = 'top' | 'center' | 'bottom';

export type ColumnStyle = {
    background: string;
    padding: string;
    elementGap: string;
    margin: string;
    borderColor: string;
    borderWidth: string;
    radius: string;
    verticalAlign: VerticalAlign;
    mobileOrder: string;
    hideOnDesktop: boolean;
    hideOnMobile: boolean;
};

export type Column = {
    id: string;
    width: number;
    elements: BlockElement[];
    style: ColumnStyle;
};

export const defaultColumnStyle: ColumnStyle = {
    background: '',
    padding: '',
    elementGap: '12px',
    margin: '',
    borderColor: '',
    borderWidth: '',
    radius: '',
    verticalAlign: 'top',
    mobileOrder: '',
    hideOnDesktop: false,
    hideOnMobile: false,
};

export type Section = {
    columns: Column[];
};

export const MAX_COLUMNS = 4;

export const elementTypes: { value: ElementType; label: string }[] = [
    { value: 'heading', label: 'Título' },
    { value: 'text', label: 'Texto' },
    { value: 'image', label: 'Imagen' },
    { value: 'button', label: 'Botón' },
    { value: 'divider', label: 'Separador' },
    { value: 'quote', label: 'Cita' },
    { value: 'video', label: 'Vídeo' },
    { value: 'accordion', label: 'Acordeón' },
    { value: 'spacer', label: 'Espaciador' },
    { value: 'table', label: 'Tabla' },
    { value: 'icon', label: 'Icono' },
    { value: 'tabs', label: 'Pestañas' },
    { value: 'card', label: 'Tarjeta' },
];

export function createId(): string {
    return Math.random().toString(36).slice(2, 10);
}

export function createElement(type: ElementType): BlockElement {
    const id = createId();
    switch (type) {
        case 'heading':
            return { id, type, text: 'Título', level: 2, color: '', align: 'left', background: '', radius: '0px', padding: '' };
        case 'text':
            return { id, type, html: '<p>Escribe aquí tu texto.</p>', color: '', background: '', radius: '0px', padding: '' };
        case 'image':
            return {
                id,
                type,
                assetId: null,
                url: '',
                alt: '',
                height: '',
                borderColor: '',
                borderWidth: '',
                align: 'left',
                verticalAlign: 'center',
                sizeMode: '100%',
                imageWidth: '',
                imageHeight: '',
                radius: '0px',
                background: '',
                padding: '',
            };
        case 'button':
            return { id, type, label: 'Botón', url: '', variant: 'solid', align: 'left', color: '#4d4d4d', textColor: '#ffffff', radius: '4px', background: '', padding: '' };
        case 'divider':
            return { id, type, color: '#dddddd', thickness: '1px', spacing: '16px', background: '', radius: '0px', padding: '' };
        case 'quote':
            return { id, type, text: 'Escribe una cita aquí.', author: '', color: '', borderColor: '#7059d7', background: '', radius: '0px', padding: '' };
        case 'video':
            return { id, type, url: '', ratio: '16:9', radius: '0px', background: '', padding: '' };
        case 'accordion':
            return { id, type, title: 'Título del acordeón', text: '<p>Contenido del acordeón.</p>', open: false, textColor: '', background: '', radius: '8px', padding: '' };
        case 'spacer':
            return { id, type, height: '32px', background: '', radius: '0px', padding: '' };
        case 'table':
            return {
                id,
                type,
                rows: [['Columna 1', 'Columna 2'], ['', '']],
                width: '',
                columnWidths: ['', ''],
                cellColors: [['#f5f5f5', '#f5f5f5'], ['', '']],
                cellTextColors: [['', ''], ['', '']],
                columnFontSizes: ['', ''],
                header: true,
                borderColor: '#dddddd',
                borderWidth: '1px',
                cellPadding: '8px',
                textColor: '',
                background: '',
                radius: '0px',
                padding: '',
            };
        case 'icon':
            return {
                id,
                type,
                name: 'check',
                size: '32px',
                color: '#7059d7',
                align: 'left',
                text: '',
                textVerticalAlign: 'center',
                fill: true,
                iconBackground: '',
                iconRadius: '0px',
                background: '',
                radius: '0px',
                padding: '',
            };
        case 'card':
            return {
                id,
                type,
                showImage: true,
                imagePosition: 'top',
                imageSize: '50%',
                assetId: null,
                url: '',
                alt: '',
                title: 'Título de la tarjeta',
                text: 'Descripción breve de la tarjeta.',
                buttonLabel: '',
                buttonUrl: '',
                align: 'left',
                background: '#ffffff',
                accentColor: '#7059d7',
                buttonTextColor: '#ffffff',
                titleLevel: 3,
                height: '',
                buttonPadding: '12px 24px',
                buttonBorderWidth: '2px',
                buttonBorderColor: '',
                buttonRadius: '4px',
                radius: '8px',
                padding: '',
            };
        case 'tabs':
            return {
                id,
                type,
                textColor: '',
                lineColor: '#7059d7',
                background: '',
                radius: '0px',
                padding: '',
                tabs: [
                    { id: createId(), title: 'Pestaña 1', text: 'Contenido de la primera pestaña.' },
                    { id: createId(), title: 'Pestaña 2', text: 'Contenido de la segunda pestaña.' },
                ],
            };
    }
}

export function duplicateElement(element: BlockElement): BlockElement {
    const copy = JSON.parse(JSON.stringify(element)) as BlockElement;
    copy.id = createId();
    if (copy.type === 'tabs') {
        copy.tabs = copy.tabs.map((tab) => ({ ...tab, id: createId() }));
    }
    return copy;
}

export function createColumn(): Column {
    return { id: createId(), width: 1, elements: [], style: { ...defaultColumnStyle } };
}

export function createSection(): Section {
    return { columns: [createColumn()] };
}

const elementTypeValues: string[] = elementTypes.map((item) => item.value);

function isBlockElement(value: unknown): value is BlockElement {
    return typeof value === 'object' && value !== null && 'id' in value && 'type' in value
        && typeof value.type === 'string' && elementTypeValues.includes(value.type);
}

const verticalAligns: string[] = ['top', 'center', 'bottom'];

function parseColumnStyle(value: unknown): ColumnStyle {
    const stored = (typeof value === 'object' && value !== null ? value : {}) as Partial<ColumnStyle>;
    const text = (key: 'background' | 'padding' | 'elementGap' | 'margin' | 'borderColor' | 'borderWidth' | 'radius' | 'mobileOrder'): string => (
        typeof stored[key] === 'string' ? stored[key] : ''
    );
    return {
        background: text('background'),
        padding: text('padding'),
        elementGap: text('elementGap') || defaultColumnStyle.elementGap,
        margin: text('margin'),
        borderColor: text('borderColor'),
        borderWidth: text('borderWidth'),
        radius: text('radius'),
        verticalAlign: typeof stored.verticalAlign === 'string' && verticalAligns.includes(stored.verticalAlign)
            ? stored.verticalAlign as VerticalAlign
            : defaultColumnStyle.verticalAlign,
        mobileOrder: text('mobileOrder'),
        hideOnDesktop: stored.hideOnDesktop === true,
        hideOnMobile: stored.hideOnMobile === true,
    };
}

function normalizeElement(element: BlockElement): BlockElement {
    const normalized = {
        ...element,
        background: typeof element.background === 'string' ? element.background : '',
        radius: typeof element.radius === 'string' ? element.radius : '',
        padding: typeof element.padding === 'string' ? element.padding : '',
    };
    if (normalized.type === 'image') {
        return {
            ...normalized,
            height: typeof normalized.height === 'string' ? normalized.height : '',
            borderColor: typeof normalized.borderColor === 'string' ? normalized.borderColor : '',
            borderWidth: typeof normalized.borderWidth === 'string' ? normalized.borderWidth : '',
            align: normalized.align === 'center' || normalized.align === 'right' ? normalized.align : 'left',
            verticalAlign: verticalAligns.includes(normalized.verticalAlign)
                ? normalized.verticalAlign as VerticalAlign
                : 'center',
            sizeMode: ['fixed', 'cover'].includes(normalized.sizeMode) ? normalized.sizeMode : '100%',
            imageWidth: typeof normalized.imageWidth === 'string' ? normalized.imageWidth : '',
            imageHeight: typeof normalized.imageHeight === 'string' ? normalized.imageHeight : '',
        };
    }
    if (normalized.type === 'tabs') {
        return {
            ...normalized,
            textColor: typeof normalized.textColor === 'string' ? normalized.textColor : '',
            lineColor: typeof normalized.lineColor === 'string' ? normalized.lineColor : '#7059d7',
        };
    }
    if (normalized.type === 'accordion') {
        return {
            ...normalized,
            textColor: typeof normalized.textColor === 'string' ? normalized.textColor : '',
        };
    }
    if (normalized.type === 'table') {
        const rows = Array.isArray(normalized.rows) && normalized.rows.length > 0
            ? normalized.rows.map((row) => (Array.isArray(row) ? row.map((cell) => (typeof cell === 'string' ? cell : String(cell ?? ''))) : ['']))
            : [['', '']];
        const columns = Math.max(1, ...rows.map((row) => row.length));
        const normalizedRows = rows.map((row) => {
            const next = [...row];
            while (next.length < columns) next.push('');
            return next.slice(0, columns);
        });
        const storedColumnWidths = Array.isArray(normalized.columnWidths) ? normalized.columnWidths : [];
        const columnWidths = Array.from({ length: columns }, (_, index) => (
            typeof storedColumnWidths[index] === 'string' ? storedColumnWidths[index] : ''
        ));
        const legacy = normalized as TableElement & { headerBackground?: unknown; headerTextColor?: unknown; cellFontSizes?: unknown };
        const hasLegacyHeaderBackground = Object.prototype.hasOwnProperty.call(normalized, 'headerBackground');
        const hasLegacyHeaderTextColor = Object.prototype.hasOwnProperty.call(normalized, 'headerTextColor');
        const legacyHeaderBackground = hasLegacyHeaderBackground
            ? (typeof legacy.headerBackground === 'string' ? legacy.headerBackground : '#f5f5f5')
            : (Array.isArray(normalized.cellColors) ? '' : '#f5f5f5');
        const legacyHeaderTextColor = hasLegacyHeaderTextColor && typeof legacy.headerTextColor === 'string'
            ? legacy.headerTextColor
            : '';
        const buildCellMatrix = (source: unknown, legacyHeader = '') => normalizedRows.map((row, rowIndex) => {
            const storedRow = Array.isArray(source) && Array.isArray(source[rowIndex]) ? source[rowIndex] : [];
            return row.map((_, columnIndex) => {
                const storedValue = typeof storedRow[columnIndex] === 'string' ? storedRow[columnIndex] : '';
                if (storedValue) return storedValue;
                return rowIndex === 0 && legacyHeader ? legacyHeader : '';
            });
        });
        const cellColors = buildCellMatrix(normalized.cellColors, legacyHeaderBackground);
        const cellTextColors = buildCellMatrix(normalized.cellTextColors, legacyHeaderTextColor);
        const storedColumnFontSizes = Array.isArray(normalized.columnFontSizes) ? normalized.columnFontSizes : [];
        const storedLegacyCellFontSizes = Array.isArray(legacy.cellFontSizes) ? legacy.cellFontSizes : [];
        const columnFontSizes = Array.from({ length: columns }, (_, columnIndex) => {
            if (typeof storedColumnFontSizes[columnIndex] === 'string') return storedColumnFontSizes[columnIndex];
            const legacyValue = storedLegacyCellFontSizes
                .map((row) => (Array.isArray(row) && typeof row[columnIndex] === 'string' ? row[columnIndex] : ''))
                .find((value) => value);
            return typeof legacyValue === 'string' ? legacyValue : '';
        });
        const { headerBackground: _headerBackground, headerTextColor: _headerTextColor, cellFontSizes: _cellFontSizes, ...rest } = legacy;
        return {
            ...rest,
            rows: normalizedRows,
            width: typeof normalized.width === 'string' ? normalized.width : '',
            columnWidths,
            cellColors,
            cellTextColors,
            columnFontSizes,
            header: typeof normalized.header === 'boolean' ? normalized.header : true,
            borderColor: typeof normalized.borderColor === 'string' ? normalized.borderColor : '#dddddd',
            borderWidth: typeof normalized.borderWidth === 'string' ? normalized.borderWidth : '1px',
            cellPadding: typeof normalized.cellPadding === 'string' ? normalized.cellPadding : '8px',
            textColor: typeof normalized.textColor === 'string' ? normalized.textColor : '',
        };
    }
    if (normalized.type === 'icon') {
        return {
            ...normalized,
            align: normalized.align === 'center' || normalized.align === 'right' ? normalized.align : 'left',
            text: typeof normalized.text === 'string' ? normalized.text : '',
            textVerticalAlign: verticalAligns.includes(normalized.textVerticalAlign)
                ? normalized.textVerticalAlign as VerticalAlign
                : 'center',
            fill: typeof normalized.fill === 'boolean' ? normalized.fill : true,
            iconBackground: typeof normalized.iconBackground === 'string' ? normalized.iconBackground : '',
            iconRadius: typeof normalized.iconRadius === 'string' ? normalized.iconRadius : '0px',
        };
    }
    if (normalized.type === 'card') {
        const titleLevel = [1, 2, 3, 4].includes(normalized.titleLevel) ? normalized.titleLevel : 3;
        return {
            ...normalized,
            align: normalized.align === 'center' || normalized.align === 'right' ? normalized.align : 'left',
            imagePosition: ['top', 'bottom', 'left', 'right'].includes(normalized.imagePosition)
                ? normalized.imagePosition
                : 'top',
            imageSize: normalized.imageSize === '25%' ? '25%' : '50%',
            buttonTextColor: typeof normalized.buttonTextColor === 'string' && normalized.buttonTextColor
                ? normalized.buttonTextColor
                : '#ffffff',
            titleLevel: titleLevel as 1 | 2 | 3 | 4,
            height: typeof normalized.height === 'string' ? normalized.height : '',
            buttonPadding: typeof normalized.buttonPadding === 'string' ? normalized.buttonPadding : '12px 24px',
            buttonBorderWidth: typeof normalized.buttonBorderWidth === 'string' ? normalized.buttonBorderWidth : '2px',
            buttonBorderColor: typeof normalized.buttonBorderColor === 'string' ? normalized.buttonBorderColor : '',
            buttonRadius: typeof normalized.buttonRadius === 'string' ? normalized.buttonRadius : '4px',
        };
    }
    if (normalized.type === 'button') {
        return {
            ...normalized,
            align: normalized.align === 'center' || normalized.align === 'right' ? normalized.align : 'left',
        };
    }
    return normalized;
}

function parseColumn(value: unknown): Column {
    const column = (typeof value === 'object' && value !== null ? value : {}) as Partial<Column>;
    return {
        id: typeof column.id === 'string' && column.id ? column.id : createId(),
        width: typeof column.width === 'number' && column.width > 0 ? column.width : 1,
        elements: Array.isArray(column.elements) ? column.elements.filter(isBlockElement).map(normalizeElement) : [],
        style: parseColumnStyle(column.style),
    };
}

export function parseSection(raw: unknown): Section {
    let data: unknown = raw;
    if (typeof raw === 'string') {
        try {
            data = JSON.parse(raw);
        } catch {
            return createSection();
        }
    }
    const columns = typeof data === 'object' && data !== null && 'columns' in data ? data.columns : undefined;
    if (!Array.isArray(columns) || columns.length === 0) return createSection();
    return { columns: columns.slice(0, MAX_COLUMNS).map(parseColumn) };
}
