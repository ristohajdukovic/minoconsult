import { getPublishedReviews, reviewDate, reviewRatingText, reviews } from '../config/reviews.js';
import Icon from './Icon.jsx';

export default function Reviews({ t, data = reviews }) {
  const published = getPublishedReviews(data);
  if (!published) return null;
  return (
    <section id="reviews" className="reviews-section section-spacious" aria-labelledby="reviews-title">
      <div className="section-shell reviews-layout">
        <div>
          <h2 id="reviews-title">{t.reviews.title}</h2>
          <p className="reviews-rating"><Icon name="star" aria-hidden="true" />{reviewRatingText(published, t.reviews)}</p>
          <a className="button-secondary" href={published.profileUrl} target="_blank" rel="noopener noreferrer" aria-label={`${t.reviews.all} (${t.meta.newWindow})`}>{t.reviews.all}</a>
          <p className="reviews-source">{t.reviews.source.replace('{updatedAt}', reviewDate(published.updatedAt, t.language))}</p>
        </div>
        <div className="reviews-quotes">
          {published.items.map((item, index) => (
            <figure key={`${item.firstName}-${item.date}-${index}`}>
              <p className="review-stars"><span role="img" aria-label={t.reviews.stars.replace('{rating}', item.rating)}>{'★'.repeat(item.rating)}</span></p>
              <blockquote><p>{item.text}</p></blockquote>
              <figcaption>{item.firstName} · <time dateTime={item.date}>{reviewDate(item.date, t.language)}</time></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
