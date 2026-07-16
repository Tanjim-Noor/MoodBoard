import { fetchMedia, fetchPosts, MEDIA_API, NEWS_API } from "./common";

const [posts, media] = await Promise.all([fetchPosts(), fetchMedia()]);
const mediaIds = new Set(media.map((item) => item.id));
const titles = posts.map((post) => post.title.rendered);
const summary = {
  endpoints: [NEWS_API, MEDIA_API],
  posts: posts.length,
  mediaRecords: media.length,
  uniquePostIds: new Set(posts.map((post) => post.id)).size,
  uniqueTitles: new Set(titles).size,
  uniqueFeaturedImages: new Set(posts.map((post) => post.featured_image_src)).size,
  mediaApiMatches: posts.filter((post) => mediaIds.has(post.featured_media)).length,
  fallbackMediaRecords: posts.filter((post) => !mediaIds.has(post.featured_media)).length,
  modifiedAfterPublication: posts.filter((post) => post.modified !== post.date).length,
  earliest: posts.map((post) => post.date).sort()[0],
  latest: posts
    .map((post) => post.date)
    .sort()
    .at(-1),
};

console.log(JSON.stringify(summary, null, 2));
