import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Search } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useUiStore } from '../store/ui';

const searchSchema = z.object({
  query: z.string().max(64, 'Search 64 characters se chhota rakho'),
});
type SearchValues = z.infer<typeof searchSchema>;

// React Hook Form + Zod global search, design exact. Filtering design
// script karta hai; form validation aur shared query state yahan hai.
export default function SearchForm() {
  const setSearchQuery = useUiStore((state) => state.setSearchQuery);
  const { register, handleSubmit, formState: { errors } } = useForm<SearchValues>({
    resolver: zodResolver(searchSchema),
    defaultValues: { query: '' },
  });
  const queryField = register('query', {
    onChange: (event) => setSearchQuery(event.target.value),
  });
  return (
    <form className="contents" onSubmit={handleSubmit(() => undefined)} noValidate>
      <Search size={18} className="text-on-surface-variant shrink-0" aria-hidden="true" />
      <Input
        id="cmdk-input"
        type="text"
        placeholder="Search domains, nodes, cache rules, origins, actions..."
        className="flex-1 bg-transparent text-on-surface placeholder-on-surface-variant font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-1"
        aria-invalid={Boolean(errors.query)}
        {...queryField}
      />
      {errors.query ? <span className="font-body text-body-sm text-on-warning">{errors.query.message}</span> : null}
      <Button id="cmdk-close" type="button" className="font-mono text-mono-sm px-1.5 py-0.5 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface">ESC</Button>
    </form>
  );
}
