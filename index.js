const http = require('http');

const manifest = {
    id: "community.mycloudaddon",
    version: "1.0.0",
    name: "إضافتي السحابية الأولى",
    description: "إضافة مبرمجة من الموبايل وشغالة بالسحاب",
    resources: ["catalog"],
    types: ["movie"],
    idPrefixes: ["tt"],
    catalogs: [{
        type: "movie",
        id: "my_catalog",
        name: "سينما تجريبية"
    }]
};

const server = http.createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers', '*');
    res.setHeader('Content-Type', 'application/json');

    if (req.url === '/' || req.url === '/manifest.json') {
        res.writeHead(200);
        res.end(JSON.stringify(manifest));
    } else if (req.url.startsWith('/catalog/')) {
        const catalogResponse = {
            metas: [{
                id: "tt0111161",
                type: "movie",
                name: "فيلم تجريبي شغال من السحاب 🚀",
                poster: "https://images.metahub.space/poster/medium/tt0111161/img"
            }]
        };
        res.writeHead(200);
        res.end(JSON.stringify(catalogResponse));
    } else {
        res.writeHead(404);
        res.end(JSON.stringify({ error: "Not found" }));
    }
});

const PORT = process.env.PORT || 10000;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

