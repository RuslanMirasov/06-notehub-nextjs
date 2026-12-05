# NoteHub

A Next.js (App Router) + TypeScript app for personal notes: a list with pagination, search, create
and delete, plus a page for each note. Data comes from the
[NoteHub API](https://notehub-public.goit.study/api/docs) via TanStack Query. The `/notes` and
`/notes/[id]` pages prefetch data on the server (SSR) and hydrate the client cache.

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

## API token

Get a personal token in the [API docs](https://notehub-public.goit.study/api/docs) (`POST /auth`
with your email) and put it in `.env.local`:

```dotenv
NEXT_PUBLIC_NOTEHUB_TOKEN=your_token
```

For a Vercel deploy, add the same variable in Project Settings → Environment Variables.

## Project structure

```text
app/
├── layout.tsx                  # Header, Footer, TanStackProvider
├── page.tsx                    # home page
├── loading.tsx                 # loader for all routes
└── notes/
    ├── page.tsx                # SSR: prefetch notes list
    ├── Notes.client.tsx        # list, search, pagination, create modal
    ├── NoteDetails.client.tsx  # note details (useParams + useQuery)
    ├── error.tsx               # list error
    └── [id]/
        ├── page.tsx            # SSR: prefetch one note
        ├── loading.tsx         # loader for note details
        └── error.tsx           # note details error
components/
├── Header/, Footer/            # site layout
├── TanStackProvider/           # QueryClientProvider
├── NoteList/                   # notes list, delete mutation
├── NoteForm/                   # create form (Formik + Yup), create mutation
├── Modal/                      # portal modal
├── Pagination/                 # react-paginate wrapper
├── SearchBox/                  # search input
├── Loader/                     # spinner
├── ErrorMessage/               # error message
└── EmptyState/                 # "No notes found"
lib/
└── api.ts                      # fetchNotes, fetchNoteById, createNote, deleteNote
types/
└── note.ts                     # Note, NoteTag, NewNote
```
