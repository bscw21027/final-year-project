import React, { useState } from 'react';
import ReviewItem from './reviews/ReviewItem';
import { AiFillStar, AiOutlineStar } from 'react-icons/ai';

interface Review {
    id: number;
    avatar: string;
    name: string;
    rating: number;
    comment: string;
    date: string;
    time: string;
    likes: number;
    dislikes: number;
    replies?: Review[];
}

const initialReviews: Review[] = [
    {
        id: 1,
        avatar: '/avatars/a.jpg',
        name: 'John Doe',
        rating: 4.5,
        comment: 'Great shoes! Very comfortable and stylish.',
        date: '2023-10-01T10:30:00Z',
        time: '10:30 AM',
        likes: 12,
        dislikes: 1,
        replies: [
            {
                id: 3,
                avatar: '/avatars/b.jpg',
                name: 'Alice Johnson',
                rating: 4,
                comment: 'I agree! These shoes are amazing.',
                date: '2023-10-02T12:00:00Z',
                time: '12:00 PM',
                likes: 5,
                dislikes: 0,
            },
        ],
    },
    {
        id: 2,
        avatar: '/avatars/a.jpg',
        name: 'Jane Smith',
        rating: 5,
        comment: 'Absolutely love these shoes! Highly recommend.',
        date: '2023-10-02T14:15:00Z',
        time: '2:15 PM',
        likes: 20,
        dislikes: 0,
    },
    {
        id: 3,
        avatar: '/avatars/a.jpg',
        name: 'Jane Smith',
        rating: 5,
        comment: 'Absolutely love these shoes! Highly recommend.',
        date: '2023-10-02T14:15:00Z',
        time: '2:15 PM',
        likes: 20,
        dislikes: 0,
    },
    {
        id: 4,
        avatar: '/avatars/a.jpg',
        name: 'Jane Smith',
        rating: 5,
        comment: 'Absolutely love these shoes! Highly recommend.',
        date: '2023-10-02T14:15:00Z',
        time: '2:15 PM',
        likes: 20,
        dislikes: 0,
    },
];

const Reviews: React.FC = () => {
    const [reviews, setReviews] = useState<Review[]>(initialReviews);
    const [replyText, setReplyText] = useState('');
    const [activeReplyId, setActiveReplyId] = useState<number | null>(null);
    const [liked, setLiked] = useState<{ [key: number]: boolean }>({});
    const [disliked, setDisliked] = useState<{ [key: number]: boolean }>({});
    const [visibleReplies, setVisibleReplies] = useState<{ [key: number]: number }>({});
    const [showMore, setShowMore] = useState(false);
    const [newReview, setNewReview] = useState({ rating: 0, comment: '' });
    const [showReviewForm, setShowReviewForm] = useState(false);

    const handleLike = (id: number) => {
        setLiked((prev) => ({ ...prev, [id]: !prev[id] }));
        setDisliked((prev) => ({ ...prev, [id]: false }));

        const updatedReviews = reviews.map((review) => {
            if (review.id === id) {
                const isLiked = liked[id];
                const isDisliked = disliked[id];
                return {
                    ...review,
                    likes: isLiked ? review.likes - 1 : review.likes + 1,
                    dislikes: isDisliked ? review.dislikes - 1 : review.dislikes,
                };
            }
            if (review.replies) {
                const updatedReplies = review.replies.map((reply) =>
                    reply.id === id
                        ? {
                            ...reply,
                            likes: liked[id] ? reply.likes - 1 : reply.likes + 1,
                            dislikes: disliked[id] ? reply.dislikes - 1 : reply.dislikes,
                        }
                        : reply
                );
                return { ...review, replies: updatedReplies };
            }
            return review;
        });
        setReviews(updatedReviews);
    };

    const handleDislike = (id: number) => {
        setDisliked((prev) => ({ ...prev, [id]: !prev[id] }));
        setLiked((prev) => ({ ...prev, [id]: false }));

        const updatedReviews = reviews.map((review) => {
            if (review.id === id) {
                const isLiked = liked[id];
                const isDisliked = disliked[id];
                return {
                    ...review,
                    dislikes: isDisliked ? review.dislikes - 1 : review.dislikes + 1,
                    likes: isLiked ? review.likes - 1 : review.likes,
                };
            }
            if (review.replies) {
                const updatedReplies = review.replies.map((reply) =>
                    reply.id === id
                        ? {
                            ...reply,
                            dislikes: disliked[id] ? reply.dislikes - 1 : reply.dislikes + 1,
                            likes: liked[id] ? reply.likes - 1 : reply.likes,
                        }
                        : reply
                );
                return { ...review, replies: updatedReplies };
            }
            return review;
        });
        setReviews(updatedReviews);
    };

    const handleReplyClick = (id: number) => {
        setActiveReplyId(activeReplyId === id ? null : id);
    };

    const handleReplySubmit = (id: number) => {
        if (!replyText.trim()) return;

        const newReply: Review = {
            id: Date.now(),
            avatar: '/avatars/a.jpg',
            name: 'Current User',
            rating: 0,
            comment: replyText,
            date: new Date().toISOString(),
            time: new Date().toLocaleTimeString(),
            likes: 0,
            dislikes: 0,
        };

        const updatedReviews = reviews.map((review) => {
            if (review.id === id) {
                return {
                    ...review,
                    replies: review.replies ? [...review.replies, newReply] : [newReply],
                };
            }
            return review;
        });

        setReviews(updatedReviews);
        setReplyText('');
        setActiveReplyId(null);
    };

    const handleLoadMoreReplies = (id: number) => {
        setVisibleReplies((prevState) => ({
            ...prevState,
            [id]: (prevState[id] || 2) + 2,
        }));
    };

    const handleNewReviewSubmit = () => {
        if (!newReview.comment.trim() || newReview.rating === 0) return;

        const newReviewData: Review = {
            id: Date.now(),
            avatar: '/avatars/a.jpg',
            name: 'Current User',
            rating: newReview.rating,
            comment: newReview.comment,
            date: new Date().toISOString(),
            time: new Date().toLocaleTimeString(),
            likes: 0,
            dislikes: 0,
        };

        setReviews([newReviewData, ...reviews]);
        setNewReview({ rating: 0, comment: '' });
        setShowReviewForm(false);
    };

    const REVIEWS_TO_SHOW = 2;

    return (
        <div className="space-y-6 mt-6">
            {reviews.slice(0, showMore ? reviews.length : REVIEWS_TO_SHOW).map((review) => (
                <ReviewItem
                    key={review.id}
                    review={review}
                    liked={liked}
                    disliked={disliked}
                    activeReplyId={activeReplyId}
                    replyText={replyText}
                    visibleReplies={visibleReplies}
                    handleLike={handleLike}
                    handleDislike={handleDislike}
                    handleReplyClick={handleReplyClick}
                    handleReplySubmit={handleReplySubmit}
                    handleLoadMoreReplies={handleLoadMoreReplies}
                    setReplyText={setReplyText}
                />
            ))}
            {showReviewForm && (
                <div className="space-y-4 mt-4 max-w-lg">
                    <h2 className="text-2xl font-semibold text-gray-800">Add a Review</h2>
                    <div className="flex space-x-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                onClick={() => setNewReview({ ...newReview, rating: star })}
                                className={`transition-transform transform ${newReview.rating >= star ? 'text-yellow-500 scale-110' : 'text-gray-300 hover:scale-105'}`}
                            >
                                {newReview.rating >= star ? <AiFillStar className="w-8 h-8" /> : <AiOutlineStar className="w-8 h-8" />}
                            </button>
                        ))}
                    </div>
                    <textarea
                        className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Write your review..."
                        value={newReview.comment}
                        onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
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
                            onClick={handleNewReviewSubmit}
                        >
                            Submit Review
                        </button>
                    </div>
                </div>
            )}
            {/* Only show this button if the review form is not open */}
            {!showReviewForm && (
                <div className="flex justify-start">
                    <button
                        className="px-6 py-2 bg-primary hover:bg-blue-950 focus:outline-none text-white font-semibold rounded-lg shadow-md focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75 transition duration-200 ease-in-out"
                        onClick={() => setShowReviewForm(!showReviewForm)}
                    >
                        Add a Review
                    </button>
                </div>
            )}
            {reviews.length > REVIEWS_TO_SHOW && (
                <div className="flex justify-center mt-4">
                    <button
                        className="text-lg text-blue-500 font-semibold hover:underline"
                        onClick={() => setShowMore(!showMore)}
                    >
                        {showMore ? 'See Less' : 'See More'}
                    </button>
                </div>
            )}
        </div>
    );
};

export default Reviews;