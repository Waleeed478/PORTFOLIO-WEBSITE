/**
 * The ONLY way to render an off-site link. Always opens in a new tab with
 * rel="noopener noreferrer" — callers can't forget or override it.
 */
export default function ExternalLink({ href, children, className = '', ...rest }) {
  // Strip anything that could weaken the rel/target contract.
  const { rel: _rel, target: _target, ...safeRest } = rest;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...safeRest}>
      {children}
    </a>
  );
}
