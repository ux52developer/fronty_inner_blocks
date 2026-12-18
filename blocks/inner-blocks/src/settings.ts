import { defineSettings } from '@frontify/guideline-blocks-settings';

const lengthRule = {
    validate: (value: string) => value.trim() === '' || /^(-?\d+(\.\d+)?(px|%|rem)\s*){1,4}$/.test(value.trim()),
    errorMessage: 'Usa uno a cuatro valores como 16px o 8px 16px.',
};

export const settings = defineSettings({
    main: [
        {
            id: 'editMode',
            label: 'Modo edición',
            type: 'switch',
            defaultValue: true,
        },
        {
            id: 'sectionWidth',
            label: 'Ancho de la sección',
            type: 'dropdown',
            defaultValue: 'full',
            choices: [
                { label: 'Ancho completo', value: 'full' },
                { label: 'Ancho máximo 1200px', value: 'max' },
            ],
        },
        {
            id: 'gap',
            label: 'Espaciado entre columnas',
            type: 'input',
            defaultValue: '16px',
            info: 'Un valor en px, % o rem. Ejemplo: 16px.',
            rules: [
                {
                    validate: (value: string) => value.trim() === '' || /^\d+(\.\d+)?(px|%|rem)$/.test(value.trim()),
                    errorMessage: 'Usa un valor como 16px.',
                },
            ],
        },
        {
            id: 'background',
            label: 'Fondo de la sección',
            type: 'input',
            defaultValue: '',
            info: 'Color CSS, por ejemplo #f5f5f5. Vacío = sin fondo.',
        },
        {
            id: 'padding',
            label: 'Padding de la sección',
            type: 'input',
            defaultValue: '',
            info: 'Uno a cuatro valores, por ejemplo 24px o 16px 32px.',
            rules: [lengthRule],
        },
        {
            id: 'content',
            label: 'Contenido',
            type: 'input',
            defaultValue: '',
            show: () => false,
        },
    ],
});
