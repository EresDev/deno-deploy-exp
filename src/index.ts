export function renderHomePage(): void {
    const rootElement = document.getElementById('root');

    if (rootElement) {
        rootElement.innerHTML = '<h1>Hello, World!</h1>';
    } else {
        console.error('Root element not found!');
    }
}
