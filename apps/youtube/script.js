/* Quita los anuncios de YouTube: primero de los datos del reproductor y, si alguno
   se cuela, lo adelanta hasta el final. YouTube cambia a menudo; puede dejar de funcionar. */
(() => {
    const AD_KEYS = ['adPlacements', 'adSlots', 'playerAds', 'adBreakHeartbeatParams'];
    const clean = data => {
        for (const target of [data, data && data.playerResponse]) {
            if (target && typeof target === 'object') AD_KEYS.forEach(key => delete target[key]);
        }
        return data;
    };
    const parse = JSON.parse;
    JSON.parse = function (...args) { return clean(parse.apply(this, args)); };
    const json = Response.prototype.json;
    Response.prototype.json = function () { return json.call(this).then(clean); };
    /* La primera carga trae los datos escritos en la propia página. */
    let initial;
    Object.defineProperty(window, 'ytInitialPlayerResponse', {
        configurable: true,
        get: () => initial,
        set: value => { initial = clean(value); },
    });

    setInterval(() => {
        const player = document.querySelector('.html5-video-player.ad-showing');
        if (!player) return;
        const video = player.querySelector('video');
        if (video && Number.isFinite(video.duration)) video.currentTime = video.duration;
        player.querySelector('.ytp-ad-skip-button, .ytp-ad-skip-button-modern, .ytp-skip-ad-button')?.click();
    }, 500);
})();
