'use client';

import { useState } from 'react';
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { useDebouncedCallback } from 'use-debounce';
import { Toaster } from 'react-hot-toast';
import { fetchNotes, PER_PAGE } from '@/lib/api';
import SearchBox from '@/components/SearchBox/SearchBox';
import Pagination from '@/components/Pagination/Pagination';
import NoteList from '@/components/NoteList/NoteList';
import Loader from '@/components/Loader/Loader';
import EmptyState from '@/components/EmptyState/EmptyState';
import css from './NotesPage.module.css';

const SEARCH_DELAY = 300;

const NotesClient = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');

  const { data, isLoading, isSuccess, isPlaceholderData } = useQuery({
    queryKey: ['notes', page, search],
    queryFn: () => fetchNotes({ page, perPage: PER_PAGE, search: search || undefined }),
    placeholderData: keepPreviousData,
    throwOnError: true,
  });

  const handleSearch = useDebouncedCallback((value: string) => {
    setSearch(value.trim());
    setPage(1);
  }, SEARCH_DELAY);

  const handleLastNoteDeleted = () => setPage(prev => Math.max(1, prev - 1));

  const notes = data?.notes ?? [];
  const totalPages = data?.totalPages ?? 0;

  return (
    <main className={css.app}>
      <div className={css.toolbar}>
        <SearchBox onSearch={handleSearch} />
        {totalPages > 1 && (
          <Pagination totalPages={totalPages} currentPage={page} onPageChange={setPage} />
        )}
      </div>

      {(isLoading || isPlaceholderData) && <Loader />}
      {isSuccess && notes.length === 0 && <EmptyState />}
      {notes.length > 0 && <NoteList notes={notes} onLastNoteDeleted={handleLastNoteDeleted} />}

      <Toaster />
    </main>
  );
};

export default NotesClient;
