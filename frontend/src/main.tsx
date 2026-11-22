import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/main.scss';

// Найти корневой DOM-элемент
const rootElement = document.getElementById('root');

// Проверить, что элемент существует, чтобы избежать ошибок в рантайме
if (!rootElement) {
    throw new Error('Root element not found');
}

createRoot(rootElement).render(
    <StrictMode>
        <App />
    </StrictMode>
);