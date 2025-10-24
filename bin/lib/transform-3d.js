#!/usr/bin/env node
// 定义转换函数：将旋转、平移、缩放等转换为 matrix3d
const transformToMatrix3d = (transformStr) => {
  const transformFunctions = [
    {
      name: 'rotateX',
      regex: /rotateX\((-?\d+(?:\.\d+)?)deg\)/,
      transformFn: (val) => {
        const angle = parseFloat(val);
        return [
          [1, 0, 0, 0],
          [0, Math.cos(angle), Math.sin(angle), 0],
          [0, -Math.sin(angle), Math.cos(angle), 0],
          [0, 0, 0, 1],
        ];
      },
    },
    {
      name: 'rotateY',
      regex: /rotateY\((-?\d+(?:\.\d+)?)deg\)/,
      transformFn: (val) => {
        const angle = parseFloat(val);
        return [
          [Math.cos(angle), 0, -Math.sin(angle), 0],
          [0, 1, 0, 0],
          [Math.sin(angle), 0, Math.cos(angle), 0],
          [0, 0, 0, 1],
        ];
      },
    },
    {
      name: 'rotateZ',
      regex: /rotateZ\((-?\d+(?:\.\d+)?)deg\)/,
      transformFn: (val) => {
        const angle = parseFloat(val);
        return [
          [Math.cos(angle), Math.sin(angle), 0, 0],
          [-Math.sin(angle), Math.cos(angle), 0, 0],
          [0, 0, 1, 0],
          [0, 0, 0, 1],
        ];
      },
    },
    {
      name: 'scale',
      regex: /scale\((-?\d+(?:\.\d+)?)\)/,
      transformFn: (val) => {
        const scale = parseFloat(val);
        return [
          [scale, 0, 0, 0],
          [0, scale, 0, 0],
          [0, 0, scale, 0],
          [0, 0, 0, 1],
        ];
      },
    },
    {
      name: 'translate',
      regex: /translate\((-?\d+(?:\.\d+)?)(px),\s*(-?\d+(?:\.\d+)?)(px)\)/,
      transformFn: (val1, val2) => {
        const x = parseFloat(val1);
        const y = parseFloat(val2);
        return [
          [1, 0, 0, x],
          [0, 1, 0, y],
          [0, 0, 1, 0],
          [0, 0, 0, 1],
        ];
      },
    },
    {
      name: 'matrix',
      regex: /matrix\((-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)\)/,
      transformFn: (...values) => {
        return [
          [parseFloat(values[0]), parseFloat(values[1]), 0, parseFloat(values[4])],
          [parseFloat(values[2]), parseFloat(values[3]), 0, parseFloat(values[5])],
          [0, 0, 1, 0],
          [0, 0, 0, 1],
        ];
      },
    },
  ];

  let matrix = [
    [1, 0, 0, 0],
    [0, 1, 0, 0],
    [0, 0, 1, 0],
    [0, 0, 0, 1],
  ];

  transformFunctions.forEach(({ regex, transformFn }) => {
    const match = transformStr.match(regex);
    if (match) {
      matrix = multiplyMatrices(matrix, transformFn(...match.slice(1)));
    }
  });

  return matrix;
};

// 矩阵乘法
const multiplyMatrices = (a, b) => {
  const result = [];
  for (let i = 0; i < 4; i++) {
    result[i] = [];
    for (let j = 0; j < 4; j++) {
      result[i][j] = 0;
      for (let k = 0; k < 4; k++) {
        result[i][j] += a[i][k] * b[k][j];
      }
    }
  }
  return result;
};

// 格式化 matrix3d 输出
const formatMatrix3d = (matrix) => {
  return `matrix3d(${matrix.flat().join(', ')})`;
};
module.exports = transformToMatrix3d

