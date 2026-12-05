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
├── globals.css                 # global styles
├── page.tsx                    # home page
├── Home.module.css
├── loading.tsx                 # loader for all routes
├── favicon.ico
└── notes/
    ├── page.tsx                # SSR: prefetch notes list
    ├── Notes.client.tsx        # list, search, pagination, create modal
    ├── NotesPage.module.css
    ├── loading.tsx             # loader for list ↔ details navigation
    ├── error.tsx               # list error
    └── [id]/
        ├── page.tsx                # SSR: prefetch one note
        ├── NoteDetails.client.tsx  # note details (useParams + useQuery)
        ├── NoteDetails.module.css
        └── error.tsx               # note details error
components/                     # each: Name.tsx + Name.module.css
├── Header/                     # navigation
├── Footer/                     # developer contacts
├── TanStackProvider/           # QueryClientProvider (no styles)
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
