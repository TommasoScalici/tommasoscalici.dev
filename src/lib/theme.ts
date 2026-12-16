export type ThemeMode = 'dark' | 'light';

/**
 * Returns the active theme mode from the document root.
 */
export function getCurrentTheme(): ThemeMode {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

/**
 * Toggles between dark and light themes, persisting the choice in localStorage.
 */
export function toggleTheme(): ThemeMode {
    const isDark = document.documentElement.classList.contains('dark');
    const nextTheme: ThemeMode = isDark ? 'light' : 'dark';

    if (nextTheme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
        document.documentElement.classList.remove('dark');
    } else {
        document.documentElement.removeAttribute('data-theme');
        document.documentElement.classList.add('dark');
    }

    if (typeof localStorage !== 'undefined') {
        localStorage.setItem('theme', nextTheme);
    }

    return nextTheme;
}
