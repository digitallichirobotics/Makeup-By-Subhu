const sampleReviews = [
  ['Bridal Makeup', 5, 'My makeup felt light and stayed fresh through the ceremony and photos.'],
  ['Party Makeup', 5, 'I asked for a soft, natural look and loved how it turned out.'],
  ['Hair Styling & Care', 5, 'My curls held all evening.'],
  ['Skin Care', 4, 'The facial was relaxing, and my skin felt soft afterward.'],
];

export default function Reviews({ phone }) {
  const message = 'Hello Makeup By Subhu! I would like to share a review.';
  const reviewUrl = 'https://wa.me/91' + phone + '?text=' + encodeURIComponent(message);

  return (
    <section className="reviews" id="reviews" aria-labelledby="reviews-heading">
      <div className="wrap">
        <h2 id="reviews-heading">Sample <em>reviews.</em></h2>
        <div className="review-grid">
          {sampleReviews.map(([service, rating, quote]) => (
            <article className="review-card" key={service}>
              <div className="review-stars" role="img" aria-label={rating + ' out of 5 stars'}>
                {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}
              </div>
              <h3>{service}</h3>
              <p>“{quote}”</p>
            </article>
          ))}
        </div>
        <a className="btn review-action" href={reviewUrl} target="_blank" rel="noopener noreferrer">
          Give a review on WhatsApp
        </a>
      </div>
    </section>
  );
}
