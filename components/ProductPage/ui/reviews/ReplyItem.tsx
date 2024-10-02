import React from 'react';
import { AiOutlineLike, AiOutlineDislike } from 'react-icons/ai';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { formatDistanceToNow, parseISO } from 'date-fns';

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
}

interface ReplyItemProps {
    reply: Review;
    liked: { [key: number]: boolean };
    disliked: { [key: number]: boolean };
    handleLike: (id: number) => void;
    handleDislike: (id: number) => void;
}

const ReplyItem: React.FC<ReplyItemProps> = ({ reply, liked, disliked, handleLike, handleDislike }) => {
    return (
        <div className="ml-8 mt-4 border-l-2 border-gray-300 pl-4">
            <div className="flex items-center space-x-4">
                <Avatar>
                    <AvatarImage src={reply.avatar} alt={reply.name} />
                    <AvatarFallback>{reply.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className='flex flex-col'>
                    <span className="text-md font-semibold text-gray-800">{reply.name}</span>
                    <span className="text-gray-400 text-sm">
                        {formatDistanceToNow(parseISO(reply.date))} ago
                    </span>
                </div>
            </div>
            <p className="mt-2 text-gray-700">{reply.comment}</p>
            <div className="flex items-center justify-between mt-2 text-gray-500 text-sm">
                <div className="flex items-center space-x-4">
                    <button
                        className={`flex items-center space-x-1 transition-transform transform ${liked[reply.id] ? 'text-blue-500 scale-110' : 'hover:scale-105'
                            }`}
                        onClick={() => handleLike(reply.id)}
                    >
                        <AiOutlineLike className="w-5 h-5" />
                        <span>{reply.likes}</span>
                    </button>
                    <button
                        className={`flex items-center space-x-1 transition-transform transform ${disliked[reply.id] ? 'text-red-500 scale-110' : 'hover:scale-105'
                            }`}
                        onClick={() => handleDislike(reply.id)}
                    >
                        <AiOutlineDislike className="w-5 h-5" />
                        <span>{reply.dislikes}</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ReplyItem;