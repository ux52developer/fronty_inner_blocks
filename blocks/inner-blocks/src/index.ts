import { defineBlock } from '@frontify/guideline-blocks-settings';

import { InnerBlocks } from './Block';
import { settings } from './settings';

export default defineBlock({
    block: InnerBlocks,
    settings,
});
