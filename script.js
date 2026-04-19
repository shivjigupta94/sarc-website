const fallbackInstagramItems = [
  {
    mediaType: "video",
    imageUrl:
      "https://instagram.fgau1-7.fna.fbcdn.net/v/t51.71878-15/639914003_1288259819883343_8386636401335742540_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_tt6&_nc_ht=instagram.fgau1-7.fna.fbcdn.net&_nc_cat=107&_nc_ohc=8GA_xy9WOD0Q7kNvwFUf6-t&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_Af0FcWSnuwRWYHW1pAeHi1i_UxaBzq8V4He0IsncpQHffQ&oe=69EA893F&_nc_sid=8b3546",
    videoUrl:
      "https://instagram.fgau1-6.fna.fbcdn.net/o1/v/t16/f2/m69/AQPGEsdf4DMO8dICSZ1VMQWjN9cRqb8f0AK8Vb31cmJfW3H9kReo7aOahrYRhnXEL8YRDZM4Bo9Q4TulH1L-MbeV.mp4?strext=1&_nc_cat=108&_nc_oc=Ado-0jaCdkyDGoINDZaNCFDJZZk8iEuBdx5U5_2hUiDrbEpvnhGLh4tP1HtaYOWxeFsDghj-sA8Qtzx8JqUWGvqi&_nc_sid=5e9851&_nc_ht=instagram.fgau1-6.fna.fbcdn.net&_nc_ohc=V9AlH1gP2oAQ7kNvwGmCMDg&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5JTlNUQUdSQU0uQ0xJUFMuQzMuNzIwLmRhc2hfYmFzZWxpbmVfMV92MSIsInhwdl9hc3NldF9pZCI6MTgxMDIxODk5NTk0OTk2NjgsImFzc2V0X2FnZV9kYXlzIjo0NiwidmlfdXNlY2FzZV9pZCI6MTAwOTksImR1cmF0aW9uX3MiOjEwLCJ1cmxnZW5fc291cmNlIjoid3d3In0%3D&ccb=17-1&vs=48bbb180ed4b7b96&_nc_vs=HBksFQIYOnBhc3N0aHJvdWdoX2V2ZXJzdG9yZS9HUFB3YnlZYzZHMlZEc1FOQUZUdnpNOXdQcTlHYnNwVEFRQUYVAALIARIAFQIYUWlnX3hwdl9wbGFjZW1lbnRfcGVybWFuZW50X3YyL0Q1NDZGNzE1ODIyOEQ1REYwODNBRENDM0UyMjNGNUEzX2F1ZGlvX2Rhc2hpbml0Lm1wNBUCAsgBEgAoABgAGwKIB3VzZV9vaWwBMRJwcm9ncmVzc2l2ZV9yZWNpcGUBMRUAACaovoqjkfanQBUCKAJDMywXQCPdsi0OVgQYEmRhc2hfYmFzZWxpbmVfMV92MREAdf4HZeadAQA&_nc_gid=0lMaGKLyu_MEZbtDSrEI2Q&_nc_zt=28&_nc_ss=7a32e&oh=00_Af1PV8bm0N3cjcXKRazva-zk7wcP6tddkFmj6hJBhxmUFA&oe=69EA8F4C",
    permalink: "https://www.instagram.com/reel/DVckGfEE-Ge/",
    caption:
      "Happy Holi to everyone. Please celebrate responsibly as a human and not play holi with animals.",
  },
  {
    mediaType: "video",
    imageUrl:
      "https://instagram.fgau1-6.fna.fbcdn.net/v/t51.82787-15/643550586_18102105680499668_2979602687970665083_n.jpg?stp=c0.210.540.540a_dst-jpg_e15_tt6&_nc_ht=instagram.fgau1-6.fna.fbcdn.net&_nc_cat=108&_nc_ohc=vpBZusqt5JAQ7kNvwFdFZj5&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_Af1Ek4MYATXeqp_lMjXuvCfF8MVCHNjw80MiKOoCUYrcIw&oe=69EA6E87&_nc_sid=8b3546",
    videoUrl:
      "https://instagram.fgau1-7.fna.fbcdn.net/o1/v/t16/f2/m69/AQMAki4WGqUwMDwQ0bn1SwMLghek7bJlIX5vhunTWmkt8TjFGGNcaSAjEx16alwdCgYH2gMyd9W3BmYIGkt-9u2r.mp4?strext=1&_nc_cat=106&_nc_oc=AdqR6VS3-Iypb3uROhDQTwSFEUp8aGpBkS2j4Jceot6-_UxvSmovlHvrJvzljEBz_MgDMwG3drbffDzwQ_h5mEPr&_nc_sid=5e9851&_nc_ht=instagram.fgau1-7.fna.fbcdn.net&_nc_ohc=dvh9KRYvbCUQ7kNvwEWt9qb&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5JTlNUQUdSQU0uQ0xJUFMuQzMuNzIwLmRhc2hfYmFzZWxpbmVfMV92MSIsInhwdl9hc3NldF9pZCI6MTgxMDIxMDU0OTQ0OTk2NjgsImFzc2V0X2FnZV9kYXlzIjo0NiwidmlfdXNlY2FzZV9pZCI6MTAwOTksImR1cmF0aW9uX3MiOjIwLCJ1cmxnZW5fc291cmNlIjoid3d3In0%3D&ccb=17-1&vs=67097086f6afecad&_nc_vs=HBksFQIYOnBhc3N0aHJvdWdoX2V2ZXJzdG9yZS9HSUJkYlNaNTNZTExmaDhGQUdWcHJSZGZZd2tiYnNwVEFRQUYVAALIARIAFQIYUWlnX3hwdl9wbGFjZW1lbnRfcGVybWFuZW50X3YyL0Q2NEY2NDRFN0M3M0JCNzY1NzJGRkZEQjcyMkJEMzk1X2F1ZGlvX2Rhc2hpbml0Lm1wNBUCAsgBEgAoABgAGwKIB3VzZV9vaWwBMRJwcm9ncmVzc2l2ZV9yZWNpcGUBMRUAACaoxf36m_GnQBUCKAJDMywXQDSQ5WBBiTcYEmRhc2hfYmFzZWxpbmVfMV92MREAdf4HZeadAQA&_nc_gid=0lMaGKLyu_MEZbtDSrEI2Q&_nc_zt=28&_nc_ss=7a32e&oh=00_Af2KJ-eEUxYOintbK7-6QZBs1ecdfBthZOVUHFpVQ6fV8Q&oe=69EA70EE",
    permalink: "https://www.instagram.com/reel/DVa03TGEc2V/",
    caption: "A little update from ground volunteers.",
  },
  {
    mediaType: "video",
    imageUrl:
      "https://instagram.fgau1-6.fna.fbcdn.net/v/t51.82787-15/643544274_18102008168499668_3033915956323784214_n.jpg?stp=c0.210.540.540a_dst-jpg_e15_tt6&_nc_ht=instagram.fgau1-6.fna.fbcdn.net&_nc_cat=108&_nc_ohc=YYbFSwd7ZroQ7kNvwEwGGPx&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_Af21ZjDWCwZfXcgxFirlrTn6QWFvcvT4eTXkHB2FgRAS3w&oe=69EA7241&_nc_sid=8b3546",
    permalink: "https://www.instagram.com/reel/DVYfK4XEYGa/",
    caption: "Rescue update from the ground zero for a puppy in need.",
  },
];

function escapeHtml(value = "") {
  return value.replace(/[&<>"']/g, (char) => {
    const entities = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };

    return entities[char] || char;
  });
}

function truncateText(value = "", maxLength = 140) {
  if (value.length <= maxLength) {
    return value;
  }

  return `${value.slice(0, maxLength).trim()}…`;
}

function createMediaMarkup(item) {
  const safeImageUrl = item.imageUrl || "";

  if (item.mediaType === "video" && item.videoUrl) {
    return `
      <video class="instagram-visual" controls preload="metadata" playsinline poster="${safeImageUrl}">
        <source src="${item.videoUrl}" type="video/mp4" />
      </video>
    `;
  }

  return `<img class="instagram-visual" src="${safeImageUrl}" alt="SARC Instagram update" loading="lazy" />`;
}

function renderInstagramFeed(items) {
  const feed = document.getElementById("instagram-feed");

  if (!feed) {
    return;
  }

  if (!Array.isArray(items) || items.length === 0) {
    feed.innerHTML = `
      <div class="panel instagram-empty">
        Latest rescue updates will appear here soon. You can also follow SARC on Instagram for real-time photos and videos.
      </div>
    `;
    return;
  }

  feed.innerHTML = items
    .map((item) => {
      const mediaLabel = item.mediaType === "video" ? "Video" : "Photo";
      const caption = escapeHtml(truncateText(item.caption || "Latest rescue update from SARC."));
      const permalink = item.permalink || "https://www.instagram.com/strayanimalsrescueandcares/";

      return `
        <article class="instagram-card">
          <a class="instagram-media" href="${permalink}" target="_blank" rel="noreferrer">
            ${createMediaMarkup(item)}
            <span class="media-pill">${mediaLabel}</span>
          </a>
          <div class="instagram-copy">
            <p>${caption}</p>
            <a class="instagram-link" href="${permalink}" target="_blank" rel="noreferrer">View on Instagram</a>
          </div>
        </article>
      `;
    })
    .join("");
}

async function loadInstagramFeed() {
  renderInstagramFeed(fallbackInstagramItems);

  try {
    const response = await fetch("/api/instagram");

    if (!response.ok) {
      return;
    }

    const data = await response.json();

    if (Array.isArray(data.items) && data.items.length > 0) {
      renderInstagramFeed(data.items);
    }
  } catch (error) {
    renderInstagramFeed(fallbackInstagramItems);
  }
}

document.addEventListener("DOMContentLoaded", loadInstagramFeed);
