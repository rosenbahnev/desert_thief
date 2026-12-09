import { joinSections } from '../level.js';
import { SECTION1 } from './section1.js';
import { SECTION2 } from './section2.js';
import { SECTION3 } from './section3.js';
import { SECTION4 } from './section4.js';

export const LEVEL1 = joinSections(SECTION1, SECTION2, SECTION3, SECTION4);
