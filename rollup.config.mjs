import resolve from '@rollup/plugin-node-resolve';          // 使用node_modules包
import terser from '@rollup/plugin-terser';                 // 代码压缩
import babel from '@rollup/plugin-babel';                   // ECMAScript兼容
import css from "rollup-plugin-import-css";
import pkg from './package.json' with { type:'json' };     // 获取package信息

// 版权信息
const repository = pkg.repository.url.replace(/(.+)(:\/\/.+)\.git$/,'https$2');
const now = new Date();
const date = (new Date(now.getTime()-now.getTimezoneOffset()*60000)).toISOString().substring(0,10);
const banner = `/*!
 * ${pkg.name} v${pkg.version}
 * ${pkg.description}
 * ${pkg.homepage}
 *
 * Copyright (c) 2022-present, ${pkg.author}
 *
 * Released under the ${pkg.license} License
 * ${repository}
 *
 * Created on: ${date}
 */`;

// dist不入库，类型标记随构建生成，保证UMD的.js在"type":"module"包中仍可被CJS require
const distTypeMarker = {
    name: 'dist-type-marker',
    generateBundle(){
        this.emitFile({type:'asset',fileName:'package.json',source:'{\n    "type": "commonjs"\n}\n'});
    }
};

const commonPlugins = [
    resolve(),
    babel({
        babelHelpers: 'runtime',
        exclude:'node_modules/**'
    }),
    css(),
    terser(),
    distTypeMarker
];

 export default [{
    input: './src/calendar.js',
    output:[{
        file: pkg.main,
        format: 'umd',
        name: 'calendar',
        banner
    },{
        file: pkg.module,
        format: 'es',
        banner
    }],
    plugins: commonPlugins,
    watch: {
        exclude: 'node_modules/**'
    }
},{
    input: './src/widget-calendar.js',
    output:[{
        file: './dist/widget-calendar.min.js',
        format: 'umd',
        banner
    },{
        file: './dist/widget-calendar.min.mjs',
        format: 'es',
        banner
     }],
    plugins: commonPlugins,
    watch: {
        exclude: 'node_modules/**'
    }
}];
