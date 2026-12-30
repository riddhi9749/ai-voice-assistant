import { formatTime } from '@/utils/formatTime';

export function UserMessage({ question, askedAt }) {
  return (
    <div className="flex flex-col items-end">
      <p className="max-w-[88%] whitespace-pre-wrap rounded-3xl rounded-br-lg bg-blue-700 px-5 py-3 leading-normal text-white [overflow-wrap:anywhere] dark:bg-blue-600 sm:max-w-[80%]">
        {question}
      </p>
      <time
        dateTime={new Date(askedAt).toISOString()}
        className="mt-1.5 px-1 text-base leading-none text-gray-600 dark:text-gray-400"
      >
        {formatTime(askedAt)}
      </time>
    </div>
  );
}
