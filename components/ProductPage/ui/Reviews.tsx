'use client';

// import { useState } from 'react';
import { addReview } from '@/actions/addReview';
import { AiFillStar, AiOutlineStar } from 'react-icons/ai';

interface Review {
  id: string;
  avatar: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export default function Reviews({
  productId,
  initialReviews,
}: {
  productId: string;
  initialReviews: Review[];
}) {
  const [reviews, setReviews] = useState(initialReviews);
  const [newReview, setNewReview] = useState({ rating: 0, comment: '' });
  const [showReviewForm, setShowReviewForm] = useState(false);

  const handleAddReview = async () => {
    if (!newReview.comment.trim() || newReview.rating === 0) return;

    try {
      const userId = 'currentUserId'; // Replace with actual user ID
      const name = 'currentUserName'; // Replace with actual user name
      const avatar = '/avatars/a.jpg'; // Replace with actual user avatar

      const review = await addReview({
        productId,
        userId,
        name,
        avatar,
        rating: newReview.rating,
        comment: newReview.comment,
      });

      setReviews([{ ...review, date: review.date.toISOString() }, ...reviews]); // Add the new review to the list
      setNewReview({ rating: 0, comment: '' }); // Reset form
      setShowReviewForm(false);
    } catch (error) {
      console.error('Error adding review:', error);
    }
  };

  return (
    <div className="space-y-6 mt-6">
      <h2 className="text-2xl font-semibold">Reviews</h2>

      {/* Display Reviews */}
      <div>
        {reviews.length > 0 ? (
          reviews.map((review) => (
            <div
              key={review.id}
              className="border-b border-gray-300 pb-4 mb-4"
            >
              <div className="flex items-center space-x-2">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-8 h-8 rounded-full"
                />
                <strong>{review.name}</strong>
              </div>
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>
                    {i < review.rating ? (
                      <AiFillStar className="text-yellow-500" />
                    ) : (
                      <AiOutlineStar className="text-gray-300" />
                    )}
                  </span>
                ))}
              </div>
              <p className="text-gray-700">{review.comment}</p>
              <div className="text-sm text-gray-500">
                {new Date(review.date).toLocaleString()}
              </div>
            </div>
          ))
        ) : (
          <p>No reviews yet.</p>
        )}
      </div>

      {/* Add Review Form */}
      {showReviewForm ? (
        <div className="space-y-4 mt-4 max-w-lg">
          <h3 className="text-xl font-semibold">Add a Review</h3>
          <div className="flex space-x-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setNewReview({ ...newReview, rating: star })}
                className={`transition-transform transform ${
                  newReview.rating >= star
                    ? 'text-yellow-500 scale-110'
                    : 'text-gray-300 hover:scale-105'
                }`}
              >
                {newReview.rating >= star ? (
                  <AiFillStar className="w-8 h-8" />
                ) : (
                  <AiOutlineStar className="w-8 h-8" />
                )}
              </button>
            ))}
          </div>
          <textarea
            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Write your review..."
            value={newReview.comment}
            onChange={(e) =>
              setNewReview({ ...newReview, comment: e.target.value })
            }
            rows={3}
            style={{ resize: 'none' }}
          />
          <div className="flex justify-start space-x-2">
            <button
              className="px-6 py-2 bg-gray-300 text-primary font-semibold rounded-lg hover:bg-gray-400 focus:outline-none transition duration-200 ease-in-out"
              onClick={() => setShowReviewForm(false)}
            >
              Cancel
            </button>
            <button
              className="px-6 py-2 bg-primary text-white font-semibold rounded-lg hover:bg-blue-950 focus:outline-none transition duration-200 ease-in-out"
              onClick={handleAddReview}
            >
              Submit Review
            </button>
          </div>
        </div>
      ) : (
        <div className="flex justify-start">
          <button
            className="px-6 py-2 bg-primary hover:bg-blue-950 focus:outline-none text-white font-semibold rounded-lg shadow-md focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75 transition duration-200 ease-in-out"
            onClick={() => setShowReviewForm(true)}
          >
            Add a Review
          </button>
        </div>
      )}
    </div>
  );
}