import { projects } from "../data/projects";

const data = [];

for (const p of projects) {
  for (const img of p.gallery) {
    data.push({
      project: p.slug,
      src: img.src,
      type: 'image',
      alt: img.alt,
      categories: img.categories || []
    });
  }
  if (p.videos) {
    for (const vid of p.videos) {
      data.push({
        project: p.slug,
        src: vid.src,
        type: 'video',
        title: vid.title,
        description: vid.description,
        categories: vid.categories || []
      });
    }
  }
}

console.log(JSON.stringify(data, null, 2));
