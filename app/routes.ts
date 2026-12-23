import { type RouteConfig, index, route, layout } from "@react-router/dev/routes";

export default [
    layout('routes/layout.tsx',{ id: 'app-layout'}, [
        index("routes/entrance.tsx"),
        route('home', 'routes/home.tsx'),
        route('library', 'routes/library.tsx'),
        route('story/:slug', 'routes/reader.tsx'),
        route('*', 'routes/404.tsx'),
    ])


] satisfies RouteConfig;
