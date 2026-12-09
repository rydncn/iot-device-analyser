// Simple UI success message component that is passed a message when one is available
export const SuccessMessage = ({ message }: { message?: string }) => {
  return (
    <div
      className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative"
      role="alert"
    >
      {message ? message : "Your action was successful"}
    </div>
  );
};
