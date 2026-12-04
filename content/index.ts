import type { Course } from './types';
import { dmEmailCourse } from './courses/dm-and-email-writing-mastery/index';
import { contentCopywritingCourse } from './courses/content-writing-and-copywriting-mastery/index';
import { offerCreationCourse } from './courses/strategic-thinking-offer-creation-consumer-psychology/index';
import { adCopyCourse } from './courses/advertising-copywriting-and-ad-creative-mastery/index';

export const ALL_COURSES: Course[] = [
  dmEmailCourse,
  contentCopywritingCourse,
  offerCreationCourse,
  adCopyCourse,
].sort((a, b) => a.sortOrder - b.sortOrder);

export function getCourseBySlug(slug: string): Course | undefined {
  return ALL_COURSES.find((c) => c.slug === slug);
}

export * from './types';
