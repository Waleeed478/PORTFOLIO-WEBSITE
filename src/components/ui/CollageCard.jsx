/**
 * White collage card shell shared by Proof and Capstone. `tilt` is a small
 * static rotation (e.g. "-1.5deg"); halved on small screens via CSS.
 */
export default function CollageCard({ tilt = '0deg', as: Tag = 'article', className = '', children, ...rest }) {
  return (
    <Tag className={`collage-card ${className}`} style={{ '--tilt': tilt }} {...rest}>
      {children}
    </Tag>
  );
}
