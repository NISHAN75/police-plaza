export default function Container({ as: Element = "div", className = "", children, ...props }) {
  return (
    <Element
      className={`mx-auto w-full max-w-7xl px-4 md:px-8 ${className}`}
      {...props}
    >
      {children}
    </Element>
  );
}
