import clsx from 'clsx';

const Card = ({
  children,
  title,
  subtitle,
  action,
  className = '',
  padding = 'normal',
  hover = false,
}) => {
  const paddings = {
    none: '',
    sm: 'p-4',
    normal: 'p-6',
    lg: 'p-8',
  };

  return (
    <div
      className={clsx(
        'bg-white rounded-lg shadow-sm border border-gray-200',
        hover && 'transition-shadow hover:shadow-md',
        className
      )}
    >
      {(title || action) && (
        <div className={clsx('flex items-center justify-between border-b border-gray-200', paddings[padding])}>
          <div>
            {title && (
              <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            )}
            {subtitle && (
              <p className="mt-1 text-sm text-gray-500">{subtitle}</p>
            )}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      <div className={clsx(!title && !action && paddings[padding])}>
        {children}
      </div>
    </div>
  );
};

export default Card;
