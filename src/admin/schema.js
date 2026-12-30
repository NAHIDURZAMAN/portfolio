// One description per table drives the whole editor.
// Field types: text (default), area, lines (one item per line), bool, number, image.
export const TABLES = {
  hero: {
    label: 'Profile', single: true, title: 'name',
    fields: [['name'], ['tagline'], ['headline'], ['bio', 'area'], ['email'], ['location'], ['github'], ['linkedin'], ['profile_image_url', 'image'], ['cv_url']],
  },
  projects: {
    label: 'Projects', title: 'title', folder: 'projects',
    fields: [['title'], ['slug'], ['description', 'area'], ['category'], ['status'], ['year'], ['tech'], ['role'], ['problem', 'area'], ['solution', 'area'], ['contributions', 'lines'], ['features', 'lines'], ['architecture', 'lines'], ['images', 'lines'], ['image_url', 'image'], ['github_url'], ['live_url'], ['featured', 'bool'], ['portrait', 'bool'], ['sort_order', 'number']],
  },
  skills: { label: 'Skills', title: 'category', fields: [['category'], ['items', 'area'], ['sort_order', 'number']] },
  experience: { label: 'Experience', title: 'role', fields: [['role'], ['company'], ['period'], ['points', 'lines'], ['sort_order', 'number']] },
  education: { label: 'Education', title: 'degree', fields: [['degree'], ['institution'], ['period'], ['note', 'area'], ['sort_order', 'number']] },
  clubs: { label: 'Leadership', title: 'role', fields: [['role'], ['org'], ['period'], ['sort_order', 'number']] },
  certifications: { label: 'Awards', title: 'title', folder: 'certifications', fields: [['title'], ['kind'], ['issuer'], ['date'], ['description'], ['image_url', 'image'], ['sort_order', 'number']] },
  gallery: { label: 'Gallery', title: 'title', folder: 'gallery', fields: [['title'], ['description', 'area'], ['category'], ['image_url', 'image'], ['sort_order', 'number']] },
}
