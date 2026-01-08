import Skeleton from './Skeleton';

const TransactionSkeleton = ({ count = 5 }) => {
  return (
    <div className="space-y-3">
      {[...Array(count)].map((_, index) => (
        <div key={index} className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200">
          <div className="flex items-center gap-3 flex-1">
            {/* Category icon */}
            <Skeleton circle width="40px" height="40px" />

            {/* Transaction details */}
            <div className="space-y-2 flex-1">
              <Skeleton variant="text" width="60%" />
              <Skeleton variant="text" width="40%" />
            </div>
          </div>

          {/* Amount */}
          <div className="space-y-2">
            <Skeleton variant="text" width="80px" />
            <Skeleton variant="text" width="60px" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default TransactionSkeleton;
