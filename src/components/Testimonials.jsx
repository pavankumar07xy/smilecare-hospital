import { useRef, useState } from "react";
import { Star, Quote } from "lucide-react";
import { patientReviews, reviewDepartments } from "../data/patientReviews";
import "../styles/reviews.css";

function ReviewCard({ review }) {
  const column = review.avatarIndex % 10;
  const row = Math.floor(review.avatarIndex / 10);
  return (
    <article className="review-card">
      <div className="review-person">
        <span className="review-avatar" aria-hidden="true" style={{ backgroundPosition: `${column / 9 * 100}% ${row / 4 * 100}%` }} />
        <div><strong>{review.name}</strong></div>
        <Quote className="review-quote-icon" size={25} aria-hidden="true" />
      </div>
      <div className="review-card-stars" aria-label={`${review.rating} out of 5 stars`}>
        {Array.from({ length: review.rating }, (_, index) => <Star key={index} size={15} fill="currentColor" aria-hidden="true" />)}
      </div>
      <p>{review.quote}</p>
      <div className="review-card-footer"><strong>{review.type}</strong></div>
    </article>
  );
}

function ReviewsCarousel({ reviews }) {
  const trackRef = useRef(null);
  const dragRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const getAnimation = () => trackRef.current?.getAnimations()[0];
  const moveAnimation = (animation, time) => {
    const duration = Number(animation.effect.getTiming().duration);
    animation.currentTime = ((time % duration) + duration) % duration;
  };
  const beginDrag = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const animation = getAnimation();
    if (!animation) return;
    dragRef.current = { x: event.clientX, time: Number(animation.currentTime || 0), animation };
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const drag = (event) => {
    const start = dragRef.current;
    if (!start) return;
    const distance = trackRef.current.scrollWidth / 2;
    const duration = Number(start.animation.effect.getTiming().duration);
    moveAnimation(start.animation, start.time - (event.clientX - start.x) / distance * duration);
  };
  const endDrag = () => { dragRef.current = null; setDragging(false); };
  return (
    <div className={`reviews-viewport ${dragging ? "is-dragging" : ""}`}
      role="region" aria-label="Patient review carousel. Swipe or use arrow keys to browse." tabIndex={0}
      onPointerDown={beginDrag} onPointerMove={drag} onPointerUp={endDrag} onPointerCancel={endDrag}
      onKeyDown={(event) => {
        if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
        const animation = getAnimation();
        if (!animation) return;
        event.preventDefault();
        moveAnimation(animation, Number(animation.currentTime || 0) + (event.key === "ArrowRight" ? 11000 : -11000));
      }}>
      <div className="reviews-track" ref={trackRef} style={{ "--review-duration": `${reviews.length * 11}s` }}>
        <div className="reviews-group">{reviews.map(review => <ReviewCard key={review.id} review={review} />)}</div>
        <div className="reviews-group reviews-clone" aria-hidden="true" inert={true}>{reviews.map(review => <ReviewCard key={review.id} review={review} />)}</div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [department, setDepartment] = useState("All");
  const filtered = patientReviews.filter(review => department === "All" || review.department === department);
  return (
    <section id="reviews" className="testimonials-section section">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">PATIENT EXPERIENCES</span>
          <h2>What Our Patients Say</h2>
          <div className="patient-happiness"><strong>1000+</strong><span>Happy Customers</span></div>
        </div>
        <div className="reviews-toolbar">
          <div className="reviews-filters" role="group" aria-label="Filter reviews by department">
            {["All", ...reviewDepartments].map(name => <button key={name} type="button" aria-pressed={department === name} onClick={() => setDepartment(name)}>{name === "All" ? "All Reviews" : name}</button>)}
          </div>
        </div>
        <ReviewsCarousel key={department} reviews={filtered} />
      </div>
    </section>
  );
}




