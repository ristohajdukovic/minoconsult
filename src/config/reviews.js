// Fill only with approved, static Google Business Profile data.
export const reviews = Object.freeze({
  enabled: false,
  source: 'google',
  profileUrl: null,
  rating: null,
  count: null,
  updatedAt: null,
  items: [],
});

// One gate for both the section and the hero trust item. Incomplete records
// cannot expose a rating without its quotes, source and update date.
export function getPublishedReviews(data = reviews) {
  if (!data.enabled || data.source !== 'google' || !/^https:\/\//.test(data.profileUrl ?? '')
    || !Number.isFinite(data.rating) || data.rating < 1 || data.rating > 5
    || !Number.isInteger(data.count) || data.count < 1
    || !/^\d{4}-\d{2}-\d{2}$/.test(data.updatedAt ?? '')
    || !Array.isArray(data.items) || !data.items.length) return null;
  const items = data.items.filter((item) => item.firstName?.trim() && item.text?.trim()
    && /^\d{4}-\d{2}-\d{2}$/.test(item.date ?? '')
    && Number.isInteger(item.rating) && item.rating >= 1 && item.rating <= 5);
  return items.length ? { ...data, items: items.slice(0, 3) } : null;
}

export function reviewRatingText(data, copy) {
  return copy.rating.replace('{rating}', data.rating.toFixed(1).replace('.', ',')).replace('{count}', String(data.count));
}

export function reviewDate(date, language) {
  const [year, month, day] = date.split('-');
  return `${Number(day)}.${Number(month)}.${year}${language === 'hr' ? '.' : ''}`;
}
