export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div className="text-red-500 text-6xl">⚠</div>
      <p className="text-lg text-gray-600 dark:text-gray-300">{message || 'Something went wrong'}</p>
      {onRetry && <button onClick={onRetry} className="btn-primary">Try Again</button>}
    </div>
  );
}
