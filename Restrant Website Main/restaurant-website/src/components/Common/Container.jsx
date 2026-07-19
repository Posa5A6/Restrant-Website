const Container = ({ children, className = '' }) => {
  return (
    <div className={`max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 ${className}`}>
      {children}
    </div>
  );
};

export default Container;
