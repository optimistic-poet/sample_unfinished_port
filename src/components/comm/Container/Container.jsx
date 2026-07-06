function Container({ children, className = "" }) {
  return (
    <div
      className={`w-full max-w-7xl mx-auto px-10 md:px-20 lg:px-32 ${className}`}
    >
      {children}
    </div>
  );
}

export default Container;