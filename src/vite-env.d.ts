import 'vite/client';

interface ImportMetaEnv {
    readonly VITE_APP_BASE_URL: string;
    // Add other variables as needed
}
interface ImportMeta {
    readonly env: ImportMetaEnv;
}
