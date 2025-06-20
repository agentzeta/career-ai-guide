
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Star, ThumbsUp, MessageSquare, User } from 'lucide-react';

interface Review {
  id: number;
  author: string;
  rating: number;
  content: string;
  timestamp: string;
  likes: number;
  helpful: boolean;
}

interface ReviewSystemProps {
  resourceId: string;
  resourceTitle: string;
}

const ReviewSystem: React.FC<ReviewSystemProps> = ({ resourceId, resourceTitle }) => {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 5, content: '' });

  const reviews: Review[] = [
    {
      id: 1,
      author: "Sarah Johnson",
      rating: 5,
      content: "Excellent course! The practical examples really helped me understand AI agents better. Highly recommend for beginners.",
      timestamp: "2 days ago",
      likes: 12,
      helpful: true
    },
    {
      id: 2,
      author: "Mike Chen",
      rating: 4,
      content: "Good content overall, but could use more advanced topics. Still worth the time investment.",
      timestamp: "1 week ago",
      likes: 8,
      helpful: false
    },
    {
      id: 3,
      author: "Alex Rivera",
      rating: 5,
      content: "Perfect for career changers! The step-by-step approach made complex concepts easy to follow.",
      timestamp: "2 weeks ago",
      likes: 15,
      helpful: true
    }
  ];

  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;

  const handleSubmitReview = () => {
    console.log('Submitting review:', newReview);
    setShowReviewForm(false);
    setNewReview({ rating: 5, content: '' });
  };

  const handleVoteHelpful = (reviewId: number) => {
    console.log('Voting helpful for review:', reviewId);
  };

  const StarRating = ({ rating, onRatingChange, readonly = false }: { rating: number, onRatingChange?: (rating: number) => void, readonly?: boolean }) => (
    <div className="flex space-x-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-5 h-5 cursor-pointer ${
            star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
          } ${readonly ? 'cursor-default' : 'hover:text-yellow-400'}`}
          onClick={() => !readonly && onRatingChange && onRatingChange(star)}
        />
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Reviews & Ratings</h3>
          <Button onClick={() => setShowReviewForm(true)}>
            Write Review
          </Button>
        </div>

        <div className="flex items-center space-x-6 mb-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900">{averageRating.toFixed(1)}</div>
            <StarRating rating={Math.round(averageRating)} readonly />
            <div className="text-sm text-gray-600 mt-1">{reviews.length} reviews</div>
          </div>
          <div className="flex-1">
            {[5, 4, 3, 2, 1].map((stars) => {
              const count = reviews.filter(r => r.rating === stars).length;
              const percentage = (count / reviews.length) * 100;
              return (
                <div key={stars} className="flex items-center space-x-2 mb-1">
                  <span className="text-sm w-8">{stars}★</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-yellow-400 h-2 rounded-full" 
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-600 w-8">{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        {showReviewForm && (
          <Card className="p-4 bg-gray-50 mb-6">
            <h4 className="font-medium mb-3">Write a Review</h4>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium mb-2">Rating</label>
                <StarRating 
                  rating={newReview.rating} 
                  onRatingChange={(rating) => setNewReview({...newReview, rating})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Review</label>
                <Textarea
                  value={newReview.content}
                  onChange={(e) => setNewReview({...newReview, content: e.target.value})}
                  placeholder="Share your experience with this resource..."
                  className="min-h-[100px]"
                />
              </div>
              <div className="flex space-x-2">
                <Button onClick={handleSubmitReview}>Submit Review</Button>
                <Button variant="outline" onClick={() => setShowReviewForm(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </Card>
        )}

        <div className="space-y-4">
          {reviews.map((review) => (
            <Card key={review.id} className="p-4">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-medium">
                  <User className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="font-medium">{review.author}</span>
                    <StarRating rating={review.rating} readonly />
                    <span className="text-sm text-gray-500">{review.timestamp}</span>
                  </div>
                  <p className="text-gray-700 mb-3">{review.content}</p>
                  <div className="flex items-center space-x-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleVoteHelpful(review.id)}
                      className={review.helpful ? 'text-green-600' : ''}
                    >
                      <ThumbsUp className="w-4 h-4 mr-1" />
                      Helpful ({review.likes})
                    </Button>
                    <Button variant="outline" size="sm">
                      <MessageSquare className="w-4 h-4 mr-1" />
                      Reply
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default ReviewSystem;
