import { Search } from 'lucide-react';
import { useRef, useState } from 'react';
import { Button } from '@/components/common/Button';
import { MicButton } from '@/components/Hero/MicButton';

const SUGGESTIONS = ['Scholarships after class 12', 'Pension for my mother', 'Help building a house'];

export function SearchBox() {
  const [query, setQuery] = useState('');
  const [micActive, setMicActive] = useState(false);
  const inputRef = useRef(null);

  const applySuggestion = (suggestion) => {
    setQuery(suggestion);
    inputRef.current?.focus();
  };

  return (
    <div>
      <form
        role="search"
        onSubmit={(event) => event.preventDefault()}
        className="glass flex items-center gap-2 rounded-3xl p-2 transition-shadow focus-within:ring-2 focus-within:ring-blue-600 dark:focus-within:ring-emerald-400"
      >
        <Search size={22} className="ml-3 hidden shrink-0 text-gray-500 dark:text-gray-400 sm:block" aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          name="query"
          autoComplete="off"
          aria-label="Search government schemes"
          placeholder="Search or ask"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="h-12 min-w-0 flex-1 bg-transparent px-2 text-lg text-gray-900 outline-none placeholder:text-gray-600 focus-visible:outline-none dark:text-white dark:placeholder:text-gray-400"
        />
        <MicButton active={micActive} onToggle={() => setMicActive((current) => !current)} />
        <Button type="submit" aria-label="Search" className="h-12 w-12 !px-0 sm:w-auto sm:!px-6">
          <Search size={20} className="sm:hidden" aria-hidden="true" />
          <span className="hidden sm:inline">Search</span>
        </Button>
      </form>
      <ul aria-label="Suggested searches" className="mt-4 flex flex-wrap gap-2">
        {SUGGESTIONS.map((suggestion) => (
          <li key={suggestion}>
            <button
              type="button"
              onClick={() => applySuggestion(suggestion)}
              className="min-h-10 rounded-xl border border-gray-300/80 bg-white/50 px-3.5 text-base leading-none text-gray-700 transition-colors hover:border-blue-600 hover:text-blue-800 dark:border-gray-700 dark:bg-gray-900/50 dark:text-gray-300 dark:hover:border-blue-400 dark:hover:text-white"
            >
              {suggestion}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
