import * as Icons from 'lucide-react';

const CategoryBadge = ({ category, size = 'md' }) => {
  const { name, color, icon } = category;

  // Get the icon component from lucide-react
  const IconComponent = Icons[icon] || Icons.Circle;

  const sizes = {
    sm: {
      container: 'px-2 py-1 text-xs',
      icon: 'w-3 h-3',
    },
    md: {
      container: 'px-3 py-1 text-sm',
      icon: 'w-4 h-4',
    },
    lg: {
      container: 'px-4 py-2 text-base',
      icon: 'w-5 h-5',
    },
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium ${sizes[size].container}`}
      style={{
        backgroundColor: `${color}20`, // 20 is hex for ~12% opacity
        color: color,
      }}
    >
      <IconComponent className={sizes[size].icon} />
      <span>{name}</span>
    </span>
  );
};

export default CategoryBadge;
