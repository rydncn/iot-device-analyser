// Simple loading component to inform the user when something is loading

export const Loading = () => {
  return (
    <div className="flex items-center justify-center flex-grow">
      <span className="scanning">Loading</span>
    </div>
  );
};
