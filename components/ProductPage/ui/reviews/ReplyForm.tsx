import React from 'react';

interface ReplyFormProps {
    replyText: string;
    setReplyText: (text: string) => void;
    handleReplySubmit: () => void;
}

const ReplyForm: React.FC<ReplyFormProps> = ({ replyText, setReplyText, handleReplySubmit }) => {
    return (
        <div className="mt-4 max-w-lg">
            <textarea
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent max-h-28 overflow-y-auto"
                rows={3}
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Write your reply..."
                style={{ resize: 'none' }} 
            />
            <div className="mt-3 flex justify-end">
                <button
                    className="px-6 py-2 bg-primary text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75 transition duration-200 ease-in-out"
                    onClick={handleReplySubmit}
                >
                    Submit
                </button>
            </div>
        </div>
    );
};

export default ReplyForm;