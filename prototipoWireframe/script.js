document.addEventListener('DOMContentLoaded', () => {
    const searchBtn = document.querySelector('.search-bar button');
    const searchInput = document.querySelector('.search-bar input');

    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            if (searchInput.value.trim()) alert(`Buscando por: ${searchInput.value}`);
        });
    }
});