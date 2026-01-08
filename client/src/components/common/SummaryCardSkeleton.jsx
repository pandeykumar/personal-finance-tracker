import Skeleton from './Skeleton';

const SummaryCardSkeleton = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {[...Array(4)].map((_, index) => (
        <div key={index} className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <Skeleton variant="text" width="60%" />
            <Skeleton circle width="40px" height="40px" />
          </div>
          <Skeleton variant="text" width="80%" height="32px" />
          <div className="mt-2">
            <Skeleton variant="text" width="50%" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default SummaryCardSkeleton;
