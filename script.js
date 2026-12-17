(() => {
  const cfg = window.SITE_CONFIG || {};
  const frame = document.getElementById("videoFrame");
  const placeholder = document.getElementById("videoPlaceholder");
  const embed = document.getElementById("videoEmbed");

  function youtubeId(url) {
    try {
      const u = new URL(url);

      if (u.hostname.includes("youtu.be")) {
        return u.pathname.slice(1).split("/")[0];
      }

      if (u.hostname.includes("youtube.com")) {
        if (u.pathname === "/watch") {
          return u.searchParams.get("v");
        }

        const parts = u.pathname.split("/");
        return parts[parts.length - 1];
      }
    } catch (e) {}

    return null;
  }

  if (cfg.VIDEO_URL && embed) {
    const id = youtubeId(cfg.VIDEO_URL);

    if (id) {
      const iframe = document.createElement("iframe");

      iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(id)}?rel=0`;

      iframe.title = "Vidéo de présentation de Gaspard Carfantan";

      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

      iframe.allowFullscreen = true;

      // CORRECTION ERREUR YOUTUBE 153
      iframe.referrerPolicy = "strict-origin-when-cross-origin";

      embed.replaceChildren(iframe);

    } else if (cfg.VIDEO_URL.includes("vimeo.com")) {

      const idMatch = cfg.VIDEO_URL.match(/vimeo\.com\/(?:video\/)?(\d+)/);

      if (idMatch) {
        const iframe = document.createElement("iframe");

        iframe.src = `https://player.vimeo.com/video/${idMatch[1]}`;

        iframe.title = "Vidéo de présentation de Gaspard Carfantan";

        iframe.allow = "autoplay; fullscreen; picture-in-picture";

        iframe.allowFullscreen = true;

        embed.replaceChildren(iframe);
      }

    } else {

      const video = document.createElement("video");

      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";

      const source = document.createElement("source");

      source.src = cfg.VIDEO_URL;
      source.type = "video/mp4";

      video.appendChild(source);

      embed.replaceChildren(video);
    }

    if (placeholder) placeholder.hidden = true;
  }

  const pdfLink = document.getElementById("sponsorshipLink");
  const fileNote = document.getElementById("fileNote");

  if (cfg.SPONSORSHIP_PDF && pdfLink) {
    pdfLink.href = cfg.SPONSORSHIP_PDF;
    pdfLink.hidden = false;

    if (fileNote) fileNote.hidden = true;
  }

  if (cfg.CONTACT_EMAIL) {
    const contactLink = document.getElementById("contactLink");

    if (contactLink) {
      contactLink.href = `mailto:${cfg.CONTACT_EMAIL}`;
    }
  }
})();