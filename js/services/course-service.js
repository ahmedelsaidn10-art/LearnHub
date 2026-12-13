import { API_ROUTES, assetUrl } from './app-config.js';
import { apiRequest } from './api-client.js';

// The catalog fits in one request until it grows past this many courses.
const CATALOG_PAGE_SIZE = 60;

export function normalizeCourse(course) {
  if (!course || typeof course !== 'object') return course;
  return {
    ...course,
    id: Number(course.id),
    price: Number(course.price) || 0,
    rating: Number(course.rating) || 0,
    reviewCount: Number(course.reviewCount) || 0,
    students: Number(course.students) || 0,
    lessons: Number(course.lessons) || 0,
    published: Number(course.published) || 0,
    image: assetUrl(course.image),
    instructorImage: assetUrl(course.instructorImage),
    details: {
      ...(course.details || {}),
      outcomes: Array.isArray(course.details?.outcomes) ? course.details.outcomes : [],
      requirements: Array.isArray(course.details?.requirements) ? course.details.requirements : [],
      subtitles: Array.isArray(course.details?.subtitles)
        ? course.details.subtitles
        : course.details?.subtitles ? [course.details.subtitles] : [],
      curriculum: Array.isArray(course.details?.curriculum) ? course.details.curriculum : [],
    },
  };
}

async function fetchCoursePage(page, perPage) {
  const params = new URLSearchParams({ page: String(page) });
  if (perPage) params.set('per_page', String(perPage));
  const response = await apiRequest(`${API_ROUTES.courses}?${params.toString()}`, { method: 'GET' });
  const data = response?.data ?? {};
  return {
    items: Array.isArray(data.items) ? data.items.map(normalizeCourse) : [],
    pagination: data.pagination ?? {},
  };
}

// The home page renders a few cards, so it asks for only those.
export async function getFeaturedCourses(limit = 3) {
  const { items } = await fetchCoursePage(1, limit);
  return items.slice(0, limit);
}

// The catalog filters and sorts in the browser, so it needs the whole list in one request.
export async function getCourses() {
  const first = await fetchCoursePage(1, CATALOG_PAGE_SIZE);
  const totalPages = Math.max(1, Number(first.pagination?.totalPages) || 1);
  if (totalPages === 1) return first.items;

  const remaining = await Promise.all(
    Array.from({ length: totalPages - 1 }, (_, index) => fetchCoursePage(index + 2, CATALOG_PAGE_SIZE)),
  );
  return [...first.items, ...remaining.flatMap((page) => page.items)];
}

export async function getCourseById(courseId) {
  if (!courseId || !/^\d+$/.test(String(courseId))) return null;
  const response = await apiRequest(`${API_ROUTES.courses}/${encodeURIComponent(courseId)}`, { method: 'GET' });
  return response?.data ? normalizeCourse(response.data) : null;
}
