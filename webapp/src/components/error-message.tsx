// Simple UI error message component that is passed an error message when one is available
export const ErrorMessage = ({ message }: { message?: string }) => {
  return (
    <div
      className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
      role="alert"
    >
      {message ? message : "An error has occurred"}
    </div>
  );
};
