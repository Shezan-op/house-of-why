import type { Course } from '../../types.ts';
import { module01 } from './module-01.ts';
import { module02 } from './module-02.ts';
import { module03 } from './module-03.ts';
import { module04 } from './module-04.ts';
import { module05 } from './module-05.ts';
import { module06 } from './module-06.ts';
import { module07 } from './module-07.ts';
import { module08 } from './module-08.ts';
import { module09 } from './module-09.ts';
import { module10 } from './module-10.ts';

export const contentCopywritingCourse: Course = {
  slug: 'content-writing-and-copywriting-mastery',
  sortOrder: 2,
  title: 'Content Writing and Copywriting Mastery',
  shortTitle: 'Content & Copywriting',
  description:
    'Master writing fundamentals, content formats, copywriting frameworks, storytelling, editing, and independent persuasive writing ability.',
  intendedLevel: 'Practitioners building independent content and conversion writing skill',
  estimatedHours: 14,
  learningOutcomes: [
    'Distinguish between content writing (educating and building trust) and copywriting (driving specific action).',
    'Apply core persuasion frameworks including AIDA, PAS, and StoryBrand without sounding formulaic.',
    'Write clear, structured long-form articles, landing pages, and brand narratives independently.',
    'Edit your own drafts ruthlessly for clarity, rhythm, specificity, and reader retention.',
  ],
  skillsDeveloped: [
    'Editorial structure & long-form clarity',
    'Conversion copywriting & headline architecture',
    'Brand storytelling & voice consistency',
    'Self-editing & rhythm calibration',
  ],
  modules: [
    module01,
    module02,
    module03,
    module04,
    module05,
    module06,
    module07,
    module08,
    module09,
    module10,
  ],
};
