const chalk = require('chalk');
const fs = require('fs');
const path = require('path');
const { writeFile } = require('../utils');

/**
 * 创建一个新文件函数
 * @param {string} filename - 要创建的文件名
 * @param {Object} options - 创建文件的选项配置
 */
function createCommand(filename, options) {
  // 设置文件类型，默认为 'js'
  const type = options.type || 'js';
  // 处理完整文件名，如果未包含扩展名则添加默认扩展名
  const fullFilename = filename.includes('.') ? filename : `${filename}.${type}`;
  // 获取文件的完整路径
  const filePath = path.join(process.cwd(), fullFilename);

  // 检查文件是否已存在
  if (fs.existsSync(filePath)) {
    // 如果文件已存在，输出红色错误信息并返回
    console.log(chalk.red(`File ${fullFilename} already exists!`));
    return;
  }

  // 定义不同文件类型的模板内容
  const templates = {
    js: `// ${fullFilename}\n\nfunction main() {\n  console.log('Hello from ${filename}');\n}\n\nmain();\n`,
    ts: `// ${fullFilename}\n\nfunction main(): void {\n  console.log('Hello from ${filename}');\n}\n\nmain();\n`,
    jsx: `import React from 'react';\n\nfunction ${filename}() {\n  return (\n    <div>\n      <h1>Hello from ${filename}</h1>\n    </div>\n  );\n}\n\nexport default ${filename};\n`
  };

  // 获取对应类型的模板内容，如果找不到则使用 js 模板
  const content = templates[type] || templates.js;

  try {
    // 尝试写入文件
    writeFile(filePath, content);
    // 输出成功信息，使用绿色显示
    console.log(chalk.green(`✓ Created ${fullFilename}`));
  } catch (error) {
    // 如果写入失败，输出错误信息
    console.log(chalk.red(`✗ Failed to create ${fullFilename}`));
    console.error(error);
  }
}

module.exports = createCommand;