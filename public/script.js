document.addEventListener('DOMContentLoaded', () => {

    const toggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');

    // Mobile sidebar
    if (toggle && sidebar) {
        toggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });
    }

    // Confirm destructive actions
    document.querySelectorAll('form[data-confirm]').forEach(form => {
        form.addEventListener('submit', event => {
            if (!confirm(form.dataset.confirm)) {
                event.preventDefault();
            }
        });
    });

});