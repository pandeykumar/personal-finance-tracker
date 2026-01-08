import clsx from 'clsx';

const Skeleton = ({ className, variant = 'rectangular', width, height, circle = false }) => {
  const baseClasses = 'animate-pulse bg-gray-200';

  const variantClasses = {
    rectangular: 'rounded',
    circular: 'rounded-full',
    text: 'rounded h-4',
  };

  return (
    <div
      className={clsx(
        baseClasses,
        circle ? variantClasses.circular : variantClasses[variant],
        className
      )}
      style={{ width, height }}
    />
  );
};

export default Skeleton;
