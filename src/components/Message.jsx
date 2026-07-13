function Message({ text, type = "info" }) {
  const styles = {
    error:
      "bg-red-50 border-red-200 text-red-700 dark:bg-red-900/20 dark:border-red-800 dark:text-red-300",
    success:
      "bg-green-50 border-green-200 text-green-700 dark:bg-green-900/20 dark:border-green-800 dark:text-green-300",
    info: "bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-300",
    warning:
      "bg-yellow-50 border-yellow-200 text-yellow-700 dark:bg-yellow-900/20 dark:border-yellow-800 dark:text-yellow-300",
  };

  return (
    <div className="flex justify-center mt-8">
      <div
        className={`w-full max-w-xl rounded-2xl border px-6 py-4 text-center shadow-md ${styles[type]}`}
      >
        <p className="text-lg font-medium">{text}</p>
      </div>
    </div>
  );
}

export default Message;
