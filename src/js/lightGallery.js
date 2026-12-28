

/*
|--------------------------------------------------------------------------
| LIGHTGALLERY INITIALIZATION
|--------------------------------------------------------------------------
*/
document.addEventListener('DOMContentLoaded', function () {
    const footballGallery = document.getElementById('footballGallery');

    if (footballGallery) {
        lightGallery(footballGallery, {
            selector: 'a',
            plugins: [lgZoom, lgThumbnail],
            speed: 400,
            download: false,
            counter: true,
            thumbnail: true,
            zoom: true,
            actualSize: false,
            mobileSettings: {
                controls: true,
                showCloseIcon: true,
                download: false
            }
        });
    }
});
