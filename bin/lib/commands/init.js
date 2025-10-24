const inquirer = require('inquirer');
const chalk = require('chalk');
const ora = require('ora');
const fs = require('fs');
const path = require('path');
const { createDirectory, writeFile } = require('../utils');

async function initCommand(options) {
  console.log(chalk.blue('🚀 Welcome to My CLI Tool!\n'));

  // 如果没有提供选项，使用交互式提示
  let projectName = options.name;
  let template = options.template;

  if (!projectName || !template) {
    const answers = await inquirer.prompt([
      {
        type: 'input',
        name: 'projectName',
        message: 'Project name:',
        default: 'my-project',
        when: !projectName
      },
      {
        type: 'list',
        name: 'template',
        message: 'Choose a template:',
        choices: ['react', 'vue', 'node', 'express'],
        when: !template
      }
    ]);

    projectName = projectName || answers.projectName;
    template = template || answers.template;
  }

  const spinner = ora('Creating project...').start();

  try {
    // 创建项目目录
    const projectPath = path.join(process.cwd(), projectName);
    
    if (fs.existsSync(projectPath)) {
      spinner.fail(chalk.red(`Directory ${projectName} already exists!`));
      return;
    }

    createDirectory(projectPath);

    // 创建基本文件结构
    const files = getTemplateFiles(template, projectName);
    
    for (const file of files) {
      const filePath = path.join(projectPath, file.path);
      const fileDir = path.dirname(filePath);
      
      if (!fs.existsSync(fileDir)) {
        createDirectory(fileDir);
      }
      
      writeFile(filePath, file.content);
    }

    spinner.succeed(chalk.green('Project created successfully!'));
    
    console.log('\n' + chalk.cyan('Next steps:'));
    console.log(chalk.gray(`  cd ${projectName}`));
    console.log(chalk.gray('  npm install'));
    console.log(chalk.gray('  npm start'));
    console.log('');
    
  } catch (error) {
    spinner.fail(chalk.red('Failed to create project'));
    console.error(error);
  }
}

function getTemplateFiles(template, projectName) {
  const baseFiles = [
    {
      path: 'package.json',
      content: JSON.stringify({
        name: projectName,
        version: '1.0.0',
        description: `A ${template} project`,
        main: 'index.js',
        scripts: {
          start: 'node index.js'
        }
      }, null, 2)
    },
    {
      path: 'README.md',
      content: `# ${projectName}\n\nA ${template} project created with my-cli-tool.`
    },
    {
      path: '.gitignore',
      content: 'node_modules/\n.env\ndist/\nbuild/'
    }
  ];

  // 根据模板添加特定文件
  const templateFiles = {
    react: [
      {
        path: 'src/App.jsx',
        content: `import React from 'react';\n\nfunction App() {\n  return <h1>Hello React!</h1>;\n}\n\nexport default App;`
      }
    ],
    vue: [
      {
        path: 'src/App.vue',
        content: `<template>\n  <h1>Hello Vue!</h1>\n</template>\n\n<script>\nexport default {\n  name: 'App'\n}\n</script>`
      }
    ],
    node: [
      {
        path: 'index.js',
        content: `console.log('Hello Node.js!');`
      }
    ],
    express: [
      {
        path: 'index.js',
        content: `const express = require('express');\nconst app = express();\n\napp.get('/', (req, res) => {\n  res.send('Hello Express!');\n});\n\napp.listen(3000, () => {\n  console.log('Server running on port 3000');\n});`
      }
    ]
  };

  return [...baseFiles, ...(templateFiles[template] || [])];
}

module.exports = initCommand;