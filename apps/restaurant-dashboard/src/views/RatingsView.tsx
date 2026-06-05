import React from 'react';
import { useGetRatingsByTargetQuery, useGetRatingStatsQuery } from '../store/api/ratingsApi';
import { useAppSelector } from '../store';

export const RatingsView: React.FC = () => {
  const user = useAppSelector(state => state.auth.user);
  const restaurantId = (user as any)?.restaurantId;

  const { data: stats, isLoading: isStatsLoading } = useGetRatingStatsQuery(restaurantId || '', {
    skip: !restaurantId,
  });

  const { data: ratings, isLoading: isRatingsLoading } = useGetRatingsByTargetQuery(restaurantId || '', {
    skip: !restaurantId,
  });

  if (isStatsLoading || isRatingsLoading) {
    return <div className="p-8">Loading ratings...</div>;
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Customer Reviews</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col items-center justify-center text-center">
          <h2 className="text-gray-500 font-medium mb-2">Overall Rating</h2>
          <div className="text-5xl font-bold text-gray-900">{stats?.averageScore || '0.0'}</div>
          <div className="text-yellow-400 text-2xl mt-2">
            {'★'.repeat(Math.round(stats?.averageScore || 0))}
            {'☆'.repeat(5 - Math.round(stats?.averageScore || 0))}
          </div>
          <p className="text-sm text-gray-500 mt-2">Based on {stats?.totalReviews || 0} reviews</p>
        </div>

        <div className="md:col-span-2 bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h2 className="text-lg font-bold mb-4">Rating Distribution</h2>
          <div className="space-y-3">
            {[5, 4, 3, 2, 1].map((star) => {
              const count = stats?.distribution?.[star as keyof typeof stats.distribution] || 0;
              const total = stats?.totalReviews || 1;
              const percentage = (count / total) * 100;
              return (
                <div key={star} className="flex items-center gap-3">
                  <div className="w-12 text-sm font-medium text-gray-600">{star} Stars</div>
                  <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-yellow-400 rounded-full" 
                      style={{ width: `${percentage}%` }} 
                    />
                  </div>
                  <div className="w-10 text-sm text-gray-500 text-right">{count}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h2 className="text-lg font-bold">Recent Reviews</h2>
        </div>
        <div className="divide-y divide-gray-100">
          {ratings && ratings.length > 0 ? (
            ratings.map((rating) => (
              <div key={rating._id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center font-bold">
                      {rating.customerId?.name?.charAt(0) || 'C'}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{rating.customerId?.name || 'Customer'}</div>
                      <div className="text-sm text-gray-500">
                        {new Date(rating.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <div className="text-yellow-400 text-lg">
                    {'★'.repeat(rating.score)}
                    <span className="text-gray-300">{'★'.repeat(5 - rating.score)}</span>
                  </div>
                </div>
                {rating.comment && (
                  <p className="text-gray-700 mt-2 ml-13 pl-13">
                    "{rating.comment}"
                  </p>
                )}
              </div>
            ))
          ) : (
            <div className="p-8 text-center text-gray-500">
              No reviews yet. Keep delivering great food!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
