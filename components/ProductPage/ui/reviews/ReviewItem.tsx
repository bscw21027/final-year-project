import React from 'react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import Ratings from '../Ratings';
import { formatDistanceToNow, parseISO } from 'date-fns';
import ReplyItem from './ReplyItem';
import ReplyForm from './ReplyForm';
import ReviewActions from './ReviewActions';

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

interface ReviewItemProps {
    review: Review;
    liked: { [key: number]: boolean };
    disliked: { [key: number]: boolean };
    activeReplyId: number | null;
    replyText: string;
    visibleReplies: { [key: number]: number };
    handleLike: (id: number) => void;
    handleDislike: (id: number) => void;
    handleReplyClick: (id: number) => void;
    handleReplySubmit: (id: number) => void;
    handleLoadMoreReplies: (id: number) => void;
    setReplyText: (text: string) => void;
}

const ReviewItem: React.FC<ReviewItemProps> = ({
    review,
    liked,
    disliked,
    activeReplyId,
    replyText,
    visibleReplies,
    handleLike,
    handleDislike,
    handleReplyClick,
    handleReplySubmit,
    handleLoadMoreReplies,
    setReplyText,
}) => {
    const REPLIES_TO_SHOW = 2;

    return (
        <div className="border-b border-gray-300 pb-4 mb-4">
            <div className="flex items-center space-x-4">
                <Avatar>
                    <AvatarImage src={review.avatar} alt={review.name} />
                    <AvatarFallback>{review.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className='flex flex-col'>
                    <div className='flex flex-row items-center justify-center space-x-2'>
                        <span className="text-md font-semibold text-gray-800">{review.name}</span>
                        <span className="text-gray-400 text-sm">
                            {formatDistanceToNow(parseISO(review.date))} ago
                        </span>
                    </div>
                    <Ratings rating={review.rating} size={5} />
                </div>
            </div>
            <p className="mt-2 text-gray-700">{review.comment}</p>
            <ReviewActions
                reviewId={review.id}
                likes={review.likes}
                dislikes={review.dislikes}
                liked={liked}
                disliked={disliked}
                handleLike={handleLike}
                handleDislike={handleDislike}
                handleReplyClick={handleReplyClick}
            />
            {activeReplyId === review.id && (
                <ReplyForm
                    replyText={replyText}
                    setReplyText={setReplyText}
                    handleReplySubmit={() => handleReplySubmit(review.id)}
                />
            )}
            {review.replies && (
                <>
                    {review.replies
                        .slice(0, visibleReplies[review.id] || REPLIES_TO_SHOW)
                        .map((reply) => (
                            <ReplyItem
                                key={reply.id}
                                reply={reply}
                                liked={liked}
                                disliked={disliked}
                                handleLike={handleLike}
                                handleDislike={handleDislike}
                            />
                        ))}
                    {review.replies.length > (visibleReplies[review.id] || REPLIES_TO_SHOW) && (
                        <button
                            className="text-blue-500 mt-4 ml-8"
                            onClick={() => handleLoadMoreReplies(review.id)}
                        >
                            Load more replies
                        </button>
                    )}
                </>
            )}
        </div>
    );
};

export default ReviewItem;