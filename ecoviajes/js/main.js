// JavaScript para gestionar la navegación entre la pagina principal, la pagina blog y galeria.
document.querySelectorAll('a[href="blog.html"]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelector('main').style.display = 'none';
        document.querySelector('footer').style.display = 'none';
        document.getElementById('blog-page').style.display = 'block';
        window.scrollTo(0, 0);
    });
});

document.querySelectorAll('a[href="galeria.html"]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelector('main').style.display = 'none';
        document.querySelector('footer').style.display = 'none';
        document.getElementById('gallery-page').style.display = 'block';
        window.scrollTo(0, 0);
    });
});