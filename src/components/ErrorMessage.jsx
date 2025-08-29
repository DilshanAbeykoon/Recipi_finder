/**
 * ErrorMessage component for displaying API or other errors
 * @param {Object} props
 * @param {String} props.message - The error message to display
 * @param {Function} props.onRetry - Optional function to handle retry action
 */
const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="animate-slide-up flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 bg-gradient-to-br from-red-50 to-red-100 shadow-lg rounded-xl border-l-4 border-red-500">
      <div className="w-12 h-12 sm:w-16 sm:h-16 bg-red-100 rounded-full flex items-center justify-center mb-3 sm:mb-4">
        <svg className="w-7 h-7 sm:w-10 sm:h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
      </div>
      <h3 className="text-lg sm:text-xl font-bold text-red-800 mb-2 sm:mb-3">Oops! Something went wrong</h3>
      <p className="text-red-600 mb-4 sm:mb-6 text-center max-w-md text-sm sm:text-base">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-4 sm:px-6 py-2 sm:py-2.5 bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white font-medium rounded-lg flex items-center transition-all transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-red-400 shadow-md text-sm sm:text-base"
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-1.5 sm:mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
          </svg>
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
