export default function IconLink({ url, label, icon, ...rest }) {
  return (
    <a href={url} aria-label={label} title={label} {...rest}>
      <i className={icon} aria-hidden="true" />
    </a>
  );
}
