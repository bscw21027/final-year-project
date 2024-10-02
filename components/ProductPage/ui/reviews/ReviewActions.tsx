import React from 'react';
import { AiOutlineLike, AiOutlineDislike } from 'react-icons/ai';

interface ReviewActionsProps {
    reviewId: number;
    likes: number;
    dislikes: number;
    liked: { [key: number]: boolean };
    disliked: { [key: number]: boolean };
    handleLike: (id: number) => void;
    handleDislike: (id: number) => void;
    handleReplyClick: (id: number) => void;
}

const ReviewActions: React.FC<ReviewActionsProps> = ({
    reviewId,
    likes,
    dislikes,
    liked,
    disliked,
    handleLike,
    handleDislike,
    handleReplyClick,
}) => {
    return (
        <div className="flex items-center justify-between mt-2 text-gray-500 text-sm">
            <div className="flex items-center space-x-4">
                <button
                    className={`flex items-center space-x-1 transition-transform transform ${liked[reviewId] ? 'text-blue-500 scale-110' : 'hover:scale-105'
                        }`}
                    onClick={() => handleLike(reviewId)}
                >
                    <AiOutlineLike className="w-5 h-5" />
                    <span>{likes}</span>
                </button>
                <button
                    className={`flex items-center space-x-1 transition-transform transform ${disliked[reviewId] ? 'text-red-500 scale-110' : 'hover:scale-105'
                        }`}
                    onClick={() => handleDislike(reviewId)}
                >
                    <AiOutlineDislike className="w-5 h-5" />
                    <span>{dislikes}</span>
                </button>
                <button className="text-blue-500 font-semibold" onClick={() => handleReplyClick(reviewId)}>
                    Reply
                </button>
            </div>
        </div>
    );
};

export default ReviewActions;