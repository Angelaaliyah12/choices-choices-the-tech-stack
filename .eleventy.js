export default function (eleventy) {
	eleventy.setInputDirectory('src');
	eleventy.setOutputDirectory('_site');
}
export const config = {
	markdownTemplateEngine: 'njk',
	htmlTemplateEngine: 'njk',
}