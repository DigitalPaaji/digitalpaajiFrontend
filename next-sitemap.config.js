/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: 'https://digitalpaaji.com',

    generateRobotsTxt: true,

    // Do not generate additional sitemap files
    generateIndexSitemap: false,

    // Exclude all pages from automatic sitemap generation
    exclude: ['/**'],

    robotsTxtOptions: {
        additionalSitemaps: [
            'https://digitalpaaji.com/sitemap.xml'
        ],
    },
};