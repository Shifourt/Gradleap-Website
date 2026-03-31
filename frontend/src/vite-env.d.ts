/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  // add other variables here as you create them
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}declare module 'react-quill-new';
