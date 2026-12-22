import { defineSettings } from '@frontify/guideline-blocks-settings';

const lengthRule = {
    validate: (value: string) => value.trim() === '' || /^(-?\d+(\.\d+)?(px|%|rem)\s*){1,4}$/.test(value.trim()),
    errorMessage: 'Use one to four values such as 16px or 8px 16px.',
};

export const settings = defineSettings({
    main: [
        {
            id: 'sectionWidth',
            label: 'Section width',
            type: 'dropdown',
            defaultValue: 'full',
            choices: [
                { label: 'Full width', value: 'full' },
                { label: 'Max width 1200px', value: 'max' },
            ],
        },
        {
            id: 'gap',
            label: 'Column gap',
            type: 'input',
            defaultValue: '16px',
            info: 'A value in px, % or rem. Example: 16px.',
            rules: [
                {
                    validate: (value: string) => value.trim() === '' || /^\d+(\.\d+)?(px|%|rem)$/.test(value.trim()),
                    errorMessage: 'Use a value such as 16px.',
                },
            ],
        },
        {
            id: 'background',
            label: 'Section background',
            type: 'input',
            defaultValue: '',
            info: 'CSS color, e.g. #f5f5f5. Empty = no background.',
        },
        {
            id: 'padding',
            label: 'Section padding',
            type: 'input',
            defaultValue: '',
            info: 'One to four values, e.g. 24px or 16px 32px.',
            rules: [lengthRule],
        },
        {
            id: 'content',
            label: 'Content',
            type: 'input',
            defaultValue: '',
            show: () => false,
        },
    ],
});
