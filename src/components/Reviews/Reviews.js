 import React from "react";
import "./Reviews.css";

 

const reviews = [
  {
    id: 1,
    name: "Ananya Sharma",
    date: "25 Aug 2025",
    rating: 5,
    comment:
      "Amazing product! The quality is excellent and delivery was quick. Highly recommended."
  },
  {
    id: 2,
    name: "Ravi Kumar",
    date: "20 Aug 2025",
    rating: 4,
    comment: "Good value for money. Packaging was nice. Will order again!"
  },
  {
    id: 3,
    name: "Priya Singh",
    date: "15 Aug 2025",
    rating: 5,
    comment: "This bundle is perfect for my daily routine. Very satisfied."
  }
];

const Star = ({ filled = false }) => (
  <svg
    className={`star ${filled ? "filled" : ""}`}
    width="16"
    height="16"
    viewBox="0 0 24 24"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.787 1.402 8.168L12 18.896l-7.336 3.87 1.402-8.168L.132 9.21l8.2-1.192z" />
  </svg>
);

const Reviews = () => {
  const avg =
    reviews.length > 0
      ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
      : "0.0";

  return (
    <section className="reviews-section" aria-label="Customer reviews">
      <div className="reviews-header">
        <h2 className="reviews-title">Customer Reviews</h2>
        <div className="reviews-summary" aria-hidden="true">
          <div className="avg-rating">{avg}</div>
          <div className="total-reviews">{reviews.length} reviews</div>
        </div>
      </div>

      {reviews.map((review) => (
        <article key={review.id} className="review-card">
          <div className="review-top">
            <div className="reviewer-info">
              <div className="reviewer-avatar" aria-hidden="true">
                {review.name.charAt(0)}
              </div>
              <div className="reviewer-meta">
                <div className="reviewer-name">{review.name}</div>
                <div className="review-date">{review.date}</div>
              </div>
            </div>

            <div
              className="review-rating"
              aria-label={`Rated ${review.rating} out of 5`}
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} filled={i < review.rating} />
              ))}
            </div>
          </div>

          <p className="review-comment">{review.comment}</p>
        </article>
      ))}
    </section>
  );
};

export default Reviews;
