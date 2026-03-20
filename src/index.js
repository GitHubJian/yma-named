// 烤肉串命名法
function kebabCase(str) {
    return str.replace(/(?!^)([A-Z\u00C0-\u00D6])/g, function (match) {
        return '-' + match.toLowerCase();
    });
}

// 小驼峰命名法
function camelCase(str) {
    const re = /-(\w)/g;

    return str.replace(re, function (_, c) {
        return c ? c.toUpperCase() : '';
    });
}

// 大驼峰命名法
function pascalCase(str) {
    return capitalize(camelCase(str), false);
}

// 首字母大写
function capitalize(str, forceOthersLower = false) {
    return (
        str.charAt(0).toUpperCase() +
        (forceOthersLower ? str.substring(1).toLowerCase() : str.substring(1))
    );
}

// 小蛇式命名法
function snakeCase(str) {
    return str.replace(/(?!^)([A-Z\u00C0-\u00D6])/g, function (match) {
        return '_' + match.toLowerCase();
    });
}

// 大蛇式命名法
function macroCase(str) {
    return snakeCase(str).toUpperCase();
}

module.exports = {
    capitalize,
    camelCase,
    pascalCase,
    kebabCase,
    snakeCase,
    macroCase,
};
