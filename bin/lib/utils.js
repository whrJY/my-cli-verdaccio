const fs = require('fs');

/**
 * 创建目录的函数
 * 如果指定路径的目录不存在，则创建该目录（包括所有必要的父目录）
 * @param {string} dirPath - 需要创建的目录路径
 */
function createDirectory(dirPath) {
  // 检查目录是否已存在
  if (!fs.existsSync(dirPath)) {
    // 如果目录不存在，则创建目录（recursive: true 表示可以创建多级目录）
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

/**
 * 将内容写入指定文件
 * @param {string} filePath - 文件路径
 * @param {string} content - 要写入的内容
 */
function writeFile(filePath, content) {
  // 使用Node.js的fs模块同步写入文件
  fs.writeFileSync(filePath, content, 'utf8');
}
/**
 * 读取文件内容的函数
 * @param {string} filePath - 要读取的文件路径
 * @returns {string} - 返回文件内容，使用utf8编码格式
 */
function readFile(filePath) {
  return fs.readFileSync(filePath, 'utf8'); // 使用utf8编码同步读取文件内容
}

/**
 * 检查指定路径的文件是否存在
 * @param {string} filePath - 需要检查的文件路径
 * @returns {boolean} - 如果文件存在返回true，否则返回false
 */
function fileExists(filePath) {
  return fs.existsSync(filePath); // 使用fs.existsSync方法检查文件是否存在
}

module.exports = {
  createDirectory,
  writeFile,
  readFile,
  fileExists
};