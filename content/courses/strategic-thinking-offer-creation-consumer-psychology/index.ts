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

export const offerCreationCourse: Course = {
  slug: 'strategic-thinking-offer-creation-consumer-psychology',
  sortOrder: 3,
  title: 'Strategic Thinking, Brainstorming, Offer Creation and Consumer Psychology Mastery',
  shortTitle: 'Offer & Consumer Psychology',
  description:
    'Develop deep strategic thinking, structured brainstorming, buyer psychology literacy, and high-converting offer engineering, positioning, and pricing.',
  intendedLevel: 'Intermediate to advanced builders, strategists, and founders',
  estimatedHours: 16,
  learningOutcomes: [
    'Generate and filter high-leverage business and product ideas using structured brainstorming.',
    'Analyse buyer behaviour, cognitive biases, and decision-making triggers ethically.',
    'Engineer compelling offers with clear value equations, risk reversal, and positioning.',
    'Price and package products or services based on perceived value rather than cost-plus guesswork.',
  ],
  skillsDeveloped: [
    'First-principles strategic thinking',
    'Structured divergent & convergent brainstorming',
    'Offer architecture & value equation design',
    'Ethical consumer psychology & pricing strategy',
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
