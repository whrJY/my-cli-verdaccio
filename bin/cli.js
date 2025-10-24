#!/usr/bin/env node
const packageJson = require('../package.json');
const { program } = require('commander');
const chalk = require('chalk');
const figlet = require('figlet');
const versionStr = figlet.textSync('YDing');
const lolcatjs = require('@darkobits/lolcatjs');
const shell = require('shelljs');
const inquirer = require('inquirer');
const path = require('path');
// ✅ 检查是否安装了 VSCode（添加这行）
const hasVsCode = shell.which('code') !== null;

const initCommand = require('./lib/commands/init');
const createCommand = require('./lib/commands/create');
const generateTypes = require('./lib/commands/generate');
const transformToMatrix3d = require('./lib/transform-3d');
const version = packageJson.version;
const rainbow1 = lolcatjs.default.fromString(`\n🌟京城一脚手架 ${version}🌟\n${versionStr}`,{
  font: 'Standard',
  horizontalLayout: 'default'
});
console.log(rainbow1);
program
  .version(packageJson.version)
  .description('My awesome CLI tool');


program
  // https://jsonplaceholder.typicode.com/users/1 
  .version(rainbow1)
  .description('从API URL生成typescriptript类型定义')
  .option('-u, --url <url>', 'API URL')
  .option('-n, --name <name>', '生成的类型名称')
  .option('-p, --path <path>', '保存路径')
  .action(async(options) => {
    try { 
      const config = options.url ? options: await promptUser();
      const {lines} = await generateTypes(config.url,config.name);
      const ora = (await import('ora')).default;
      const spinner = ora('正在保存文件...').start();
      //使用shelljs创建目录
      if(!shell.test('-d', config.path)){
        shell.mkdir('-p', config.path);
      }
      const filePath = path.join(config.path, `${config.name}.ts`);
      shell.ShellString(lines.join('\n')).to(filePath);
      //使用shelljs写入文件
      spinner.succeed(`文件保存成功：${filePath}`);
      console.log(`文件保存成功：${filePath}`);
      console.log(chalk.yellow('\n 类型定义预览\n'));     console.log(chalk.gray('🍌------------------\n'))
      console.log(lines.join('\n'));
      console.log(chalk.gray('🍌------------------\n'));
      if(hasVsCode){
        const {openFile} = await inquirer.prompt([
          {
            type: 'confirm',
            name: 'openFile',
            message: '是否在VSCode中打开文件？',
            default: false
          }
        ]);
        if(openFile){
          const result = shell.exec(`code ${filePath}`,{silent: true});
          if(result.code !== 0){
            console.log(chalk.red('VSCode未安装，请手动打开文件'));
          }else{
            console.log(chalk.green('VSCode已打开文件'));
          }
        }
      }
    } catch (error) {
      console.error(error);
    }
  });

program
  .command('transform-to-matrix3d')
  .description('Convert transform CSS function to matrix3d')
  .argument('<transform>', 'CSS transform string')
  .action((transformStr) => {
    const matrix = transformToMatrix3d(transformStr);
    console.log('Matrix3d:', `matrix3d(${matrix.flat().join(', ')})`);
  });

// init 命令
program
  .command('init')
  .description('Initialize a new project')
  .option('-n, --name <name>', 'project name')
  .option('-t, --template <template>', 'template type (react/vue/node)')
  .action(initCommand);

// create 命令
program
  .command('create <filename>')
  .description('Create a new file')
  .option('-t, --type <type>', 'file type (js/ts/jsx)')
  .action(createCommand);

// 帮助信息
program.on('--help', () => {
  console.log('');
  console.log('Examples:');
  console.log(`  ${chalk.cyan('$ mycli init --name my-project --template react')}`);
  console.log(`  ${chalk.cyan('$ mycli create myfile --type js')}`);
});

// 解析命令行参数
program.parse(process.argv);

// 如果没有参数，显示帮助
if (!process.argv.slice(2).length) {
  program.outputHelp();
}