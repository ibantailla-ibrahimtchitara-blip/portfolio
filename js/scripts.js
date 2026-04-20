/*!
* Start Bootstrap - Personal v1.0.1 (https://startbootstrap.com/template-overviews/personal)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-personal/blob/master/LICENSE)
*/
// This file is intentionally blank
// Use this file to add JavaScript to your project


// Génère le texte de code en arrière-plan
const codeBg = document.querySelector('.code-bg');

const codeSnippets = [
  'const dev = "Tchitara";',
  'function buildUI() {',
  '  return <App />;',
  '}',
  'npm install success',
  'git commit -m "init"',
  'display: flex;',
  'border-radius: 8px;',
  'console.log("hello");',
  'async function fetch() {',
  '  await getData();',
  '}',
  '.container { width: 100%; }',
  'import React from "react";',
];

let content = '';
for (let i = 0; i < 200; i++) {
  content += codeSnippets[i % codeSnippets.length] + '&nbsp;&nbsp;&nbsp;';
}

codeBg.innerHTML = content;