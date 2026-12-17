import { defineBlock } from '@frontify/guideline-blocks-settings';

import { CustomSectionsBlock } from './Block';
import { settings } from './settings';

export default defineBlock({
    block: CustomSectionsBlock,
    settings,
});
