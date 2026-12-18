const path = require('path')

console.log('__dirname: ', __dirname)
console.log('path.resolve: ', path.resolve(__dirname, 'dist'))

module.exports = {
    entry: {
        app: './app.js' // 需要打包的文件入口
    },
    output: {
        clean: true,
        publicPath: 'auto', // js 引用的路径或者CDN地址
        // __dirname'是node.js中的一个全局变量，它指向当前执行脚本所在的目录。
        path: path.resolve(__dirname, 'dist'), // 打包文件的输出目录
        // path.resolve() 方法会把一个路径或路径片段的序列解析为一个绝对路径。
        filename: 'bundle.js' // 打包后生产的 js 文件

    },
    module: {
       rules: [
            {
                test: /\.js$/, // 使用正则来匹配 js 文件
                exclude: /node_modules/, // 排除依赖包文件夹
                use: {
                    loader: 'babel-loader' // 使用 babel-loader
                }
            }
        ] 
    }
}