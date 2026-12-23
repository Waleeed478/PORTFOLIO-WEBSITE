/** Dark card shell shared by every project in Featured work. */
export default function CollageCard({ as: Tag = 'article', className = '', children, ...rest }) {
  return (
    <Tag className={`collage-card ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
