// ESLint flat config for the Moove theme Grunt tooling (grunt-eslint 27 / ESLint 10).
//
// The theme never shipped its own ESLint config: the old grunt-eslint 20 (ESLint 4)
// setup relied on the .eslintrc of the surrounding Moodle core checkout. This file
// carries the core-ESLint and promise-plugin rules of Moodle 4.5's .eslintrc over to
// flat config so the theme can be linted on its own. The @babel/* rule variants map to
// their core equivalents; the jsdoc/* rules are not included because the theme has
// never depended on eslint-plugin-jsdoc.

"use strict";

const js = require("@eslint/js");
const globals = require("globals");
const promise = require("eslint-plugin-promise");

module.exports = [
    {
        ignores: ["amd/build/**", "node_modules/**"],
    },
    js.configs.recommended,
    promise.configs["flat/recommended"],
    {
        linterOptions: {
            // Moodle core: reportUnusedDisableDirectives: true.
            reportUnusedDisableDirectives: "warn",
        },
        languageOptions: {
            ecmaVersion: 2020,
            sourceType: "script",
            globals: {
                ...globals.browser,
                ...globals.amd,
                M: "writable",
                Y: "writable",
            },
        },
        rules: {
            // === Possible Errors ===
            "comma-dangle": "off",
            "no-console": "error",
            "no-empty": "warn",
            "no-extra-parens": "off",
            "no-prototype-builtins": "off",
            "no-unreachable": "warn",

            // === Best Practices ===
            "array-callback-return": "warn",
            "block-scoped-var": "warn",
            "complexity": "warn",
            "consistent-return": "warn",
            "curly": "error",
            "dot-notation": "warn",
            "no-alert": "warn",
            "no-caller": "error",
            "no-div-regex": "error",
            "no-empty-function": "warn",
            "no-eq-null": "error",
            "no-eval": "error",
            "no-extend-native": "error",
            "no-extra-bind": "warn",
            "no-floating-decimal": "warn",
            "no-global-assign": "warn",
            "no-implied-eval": "error",
            "no-invalid-this": "error",
            "no-iterator": "error",
            "no-labels": "error",
            "no-loop-func": "error",
            "no-multi-spaces": "warn",
            "no-multi-str": "error",
            "no-new-func": "error",
            "no-new-wrappers": "error",
            "no-octal-escape": "error",
            "no-proto": "error",
            "no-redeclare": "warn",
            "no-restricted-globals": ["error", {name: "Notification"}],
            "no-return-assign": "error",
            "no-script-url": "error",
            "no-self-compare": "error",
            "no-sequences": "warn",
            "no-throw-literal": "warn",
            "no-unmodified-loop-condition": "error",
            "no-unused-expressions": "error",
            "no-useless-call": "warn",
            "no-useless-escape": "warn",
            "wrap-iife": ["error", "any"],

            // === Variables ===
            "no-undef-init": "error",
            "no-unused-vars": ["error", {caughtErrors: "none"}],

            // === Stylistic Issues ===
            "array-bracket-spacing": "warn",
            "block-spacing": "warn",
            "brace-style": ["warn", "1tbs"],
            "camelcase": "warn",
            "capitalized-comments": ["warn", "always", {ignoreConsecutiveComments: true}],
            "comma-spacing": ["warn", {before: false, after: true}],
            "comma-style": ["warn", "last"],
            "computed-property-spacing": "error",
            "consistent-this": "off",
            "eol-last": "off",
            "func-call-spacing": ["warn", "never"],
            "func-names": "off",
            "func-style": "off",
            "indent": ["off", 4, {SwitchCase: 1}],
            "key-spacing": ["warn", {beforeColon: false, afterColon: true, mode: "minimum"}],
            "keyword-spacing": "warn",
            "linebreak-style": ["error", "unix"],
            "lines-around-comment": "off",
            "max-len": ["error", 132],
            "max-lines": "off",
            "max-depth": "warn",
            "max-nested-callbacks": ["warn", 5],
            "max-params": "off",
            "max-statements": "off",
            "max-statements-per-line": ["warn", {max: 2}],
            "new-cap": ["warn", {properties: false}],
            "new-parens": "warn",
            "newline-per-chained-call": "off",
            "no-array-constructor": "off",
            "no-bitwise": "error",
            "no-continue": "off",
            "no-inline-comments": "off",
            "no-lonely-if": "off",
            "no-mixed-operators": "off",
            "no-multiple-empty-lines": "warn",
            "no-negated-condition": "off",
            "no-nested-ternary": "warn",
            "no-new-object": "off",
            "no-plusplus": "off",
            "no-tabs": "error",
            "no-ternary": "off",
            "no-trailing-spaces": "error",
            "no-underscore-dangle": "off",
            "no-unneeded-ternary": "off",
            "no-whitespace-before-property": "warn",
            "object-curly-newline": "off",
            "object-curly-spacing": "warn",
            "object-property-newline": "off",
            "one-var": "off",
            "one-var-declaration-per-line": ["warn", "initializations"],
            "operator-assignment": "off",
            "operator-linebreak": "off",
            "padded-blocks": "off",
            "quote-props": ["warn", "as-needed", {unnecessary: false, keywords: true, numbers: true}],
            "quotes": "off",
            "semi": "error",
            "semi-spacing": ["warn", {before: false, after: true}],
            "sort-vars": "off",
            "space-before-blocks": "warn",
            "space-before-function-paren": ["warn", "never"],
            "space-in-parens": "warn",
            "space-infix-ops": "warn",
            "space-unary-ops": "warn",
            "spaced-comment": "warn",
            "unicode-bom": "error",
            "wrap-regex": "off",

            // === Promises (override flat/recommended) ===
            "promise/always-return": "warn",
            "promise/no-return-wrap": "warn",
            "promise/param-names": "warn",
            "promise/catch-or-return": ["warn", {terminationMethod: ["catch", "fail", "always"], allowFinally: true}],
            "promise/no-native": "warn",
            "promise/avoid-new": "warn",

            // === Deprecations ===
            "no-restricted-properties": ["warn", {
                object: "M",
                property: "str",
                message: "Use \"core/str\" module or M.util.get_string()",
            }],
        },
    },
    {
        // YUI modules: ES5 only, as in Moodle core.
        files: ["**/yui/src/**/*.js"],
        languageOptions: {
            ecmaVersion: 5,
        },
        rules: {
            "no-undef": "off",
            "no-unused-vars": "off",
            "no-unused-expressions": "off",
        },
    },
    {
        // AMD sources are ES modules transpiled by Moodle core's Babel build.
        files: ["**/amd/src/*.js", "**/amd/src/**/*.js"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
        },
        rules: {
            "no-implicit-globals": "error",
            // Moodle core uses the @babel/* versions of these rules with the same settings.
            "new-cap": ["warn", {properties: false}],
            "no-invalid-this": "off",
            "object-curly-spacing": "warn",
            "quotes": "off",
            "semi": "error",
            "no-unused-expressions": "error",
            // === Promises ===
            "promise/no-native": "off",
            "promise/avoid-new": "off",
        },
    },
];
