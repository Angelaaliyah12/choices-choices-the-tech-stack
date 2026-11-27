export default function (eleventy) {
	eleventy.addPassthroughCopy("src/styles");
	eleventy.addPassthroughCopy("src/images");
	eleventy.setInputDirectory('src');
	eleventy.setOutputDirectory('_site');
}
export const config = {
	markdownTemplateEngine: 'njk',
	htmlTemplateEngine: 'njk',
}