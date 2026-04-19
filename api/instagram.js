module.exports = async function handler(req, res) {
  const username = "strayanimalsrescueandcares";
  const url = `https://www.instagram.com/api/v1/users/web_profile_info/?username=${username}`;

  try {
    const response = await fetch(url, {
      headers: {
        "x-ig-app-id": "936619743392459",
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.0.0 Safari/537.36",
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Instagram request failed with status ${response.status}`);
    }

    const data = await response.json();
    const edges = data?.data?.user?.edge_owner_to_timeline_media?.edges ?? [];

    const items = edges.slice(0, 6).map(({ node }) => ({
      id: node.id,
      mediaType: node.is_video ? "video" : "image",
      imageUrl: node.display_url || node.thumbnail_src || "",
      videoUrl: node.is_video ? node.video_url || null : null,
      caption:
        node.edge_media_to_caption?.edges?.[0]?.node?.text ||
        "Latest rescue update from SARC on Instagram.",
      permalink: `https://www.instagram.com/${node.is_video ? "reel" : "p"}/${node.shortcode}/`,
      timestamp: node.taken_at_timestamp || null,
    }));

    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");
    res.status(200).json({ username, items });
  } catch (error) {
    res.status(500).json({
      username,
      items: [],
      error: "Unable to load Instagram feed right now.",
    });
  }
};
