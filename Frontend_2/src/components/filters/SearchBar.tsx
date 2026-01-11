import { Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';
import { cn } from '@/lib/utils';

interface SearchBarProps {
  className?: string;
}

export function SearchBar({ className }: SearchBarProps) {
  const { filters, setFilters } = useApp();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ ...filters, searchQuery: e.target.value });
  };

  const handleClear = () => {
    setFilters({ ...filters, searchQuery: '' });
  };

  return (
    <div
      className={cn(
        'relative w-full',
        className
      )}
    >
      {/* Search Icon */}
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />

      {/* Input */}
      <input
        type="text"
        autoComplete="off"
        spellCheck={false}
        placeholder="Search AI tools by name, use case..."
        value={filters.searchQuery}
        onChange={handleChange}
        className="
          w-full
          h-11
          rounded-xl
          border border-white/20
          bg-white/90
          pl-11 pr-10
          text-black
          placeholder:text-gray-500
          caret-black
          focus:outline-none
          focus:ring-2
          focus:ring-cyan-400
          focus:border-cyan-400
          transition-all
          duration-300
          hover:shadow-lg
          selection:bg-cyan-300/30
        "
      />

      {/* Clear Button */}
      {filters.searchQuery && (
        <Button
          variant="ghost"
          size="icon"
          className="
            absolute
            right-1.5
            top-1/2
            -translate-y-1/2
            h-8
            w-8
            text-gray-500
            hover:text-red-500
            hover:bg-red-500/10
            transition-colors
          "
          onClick={handleClear}
        >
          <X className="h-4 w-4" />
        </Button>
      )}
    </div>
  );
}
