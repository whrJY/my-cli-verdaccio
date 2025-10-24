
// const ora = require('ora');
const ora = (...args) => import('ora').then(m => m.default(...args));
const chalk = require('chalk');
const { jsonInputForTargetLanguage, InputData, quicktype } = require('quicktype-core');
async function generateTypes(url, typeName) {
    const spinner = await ora(`🪢 正在获取API数据。。。，${typeName} types...`);
    spinner.start();
    try {
        const respose = await fetch(url);
        if (!respose.ok) {
            throw new Error(`API请求失败${respose.statusText}`);
        }
        const jsonData = await respose.json();
        spinner.succeed(` 正在解析数据`);
        const sampleData = Array.isArray(jsonData) ? jsonData[0] : jsonData;
        spinner.succeed(` 正在生成类型定义。。。`);
        const jsonInput = await jsonInputForTargetLanguage('typescript');
        await jsonInput.addSource({
            name: typeName,
            samples: [JSON.stringify(sampleData)],
        });
        const inputData = new InputData()
        inputData.addInput(jsonInput);
        spinner.text = ` 正在优化结构类型。。。`;
        const { lines } = await quicktype({
            lang: 'typescript',
            inputData,
            alphabetizeProperties: true,
            rendererOptions: {
                'just-types': 'true',
                'explicit-unions': 'true',
            }
        });
        spinner.succeed(chalk.green('✨ 类型定义生成成功！'))
        if (!lines || lines.length === 0) {
            throw new Error('⚠️生成定义类型为空，请检查API返回数据')
        }
        return {
            lines,
            fileName: 'types.d.ts'
        }
    }catch (error) {
        spinner.fail(chalk.red('❌ 类型定义生成失败！'))
         console.error(chalk.red(error.message));
        throw error
    }
}
module.exports = generateTypes