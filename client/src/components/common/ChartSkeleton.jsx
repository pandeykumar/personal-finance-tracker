import Skeleton from './Skeleton';

const ChartSkeleton = ({ height = '300px' }) => {
  return (
    <div className="flex items-center justify-center" style={{ height }}>
      <div className="w-full h-full flex flex-col items-center justify-center space-y-4 p-8">
        <Skeleton variant="rectangular" width="100%" height="60%" />
        <div className="flex gap-4 items-center justify-center w-full">
          <Skeleton variant="text" width="80px" />
          <Skeleton variant="text" width="80px" />
          <Skeleton variant="text" width="80px" />
        </div>
      </div>
    </div>
  );
};

export default ChartSkeleton;
